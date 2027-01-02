"""Check the in-page essay comparisons in both orders. Run from the repo root."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path.cwd()
base = 'https://localhost/art/'


def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(base):] or 'index.html')).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        return route.fulfill(path=path)
    return route.abort()


def check_pairs(page):
    page.goto(base + '#compare', wait_until='domcontentloaded')
    result = page.evaluate("""async () => {
      main.hidden=true
      const canon = ids => [...ids].sort().join('/')
      const long = new Set(Object.keys(pairReadings).map(k=>canon(k.split('/'))))
      const expected = new Map()
      const fail = (pair,why) => {throw new Error(pair+' · '+why)}
      await ChapterText.all()
      // Use the displayed passages, including any omissions in the public edition.
      const t = document.createElement('template')
      for(const o of topics.filter(o=>essays[o.id])){
        t.innerHTML=chapters(o)
        OptionalReading.prepare(o.id,t.content)
        for(const a of t.content.querySelectorAll('.passage a[href^="#compare/"]')){
          const ids=a.getAttribute('href').split('/').slice(1)
          const k=canon(ids)
          if(ids.length!==2||ids.some(id=>!inPeriod(W[id])||W[id].external)||long.has(k))continue
          const h=a.closest('.passage').querySelector('h2[id^="part-"]')
          const url='#'+o.id+'/section/'+(Number(h.id.slice(5))+1)
          if(!expected.has(k))expected.set(k,new Map())
          expected.get(k).set(url,h.textContent)
        }
      }
      const seen = new Set()
      let passages=0
      for(const [k,links] of expected){
        const paras=essayComparisons[k]
        if(!paras?.length||paras.some(p=>!p.trim()||p.includes('Choose one detail that both works share')))fail(k,'missing text')
        if(seen.has(paras.join(' ')))fail(k,'duplicate text')
        seen.add(paras.join(' '))
        passages+=links.size
        const [left,right]=k.split('/')
        for(const ids of [[left,right],[right,left]]){
          compare(...ids)
          Explore.after('compare')
          const pics=Array.from(main.querySelectorAll('.pair img[data-picture]'),e=>e.dataset.picture)
          if(pics.join('/')!==ids.join('/'))fail(k,'incorrect works')
          const copy=Array.from(main.querySelectorAll('.openingObservation,.essayPair > p'),p=>p.textContent)
          if(copy.join(' ')!==paras.join(' '))fail(k,'reading differs')
          const refs=main.querySelectorAll('.essayPair .picturePassage a')
          if(refs.length!==links.size||[...refs].some(a=>!links.has(a.hash)||!a.textContent.includes(links.get(a.hash))))fail(k,'incorrect essay link')
        }
      }
      if(!seen.size||seen.size!==Object.keys(essayComparisons).length)throw new Error('Unlinked comparison')
      main.hidden=false
      return [seen.size,passages]
    }""")
    print('Pairs in both orders, distinct passages', result, flush=True)


def follow(page):
    if page.url != "about:blank":
        page.goto("about:blank")
    page.goto(base + '#compare/13_5/12_3', wait_until='domcontentloaded')
    page.locator('.openBoth').click()
    page.locator('dialog .viewReading summary').click()
    assert page.locator('dialog .viewReading p').all_text_contents() == page.locator(
        'main .openingObservation, main .essayPair > p').all_text_contents()
    page.locator('dialog [data-close]').click()
    page.locator('.essayPair a[href="#a12/section/5"]').click()
    page.wait_for_function("document.activeElement.id==='part-4'")
    page.locator('.passage a[href="#compare/12_3/13_5"]').first.click()
    page.locator('.essayPair').wait_for()
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    page.go_back()
    page.wait_for_url(base+'#a12/section/5')
    page.locator('#part-4').wait_for()
    print('Viewer, essay and return links at', page.viewport_size['width'], flush=True)


with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM'), args=['--no-sandbox'])
    errors = []
    for width in [1280, 390]:
        page = browser.new_page(viewport={'width': width, 'height': 844}, has_touch=width<700,
                                reduced_motion='reduce')
        page.set_default_timeout(10000)
        page.on('pageerror', lambda error: errors.append(str(error)))
        page.route('**/*', serve)
        if width==1280:
            check_pairs(page)
        follow(page)
        page.close()
    browser.close()
    assert not errors, errors[:3]
