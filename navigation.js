// Each guide is a complete illustrated article. Old step links open the same article.
const ReaderNav=(()=>{
  const articles={
    rooms:{
      name:'What makes a room believable?',
      intro:'A tiled floor, a vaulted ceiling and a mirror each give us a place to stand in a room that exists only in paint.',
      pictures:[
        ['5_9','A wall goes missing',
          'The white upright between the bed and the women coming in from the right seems to be part of the frame. Down at floor level, though, the women could easily walk round it.',
          'Open the front of a dolls’ house and you get much the same view. We can see the birth of Mary in the bedroom and the men waiting outside it. Nobody in the house enjoys quite that freedom.',
          'Cover the bedroom for a moment. The tiles and the men seated in the room on the left give us a rough idea of the size of the house. How big would you expect the bedroom to be? Uncover it and see how much of the house the bed alone occupies.'],
        ['10_7','The ceiling gives you a place to stand',
          'Rows of square recesses line the curved ceiling above the cross. They get smaller as they recede. Imagine extending the long edges of the rows down past the cross.',
          'They converge low down, near the ledge where the two people kneel. That is roughly the height of your eyes if you stand in the church where Masaccio painted this fresco. The higher the ceiling seems to soar, the more precisely the painter has placed you on the floor.',
          'Stand up, look at the join between the ceiling and a side wall, then sit down without taking your eyes off it. How far does the angle change? Masaccio had to choose which of those two views his visitors would get.'],
        ['12_1','The room continues behind you',
          'The floorboards lead straight to the back wall. There, between the two heads, a small round mirror offers a view in the opposite direction.',
          'In the glass we see the backs of the couple and, further away, two visitors in a doorway. They’re standing much where we are.',
          'With the window on the left and the bed on the right, where would you put the wall nearest us? The mirror gives us evidence for a door, but a curved surface is a treacherous instrument for measuring the width of a room.']
      ],
      conclusion:'In Lorenzetti’s house no one else can see as much as we can. Stand in front of Van Eyck’s mirror and we may already have company.'
    },
    thrones:{
      name:'How do you paint someone sitting down?',
      intro:'Somewhere under all that cloth are Mary’s knees. Can you put a finger on each one?',
      pictures:[
        ['0_1','Gold lines trace a bend',
          'Below the child, fine gold strokes spread across the blue robe, turn a corner and run down towards Mary’s feet. The bend comes just where the thigh ends and the shin begins.',
          'Four men fit into the arches underneath the seat. Cimabue has made the throne big enough to be a building, yet a few thin strokes tell us how a person sits on it.',
          'Where the robe meets Mary’s hand, the gold looks like a pattern worked into the surface of the cloth. Across her lap, those same fine lines reveal the shape of the body underneath.'],
        ['1_6','Mary and the six angels',
          'Duccio gives us a glimpse of the side of the throne on our left. Below the tall uprights framing Mary, a patterned platform projects towards us from beneath the hem of her blue robe.',
          'A narrow line of gold winds across the blue. Just below the child’s bare foot it changes direction, running over Mary’s knee and down towards the platform.',
          'Three angels kneel on either side, one pair above another. We can see exactly where Mary’s weight rests. What’s holding up the angels?'],
        ['2_10','Light falls across a lap',
          'In Giotto’s painting two broad patches of lighter blue swell towards us below the child. Between them a darker fold sinks back.',
          'Imagine a small ball placed on the cloth. Where would it settle? The hollow between the knees tells us as much about the shape of the body as the raised parts on either side.',
          'The two kneeling angels in white have turned just far enough for us to see a knee interrupt the fall of the cloth. Trace that sharp turn with a finger, then the gentler slope over a shoulder.']
      ],
      conclusion:'Even with the faces covered we can still make out the bend of a leg from a line of gold, the fall of a hem or a patch of light. Which woman seems to put most weight on her seat?'
    },
    patrons:{
      name:'Finding a familiar face in a crowd',
      intro:'Can you pick Tommaso Portinari, a Florentine banker in Bruges, out of a family group after seeing him just once?',
      pictures:[
        ['19_7','A face to remember',
          'Portinari’s black coat almost disappears into the dark background. Memling lets the light pick out every change in the outline of his face.',
          'Follow the line from the bridge of the nose to the tip, then down past the thin lips to the chin. Pick one feature you think you could recognise on a much smaller scale.',
          'Portinari’s hands tell us he’s praying. We’ll meet that gesture in any number of devotional portraits. His nose may yet prove more useful.'],
        ['20_4','The banker takes his place',
          'Near the inner edge of the left panel Portinari kneels in black, hands together. His sons kneel behind him. The adults towering over the family are saints.',
          'Portinari commissioned this altarpiece for a church in Florence. He’s paid for a place close to the newborn Christ and accepted a striking reduction in size.',
          'The kneeling adults on opposite sides of the central panel face inwards. If the central scene were hidden, the angle of their bodies and the direction of their prayer would still tell you roughly where to look for the child.'],
        ['17_5','A face without a name',
          'At the far right a young man in a golden cloak turns to look straight at us. He is often identified as Botticelli himself. What would persuade you that the identification was right?',
          'We have no agreed portrait to set beside this face. A glance out of the crowd is a good way of attracting attention and poor evidence for a name.',
          'An account of the commission might tell us who ordered the picture and very little about who’s in it.']
      ],
      conclusion:'I’d like to have a second likeness of the young man in Botticelli’s crowd. Even a nose as distinctive as Portinari’s is only useful if we have something to compare it with.'
    },
    glass:{
      name:'What can a mirror reveal?',
      intro:'Two small mirrors show us people who would otherwise be just outside the picture.',
      pictures:[
        ['12_1','A view from the doorway',
          'The man holds the woman’s hand in one of his own. The other is raised. He could be greeting somebody, making a promise or simply holding still while we look. Between the two faces, just above the hands, hangs a small round mirror.',
          'Who else could see the gesture? The bed, the window and the dog are easy to account for. The space on our side of the couple is much harder to describe.',
          'The detail below takes us close enough to see past the couple.'],
        ['12_10','Two visitors in the glass',
          'Here they are again, this time with their backs to us. Between them, in the distance, are two tiny figures in a doorway. The curved glass has squeezed almost the entire room into a circle.',
          'Above the glass Van Eyck has written that he was here. It’s tempting to give one of the visitors his name. But which one? Neither face is clear enough to settle the question.',
          'If you turned round to face the doorway, the window would be on your right. Which side is it on in the mirror?'],
        ['48_1','The street comes indoors',
          'In Petrus Christus’s shop the mirror has come down from the wall to the counter, beside the money on the right. Two people appear in the glass with a street behind them.',
          'Imagine leaning in to inspect the goldsmith’s wares. Your face would be very close to that mirror. Are you standing in the street with the passers-by or have you already stepped inside?',
          'The goldsmith can weigh something very small in those round pans. In the little circle of glass alongside them we can’t even tell how wide the road is.']
      ],
      conclusion:'We can count the visitors and place them near a doorway or a counter. To find out who they were, or what they came to witness, we would need another kind of evidence.'
    }
  }
  articles.rooms.theme='Looking'
  articles.thrones.theme='Bodies'
  articles.patrons.theme='Portraits'
  articles.glass.theme='Looking'
  Object.assign(articles,pictureGuides)
  function guideId(key){
    const slug=key.startsWith('guide/')&&key.slice(6)
    if(slug&&Object.hasOwn(articles,slug))return slug
    const [,id,step]=/^(?:guide|walk|finish)\/(rooms|thrones|patrons|glass)(?:\/([1-8]))?$/.exec(key)||[]
    return step&&id!=='glass'&&+step>3?null:id
  }
  let returnTo
  const choices=[
    ['gallery','Pictures','Browse the collection'],
    ['artists','Artists','Find an artist and their work'],
    ['ideas','Subjects','From the Renaissance to everyday life'],
    ['study','Picture guides','Three pictures, one idea'],
    ['discover','Discover','One work and its story in two minutes'],
    ['wander','Walks','Choose a walk from 2 to 45 minutes'],
    ['compare','Compare','Look at two works side by side'],
    ['visits','Gallery visits','Plan a visit to Oxford or London'],
    ['timeline','Timeline','Explore art from 1250 to 1600']
  ]
  function setupMenu(){
    const menu=document.getElementById('siteMenu')
    const toggle=menu.querySelector('summary')
    const groups=[
      ['Discover',[['today','Picture of the day'],['weekly','Weekly exploration'],['details','Guess the detail'],['trails','Visual trails'],['wander','Take a wander'],['discover','All discoveries'],['updates','What’s new'],['editorial','How this site is made']]],
      ['Explore',[['artists','Artists'],['gallery','Artworks'],['timeline','Timeline'],['compare','Compare pictures'],['connections','Artist connections']]],
      ['Learn',[['ideas','Subjects'],['study','Picture guides'],['course','Course'],['visits','Gallery visits']]],
      ['Yours',[['collection','Your collection'],['collection/recent','Recently viewed'],['notebook','My notebook']]]
    ]
    const nav=menu.querySelector('nav')
    nav.innerHTML=groups.map(([label,items])=>`<details class="navGroup"><summary>${label}</summary>${items.map(([key,title])=>link(key,title)).join('')}</details>`).join('')
    menu.addEventListener('toggle',()=>{
      if(!menu.open)return
      const resume=ReadingRoom.resume()
      const yours=nav.lastElementChild
      yours.querySelector('.menuResume')?.remove()
      if(resume){
        const box=document.createElement('div')
        box.innerHTML=resume
        const a=box.firstElementChild
        a.className='menuResume'
        a.textContent='Continue reading'
        yours.querySelector('summary').after(a)
      }
      for(const group of nav.children)group.open=innerWidth>=740
      nav.scrollTop=0
    })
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
    intro.insertAdjacentHTML('beforeend',`<div class="ways" role="navigation" aria-label="Explore the collection">${choices.map(([key,label,hint])=>
      `<a href="#${key}"><span>${label}</span><small>${hint}</small></a>`).join('')}</div>`)
  }
  const suggestions=[
    [/\b(oxford|ashmolean)\b/,'visits/oxford','Visit the Ashmolean · Oxford'],
    [/\b(london|national gallery)\b/,'visits/london','Visit the National Gallery · London'],
    [/mirror|reflection|arnolfini|spectator/,'guide/glass','What can a mirror reveal?'],
    [/manuscript|illumina|ivory|tapestr|books?/,'bookarts','Changing hands · books, ivory and tapestry'],
    [/manuscript|illuminat|women|female|embroider/,'imprints','Whose name is on the page?'],
    [/rooms?|interior|perspective/,'guide/rooms','What makes a room believable?'],
    [/bruegh?el|harvest|seasons?/,'seasons','Bruegel · A year in six paintings'],
    [/durer|printmaking|engrav/,'prints','Dürer · The print room'],
    [/oil paint|glaze/,'t14','Oil, light and reflection'],
    [/caravaggio|cardsharps/,'threshold','Italy at the turn of 1600']
  ]
  function subjectMenu(){
    const group=document.createElement('div')
    group.className='subjectMenu'
    group.innerHTML='<h2>Choose a subject</h2><div>'+Object.entries(paths).map(([key,[title,work,intro]])=>
      `<a href="#subject/${key}">${img(work,'')}<span>${title}<small>${intro}</small></span></a>`).join('')+'</div>'
    main.querySelector('.mirrorPath')?.remove()
    $('#subjectMatches').before(group)
    suggest()
  }
  function suggest(){
    const box=$('#subjectMatches')
    if(!box)return
    gallerySelection()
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
    directory.innerHTML=page==='gallery'?'<summary>Guided studies and themed collections</summary>':'<summary>Themed collections and related links</summary>'
    while(heading.nextSibling && heading.nextSibling!==row)directory.append(heading.nextSibling)
    heading.closest('section').classList.add('indexPage')
    heading.previousElementSibling?.remove()
    heading.after(directory)
    row.classList.add('searchFields')
    $('#count').setAttribute('role','status')
    row.insertAdjacentHTML('afterend','<div id="subjectMatches"></div>')
    if(page==='ideas'){
      heading.textContent='Explore a subject'
      $('#results').before(Object.assign(document.createElement('h2'),{className:'topicHeading',textContent:'Movements, techniques and history'}))
    }
    if(page==='gallery')heading.insertAdjacentHTML('afterend','<div class="browseLinks">'+link('artists','Browse artists')+link('timeline','Timeline')+link('compare','Compare pictures')+'</div>')
    const prompts={ideas:'Find a subject',gallery:'Picture title or artist',artists:'Find an artist',search:'Search the collection'}
    $('#query').placeholder=prompts[page]
    $('#query').setAttribute('aria-label',prompts[page])
    if(page==='search'){
      const examples=['Arnolfini','Women artists','Woodcuts','Uffizi','Annunciation before 1450']
      row.insertAdjacentHTML('afterend','<div class="searchExamples"><p>Try an artist, a title, a subject, a material or a museum. You can add a date range.</p>'+examples.map(q=>`<button type="button" data-example="${q}">${q}</button>`).join('')+'</div>')
    }
    const filters=document.createElement('details')
    filters.className='filters'
    filters.open=page==='ideas'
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
    if(a.closest('.guideCard,.discoverGrid,.comparisonCard'))history.replaceState({...history.state,readingList:{hash:location.hash,target:a.hash,y:scrollY}},'')
    if($('#subjectMatches')){
      const indexView={page:route,query,category,region,open:$('.directory').open,filters:$('.filters').open,y:scrollY,target:a.hash}
      history.replaceState({...history.state,indexView},'')
    }
    returnTo=null
    if(main.contains(a)&&!a.closest('.walkBar')&&a.hash!==location.hash){
      const discovery=a.closest('.singleLook')&&!a.hash.startsWith('#discover')?location.hash.slice(1):null
      returnTo={theme:history.state?.guideTheme,key:guideId(location.hash.slice(1)),destination:a.hash,discovery}
    }
  },true)
  function begin(){
    document.getElementById('siteMenu').open=false
    const key=location.hash.slice(1)
    const id=guideId(key)
    if(key==='study'&&returnTo?.destination==='#study'&&returnTo.theme){
      history.replaceState({...history.state,guideTheme:returnTo.theme},'')
    }
    if(id&&returnTo?.destination===location.hash&&returnTo.theme){
      history.replaceState({...history.state,guideTheme:returnTo.theme},'')
    }
    if(id&&key!=='guide/'+id)history.replaceState(history.state,'','#guide/'+id)
    if(!id&&key!=='study'&&returnTo?.destination===location.hash&&returnTo.key){
      history.replaceState({...history.state,guideBack:returnTo.key},'')
    }
    if(returnTo?.destination===location.hash&&Discover.titleFor(returnTo.discovery)){
      history.replaceState({...history.state,discoveryBack:returnTo.discovery},'')
    }
    returnTo=null
    return location.hash.slice(1)
  }
  function guide(id){
    if(!Object.hasOwn(articles,id))return guides()
    const article=articles[id]
    const pictures=article.pictures.map(([work,heading,...paragraphs])=>{
      const w=W[work]
      return `<div class="guidePicture">
        <figure><button type="button" class="enlargeLook" onclick="show('${work}')" aria-label="Enlarge ${w.title}">${img(work)}</button>
          <figcaption>${label(w)} · ${link(work,work==='0_4'?'Santa Croce Crucifix':w.title)} · ${objectFiles[work]?.[0]||w.year}
          ${work==='0_4'?'<br>This image shows the painting before the Florence flood of 1966 damaged its surface.':''}
          ${w.credit.includes('|')?'<br>'+reproductionCredit(work):''}</figcaption>
        </figure>
        <div><h2>${heading}</h2>${paragraphs.map(p=>'<p>'+p+'</p>').join('')}</div>
      </div>`
    }).join('')
    main.innerHTML=`<section class="reading pictureLesson">
      <div class="guideLinks">${link('study','← Picture guides')}</div>
      <h1>${article.name}</h1><p class="guideIntro">${article.intro}</p>
      ${pictures}
      <p class="guideConclusion">${article.conclusion}</p>
      ${article.sources?`<aside class="credit guideSources">Museum notes · ${article.sources.map(([name,url])=>outside(url,name)).join(' · ')}</aside>`:''}
      ${id==='body'?link('compare/0_4/66_1','Compare Cimabue and Grünewald →'):''}
      ${onward(id,article)}
      <div class="guideLinks">${link('study','← All picture guides')}
        ${id==='glass'?link('mirrors/ideas','Further reading on mirrors →'):''}
      </div></section>`
  }
  function after(page,l){
    if(page==='home')home()
    if(page==='subject')document.title=main.querySelector('h1').textContent+' · The History of Looking'
    const list=history.state?.readingList
    if(list?.hash===location.hash)requestAnimationFrame(()=>{
      if(location.hash!==list.hash)return
      Array.from(main.querySelectorAll('a')).find(a=>a.hash===list.target)?.focus({preventScroll:true})
      scrollTo(0,list.y)
    })
    if(main.querySelector('.enlargeLook'))pictureReturn()
    if(page==='gallery'){
      $('#subjectMatches').after(Object.assign(document.createElement('div'),{className:'selection'}))
      gallerySelection()
    }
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
    if(page==='course'&&!l)main.querySelector('.courseIntro')?.insertAdjacentHTML('beforebegin','<details class="courseBox"><summary>How do I check my work?</summary><p>You can compare your answers with worked examples and use the marking guides to see where your argument could be stronger. You won’t need to submit anything.</p></details>')
    if(page==='timeline'){
      document.title='Timeline · The History of Looking'
      $('.bar input').focus({preventScroll:true})
    }
    if(page==='course'&&!l)main.querySelector('.courseCover h1')?.insertAdjacentHTML('afterend','<div class="commitment">Year One · 24 weeks, about two hours a week.<br>Try the first lesson at your own pace.</div>')
    if(page==='course'&&l){
      const summary=main.querySelector('.handin summary')
      if(summary)summary.textContent='Submit for marking · course owner only'
    }
    const discovery=history.state?.discoveryBack
    if(Discover.titleFor(discovery))main.insertAdjacentHTML('afterbegin','<div class="walkBar">'+link(discovery,'← '+Discover.titleFor(discovery))+'</div>')
    const back=history.state?.guideBack
    if(Object.hasOwn(articles,back))main.insertAdjacentHTML('afterbegin','<div class="walkBar">'+link('guide/'+back,'← '+articles[back].name)+'</div>')
    const state=history.state?.indexView
    if(state?.page===page&&$('#subjectMatches')){
      const box=$('#query')
      // Chromium can reset focus as history traversal finishes.
      requestAnimationFrame(()=>{
        if(!box.isConnected||![box,document.body].includes(document.activeElement))return
        const destination=state.target||history.state?.place?.target
        const target=[...main.querySelectorAll('a')].find(a=>a.hash===destination&&!a.closest('details:not([open])')&&a.getClientRects().length)
        ;(target||box).focus({preventScroll:true})
        scrollTo(0,state.y)
      })
    }else if(page!=='search'&&(document.activeElement===document.body||document.activeElement.closest('header'))){
      const focus=main.querySelector('.walkBar')||main.querySelector('h1')||main
      focus.tabIndex=-1
      focus.focus({preventScroll:true})
    }
    if(['compare','ideas','gallery','artists','search','notebook','guide','discover','study'].includes(page))document.title=main.querySelector('h1').textContent+' · The History of Looking'
  }
  // The catalogue remains browsable in full. Filtering out opened readings is
  // an explicit choice per list, retained when the reader comes back to it.
  function readingFilter(anchor,urls,refresh){
    const opened=new Set(urls.filter(url=>ReadingRoom.visited(url)))
    if(!opened.size)return {allows:()=>true,report:()=>{}}
    const row=document.createElement('div')
    row.className='readingFilter'
    row.innerHTML='<label><input type="checkbox"> Hide ones I’ve opened</label><span role="status"></span>'
    const box=row.querySelector('input'),status=row.querySelector('span')
    box.checked=!!history.state?.unopened
    box.onchange=()=>{
      history.replaceState({...history.state,unopened:box.checked},'')
      refresh()
    }
    anchor.after(row)
    return {
      allows:url=>!box.checked||!opened.has(url),
      report:n=>{status.textContent=box.checked?(n?n+' left to explore':'You’ve opened all the matches. Clear the tick to see them again.') : ''}
    }
  }
  function guides(){
    const entries=Object.entries(articles)
    const themes=[...new Set(entries.map(([,a])=>a.theme))].sort()
    const cards=entries.map(([id,article])=>
      `<a class="guideCard" data-theme="${article.theme}" href="#guide/${id}">${img(article.pictures[0][0],'')}<div><h2>${article.name}</h2>
        <p>${article.teaser||article.intro}</p></div></a>`
    ).join('')
    main.innerHTML=`<section class="reading guideMenu">
      <h1>Picture guides</h1>
      <p>Three works, one theme and about five minutes to spare.</p>
      <label class="discoverFilter">Browse by theme
        <select id="guideTheme"><option value="">All ${entries.length} guides</option>
          ${themes.map(t=>`<option>${t}</option>`).join('')}
        </select>
      </label>
      ${cards}
      <details class="quiz"><summary>Try the artist quiz</summary><h2>Who made this?</h2><div id="quiz"></div></details></section>`
    const filter=$('#guideTheme')
    const unread=readingFilter(filter.parentElement,entries.map(([id])=>'guide/'+id),refresh)
    function refresh(){
      let count=0
      for(const card of main.querySelectorAll('.guideCard')){
        card.hidden=!!filter.value&&card.dataset.theme!==filter.value||!unread.allows(card.hash.slice(1))
        if(!card.hidden)count++
      }
      unread.report(count)
      history.replaceState({...history.state,guideTheme:filter.value},'')
    }
    filter.value=history.state?.guideTheme||''
    filter.onchange=refresh
    refresh()
    quiz()
  }
  return {articles,setupMenu,begin,after,catalogue,suggest,guide,guides,readingFilter}
})()
