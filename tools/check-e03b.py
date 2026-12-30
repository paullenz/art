"""Run offline from the repository root. Check the season selector, images and comparisons."""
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
items=json.loads(Path('research/e03b/objects.json').read_text())
assert len(items)==16
for k,v in items.items():
    assert v['license'] in ['Public domain','CC0','CC BY-SA 4.0'] and v['dimensions']
    assert hashlib.sha256(Path(v['path']).read_bytes()).hexdigest()==v['sha256']
    assert '\t'.join([k,v['rights'],v['license'],v['license'],'local']) in Path('rights/gallery.tsv').read_text()
v=json.loads(Path('research/e03b/comparison.json').read_text())
assert hashlib.sha256(Path(v['path']).read_bytes()).hexdigest()==v['sha256']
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
        page.locator('#query').fill('trudging')
        page.locator('#results a[href="#42_25"]').wait_for()
        go('gallery')
        page.locator('a[href="#seasons"]').first.click()
        page.locator('#seasonView').wait_for()
        for i,k in enumerate(['42_22',None,'42_23','42_1','42_24','42_25']):
            page.locator('.months button').nth(i).press('Enter')
            sel=page.locator('#seasonView figure img')
            assert sel.count()==(1 if k else 2)
            for im in sel.all():
                im.evaluate('i=>{i.loading="eager";return i.decode()}')
            if k:assert page.locator('#seasonView figure a').first.get_attribute('href')=='#'+k
            fits()
        page.locator('img[src*=patinir]').evaluate('i=>{i.loading="eager";return i.decode()}')
        for route,heading in [('a42','Six paintings against a debt'),('t58','How cold was the painted winter?'),('t13','A river that goes nowhere in particular')]:
            page.locator('a[href="#'+route+'/seasons"]').first.click()
            page.wait_for_function("title=>document.activeElement.textContent===title",arg=heading)
            go("seasons")
        page.locator('a[href="#a42/workshop"]').first.click()
        page.wait_for_function("document.activeElement.textContent==='A signature on a barrel'")
        for k in ['a42','t58','t13','42_1','42_9','42_11','69_1',*items]:
            go(k)
            assert page.locator('main a[href="#seasons"]').count()
            if k in items:
                page.locator('main .italianReading h2').wait_for()
                page.locator('main figure.plate img').first.evaluate('im=>im.decode()')
                assert page.locator('.italianReading a[title]').count()
                fits()
                pair=page.evaluate('k=>guidedWorks[k].pair',k)
                go('compare/'+k+'/'+pair)
                page.wait_for_function("k=>document.querySelector('main p.lead')?.textContent===studyQuestions[k]",arg=k)
            fits()
        go('seasons')
        page.locator('main a[href="#course/9"]').last.click()
        page.get_by_text('Who gets to be warm in January?',exact=True).wait_for()
        fits()
        page.locator('main a[href="#83_2"]').last.click()
        page.locator('main .italianReading h2').wait_for()
        assert not errors,errors
        print(width,'16 studies, comparisons, six seasons and three chapter routes passed',flush=True)
        page.close()
    b.close()
