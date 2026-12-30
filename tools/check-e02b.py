"""Run offline from the repository root. Check the panel viewer, images and comparisons."""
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
items=json.loads(Path('research/e02b/objects.json').read_text())
assert len(items)==12
for k,v in items.items():
    assert v['license'] in ['Public domain','CC0'] and v['dimensions']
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
        page.locator('#query').fill('heraldic')
        page.locator('#results a[href="#43_28"]').wait_for()
        go('gallery')
        page.locator('a[href="#paintings"]').first.click()
        page.locator('#sequence').wait_for()
        assert page.locator('main .tile').count()==12
        for i,ids in enumerate([[28,29],[20,21,22],[19,24,23]]):
            page.select_option('#sequence',index=i)
            for n in ids+[ids[0]]:
                assert page.locator('#paintFrame a').get_attribute('href')=='#43_'+str(n)
                page.locator('#paintFrame img').evaluate('im=>im.decode()')
                fits()
                page.locator('#turnPanel').press('Enter')
        for route,heading in [("a43","The first grey hair"),("t26","Fifty beads for Stephen Paumgartner")]:
            page.locator('a[href="#'+route+'/paintings"]').first.click()
            page.wait_for_function("title=>document.activeElement.textContent===title",arg=heading)
            go("paintings")
        for k in ['a43','t26',*items]:
            go(k)
            assert page.locator('main a[href="#paintings"]').count()
            if k in items:
                page.locator('main .italianReading h2').wait_for()
                page.locator('main figure.plate img').first.evaluate('im=>im.decode()')
                assert page.locator('.italianReading a[title]').count()
                fits()
                pair=page.evaluate('k=>guidedWorks[k].pair',k)
                go('compare/'+k+'/'+pair)
                page.wait_for_function("k=>document.querySelector('main p.lead')?.textContent===studyQuestions[k]",arg=k)
            fits()
        assert not errors,errors
        print(width,'12 studies, 12 comparisons, three sequences and both chapter routes passed',flush=True)
        page.close()
    b.close()
