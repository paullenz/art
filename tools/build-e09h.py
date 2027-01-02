"""Build the twelve French profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09h')
artists=json.loads((r/'profiles.json').read_text())
objects=json.loads((r/'objects.json').read_text())
aliases={}
for block in (r/'chapters.txt').read_text().strip().split('@')[1:]:
    i,*lines=block.splitlines()
    a=artists[i]
    refs=a['refs']
    a['keys']=[k for k in objects if k.startswith(i+'_')]
    for k in a['keys']:
        o=objects[k]
        same=next((key for key,v in refs.items() if v[1]==o['record']),None)
        if same:
            aliases[k]=same
        else:
            label=o['museum']+' · '+o['title']
            refs[k]=[label,o['record']]
    for j,line in enumerate(lines):
        if line.startswith('^'):
            key=aliases.get(line[1:],line[1:])
            if key not in refs:
                o=objects[key]
                refs[key]=[o["museum"]+" · "+o["title"],o["record"]]
            lines[j]='^cat'+i+'_'+str(list(refs).index(key))
    a['refs']=list(refs.values())
    a['lines']=lines
code=';(()=>{\nconst [profiles,objects]='+json.dumps([artists,objects],ensure_ascii=False,separators=(',',':'))+'''
for(const key of Object.keys(profiles)){
 const a=profiles[key]
 const i=Number(key),works=a.keys.map(k=>{
  const o=objects[k]
  const credit=o.credit+' · resized'+(o.cc?'|'+o.cc:' · '+o.license)
  return [o.title,o.sort,o.date,o.medium,o.museum,k,o.size,null,o.dimensions+' · '+o.note,o.record,credit]
 })
 for(const t of a.topics)library.subjects[t] ||= []
 registerArtist(i,a.name,a.life,a.city,a.region,a.name.replaceAll(' ','_'),a.events,works,a.refs,a.opening,a.lines,a.topics,a.relation)
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,courtShop:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(i===259) W[k].contributors=[['a257','design'],['a259','carving and workshop']]
  if(i===262) W[k].contributors=[['a264','architecture'],['a262',k==='262_1'?'effigy':'bronze figures with Martin Lefort']]
  if(o.attribution) W[k].attribution=o.attribution
  if(o.recordLabel) objectFiles[k][4][0]=o.recordLabel
  if(o.relatedRecords) objectFiles[k].push(...o.relatedRecords)
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,courtShop:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
for(const [l,r,title,prompt] of [
 ['253_1','254_1','Royal sponsors','Who brings the women into the picture?'],
 ['253_1','255_2','A space for prayer','How far can a train extend on a page?'],
 ['254_2','255_2','Two suffering figures','The patron’s name is on the back of Jean Hey’s panel. Where do the patrons appear in the book?'],
 ['256_1','263_2','Diane’s employees','What would you see if you walked round the chapel at Anet? How far can you move round Caron’s square?'],
 ['257_3','258_2','A face in Lyon','Which of these two Pierres helped to identify his own portrait?'],
 ['257_2','259_1','Remembering a couple','Where is the woman in the portrait looking? Could the couple on the tomb see one another?'],
 ['260_1','261_3','Poses in death','Who looks capable of standing up?'],
 ['261_1','262_2','Two hearts in one church','What do the women support?'],
 ['262_2','264_3','The uses of a column','Where is there room for a person?'],
 ['263_4','264_1','How high is a column?','Count the floors between base and capital.']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09h-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09h-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09j-','<script src="'+dest+'"></script><script src="records/e09j-'))
print(dest)
