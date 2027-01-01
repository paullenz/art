// Reader-facing routes and presentation. All illustration references use the existing catalogue.
const Explore=(()=>{
  function results(hits,extras,ranks,title){
    const primary=hits.filter(o=>ranks.get(o)<3||!ranks.has(o))
    const people=items=>'<div class="artistMatches">'+items.map(a=>`<a class="tile" href="#${a.id}"><span>${a.title} →</span><small>${[a.life,a.city,a.keys.length+' '+(a.keys.length===1?'work':'works')].filter(Boolean).join(' · ')}</small></a>`).join('')+'</div>'
    const groups=[
      ['Artists',primary.filter(o=>o.keys)],
      ['Artworks',primary.filter(o=>!o.kind)],
      ['Essays and subjects',primary.filter(o=>o.kind&&!o.keys)],
      ['Comparisons and short readings',extras,true],
      ['Mentioned in the text',hits.filter(o=>ranks.get(o)===3)]
    ].filter(([,items])=>items.length)
    if(extras.some(([key,name])=>cleanTitle(name)===title||cleanTitle(previousTitles[key.slice(9)]||'')===title)){
      const i=groups.findIndex(g=>g[2])
      if(i>0)groups.unshift(...groups.splice(i,1))
    }
    return (groups.length>1?'<div class="resultJumps">'+groups.map(([name,items],i)=>`<button onclick="document.getElementById('match-${i}').focus();document.getElementById('match-${i}').scrollIntoView()">${name} · ${items.length}</button>`).join('')+'</div>':'')+
      groups.map(([name,items,short],i)=>`<h2 class="topicHeading" tabindex="-1" id="match-${i}">${name} · ${items.length}</h2>${short?resultCards(items):name==='Artists'?people(items):grid(items)}`).join('')
  }
  function compare(){
    const pair=$('.comparePage .pair')
    if(!pair)return
    const tools=document.createElement('details')
    tools.className='pictureTools'
    tools.innerHTML='<summary>Comparison tools</summary>'
    const toggle=$('.layoutToggle')
    if(window.matchMedia('(max-width:600px)').matches)toggle.click()
    for(const cls of ['pairActions','workPicker','sharedZoom','compareTools']){
      const node=main.querySelector('.'+cls)
      if(node)tools.append(node)
    }
    const first=$('.pairReading p')
    if(first){
      first.className='openingObservation'
      $('.pairQuestion').after(first)
    }
    const mirror=$('.comparePage>.mirrorPath')
    if(mirror)pair.after(mirror)
    pair.before(tools)
    $('.enlargeHint')?.remove()
    pair.querySelectorAll('.savePicture').forEach((button,i)=>{
      const name=pair.querySelectorAll('figcaption')[i]?.textContent
      button.title='Favourite · '+name
      button.setAttribute('aria-label',button.title)
    })
  }
  function home(){
    const welcome=$('.welcome'),editions=$('.editions')
    if(!welcome||!editions)return
    const ways=$('.ways')
    const browse=document.createElement('section')
    browse.className='browseWays'
    browse.innerHTML='<h2>Explore the collection</h2>'
    ways.insertAdjacentHTML('beforeend','<a href="#timeline"><span>Timeline</span><small>Explore art from 1250 to 1600</small></a>')
    browse.append(ways)
    editions.after(browse)
    welcome.append(editions.firstElementChild)
    editions.insertAdjacentHTML('beforeend',`<article class="quickStart"><h2>Follow your curiosity</h2>
    <a href="#wander">Take a wander <span>Choose a visit from 2 to 45 minutes →</span></a>
    <a href="#details">Guess the detail <span>Start with a small piece of a picture →</span></a>
    <a href="#discover">Discover a picture <span>Browse 200 short readings or surprise yourself →</span></a></article>`)
    const resume=$('.resumeReading')
    if(resume)welcome.after(resume)
  }
  // Each selection is a sequence of normal site links. Carry the walk only on explicit steps.
  const walks={
    2:[['A telltale hand','35_2','discover/35_2'],['A yellow cloak','2_6','discover/2_6'],['Under the pear tree','42_1','discover/42_1'],
      ["A fly on the frame", "48_2", "discover/48_2"],
      ["The owl in the bark", "21_1", "discover/21_1"],
      ["An egg on a thread", "14_4", "discover/14_4"],
      ["A harbour for Utopia", "141_4", "discover/141_4"],
      ["The sleeping lion", "43_13", "discover/43_13"],
      ["A visitor on a sunbeam", "47_2", "discover/47_2"]],
    5:[['Visitors in the mirror','12_1','12_1'],['A blue sleeve','30_4','30_4'],['A goddess comes ashore','17_13','17_13'],
      ["A storm across the river", "29_3", "29_3"],
      ["A dome for Florence", "7_1", "7_1"],
      ["Jeremiah up close", "6_16", "6_16"],
      ["The weight of a body", "13_1", "13_1"],
      ["David after the fight", "9_1", "9_1"],
      ["A painter at the spinet", "73_1", "73_1"]],
    10:[['A village on ice','42_25','guide/snow'],['The face in the crowd','17_5','guide/crowds'],['An uneasy truce','43_1','guide/animals'],
      ["A portrait in your pocket", "146_1", "guide/miniatures"],
      ["Where to seat Judas", "5_2", "guide/supper"],
      ["Who’s steering the horse?", "23_4", "guide/horses"],
      ["How to keep a flower", "20_5", "guide/flowers"],
      ["Three ways for an angel to arrive", "3_1", "guide/angels"],
      ["A city worth living in", "4_10", "guide/city"]],
    20:[['Who else is in the room?','12_1','discover/12_1','guide/glass','compare/12_1/48_1'],['The working year','42_23','guide/harvest','42_25','compare/42_1/42_25'],['Reading a portrait','44_4','discover/44_4','guide/faces','30_4'],
      ["The price of gold", "50_2", "discover/50_2", "guide/money", "compare/12_1/48_1"],
      ["Painting yourself at work", "68_1", "discover/68_1", "guide/self", "155_2"],
      ["How to look prosperous", "32_7", "discover/32_7", "guide/dress", "compare/30_4/32_7"],
      ["Finding shelter", "49_1", "discover/49_1", "guide/earth", "compare/18_11/18_2"],
      ["A room inside a wall", "10_7", "discover/10_7", "guide/columns", "28_2"],
      ["Death calls on a knight", "44_7", "discover/44_7", "guide/death", "43_6"]],
    45:[['A season with Bruegel','42_25','guide/snow','a42','compare/42_1/42_25'],['The printmaker’s eye','43_1','guide/animals','a43','compare/43_11/43_13'],['Looking with Leonardo','22_100','guide/light','a22','compare/22_10/22_102'],
      ["Giotto and the gestures of grief", "2_7", "guide/grief", "a2", "compare/16_8/2_7"],
      ["Botticelli’s restless air", "17_12", "guide/wind", "a17", "compare/17_12/17_14"],
      ["Into the woods with Uccello", "15_7", "guide/woods", "a15", "compare/15_2/15_7"],
      ["Michelangelo’s readers and their hands", "27_5", "guide/books", "a27", "compare/27_4/27_5"],
      ["Titian takes flight", "30_7", "guide/flight", "a30", "compare/30_7/30_9"],
      ["The far side of Bosch’s garden", "21_3", "guide/heaven", "a21", "compare/21_3/21_5"]]
  }
  function trailLink(time,n,step,text){
    const route=walks[time][n][step+2]
    return `<a data-journey="${time}/${n}/${step}" href="#${route}">${text}</a>`
  }
  function wander(t){
    const time=Object.hasOwn(walks,t)?t:'10'
    main.innerHTML=`<section class="wander"><small>Time to look</small><h1>Take a wander</h1><p>Choose one of 45 walks through the collection. The times are approximate. Linger as long as you like.</p>
      <div class="times">${Object.keys(walks).map(k=>`<a href="#wander/${k}" ${time===k?'aria-current="page"':''}>${k} min</a>`).join('')}</div>
      <h2>${({2:'One detail to notice',5:'Spend time with a work',10:'Three pictures, one idea',20:'Three short stops',45:'A guide, an essay and a comparison'})[time]}</h2>
      <div class="roomCards">${walks[time].map(([name,id,...steps],n)=>trailLink(time,n,0,`<div class="roomCard">${img(id,'')}<small>${artist(W[id]).title}</small><h3>${name} →</h3></div>`)).join('')}</div></section>`
  }
  let journey
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-journey]')
    journey=a&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&!e.button?{hash:a.hash,key:a.dataset.journey}:null
  },true)
  function begin(){
    if(journey?.hash===location.hash)history.replaceState({...history.state,trail:journey.key},'')
    journey=null
  }
  function trail(){
    if(!history.state?.trail)return
    const [t,n,s]=history.state.trail.split('/'),walk=walks[t]?.[n]
    if(!walk||location.hash!=='#'+walk[+s+2])return
    main.querySelectorAll(':scope > .walkBar,.pairBack,.pictureLesson>.guideLinks:first-child,.singleLook>.walkActions').forEach(node=>node.remove())
    const next=+s+1
    const onwards=walk[next+2]?trailLink(t,n,next,'Next · '+(entry(walk[next+2])?.title||ReaderNav.articles[walk[next+2].split('/')[1]]?.name||pairReadings[walk[next+2].slice(8)]?.[0]||'Continue')+' →'):link('wander/'+t,'Choose another walk →')
    const previous=+s>0?trailLink(t,n,+s-1,'← Previous stop'):link('wander/'+t,'← '+walk[0])
    const bar=`<div class="walkProgress">${previous}<span>${next} of ${walk.length-2}</span>${onwards}</div>`
    main.insertAdjacentHTML('afterbegin',bar)
    const end=main.querySelector('.pairReading,.guideConclusion,.discoveryText,.detailPage>.split')
    if(end&&!$('.detailPage .essayActions'))end.insertAdjacentHTML('afterend',bar)
    else main.insertAdjacentHTML('beforeend',bar)
  }
  // Coordinates are percentages of the uncropped reproduction [left, top, width, height].
  const details=[
    ['35_2',[69,67,31,33],'Why keep a hand behind your back?','The spare cards','The boy in stripes keeps his extra cards behind his waist. We can see them because we have a seat at the side of the table. Try taking the seat opposite him.'],
    ['12_1',[32,78,32,22],'Who has the best view of the visitors?','A dog between two people','The dog looks straight out of the picture. Higher up, the little convex mirror shows figures in the doorway where we seem to be standing.'],
    ['42_25',[0,29,29,45],'Who has stayed behind?','Fire outside the inn','A small group gathers round a fire. The hunters walk on past. The patch of orange is easy to lose among those dark tree trunks.'],
    ['17_13',[0,0,43,54],'Which way is the air moving?','Breath and roses','Follow the flowers from the mouths of the flying couple towards Venus. Her hair and the folds of the waiting cloak give the wind a second and a third direction.'],
    ['44_1',[18,76,62,24],'What is lying across the floor?','A skull seen from the side','The long streak resolves into a skull from an oblique angle. Holbein asks us to move away from the very position that gives us such a good view of the men.'],
    ['2_6',[12,0,67,37],'How many people do you need to paint a crowd?','Torches and weapons','Look at the number of poles rising above the heads. We fill in the bodies of the people holding them, even where Giotto has left very little room.'],
    ['44_4',[0,78,42,22],'What is sticking out of the book?','A message on the table','The narrow white slip breaks the outline of the closed book. Look how near Holbein has brought it to our edge of the table.'],
    ['42_1',[40,68,30,32],'Who has the most room to stretch?','A rest in the shade','One man has room to spread out under the tree. Compare the amount of space his legs occupy with the little patches of ground visible between the reapers.'],
    ['42_2',[22,78,36,22],'What has somebody left at our feet?','A hat on the ground','There is just enough unoccupied floor to imagine stepping into the gathering. The hat makes us think about where to put a foot.'],
    ['30_4',[18,44,69,56],'What comes closest to you?','A quilted sleeve','The elbow projects across the stone ledge. Trace the seams back towards the shoulder and see how far behind the sleeve the sitter’s face appears.'],
    ['42_3',[36,66,37,27],'Are they pointing at the same thing?','Two hands in the boat','The man points up towards the enormous fish. The child’s arm runs almost along the boat, where another encounter with a fish is taking place.'],
    ['22_100',[34,15,32,46],'Where do the edges of the room lead?','An opening in the back wall','Follow the lines of the ceiling towards the light. The head of Christ sits just where the architecture directs our attention.']
  ]
  function crop(id,box,label){
    const [x,y,w,h]=box,[width,height]=W[id].size||artworkSize[id]
    return `<span class="fragment" style="aspect-ratio:${width*w}/${height*h}"><img alt="${htmlText(label)}" loading="lazy" src="${W[id].path||id+'.webp'}" style="width:${10000/w}%;left:-${100*x/w}%;top:-${100*y/h}%"></span>`
  }
  function detailGame(key){
    const n=Math.max(0,details.findIndex(d=>d[0]===key))
    const [id,box,question,label,why]=details[n]
    const next=(n+1)%details.length
    const go=link('details/'+details[next][0],'Another detail →')
    main.innerHTML=`<section class="detailGame"><small>Guess the detail · ${n+1} of ${details.length}</small>
      <h1>${question}</h1><div class="mystery">${crop(id,box,'A detail from a work in the collection')}</div>
      <div class="row"><button class="solid">Reveal the picture</button>${go}</div></section>`
    $('.detailGame button').onclick=()=>{
      ReadingRoom.seen(id)
      $('.detailGame .row').remove()
      $('.mystery').outerHTML=`<div class="answer"><div>${figure(id,true)}</div><article><h2 tabindex="-1">${label}</h2><p>${why}</p>${crop(id,box,label)}<div class="row">${link(id,'Explore the work →')} ${go}</div></article></div>`
      $('.answer h2').focus({preventScroll:true})
      $('.answer').scrollIntoView({block:'start'})
    }
  }
  // Revisit a detail when the complete composition has already been shown.
  function closeup(id,box,text){
    return `<figure class="closeStudy"><button class="cropButton" onclick="show('${id}')" aria-label="View all of ${htmlText(W[id].title)}">${crop(id,box,text)}</button>
      <figcaption>${text} · ${link(id,W[id].title)}<br>Detail · Select to see the full work</figcaption><aside class="credit">${reproductionCredit(id)}</aside></figure>`
  }
  function recall(id){
    return `<button class="recall" onclick="show('${id}')">View ${W[id].title} again</button>`
  }
  function illustrate(page,sections){
    const section=prefix=>sections.find(h=>h.textContent.startsWith(prefix))?.closest('.passage')
    function place(prefix,n,...plates){
      const block=section(prefix)
      const anchor=block?.firstElementChild.querySelectorAll(':scope > p')[n-1]
      if(!anchor)return
      const gallery=document.createElement('div')
      gallery.className='bruegelPlates'
      for(const item of plates){
        if(item instanceof Element)gallery.append(item)
        else gallery.insertAdjacentHTML('beforeend',item.startsWith('<')?item:figure(item,true).replace('loading="eager"','loading="lazy"'))
      }
      anchor.after(gallery)
      block.classList.add('illustrated')
    }
    function replace(prefix,key,html){
      const block=section(prefix)
      const src=W[key]?.path||(W[key]?key+'.webp':'plates/bruegel/'+key+'-sm.webp')
      const plate=block?.querySelector('img[src="'+src+'"]')?.closest('figure')
      if(!plate)return
      const group=plate.parentElement
      plate.outerHTML=html
      if(group.matches('.bruegelPlates')&&!group.children.length)group.remove()
    }
    if(page==='a42'){
      replace('Italy and the mountains','42_1','')
      replace('A patron, seasonal','42_1',recall('42_1'))
      replace('Who is entitled','42_1',closeup('42_1',[10,55,62,45],'Reapers and a man at rest'))
      replace('Religious pictures','42_2',recall('42_2'))
      replace('Looking in London','42_2',closeup('42_2',[66,7,34,27],'The spectator in spectacles'))
      replace('Three people looking','42_2',closeup('42_2',[30,10,46,42],'The soldier and the whispered conversation'))
      replace('A place left','42_2',closeup('42_2',[13,69,56,31],'The abandoned hat'))
      replace('A place left','42_1',closeup('42_1',[39,72,30,28],'The sleeper’s legs'))
      replace('The boy points','42_3',closeup('42_3',[34,65,40,30],'The two pointing hands'))
      replace('The boy points','42_4',closeup('42_4',[11,69,49,27],'The word ECCE between the figures'))
      replace('Marriage, Brussels','calvary','')
      replace('Six paintings','42_22','')
      replace('A house already','42_23',closeup('42_23',[17,57,41,34],'Figures in the hayfield'))
      replace('The season we have lost','42_25',recall('42_25'))
      replace('The food that had','42_23',closeup('42_23',[2,47,45,30],'The laden wagon'))
      replace('The food that had','42_1',recall('42_1'))
      replace('How a governor','games','<button class="recall" onclick="BruegelPlates.enlarge(\'games\')">View Children’s Games again</button>')
      return
    }
    // Build only the details for the essay being read.
    switch(page){
      case 'a5':
        replace('The father in the','5_9',closeup('5_9',[0,39,33,57],'Joachim waits in the adjoining room'))
        replace('An altar for an','5_8',closeup('5_8',[15,30,69,62],'The openings in the gilded frame'))
        replace('Night work in Assis','5_2',closeup('5_2',[0,43,27,55],'The kitchen beside the table'))
        break
      case 'a7':
        place('Who was the client',2,closeup('7_4',[10,48,39,43],'The servant bending over his foot'))
        replace('A hole held up','7_1',closeup('7_1',[39,0,26,46],'The white lantern above the dome'))
        break
      case 'a8':
        place('How to win a compet',2,'8_8','7_4')
        replace('The education of a','8_7',recall('8_7'))
        replace('What Vittorio did','8_4',closeup('8_4',[44,32,29,47],'The figures at the gate of Eden'))
        break
      case 'a9':
        replace('The distance betwee','9_8',closeup('9_8',[26,0,53,36],'David’s face and the fall of his cloak'))
        break
      case 'a13':
        replace('A son in the shop','13_1',closeup('13_1',[1,31,40,54],'The mourners gathered around Mary'))
        replace('The man who had to','13_1',closeup('13_1',[61,29,24,29],'The man looking over a shoulder'))
        break
      case 'a24':
        replace('A very long way','24_1',closeup('24_1',[35,51,26,39],'The keys against the pavement'))
        place('What Raphael took',1,closeup('24_2',[3,0,94,54],'Perugino’s temple'),closeup('28_2',[5,0,90,54],'Raphael’s temple'))
        break
      case 'a25':
        replace('A lesson with a','25_1',closeup('25_1',[59,49,37,50],'Water for the bath'))
        place('Feeding two dining',2,closeup('25_3',[33,42,36,57],'Judas on the near side of the table'))
        replace('How far does a','25_2',closeup('25_2',[20,24,56,44],'The line from chin to collar'))
        break
      case 'a45':
        place('Teaching a contour',1,closeup('45_1',[19,13,40,32],'Mary in profile'),closeup('17_13',[46,6,17,24],'The turn of Venus’s head'))
        break
      case 'a48':
        place('A fly and a frame',1,closeup('48_2',[21,77,58,13],'The fly on the painted ledge'),closeup('48_1',[62,62,37,32],'The mirror on the counter'))
        break
      case 'a49':
        place('How to remove a',1,closeup('49_1',[62,25,30,29],'A distant glimpse of the travelling family'))
        replace('A border in Cambrid','49_2',closeup('49_2',[76,28,24,26],'The landscape beside the house'))
        break
      case 'a50':
        replace('Who is being invite','50_1',closeup('50_1',[9,9,79,52],'The headdress and the turn of the jaw'))
        place('Reading and reckoni',1,closeup('50_2',[23,37,55,42],'The balance and the open book'),closeup('48_1',[31,55,45,29],'The goldsmith’s hands'))
        replace('A portrait on top','50_1',recall('50_1'))
        break
      case 'a53':
        replace('A shadow has a dire','53_1',closeup('53_1',[5,61,89,39],'The feet and the lines in the paving'))
        break
      case 'a55':
        replace('Who keeps the palac','55_1',closeup('55_1',[0,0,37,46],'The distant landscape through the arcade'))
        break
      case 'a61':
        place('Which Este is kneel',1,closeup('61_1',[11,37,55,51],'The kneeling donor and the child'))
        break
      case 'a62':
        replace('An audience at a di','62_1',closeup('62_1',[12,5,76,52],'The turban beneath the arch'))
        replace('The corporate portr','62_2',closeup('62_2',[31,46,46,37],'The procession across the square'))
        break
      case 'a63':
        replace('A material history','63_2',closeup('63_2',[26,22,49,27],'The bridge of the nose'))
        replace('Building an encount','63_1',closeup('63_1',[14,23,60,44],'The unequal widths of the cheeks'))
        break
      case 'a64':
        place('A hand that can no',1,closeup('64_2',[39,58,40,37],'The second study of the foot and spur'))
        place('Two hunts in one la',1,closeup('64_1',[54,35,30,28],'The chase beyond Christ’s hand'))
        break
      case 'a66':
        replace('Closed: the body','66_5',closeup('66_5',[25,15,46,57],'The crossbeam and the outstretched hands'))
        replace('How much weight can','66_1',closeup('66_1',[4,40,91,55],'Three passages of white'))
        break
      case 'a81':
        replace('An argument measure','81_1',closeup('81_1',[13,27,69,51],'The folds across Anna’s lap'))
        place('The space of an exc',1,closeup('81_2',[3,2,94,53],'The converging rooflines'))
        replace('The journey of a li','81_1',closeup('81_1',[10,84,85,14],'The lettering beneath the bed'))
        break
      case 'a82':
        place('Two ways of shieldi',1,closeup('82_1',[16,4,77,54],'A raised hand and a hidden face'))
        replace('A meal with a diagr','82_2',closeup('82_2',[22,10,56,86],'The tree and the long table'))
        break
      case 'a144':
        replace('An abbot takes off','144_1',closeup('144_1',[0,37,51,63],'The abbot’s staff and his hat'))
        place('A road that comes t',1,closeup('144_1',[1,0,54,47],'The road from the town'))
        break
      case 'a145':
        replace('The closest survivi','145_1',closeup('145_1',[1,1,38,72],'The maiden at the broad end of the standard'))
        break
      case 'a147':
        place('How to arrive in ti',1,closeup('147_1',[12,30,73,48],'The meeting of the sleeves'))
        replace('Looking down on the','147_2',closeup('147_2',[7,43,86,54],'Red figures at three distances'))
        break
      case 'a149':
        place('A chain that goes',1,closeup('149_1',[19,42,62,38],'The two necklaces'))
        place('The white of an eye',2,closeup('149_1',[30,19,33,24],'The eyes in visible light'),closeup('149_3',[30,19,33,24],'The same passage in infrared, distinct from the X-ray image discussed below'))
        break
      case 'a151':
        replace('The air in the room','151_2',closeup('151_2',[29,57,42,32],'The pendant at the foot of the mount'))
        place('Three experiments w',1,closeup('151_3',[31,26,38,41],'Curls against the blue'),closeup('151_1',[21,21,55,55],'Lace against the blue'))
        break
      case 'a152':
        replace('A second supply of','152_1',closeup('152_1',[21,39,58,43],'The unfinished collar beneath the beard'))
        break
      case 'a156':
        replace('An education in two','156_1',closeup('156_1',[25,63,46,33],'The feet at the edge of the block'))
        place('A sacrifice seen fr',1,closeup('156_2',[12,16,76,58],'The bands of gold and Isaac’s back'))
        break
    }
    const details={
      a1:[['An education across','1_6',[0,15,46,67],'The angels beside the throne']],
      a10:[['An education among','10_7',[0,0,100,44],'The receding compartments of the vault']],
      a11:[['Who came along','11_1',[16,27,73,58],'Mary and Gabriel beneath the arcade']],
      a14:[['How he taught','14_7']],
      a15:[['The battle after','15_4',[0,56,60,44],'A fallen soldier among the lances']],
      a20:[['Two scales','20_4',[26,34,46,53],'The shepherds and the child']],
      a21:[['The outside','21_3',[0,10,76,50],'The horizon across the panels']],
      a28:[['What was the School','28_1',[64,49,24,32],'A lesson in geometry']],
      a30:[['A duke waiting','30_9',[0,0,39,69],'Ariadne, the departing ship and the stars']],
      a32:[['The collector receives','32_7',[15,31,60,47],'The objects in Odoni’s hands']],
      a34:[['The kitchen at Cana','34_7',[24,26,54,34],'At work above the banquet']],
      a68:[['What can an inscription','68_1']],
      a72:[['The work of two hands','72_1',[0,62,86,38],'The king’s hands']],
      a73:[['Music without','73_1',[53,51,47,36],'Hands at the keyboard']]
    }
    for(const [prefix,key,box,label] of details[page]||[])
      replace(prefix,key,box?closeup(key,box,label):recall(key))
    const additions={
      a0:[['What the workshop',1,'0_9']],
      a1:[['Taking the cathedral',2,'1_3','1_9']],
      a3:[['What Mary told',1,closeup('3_7',[13,15,72,39],'The canopy above the council')]],
      a4:[['Does a dancer',1,closeup('4_10',[20,53,48,37],'The dancers in the street')]],
      a6:[['The colour of an old',2,'6_16','6_13']],
      a10:[['On either side',1,closeup('10_5',[40,0,60,75],'Adam and Eve')]],
      a11:[['Who came along',2,'10_7']],
      a14:[['What a ruler',2,closeup('14_7',[22,16,64,45],'The dove above Christ'),closeup('14_4',[16,3,72,58],'The egg above Mary')]],
      a15:[['The anecdote',1,closeup('15_2',[0,45,61,49],'The cord between the princess and the dragon')]],
      a16:[['A description short',1,'13_1',closeup('16_8',[12,53,77,47],'The feet and the edge of the slab')]],
      a18:[['How much light',1,closeup('18_8',[0,10,48,53],'The donkey and the distant town')]],
      a29:[['The man at the left',2,closeup('29_3',[0,38,44,61],'The man on the bank')]],
      a65:[['The writing below',1,closeup('65_1',[0,0,100,71],'Luther as a monk'),closeup('65_8',[0,0,100,71],'Luther wearing a cap')]],
      a68:[['Two young women',2,closeup('68_1',[0,25,52,58],'The painter’s hand at the easel')]],
      a73:[['A tiny easel',1,closeup('68_1',[0,25,52,58],'The brush against the canvas'),closeup('73_1',[50,0,49,43],'The easel in the background')]],
      a2:[['What holds a crowd',1,closeup('2_6',[5,9,90,52],'The heads beneath the torches')]],
      a12:[['The people who paid',1,closeup('12_2',[20,6,60,46],'The central figures with the wings open')]],
      a17:[['Buying a place',1,closeup('17_5',[12,25,72,61],'The kings and their company')],['The view above',1,closeup('17_12',[5,61,90,37],'The painted garden above the furniture')]],
      a19:[['What has gone missing',1,closeup('19_7',[30,43,70,55],'Tommaso’s hands'),closeup('19_8',[0,44,70,56],'Maria’s hands')]],
      a22:[['When is a commission',1,closeup('22_10',[32,38,64,43],'Paris · the pointing hand'),'22_102'],['An abandoned commission',1,closeup('22_4',[23,25,57,58],'The gathering around the child')],['The things he took',2,'22_101']],
      a27:[['A job for a model',3,closeup('27_5',[7,12,86,64],'The Persian Sibyl’s sleeve')]],
      a35:[['The evidence under',2,closeup('35_2',[64,60,36,40],'The hand, belt and cards')],['A window with',1,closeup('35_4',[44,0,56,64],'Window and raised hand')]],
      a43:[['The Apocalypse,',1,'43_6'],['Melencolia,',1,'43_11'],['When a portrait travels',1,'43_30','43_21'],['The apple as',1,closeup('43_1',[23,12,56,51],'The reaching arm in the engraving'),'43_25']],
      a44:[['London’s Steelyard',2,'44_4','44_5'],['A dance whose',1,'44_6','44_7']]
    }
    if(page==='a1')replace('Taking the cathedral','1_9','')
    if(page==='a6')replace('The colour of an old','6_16','')
    if(page==='a16')replace('A description short','16_8','')
    if(!additions[page])return
    for(const args of additions[page])place(...args)
    if(page==='a43'){
      replace('Italy, a dialogue','43_1',recall('43_1'))
      replace('An artist who taught','43_1',recall('43_1'))
    }
  }
  // Pair a recognisable subject with a specific question. A title alone never supplies the answer.
  const themes=[
    [/self[- ]portrait/i,'270_1 43_22','Who is looking at whom? Compare the distance from the painter’s face to the nearest hand.'],
    [/portrait|duke of|duchess|earl of|emperor |princess |king henry|lady with|lady in|elizabeth i\b|man with a|man in a/i,'30_4 12_0 44_4','How close does the sitter let you come? Start with the things between you and the face.'],
    [/maestà|enthroned|coronation of the virgin/i,'0_1 2_10 4_4','Follow the edges of the throne. Where would you have to stand to see it from this angle?'],
    [/madonna|virgin (and|with) (the )?child|holy family/i,'45_1 4_2 55_1','Who supports the child’s weight? Follow the hands, then see whether the child seems ready to move.'],
    [/annunciation(?! to the shepherds)/i,'11_1 12_4 17_18','How much space is left between Gabriel and Mary? Look for the first thing that crosses it.'],
    [/adoration of the (kings|magi)|epiphany/i,'17_5 42_2 22_4','Find a face in the crowd that looks away from the child. Where does its gaze take you?'],
    [/nativity|adoration of the (child|shepherds)/i,'48_3 144_2 32_3','Who has the clearest view of the baby? Look at the gaps the artist leaves between the visitors.'],
    [/flight into egypt|journey|pilgrim|travell?er/i,'49_1 1_10 135_2','A journey can be painted as a pause. What tells you how far these travellers still have to go?'],
    [/lamentation|pietà|entombment|burial of christ|deposition|descent from the cross/i,'2_7 16_8 27_2','Compare the hands that carry the body with those that express grief. Can one gesture do both?'],
    [/crucifix|calvary|carrying the cross/i,'66_1 0_4 2_5','What carries the weight of the body? Trace the pull from the shoulders down through the torso.'],
    [/last supper|supper at emmaus|banquet|feast of|dinner|wedding at cana/i,'22_100 25_3 43_5','Which seat would give you the best view of the table? See how much the artist lets us see of the meal.'],
    [/saint jerome|st jerome|scholar|reading|study of a reader/i,'43_13 18_11 18_2','What sort of setting allows someone to concentrate? Look for a distraction at the edge of the scene.'],
    [/saint george|on horseback|horses?|battle of|cavalry|rider/i,'43_6 15_2 136_3','How do you make a horse move on a flat surface? Follow the gaps between the legs.'],
    [/baptism|baptist baptising/i,'14_7 23_1','Look at what happens where water meets skin. How can you tell which part of the body is wet?'],
    [/resurrection|risen christ/i,'14_1 146_2','Who has noticed that Christ is standing? Compare the movement of the bystanders with his stillness.'],
    [/judg[e]?ment|apocalypse|hell panel/i,'19_1 13_4 244_3','How quickly can you find a single face in a multitude? Compare the way the crowd is divided into groups.'],
    [/adam and eve|creation of|fall of man|garden of eden/i,'43_1 43_25','Look at the space between the two bodies. What role do the tree and its branches play in separating them?'],
    [/landscape|river|mountain|valley|village|bridge at|panorama|view of |haymaking|winter|harvest|snow/i,'42_25 42_1 22_6','Follow a route from the foreground into the distance. Where does the artist let the path disappear?'],
    [/saint sebastian|st sebastian/i,'16_1 301_1','Look at the angle of Sebastian’s body against the support. How far can he turn?'],
    [/tomb|mourner|funerary|effigy/i,'239_1 230_3 229_2','What makes someone look still in stone? Compare the movement in the folds of clothing.'],
    [/vault|ceiling|dome|cupola|great hall|chapel interior/i,'271_3 27_3 240_3','Imagine looking straight up. Which lines lead your eye back to the walls?'],
    [/window|tracery|stained glass/i,'189_2 189_1 266_2','Follow the pattern across a window. Where does the structure of the opening determine the shape of the image?'],
    [/flower|herb|botanical|plant|fruit|insect|pear\b/i,'20_5 198_1 199_1','How does the artist distinguish one leaf from the next? Look at the edge before you look at the colour.'],
    [/music|concert|lute|singer/i,'35_3 228_2','Can you tell if the music has begun? Look at the players’ fingers and mouths.'],
    [/mirror|reflection|arnolfini/i,'270_1 12_10','How much extra space can be squeezed into a curved reflection? Look for the most distorted edge.'],
    [/st luke|saint luke|painter at work|artist in/i,'272_2 282_2','Where is the artist looking? Trace the distance between the model and the hand making the picture.'],
    [/fish|draught of fishes|fishermen/i,'42_3 213_3 28_4','How much effort does it take to handle a catch? Look at the scale of the fish beside the hands.'],
    [/skull|dance of death|vanitas/i,'44_1 43_17','How long before you notice the skull? Look at what else competes for your attention.'],
    [/venus|diana|bacchus|nymph|mytholog/i,'17_13 30_9 17_14','What tells you that something extraordinary is happening? Follow the movement of hair and cloth.'],
    [/triptych|altarpiece|retable|polyptych|predella|painted wing/i,'12_2 19_1 10_1','What happens at the edge of a panel? Follow a line across the frame and see where it continues.']
  ]
  const further={
    "6_10":["6_16", "How much of Jeremiah’s expression is still legible when you step back far enough to see his neighbour?"],
    "6_12":["6_13", "Come round to Daniel’s side. From below, the brim of his hat almost draws a second eyebrow."],
    "6_15":["6_11", "Follow David down from the angels to the ground beneath his feet. How much room has the sculptor allowed him?"],
    "11_9":["139_3", "Fra Angelico gives Lawrence a crowd to attend to. How does he make himself known when he stands alone?"],
    "16_5":["271_5", "From one Gonzaga room to another, the horses have grown large enough to keep the visitors company."],
    "21_4":["277_4", "Two painters set out to distract Anthony. Which makes it harder for us to find the saint?"],
    "23_3":["314_2", "Thomas wants to touch the evidence. Francis has wounds of his own to show."],
    "24_3":["28_1", "How do you get a roomful of famous men to share a wall? Look for the figures who appear to be listening."],
    "26_2":["10_7", "Masaccio faced a related problem in Florence. How far can you make a wall appear to recede?"],
    "27_1":["23_2", "One David has yet to throw the stone. The other already has a head to stand over. What happens to the shoulders?"],
    "31_27":["28_3", "Two popes in red. How much of the office would you recognise if you covered each face?"],
    "33_5":["271_3", "Look up in Mantua. What keeps the people on a painted ceiling from falling into the room?"],
    "34_8":["34_7", "A different invitation to dinner. How far down the table do you have to look to find the people getting married?"],
    "34_2":["42_2", "Kneeling is easy enough. How do you make sure you have chosen the right person to kneel to?"],
    "29_12":["29_3", "Find the bank where the earlier figure sat. What does the standing man do to the balance of the two sides?"],
    "81_2":["81_1", "Compare the space allowed to a baby at home and at the Temple. Who is entitled to hold the child?"],
    "44_5":["44_4", "Two merchants, two arrangements of hands and paper. Which man seems more willing to let us read?"],
    "65_6":["301_1", "How much attention does an executioner need to pay to his victim? Follow the eyes as well as the weapons."],
    "66_2":["2_6", "The crowd closes in twice. Watch what happens to the small clearance around Christ’s face."],
    "137_3":["212_4", "Who would you put in charge of this kitchen? Compare the room given to the cook and the provisions."],
    "138_3":["204_3", "Imagine wrapping a flat pattern round a vessel. Where would you hide the join?"],
    "139_2":["139_1", "What happens to the folds of a bishop’s robes when he sits down?"],
    "139_3":["66_3", "From wood to a painted wing. Which object would identify Lawrence at the greatest distance?"],
    "139_4":["139_3", "Two deacons can dress very much alike. Look at what each carries."],
    "169_1":["169_2", "How does a long procession get across a sheet of paper? Look for the first break in the line."],
    "169_3":["43_38", "Serlio gives us the construction. Dürer lets us see the apparatus and the person trying to use it."],
    "27_7":["27_5", "Compare the twist of the model’s bare back with the elbow that pushes out of the Persian Sibyl’s sleeve."],
    "143_2":["143_1", "Two groups of three. What makes the women and the men look as though they belong to the same series?"],
    "145_2":["145_1", "A standard has spectators on both sides. Which parts of the design can survive a reversal?"],
    "21_6":["277_1", "Bosch gives his traveller a road. Patinir puts his passenger in a boat. How much choice does either have about the destination?"],
    "149_3":["149_1", "Return to the painted face. Which lines from the infrared image can you still see?"],
    "157_3":["157_1", "A gift of sight and a gift of cloth. Watch how El Greco brings the two people within reach of one another."],
    "158_4":["158_1", "Find the knights in the full assembly. Does their place in the group change your idea of their importance?"],
    "160_2":["160_1", "Follow the weight of the body from Joseph’s hands to the people helping him."],
    "165_3":["275_2", "Imagine trying to see a fountain from the opposite side of a busy square. What survives the distance?"],
    "167_3":["167_2", "Now face the wall squarely. How much depth has disappeared along with the oblique view?"],
    "168_3":["168_2", "Find the deer again in the forest. How far does the room seem to extend beyond its wall?"],
    "170_1":["212_1", "How far into the house must you look before you find the sacred story among the provisions?"],
    "170_2":["161_3", "Compare two Portuguese images of Peter. Which of the signs of office occupies the most space?"],
    "170_3":["161_3", "What can be left out of a full-length image of Peter before we lose the means to recognise him?"],
    "171_1":["11_1", "Leave the library for the painted architecture of the same convent. How does the light get between the columns?"],
    "171_2":["26_4", "A courtyard and a cloister. Count the intervals as the arcade turns the corner."],
    "172_2":["35_3", "What does a singer do in the breath before a note? Look at the mouths in Caravaggio’s group."],
    "172_3":["233_1", "When a door tells a story, how do we know which scene to read first?"],
    "173_3":["173_6", "Compare the shape of a wrapped child with a baby free to move in its mother’s arms."],
    "173_4":["15_2", "Michael and George both have an adversary underfoot. Which part of the creature would still be dangerous?"],
    "173_5":["173_1", "Two treatments of the same act of adoration. Measure the distance between the mother’s face and the child."],
    "8_10":["233_2", "Follow John’s story from his arrest to the burial. How much room does a bronze door allow the mourners?"],
    "174_2":["24_1", "Compare Pienza with Perugino’s painted square. Which building would you walk towards first?"],
    "176_1":["28_3", "A sculptor can let us walk round an elderly sitter. How does Raphael suggest the back of a head from a single position?"],
    "176_3":["141_1", "How young is the boy? Try judging from the shape of his cheeks before looking at his clothes."],
    "43_2":["43_1", "Two impressions from one plate. Compare the darkest patches between the trees before judging the difference in tone."],
    "43_12":["43_11", "Find the numbered square in both impressions. Which fine marks survive most clearly?"],
    "43_16":["212_1", "Follow the provisions to market. What happens to the people when the produce takes up almost the whole picture?"],
    "43_25":["43_1", "Compare the space occupied by a reaching arm on the painted panels and on one small engraved sheet."],
    "43_29":["43_28", "Turn the panel round. What changes when the family fleeing a burning city gives way to a mother and child?"],
    "43_30":["43_21", "Put the father beside his son. Which differences in dress would still be apparent if you covered both faces?"],
    "43_32":["43_34", "Follow the line as the viewpoint changes. At what point is it hardest to tell which part comes towards you?"],
    "43_33":["43_31", "Draw a letter at arm’s length, then imagine reading it high on a wall. Which stroke needs most help?"],
    "43_34":["43_32", "Now put the scaffolding back. Which part of the curve would you draw first?"],
    "43_35":["43_36", "Dürer moves from a flat construction to a shape you could fold. Which edges would meet?"],
    "43_36":["43_35", "Back on the flat page, how many of the construction lines would you keep in a finished design?"],
    "43_37":["43_38", "Replace the little spectator in the diagram with a working draughtsman. What must stay still?"],
    "43_41":["43_40", "Look for a measurement that can be carried from the front of the body to the back."],
    "43_42":["43_43", "Take the horizontal divisions away. Which landmarks on the body let you put them back?"],
    "43_43":["43_42", "Put the rules back across the figure. Which one would you use to locate the elbows?"],
    "43_44":["43_45", "Compare the outlines at the shoulders and hips. Where does a small change in measurement have the largest effect?"],
    "43_45":["43_43", "Which differences in proportion are easiest to judge without a scale?"],
    "43_46":["43_47", "Reunite the two pairs. Which of the four men has a clear view of what the others are reading?"],
    "43_47":["43_46", "Follow the line of the books across the two panels. Who has to look over a shoulder?"],
    "42_12":["187_3", "From a ship at anchor to a whole city on the water. How do the masts help us judge the size of a harbour?"],
    "42_13":["42_3", "Bruegel gives the magician and the great fish some unlikely company. Find a creature whose legs seem borrowed."],
    "42_14":["42_10", "How does a crowd advertise its own foolishness? Look for the figure most convinced of being sensible."],
    "42_15":["42_18", "Which of these virtues would be easier to recognise without the word underneath?"],
    "42_16":["259_5", "How much of the business of justice can a single sword convey?"],
    "42_17":["259_4", "What has keeping time to do with self-control? Look for the device that regulates movement."],
    "42_18":["42_17", "Two virtues preside over a great deal of activity. What business carries on behind them?"],
    "42_19":["285_1", "What does a mirror let the owner see, and what does it let us see instead?"],
    "177_2":["30_9", "A boy carried into the air and a god springing out of a chariot. What has happened to the weight of each body?"],
    "182_2":["18_3", "How does a figure addressing us directly establish the distance between his face and ours?"],
    "187_2":["6_14", "Compare two jobs for an angel. How far can the hands alone tell us what each one is doing?"],
    "203_3":["229_3", "From real silk to a curtain carved in stone. Find the point where the fabric is being pulled."],
    "204_1":["204_2", "Replace a coat of arms with a star. How does the pattern at the rim lead back to the centre?"],
    "208_5":["208_4", "A procession on one face of a medal and a single profile on the other. Which gives the stronger impression of power?"],
    "212_2":["212_1", "Try finding the notice again among the great slabs of meat. What is the most expensive thing for sale?"],
    "216_3":["216_2", "How much of the joke about money can you recover before reading a word?"],
    "218_2":["222_1", "Follow Joseph’s garment into another version of the story. At what point will the fabric come free?"],
    "218_3":["218_1", "Move from the printed life to the carving. What might somebody writing with a chisel in hand have noticed?"],
    "222_4":["256_1", "How do you follow one person through a scene of widespread violence? Start with a single outstretched arm."],
    "227_1":["227_2", "Come close enough to see how the rescue takes place. Whose hand has the better grip?"],
    "227_4":["227_3", "Find the kneeling figures again. How much of their rank survives the change in scale beside the Virgin?"],
    "229_3":["229_2", "Step back from the curtains. How much of the figure on the tomb has been revealed?"],
    "230_1":["229_4", "A shrine and a canopy both mark out a privileged space. From which sides can a visitor see in?"],
    "230_2":["229_1", "How much company does a ruler need? Compare the effect of a seated king on his own."],
    "230_4":["230_3", "Locate the sarcophagus in the monument. Which details would a visitor on the floor have been able to see?"],
    "232_1":["232_2", "Walk up to the first pier. How close must you get before the individual stories become legible?"],
    "233_4":["203_2", "Imagine making this interlace one thread at a time. Where does the pattern begin to repeat?"],
    "234_1":["234_2", "What size would the Madonna seem to someone standing inside the little church?"],
    "240_1":["240_2", "Follow a single support up to the point where it spreads into the roof."],
    "242_3":["2_6", "In Giotto’s crowd, which gesture first gives away the danger?"],
    "250_2":["250_1", "Follow the hands back to the whole figure. Does the direction of her gaze seem different from a distance?"],
    "251_2":["251_1", "How much of that tower does the kneeling figure appear to carry?"],
    "251_4":["251_5", "Find a single figure in the crowded relief. How far back could you stand and still pick them out?"],
    "254_3":["254_2", "Turn the panel round. Would you read the inscription differently after looking at the face?"],
    "256_2":["256_1", "Use the avenue to find your bearings. Where does the eye end up if it follows the road out of the crowd?"],
    "259_2":["259_3", "From the helmet to the dragon. How many of Fortitude’s attributes belong to a soldier?"],
    "259_3":["259_2", "Return to the face beneath the helmet. What expression would you have chosen for Fortitude?"],
    "259_5":["42_16", "Bruegel brings a crowd to the administration of justice. Who gets to carry a weapon?"],
    "261_4":["14_1", "Where does the labour of getting up show in a body that has conquered death?"],
    "262_3":["262_2", "How much space is given to the pedestal when a monument commemorates just the heart?"],
    "265_3":["233_2", "How do you tell the rest of John’s story after the execution? Look at the figures who take charge of the body."],
    "268_2":["282_3", "A single child and three royal siblings. Who looks most at ease in formal clothes?"],
    "273_3":["157_1", "Two travellers stop to help a stranger. How far must each one reach to make contact?"],
    "273_4":["34_7", "A crowded Temple and a wedding feast. How does each painter keep a long line of people from hiding the action?"],
    "275_2":["165_3", "A fountain has to work for people on the move. Which parts would you lose first as you walked round it?"],
    "275_3":["278_3", "A mountain becomes a body, a hillside becomes a place of work. Where does the landscape give the game away?"],
    "277_5":["277_1", "The little boat is easy to lose in the landscape. Which stretch of water would you steer for?"],
    "278_5":["278_2", "Follow David’s line of sight back across the whole scene. How much can he see from there?"],
    "279_4":["279_1", "What else about the sitter would you want to know before trying to identify him from the badge?"],
    "282_3":["268_2", "Compare the three children with Bia on her own. How much room does each child have to move?"],
    "285_4":["42_8", "A surgeon and an alchemist at work. Which tools would persuade you to trust the operator?"],
    "292_1":["43_8", "How do you describe an animal to someone who has never seen one? Look at the marks used for skin."],
    "306_1":["232_1", "Stand far enough back to see the whole entrance, then look for the smallest figure you can still distinguish."],
    "307_1":["307_2", "Follow one halberd from the iron plate to the printed sheet. Which way does it lean after printing?"],
    "307_3":["307_1", "How much more crowded does the group become when there are five men instead of three?"],
    "311_1":["311_2", "From the block cutter’s bench to the press. Which part of the job needs a second pair of hands?"],
    "314_3":["43_46", "Find John beside Peter. How much of his identity depends on the book?"],
    "315_2":["315_1", "Imagine looking up at both mosaics from the floor. Which colours would let you pick out a head?"],
    "318_2":["318_1", "Now put the living back into the encounter. Who is looking directly at the dead?"],
    "319_2":["6_13", "Daniel reappears in Dijon. How old does each sculptor think a prophet should look?"],
    "321_2":["251_1", "Two structures small enough to fit inside a church borrow the forms of much larger buildings. Where would you put a door?"],
    "326_2":["326_1", "How do you arrange a body across a circle? Follow the line from Christ’s shoulders to his feet."],
    "330_2":["330_1", "Open the diptych and look for the white hart again. Who wears it now?"],
    "336_2":["18_3", "Two images of Christ giving a blessing. Compare the distance between the raised hand and the face."],
    "340_2":["24_4", "Two stories for Isabella d’Este’s rooms. Which figures help you distinguish one side of the argument from the other?"]
  }
  function related(id,add){
    if(further[id]){
      const [target,why]=further[id]
      add(target,target,W[target].title,why,'Look closer')
    }
    const w=W[id]
    for(const [pattern,targets,why] of themes){
      if(!pattern.test(w.title))continue
      const target=targets.split(' ').find(i=>inPeriod(W[i])&&!W[i].external&&W[i].a!==w.a)
      if(target){add(target,target,W[target].title,why,'Look across the collection');break}
    }
    for(const t of library.ties){
      if(!t.pics?.includes(id)||t.pics.length!==2||w.external)continue
      const other=t.pics.find(i=>i!==id)
      if(!inPeriod(W[other])||W[other].external||!comparisonNote(id,other))continue
      add('compare/'+id+'/'+other,other,W[other].title,t.text,'Look together')
    }
  }

  function editorial(){
    main.innerHTML=`<section class="editorial">
      <small>Editorial method</small>
      <h1>How this site is made</h1>
      <p class="lead">The History of Looking is a free guide to Western European art from 1250 to 1600. Its starting point is a question you can often settle for yourself. What can you actually see in the picture?</p>
      <div class="split">
        ${figure('29_3',true)}
        <article>
          <h2>Who ordered the storm?</h2>
          <p>There’s a flash of lightning over the town in Giorgione’s <i>Tempest</i>. You can check that by enlarging the painting. To find out who paid for it, you’ll need more than a good view of the sky.</p>
          <p>In 1530 Marcantonio Michiel recorded the picture in Gabriele Vendramin’s study in Venice. That gives us an owner and a date. Did Vendramin commission it? He might have bought it from someone else, or received it as a gift.</p>
          <p>The Gallerie dell’Accademia favours a reading of the picture as a celebration of the Vendramin family. That interpretation depends on the idea that Vendramin commissioned it. The difference between those two claims is easy to lose in a short caption.</p>
          <p>${outside('https://www.gallerieaccademia.it/opera/la-tempesta/','Read the museum entry in Italian')}<br>${link('t26','Who paid for Venice’s pictures? →')}</p>
        </article>
      </div>
      <div class="methodText">
        <h2>Who writes the site?</h2>
        <p>Paul Lenz directs the project and sets its editorial priorities. OpenAI’s ChatGPT and Codex have done much of the research, drafting, editing and checking, as well as building the site. AI can misread a source, miss a detail in a picture or repeat a plausible mistake when asked to check its own work.</p>
        <p>The site has had no independent scholarly peer review. If you’re writing an essay, follow the references and cite the evidence you’ve read.</p>
        <h2>Where the evidence comes from</h2>
        <p>Museum catalogues and collection records are useful for dates, materials, dimensions and changes of attribution. Conservation reports can tell us what lies under the paint. A contract might say what a patron wanted. The finished work can show how far the artist departed from it.</p>
        <p>Look for <b>Sources</b> notes beside particular passages and <b>Sources &amp; further reading</b> in essays. Coverage varies. A general reading list gives you a way into a subject. It may leave an individual claim unaccounted for.</p>
        <p>Image credits refer to the reproduction. Select a detail to see the whole work where available. Two pictures shown side by side can be very different sizes in a gallery.</p>
        <h2>What gets checked?</h2>
        <p>Internal reviews compare selected statements with their sources. Does the record name the artist or the workshop? Does a payment date tell us when work began, or only when money changed hands? A dated check applies to the claims identified in that note. Many passages still await that scrutiny.</p>
        <p>Separate automated checks test things such as whether a comparison opens the intended pair of pictures. They can catch a broken link and still miss a mistaken attribution.</p>
        <h2>Spotted a mistake?</h2>
        <p>${outside('https://github.com/paullenz/art/issues','Report a correction on GitHub')}. Include the page address, the words or image in question and, if you have one, a source we can check. Reports are public.</p>
        <div class="row">${link('home','← Home')} ${link('wander','Take a wander →')}</div>
      </div>
    </section>`
  }
  function render(page,l){
    if(page==='details')detailGame(l)
    else if(page==='editorial')editorial()
    else wander(l)
  }
  function after(page,l){
    if(typeof MutationObserver==='undefined')return
    if(page==='home')home()
    if(page==='compare')compare()
    if(page==='collection'&&l==='recent')main.querySelectorAll('h2')[1]?.scrollIntoView()
    if(['wander','details','editorial'].includes(page))document.title=main.querySelector('h1').textContent+' · The History of Looking'
    trail()
  }
  return {render,after,begin,results,illustrate,related}
})()
