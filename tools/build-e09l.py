"""Build the twelve Netherlandish profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09l')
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
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,lowRooms:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(k==='277_4') W[k].contributors=[['a277','landscape'],['a50','principal figures']]
  if(o.attribution) W[k].attribution=o.attribution
  if(o.recordLabel) objectFiles[k][4][0]=o.recordLabel
  if(o.relatedRecords) objectFiles[k].push(...o.relatedRecords)
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,lowRooms:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
for(const [l,r,title,prompt] of [

 ['277_1','278_1','A choice of roads','How far ahead can the travellers see?'],
 ['280_1','278_4','Wood for a sacrifice','Where is the wood for Isaac’s sacrifice? What has become of the timber in the middle of the triptych?'],
 ['279_1','282_1','Identifying a sitter','Which marks might tell us a name?'],
 ['281_3','285_1','Remembering death','Where does the pointing finger stop?'],
 ['283_2','284_2','A woman at work','How close to us are the jar and the spinning wheel?'],
 ['284_3','286_2','A model for Luke','Where would the Virgin have to sit in Floris’s studio?'],
 ['282_2','284_3','Help with a drawing','Who is watching the hand at work?'],
 ['285_1','68_1','Father and daughter','In each picture, how far does a hand have to travel to reach the second face?'],
 ['287_4','283_1','A teacher and his pupil','Mor fitted Van Scorel’s likeness into a circle. Van Scorel’s portraits of the Lokhorst family are on the backs of the wings, hidden here.'],
 ['288_1','286_1','In mid air','Who can still find a foothold?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09l-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09l-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09n-','<script src="'+dest+'"></script><script src="records/e09n-'))
print(dest)
