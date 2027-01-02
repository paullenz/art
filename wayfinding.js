const Wayfinding=(()=>{
  // A comparison used to reach this picture already has a return link. Match
  // either picture order and keep the original hash (including /question) there.
  function returnPartner(id){
    if(history.state?.trail||location.hash.split('/')[0]!=='#'+id)return
    const [kind,left,right]=(history.state?.origin?.hash||'').split('/')
    if(kind==='#compare'&&left&&right)return left===id?right:right===id?left:undefined
  }
  // Keep the published order of a story, even when entering from its second work.
  let pairs
  function compare(id,preferred){
    const back=returnPartner(id)
    if(id==='35_2'&&back!=='44_4'&&!ReadingRoom.visited('compare/35_2/44_4'))return '<div class="pairSuggestions">'+link('compare/35_2/44_4','Compare · Two pieces of paper →')+'</div>'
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
    const options=[...(pairs.get(id)?.values()||[])].filter(x=>x.other!==back&&!ReadingRoom.visited('compare/'+x.key))
    const best=options.find(x=>x.story&&x.other===preferred)||options.find(x=>x.story)
    const prompt=preferred&&preferred!==back&&preferred!==id&&inPeriod(W[preferred])&&comparisonNote(id,preferred)&&!ReadingRoom.visited('compare/'+id+'/'+preferred)
    const target=best||(prompt?{key:id+'/'+preferred,other:preferred}:options.find(x=>comparisonNote(id,x.other)))
    const action=x=>link('compare/'+x.key,x.story?'Compare · '+x.story+' →':'Compare with '+W[x.other].title+' →')
    const more=options.filter(x=>x.story&&x!==best)
    return '<div class="pairSuggestions">'+(target?action(target):link('compare/'+id,'Choose a work to compare →'))+
      (more.length?'<details><summary>Other comparisons ('+more.length+')</summary>'+more.map(action).join('')+'</details>':'')+'</div>'
  }
  let pending,watch,controller
  document.addEventListener('click',e=>{
    const a=e.target.closest('main a[href^="#"]')
    if(!a||e.defaultPrevented||e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.button||a.hash===location.hash)return
    const hash=location.hash||'#home'
    const name=main.querySelector('h1')?.innerText.trim()||document.title.split(' · ')[0]
    // Keep the lesson on the same field trip, including changes of duration.
    const fromLesson=hash.startsWith('#visits')&&a.hash.startsWith('#visits')&&
      (OptionalReading.courseLink(history.state?.origin?.hash)||history.state?.fromLesson===true)
    const nav=pending={target:a.hash,origin:{hash,name:hash==='#home'?'Home':name},fromLesson}
    // Some return links use history.back(). Keep the stored origin on those entries.
    setTimeout(()=>{if(pending===nav&&e.defaultPrevented)pending=null},0)
    history.replaceState({...history.state,place:{hash,y:scrollY,target:a.hash}},'')
  },true)
  function begin(){
    watch?.disconnect()
    controller?.abort()
    if(pending&&pending.target===location.hash&&!history.state?.visit)history.replaceState({...history.state,origin:pending.origin,fromLesson:pending.fromLesson},'')
    pending=null
  }
  function wayBack(page,l){
    const origin=history.state?.origin
    const detail=$('.detailPage')
    const pair=$('.pairBack')
    if(history.state?.trail)return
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
  function readingContext(page,bar){
    if(location.hash.split('/')[1]!=='section')return
    const trail=Explore.walkState()
    const row=document.createElement('div')
    row.className='readingContext'
    const origin=history.state?.origin
    if(trail){
      const {t,n,s,walk}=trail
      row.classList.add('walkContext')
      row.innerHTML=Explore.trailLink(t,n,s-1,'← Guide')+
        link('wander/'+t+'/'+n,'Walk · '+(s+1)+' of '+(walk.length-2))+
        Explore.trailLink(t,n,s+1,'Compare →')
      row.children[1].setAttribute('aria-label',walk[0]+' · Walk overview')
    }else{
      if(origin&&origin.hash!==location.hash){
        const a=document.createElement('a')
        a.href=origin.hash
        a.textContent='← '+(W[origin.hash.slice(1)]?'Picture':origin.hash.startsWith('#guide/')?'Guide':'Back')
        a.setAttribute('aria-label','Back to '+origin.name)
        a.onclick=e=>{
          if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return
          e.preventDefault()
          pending=null
          history.back()
        }
        row.append(a)
      }
      const title=document.createElement('span')
      title.textContent=entry(page).title
      row.append(title)
    }
    bar.prepend(row)
  }
  function reader(page){
    const reading=main.querySelector('.reading')
    let sections=[...main.querySelectorAll('.reading .passage h2[id^="part-"]')]
    if(!reading||!sections.length)return
    // On a first visit the chapter arrives after the detail page.
    reading.querySelectorAll('.guided[data-guide]').forEach(initLooking)
    if(page==='a42')BruegelPlates.illustrate(sections)
    Explore.illustrate(page,sections)
    OptionalReading.prepare(page,reading)
    const optional=sections.filter(h=>h.closest('.optionalSection')).map(h=>h.textContent)
    sections=sections.filter(h=>h.isConnected)
    if(!sections.length)return
    const id=entry(page).im||page
    const mins=Math.max(1,Math.round([...reading.querySelectorAll('.passage p:not(.optionalReading p)')].reduce((n,p)=>n+p.textContent.trim().split(/\s+/).length,0)/220))
    const bar=document.createElement('div')
    bar.className='readerTools'
    bar.innerHTML='<select aria-label="Jump to essay section"></select><span></span><button type="button">↑ Top</button>'
    const [select,status,top]=bar.children
    sections.forEach((h,i)=>select.add(new Option((i+1)+'. '+h.textContent,h.id)))
    select.onchange=()=>readPart(select.value.slice(5))
    top.onclick=()=>{main.focus({preventScroll:true});scrollTo(0,0)}
    const picturesIn=h=>h.closest('.passage').querySelectorAll('.openPlate,.plate img[role=button],.cropButton,.recall')
    let button
    if(W[id]&&!W[id].external){
      button=document.createElement('button')
      button.onclick=()=>{
        const pictures=[...picturesIn(sections[Math.max(0,current)])]
        const distance=pic=>Math.abs(pic.getBoundingClientRect().top+pic.offsetHeight/2-innerHeight/2)
        const nearest=pictures.sort((a,b)=>distance(a)-distance(b))[0]
        if(nearest)nearest.click()
        else show(id)
      }
      bar.insertBefore(button,top)
    }
    readingContext(page,bar)
    reading.prepend(bar)
    const start=main.querySelector('.essayActions button')
    if(start)start.textContent='Read essay · ~'+mins+' min ↓'
    let current=-1,remembered=-1
    function update(){
      const threshold=bar.offsetHeight+32
      const i=Math.max(0,sections.findLastIndex(h=>h.getBoundingClientRect().top<=threshold))
      if(remembered!==i&&sections[i].getBoundingClientRect().top<innerHeight*.6&&reading.getBoundingClientRect().bottom>100){
        remembered=i
        ReadingRoom.bookmark(page,sections[i],Number(sections[i].id.slice(5)),optional)
      }
      if(current!==i){
        current=i
        select.selectedIndex=i
        if(button)button.textContent=picturesIn(sections[i]).length?'View picture':'Main picture'
        status.textContent=(i+1)+' / '+sections.length
      }
    }
    controller=new AbortController()
    window.addEventListener('scroll',update,{passive:true,signal:controller.signal})
    update()
    const [,part,n]=location.hash.split('/')
    if(part==='section'&&Number(n)>0&&!history.state?.place){
      const target=sections.find(h=>Number(h.id.slice(5))>=Number(n)-1)||sections.at(-1)
      requestAnimationFrame(()=>{if(reading.isConnected)readPart(target.id.slice(5))})
    }
  }
  function after(page,l,r){
    if(typeof MutationObserver==='undefined')return
    const active=entry(page)?.keys?'artists':entry(page)?.kind||page==='subject'?'ideas':page
    for(const a of document.querySelectorAll('.primary a')){
      if(a.hash==='#'+active)a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    }
    if(page==='home')ReadingRoom.home()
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
  return {begin,after,compare,returnPartner,browse}
})()
