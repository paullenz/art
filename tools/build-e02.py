"""Generate E02 from the print records, editorial text and current E01 manifest."""
import hashlib,json,re,unicodedata
from pathlib import Path
from collections import defaultdict
src=Path('research/e02')
index=Path('index.html')
html=index.read_text()
reader,=re.findall(r'<script src="(records/reader-[a-f0-9]+.js)',html)
prev,=re.findall(r'<script src="(records/e01-[a-f0-9]+.js)',html)
docs=json.loads(Path(reader).read_text().splitlines()[0].split('=',1)[1].rstrip(';'))['documents']
docs.extend(json.loads(Path(prev).read_text().split('const additions=')[1].splitlines()[0]))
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
def met(id):
    row=objects[id]
    return ['The Met · '+row['accessionNumber']+' · '+row['title'].replace('"',''),'https://www.metmuseum.org/art/collection/search/'+str(row['objectID'])]
for k,id in [('otherAdam','43_1'),('otherMel','43_12'),('firstMel','43_11'),('sizes','43_9'),('small','43_5')]:
    sources[k]=met(id)
readings={}
entries={}
for block in (src/'studies.txt').read_text().strip().split('\n\n'):
    header,*lines=block.splitlines()
    n,pair,label,title,prompt,*refs=header[1:].split('|')
    id='43_'+n
    other='43_'+pair
    assert id not in docs and other in objects and id!=other
    docs.append(id)
    o=objects[id]
    assert o['isPublicDomain'] and hashlib.sha256(Path(o['path']).read_bytes()).hexdigest()==o['sha256']
    citations=[met(id)]+[sources[k] for k in refs]
    assert set(map(int,re.findall(r'\[(\d+)\]',block)))==set(range(1,len(citations)+1)),id
    assert '<' not in block and '>' not in block
    readings[id]=lines
    heading=o['title'].replace('"','')
    if n in ['2','11','12']:
        heading+=' · '+o['accessionNumber']
    record=[o['objectDate'],o['medium'],'The Metropolitan Museum of Art, New York · '+o['accessionNumber'],o['dimensions'].replace('\r\n',' · ').replace('\n',' · '),met(id),['Collection data · measurements and image','https://collectionapi.metmuseum.org/public/collection/v1/objects/'+str(o['objectID'])]]
    obj=dict(id=id,a=43,title=heading,year=o['sort'],credit='The Metropolitan Museum of Art, New York · '+o['creditLine']+' · resized',rights=met(id)[1],file=None,path=o['path'],size=o['size'])
    entries[id]=[obj,record,other,label,title,prompt,citations]
    search(id,' '.join([title,label,prompt,*lines,*record[:4]]))
assert list(objects)==list(entries)
chapters={}
for block in (src/'chapters.txt').read_text().strip().split('@')[1:]:
    key,*lines=block.strip().splitlines()
    lines=[l for l in lines if l]
    for l in lines:
        if l.startswith('!'):assert l[1:] in objects
        if l.startswith('~'):assert all(i in objects for i in l[1:].split('/'))
    assert all('<' not in l for l in lines)
    chapters[key]=lines
    search(key,' '.join(l.lstrip('#') for l in lines if l[0] not in '!~^'))
chunk=emit('study',dump(readings))
postings=emit('terms',dump(sorted(terms.items())))
manifest=emit('e02',"""// Generated from research/e02 by tools/build-e02.py
;(()=>{
 const data=ENTRIES
 const ids=Object.keys(data)
 if(readingFiles.documents.length!==OFFSET || ids.some(k=>guidedWorks[k] || (k!=='43_1' && W[k])))
   throw Error('Rebuild E02 against this edition')
 const chunk=studyFiles.push('CHUNK')-1
 readingFiles.documents.push(...ids)
 readingFiles.terms.push('POSTINGS')
 for(const [id,[work,record,pair,label,heading,prompt,refs]] of Object.entries(data)){
   if(id!=='43_1'){ W[id]=work; A[43].keys.push(id) }
   else record[3]+=' · This is the sheet reproduced here. Compare 19.73.1 for a different impression.'
   objectFiles[id]=record
   const group=studyRoutes[label] ||= Object.create(null)
   const item=group[id]={heading,pair,refs,chunk,printStudy:true}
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
       key='e02_'+ref
       library.sources[key]=[label,url]
       article.refs.push(key)
     }
     article.lines.push('^'+key)
   }
 }
})()
""".replace('OFFSET',str(offset)).replace('CHUNK',chunk).replace('POSTINGS',postings).replace('EVIDENCE',dump(sources)).replace('ENTRIES',dump(entries)).replace('CHAPTERS',dump(chapters)),'js')
html=re.sub(r'<script src="records/e02-[a-f0-9]+.js"></script>','',html)
assert html.count('<script src="app.js')==1
index.write_text(re.sub(r'(?=<script src="(?:records/e02[bc]-|app[.]js))','<script src="'+manifest+'"></script>',html,count=1))
