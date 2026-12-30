"""Build the six Venice profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e04')
artists=json.loads((r/'profiles.json').read_text())
objects=json.loads((r/'objects.json').read_text())
aliases={'as':'178_2','blonde':'178_1','an':'181_2','mam0':'181_1','bob1':'182_1','light':'182_2'}
for block in (r/'chapters.txt').read_text().strip().split('@')[1:]:
    i,*lines=block.splitlines()
    a=artists[i]
    refs=a['refs']
    a['keys']=[k for k in objects if k.startswith(i+'_')]
    for k in a['keys']:
        o=objects[k]
        refs[k]=[o['museum']+' · '+o['title'],o['record']]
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
for(const [key,a] of Object.entries(profiles)){
 const i=Number(key),works=a.keys.map(k=>{
  const o=objects[k]
  const credit=o.credit+' · resized'+(o.license==='CC BY-SA 4.0'?'|by-sa/4.0':' · '+o.license)
  return [o.title,o.sort,o.date,o.medium,o.museum,k,o.size,null,o.dimensions+' · '+o.note,o.record,credit]
 })
 for(const t of a.topics)library.subjects[t] ||= []
 registerArtist(i,a.name,a.life,a.city,'Italy',a.name.replaceAll(' ','_'),a.events,works,a.refs,a.opening,a.lines,a.topics,a.relation)
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
W['177_3'].attribution='Giulio and Domenico Campagnola'
W['177_3'].extra+=' Domenico Campagnola'
A[180].keys.push('177_3')
for(const k of A[179].keys)W[k].attribution='Diana Scultori after Giulio Romano'
library.ties.push({ids:['a178','a180'],type:'The Assumption',text:'How much sky separates the apostles from the Virgin in a painted altarpiece and an engraving?',group:4,pics:['178_2','180_2']})
library.ties.push({ids:['a178','a182'],type:'Completing a commission',text:'Bordone’s Presentation followed a storm scene left unfinished by Palma. Compare the fellowship’s ordered reception of the fisherman with the witnesses to another miracle in Palma’s Assumption.',group:4,pics:['178_2','182_1']})
})()
'''
dest='records/e04-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e04-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="app.js','<script src="'+dest+'"></script><script src="app.js'))
print(dest)
