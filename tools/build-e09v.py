"""Build the six closing sixteenth-century profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09v')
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
for(const key of [355,356,357,358,359,35]){
 const a=profiles[key]
 const i=Number(key),works=a.keys.map(k=>{
  const o=objects[k]
  const credit=o.credit+' · resized'+(o.cc?'|'+o.cc:' · '+o.license)
  return [o.title,o.sort,o.date,o.medium,o.museum,k,o.size,null,o.dimensions+' · '+o.note,o.record,credit]
 })
 for(const t of a.topics)library.subjects[t] ||= []
 // Caravaggio already owns 35_1 and two later sections. Keep them at their original addresses.
 if(i===35){
  const old=A[i],chapter=library.chapters.a35
  if(old.keys.join()!=='35_1'||chapter.lines.some(l=>l.startsWith('§')))throw Error('Check existing Caravaggio records')
  for(const [title,year,date,medium,place,k,size,file,note,url,credit] of works){
   W[k]={id:k,a:i,title,year,path:'plates/'+k+'.jpg',size,file,credit}
   objectFiles[k]=[date,medium,place,note,['Museum record',url]]
  }
  const refs=a.refs.map((ref,j)=>{const k='cat35_'+j;library.sources[k]=ref;return k})
  const [p,q,r]=a.opening
  const later=['#Beyond 1600 · The Supper at Emmaus',old.p,old.q,old.r,...chapter.lines]
  chapter.lines=[...a.lines,...later]
  chapter.refs=[...refs,...chapter.refs]
  Object.assign(old,{p,q,r,im:a.keys[0],keys:[...a.keys,...old.keys],ev:a.events,city:a.city,region:a.region})
  for(const t of a.topics)if(!library.subjects[t].includes(i))library.subjects[t].push(i)
  const [type,text,pic,own]=a.relation
  library.ties.push({ids:['a35','a'+W[pic].a],type,text,group:4,pics:[own,pic]})
 }else registerArtist(i,a.name,a.life,a.city,a.region,a.name.replaceAll(' ','_'),a.events,works,a.refs,a.opening,a.lines,a.topics,a.relation)
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(o.attribution) W[k].attribution=o.attribution
  if(o.recordLabel) objectFiles[k][4][0]=o.recordLabel
  if(o.relatedRecords) objectFiles[k].push(...o.relatedRecords)
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,reading:o.reading,extra:[a.aliases,o.date,o.medium,o.museum,o.note,...(o.reading||[])].join(' ')})
 }
}
for(const [l,r,title,prompt] of [

 ['355_3','354_3','Assembling a body','Try taking away a bunch of grapes and then a single muscle.'],
 ['356_2','353_1','Visitors after dark','Which route through the stable leads most directly to the child?'],
 ['357_2','340_1','A family in Bologna','How much room does one kneeling woman take up compared with a whole household?'],
 ['358_2','351_1','Supporting a man','Whose hand keeps the weight from shifting sideways?'],
 ['35_3','356_1','Listening to music','Who’s listening to the music and whose attention has wandered?'],
 ['35_4','357_1','A call across a room','What stands between Matthew and the man calling him? What lies between Mary and the angel?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09v-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09v-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/comparison-notes.js','<script src="'+dest+'"></script><script src="records/comparison-notes.js'))
print(dest)
