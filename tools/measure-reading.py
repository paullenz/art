"""Cold public Pages checks. Use a fresh browser context for every reading.
Run with Python Playwright and Chromium. No sign-in or saved notes are used.
"""
from playwright.sync_api import sync_playwright
import os

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for route,width in [('',390),('',1280),('',1280),('',390),('#12_1',390),('#12_1',1280)]:
        page=browser.new_page(viewport={'width':width,'height':844},is_mobile=width==390,has_touch=width==390)
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.on('requestfailed',lambda request:errors.append(request.url))
        page.on('response',lambda r:errors.append((r.url,r.status)) if r.status>=400 else None)
        page.add_init_script('performance.setResourceTimingBufferSize(3000)')
        page.goto('https://paullenz.github.io/art/'+route,wait_until='load',timeout=90000)
        if route:
            page.locator('.italianReading').wait_for()
            print('Reading visible by',page.evaluate('performance.now()'),'ms',flush=True)
        else:
            page.wait_for_timeout(2500)
        metrics=page.evaluate("""()=>{
            const nav=performance.getEntriesByType('navigation')[0]
            const resources=performance.getEntriesByType('resource')
            const scripts=resources.filter(r=>r.initiatorType==='script')
            const sum=(items,key)=>items.reduce((n,r)=>n+r[key],0)
            return {
              heading:document.querySelector('h1').textContent,
              requests:resources.length+1,
              bytes:nav.transferSize+sum(resources,'transferSize'),
              scripts:scripts.length,
              scriptBytes:sum(scripts,'transferSize'),
              decoded:sum(scripts,'decodedBodySize'),
              paint:performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
              firstByte:nav.responseStart,
              afterFirstByte:nav.loadEventEnd-nav.responseStart,
              load:nav.loadEventEnd
            }
        }""")
        print(width,route,metrics,errors,flush=True)
        page.context.close()
    browser.close()
