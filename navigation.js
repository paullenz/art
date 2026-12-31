// Navigation uses the existing detail, compare and course renderers.
// Keep validated route keys in history. A normal artwork link remains independent.
const ReaderNav=(()=>{
  const walks={
    rooms:{name:'What makes a room believable?',end:'Where would you stand in each of these three rooms?',steps:[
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
    const [,id,n]=/^walk\/(rooms|glass)\/([1-9])$/.exec(key)||[]
    const walk=walks[id], step=walk?.steps[n-1]
    return step?{id,n:+n,walk,step,key}:null
  }
  const storageKey='looking.walk.v1'
  let current,returnTo,last,temporary=false
  try{last=valid(localStorage.getItem(storageKey))}catch{temporary=true}
  const resume=()=>last?`<div class="continueWalk">${link(last.key,'Resume · '+last.walk.name+' ('+last.n+'/'+last.walk.steps.length+')')}${last.n>1?link(path(last.id,1),'Start again'):''}</div>`:''
  const choices=[
    ['discover','Discover something','Pick a picture or let us surprise you'],
    ['ideas','Understand a subject','Mirrors, manuscripts and more'],
    ['course','Learn systematically','Try the first lesson or continue'],
    ['gallery','Explore the collection','Find a picture or an artist'],
    ['visits','Visit a gallery','Oxford or London · from 20 minutes']
  ]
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
  function suggest(){
    const box=$('#subjectMatches')
    if(!box)return
    const term=norm(query.trim())
    if(route==='ideas'&&$('.mirrorPath'))$('.mirrorPath').style.display=term?'none':''
    const items=term?suggestions.filter(([pattern])=>pattern.test(term)).slice(0,3):
      route==='ideas'?suggestions.slice(3,6):[]
    box.innerHTML=items.map(([,id,label])=>link(id,label+' →')).join('')
  }
  function catalogue(page){
    const heading=main.querySelector('h1'),row=$('#query').parentElement
    const directory=document.createElement('details')
    directory.className='directory'
    directory.innerHTML='<summary>All guided studies and themed collections</summary>'
    while(heading.nextSibling && heading.nextSibling!==row)directory.append(heading.nextSibling)
    heading.after(directory)
    row.classList.add('searchFields')
    $('#count').setAttribute('role','status')
    row.insertAdjacentHTML('afterend','<div id="subjectMatches"></div>')
    if(page==='ideas')heading.textContent='Understand a subject'
    if(page==='gallery')heading.insertAdjacentHTML('afterend','<div class="browseLinks">'+link('artists','Artists')+link('timeline','Timeline')+link('connections','Connections')+link('compare','Compare')+'</div>')
    if(page==='ideas'||page==='gallery'){
      const box=$('#query')
      box.placeholder=page==='ideas'?'Try mirrors, manuscripts or oil painting':'Try Harvesters, Dürer or Botticelli'
      box.setAttribute('aria-label',page==='ideas'?'Find a subject':'Find a picture or artist')
    }
    const state=history.state?.indexView
    if(state?.page===page){
      $('#query').value=query=state.query
      $('#type').value=category=state.category
      row.querySelectorAll('select')[1].value=region=state.region
      directory.open=state.open
    }
  }
  // Take the snapshot before the hash changes, including keyboard activation.
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return
    if($('#subjectMatches')){
      const indexView={page:route,query,category,region,open:$('.directory').open,y:scrollY,target:a.hash}
      history.replaceState({...history.state,indexView},'')
    }
    returnTo=main.contains(a)&&!a.closest('.walkBar')&&a.hash!==location.hash?
      {key:current?.key||history.state?.walkBack,destination:a.hash}:null
  },true)
  function begin(){
    current=valid(location.hash.slice(1))
    if(!current&&returnTo?.destination===location.hash&&valid(returnTo.key)){
      history.replaceState({...history.state,walkBack:returnTo.key},'')
    }
    returnTo=null
    return current?.step[0]||location.hash.slice(1)
  }
  function bar(){
    const {id,n,walk,step,key}=current
    const size=walk.steps.length
    last=current
    try{localStorage.setItem(storageKey,key)}catch{temporary=true}
    const prev=n>1?link(path(id,n-1),'← Previous'):link(id==='glass'?'mirrors/ideas':'home','← Back')
    const next=n<size?link(path(id,n+1),'Next · '+walk.steps[n][1]+' →'):link('finish/'+id,'Finish →')
    const overview=id==='glass'?link('mirrors/ideas','All stops'):link('study','More walks')
    main.insertAdjacentHTML('afterbegin',`<div class="walkBar"><small>${walk.name} · ${n} of ${size}</small>
      <div>${step[2]}</div><div class="walkActions">${prev}${overview}${next}</div>
      ${temporary?'Progress is temporary in this tab. Bookmark this page to return.':''}</div>`)
  }
  function finish(id){
    const walk=walks[id]
    if(last?.id===id){
      last=null
      try{localStorage.removeItem(storageKey)}catch{}
    }
    main.innerHTML=`<section class="reading"><small>End of the walk</small><h1>${walk.name}</h1>
      <p class="lead">${walk.end}</p><div class="walkActions">${link(path(id,1),'Start again')}
      ${id==='rooms'?link('compare/10_7/12_1','Compare the two interiors'):link('walk/rooms/1','Try three painted rooms')}
      ${link('notebook','My notebook')}${link('home','Home')}</div></section>`
  }
  function after(page,l){
    if(page==='home'||page==='timeline')home()
    if(page==='ideas'&&$('.mirrorPath'))$('#subjectMatches').before($('.mirrorPath'))
    if(page==='timeline'){
      $('.bar').scrollIntoView()
      $('.bar input').focus({preventScroll:true})
    }
    if(page==='study'||page==='notebook'){
      const heading=$('.quiz').nextElementSibling
      if(page==='notebook'){
        $('.quiz').remove()
        heading.outerHTML='<h1>My notebook</h1>'
      }else{
        const first=main.querySelector('a[href="#5_9"]')
        if(first)first.before(Object.assign(document.createElement('a'),{href:'#walk/rooms/1',textContent:'Start walk → '}))
      }
      main.querySelector('section').insertAdjacentHTML('afterbegin',resume())
    }
    if(page==='course'&&!l)main.querySelector('.courseCover h1')?.insertAdjacentHTML('afterend','<div class="commitment">Year One · 24 weeks · about two hours a week for the core.<br>Year Two is a 16-week draft beginning at Term 4. Private marking is for the course owner.</div>')
    if(page==='course'&&l){
      const summary=main.querySelector('.handin summary')
      if(summary)summary.textContent='Submit for marking · course owner only'
    }
    if(page==='mirrors'){
      main.querySelector('.mirrorStops')?.insertAdjacentHTML('beforebegin','<div class="walkActions">'+link('walk/glass/1','Start guided walk · 8 stops →')+'</div>')
    }
    if(current){
      main.querySelector('.mirrorPath')?.remove()
      bar()
    }
    else{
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
    if(['ideas','gallery','artists','search','notebook','finish','discover'].includes(page))document.title=main.querySelector('h1').textContent+' · The History of Looking'
  }
  return {begin,after,catalogue,suggest,finish}
})()
