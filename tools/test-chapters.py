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
        page.evaluate('ChapterText.all()')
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
