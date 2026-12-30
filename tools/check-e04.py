"""Check the Veneto profiles, plates, citations, search and comparisons offline."""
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
items=json.loads(Path('research/e04/objects.json').read_text())
assert len(items)==14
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
        for term,k in zip(['chalcedony','Negretti','Mantuana','Cornelio','Anianus','Gradenigo'],range(177,183)):
            page.locator('#query').fill(term)
            page.locator(f'#results a[href="#a{k}"]').wait_for()
        go('gallery')
        page.locator('main a[href="#veneto"]').first.click()
        page.wait_for_selector('main a[href="#a181"]')
        assert page.locator('main .tile').count()==6
        fits()
        pairs=set(page.locator('main a[href^="#compare/"]').evaluate_all('xs=>xs.map(x=>x.hash.slice(1))'))
        for n in range(177,183):
            go('a'+str(n))
            assert page.locator('.passage h2').count()>=6,n
            assert page.locator('.bibliog').count()
            assert page.evaluate('n=>tiesFor("a"+n).length>0',n)
            pairs.update(page.locator('.passage a[href^="#compare/"]').evaluate_all('xs=>xs.map(x=>x.hash.slice(1))'))
            for im in page.locator('main .plate img').all():
                im.evaluate('i=>i.decode()')
            fits()
        assert page.evaluate('A[177].keys.includes("177_3")&&A[180].keys.includes("177_3")&&works.filter(x=>x.id==="177_3").length===1')
        for k,v in items.items():
            go(k)
            im=page.locator('main .plate img').first
            assert im.evaluate('async i=>{await i.decode();return [i.naturalWidth,i.naturalHeight]}')==v['size']
            links=page.locator('main .plate a').evaluate_all('xs=>xs.map(x=>x.href)')
            assert v['record'] in links and v['rights'] in links,(k,links)
            if 'BY-SA' in v['license']:assert any('/by-sa/4.0/' in x for x in links)
            if v['license']=='CC0':assert any('zero/1.0' in x for x in links)
            if k=='177_3':
                im.focus()
                page.keyboard.press('Enter')
                page.locator('dialog[open] img').evaluate('i=>i.decode()')
                page.keyboard.press('Escape')
            fits()
        for pair in sorted(pairs):
            go(pair)
            page.wait_for_function('p=>p.split("/").slice(1).every(k=>document.querySelector("main img[src=\\""+(W[k].path||k+".webp")+"\\"]"))',arg=pair)
            fits()
        assert not errors,errors
        print(width,'6 artists, 14 plates,',len(pairs),'comparisons passed',flush=True)
        page.close()
