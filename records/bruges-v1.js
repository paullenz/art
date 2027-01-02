// One existing panel, two photographs. No old key is renamed.
const BrugesPilot = (() => {
  'use strict'
  const work='work.ng186'
  const claim=(aspect,status,statement,sources,extra={})=>({
    id:'ng186.'+aspect,subject:work,aspect,status,statement,sources,...extra
  })
  const claims=[
    claim('date','documented','The inscription above the mirror supplies the year.',['campbell'],{range:{from:1434,sort:1434,to:1434,display:'1434'}}),
    claim('attribution','documented','The Gallery catalogues the panel under Jan van Eyck.',['ng'],{valueId:'a12'}),
    claim('sitter','disputed','The Gallery favours Giovanni di Nicolao Arnolfini for the man. The woman’s name remains uncertain. Identifying the couple would still leave the occasion open.',['ng','campbell']),
    claim('patron','unknown','A possible likeness cannot establish who ordered the panel.',['campbell']),
    claim('material','documented','Oil on oak',['campbell']),
    claim('dimensions','documented','Campbell measures the painted surface.',['campbell'],{measurement:{component:'painted surface',width:60,height:82.2,unit:'cm'}}),
    claim('observation','observed','Two small figures appear in the mirror at the doorway behind the couple.',['ng']),
    claim('interpretation','inferred','The signature just above the glass invites us to consider the painter as a visitor. It does not label either reflection.',['ng','campbell'])
  ]
  const view=(id,kind,photo,...additional)=>({
    id,kind,work,sources:['ng',...additional],rights:{use:'local',path:id+'.webp',licence:'Public domain',
      credit:'Public-domain artwork • Wikimedia Commons',changes:'WebP display copy',evidence:'https://commons.wikimedia.org/?curid='+photo}
  })
  const data={
    version:1,
    entities:[
      {id:work,type:'work',label:'The Arnolfini Portrait',institution:'institution.ng',accession:'NG186',claims:claims.map(c=>c.id)},
      {id:'a12',type:'artist',label:'Jan van Eyck'},
      {id:'institution.ng',type:'institution',label:'National Gallery, London'}
    ],
    sources:[
      {id:'ng',label:'National Gallery · The Arnolfini Portrait, NG186',url:'https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait'},
      {id:'campbell',label:'Lorne Campbell · NG186, catalogue and technical notes',url:'https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait'},
      {id:'infra',label:'Billinge and Campbell · Infrared reflectograms (PDF)',url:'https://www.nationalgallery.org.uk/media/15730/billinge_campbell1995.pdf#page=3'}
    ],
    claims,views:[view('12_1','whole',11343084,'infra','campbell'),view('12_10','detail',17401152,'campbell')],
    relationships:[{id:'ng186.collection',kind:'held-by',from:work,to:'institution.ng',status:'documented',statement:'The National Gallery lists the panel as NG186.',sources:['ng']}],
    teaching:[{id:'week.14.mirror',route:'#course/14',label:'Study the two views in Week 14',views:['12_1','12_10'],claims:['ng186.observation','ng186.interpretation']}]
  }
  // Preflight both views before writing either. Never enable an image from the pilot.
  function project(input,schema,legacy) {
    const {errors,review,index}=schema.inspect(input)
    if(errors.length) throw Error(errors.join(', '))
    const get=id=>index.get(id), object=get(work)
    const facts=Object.fromEntries(object.claims.map(get).map(c=>[c.aspect,c]))
    const m=facts.dimensions.measurement, size=m.height+' × '+m.width+' '+m.unit
    const place=get(object.institution).label+' · '+object.accession
    const lesson=get('week.14.mirror')
    if(input.views.length!==2 || lesson.views.join()!=='12_1,12_10' ||
       legacy.weeks[13].pair.join()!==lesson.views.join()) throw Error('Unexpected Week 14 pair')
    const rows=input.views.map(v=>{
      const id=v.id, w=legacy.W[id], guide=legacy.guides[id], rights=v.rights
      if(!lesson.views.includes(id)||v.work!==work||!w||!guide||w.external||rights.use!=='local'||
         (w.path||id+'.webp')!==rights.path||w.credit!==rights.credit||'a'+w.a!==facts.attribution.valueId)
        throw Error('View mismatch '+id)
      const refs=v.sources.map(get).map(s=>[s.label,s.url])
      if (refs.length<guide.refs.length || guide.refs.some((r,i)=>r[1]!==refs[i][1])) throw Error('Citation order '+id)
      const material=facts.material.statement+' · '+(v.kind==='detail'?'detail only · parent ':'')+m.component+' '+size
      const note=v.kind==='detail'?'The enlargement includes the inscription and the mirror. The measurements belong to the full painting.':'The date is inscribed just above the mirror.'
      const record=[facts.date.range.display,material,place,note,...refs]
      const previous=legacy.objects[id].slice(0,4).join(' ')
      const search=record.slice(0,4).join(' ')
      const extra=(w.extra||'').includes(previous)?w.extra.replace(previous,search):[w.extra,search].join(' ')
      return {id,refs,year:facts.date.range.sort,record,extra}
    })
    for(const r of rows) {
      legacy.W[r.id].year=r.year
      legacy.W[r.id].extra=r.extra
      legacy.objects[r.id]=r.record
      legacy.guides[r.id].refs=r.refs
    }
    return {review,facts,lesson,get}
  }
  if(typeof module!=='undefined' && module.exports) return {data,project}
  let ready
  try {
    ready=project(data,LookingRecords,{W,objects:objectFiles,guides:guidedWorks,weeks:syllabus})
  } catch(e) {
    console.warn('Using original Bruges records.',e.message)
  }
  function reading(id) {
    if(!ready || !ready.lesson.views.includes(id)) return ''
    const {facts,lesson,get}=ready
    const lines=(id==='12_1'?[['Sitters',facts.sitter],['Patron',facts.patron]]:
      [['Visible in the glass',facts.observation],['Possible reading',facts.interpretation]])
    const other=lesson.views.find(k=>k!==id)
    return lines.map(([label,c])=>'<p><strong>'+label+'</strong> · '+htmlText(c.statement)+' '+
      c.sources.map(k=>sourceLink(get(k).url,k==='ng'?'Gallery':'Campbell')).join(' · ')+'</p>').join('')+
      '<p>'+link(other,id==='12_1'?'Look into the mirror':'Return to the full panel')+(OptionalReading.active()?' · '+link(lesson.route.slice(1),lesson.label):'')+'</p>'
  }
  function scaleRecord(){
    if(!ready) return null
    const claim=ready.facts.dimensions
    return {view:ready.get('12_1'),claim,source:ready.get(claim.sources[0])}
  }
  return {reading,active:!!ready,scaleRecord}
})()
if(typeof module!=='undefined' && module.exports) module.exports=BrugesPilot
