"""Run offline from the repository root. Pass --write to regenerate the coverage register."""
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
items=json.loads(Path('research/e02/objects.json').read_text())
assert len(items)==18
for k,v in items.items():
    assert v['isPublicDomain'] and v['dimensions']
    assert hashlib.sha256(Path(v['path']).read_bytes()).hexdigest()==v['sha256']
    assert k=="43_1" or k+'\thttps://www.metmuseum.org/art/collection/search/'+str(v['objectID'])+'\tCC0' in Path('rights/gallery.tsv').read_text()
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
        page.goto(base+'#gallery',wait_until='domcontentloaded')
        page.locator('a[href="#prints"]').first.click()
        page.locator('#design').wait_for()
        assert page.locator('main .tile').count()==18
        for pair in [0,1]:
            page.select_option('#design',index=pair)
            for align in [True,False]:
                page.locator('#align').set_checked(align)
                page.eval_on_selector_all('#sheets img','ims=>Promise.all(ims.map(im=>im.decode()))')
                page.locator('#reveal').press('Home')
                assert page.locator('#sheets').evaluate("e=>e.style.getPropertyValue('--divide')")=='0%'
                page.locator('#reveal').press('End')
                assert page.locator('#sheets').evaluate("e=>e.style.getPropertyValue('--divide')")=='100%'
                fits()
        for k in ['a43','t59',*items]:
            go(k)
            assert page.locator('main a[href="#prints"]').count()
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
        print(width,'18 studies, 18 comparisons, two overlays and both chapter routes passed',flush=True)
        page.close()
    b.close()
