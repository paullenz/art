// Separate the text needed for a chapter from the words needed for a search.
const ChapterText=(()=>{
  'use strict'
  const requests=new Map()
  const options=readingFiles
  let words,searching,visit=0,serial=0
  async function json(path){
    const abort=new AbortController()
    const limit=setTimeout(()=>abort.abort(),20000)
    try{
      const response=await fetch(path,{signal:abort.signal})
      if(!response.ok)throw Error('Unavailable reading')
      return await response.json()
    }finally{clearTimeout(limit)}
  }
  function load(path){
    if(requests.has(path))return requests.get(path)
    const job=json(path).then(data=>{
      const updates=[]
      for(const [id,url] of Object.entries(options.chapters)){
        if(url!==path)continue
        const article=essays[id],lines=article.lines.slice(),row=data[id]
        if(!row||!Object.keys(row).length)throw Error('Missing chapter')
        let searchText=entry(id).extra
        for(const [key,text] of Object.entries(row)){
          const i=Number(key.slice(1,-1))
          if(lines[i]!==key||typeof text!=='string'||text.includes('<'))throw Error('Check chapter '+id)
          lines[i]=text
          searchText=searchText.replace(key,()=>text)
        }
        if(lines.some(s=>/^§\d+§$/.test(s)))throw Error('Incomplete chapter')
        updates.push(()=>{article.lines=lines;entry(id).extra=searchText})
      }
      updates.forEach(apply=>apply())
    }).catch(error=>{requests.delete(path);throw error})
    requests.set(path,job)
    return job
  }
  function all(){return Promise.all([...new Set(Object.values(options.chapters))].map(load))}
  function display(o){
    const file=options.chapters[o.id]
    if(!file||!essays[o.id].lines.some(s=>/^§\d+§$/.test(s)))return chapters(o)
    const id='chapter-'+(++visit)
    const show=async()=>{
      const box=document.getElementById(id)
      if(!box)return
      const retry=box.contains(document.activeElement)
      box.textContent='Loading chapter…'
      try{
        await load(file)
        if(!box.isConnected)return
        box.innerHTML=chapters(o)
        box.className=''
        if(retry){box.tabIndex=-1;box.focus({preventScroll:true})}
      }catch{
        if(!box.isConnected)return
        box.innerHTML='This chapter could not be loaded. <button type="button">Retry chapter</button>'
        box.querySelector('button').onclick=show
        if(retry)box.querySelector('button').focus({preventScroll:true})
      }
    }
    queueMicrotask(show)
    return '<div id="'+id+'" class="reading" role="region" aria-label="Chapter"></div>'
  }
  function search(needed){
    const task=++serial
    const results=$('#results')
    let status=$('#readingStatus')
    if(!status){
      status=document.createElement('div')
      status.id='readingStatus'
      status.setAttribute('role','status')
      results.before(status)
    }
    status.textContent=''
    if(!needed||words)return
    status.textContent='Searching the readings…'
    if(!searching)searching=Promise.all(options.terms.map(json)).then(parts=>{
      const table=Object.create(null)
      const bins=options.documents.map(()=>[])
      for(const part of parts)for(const [word,codes] of part){
        if(typeof word!=='string'||codes.length%2)throw Error('Invalid search index')
        for(let i=0;i<codes.length;i+=2)bins[parseInt(codes.slice(i,i+2),36)].push(word)
      }
      options.documents.forEach((id,i)=>{table[id]=bins[i].join(' ')})
      for(const id of [...Object.keys(options.chapters),...Object.keys(guidedWorks)])
        if(typeof table[id]!=='string')throw Error('Incomplete index')
      words=table
    }).catch(e=>{searching=null;throw e})
    const active=()=>task===serial&&status.isConnected
    searching.then(()=>{if(active())find()}).catch(()=>{
      if(!active())return
      status.innerHTML='Reading matches may be incomplete. <button type="button">Retry full search</button>'
      status.querySelector('button').onclick=find
    })
  }
  function extra(o){
    return words?.[o.id]??o.extra?.replace(/§\d+§|\u0001\d+_\d+\u0002/g,' ')
  }
  return {display,search,extra,all}
})()
