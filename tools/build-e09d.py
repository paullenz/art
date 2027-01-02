"""Build the twelve sculpture profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09d')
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
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,stoneTrade:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(k==='234_1') W[k].contributors=[['a233','family workshop'],['a234','sculpture in the church']]
  if(k==='234_2') W[k].contributors=[['a233','attribution'],['a234','participation disputed']]
  if(k==='234_3') W[k].contributors=[['a233','workshop'],['a234','workshop attribution']]
  if(k==='237_2') W[k].contributors=[['a235','earlier commission'],['a236','medieval tombs'],['a237','medieval tombs · view of modern reconstruction']]
  if(o.attribution) W[k].attribution=o.attribution
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,stoneTrade:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
library.ties.push({ids:['a231','a239'],type:'Grief on a small scale',text:'How far can a figure project from the side of a tomb?',group:4,pics:['231_3','239_1']})
library.ties.push({ids:['a232','a238'],type:'Carving a border',text:'Trace the edges of the story and find the people who live outside it.',group:4,pics:['232_4','238_1']})
library.ties.push({ids:['a235','a238'],type:'Two altars at Tarragona',text:'Compare the space for a figure in the middle of each retable.',group:4,pics:['235_2','238_3']})
library.ties.push({ids:['a237','a239'],type:'Poblet dispersed',text:'Imagine the solitary mourner in a row like this one. What has he lost by standing alone?',group:4,pics:['237_1','239_1']})
})()
'''
dest='records/e09d-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09d-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09f-','<script src="'+dest+'"></script><script src="records/e09f-'))
print(dest)
