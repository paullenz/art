"""Measure reading depth for period profiles with all text loaded. Run from the repository root."""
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
    p=browser.new_page()
    p.route('**/*',serve)
    p.goto(base+'#home',wait_until='domcontentloaded')
    p.evaluate("async()=>{await StudyText.all();await ChapterText.all()}")
    stats=p.evaluate(r"""()=>topics.filter(t=>t.id.startsWith("a")&&t.year>=1250&&t.year<=1600).map(t=>{
       const ls=essays[t.id]?.lines||[],words=a=>a.join(' ').replace(/\[\d+\]/g,'').trim().split(/\s+/).filter(Boolean).length
       return [t.title,words(ls.filter(l=>!/^([!#^%~])/.test(l))),t.keys.filter(k=>W[k].year>=1250&&W[k].year<=1600).length,ls.filter(l=>l.startsWith("#")).length,ls.filter(l=>l.startsWith("~")).length,t.ev.length,tiesFor(t.id).length,t.id]
    })""")
    browser.close()

fields = ('name','reading_words','period_views','sections','inline_pairs','timeline_events','connections','id')
records = [dict(zip(fields,row)) for row in sorted(stats,key=lambda r:int(r[-1][1:]))]
print(len(records), 'profiles,', sum(r['reading_words'] for r in records), 'reading words')
for field in fields[1:-1]:
    print(field, 'minimum', min(r[field] for r in records))
if '--write' in sys.argv:
    (root/'audit/artist-depth.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n')
