"""Build the twelve British and Spanish profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09n')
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
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(o.attribution) W[k].attribution=o.attribution
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
for(const [l,r,title,prompt] of [

 ['44_3','290_1','Edges of a cap','Where does the black of the cap touch the skin?'],
 ['291_2','294_2','Two uncertain hands','How does the painter make the last loop of lace disappear into shadow?'],
 ['291_1','293_2','Equipment for service','What would each soldier need to change before travelling on foot?'],
 ['295_2','288_3','Witnesses to Sebastian','Who could intervene to save the saint?'],
 ['287_1','296_2','Royal furniture','How much weight is the sitter putting on the chair?'],
 ['297_2','291_1','The uses of armour','Which parts of the metal could act as a mirror?'],
 ['298_2','299_2','An ascent','What is holding Mary up?'],
 ['300_2','288_3','At close range','How far does the executioner have to stand from his victim?'],
 ['289_1','290_1','Colour behind a head','How easily can you distinguish the hair from the paint behind it?'],
 ['297_1','299_1','The high altar','Where in a tall altarpiece would a worshipper have the best view of the bread?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09n-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09n-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/comparison-notes.js','<script src="'+dest+'"></script><script src="records/comparison-notes.js'))
print(dest)
