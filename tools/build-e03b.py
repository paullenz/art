"""Generate E03b from the Bruegel records, editorial text and E03a manifest."""
import hashlib,json,re,unicodedata
from pathlib import Path
from collections import defaultdict
src=Path('research/e03b')
index=Path('index.html')
html=index.read_text()
reader,=re.findall(r'<script src="(records/reader-[a-f0-9]+.js)',html)
prev,=re.findall(r'<script src="(records/e01-[a-f0-9]+.js)',html)
docs=json.loads(Path(reader).read_text().splitlines()[0].split('=',1)[1].rstrip(';'))['documents']
docs.extend(json.loads(Path(prev).read_text().split('const additions=')[1].splitlines()[0]))
earlier,=re.findall(r'<script src="(records/e02-[a-f0-9]+.js)',html)
prints=json.loads(Path(earlier).read_text().split('const data=')[1].splitlines()[0])
docs.extend(prints)
painted,=re.findall(r'<script src="(records/e02b-[a-f0-9]+.js)',html)
paintings=json.loads(Path(painted).read_text().split('const data=')[1].splitlines()[0])
docs.extend(paintings)
measure,=re.findall(r'<script src="(records/e02c-[a-f0-9]+.js)',html)
docs.extend(json.loads(Path(measure).read_text().split('const data=')[1].splitlines()[0]))
previous,=re.findall(r'<script src="(records/e03-[a-f0-9]+.js)',html)
docs.extend(json.loads(Path(previous).read_text().split('const data=')[1].splitlines()[0]))
existing={'42_1','42_9','42_11','42_15','69_1','18_11','42_2'}
offset=len(docs)
def dump(data):
    return json.dumps(data,ensure_ascii=False,separators=(',',':'))
def emit(kind,content,ext='json'):
    b=content.encode()
    path='records/'+kind+'-'+hashlib.sha256(b).hexdigest()[:16]+'.'+ext
    Path(path).write_bytes(b)
    print(path)
    return path
def search(key,content):
    digits='0123456789abcdefghijklmnopqrstuvwxyz'
    i=docs.index(key)
    code=digits[i//36]+digits[i%36]
    normalized=re.sub('[\u0300-\u036f]','',unicodedata.normalize('NFD',content)).lower()
    for word in sorted(set(normalized.split())):
        terms[word]+=code

terms=defaultdict(str)
objects=json.loads((src/'objects.json').read_text())
sources=json.loads((src/'sources.json').read_text())
readings={}
entries={}
for block in (src/'studies.txt').read_text().strip().split('\n\n'):
    header,*lines=block.splitlines()
    n,pair,label,title,prompt,*refs=header[1:].split('|')
    id=n
    other=pair
    assert id not in docs and (other in existing or other in objects or other in prints or other in paintings) and id!=other
    docs.append(id)
    o=objects[id]
    assert o['license'] in ['Public domain','CC0','CC BY-SA 4.0'] and hashlib.sha256(Path(o['path']).read_bytes()).hexdigest()==o['sha256']
    primary=[o["museum"]+" · "+o["title"],o["record"]]
    citations=[primary]+[sources[k] for k in refs]
    assert set(map(int,re.findall(r'\[(\d+)\]',block)))==set(range(1,len(citations)+1)),id
    assert '<' not in block and '>' not in block
    readings[id]=lines
    heading=o['title']
    record=[o['date'],o['medium'],o['museum'],o['dimensions'],primary,['Image source · '+o['credit'],o['rights']]]
    obj=dict(id=id,a=int(id.split('_')[0]),title=heading,year=o['sort'],credit=o['credit']+' · '+o['license']+' · resized',rights=o['rights'],file=None,path=o['path'],size=o['size'])
    if o['license']=='CC BY-SA 4.0':obj['credit']=o['credit']+' · resized|by-sa/4.0'
    if o.get("attribution"):obj["attribution"]=o["attribution"]
    entries[id]=[obj,record,other,label,title,prompt,citations]
    search(id,' '.join([title,label,prompt,*lines,*record[:4]]))
assert list(objects)==list(entries)
chapters={}
for block in (src/'chapters.txt').read_text().strip().split('@')[1:]:
    key,*lines=block.strip().splitlines()
    lines=[l for l in lines if l]
    for l in lines:
        if l.startswith('!'):assert l[1:] in existing or l[1:] in objects or l[1:] in prints or l[1:] in paintings
        if l.startswith('~'):assert all(i in existing or i in objects or i in prints or i in paintings for i in l[1:].split('/'))
    assert all('<' not in l for l in lines)
    chapters[key]=lines
    search(key,' '.join(l.lstrip('#') for l in lines if l[0] not in '!~^'))
chunk=emit('study',dump(readings))
postings=emit('terms',dump(sorted(terms.items())))
manifest=emit('e03b',"""// Generated from research/e03b by tools/build-e03b.py
;(()=>{
 const data=ENTRIES
 const ids=Object.keys(data)
 if(readingFiles.documents.length!==OFFSET || ids.some(k=>guidedWorks[k] || (!!W[k]===k.startsWith('42_'))))
   throw Error('Rebuild E03b against this edition')
 const chunk=studyFiles.push('CHUNK')-1
 readingFiles.documents.push(...ids)
 readingFiles.terms.push('POSTINGS')
 for(const [id,[work,record,pair,label,heading,prompt,refs]] of Object.entries(data)){
   if(!W[id]){W[id]=work; A[42].keys.push(id)}
   objectFiles[id]=record
   const group=studyRoutes[label] ||= Object.create(null)
   const item=group[id]={heading,pair,refs,chunk,seasonStudy:true}
   guidedWorks[id]={...item,label,group}
   studyQuestions[id]=prompt
   W[id].extra=[W[id].extra,label,heading,StudyText.marker(id),prompt,...record.slice(0,4)].join(' ')
 }
 const evidence=EVIDENCE
 for(const [id,lines] of Object.entries(CHAPTERS)){
   const article=library.chapters[id]
   for(const l of lines){
     if(!l.startsWith('^')){article.lines.push(l);continue}
     const ref=l.slice(1), [label,url]=evidence[ref]
     let key=article.refs.find(k=>library.sources[k][1]===url)
     if(!key){
       key='e03b_'+ref
       library.sources[key]=[label,url]
       article.refs.push(key)
     }
     article.lines.push('^'+key)
   }
 }
})()
""".replace('OFFSET',str(offset)).replace('CHUNK',chunk).replace('POSTINGS',postings).replace('EVIDENCE',dump(sources)).replace('ENTRIES',dump(entries)).replace('CHAPTERS',dump(chapters)),'js')
html=re.sub(r'<script src="records/e03b-[a-f0-9]+.js"></script>','',html)
assert html.count('<script src="app.js')==1
index.write_text(html.replace('<script src="app.js','<script src="'+manifest+'"></script><script src="app.js'))
