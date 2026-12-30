"""Audit period profiles and test supplied names against the loaded edition."""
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

import re,unicodedata
def fold(s):
    t=unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode()
    return ' '+re.sub('[^a-z0-9]+',' ',t).strip()+' '
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    page=browser.new_page()
    page.route('**/*',serve)
    page.goto(base+'#gallery',wait_until='domcontentloaded')
    data=page.evaluate("""async()=>{
      await ChapterText.all();await StudyText.all()
      let docs={...Object.fromEntries(Object.entries(essays).map(([k,v])=>[k,v.lines.join(' ')])),
        ...Object.fromEntries(Object.entries(guidedWorks).map(([k,v])=>[k,[v.heading,...v.paragraphs,studyQuestions[k]].join(' ')])),
        catalogue:[...A.filter(Boolean),...T,...works].map(x=>x.title),records:objectFiles,course:syllabus,portraits:portraitStudies}
      let profiles=A.filter(a=>a&&a.year>=1250&&a.year<=1600).map(a=>{
        let views=a.keys.filter(k=>W[k].year>=1250&&W[k].year<=1600)
        return {id:a.id,name:a.title,views:views.length,guided:views.filter(k=>guidedWorks[k]).length,portraits:views.filter(k=>portraitStudies[k]).length,
                records:views.filter(k=>!guidedWorks[k]&&!portraitStudies[k])}
      })
      return {docs,profiles}
    }""")
    browser.close()
docs={k:fold(json.dumps(v,ensure_ascii=False)) for k,v in data['docs'].items()}
names=json.loads(Path('research/e03b/candidates.json').read_text())
hits={n:[k for k,t in docs.items() if any(fold(a) in t for a in forms)] for n,forms in names.items()}
profiles=data['profiles']
print(len(profiles),'period profiles;',len([r for r in profiles if not r['guided']]),'without a period guided study')
print([(x['name'],x['records'],x['portraits']) for x in profiles if not x['guided']])
print(hits)
if '--write' in sys.argv:
    Path('audit/artist-coverage.json').write_text(json.dumps(dict(profiles=profiles,possible_mentions=hits),indent=2,ensure_ascii=False)+'\n')
