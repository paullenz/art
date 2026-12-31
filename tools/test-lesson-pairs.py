"""Exercise every required comparison offline, counting external plates separately."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from audit_ar29 import BASE

root = Path.cwd()
lessons = [json.loads(x) for x in Path('audit/course-map.jsonl').read_text().splitlines()]
assert [r['week'] for r in lessons] == list(range(1,25))

def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(BASE):] or 'index.html')).resolve()
    if url.startswith(BASE) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

def check(browser, width):
    page = browser.new_page(viewport={'width':width,'height':844}, service_workers='block')
    errors = []
    page.on('pageerror', lambda e:errors.append(str(e)))
    page.route('**/*',serve)
    page.goto(BASE+'#course',wait_until='domcontentloaded')
    page.evaluate('async()=>{await StudyText.all(); await ChapterText.all()}')
    totals = [0,0]
    for r in lessons:
        route = 'course/'+str(r['week'])
        page.evaluate('r=>location.hash=r',route)
        page.wait_for_function("s=>document.querySelector('main h1')?.textContent===s",arg=r['title'])
        link = page.locator('main a.more[href="#compare/'+('/'.join(r['pair']))+'"]').first
        advertised = 'shared zoom' in link.text_content()
        link.evaluate('a=>a.click()')
        page.wait_for_function("""ids=>ids.join('/')===[...document.querySelectorAll('main .pair select')].map(s=>s.value).join('/')""",arg=r['pair'])
        result = page.evaluate("""async ids=>{
          const seen=[], outside=[]
          for(const [i,panel] of [...document.querySelectorAll('main .pair>div')].entries()){
            const item=W[ids[i]], picture=panel.querySelector('figure.plate img')
            if(item.external){
              if(picture || ![...panel.querySelectorAll("a")].some(a=>a.href===item.rights)) throw Error("Source link "+item.id)
              outside.push(item.id)
            }else{
              picture.loading='eager'
              await picture.decode()
              if(!picture.naturalWidth || !picture.getBoundingClientRect().width) throw Error('Invisible '+item.id)
              seen.push({picture,i})
            }
          }
          const zoom=document.querySelector('main .sharedZoom input[type=range][aria-label^="Zoom "]')
          const caption=seen.length===2?'Zoom both works':'Zoom work '+(seen[0].i+1)+' only'
          if(zoom.getAttribute('aria-label')!==caption) throw Error('Mislabeled '+ids)
          zoom.value=2
          zoom.dispatchEvent(new Event('input'))
          if(!seen.every(x=>x.picture.style.width==='200%'))throw Error('Zoom '+ids)
          document.querySelector('[data-fit]').click()
          if(zoom.value!=='1'||!seen.every(x=>x.picture.style.width==='100%')) throw Error('Reset '+ids)
          if(document.documentElement.scrollWidth>innerWidth+1)throw Error('Overflow '+ids)
          return [seen.length,outside.length]
        }""",r['pair'])
        assert advertised == (result[0]==2), route
        totals=[a+b for a,b in zip(totals,result)]
    assert not errors, errors
    print(width, len(lessons), 'pairs, decoded and zoomed', totals[0], 'external',totals[1],flush=True)
    page.close()

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    for width in (390,1280):
        check(browser,width)
    browser.close()
