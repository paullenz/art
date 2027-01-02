"""Build the twelve Italian profiles and pin the script in index.html."""
import hashlib,json,re
from pathlib import Path
r=Path('research/e09j')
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
 Object.assign(A[i],{year:a.year,reference:a.refs[1][1],veneto:true,italianRooms:true,aliases:a.aliases})
 for(const k of a.keys){
  const o=objects[k]
  if(o.attribution) W[k].attribution=o.attribution
  Object.assign(W[k],{displayYear:o.date,rights:o.rights,veneto:true,italianRooms:true,extra:[a.aliases,o.date,o.medium,o.museum,o.note].join(' ')})
 }
}
for(const [l,r,title,prompt] of [

 ['265_4','266_1','Moving the body','Which pair of hands is still available to comfort someone?'],
 ['266_4','267_1','Buonafede and two painters','The Uffizi identifies the prior among the monks at Emmaus. The faces of Rosso’s saints are said to have upset him while the altarpiece was still unfinished.'],
 ['266_3','268_1','Unexpected company','Who has caught sight of the spectator?'],
 ['269_1','270_1','Curved surfaces','Which curves are painted and which belong to the surface underneath?'],
 ['267_4','274_3','Made for Fontainebleau','What happens to a frame when an animal outgrows it?'],
 ['271_3','269_1','Trouble overhead','Looking up, what can you see coming down towards you?'],
 ['272_3','276_5','A distant city','How far could you walk down each of these streets?'],
 ['273_2','266_4','Two suppers at Emmaus','Who else could see the moment when the two diners recognised Christ?'],
 ['274_1','275_1','Neighbours in the loggia','Which heads can we see at the same time?'],
 ['271_6','275_4','Horses for collectors','Could you recognise a horse by the way it stands or moves?'],
 ['274_3','263_2','A bronze at Anet','Imagine the bronze over a gateway at Anet. How much could you make out from the ground?']
]) library.ties.push({ids:['a'+W[l].a,'a'+W[r].a],type:title,text:prompt,group:4,pics:[l,r]})
})()
'''
dest='records/e09j-'+hashlib.sha256(code.encode()).hexdigest()[:16]+'.js'
Path(dest).write_text(code)
page=Path('index.html')
html=re.sub('<script src="records/e09j-[a-f0-9]+.js"></script>','',page.read_text())
page.write_text(html.replace('<script src="records/e09l-','<script src="'+dest+'"></script><script src="records/e09l-'))
print(dest)
