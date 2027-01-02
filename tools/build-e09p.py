"""Build the six Portuguese profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09p')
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

 ['301_2','161_1','Guests at the manger','Who can see the child through the crowd?'],
 ['302_1','283_1','Entering Jerusalem','What kind of reception awaits each rider?'],
 ['303_2','162_1','The space between Gabriel and Mary','In the triptych Gabriel has a wing to himself and Mary has the other. What lies between them in each picture?'],
 ['304_2','296_2','A sword at court','How far from his waist does Sebastião hold the hilt of his sword? Where does Philip’s hand come to rest?'],
 ['305_2','276_1','An extra arch','How much room does the designer allow the piers?'],
 ['306_2','262_1','A soldier in repose','How deeply has each man’s head sunk into his pillow?'],
 ['301_1','302_1','Two witnesses','What can the men with their backs to us see that we cannot?'],
 ['303_1','304_1','A step forward','Would the young king or the bridegroom look quite so important with his feet together?'],
 ['305_1','306_3','Looking upwards','Where does the light enter the design?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09p-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09p-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09q-','<script src="'+dest+'"></script><script src="records/e09q-'))
print(dest)
