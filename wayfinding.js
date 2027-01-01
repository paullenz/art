const Wayfinding=(()=>{
  // Keep the published order of a story, even when entering from its second work.
  let pairs
  function compare(id,preferred){
    if(!pairs){
      pairs=new Map()
      function add(key,story){
        const ids=key.split('/')
        if(ids.length!==2||ids[0]===ids[1]||!ids.every(i=>inPeriod(W[i])))return
        for(const i of ids){
          if(!pairs.has(i))pairs.set(i,new Map())
          const other=ids.find(k=>k!==i)
          if(!pairs.get(i).has(other))pairs.get(i).set(other,{key,story,other})
        }
      }
      for(const [key,[title]] of Object.entries(pairReadings))add(key,title)
      for(const key of Object.keys(comparisonNotes))add(key)
      for(const [i,d] of Object.entries(guidedWorks))if(d.pair&&comparisonNote(i,d.pair))add(i+'/'+d.pair)
      for(const t of library.ties)if(t.pics?.length===2&&t.text)add(t.pics.join('/'))
    }
    const options=[...(pairs.get(id)?.values()||[])]
    const best=options.find(x=>x.story&&x.other===preferred)||options.find(x=>x.story)
    const prompt=preferred&&preferred!==id&&inPeriod(W[preferred])&&comparisonNote(id,preferred)
    const target=best||(prompt?{key:id+'/'+preferred,other:preferred}:options.find(x=>comparisonNote(id,x.other)))
    const action=x=>link('compare/'+x.key,x.story?'Compare · '+x.story+' →':'Compare with '+W[x.other].title+' →')
    const more=options.filter(x=>x.story&&x!==best)
    return '<div class="pairSuggestions">'+(target?action(target):link('compare/'+id,'Choose a work to compare →'))+
      (more.length?'<details><summary>Other comparisons ('+more.length+')</summary>'+more.map(action).join('')+'</details>':'')+'</div>'
  }
  function highlights(){
    const wind=ReaderNav.articles.wind
    const items=[
      ['discover/35_2','Two minutes',Discover.items.find(x=>x[0]==='35_2')[1],['35_2']],
      ['compare/12_1/48_1','Compare two works',pairReadings['12_1/48_1'][0],['12_1','48_1']],
      ['guide/wind','Picture guide',wind.name,[wind.pictures[0][0]]]
    ]
    $('.welcome').insertAdjacentHTML('afterend',`<section class="highlights"><div><h2>Where to start</h2><a href="#gallery">${publishedArtists.length} artists · ${works.length} works →</a></div>
      <div class="picks">${items.map(([url,label,title,ids])=>`<a href="#${url}"><div>${ids.map(i=>img(i,'')).join('')}</div><small>${label}</small>${title}</a>`).join('')}</div></section>`)
  }

  let pending,watch,controller
  document.addEventListener('click',e=>{
    const a=e.target.closest('main a[href^="#"]')
    if(!a||e.defaultPrevented||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.button||a.hash===location.hash)return
    const hash=location.hash||'#home'
    const name=main.querySelector('h1')?.innerText.trim()||document.title.split(' · ')[0]
    pending={target:a.hash,origin:{hash,name:hash==='#home'?'Home':name}}
    history.replaceState({...history.state,place:{hash,y:scrollY,target:a.hash}},'')
  },true)
  function begin(){
    watch?.disconnect()
    controller?.abort()
    if(pending&&pending.target===location.hash)history.replaceState({...history.state,origin:pending.origin},'')
    pending=null
  }
  function wayBack(page,l){
    const origin=history.state?.origin
    const detail=$('.detailPage')
    const pair=$('.pairBack')
    if(main.querySelector(':scope > .walkBar,:scope > .courseReturn,:scope > .fieldBack'))return
    if(!detail&&!pair&&!['subject','guide','discover','compare','connections'].includes(page))return
    const bar=document.createElement('div')
    bar.className='wayBack'
    function add(hash,name,back){
      const a=document.createElement('a')
      a.href=hash
      a.textContent=name
      if(back)a.onclick=e=>{
        if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return
        e.preventDefault()
        pending=null
        history.back()
      }
      bar.append(a)
    }
    if(origin&&origin.hash!=='#home'){
      if((page==='guide'&&origin.hash==='#study')||(page==='discover'&&origin.hash==='#discover'))return
      add(origin.hash,'← '+origin.name,true)
    }
    if(pair){
      if(!bar.children.length)return
      if(origin.hash!=='#compare')add('#compare','All comparisons')
      pair.replaceWith(bar)
      return
    }
    if(detail){
      const w=W[page],a=w&&artist(w)
      const fallback=w?['#gallery','Collection']:entry(page).keys?['#artists','Artists']:['#ideas','Subjects']
      if(!bar.children.length)add(...fallback)
      if(a&&origin?.hash!=='#'+a.id)add('#'+a.id,a.title)
    }
    if(bar.children.length)(detail||main.querySelector('section')||main).prepend(bar)
  }
  function reader(page){
    const reading=main.querySelector('.reading')
    const sections=[...main.querySelectorAll('.reading .passage h2[id^="part-"]')]
    if(!reading||sections.length<3)return
    if(page==='a42')BruegelPlates.illustrate(sections)
    const id=entry(page).im||page
    const mins=Math.max(1,Math.round([...reading.querySelectorAll('.passage p')].reduce((n,p)=>n+p.textContent.trim().split(/\s+/).length,0)/220))
    const bar=document.createElement('div')
    bar.className='readerTools'
    bar.innerHTML='<select aria-label="Jump to essay section"></select><span></span><button type="button">↑ Top</button>'
    const [select,status,top]=bar.children
    sections.forEach((h,i)=>select.add(new Option((i+1)+'. '+h.textContent,h.id)))
    select.onchange=()=>readPart(select.value.slice(5))
    top.onclick=()=>{main.focus({preventScroll:true});scrollTo(0,0)}
    if(W[id]&&!W[id].external){
      const button=document.createElement('button')
      button.textContent='View picture'
      button.onclick=()=>{
        const passage=sections[Math.max(0,current)].closest('.passage')
        const pictures=page==='a42'?[...passage.querySelectorAll('.openPlate,.plate img[role=button]')]:[]
        const distance=pic=>Math.abs(pic.getBoundingClientRect().top+pic.offsetHeight/2-innerHeight/2)
        const nearest=pictures.sort((a,b)=>distance(a)-distance(b))[0]
        if(nearest)nearest.click()
        else show(id)
      }
      bar.insertBefore(button,top)
    }
    reading.prepend(bar)
    const start=main.querySelector('.essayActions button')
    if(start)start.textContent='Read essay · ~'+mins+' min ↓'
    let current=-1
    function update(){
      const i=Math.max(0,sections.findLastIndex(h=>h.getBoundingClientRect().top<=95))
      if(current!==i){
        current=i
        select.selectedIndex=i
        status.textContent=(i+1)+' / '+sections.length
      }
    }
    controller=new AbortController()
    window.addEventListener('scroll',update,{passive:true,signal:controller.signal})
    update()
  }
  function after(page,l,r){
    if(typeof MutationObserver==='undefined')return
    const active=entry(page)?.keys?'artists':entry(page)?.kind||page==='subject'?'ideas':page
    for(const a of document.querySelectorAll('.primary a')){
      if(a.hash==='#'+active)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
    if(page==='home')highlights()
    if(page==='timeline'){
      const toggle=document.createElement('button')
      toggle.className='timelineToggle'
      const setView=full=>{
        $('.events').classList.toggle('compactDates',!full)
        toggle.textContent=full?'Use compact view':'Show descriptions'
        history.replaceState({...history.state,fullTimeline:full},'')
      }
      toggle.onclick=()=>setView(!history.state?.fullTimeline)
      $('.timelineIntro .browseLinks').append(toggle)
      setView(!!history.state?.fullTimeline)
    }
    wayBack(page,l)
    const detail=$('.detailPage')
    if(detail){
      const links=[...detail.querySelectorAll(':scope > p:not(.fieldBack):has(> a:only-child)')]
      const actions=detail.querySelector('.essayActions')
      if(actions){
        const group=document.createElement('details')
        group.className='studyMenu'
        group.innerHTML='<summary>More</summary>'
        const extra=[...actions.children].slice(2)
        if(extra.length){
          group.append(...extra)
          actions.append(group)
        }
      }
      if(links.length>1){
        const group=document.createElement('details')
        group.className='relatedLinks'
        group.innerHTML='<summary>Related studies ('+links.length+')</summary>'
        links[0].before(group)
        group.append(...links)
      }
    }
    const plate=detail?.querySelector('.split > .plate img[role=button]')
    if(plate&&W[page]&&!essays[page]){
      const view=document.createElement('button')
      view.className='returnPicture'
      view.hidden=true
      view.textContent='View picture'
      view.onclick=()=>show(page)
      main.append(view)
      controller=new AbortController()
      const toggle=()=>{view.hidden=plate.getBoundingClientRect().bottom>50}
      window.addEventListener('scroll',toggle,{passive:true,signal:controller.signal})
      window.addEventListener('resize',toggle,{signal:controller.signal})
      toggle()
    }
    const place=history.state?.place
    function finish(){
      if(detail)reader(page)
      if(place?.hash===location.hash&&!history.state.indexView&&!history.state.readingList){
        requestAnimationFrame(()=>{
          if(history.state?.place?.hash!==place.hash)return
          const target=[...main.querySelectorAll('a')].find(a=>a.hash===place.target&&a.getClientRects().length)
          target?.focus({preventScroll:true})
          scrollTo(0,place.y)
        })
      }
    }
    if(detail&&essays[page]&&!$('.reading .passage')){
      watch=new MutationObserver(()=>{
        if(!$('.reading .passage'))return
        watch.disconnect()
        finish()
      })
      watch.observe(detail,{childList:true,subtree:true})
    }else finish()
  }
  // Keep each browse list small and remember how far this history entry expanded.
  function browse(hits){
    const box=$('#results')
    const key=JSON.stringify([route,category,region,query])
    const chunk=36
    let limit=history.state?.browse?.key===key?history.state.browse.limit:chunk
    box.innerHTML=grid(hits.slice(0,limit))
    if(limit>=hits.length)return
    const more=document.createElement('button')
    more.className='nextResults'
    const update=()=>{more.textContent='Show '+Math.min(chunk,hits.length-limit)+' more · '+limit+' of '+hits.length}
    update()
    more.onclick=()=>{
      const list=box.querySelector('.grid')
      const start=list.children.length
      const holder=document.createElement('div')
      holder.innerHTML=grid(hits.slice(limit,limit+chunk))
      list.append(...Array.from(holder.firstElementChild.children))
      limit+=chunk
      history.replaceState({...history.state,browse:{key,limit}},'')
      if(limit>=hits.length)more.remove()
      else update()
      list.children[start]?.focus({preventScroll:true})
    }
    box.append(more)
  }
  return {begin,after,compare,browse}
})()
