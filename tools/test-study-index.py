"""From repo root run python tools/test-study-index.py with Playwright + Chromium.
Set CHROMIUM for a custom executable. Requests stay inside this test context.
"""
import os, json, re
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
            # Rebuild the unmodified editorial script order in an isolated page.
            def original(route):
                html=(root/'index.html').read_text()
                src=json.loads((root/'tools/reading-sources.json').read_text())
                names='early-italy gallery-routes bruges florence italy workshops scale succession sites arras miniatures limning iberia workshops-iberia buildings women-publishing women-workshop q15-gaspar-vaz gaspar-vaz-studies q15-michelozzo michelozzo-studies q15-robbia robbia-studies siena-font'
                idx=src.index('GUIDES')
                src[idx:idx+1]=['research/'+name+'.js' for name in names.split()]
                body=html[:html.index('<script src=')]+''.join('<script src="'+n+'"></script>' for n in src)+html[html.rindex('</script>')+9:]
                route.fulfill(body=body,content_type='text/html')
            page.route(base,original)
        page.goto(base+'#gallery',wait_until='domcontentloaded')
        return page
    def searches(page):
        page.evaluate("location.hash='search'")
        answers={}
        for value in ['patchwork masonry skyline','perspectvie','Dürer','duccio','fountain','van Eyck before 1450','Burgundy','Teerlinc','Ognissanti','under-drawing','église','Lorenzo','zzqxx']:
            page.locator('#query').fill(value)
            page.wait_for_function("document.querySelector('#readingStatus').textContent===''")
            answers[value]=page.locator('#results .tile').evaluate_all("xs=>xs.map(x=>x.hash)")
        return answers
    canonical = open_page(True)
    baseline = snapshot(canonical)
    totals = count(canonical)
    expected=searches(canonical)
    canonical.wait_for_load_state('networkidle')
    canonical.close()
    p = open_page(False)
    assert p.evaluate('Object.values(guidedWorks).filter(s=>s.chunk!=null).length') == 277
    p.route('**/records/study-*.json',lambda r:r.abort(),times=1)
    p.evaluate("location.hash='12_1'")
    p.get_by_role('button',name='Try again',exact=True).focus()
    p.keyboard.press('Enter')
    p.locator('.italianReading').wait_for()
    assert p.evaluate("document.activeElement.getAttribute('aria-label')==='Guided reading'")
    p.evaluate("location.hash='search'")
    p.route('**/records/terms-*.json',lambda r:r.abort(),times=1)
    p.locator('#query').fill('patchwork masonry skyline')
    p.get_by_text('Retry full search',exact=True).click()
    p.locator('#results a[href="#18_8"]').wait_for()
    actual=searches(p)
    assert actual==expected,[k for k in expected if expected[k]!=actual[k]]
    assert p.evaluate('Object.values(guidedWorks).filter(s=>s.chunk!=null).length')>200
    p.route('**/records/chapters-*.json',lambda r:r.abort(),times=1)
    p.evaluate("location.hash='a12'")
    p.get_by_role('button',name='Retry chapter').click()
    p.locator('.reading .passage').first.wait_for()
    assert '§' not in p.locator('main').inner_text()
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
