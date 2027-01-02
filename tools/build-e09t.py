"""Build the twelve Iberian and Italian profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09t')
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
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,reading:o.reading,extra:[a.aliases,o.date,o.medium,o.museum,o.note,...(o.reading||[])].join(' ')})
 }
}
for(const [l,r,title,prompt] of [

 ['331_2','334_1','Collective commissions','The edges of Augustine’s cope are crowded with tiny figures. How do they compare with the gathering at Vic?'],
 ['332_1','337_2','The options open to a princess','Which princess has the better escape route?'],
 ['333_2','334_2','An expensive surface','What happens to a pattern like the one behind the deacon when it has to fit a king’s back?'],
 ['335_1','336_1','Making the patrons small','Would there be room for a standing donor?'],
 ['337_1','338_2','A sprig in the hand','At what point does the stem stop looking botanical?'],
 ['341_1','342_1','Things to read','Who can see the words on the paper?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09t-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09t-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09u-','<script src="'+dest+'"></script><script src="records/e09u-'))
print(dest)
