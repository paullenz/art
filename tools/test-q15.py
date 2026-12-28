"""Q15 route checks in isolated local Chromium, including notes/export and image withholding.
Run from the repository root with Playwright. Set CHROMIUM for a custom browser executable.
"""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path.cwd()
base="https://localhost/art/"
def serve(route):
    url=route.request.url.split("?")[0]
    path=(root/(url[len(base):] or "index.html")).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get("CHROMIUM"))
    p=browser.new_page(accept_downloads=True)
    errors=[]
    p.on("pageerror",lambda e:errors.append(str(e)))
    p.route("**/*",serve)
    p.goto(base+"#gallery",wait_until="domcontentloaded")
    ev=p.evaluate
    def go(k):
     ev("k=>location.hash=k",k);p.locator('main h1').wait_for();p.wait_for_timeout(250)
    def fit():
     assert ev("document.documentElement.scrollWidth<=innerWidth+1"),(p.url,ev('document.documentElement.scrollWidth'))
     assert ev("document.querySelector('meta[name=robots]').content.includes('noindex')")
    for w in (320,390,1280):
     p.set_viewport_size(dict(width=w,height=844))
     for n,ids,pair in [(18,['68_1','73_1'],'68_1/73_1'),(21,['a169','169_1','169_2','169_3'],'169_1/169_2'),(22,['72_1'],'72_1/32_7'),(23,['74_1'],'74_1/25_3')]:
      go('course/'+str(n))
      p.locator('#notes').fill('Q15 week '+str(n)+' width '+str(w))
      fit()
      for id in ids:
       p.locator('.catalogueVisit a[href="#'+id+'"]').click()
       if id=='a169':p.locator('.reading .passage').first.wait_for()
       else:p.locator('.italianReading').wait_for()
       fit()
       assert p.locator('.courseReturn a[href="#course/'+str(n)+'"]').count()
       if id=='74_1':
        assert ev("W['74_1'].external")
        assert p.locator('main figure img').count()==0
        assert p.locator('main figure a[href*="smn.it"]').count()
       elif id!='a169':
        p.wait_for_function("()=>document.querySelector('main figure img')?.complete&&document.querySelector('main figure img').naturalWidth>0")
       p.locator('.courseReturn a').click()
       assert p.locator('#notes').input_value()=='Q15 week '+str(n)+' width '+str(w)
      p.locator('.catalogueVisit a[href="#compare/'+pair+'"]').click()
      p.locator('[data-scale]').click()
      fit()
      assert p.locator('.courseReturn a[href="#course/'+str(n)+'"]').count()
      if n==18:assert '32.2' in p.locator('#physicalScale').inner_text() and '23.8' in p.locator('#physicalScale').inner_text()
      if n==22:assert '88' in p.locator('#physicalScale').inner_text()
      p.locator('.courseReturn a').click()
      assert p.locator('#notes').input_value()=='Q15 week '+str(n)+' width '+str(w)
     with p.expect_download() as dl:p.locator('#courseDownload').click()
     data=dl.value.path().read_text()
     assert 'Q15 week 18 width '+str(w) in data and 'Q15 week 23 width '+str(w) in data
     print(w,'all four weeks, reading and comparison returns, notes and export OK',flush=True)
    go('search')
    p.locator('#query').fill('Verhulst')
    p.wait_for_function("document.querySelector('#readingStatus').textContent===''",timeout=25000)
    assert p.locator('#results a[href="#a169"]').count()
    ev('StudyText.all()')
    print(ev("Object.entries(guidedWorks).filter(([id])=>['68_1','72_1','73_1','74_1'].includes(id)).map(([id,x])=>[id,x.paragraphs.join(' ').split(/\\s+/).length])"))
    print(ev("works.filter(w=>w.year>=1250&&w.year<=1600).length"),ev("works.filter(w=>w.year>=1250&&w.year<=1600&&!w.external).length"))
    assert not errors,errors
    browser.close()
