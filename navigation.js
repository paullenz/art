// Navigation uses the existing detail, compare and course renderers.
// Keep validated route keys in history. A normal artwork link remains independent.
const ReaderNav=(()=>{
  const walks={
    thrones:{takeaway:'Try covering the faces. The direction of a knee, the light across a lap and the angle of a footrest can still make a body feel solid.',name:'How do you paint someone sitting down?',intro:'Look for the weight of a body beneath the folds of a robe.',end:'Which figure seems to press most heavily on the seat? What did the painter do to give you that impression?',steps:[
      ['0_1','Cimabue','Find Mary’s knees beneath the blue cloth. Which lines tell you where her legs bend?'],
      ['1_6','Duccio','Follow the sloping edge of the throne. Can you tell where Mary’s feet rest in relation to her knees?'],
      ['2_10','Giotto','Look at the light across Mary’s lap. How much space would her body take up if she stood?']
    ]},
    patrons:{takeaway:'Memling gives Portinari a portrait of his own. In the altarpiece you can find him again, kneeling on a smaller scale than his patron saint. A likeness can help you recognise someone. Identifying a stranger in Botticelli’s crowd takes more evidence.',name:'Can you spot the man who paid for the painting?',intro:'Follow a banker from a portrait in Bruges into a crowded scene made for Florence.',end:'How does a painter make a real person recognisable while keeping your attention on the sacred story?',steps:[
      ['19_7','Hans Memling','Study Tommaso Portinari’s nose, chin and hairline. Which feature would help you recognise him in a crowd?'],
      ['20_4','Hugo van der Goes','Look at the kneeling man on the left wing. What connects him to the portrait? Compare his size with the figures behind him.'],
      ['17_5','Sandro Botticelli','Who looks out towards you instead of at the child? Look for a distinctive face. Could you name its owner from the picture alone?']
    ]},
    rooms:{takeaway:'Lorenzetti lets you peer through a missing wall. Masaccio’s ceiling draws you towards a point. Van Eyck’s mirror brings the space behind you into view. Each room makes a different place for you.',intro:'Look at a wall, a ceiling and a mirror. How does each draw you into the room?',name:'What makes a room believable?',end:'Where would you stand in each of these three rooms?',steps:[
      ['5_9','Pietro Lorenzetti','Follow the column up to the arch. Where does the frame become part of the room?'],
      ['10_7','Masaccio','Trace the lines of the ceiling down towards the people. How high are your eyes?'],
      ['12_1','Jan van Eyck','Look in the mirror. How much of the room lies behind you?']
    ]},
    glass:{name:'Mirrors and spectatorship',end:'Which of your conclusions could someone check by looking at the glass alone?',steps:[
      ['12_1','Stand in the room','Which side of the couple is hidden from you?'],
      ['compare/12_1/12_10','Room and detail','Enlarge the glass and count the people near the door.'],
      ['12_10','The signature','Can you connect a name on the wall to a face in the glass?'],
      ['t14','Oil and light','What could you learn from the hands if you covered the mirror?'],
      ['48_1','The goldsmith','Find the people outside the shop.'],
      ['compare/12_1/48_1','Two mirrors','Which reflection places you among the figures?'],
      ['a48','Petrus Christus','Find the fly in the portrait of a Carthusian. Which way does the illusion reach?'],
      ['course/14','The witnesses','Try the exercise “A witness in a circle”. What can the reflection establish?']
    ]}
  }
  const path=(id,n)=>'walk/'+id+'/'+n
  const valid=key=>{
    const [,id,n]=/^walk\/(rooms|glass|patrons|thrones)\/([1-9])$/.exec(key)||[]
    const walk=walks[id], step=walk?.steps[n-1]
    return step?{id,n:+n,walk,step,key}:null
  }
  const storageKey='looking.walk.v1'
  let current,returnTo,last,temporary=false
  try{last=valid(localStorage.getItem(storageKey))}catch{temporary=true}
  const resume=()=>last?`<div class="continueWalk">${link(last.key,'Resume · '+last.walk.name+' ('+last.n+'/'+last.walk.steps.length+')')}${last.n>1?link(path(last.id,1),'Start again'):''}</div>`:''
  const choices=[
    ['discover','Discover something','One picture and its story in two minutes'],
    ['ideas','Understand a subject','Choose a question and follow it through art'],
    ['course','Learn systematically','Start or resume the weekly course'],
    ['gallery','Explore the collection','Browse pictures or find an artist'],
    ['visits','Visit a gallery','Plan a visit to Oxford or London']
  ]
  function setupMenu(){
    const menu=document.getElementById('siteMenu')
    const toggle=menu.querySelector('summary')
    menu.querySelector('nav').innerHTML=`
      <div>${choices.map(([id,label])=>link(id,label)).join('')}</div>
      <div>${link('study','Short picture guides')}${link('timeline','Timeline')}${link('artists','Artists')}
      ${link('compare','Compare two works')}${link('connections','Artist connections')}
      ${link('notebook','My notebook')}${link('about','About and sources')}</div>`
    document.addEventListener('click',event=>{
      if(menu.open&&(!menu.contains(event.target)||event.target.closest('a')))menu.open=false
    })
    document.addEventListener('keydown',event=>{
      if(event.key==='Escape'&&menu.open){
        menu.open=false
        toggle.focus()
      }
    })
    menu.addEventListener('focusout',event=>{
      if(event.relatedTarget&&!menu.contains(event.relatedTarget))menu.open=false
    })
  }
  function home(){
    const hero=$('.hero')
    const intro=document.createElement('div')
    intro.className='welcome'
    hero.before(intro)
    intro.append(hero)
    intro.insertAdjacentHTML('beforeend',`<div class="ways">${choices.map(([key,label,hint])=>
      `<a href="#${key}"><span>${label}</span><small>${hint}</small></a>`).join('')}</div>`)
    intro.insertAdjacentHTML('afterend',resume())
  }
  const suggestions=[
    [/\b(oxford|ashmolean)\b/,'visits/oxford','Visit the Ashmolean · Oxford'],
    [/\b(london|national gallery)\b/,'visits/london','Visit the National Gallery · London'],
    [/mirror|reflection|arnolfini|spectator/,'mirrors/ideas','Mirrors and spectatorship'],
    [/manuscript|illumina|ivory|tapestr|books?/,'bookarts','Changing hands · books, ivory and tapestry'],
    [/manuscript|illuminat|women|female|embroider/,'imprints','Whose name is on the page?'],
    [/rooms?|interior|perspective/,'walk/rooms/1','How does a room become believable?'],
    [/bruegel|harvest|seasons?/,'seasons','Bruegel · A year in six paintings'],
    [/durer|printmaking|engrav/,'prints','Dürer · The print room'],
    [/oil paint|glaze/,'t14','Oil, light and reflection'],
    [/caravaggio|cardsharps/,'threshold','Italy at the turn of 1600']
  ]
  const questions=[
    ['mirrors/ideas','12_10','What can a mirror reveal?', 'Look behind the couple in the Arnolfini Portrait.'],
    ['bookarts','194_1','How did a medieval book work?', 'Follow illustrated pages from one owner to the next.'],
    ['walk/rooms/1','5_9','How does a painted room become believable?', 'Try three paintings in five minutes.'],
    ['imprints','343_1','How do we know who made it?', 'Find the women behind embroideries, manuscripts and printed books.'],
    ['seasons','42_1','How did Bruegel paint a whole year?', 'Follow the changing seasons and the work they bring.'],
    ['prints','43_8','How did an image travel before photography?', 'Compare different impressions of Dürer’s prints.']
  ]
  function subjectMenu(){
    const group=document.createElement('div')
    group.className='subjectMenu'
    group.innerHTML='<h2>Start with a question</h2><div>'+questions.map(([key,work,title,intro])=>
      `<a href="#${key}">${img(work,'')}<span>${title}<small>${intro}</small></span></a>`).join('')+'</div>'
    // Keep the existing mirror route and its contextual return behaviour.
    const old=main.querySelector('.mirrorPath')
    if(old){
      const first=group.querySelector('a')
      const mirror=old.querySelector('a')
      mirror.innerHTML=first.innerHTML
      const holder=document.createElement('div')
      holder.className='mirrorPath'
      holder.append(mirror)
      first.replaceWith(holder)
      old.remove()
    }
    $('#subjectMatches').before(group)
    suggest()
  }
  function suggest(){
    const box=$('#subjectMatches')
    if(!box)return
    const term=norm(query.trim())
    const subjects=main.querySelector('.subjectMenu')
    const browsing=!term&&region==='All regions'&&category==='Ideas'
    if(subjects){
      subjects.hidden=!browsing
      main.querySelector('.topicHeading').hidden=!browsing
    }
    const items=term?suggestions.filter(([pattern])=>pattern.test(term)).slice(0,3):[]
    $('#count').hidden=browsing
    box.innerHTML=items.length?'<small>Suggested reading</small>'+items.map(([,id,label])=>link(id,label+' →')).join(''):''
    if(['ideas','search'].includes(route)&&/\b(women|female)\b/.test(term)){
      box.innerHTML='<small>Women artists · Start here</small>'+link('imprints','Women who made books and embroidery →')+link('a74','Plautilla Nelli · Painting a Last Supper →')
    }
  }
  function catalogue(page){
    const heading=main.querySelector('h1'),row=$('#query').parentElement
    const directory=document.createElement('details')
    directory.className='directory'
    directory.innerHTML='<summary>All guided studies and themed collections</summary>'
    while(heading.nextSibling && heading.nextSibling!==row)directory.append(heading.nextSibling)
    heading.closest('section').classList.add('indexPage')
    heading.previousElementSibling?.remove()
    heading.after(directory)
    row.classList.add('searchFields')
    $('#count').setAttribute('role','status')
    row.insertAdjacentHTML('afterend','<div id="subjectMatches"></div>')
    if(page==='ideas'){
      heading.textContent='Understand a subject'
      $('#results').before(Object.assign(document.createElement('h2'),{className:'topicHeading',textContent:'Movements, techniques and history'}))
    }
    if(page==='gallery')heading.insertAdjacentHTML('afterend','<div class="browseLinks">'+link('artists','Browse artists')+link('timeline','Timeline')+link('compare','Compare pictures')+'</div>')
    const prompts={ideas:'Find a subject',gallery:'Find a picture or artist',artists:'Find an artist',search:'Search the collection'}
    $('#query').placeholder=prompts[page]
    $('#query').setAttribute('aria-label',prompts[page])
    if(page==='search')heading.insertAdjacentHTML('afterend','<p class="hint">Try a name, a subject or a date, such as “Annunciation before 1450”.</p>')
    const filters=document.createElement('details')
    filters.className='filters'
    filters.innerHTML='<summary>Filters</summary>'
    const selects=Array.from(row.querySelectorAll('select'))
    filters.append(...selects)
    row.querySelector('input').after(filters)
    row.after(directory)
    const state=history.state?.indexView
    if(state?.page===page){
      filters.open=state.filters||false
      $('#query').value=query=state.query
      $('#type').value=category=state.category
      row.querySelectorAll('select')[1].value=region=state.region
      directory.open=state.open
    }
    function labelFilters(){
      const values=selects.map(el=>el.selectedOptions[0]?.textContent)
      const defaults={gallery:'Gallery',search:'Everything',ideas:'Ideas',artists:'Artist'}
      const changed=values.filter((v,i)=>v!==[defaults[page],'All regions'][i])
      filters.querySelector('summary').textContent=changed.length?'Filters · '+changed.join(' · '):'Filters'
    }
    filters.onchange=labelFilters
    labelFilters()
  }
  // Take the snapshot before the hash changes, including keyboard activation.
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return
    if(a.hash===location.hash&&a.closest('header')){
      if(a.hash==='#timeline')$('.bar')?.scrollIntoView()
      else if(a.hash==='#search')$('#query')?.focus()
      else scrollTo(0,0)
    }
    if($('#subjectMatches')){
      const indexView={page:route,query,category,region,open:$('.directory').open,filters:$('.filters').open,y:scrollY,target:a.hash}
      history.replaceState({...history.state,indexView},'')
    }
    returnTo=null
    if(main.contains(a)&&!a.closest('.walkBar')&&a.hash!==location.hash){
      const discovery=a.closest('.singleLook')&&!a.hash.startsWith('#discover')?location.hash.slice(1):null
      returnTo={key:current?.key||history.state?.walkBack,destination:a.hash,discovery}
    }
  },true)
  function begin(){
    document.getElementById('siteMenu').open=false
    current=valid(location.hash.slice(1))
    if(!current&&returnTo?.destination===location.hash&&valid(returnTo.key)){
      history.replaceState({...history.state,walkBack:returnTo.key},'')
    }
    if(returnTo?.destination===location.hash&&Discover.titleFor(returnTo.discovery)){
      history.replaceState({...history.state,discoveryBack:returnTo.discovery},'')
    }
    returnTo=null
    return current?.step[0]||location.hash.slice(1)
  }
  function bar(){
    const {id,n,walk,step,key}=current
    const size=walk.steps.length
    last=current
    try{localStorage.setItem(storageKey,key)}catch{temporary=true}
    const prev=n>1?link(path(id,n-1),'← Previous'):link(id==='glass'?'mirrors/ideas':'study',id==='glass'?'← Overview':'← All guides')
    const next=n<size?link(path(id,n+1),(id==='glass'?'Next step':'Next picture')+' →'):link('finish/'+id,'Finish →')
    const overview=n===1?'':id==='glass'?link('mirrors/ideas','All steps'):link('study','All guides')
    if(id!=='glass'){
      const work=step[0]
      main.innerHTML=`<section class="reading pictureLesson"><h1>${W[work].title}</h1>
        ${figure(work)}
        <div class="walkActions">${link(work,'Read about this painting →')}</div>
        ${notebook(work)}</section>`
      main.querySelector('textarea').value=store[work]?.note||''
    }
    main.insertAdjacentHTML('afterbegin',`<div class="walkBar"><small>${id==='glass'?'Step':'Picture'} ${n} of ${size} · ${walk.name}</small>
      <div>${step[2]}</div><div class="walkActions">${prev}${overview}${next}</div>
      ${temporary?'Progress is temporary in this tab. Bookmark this page to return.':''}</div>`)
  }
  function finish(id){
    const walk=walks[id]
    if(last?.id===id){
      last=null
      try{localStorage.removeItem(storageKey)}catch{}
    }
    main.innerHTML=`<section class="reading"><small>One last question</small><h1>${walk.name}</h1>
      ${walk.takeaway?'<p>'+walk.takeaway+'</p>':''}<p class="lead">${walk.end}</p><div class="walkActions">${link(path(id,1),'Start again')}
      ${id==='rooms'?link('compare/10_7/12_1','Compare the two interiors'):link('walk/rooms/1','Try three painted rooms')}
      ${link('study','All picture guides')}${link('notebook','My notebook')}</div></section>`
  }
  function after(page,l){
    if(page==='home'||page==='timeline')home()
    if(page==='ideas')subjectMenu()
    if(page==='visits'&&!l){
      const grid=main.querySelector('.cityGrid')
      const extra=document.createElement('details')
      extra.className='visitExtras'
      extra.innerHTML='<summary>More works to explore in galleries and online</summary>'
      while(grid.nextElementSibling&&!grid.nextElementSibling.matches('.fieldTools'))extra.append(grid.nextElementSibling)
      grid.after(extra)
      main.querySelector('h1').textContent='Visit a gallery'
      main.querySelector('.lead').textContent='Choose a museum, then decide how long to spend there.'
      grid.querySelectorAll('a').forEach(card=>{
        const city=card.querySelector('small')
        city.textContent=city.textContent.split(' · ')[0]
        const times=document.createElement('span')
        times.textContent='20 min · 75 min · 2 hours'
        card.querySelector('h2').after(times)
      })
      document.title='Visit a gallery · The History of Looking'
    }
    if(page==='course'&&!l)main.querySelector('.courseIntro')?.insertAdjacentHTML('beforebegin','<details class="courseBox"><summary>How do I check my work?</summary><p>Use the examples and marking guides to review your own answers. Private submission is available only to the course owner. Year Two starts at Term 4 after Week 24 of Year One.</p></details>')
    if(page==='timeline'){
      $('.bar').scrollIntoView()
      $('.bar input').focus({preventScroll:true})
    }
    if(page==='notebook')main.querySelector('section').insertAdjacentHTML('afterbegin',resume())
    if(page==='course'&&!l)main.querySelector('.courseCover h1')?.insertAdjacentHTML('afterend','<div class="commitment">Year One · 24 weeks, about two hours a week.<br>Try the first lesson at your own pace. Year Two is a 16-week draft.</div>')
    if(page==='course'&&l){
      const summary=main.querySelector('.handin summary')
      if(summary)summary.textContent='Submit for marking · course owner only'
    }
    if(page==='mirrors'){
      main.querySelector('.mirrorStops')?.insertAdjacentHTML('beforebegin','<div class="walkActions">'+link('walk/glass/1','Start the guide · 8 steps →')+'</div>')
    }
    if(current){
      main.querySelector('.mirrorPath')?.remove()
      bar()
    }
    else{
      const discovery=history.state?.discoveryBack
      if(Discover.titleFor(discovery))main.insertAdjacentHTML('afterbegin','<div class="walkBar">'+link(discovery,'← '+Discover.titleFor(discovery))+'</div>')
      const back=valid(history.state?.walkBack)
      if(back)main.insertAdjacentHTML('afterbegin','<div class="walkBar">'+link(back.key,'← Return to '+back.walk.name+' · '+back.n+' of '+back.walk.steps.length)+'</div>')
    }
    const state=history.state?.indexView
    if(state?.page===page&&$('#subjectMatches')){
      const box=$('#query')
      // Chromium can reset focus as history traversal finishes.
      requestAnimationFrame(()=>{
        if(!box.isConnected||![box,document.body].includes(document.activeElement))return
        const target=[...main.querySelectorAll('a')].find(a=>a.hash===state.target&&!a.closest('details:not([open])')&&a.getClientRects().length)
        ;(target||box).focus({preventScroll:true})
        scrollTo(0,state.y)
      })
    }else if(page!=='search'&&(document.activeElement===document.body||document.activeElement.closest('header'))){
      const focus=main.querySelector('.walkBar')||main.querySelector('h1')||main
      focus.tabIndex=-1
      focus.focus({preventScroll:true})
    }
    if(['ideas','gallery','artists','search','notebook','finish','discover','study'].includes(page))document.title=main.querySelector('h1').textContent+' · The History of Looking'
  }
  function guides(){
    const cards=['rooms','thrones','patrons'].map(id=>{
      const walk=walks[id]
      return `<a class="guideCard" href="#${path(id,1)}">${img(walk.steps[0][0],'')}<div><h2>${walk.name}</h2>
        <p>${walk.intro}</p><span>Start with ${walk.steps[0][1]} →</span></div></a>`
    }).join('')
    main.innerHTML=`<section class="reading guideMenu">
      <small>About 5 minutes each</small><h1>Three paintings, one question</h1>
      <p>Choose a question. We’ll show you three paintings, one at a time, and point out a detail to look for in each.</p>
      ${resume()}${cards}
      <div class="walkActions">${link('mirrors/ideas','Longer guide · Mirrors and spectatorship →')}${link('course','Explore the course →')}${link('notebook','My notebook →')}</div>
      <details class="quiz"><summary>Try the artist quiz</summary><h2>Who made this?</h2><div id="quiz"></div></details></section>`
    quiz()
  }
  return {setupMenu,begin,after,catalogue,suggest,finish,guides}
})()
