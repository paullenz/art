"""Reconcile Year One comparisons and field guides with the 13:13 review.
Run with CHROMIUM set to the browser executable if needed. This never contacts
a remote institution or signs off an interpretation.
"""
import json
import os
from collections import Counter
from pathlib import Path
from urllib.parse import urldefrag
from playwright.sync_api import sync_playwright
from audit_ar29 import BASE, register, require, fingerprint

root = Path(__file__).resolve().parents[1]


def artifact(name):
    src = (root / "audit" / name).read_text()
    if name.endswith(".jsonl"):
        return [json.loads(line) for line in src.splitlines()]
    return json.loads(src)


def serve(r):
    url = r.request.url.split('?')[0]
    f = (root / (url[len(BASE):] or "index.html")).resolve()
    if url.startswith(BASE) and root in f.parents and f.is_file():
        r.fulfill(path=f)
    else:
        r.abort()


def read(page, route):
    page.evaluate("""async route => {
        if(location.hash!=='#'+route){
            await new Promise((resolve,reject)=>{
              const t=setTimeout(()=>reject(Error(route)),8000)
              window.addEventListener('hashchange',()=>{clearTimeout(t);resolve()},{once:true})
              location.hash=route
            })
        }
        await new Promise(resolve=>requestAnimationFrame(resolve))
        document.querySelectorAll('main details').forEach(d=>d.open=true)
    }""",route)


def verify(page):
    page.route('**/*',serve)
    page.goto(BASE+'#course',wait_until='domcontentloaded')
    page.evaluate('async()=>{await StudyText.all();await ChapterText.all()}')
    uses=artifact('gallery-uses-1313.jsonl')
    guides=artifact('field-guides-1313.jsonl')
    directions=artifact('comparison-passages-1313.json')
    require(directions['edition']==edition['edition'],'Edition label mismatch')
    chapters=directions['passages']
    unique={}
    for u in uses:
        require(u['reading'].strip() and u['references'],str(u['route']))
        key=u['route']
        expected=[u['work'],u['heading'],[r[:2] for r in u['references']]]
        require(unique.setdefault(key,expected)==expected,'Repeated study '+key)
    require(page.evaluate("""ids=>Object.fromEntries(ids.map(i=>{
        const g=guidedWorks[i]
        return [i,[W[i].title,g.heading,g.refs]]
    }))""",list(unique))==unique,'Study identity, source order or wording changed')
    for n in range(1,25):
        read(page,'course/'+str(n))
        info=page.evaluate("""()=>{
            const find=prefix=>[...document.querySelectorAll('main details')].find(
                d=>d.querySelector('summary')?.textContent.startsWith(prefix))
            const list=(box,css)=>box?[...box.querySelectorAll(css)].map(a=>a.hash.slice(1)):[]
            const group=box=>[list(box,'ol a'),box?.querySelector('p')?.innerText.trim()||'']
            const c=find('Optional comparison ·')
            return [document.querySelector('main h1').textContent.trim(),
                    group(find('Gallery seminar ·')),group(c),list(c,'ul a'),
                    list(document,'main a[href^="#visits/"]').filter(k=>k.split('/').length===2)]
        }""")
        for j,slot in enumerate(['gallery','optional_comparison'],1):
            rows=[u for u in uses if u['week']==n and u['slot']==slot]
            require(info[j][0]==[u['route'] for u in rows],str((n,slot)))
            require(all(u['lesson']==info[0] and u['task']==info[j][1] for u in rows),'Prompt '+str(n))
        require(info[3]==[k for k,_,_ in chapters.get(str(n),[])],'Comparison '+str(n))
        require(info[4]==[g['route'] for g in guides if g['week']==n],'Field guide '+str(n))
    for group in chapters.values():
        for key,_,heading in group:
            read(page,key)
            require(heading in page.locator('main').inner_text(),key+' · '+heading)
    for g in guides:
        read(page,g['route'])
        info=page.evaluate("""()=>[document.querySelector('main h1').innerText,
             [...document.querySelectorAll('main a')].map(a=>[a.innerText,a.getAttribute('href')])]""")
        require(info==[g['title'],g['links']],g['route'])
        require('#course/'+str(g['week']) in [u for _,u in info[1]],'Wrong return '+g['route'])
    print(Counter(u['role'] for u in uses),len(unique),'distinct studies,',
          len({urldefrag(r[1]).url for u in uses for r in u['references']}),'reference targets')
    print(sum(map(len,chapters.values())),'chapter sections,',len(guides),'guides,',
          sum(len(g['added']) for g in guides),'new external links')


if __name__=='__main__':
    edition=artifact('reading-evidence-1313.json')
    require(fingerprint(root)==edition['fingerprint'],'Check out the recorded runtime first')
    require(len(register())==600,'Historical register')
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
        p=b.new_page(viewport={'width':390,'height':840},service_workers='block')
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        verify(p)
        require(not errors,str(errors))
        b.close()
