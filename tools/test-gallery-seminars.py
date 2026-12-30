"""Resolve the readings in the two gallery sections separately. No external requests."""
from pathlib import Path
import json
import os
from playwright.sync_api import sync_playwright
from audit_ar29 import BASE

root = Path.cwd()
def serve(route):
    url = route.request.url.split('?')[0]
    path = (root / (url[len(BASE):] or 'index.html')).resolve()
    if url.startswith(BASE) and root in path.parents and path.is_file():
        route.fulfill(path=path)
    else:
        route.abort()

def inspect(browser, width):
    p = browser.new_page(viewport={'width':width,'height':850},service_workers='block')
    errors = []
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',serve)
    p.goto(BASE+'#course',wait_until='domcontentloaded')
    p.evaluate('async()=>{await StudyText.all();await ChapterText.all()}')
    rows = []
    for line in Path('audit/course-map.jsonl').read_text().splitlines():
        lesson=json.loads(line)
        week=lesson['week']
        p.evaluate("n=>location.hash='course/'+n",week)
        p.wait_for_function("t=>document.querySelector('main h1')?.textContent===t",arg=lesson['title'])
        tasks=p.evaluate("""()=>[...document.querySelectorAll('main details.courseBox')]
          .filter(d=>/^(Gallery seminar|Optional comparison)/.test(d.querySelector('summary')?.textContent))
          .map(d=>{
            d.open=true
            const title=d.querySelector('summary').textContent
            const ids=[...d.querySelectorAll('ol a')].map(a=>{
              const id=a.hash.slice(1)
              if(!a.textContent.includes(guidedWorks[id].heading))throw Error('Heading '+id)
              return id
            })
            return {title,ids}
          })""")
        for task in tasks:
            assert task['ids'],task
            for k in task['ids']:
                p.evaluate("k=>location.hash=k",k)
                p.wait_for_function("""k=>document.querySelector('main h1')?.textContent===W[k].title &&
                    document.querySelector('main').textContent.includes(guidedWorks[k].heading)""",arg=k)
                row=p.evaluate("""async k=>{
                  const g=guidedWorks[k],links=[...document.querySelectorAll('main a')].map(a=>a.href)
                  const missing=g.refs.filter(a=>!links.includes(new URL(a[1],location.href).href))
                  if(missing.length)throw Error(k+' missing '+JSON.stringify(missing))
                  if(!g.paragraphs.length||/§[0-9]+§/.test(document.querySelector('main').textContent))throw Error(k+' text')
                  if(W[k].external){
                    if(!links.includes(W[k].rights))throw Error(k+' missing source')
                  }else{
                    const img=document.querySelector('main figure.plate img')
                    img.loading='eager'
                    await img.decode()
                    if(!img.naturalWidth)throw Error(k+' photo')
                  }
                  return [k,g.heading,Boolean(W[k].external),g.refs.length]
                }""",k)
                rows.append([week,task['title'].split(' · ')[0],*row])
    assert not errors,errors
    p.close()
    print(width,len(rows),'links',len({r[2] for r in rows}),'distinct studies',flush=True)
    return rows

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    small=inspect(browser,390)
    print(json.dumps(small,ensure_ascii=False),flush=True)
    assert small==inspect(browser,1280)
    browser.close()
