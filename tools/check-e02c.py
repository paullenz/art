"""Run offline from the repository root. Check the projection, images and comparisons."""
import json,os,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
root = Path.cwd()
base = 'https://localhost/art/'
def serve(route):
    url=route.request.url.split('?')[0]
    path=(root/(url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

import hashlib
items=json.loads(Path('research/e02c/objects.json').read_text())
assert len(items)==17
for k,v in items.items():
    assert v['license'] in ['Public domain','CC0','CC BY-SA 4.0'] and v['dimensions']
    assert hashlib.sha256(Path(v['path']).read_bytes()).hexdigest()==v['sha256']
    assert '\t'.join([k,v['rights'],v['license'],v['license'],'local']) in Path('rights/gallery.tsv').read_text()
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in (320,390,1280):
        page=b.new_page(viewport={'width':width,'height':850})
        page.route('**/*',serve)
        page.set_default_timeout(12000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        def go(k):
            page.evaluate('k=>location.hash=k',k)
            page.wait_for_function('k=>window.previous===k.split("/")[0]',arg=k)
        def fits():
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,page.url)
        page.goto(base+'#search',wait_until='domcontentloaded')
        page.locator('#query').fill('ring pull')
        page.locator('#results a[href="#43_39"]').wait_for()
        go('gallery')
        page.locator('a[href="#measure"]').first.click()
        page.locator('#board').wait_for()
        assert page.locator('main .tile').count()==15
        assert 'gap is 0.5' in page.locator('#markReadout').inner_text()
        page.locator('#overlap').press('Enter')
        for key in ['Home','End']:
            page.locator('#board').press(key)
            assert 'coincide' in page.locator('#markReadout').inner_text()
        page.locator('#startOver').click()
        for i,ref in enumerate(['2 Peter','1 John','2 Timothy','Mark 12']):
            page.locator('#names button').nth(i).click()
            assert ref in page.locator('#warning').inner_text()
            fits()
        for route,heading in [('a43','An arm sent on ahead'),('t11','The point of a lute'),('t28','An awkward present for the council')]:
            page.locator('a[href="#'+route+'/measure"]').first.click()
            page.wait_for_function("title=>document.activeElement.textContent===title",arg=heading)
            go("measure")
        for k in ['a43','t11','t28',*items]:
            go(k)
            assert page.locator('main a[href="#measure"]').count()
            if k in items:
                page.locator('main .italianReading h2').wait_for()
                page.locator('main figure.plate img').first.evaluate('im=>im.decode()')
                assert page.locator('.italianReading a[title]').count()
                if k in ['43_46','43_47']:
                    assert page.locator('main figure.plate .credit a[href*="by-sa/4.0"]').count()
                fits()
                pair=page.evaluate('k=>guidedWorks[k].pair',k)
                go('compare/'+k+'/'+pair)
                page.wait_for_function("k=>document.querySelector('main p.lead')?.textContent===studyQuestions[k]",arg=k)
            fits()
        assert not errors,errors
        print(width,'17 studies and comparisons, projection, four warnings and three chapter routes passed',flush=True)
        page.close()
    b.close()
