const ReadingRoom=(()=>{
  // Add dated entries at publication. These are release dates, not dates of artworks.
  const releases=[
    ['2027-01-01','trails','47_1','Visual trails','Follow a pointing finger, a fold of cloth or a sleeping dog through five works.'],
    ['2027-01-01','editorial','29_3','How this site is made','Who ordered the storm? What we can learn from a Venetian collector’s study.'],
    ['2027-01-01','details','35_2','Guess the detail','Explore five details at a time. Watch the picture open out and save the ones you love.'],
    ['2027-01-01','wander','42_4','Take a wander','Choose from 90 walks, from a curl cut in stone to a meeting with Donatello’s two Davids.'],
    ['2027-01-01','a42/section/8','42_25','Bruegel, newly illustrated','See the two Towers of Babel together in the essay.'],
    ['2027-01-01','compare/42_1/42_25','42_1','How steep is that hill?','A new comparison of Bruegel’s harvesters and hunters.'],
    ['2026-12-31','threshold','355_1','Italy at the turn of 1600','From Arcimboldo’s imperial portrait to Caravaggio’s card players.'],
    ['2026-12-31','imprints','343_1','Whose name is on the page?','Twelve profiles of artists who worked with thread, paper and print.'],
    ['2026-12-31','retables','331_1','From Barcelona to Ferrara','Explore the workshops behind the altarpieces.']
  ]
  const day=86400000, epoch=Date.parse('2026-12-28')
  // Keep the order fixed so an old newsletter always opens its original guide.
  const sequence='snow glass rooms animals thrones wind patrons light water harvest woods city time babies angels grief touch weight danger sleep food supper birth crowds dress self miniatures faces books tools flowers horses heroes stone buildings columns square flight artifice war heaven drawing kings money journeys secrets death oddities earth body'.split(' ')
  const dateKey=t=>new Date(t).toISOString().slice(0,10)
  const pretty=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
  const today=()=>Date.parse(new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/London'}).format(new Date()))
  const week=()=>Math.floor((today()-epoch)/(7*day))
  const guideForWeek=n=>sequence[((n%sequence.length)+sequence.length)%sequence.length]
  const weekly=n=>ReaderNav.articles[guideForWeek(n)]
  const issue=n=>'weekly/'+dateKey(epoch+n*7*day)
  function daily(){
    const deck=Discover.items.filter(([id])=>inPeriod(W[id])&&!W[id].external)
    const n=Math.floor((today()-Date.parse('2027-01-01'))/day)
    return deck[((n%deck.length)+deck.length)%deck.length]
  }
  const key='looking.reading.v1'
  // Remember destinations, not card titles. Both orders of a comparison and
  // its question view share one reading, as do a guide and its weekly edition.
  function readingKey(url){
    const [page,a,b]=url.replace(/^#/,'').split('/')
    if(page==='compare'&&a&&b)return 'compare/'+[a,b].sort().join('/')
    if(page==='weekly'){
      const n=(Date.parse(a)-epoch)/(7*day)
      return 'guide/'+guideForWeek(Number.isInteger(n)&&n>=0&&n<=week()?n:week())
    }
    if(page==='guide'||page==='discover'||page==='trails')return page+'/'+a
    return url.replace(/^#/,'')
  }
  let state={},opened,temporary=false
  function load(){
    try{state=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{state={}}
    opened=new Set(Array.isArray(state.opened)?state.opened:[])
    if(Array.isArray(state.recent))for(const id of state.recent)opened.add(id)
    if(!Array.isArray(state.opened)&&typeof state.reading?.slug==='string')opened.add(readingKey(state.reading.slug))
  }
  load()
  addEventListener('storage',e=>{if(e.key===key||e.key===null)load()})
  function visited(url){
    const target=readingKey(url)
    return target.startsWith('trails/')?!!Journeys.info(target).at:opened.has(target)
  }
  function unavailable(){
    temporary=true
    if(!$('#storageNotice'))main.insertAdjacentHTML('afterbegin','<p class="saveWarning" id="storageNotice" role="status">Storage unavailable. Changes will last until you reload.</p>')
  }
  function write(){
    state.opened=[...opened]
    try{localStorage.setItem(key,JSON.stringify(state))}catch{unavailable()}
  }
  const recent=()=>Array.isArray(state.recent)?state.recent.filter(i=>inPeriod(W[i])):[]
  const favourites=()=>all.filter(o=>store[o.id]?.Favourite)
  function seen(...ids){
    const valid=ids.filter(id=>inPeriod(W[id]))
    for(const id of valid)opened.add(id)
    const next=[...new Set([...valid,...recent()])].slice(0,18)
    if(next.join()!==recent().join()){state.recent=next;write()}
  }
  function bookmark(page,h,i){
    state.essay={at:Date.now(),page,title:h.textContent,part:i+1}
    opened.add(page+'/section/'+(i+1))
    write()
  }
  function resume(){
    const last=state.reading
    const other=last&&/^(guide|weekly|discover|compare)\/[A-Za-z0-9_/-]+$/.test(last.slug)&&!closedRoute(last.slug)?
      `<a class="resumeReading" href="#${last.slug}"><strong>Continue reading</strong><span>${htmlText(last.name)}</span><b>→</b></a>`:''
    return (last?.at||0)>(state.essay?.at||0)?other||essayResume():essayResume()||other
  }
  function essayResume(){
    const last=state.essay, o=entry(last?.page)
    if(!o||!essays[o.id])return ''
    const headings=periodEssay(o.id).lines.filter(x=>x.startsWith('#')).map(x=>OptionalReading.title(x.slice(1)))
    const part=headings.indexOf(OptionalReading.title(last.title))+1||Math.min(last.part,headings.length)
    if(!headings[part-1])return ''
    return `<a class="resumeReading" href="#${o.id}/section/${part}"><strong>Continue reading</strong><span>${o.title} · ${part}. ${htmlText(headings[part-1])}</span><b>→</b></a>`
  }
  function favourite(id){
    return `<button type="button" class="savePicture" data-save="${id}" aria-pressed="${!!store[id]?.Favourite}">${store[id]?.Favourite?'♥ Saved':'♡ Favourite'}</button>`
  }
  function sync(id){
    const on=!!store[id]?.Favourite
    for(const b of main.querySelectorAll('[data-save],[data-mark="Favourite"]')){
      if((b.dataset.save||b.dataset.entry)!==id)continue
      b.setAttribute('aria-pressed',String(on))
      if(b.dataset.save)b.textContent=on?'♥ Saved':'♡ Favourite'
      else b.classList.toggle('solid',on)
    }
    for(const n of document.querySelectorAll('[data-save-count]'))n.textContent=favourites().length
  }
  function controls(id){
    return `<div class="pictureSave">${favourite(id)}<a href="#collection">Your collection →</a></div>`
  }
  function shelf(items,buttons=false){
    return '<div class="pictureShelf">'+items.map(o=>`<div><a href="#${o.id}">${img(o.im||o.id,'')}<span>${captionTitle(o)}</span><small>${label(o)}</small></a>${buttons?favourite(o.id):''}</div>`).join('')+'</div>'
  }
  function personal(){
    const ids=recent(),saved=favourites()
    return `<section class="ownShelf"><div class="roomHead"><h2>Recently viewed pictures</h2><a href="#collection">Your collection · Favourites (<span data-save-count>${saved.length}</span>) →</a></div>
    ${ids.length?shelf(ids.slice(0,6).map(i=>W[i]),true):'<p class="hint">Pictures you open will appear here. Choose ♡ Favourite to keep one in your collection on this browser.</p>'}</section>`
  }
  function card(url,id,title,reason,label){
    return `<a class="roomCard" href="#${url}">${img(id,'')}<div><small>${label}</small><h3>${title}</h3><p>${reason}</p></div></a>`
  }
  function news(full=false){
    const t=today(),published=releases.filter(x=>Date.parse(x[0])<=t)
    const fresh=published.filter(x=>t-Date.parse(x[0])<7*day)
    const list=full?published:(fresh.length?fresh:published).slice(0,3)
    if(!list.length)return ''
    const title=fresh.length?'New this week':'Latest additions'
    return `<section class="newWork"><div class="roomHead">${full?'<h1>What’s new</h1>':'<h2>'+title+'</h2><a href="#updates">All updates →</a>'}</div>
      <div class="roomCards">${list.map(([date,url,id,name,why])=>card(url,id,name,why,pretty(date))).join('')}</div></section>`
  }
  function suggestions(seed,offered=new Set(),home=false){
    const w=W[seed],choices=[],used=new Set([seed])
    const reserved=new Set(home?['discover/'+daily()[0],'guide/'+guideForWeek(week())]:[])
    if(typeof state.reading?.slug==='string')reserved.add(readingKey(state.reading.slug))
    const fresh=url=>!visited(url)&&!reserved.has(readingKey(url))
    const available=id=>!used.has(id)&&!opened.has(id)
    function add(url,id,title,why,label){
      if(url.startsWith('compare/')&&offered.has(id))return
      if(!inPeriod(W[id])||W[id].external||!available(id)||!fresh(url)||choices.length>=9)return
      choices.push(card(url,id,title,why,label));used.add(id);reserved.add(readingKey(url))
    }
    if(seed==='35_2'){
      add('discover/44_4','44_4',Discover.titleFor('discover/44_4'),'Caravaggio lets us see a hidden card. Holbein gives us just the edge of a piece of paper sticking out of a book.','Look closer')
      add('guide/faces',ReaderNav.articles.faces.pictures[0][0],ReaderNav.articles.faces.name,'The cheat’s hand tells us more than his expression. Try looking away from the faces in these three portraits.','Picture guide')
      add('guide/wind','17_13',ReaderNav.articles.wind.name,'Follow the sweep of the card player’s feather into Botticelli’s painting, where even the hair tells you which way the wind blows.','Picture guide')
    }
    // Work pages already carry their own trail link.
    const trail=home&&VisualTrails.trails.find(t=>t.pictures.some(([id])=>id===seed)&&fresh('trails/'+t.slug))
    if(trail){
      const j=trail.pictures.findIndex(([id])=>id===seed),i=Math.min(j,3)
      add('trails/'+trail.slug+'/'+(i+1),trail.pictures[j===4?3:j+1][0],trail.title,trail.teaser,'Visual trail')
    }
    const story=Object.keys(pairReadings).find(k=>{
      const pair=k.split('/')
      return pair.includes(seed)&&fresh('compare/'+k)&&pair.some(available)&&!pair.some(id=>offered.has(id))
    })
    if(story){
      const other=story.split('/').find(i=>i!==seed)
      const reason=openingQuestions[story]||captionTitle(W[other])+' · '+label(W[other])
      add('compare/'+story,other,pairReadings[story][0],reason,'Compare')
    }
    for(const [slug,a] of Object.entries(ReaderNav.articles)){
      if(!a.pictures.some(([id])=>id===seed))continue
      const other=a.pictures.find(([id])=>available(id))
      if(other)add('guide/'+slug,other[0],a.name,a.teaser||a.intro.split('. ')[0].replace(/([^.!?])$/,'$1.'),'Picture guide')
      if(choices.length>=4)break
    }
    for(const [k,question] of Object.entries(comparisonNotes)){
      if(choices.length>=7)break
      if(!k.split('/').includes(seed))continue
      const other=k.split('/').find(id=>id!==seed)
      if(W[other]&&!w.external)add('compare/'+k,other,pairReadings[k]?.[0]||W[other].title,question,'Compare')
    }
    Explore.related(seed,add)
    const author=artist(w)
    const other=author.keys?.find(i=>available(i)&&!W[i].external)
    if(other){
      const teaser=Discover.items.find(([id])=>id===other)?.[2]
      add(other,other,teaser?W[other].title:captionTitle(W[other]),teaser||label(W[other])+' · '+(W[other].displayYear||objectFiles[other]?.[0]||'c. '+W[other].year),'Another work')
    }
    const related=works.filter(x=>!x.external&&x.a!==w.a&&artist(x).city&&artist(x).city===author.city).sort((a,b)=>Math.abs(a.year-w.year)-Math.abs(b.year-w.year))
    for(const x of related.filter(x=>available(x.id)).slice(0,3))add(x.id,x.id,captionTitle(x),label(x)+' · '+author.city,'Place')
    for(const x of works.filter(x=>!x.external&&x.a!==w.a).sort((a,b)=>Math.abs(a.year-w.year)-Math.abs(b.year-w.year))){
      if(choices.length>=7)break
      add(x.id,x.id,captionTitle(x),label(x)+' · '+(x.displayYear||objectFiles[x.id]?.[0]||'c. '+x.year),'In the same period')
    }
    if(!choices.length)return ''
    return `<section class="also"><h2>You might also enjoy</h2><div class="roomCards jrLead">${choices.slice(0,3).join('')}</div>
      ${choices.length>3?`<details class="jrList"><summary>More connections (${choices.length-3})</summary><div class="roomCards">${choices.slice(3).join('')}</div></details>`:''}</section>`
  }
  function home(){
    const [id,question,prompt]=daily(),n=week(),a=weekly(n)
    const intro=$('.welcome')
    intro.insertAdjacentHTML('beforebegin',resume())
    intro.insertAdjacentHTML('afterend',`<section class="editions">
      <article><div class="roomHead"><h2>Picture of the day</h2>${favourite(id)}</div>
      <a href="#discover/${id}"><div class="editionArt">${img(id,'')}</div><small>${label(W[id])} · ${captionTitle(W[id])}</small><h3>${question}</h3><p>${prompt}</p><span>Look closer →</span></a></article>
      <article><div class="roomHead"><h2>Weekly exploration</h2><small>${pretty(epoch+n*7*day)}</small></div>
      <a href="#${issue(n)}"><div class="editionArt">${a.pictures.map(([i])=>img(i,'')).join('')}</div><small>Three pictures · ${a.theme}</small><h3>${a.name}</h3><p>${a.teaser||a.intro}</p><span>Read this week’s exploration →</span></a></article></section>
      ${personal()}${news()}${suggestions(recent()[0]||favourites().find(o=>W[o.id])?.id||id,new Set(),true)}
      <section class="roomFoot"><a href="#gallery">Browse ${publishedArtists.length} artist profiles and ${works.length} catalogue entries →</a> <a href="#compare">Compare two works →</a></section>`)
  }
  function collection(){
    const list=favourites(),ids=recent()
    main.innerHTML=`<section class="savedRoom"><h1>Your collection</h1>
    <p class="hint">This browser remembers your favourites, reading progress and the pages you’ve opened so it can suggest something new. <a href="#notebook">Open my notebook →</a></p>
    ${resume()}<div class="roomHead"><h2>Favourites · ${list.length}</h2><a href="#gallery">Browse pictures →</a></div>
    ${list.length?shelf(list,true):'<p>Choose ♡ Favourite on a picture to save it here. <a href="#discover">Discover a picture →</a></p>'}
    <div class="roomHead"><h2>Recently viewed pictures</h2>${ids.length||opened.size?'<button data-clear="recent">Clear recent pictures and suggestion history</button>':''}</div>
    ${ids.length?shelf(ids.map(i=>W[i]),true):'<p class="hint">The last 18 pictures you open will appear here.</p>'}
    ${DetailRoom.shelf()}
    ${state.essay||state.reading?'<button data-clear="essay">Clear reading position</button>':''}</section>`
  }
  function edition(slug){
    const latest=week(),index=(Date.parse(slug)-epoch)/(7*day)
    const n=Number.isInteger(index)&&index>=0&&index<=latest?index:latest
    const a=weekly(n),url=new URL('#'+issue(n),location.href)
    url.search=''
    ReaderNav.guide(sequence[((n%sequence.length)+sequence.length)%sequence.length])
    const intro=$('.pictureLesson')
    intro.querySelector('.guideLinks').innerHTML=`<a href="#home">← Home</a> · Weekly exploration · ${pretty(epoch+n*7*day)}`
    intro.querySelector('.guideIntro').insertAdjacentHTML('afterend',`<div class="issueTools"><button data-copy="link">Copy link</button><button data-copy="intro">Copy introduction &amp; link</button><span role="status"></span></div>`)
    const tools=intro.querySelector('.issueTools')
    tools.onclick=async e=>{
      if(!e.target.dataset.copy)return
      const text=e.target.dataset.copy==='intro'?[a.name,a.intro,url.href].join('\n\n'):url.href
      try{
        await navigator.clipboard.writeText(text)
        tools.querySelector('span').textContent='Copied'
      }catch{
        let box=tools.querySelector('textarea')
        if(!box){box=document.createElement('textarea');box.setAttribute('aria-label','Text to copy');tools.append(box)}
        box.value=text;box.focus();box.select()
        tools.querySelector('span').textContent='Select and copy the text below'
      }
    }
    const links=intro.querySelectorAll('.guideLinks')
    links[links.length-1].insertAdjacentHTML('beforebegin',`<div class="issueLinks">${n>0?link(issue(n-1),'← '+weekly(n-1).name):''}${n<latest?link(issue(n+1),weekly(n+1).name+' →'):''}</div>`)
  }
  function render(page,l){
    if(page==='weekly')edition(l)
    if(page==='collection')collection()
    if(page==='updates')main.innerHTML=news(true)||'<section><h1>What’s new</h1><p>No updates yet.</p></section>'
  }
  function after(page,l,r){
    if(typeof MutationObserver==='undefined')return
    if(temporary)unavailable()
    if(['weekly','collection','updates'].includes(page))document.title=main.querySelector('h1').textContent+' · The History of Looking'
    if((page==='weekly'||page==='guide')&&$('.pictureLesson')||page==='discover'&&$('.singleLook')||page==='compare'&&$('.pair')){
      const slug=page==='weekly'&&!l?issue(week()):location.hash.slice(1)
      opened.add(readingKey(slug))
      if(!history.state?.trail)state.reading={at:Date.now(),slug,name:main.querySelector('h1').textContent}
      write()
    }
    if(page==='notebook')main.querySelector('h1').insertAdjacentHTML('afterend',link('collection','Your collection →'))
    if(entry(page)&&!W[page]){
      opened.add(page)
      if(l==='section'&&/^\d+$/.test(r))opened.add(page+'/section/'+r)
      write()
    }
    function attach(node,id){
      if(node&&inPeriod(W[id]))node.insertAdjacentHTML('afterend',controls(id))
    }
    if(W[page]&&inPeriod(W[page])){
      seen(page)
      attach(main.querySelector('.detailPage > h1'),page)
      // Use the remaining space for fresh suggestions, even when the same
      // comparison is listed in reverse order or under Other comparisons.
      const offered=new Set([Wayfinding.returnPartner(page)])
      for(const a of main.querySelectorAll('.pairSuggestions a[href^="#compare/"]')){
        for(const id of a.hash.split('/').slice(1,3))if(id!==page)offered.add(id)
      }
      main.insertAdjacentHTML('beforeend',suggestions(page,offered))
    }
    if(page==='discover'&&$('.singleLook')){
      seen(l)
      attach($('.singleLook figcaption'),l)
    }
    if(page==='compare'&&$('.pair')){
      seen(l,r)
      main.querySelectorAll('.pair .plate figcaption').forEach((node,i)=>node.insertAdjacentHTML('afterend',favourite([l,r][i])))
    }
    if(page==='weekly'||page==='guide'){
      main.querySelectorAll('.guidePicture figcaption').forEach(node=>attach(node,node.querySelector('a[href^="#"]')?.hash.slice(1)))
    }
    if(entry(page)?.keys){
      const id=entry(page).im
      attach(main.querySelector('.detailPage>.split>.plate figcaption'),id)
    }
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-save],[data-clear]')
    if(!b)return
    if(b.dataset.clear){
      if(b.dataset.clear==='essay')delete state.reading
      if(b.dataset.clear==='recent')opened.clear()
      delete state[b.dataset.clear]
      write()
    }else{
      const id=b.dataset.save
      save(id,'Favourite',!store[id]?.Favourite)
    }
    if(route==='collection'){
      const y=scrollY
      collection()
      Journeys.shelves()
      if(temporary)unavailable()
      scrollTo(0,y)
      const next=[...main.querySelectorAll('[data-save]')].find(x=>x.dataset.save===b.dataset.save)
      next?.focus({preventScroll:true})
    }
  })
  return {today,daily,resume,seen,visited,sync,unavailable,home,after,render,bookmark}
})()
