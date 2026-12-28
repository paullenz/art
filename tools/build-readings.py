"""From the repository root, rebuild browser scripts from the editorial files.

Requires Node, Python and Playwright Chromium. No external data or browser state.
Publishes nothing. Stage generated files, check the deployment, then switch index.html.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import hashlib, json, os, re, subprocess

root=Path.cwd()
base='https://localhost/art/'
pagefile=Path('index.html')
html=pagefile.read_text()
manifest=Path('tools/reading-sources.json')
sources=json.loads(manifest.read_text())
guide=json.loads(subprocess.check_output(['node','tools/build-study-index.cjs']))
ordered=[]
for source in sources:
    if source=='GUIDES':
        ordered.extend(guide['scripts'])
    else:
        ordered.append(source)
def tags(paths):
    return ''.join('<script src="'+p+'"></script>' for p in paths)
def insert(paths):
    return html[:html.index('<script src=')]+tags(paths)+html[html.rindex('</script>')+9:]
def serve(route):
    url=route.request.url.split('?')[0]
    if url==base:
        return route.fulfill(body=insert(ordered),content_type='text/html')
    path=(root / url[len(base):]).resolve()
    if url.startswith(base) and root in path.parents and path.is_file():
        return route.fulfill(path=path)
    route.abort()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'))
    page=browser.new_page()
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',serve)
    page.goto(base+'#gallery',wait_until='domcontentloaded')
    page.evaluate('StudyText.all()')
    chapters=page.evaluate("""()=>Object.fromEntries(topics.filter(o=>o.year>=1250&&o.year<=1600&&essays[o.id])
        .map(o=>[o.id,essays[o.id].lines]))""")
    # Same normalisation as the search box. Terms are matched separately.
    index=page.evaluate(r"""()=>Object.fromEntries(all.filter(o=>o.year>=1250&&o.year<=1600&&(essays[o.id]||guidedWorks[o.id]))
        .map(o=>[o.id,[...new Set(norm(o.extra).split(/\s+/))].sort().join(' ')]))""")
    page.wait_for_load_state('networkidle')
    assert not errors,errors
    browser.close()
assert len(chapters)==142 and len(index)==401
created=[]
def output(kind,content,extension='json'):
    text=content if extension=='js' else json.dumps(content,ensure_ascii=False,separators=(',',':'))+'\n'
    path='records/'+kind+'-'+hashlib.sha256(text.encode()).hexdigest()[:16]+'.'+extension
    Path(path).write_text(text)
    created.append(path)
    return path

def groups(records,limit):
    batch={}
    size=0
    for key,value in records.items():
        n=len(json.dumps(value,ensure_ascii=False).encode())
        if batch and size+n>limit:
            yield batch
            batch={}
            size=0
        batch[key]=value
        size+=n
    if batch:yield batch

# Remove only exact lines of long, final prose from the initial scripts.
# Earlier rewrites and all structural markers remain available to the editors.
lookup={}
for key,lines in chapters.items():
    for pos,line in enumerate(lines):
        if len(line)<=75 or line[0] in '#!~%^' or '<' in line:continue
        for form in (line,json.dumps(line,ensure_ascii=False)[1:-1],line.replace("'","\\'")):
            lookup[form]=(key,pos,line)
deferred={}
def shrink(src):
    out=[]
    for raw in src.splitlines(keepends=True):
        part=raw.strip().rstrip(',').strip()
        if part[:1] in ('"', "'", '`'):part=part[1:]
        if part[-1:] in ('"', "'", '`'):part=part[:-1]
        if part in lookup:
            key,pos,original=lookup[part]
            token='§'+str(pos)+'§'
            row=deferred.setdefault(key,{})
            assert token not in row,(key,pos)
            row[token]=original
            raw=raw.replace(part,token)
        out.append(raw)
    return ''.join(out)
runtime=[]
buffer=[]
def flush():
    if not buffer:return
    runtime.append(output('core','\n;\n'.join(buffer),'js'))
    buffer.clear()
for path in ordered:
    file=path.split('?')[0]
    src=Path(file).read_text()
    # Keep loaders and UI editable. Never move later teaching into the early catalogue.
    if file in ('app.js','records/study-text.js'):
        flush()
        runtime.append(path)
        continue
    text=shrink(src)
    if text==src and not file.startswith('records/') and not file.startswith('research/pre1600'):
        flush()
        runtime.append(path)
        continue
    if sum(map(len,buffer))+len(text)>130000:flush()
    buffer.append('// '+file+'\n'+text)
flush()
chaptersByID={}
for batch in groups(deferred,105000):
    path=output('chapters',batch)
    for key in batch:chaptersByID[key]=path
# Store each space-delimited search token once. A fixed two-character base36
# number points to the entry in the small ordered document table.
digits='0123456789abcdefghijklmnopqrstuvwxyz'
assert len(index)<36**2
postings={}
for i,text in enumerate(index.values()):
    code=digits[i//36]+digits[i%36]
    for token in text.split(' '):
        if token:postings[token]=postings.get(token,'')+code
tokens=sorted(postings.items())
search=[output('terms',tokens[n:n+6000]) for n in range(0,len(tokens),6000)]
config={'chapters':chaptersByID,'terms':search,'documents':list(index)}
assert runtime[-1].startswith('app.js')
runtime.insert(-1,output('reader','const readingFiles='+json.dumps(config)+'\n;\n'+Path('records/reader.js').read_text(),'js'))
pagefile.write_text(insert(runtime))
print(json.dumps(dict(generated=created,paths=guide['paths'],groups=guide['groups'],scripts=runtime,
                      paragraphs=sum(map(len,deferred.values())),chapters=len(deferred))))
