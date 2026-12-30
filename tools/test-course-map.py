"""Run from the repository root. Use fresh contexts and synthetic notes only."""
from pathlib import Path
import json
import os
from playwright.sync_api import sync_playwright

ROOT = Path.cwd()
BASE = 'https://localhost/art/'
ROWS = [json.loads(line) for line in Path('audit/course-map.jsonl').read_text().splitlines()]
assert [r['week'] for r in ROWS] == list(range(1,25))

def serve(route):
    url = route.request.url.split('?')[0]
    path = (ROOT / (url[len(BASE):] or 'index.html')).resolve()
    if url.startswith(BASE) and ROOT in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

def check(browser, width):
    page = browser.new_page(viewport={'width':width, 'height':844}, service_workers='block')
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*', serve)
    page.set_default_timeout(12000)
    page.goto(BASE+'#course', wait_until='domcontentloaded')
    page.evaluate('async()=>{await StudyText.all();await ChapterText.all()}')
    page.evaluate("""() => {
      window.openStudy = async route => {
        location.hash = route
        for(let i=0;i<240;i++) {
          await new Promise(resolve=>requestAnimationFrame(resolve))
          if((!route.startsWith('course/') || document.querySelector('main h1')?.textContent.trim()===syllabus[Number(route.split('/')[1])-1].title) && window.previous===route.split('/')[0] && document.querySelector('main h1')
             && (!/^[at]\\d+$/.test(route) || document.querySelector('main .passage'))) return
        }
        throw Error('Could not load '+route)
      }
    }""")
    trips = 0
    for row in ROWS:
        n = row['week']
        result = page.evaluate("""async r=>{
          const week='course/'+r.week
          const check=(x,s)=>{if(!x)throw Error(week+' '+s)}
          const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
          const lesson=()=>{
            check(document.querySelector('main h1').textContent.trim()===r.title,'title')
            check(document.documentElement.scrollWidth<=innerWidth+1,'overflow')
          }
          await openStudy(week)
          lesson()
          const w=syllabus[r.week-1]
          check(same(w.pair,r.pair)&&same(w.readings,r.readings),'assignment')
          const assigned=[...document.querySelectorAll('main .setReading a')].map(a=>a.hash.slice(1))
          check(same(assigned,r.set_reading),'set readings')
          const links=[...document.querySelectorAll('main a')].map(a=>a.hash.slice(1))
          if(r.week<24)check(links.includes('course/'+(r.week+1)),'next lesson')
          check(document.querySelector('#notes')&&document.querySelector('#courseDownload'),'notebook')
          const heading=[...document.querySelectorAll('main small')].find(e=>e.textContent==='At the source')
          const actual=heading?[...heading.nextElementSibling.querySelectorAll('a')].map(a=>a.href):[]
          check(same(actual,r.sources.map(k=>new URL(library.sources[k][1]).href)),'sources')
          const note=[...document.querySelectorAll('main details')].find(d=>d.querySelector('summary')?.textContent==='If a reading is unavailable')
          check(note,'missing reading alternative')
          const alternatives=[...note.querySelectorAll('a')].map(a=>a.href)
          check(same(alternatives,r.alternatives.map(u=>new URL(u).href)),'reading alternatives')
          note.open=true
          lesson()
          const routes=[...r.pair,...new Set([...r.readings,...assigned]),'compare/'+r.pair.join('/')]
          for(const route of routes){
            check(links.includes(route),'missing link '+route)
            await openStudy(route)
            check(location.hash==='#'+route,route)
            if(assigned.includes(route)){
              check(document.querySelector('.courseReturn a')?.hash==='#'+week,'return from '+route)
              const field=document.querySelector('textarea[aria-label="Private note"]')
              check(field,'notebook on '+route)
              const note='Synthetic study '+r.week+' '+route
              field.value=note
              field.dispatchEvent(new Event('input',{bubbles:true}))
              await openStudy(week)
              await openStudy(route)
              check(document.querySelector('textarea[aria-label="Private note"]').value===note,'saved note on '+route)
            }
            await openStudy(week)
            lesson()
          }
          return routes.length
        }""",row)
        trips += result
        assert not errors, (n, errors)
        if n%6==0: print(width,n,trips,flush=True)
    page.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in (320,390,1280):
        check(browser,width)
    browser.close()
