// Keep gallery metadata, questions and pair links available synchronously.
// A failed load never overwrites the rendered artwork or the reader's notes.
const StudyText=(()=>{
  'use strict'
  const marker=id=>'\u0001'+id+'\u0002'
  const pending=new Map()
  let generation=0
  function load(n) {
    if(pending.has(n))return pending.get(n)
    const controller=new AbortController()
    const timer=setTimeout(()=>controller.abort(),16000)
    const task=fetch(studyFiles[n],{signal:controller.signal}).then(response=>{
      if(!response.ok)throw Error('Reading unavailable')
      return response.json()
    }).then(data=>{
      const ids=Object.keys(guidedWorks).filter(id=>guidedWorks[id].chunk===n)
      if(!ids.length||Object.keys(data).length!==ids.length)throw Error('Unexpected study file')
      for(const id of ids) {
        const lines=data[id],study=guidedWorks[id]
        if(!Array.isArray(lines)||!lines.length||!lines.every(line=>typeof line==='string'&&!line.includes('<')&&
          [...line.matchAll(/\[(\d+)\]/g)].every(m=>study.refs[Number(m[1])-1])))throw Error('Invalid study')
      }
      for(const id of ids) {
        const study=guidedWorks[id]
        study.paragraphs=study.group[id].paragraphs=data[id]
        W[id].extra=W[id].extra.replace(marker(id),()=>data[id].join(' '))
        delete study.group[id].chunk
        delete study.chunk
      }
    }).catch(error=>{pending.delete(n);throw error}).finally(()=>clearTimeout(timer))
    pending.set(n,task)
    return task
  }
  function all(){return Promise.all([...studyFiles.map((_,n)=>load(n)),typeof ChapterText==="undefined"?null:ChapterText.all()])}
  function show(id,study) {
    if(study.chunk==null)return guidedReading(id,study)
    const token=++generation
    const run=async()=>{
      const box=document.getElementById('reading-'+token)
      if(!box)return
      const retried=box.contains(document.activeElement)
      box.textContent='Loading reading…'
      try {
        await load(study.chunk)
        if(!box.isConnected)return
        box.innerHTML=guidedReading(id,study)
        if(retried){box.tabIndex=-1;box.focus({preventScroll:true})}
      } catch {
        if(!box.isConnected)return
        box.innerHTML='The reading could not be loaded. <button type="button">Try again</button>'
        box.querySelector('button').onclick=run
        if(retried)box.querySelector('button').focus({preventScroll:true})
      }
    }
    queueMicrotask(run)
    return '<div role="region" aria-label="Guided reading" id="reading-'+token+'"></div>'
  }
  function search(needed) {
    const results=$('#results')
    let status=document.getElementById('readingStatus')
    if(!status){
      status=document.createElement('div')
      status.id='readingStatus'
      status.setAttribute('role','status')
      results.before(status)
    }
    status.textContent=''
    if(!needed||!Object.values(guidedWorks).some(study=>study.chunk!=null))return
    const original=query
    const current=()=>status.isConnected&&query===original
    status.textContent='Searching the full readings…'
    all().then(()=>{if(current())find()}).catch(()=>{
      if(!current())return
      status.innerHTML='Some readings are missing from these results. <button type="button">Retry full search</button>'
      status.querySelector('button').onclick=find
    })
  }
  return {show,search,marker,all}
})()

// Keep the title and working link if a lazy gallery thumbnail fails.
document.addEventListener('error',event=>{
  const image=event.target
  if(!(image instanceof HTMLImageElement)||image.loading!=='lazy')return
  const tile=image.closest('a.tile')
  if(!tile||!guidedWorks[tile.hash.slice(1)])return
  const message=document.createElement('small')
  message.textContent='Image unavailable · Open the study'
  image.replaceWith(message)
},true)
