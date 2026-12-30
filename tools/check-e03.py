"""Run offline from the repository root. Check the mirror, images and comparisons."""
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
items=json.loads(Path('research/e03/objects.json').read_text())
assert len(items)==21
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
        page.locator('#query').fill('gunwale')
        page.locator('#results a[href="#42_4"]').wait_for()
        go('gallery')
        page.locator('a[href="#antwerp"]').first.click()
        page.locator('#fish0').wait_for()
        assert page.locator('main .tile').count()==21
        for i in range(6):
            page.locator('#fishDetails button').nth(i).press('Enter')
            page.locator('#flipFish').press('Enter')
            assert 'mirrored' in page.locator('#fish0').get_attribute('alt')
            page.locator('#bothFish').click()
            assert page.locator('#fish0').get_attribute('src')=='plates/42_5.jpg'
            fits()
            page.locator('#bothFish').click()
            page.locator('#flipFish').press('Enter')
        for route,heading in [('a42','The boy points too'),('t59','Two names for a shop')]:
            page.locator('a[href="#'+route+'/antwerp"]').first.click()
            page.wait_for_function("title=>document.activeElement.textContent===title",arg=heading)
            go("antwerp")
        for k in ['a42','t59','21_3',*items]:
            go(k)
            assert page.locator('main a[href="#antwerp"]').count()
            if k in items:
                page.locator('main .italianReading h2').wait_for()
                page.locator('main figure.plate img').first.evaluate('im=>im.decode()')
                assert page.locator('.italianReading a[title]').count()
                fits()
                pair=page.evaluate('k=>guidedWorks[k].pair',k)
                go('compare/'+k+'/'+pair)
                page.wait_for_function("k=>document.querySelector('main p.lead')?.textContent===studyQuestions[k]",arg=k)
            fits()
        go('42_2')
        page.locator('main a[href="#course/13"]').last.click()
        page.get_by_text('Did the king move?',exact=True).wait_for()
        fits()
        page.locator('main a[href="#42_2"]').last.click()
        page.locator('main .italianReading h2').wait_for()
        assert not errors,errors
        print(width,'21 studies and comparisons, mirroring, six views and two chapter routes passed',flush=True)
        page.close()
    b.close()
