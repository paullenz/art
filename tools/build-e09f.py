"""Build the twelve northern profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09f')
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
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,northShop:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(o.attribution) W[k].attribution=o.attribution
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,northShop:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
for(const [l,r,title,prompt] of [
 ['241_1','246_1','An altar opens','Which figures move when the wings turn?'],
 ['242_4','248_1','An unreliable guard','Who could see over the tomb?'],
 ['243_2','242_1','A bed at Bethlehem','How far can the child see?'],
 ['244_2','248_3','A visit from the kings','Follow the hands of the oldest visitor.'],
 ['245_3','244_2','Presenting a gift','Who is still holding the vessel?'],
 ['246_2','249_2','A canopy for five','Trace a line straight down from each of the larger heads to the ground.'],
 ['247_2','248_2','Public sculpture','Where would a visitor stand?'],
 ['249_4','250_3','A sheltering cloak','Who holds the edges up?'],
 ['251_1','252_1','Across the choir','Which way does the weight travel?'],
 ['250_1','252_1','In the air','Imagine the Magdalene hanging from the vault again. What would you see from directly below in each case?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09f-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09f-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09h-','<script src="'+dest+'"></script><script src="records/e09h-'))
print(dest)
