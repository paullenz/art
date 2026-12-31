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

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in [320,390,1280]:
        page=browser.new_page(viewport={'width':width,'height':850},service_workers='block')
        page.set_default_timeout(14000)
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.route('**/*',serve)
        page.goto(base+'#search',wait_until='domcontentloaded')
        # Search before opening any study.
        page.locator('#query').fill('stitches')
        page.wait_for_function("document.querySelector('#readingStatus')?.textContent===''")
        page.locator('#results a[href="#30_4"]').wait_for()
        rows=page.evaluate("""()=>works.filter(w=>w.year>=1250&&w.year<=1600).map(w=>{
          const g=guidedWorks[w.id]
          return {id:w.id,title:w.title,artist:A[w.a].id,...(w.contributors?{artists:w.contributors.map(([aid])=>aid)}:w.id==='177_3'?{artists:['a177','a180']}:{}),year:w.year,image:w.external?'source':'embedded',
            study:g?'guided':portraitStudies[w.id]?'portrait':'record',pair:g?.pair||null,
            weeks:syllabus.flatMap((s,i)=>s.pair.includes(w.id)?[i+1]:[])}
        }).sort((a,b)=>a.id.localeCompare(b.id,'en',{numeric:true}))""")
        assert len(rows)==len(set(r['id'] for r in rows))
        assert all(r['study']=='guided' for r in rows if r['weeks'])
        out=Path('audit/coverage.jsonl')
        data=''.join(json.dumps(r,ensure_ascii=False)+'\n' for r in rows)
        if '--write' in sys.argv and width==320:out.write_text(data)
        assert data==out.read_text()
        ids=page.evaluate("Object.keys(guidedWorks).filter(k=>guidedWorks[k].weeks)")
        assert len(ids)==16
        def go(route):
            page.evaluate('r=>location.hash=r',route)
            page.wait_for_function('r=>window.previous===r.split("/")[0] && location.hash==="#"+r',arg=route)
        for k in ids:
            row=next(x for x in rows if x['id']==k)
            go(k)
            page.locator('main .italianReading h2').wait_for()
            assert page.locator('main h1').first.inner_text()==row['title']
            assert page.locator('.italianReading a[title]').count()>0
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,k)
            for n in row['weeks']:
                assert page.locator('main a[href="#course/'+str(n)+'"]').count(),(k,n)
            if k in ['176_2','176_3','176_4']:
                img=page.locator('main figure.plate img').first
                img.evaluate('async im=>await im.decode()')
                assert img.evaluate('im=>im.naturalWidth===Number(im.getAttribute("width"))')
                assert page.locator('main figure.plate .credit').first.locator('a').count()
            pair='compare/'+k+'/'+row['pair']
            page.locator('main a[href="#'+pair+'"]').first.click()
            page.wait_for_function("""ids=>{
                const expected=comparisonNote(...ids)
                return location.hash==='#compare/'+ids.join('/') && expected &&
                  document.querySelector('main p.lead')?.textContent===expected
            }""",arg=[k,row['pair']])
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),(width,pair)
        assert not errors,errors
        print(width,len(rows),'views',sum(bool(r['weeks']) for r in rows),'paired works, 16 readings and comparisons passed',flush=True)
        page.close()
    browser.close()
