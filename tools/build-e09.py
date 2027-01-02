"""Build the six Antwerp profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09')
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
  const credit=o.credit+' · resized · '+o.license
  return [o.title,o.sort,o.date,o.medium,o.museum,k,o.size,null,o.dimensions+' · '+o.note,o.record,credit]
 })
 for(const t of a.topics)library.subjects[t] ||= []
 registerArtist(i,a.name,a.life,a.city,a.region,a.name.replaceAll(' ','_'),a.events,works,a.refs,a.opening,a.lines,a.topics,a.relation)
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,marketArtist:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(k==='214_3') W[k].contributors=[['a214','etching'],['a42','design']]
  if(k.startsWith('215_')) W[k].contributors=[['a215','engraving'],['a42','design'],['a214','publisher credit']]
  if(k==='216_1') W[k].contributors=[['a216','sitter']]
  if(['216_2','216_3'].includes(k)) W[k].contributors=[['a215','engraving'],['a42','design'],['a216','Four Winds business']]
  if(k==='217_1') W[k].contributors=[['a217','design'],['a214','shop'],['a216','shop']]
  if(['217_2','217_3'].includes(k)) W[k].contributors=[['a217','design'],['a214','publisher']]
  if(o.attribution) W[k].attribution=o.attribution
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,marketArtist:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
library.ties.push({ids:['a212','a213'],type:'A space for the cook',text:'What would have to move before Aertsen’s cook could put down her spit in Beuckelaer’s kitchen?',group:4,pics:['212_4','213_2']})
library.ties.push({ids:['a215','a216'],type:'Following an engraver',text:'Find the credits on these two engravings after Bruegel. Spring bears the date 1570, the year Hieronymus Cock died. The Battle about Money is dated after 1570.',group:4,pics:['215_1','216_2']})
})()
'''
dest='records/e09-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="app.js','<script src="'+dest+'"></script><script src="app.js'))
print(dest)
