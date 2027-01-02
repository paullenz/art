"""Offline integration checks. Run at repository root with Python Playwright.
Each width uses a fresh disposable context, with no access to real saved data.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
base = 'https://localhost/art/'

def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width, first in ((320,'a10'),(390,'a11'),(1280,'a10')):
        page=browser.new_page(viewport={'width':width,'height':850})
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/*',serve)
        page.goto(base+'#'+first,wait_until='domcontentloaded')
        page.locator('.reading .passage').first.wait_for(timeout=8000)
        for key in ['a10','a11','a8','a9','a12','a13','a14']:
            page.evaluate('key=>location.hash=key',key)
            page.wait_for_function("""key=>document.querySelector('.reading .passage h2')?.textContent===
                essays[key].lines.find(x=>x.startsWith('#')).slice(1)""",arg=key,timeout=6000)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,key)
            assert '§' not in page.locator('main').inner_text()
        # First visit fetches the chapter asynchronously. A return visit uses
        # the cached text. Both must set up the marks and controls.
        for key in ['t11/section/2','a10','t11']:
            page.evaluate('key=>location.hash=key',key)
            page.wait_for_function('key=>window.previous===key',arg=key.split('/')[0])
            if key=='a10':continue
            guide=page.locator('.guided[data-guide="t11"]')
            guide.wait_for(timeout=6000)
            caption=guide.locator('.study-caption strong')
            mark=guide.locator('svg path').first
            titles=page.evaluate('lookingGuides.t11[1].map(step=>step[4])')
            assert caption.count() and caption.text_content()==titles[0],(width,key)
            first_mark=mark.get_attribute('d')
            assert first_mark,(width,key)
            guide.get_by_role('button',name='Next detail').click()
            assert caption.text_content()==titles[1],(width,key)
            assert mark.get_attribute('d')!=first_mark,(width,key)
        page.evaluate('ChapterText.all()')
        def visit(key):
            page.evaluate('key=>location.hash=key',key)
            page.wait_for_function('key=>window.previous===key',arg=key.split('/')[0])

        for key in ['a320','a326','a355','a357']:
            visit(key)
            crop=page.locator('.reading .passage').first.locator('.closeStudy .cropButton img')
            assert crop.count()==1 and crop.get_attribute('src')==f'plates/{key[1:]}_1.jpg',key
        for key,phrase,title in [('a7','hoist','How the hoist reversed'),('a173','roundels','When did the children arrive?')]:
            visit(key)
            note=page.locator('.reading .passage').nth(5).locator('.auditNote').filter(has_text=title)
            assert note.count()==1 and note.locator('a').count()==2,key
            assert phrase in note.evaluate('n=>n.previousElementSibling.textContent'),key
        # Namesakes should not take the link away from the painter.
        visit('a27')
        mentions=page.locator('.passage p a[href="#a22"]')
        assert mentions.count()==1 and 'Anghiari' in mentions.evaluate('a=>a.parentNode.textContent')
        visit('a353')
        assert not page.locator('.passage p a[href="#a28"]').count()
        visit('a141')
        for section,source in [(3,'r9BaselVerso'),(4,'r9HermCatalogue'),(7,'study13_141_2')]:
            url=page.evaluate('s=>library.sources[s][1]',source)
            assert page.locator('.passage').nth(section-1).locator(f'.reading-link > a[href="{url}"]').count()==1
        visit('34_8')
        ref=page.locator('.italianReading p .studyCitation').first
        ref.wait_for()
        assert ref.evaluate('a=>getComputedStyle(a).display==="inline" && a.previousSibling.textContent.trimEnd().endsWith(".")')
        # The link back should retain the walk and be the only link to this pair.
        visit('wander/20/1')
        pair='compare/42_1/42_25'
        page.locator(f'.jrPlan a[href="#{pair}"]').click()
        page.locator('.pair figure a[href="#42_1"]').click()
        back=page.locator(f'.wayBack a[href="#{pair}"]')
        back.wait_for()
        assert page.locator(f'main a[href="#{pair}"],main a[href="#compare/42_25/42_1"]').count()==1
        assert page.locator('.also .jrLead a').count()==3
        back.click()
        page.locator('.jrWalk a[href="#wander/20/1"]').wait_for()
        assert page.url==base+'#'+pair
        failed=page.evaluate("""()=>Object.keys(essays).filter(id=>Object.hasOwn(readingFiles.chapters,id)||entry(id)?.veneto).filter(id=>{
            try {
                const html=chapters(entry(id))
                return !html.includes('passage') || essays[id].lines.some(x=>/^§[0-9]+§$/.test(x))
            } catch(e) {console.error(id,e);return true}
        })""")
        assert not failed,failed
        assert not errors,errors
        # Compare URLs including their fragments. Two labels may legitimately
        # point at the same page in different parts of a chapter.
        citations = page.evaluate("""()=>Object.keys(essays).filter(id=>Object.hasOwn(readingFiles.chapters,id)||entry(id)?.veneto).flatMap(id=>{
            const {lines,refs}=essays[id]
            const url=key=>library.sources[key]?.[1]
            const listed=new Set(refs.map(url))
            const issues=[]
            if(listed.size!==refs.length)issues.push([id,'duplicate bibliography URL'])
            if(listed.has(undefined))issues.push([id,'unresolved source'])
            for(const line of lines.filter(l=>l.startsWith('^'))){
                const target=url(line.slice(1))
                if(!target||!listed.has(target))issues.push([id,line])
            }
            return issues
        })""")
        assert not citations,citations
        print(width,page.evaluate('Object.keys(essays).filter(id=>Object.hasOwn(readingFiles.chapters,id)||entry(id)?.veneto).length'),'chapters rendered')
        page.close()
    browser.close()
