"""Build the six Italian workshop profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e08')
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
  const credit=o.credit+' · resized'+(o.license==='CC BY 2.5'?'|by/2.5':' · '+o.license)
  return [o.title,o.sort,o.date,o.medium,o.museum,k,o.size,null,o.dimensions+' · '+o.note,o.record,credit]
 })
 for(const t of a.topics)library.subjects[t] ||= []
 registerArtist(i,a.name,a.life,a.city,a.region,a.name.replaceAll(' ','_'),a.events,works,a.refs,a.opening,a.lines,a.topics,a.relation)
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,bronzeRoomArtist:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(k==='206_3') W[k].contributors=[['a206','joint commission'],['a207','joint commission']]
  if(o.attribution) W[k].attribution=o.attribution
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,bronzeRoomArtist:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
library.ties.push({ids:['a62','a208'],type:'Two portraits of Mehmed II',text:'How much of the chest can you see below the collar in each likeness?',group:4,pics:['62_1','208_4']})
})()
'''
dest='records/e08-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e08-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="app.js','<script src="'+dest+'"></script><script src="app.js'))
print(dest)
