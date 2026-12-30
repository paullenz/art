"""Compare the current edition loaded eagerly and on demand.
The older source reconstruction in test-study-index.py predates BIG29.
Run python tools/test-release-index.py with Playwright and Chromium.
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
    def open_page(preload):
        page = browser.new_page(viewport={'width':390,'height':844})
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/*', serve)
        page.goto(base+'#gallery',wait_until='domcontentloaded')
        if preload:
            page.evaluate("async()=>{await StudyText.all();await ChapterText.all()}")
        return page
    def searches(page):
        page.evaluate("location.hash='search'")
        answers={}
        for value in ['patchwork masonry skyline','perspectvie','Dürer','duccio','fountain','van Eyck before 1450','Burgundy','Teerlinc','Ognissanti','under-drawing','église','Lorenzo','zzqxx']:
            page.locator('#query').fill(value)
            page.wait_for_function("document.querySelector('#readingStatus').textContent===''")
            answers[value]=page.locator('#results .tile').evaluate_all("xs=>xs.map(x=>x.hash)")
        return answers
    eager = open_page(True)
    baseline = snapshot(eager)
    totals = count(eager)
    for artist, count_expected in [(174, 2), (175, 2), (176, 4)]:
        keys = eager.evaluate("i=>A[i].keys",artist)
        assert len(keys)==count_expected,keys
        for key in keys:
            assert eager.evaluate("k=>W[k].external===true",key)==(key not in {"176_2","176_3","176_4"}),key
        for key in ['a'+str(artist),*keys]:
            eager.evaluate("k=>location.hash=k",key)
            eager.wait_for_function("k=>window.previous===k",arg=key)
            assert eager.locator('main h1').first.inner_text()==eager.evaluate(
                "k=>entry(k).title",key),key
    expected=searches(eager)
    assert '#a176' in expected['perspectvie']
    eager.wait_for_load_state('networkidle')
    eager.close()
    p = open_page(False)
    assert p.evaluate('Object.values(guidedWorks).filter(s=>s.chunk!=null).length') == 361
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
    p.evaluate('ChapterText.all()')
    current = snapshot(p)
    for key in baseline:
        assert current[key] == baseline[key], key
    assert count(p) == totals
    print(len(current['studies']), 'guided studies,',len(current['works']), 'views including later material')
    print(totals, sum(totals.values()))
    p.wait_for_load_state('networkidle')
    assert not errors, errors
    browser.close()
