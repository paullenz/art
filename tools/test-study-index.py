"""From repo root run python tools/test-study-index.py with Playwright + Chromium.
Set CHROMIUM for a custom executable. Requests stay inside this test context.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
base = 'https://localhost/art/'

def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if not (url.startswith(base) and root in path.parents and path.is_file()):
        return route.abort()
    route.fulfill(path=path)

def snapshot(page):
    return page.evaluate("""() => JSON.parse(JSON.stringify({
        studies: Object.entries(guidedWorks).map(([id,{group,...fields}]) =>
            [id,fields,Object.keys(group),guidedReading(id,guidedWorks[id])]),
        works: W, objectFiles, studyQuestions, studyRoutes, essays, connections, topics
    }))""")

def count(page):
    return page.evaluate(r"""() => {
        const total={artists:0,topics:0,shared:0,guided:0,portraits:0}
        const fields={a:'artists',t:'topics',s:'shared'}
        const words=xs=>xs.join(' ').replace(/\[\d+\]/g,'').trim().split(/\s+/).filter(Boolean).length
        const early=o=>o.year>=1250&&o.year<=1600
        for(const {id} of all.filter(early))if(essays[id])
            total[fields[id[0]]]+=words(essays[id].lines.filter(line=>!/^([!#^%~])/.test(line)))
        for(const {id} of works.filter(early)) {
            if(guidedWorks[id])total.guided+=words(guidedWorks[id].paragraphs)
            if(portraitStudies[id])total.portraits+=words(portraitStudies[id].paragraphs)
        }
        return total
    }""")

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    errors = []
    def open_page(legacy):
        page = browser.new_page(viewport={'width':390,'height':844})
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/*', serve)
        if legacy:
            # Restore the complete editorial scripts in the generated order.
            def original(route):
                path=root/route.request.url[len(base):].split('?')[0]
                names=path.read_text().splitlines()[0].split(' from ')[1].split()
                scripts=[(root/'research'/(name+'.js')).read_text() for name in names]
                route.fulfill(body='\n;\n'.join(scripts),content_type='text/javascript')
            page.route('**/records/guides-*.js*',original)
        page.goto(base+'#gallery',wait_until='domcontentloaded')
        return page
    canonical = open_page(True)
    baseline = snapshot(canonical)
    totals = count(canonical)
    canonical.wait_for_load_state('networkidle')
    canonical.close()
    p = open_page(False)
    assert p.evaluate('Object.values(guidedWorks).filter(s=>s.chunk!=null).length') == 252
    p.route('**/records/study-*.json',lambda r:r.abort(),times=1)
    p.evaluate("location.hash='12_1'")
    p.get_by_role('button',name='Try again',exact=True).focus()
    p.keyboard.press('Enter')
    p.locator('.italianReading').wait_for()
    assert p.evaluate("document.activeElement.getAttribute('aria-label')==='Guided reading'")
    p.evaluate("location.hash='search'")
    p.route('**/records/study-*.json',lambda r:r.abort(),times=1)
    p.locator('#query').fill('patchwork masonry skyline')
    p.get_by_text('Retry full search',exact=True).click()
    p.locator('#results a[href="#18_8"]').wait_for()
    p.evaluate('StudyText.all()')
    current = snapshot(p)
    for key in baseline:
        assert current[key] == baseline[key], key
    assert count(p) == totals
    print(len(current['studies']), 'guided studies,',len(current['works']), 'views including later material')
    print(totals, sum(totals.values()))
    p.wait_for_load_state('networkidle')
    assert not errors, errors
    browser.close()
