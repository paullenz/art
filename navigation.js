// Each guide is a complete illustrated article. Old step links open the same article.
const ReaderNav=(()=>{
  const articles={
    rooms:{
      name:'What makes a room believable?',
      intro:'A tiled floor, a vaulted ceiling and a mirror each give us a place to stand in a room that exists only in paint.',
      pictures:[
        ['5_9','A wall goes missing',
          'Follow the white upright between the bed and the women coming in from the right. It reaches the arch like part of a frame. Look down at the floor, though, and the women seem quite able to walk round it.',
          'Pietro Lorenzetti has given us a view rather like the one you get when you open the front of a dolls’ house. We can see the birth of Mary in the bedroom and the men waiting outside it. Nobody in the house enjoys quite that freedom.',
          'Notice the tiled floor in the waiting room on the left. Cover the bedroom for a moment. From the way the seated men fit between the walls, how big would you expect the adjoining room to be? Now uncover it and see how much of the house the bed alone occupies.'],
        ['10_7','The ceiling gives you a place to stand',
          'Look up into the barrel of the vault. The square recesses get smaller as they go back. Trace the long edges of the rows towards one another and carry them on down past the cross.',
          'They converge low down, near the ledge where the two people kneel. That is roughly the height of your eyes if you stand in the church where Masaccio painted this fresco. The higher the ceiling seems to soar, the more precisely the painter has placed you on the floor.',
          'Here is a small experiment you can do in a real room. Stand up, look at the join between the ceiling and a side wall, then sit down without taking your eyes off it. Watch the angle change. Masaccio had to choose which of those two views his visitors would get.'],
        ['12_1','The room continues behind you',
          'The floorboards lead straight to the back wall. There, between the two heads, a small round mirror offers a view in the opposite direction.',
          'In the glass you can see the backs of the couple and, further away, two figures at a doorway. The visitors in the doorway occupy much the same position as we do in front of the painting.',
          'Try to draw a plan of the room with the window on the left and the bed on the right. The near wall is the hard part. The mirror gives you evidence for a door, but a curved surface is a treacherous instrument for measuring the width of a room.']
      ],
      conclusion:'Lorenzetti gives you the freedom to look into two rooms at once. Masaccio finds you a particular spot in the church. Van Eyck goes a step further and gives you company there.'
    },
    thrones:{
      name:'How do you paint someone sitting down?',
      intro:'A long robe hides almost everything you need to see. Look for Mary’s knees in these three paintings.',
      pictures:[
        ['0_1','Gold lines trace a bend',
          'Start below the child. Fine gold strokes spread out across the blue robe, turn a corner and run down towards Mary’s feet. Follow the change of direction and you can feel where a thigh ends and a shin begins.',
          'Four men fit into the arches underneath the seat. Cimabue has made the throne big enough to be a building, yet a few thin strokes tell us how a person sits on it.',
          'Where the robe meets Mary’s hand, the gold looks like a pattern worked into the surface of the cloth. Across her lap, those same fine lines reveal the shape of the body underneath.'],
        ['1_6','A throne seen from the front',
          'Duccio places us directly in front of the throne. The tall uprights frame Mary on either side. Near the bottom, a patterned platform projects towards us beneath the hem of her blue robe.',
          'A narrow line of gold winds across the blue. It changes direction just beneath the child’s bare feet, where the cloth runs over Mary’s knee and falls towards the platform.',
          'Three angels kneel on either side, one pair above another. We can see where Mary’s weight rests, but the angels have no visible steps beneath them. The throne gives us a clear sense of height while the angels seem free of gravity.'],
        ['2_10','Light falls across a lap',
          'In Giotto’s painting look for two broad patches of lighter blue below the child. They come forward towards you. The darker fold between them seems to sink back.',
          'Imagine a small ball placed on the cloth. Where would it settle? The hollow between the knees tells us as much about the shape of the body as the raised parts on either side.',
          'Bring your eye down to the two kneeling angels in white. Their turned bodies offer another lesson in finding a joint through fabric. A knee makes an abrupt change in the direction of the cloth. A shoulder produces a gentler slope. Try tracing the difference with your finger.']
      ],
      conclusion:'Cover the faces and look again. You can still make out the bend of a leg from a line of gold, the fall of a hem or a patch of light. Which woman seems to put most weight on her seat?'
    },
    patrons:{
      name:'Can you spot the man who paid for the painting?',
      intro:'Meet Tommaso Portinari, a Florentine banker in Bruges. Then try to pick him out in a family group.',
      pictures:[
        ['19_7','A face to remember',
          'Hans Memling gives Portinari a dark background and a black coat. The edge of the coat is hard to find. The light on his face picks out every change in its outline.',
          'Follow the line from the bridge of the nose to the tip, then down past the thin lips to the chin. Pick one feature you think you could recognise on a much smaller scale.',
          'His hands suggest a less reliable clue. Held together in prayer, they form a shape that you will meet over and over again in portraits made for devotional use. The gesture tells us what Portinari is doing. The line of his nose is a better clue to his identity.'],
        ['20_4','The banker takes his place',
          'Look at the left panel, near the join with the central scene. The man kneeling in black with his hands together is Portinari again. His sons kneel behind him. The adults towering over the family are saints.',
          'Portinari commissioned this altarpiece for a church in Florence. He has paid for a place close to the newborn Christ and accepted a striking reduction in size. In this company even an important banker comes quite low in the order of things.',
          'Move your eye across the central panel to the family on the other side. The kneeling adults face inwards from opposite directions. If the central scene were hidden, the angle of their bodies and the direction of their prayer would still tell you roughly where to look for the child.'],
        ['17_5','A face without a name',
          'At the far right a young man in a golden cloak turns to look straight at us. He is often identified as Botticelli himself. What would persuade you that the identification was right?',
          'This time you have no agreed portrait beside the painting to help you. A glance out of the crowd is a very good way of attracting attention. It makes rather poor proof of a name.',
          'Pick another spectator whose identity you would like to establish. Would an account of the commission help? It might tell you who ordered the picture while saying very little about who appeared in it. A second securely identified likeness would let you try the Portinari experiment again.']
      ],
      conclusion:'With Portinari we can put a portrait alongside a family commission. In Botticelli’s crowd we have a memorable face and a suggestion. The difference lies in the evidence we can bring from outside the painting.'
    },
    glass:{
      name:'What can a mirror reveal?',
      intro:'Two small mirrors show us people who would otherwise be just outside the picture.',
      pictures:[
        ['12_1','A view from the doorway',
          'Look at the couple’s joined hands. The man raises his other hand. He could be greeting somebody, making a promise or simply holding still while we look. Between the two faces, just above the hands, hangs a small round mirror.',
          'Who else could see the gesture? The bed, the window and the dog are easy to account for. The space on our side of the couple is much harder to describe.',
          'The mirror gives us a view back towards the doorway. In the full painting the figures in the glass are barely more than points of colour. The detail below makes it easier to see who is there.'],
        ['12_10','Two visitors in the glass',
          'Here is the same wall close up. Find the couple again, now with their backs to us. Between them, in the distance, are two tiny figures in a doorway. The curved glass has squeezed almost the entire room into a circle.',
          'Above the glass Van Eyck has written that he was here. It is tempting to give one of those visitors his name. But which one? A signature tells us who signed the painting. Neither face in the mirror is clear enough to settle the question.',
          'Take a moment to reverse the view for yourself. You have been looking at a window on your left. Turn round in imagination to face the doorway and the window changes sides. Find the bright opening in the reflection and use it to get your bearings before counting heads.'],
        ['48_1','The street comes indoors',
          'In Petrus Christus’s shop the mirror has come down from the wall to the counter. Look beside the money at the lower right. Two people appear in the glass with a street behind them.',
          'Imagine leaning in to inspect the goldsmith’s wares. Your face would be very close to that mirror. Are you standing in the street with the passers-by or have you already stepped inside?',
          'Compare the mirror with the pans of the balance hanging nearby. Both are small round things in a shop full of costly objects. One invites an exact measurement of weight. The other bends the street into such an extraordinary curve that it is hard to judge even the width of the road.']
      ],
      conclusion:'Both mirrors widen the view. We can count people and place them in relation to a doorway or a counter. To find out who they were, or what they came to witness, we would need another kind of evidence.'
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
    ['discover','Discover something','One picture and its story in two minutes'],
    ['study','Picture guides','Explore one question through three pictures'],
    ['ideas','Understand a subject','From the Renaissance to everyday life'],
    ['course','Learn systematically','Start or resume the weekly course'],
    ['gallery','Explore the collection','Browse pictures or find an artist'],
    ['visits','Visit a gallery','Plan a visit to Oxford or London']
  ]
  function setupMenu(){
    const menu=document.getElementById('siteMenu')
    const toggle=menu.querySelector('summary')
    menu.querySelector('nav').innerHTML=`
      <div>${choices.map(([id,label])=>link(id,label)).join('')}</div>
      <div>${link('timeline','Timeline')}${link('artists','Artists')}
      ${link('compare','Compare two works')}${link('connections','Artist connections')}
      ${link('notebook','My notebook')}</div>`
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
  }
  const suggestions=[
    [/\b(oxford|ashmolean)\b/,'visits/oxford','Visit the Ashmolean · Oxford'],
    [/\b(london|national gallery)\b/,'visits/london','Visit the National Gallery · London'],
    [/mirror|reflection|arnolfini|spectator/,'guide/glass','What can a mirror reveal?'],
    [/manuscript|illumina|ivory|tapestr|books?/,'bookarts','Changing hands · books, ivory and tapestry'],
    [/manuscript|illuminat|women|female|embroider/,'imprints','Whose name is on the page?'],
    [/rooms?|interior|perspective/,'guide/rooms','How does a room become believable?'],
    [/bruegel|harvest|seasons?/,'seasons','Bruegel · A year in six paintings'],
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
      ${id==='body'?link('compare/0_4/66_1','Compare Cimabue and Grünewald side by side →'):''}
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
    if(page==='course'&&!l)main.querySelector('.courseIntro')?.insertAdjacentHTML('beforebegin','<details class="courseBox"><summary>How do I check my work?</summary><p>Use the examples and marking guides to review your own answers. Private submission is available only to the course owner.</p></details>')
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
        const target=[...main.querySelectorAll('a')].find(a=>a.hash===state.target&&!a.closest('details:not([open])')&&a.getClientRects().length)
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
  function guides(){
    const entries=Object.entries(articles)
    const themes=[...new Set(entries.map(([,a])=>a.theme))].sort()
    const cards=entries.map(([id,article])=>
      `<a class="guideCard" data-theme="${article.theme}" href="#guide/${id}">${img(article.pictures[0][0],'')}<div><h2>${article.name}</h2>
        <p>${article.teaser||article.intro}</p></div></a>`
    ).join('')
    main.innerHTML=`<section class="reading guideMenu">
      <h1>Picture guides</h1>
      <p>Each guide explores one question on a single page. Allow about five minutes.</p>
      <label class="discoverFilter">Browse by theme
        <select id="guideTheme"><option value="">All ${entries.length} guides</option>
          ${themes.map(t=>`<option>${t}</option>`).join('')}
        </select>
      </label>
      ${cards}
      <details class="quiz"><summary>Try the artist quiz</summary><h2>Who made this?</h2><div id="quiz"></div></details></section>`
    const filter=$('#guideTheme')
    function refresh(){
      for(const card of main.querySelectorAll('.guideCard'))card.hidden=!!filter.value&&card.dataset.theme!==filter.value
      history.replaceState({...history.state,guideTheme:filter.value},'')
    }
    filter.value=history.state?.guideTheme||''
    filter.onchange=refresh
    refresh()
    quiz()
  }
  return {articles,setupMenu,begin,after,catalogue,suggest,guide,guides}
})()
