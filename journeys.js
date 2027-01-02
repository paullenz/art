// Keep the list behind a visit, including its expanded results and filters.
// History entries own their snapshots. Explicit links to an index use its latest view.
const Journeys=(()=>{
  const views=new Map(),orders=new Map()
  const listing=h=>/^#(gallery|artists|search|ideas|timeline|compare|discover|study|trails|collection|connections|updates|wander(?:\/\d+)?)$/.test(h)
  let current,observer,frame,restore,lastWalkTime
  const hash=()=>location.hash||'#home'
  const patch=state=>history.replaceState({...history.state,...state},'')
  function snapshot(){
    if(!current||current!==hash())return
    const s={y:scrollY,opened:[...main.querySelectorAll('details')].map(d=>d.open)}
    const order=main.querySelector('[aria-label="Gallery order"]')
    if(order){orders.set(route,order.value);s.order=order.value}
    if($('#subjectMatches'))s.indexView={page:route,query,category,region,filters:$('.filters').open,open:$('.directory').open,y:s.y}
    if(listing(current)){
      for(const k of ['guideTheme','discoveryTheme','comparisons','timelineFilter','fullTimeline','browse','searchLimits','trailFilter','discoveryStart']){
        if(history.state?.[k]!=null)s[k]=history.state[k]
      }
      views.set(current,s)
    }
    patch({visit:s})
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]')
    if(a&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.shiftKey&&!e.button)snapshot()

  },true)
  document.addEventListener('change',e=>{
    if(e.target.matches('[aria-label="Gallery order"]'))orders.set(route,e.target.value)
  })
  let timer
  function remember(){
    clearTimeout(timer)
    const here=current
    timer=setTimeout(()=>{if(here===current)snapshot()},300)
  }
  addEventListener('scroll',remember,{passive:true})
  document.addEventListener('input',remember)
  document.addEventListener('change',remember)
  addEventListener('pagehide',snapshot)
  addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey)snapshot()})
  function begin(){
    clearTimeout(timer)
    observer?.disconnect()
    cancelAnimationFrame(frame)
    if(location.hash==='#wander'&&lastWalkTime)history.replaceState(history.state,'','#wander/'+lastWalkTime)
    const time=location.hash.split('/')[1]
    if(location.hash.startsWith('#wander/')&&Object.hasOwn(Explore.walks,time))lastWalkTime=time
    current=hash()
    restore=history.state?.visit||views.get(current)
    if(restore&&listing(current)){
      const {opened,y,...state}=restore
      patch(state)
    }
  }
  function position(page){
    const order=main.querySelector('[aria-label="Gallery order"]')
    if(order&&(restore?.order||orders.has(page))){order.value=restore?.order||orders.get(page);sortGallery(page,order.value)}
    current=hash()
    const saved=restore
    if(!saved)return
    const url=current
    function apply(){
      if(hash()!==url)return
      main.querySelectorAll('details').forEach((d,i)=>{
        if(saved.opened[i]!=null)d.open=saved.opened[i]
      })
      frame=requestAnimationFrame(()=>{
        if(hash()===url)window.scrollTo({top:saved.y,behavior:'instant'})
      })
    }
    apply()
    if(typeof essays!=='undefined'&&essays[page]&&!$('.reading .passage')){
      observer=new MutationObserver(()=>{
        if($('.reading .passage')){observer.disconnect();apply()}
      })
      observer.observe(main,{subtree:true,childList:true})
    }
  }

  const key='looking.routes.v1'
  let state={}
  function load(){
    try{
      const data=JSON.parse(localStorage.getItem(key))
      state=data&&typeof data==='object'&&!Array.isArray(data)?data:{}
    }catch{}
  }
  load()
  addEventListener('storage',e=>{if(e.key===key||e.key===null)load()})
  const write=()=>{try{localStorage.setItem(key,JSON.stringify(state))}catch{ReadingRoom.unavailable()}}
  function catalog(){
    if(routes)return routes
    routes=new Map()
    for(const t of VisualTrails.trails)routes.set('trails/'+t.slug,{name:t.title,id:t.pictures[0][0],length:4,t})
    for(const [time,rows] of Object.entries(Explore.walks))rows.forEach(([name,id,...stops],n)=>
      routes.set('wander/'+time+'/'+n,{time,n,name,id,length:stops.length,stops}))
    return routes
  }
  let routes
  const info=k=>state[k]||{}
  function update(k,changes){
    state[k]={...info(k),...changes}
    write()
  }
  function progress(k,i,done=false){
    if(!catalog().has(k)||!Number.isInteger(i)||i<0||i>=catalog().get(k).length)return
    const prior=info(k)
    const viewed=Array.isArray(prior.visited)?prior.visited:[]
    // Reopening a pair via “Revisit” does not undo a completed trail.
    update(k,{step:i,done:done||!!prior.done,at:Date.now(),visited:[...new Set([...viewed,i])]})
  }
  function saveButton(k){
    const saved=!!info(k).saved
    return `<button data-keep="${k}" aria-pressed="${saved}">${saved?'♥ Saved':'♡ Save '+(k.startsWith('trails/')?'trail':'walk')}</button>`
  }
  function resume(k,label){
    const item=catalog().get(k),i=info(k).step||0
    if(!item||i>=item.length)return ''
    return item.t?`<a href="#${k}/${i+1}">${label}</a>`:Explore.trailLink(item.time,item.n,i,label)
  }
  function status(k){
    const item=catalog().get(k),s=info(k)
    return s.done?'Finished':s.at?(item.t?'Pair ':'Stop ')+(s.step+1)+' of '+item.length:''
  }
  function recent(prefix='',all=false){
    const keys=[...catalog().keys()].filter(k=>k.startsWith(prefix)&&info(k).at&&!info(k).done).sort((a,b)=>info(b).at-info(a).at)
    if(!keys.length)return ''
    return '<div class="jrResume">'+keys.slice(0,all?keys.length:1).map(k=>resume(k,`<strong>Continue ${catalog().get(k).t?'trail':'walk'}</strong> ${catalog().get(k).name} · ${status(k)} →`)).join('')+'</div>'
  }
  function collection(){
    const keys=[...catalog().keys()].filter(k=>info(k).saved)
    const group=keys.length?'<h2>Saved walks and trails</h2><div class="roomCards">'+keys.map(k=>{
      const a=catalog().get(k),url=a.t?k+'/'+(info(k).done?'end':(info(k).step||0)+1):k
      return `<article><a href="#${url}" class="roomCard">${img(a.id,'')}<div><small>${a.t?'Visual trail':a.time+' min walk'} · ${status(k)}</small><h3>${a.name} →</h3></div></a>${saveButton(k)}</article>`
    }).join('')+'</div>':''
    const active=recent('',true)
    return group+(active?'<details class="jrList"><summary>Unfinished walks and trails</summary>'+active+'</details>':'')
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-keep]')
    if(!b)return
    const k=b.dataset.keep
    if(!catalog().has(k))return
    update(k,{saved:!info(k).saved})
    document.querySelectorAll('[data-keep]').forEach(node=>{
      if(node.dataset.keep!==k)return
      if(node.closest('.savedRoom')&&!info(k).saved){
        const grid=node.closest('.roomCards')
        node.closest('article').remove()
        if(!grid.children.length){grid.previousElementSibling.remove();grid.remove()}
      }else{
        node.textContent=info(k).saved?'♥ Saved':'♡ Save '+(k.startsWith('trails/')?'trail':'walk')
        node.setAttribute('aria-pressed',String(!!info(k).saved))
      }
    })
  })
  function stop(path){
    const [p,id,other]=path.split('/')
    if(p==='compare')return [id,(pairReadings[id+'/'+other]||pairReadings[other+'/'+id])?.[0]||W[id].title+' and '+W[other].title,'Compare']
    if(p==='guide'){const g=ReaderNav.articles[id];return [g.pictures[0][0],g.name,'Picture guide']}
    if(p==='discover')return [id,Discover.items.find(row=>row[0]===id)?.[1]||W[id].title,'Look closely']
    const o=entry(p)
    return [o.im||p,o.title,o.keys?'Artist essay':'Picture']
  }
  const reflections={
  "2": [
    "The cards behind the boy’s back change our position at the table. We know more than the person who stands to lose his money.",
    "Even in a crowd of heads and weapons, that great patch of yellow gives us a way straight back to the kiss.",
    "The tree divides work from rest. The sleeper’s legs reach well across the boundary.",
    "How much space is there between the fly and the sitter? The distance seems to grow as soon as you notice the ledge.",
    "The better you know this tree, the worse a hiding place it makes.",
    "Follow the thread down past the egg in your imagination. Where would the line meet the figures below?",
    "An imaginary place becomes surprisingly convincing once you know where to bring a boat ashore.",
    "The furniture tells us this is a study. The sleeping animals tell us how quiet it is.",
    "Consider how little room a visitor needs when a ray of light can serve as a road.",
    "The folds look wonderfully complicated. The pins bring us back to the ordinary business of getting dressed.",
    "I’m still not sure Isaiah’s listening.",
    "Trace the outline in the air. Where do the two cups meet?",
    "Somebody had to fetch the water. Have we seen enough to say who?",
    "Allow the horse another step. How much room will the rider have left to turn?",
    "Once you’ve found the extra head, see which of the faces you recognise first from a distance.",
    "The big fish looks like the end of a long chain of meals. A moment later it’s on the menu itself.",
    "The converging edges give the street a depth the stage could never accommodate.",
    "Give the upper eyelid a shadow as deep as the one under the curl. What would it do to his expression?"
  ],
  "5": [
    "The two people in the mirror have arrived from much the same direction as we have. The room now extends behind our backs.",
    "Even with the face covered, the sleeve gives us a good idea of the space this sitter expects to occupy.",
    "Once Venus reaches the shore the wind will still be blowing. Which part of the picture would settle last?",
    "The flash lasts an instant. The figures by the water seem to have all the time in the world.",
    "The white ribs draw the eye up to the lantern. The ones on the far side we have to imagine.",
    "Step back from Jeremiah. What can you still make out around his eyes and mouth?",
    "Look for the person taking the greatest strain. The angle of a wrist can tell us as much as a grieving face.",
    "How much of the fight could you reconstruct if you could see David only from the waist up?",
    "The hands belong to someone who can make music. What tells us that the same person can paint?",
    "The flock has settled for the night. A little light picks out a single raised head.",
    "Picture the climb one step at a time. When would you get the best view of somebody following?",
    "A shield usually tells us who somebody is. A skull tells us something its owner shares with everyone else.",
    "I wonder how short the crossing would seem to one of those tiny figures in the boat.",
    "It’s the midwife who needs the baby’s help.",
    "The beam of the scales allows us to see a judgement in the making, even before we know the outcome.",
    "Take the creature apart in your mind. Which piece would look most familiar on its original owner?",
    "The water gives the eye somewhere to go beyond the edge of the terrace.",
    "A sleeping guard leaves us free to inspect the very place he’s supposed to be watching."
  ],
  "10": [
    "When the ice goes, quite a few people will have to take the long way round.",
    "The easiest face to remember may belong to somebody with a very small part in the story.",
    "That mouse has good reason to keep an eye on the cat’s paw.",
    "Imagine handing each likeness to another person. Which would they need to bring closest to their eyes?",
    "A few inches of table can decide whether Judas belongs to the company or has already left it.",
    "Compare the direction of each horse’s head with its rider’s hands. Where do the two seem most likely to disagree?",
    "The flowers have lasted for centuries. Which still gives the strongest impression of having just been picked?",
    "How close would you stand to someone if you had Gabriel’s news to break?",
    "A good place to live needs room for work and for people who have paused to watch it.",
    "The seats tell us how close we could come to Mary. Which would be easiest to approach on foot?",
    "The thought of a hand slipping can be enough to make you feel the weight.",
    "Each picture gives us a reason to doubt the surface in front of us. Which mark took you longest to account for?",
    "Try placing one more walker in the square. How tall would you make them to fit in with the others?",
    "The eye can finish a movement in a fraction of a second. The artist can keep us waiting there for years.",
    "What could you tell about Mary from her clothes if you’d never heard the story?",
    "Which small piece of everyday experience makes the most extraordinary event seem possible?",
    "Take away the little circles. Could you still give the A the same feet?",
    "Choose the pose that looks easiest and try it briefly. Which muscles did the picture allow you to forget?"
  ],
  "20": [
    "The mirror makes space for visitors. How much would we know about them from the behaviour of the people in front of us?",
    "Put the workers back into the winter landscape. Which tools would they have left behind?",
    "Cover the faces. What can you still tell from Wedigh’s hands or the sweep of Titian’s blue sleeve?",
    "Gold can be weighed. The difficulty comes in deciding what the objects around it are worth to their owners.",
    "When the artist is also the model, where does that leave us?",
    "What would convince you that a man was used to wearing such an expensive coat?",
    "The smallest patch of shelter can make the landscape around it seem enormous.",
    "Go back to Masaccio’s chapel. Decide where you’d stand to make the join between the painted room and the real wall disappear.",
    "A knight’s equipment is designed to keep danger at a distance. How close has Death managed to get?",
    "Imagine a visitor walking past the trees indoors. Which part of the landscape would seem to move with them?",
    "An idle tool can tell us what someone has just done or what they’ve decided to put off.",
    "Who can see the food but can’t quite reach it?",
    "Imagine him back in the procession. That turn of the head might just let us in.",
    "How much of George’s victory depends on what the horse is doing beneath him?",
    "Which outstretched hand waits longest for an answer?",
    "Where would you put a finger to turn the page without disturbing the insects?",
    "Somebody has to carry the child every mile of the way. Who gets a rest?",
    "How many clues to a queen’s identity would survive a change of dress?"
  ],
  "45": [
    "A track in the snow tells us where somebody has been. What would give them away under the tree in summer?",
    "Look for a patch of almost untouched paper. How much light has the printmaker made by leaving it alone?",
    "Leonardo lets an outline slip into shadow. How far can you follow it before you have to supply it yourself?",
    "Of all the gestures of grief, which could you recognise from the far end of a chapel?",
    "The air is invisible. Hair, sleeves and the edges of garments have to tell us which way it’s moving.",
    "A line of trees can offer a route into the woods or close it off. Where would you lose sight of the rider ahead?",
    "Suppose the Sibyl had to close her book. Where could she slip in a finger to keep her place?",
    "Look again at the figures left on the ground. Their lifted faces carry some of the movement upwards.",
    "Think back to the pleasures of the garden. Which familiar object has undergone the most alarming change of use?",
    "Only a sliver of water separates the fishermen from a very different life on shore.",
    "The small distance between the knife and Isaac is all the time the angel has left.",
    "In The Tribute Money, how far did your eyes have to travel to put Peter’s three appearances in order?",
    "With the soldiers already on the road, there’s a limit to how long the disciples can sleep.",
    "Which of the two Davids seems more conscious of being watched?",
    "How close could you get to the duke’s table before somebody asked what you were doing there?",
    "How many people would you have to squeeze past to reach the middle of the Portuguese crowd?",
    "What makes a banker and his family seem at home in a sacred scene?",
    "Joachim may well hear the baby before he sees her."
  ]
}
  function plan(k,finish=false){
    const a=catalog().get(k)
    if(!a?.stops)return false
    const {name,time,n,stops}=a
    if(finish)progress(k,stops.length-1,true)
    const s=info(k)
    const used=new Set()
    main.innerHTML=`<section class="wander jrPlan"><div class="vtTop"><a href="#wander/${time}">← All ${time} min walks</a>${saveButton(k)}</div>
      <small>${time} min · ${stops.length} ${stops.length===1?'stop':'stops'}</small><h1>${name}</h1>
      ${finish?`<p>${a.length===1?'One last look':s.visited.length===a.length?'You’ve visited every stop.':'You reached the last stop.'} · ${reflection(a)}</p>`:s.at&&!s.done?recentItem(k):'<p>You can come back to this overview at any time.</p>'}
      <div class="roomCards">${stops.map((p,i)=>{
        const passage=WalkSections.get(time,n,i,p)
        const [first,title,type]=passage
          ?[passage.image,passage.title,'Essay · '+entry(passage.page).title]
          :stop(p)
        const [kind,key]=p.split('/')
        const candidates=kind==='compare'?p.split('/').slice(1):kind==='guide'?ReaderNav.articles[key].pictures.map(pic=>pic[0]):entry(p)?.keys||[first]
        const reserved=new Set(stops.slice(i+1).flatMap(s=>s.startsWith('compare/')?s.split('/').slice(1):[]))
        const available=[first,...candidates].filter(x=>!used.has(x)&&W[x]&&!W[x].external)
        const id=passage?first:available.find(x=>!reserved.has(x))||available[0]||first
        used.add(id)
        return Explore.trailLink(time,n,i,`<div class="roomCard">${img(id,'')}<div><small>${i+1} · ${type}${s.visited?.includes(i)?' · Visited':''}</small><h3>${title} →</h3></div></div>`)
      }).join('')}</div>
      ${finish?recommendWalk(k):''}</section>`
    return true
  }
  function recentItem(k){return '<div class="jrResume">'+resume(k,'Continue · '+status(k)+' →')+'</div>'}
  function reflection(a){return reflections[a.time][a.n]}
  function recommendWalk(k){
    const a=catalog().get(k)
    const t=VisualTrails.forWork(a.id)
    if(t)return `<a class="vtMore" href="${t.href}">Follow ${W[a.id].title} on a visual trail · ${t.title} →</a>`
    const w=W[a.id],same=[...catalog()].find(([key,b])=>key!==k&&b.stops&&!info(key).at&&W[b.id].a===w.a&&b.id!==a.id)
    return same?`<a class="vtMore" href="#${same[0]}">More by ${artist(w).title} · ${same[1].name} →</a>`:`<a class="vtMore" href="#wander/${a.time}">Another ${a.time}-minute walk →</a>`
  }
  const tags={
    animals:'dogs pets lions donkey dragons animals',fish:'fishing boats whales fish sea water',
    monster:'dragons monsters hell eden',glass:'mirrors reflections books spectacles reading',
    fabric:'fashion clothing clothes veils hoods dresses',cloth:'clothing clothes fashion sleeves silk dress',
    red:'clothing clothes fabric drapery robes folds',trade:'work trades food shops harvest farming meat bread shoes',
    dinner:'food eating meals feasts cooking dinner bread',chess:'music musical instruments games playing cards cheating chess money',
    bed:'sleep bedroom beds birth death tombs',fruit:'food fruit flowers vegetables noses portraits',
    garden:'gardens plants flowers spring nature',hair:'hair hats headwear fashion portraits',
    portrait:'portraits faces eyes nose',kings:'children babies gifts christmas bath birth kings',
    frame:'books manuscripts carving borders',mark:'writing printing books signatures printers letters',
    landscape:'landscapes trees rivers distance perspective',floor:'cities streets dancing architecture perspective',
    doors:'rooms interiors doors children family',crowd:'crowds kings queens power',balance:'prayer portraits hands',
    arms:'hands arms sculpture animals',air:'flight birds angels wind',battle:'war battles weapons horses',
    support:'sculpture death bodies',ladder:'windows churches stained glass',vault:'buildings churches domes architecture',
    hands:'pointing hands gestures',distance:'architecture perspective buildings',painters:'artists studios painting tools',
    margins:'insects books manuscripts writing',feet:'walking shoes feet',peril:'violence fighting weapons',
    throne:'children babies madonna mary furniture'
  }
  const singular=w=>({children:'child',babies:'baby',women:'woman',men:'man',fishes:'fish',clothes:'clothing',wolves:'wolf'}[w]||w.replace(/s$/,''))
  const tokens=s=>cleanTitle(s).split(' ').map(singular)
  let index
  function search(phrase){
    if(!phrase||category!=='Everything'||region!=='All regions')return []
    if(!index){
      index=[]
      function add(url,title,type,id,words=''){
        index.push({row:[url,title,type,id],title:cleanTitle(title),tags:new Set(tokens(title+' '+words))})
      }
      for(const [k,a] of catalog()){
        if(a.t)add(k+'/1',a.name,'Visual trail',a.id,(tags[a.t.slug]||'')+' '+a.t.teaser+' '+a.t.pictures.map(p=>p[2]).join(' '))
        else add(k,a.name,a.time+' min walk',a.id,[W[a.id].title,artist(W[a.id]).title,...a.stops.map(p=>stop(p)[1]),...a.stops.map(p=>({snow:'winter snow ice skating',harvest:'summer autumn winter farming food',dress:'fashion clothing clothes',food:'dinner eating meals feast food',animals:'animals pets',glass:'mirrors reflections',birth:'babies children family',books:'reading books',sleep:'sleep night'})[p.split('/')[1]]||'')].join(' '))
      }
      for(const [id,,q,answer] of DetailRoom.details)add('details/'+id,q,'Guess the detail',id,answer+' '+W[id].title+' '+(id==='12_1'?'dogs mirrors':''))
      for(const [url,name,id,words] of [
        ['trails','Visual trails','280_2','visual trail'],['wander','Take a wander','42_25','walk walks walking routes'],
        ['details','Guess the detail','35_2','details quiz games game'],['collection','Your collection','17_12','saved favourites favorites'],
        ['weekly','Weekly exploration','42_23','weekly'],['timeline','Timeline','17_13','timeline dates'],
        ['compare','Compare pictures','12_1','comparisons compare'],['discover','Discover a picture','43_1','discoveries'],
        ['course','Take the course','17_5','lessons course'],['visits','Visit a gallery','44_4','museums visits']
      ])add(url,name,'Explore',id,words)
    }
    if(/^(walks?|visual trails?|trails?|details?|quiz)$/.test(phrase)){
      const id=/walk/.test(phrase)?'wander':/trail/.test(phrase)?'trails':'details'
      return index.filter(x=>x.row[0]===id).map(x=>x.row)
    }
    const words=tokens(phrase).filter(w=>!['the','a','and','of','in','an','to','with','how','what','at'].includes(w))
    if(!words.length)return []
    return index.filter(x=>x.title===phrase||words.every(w=>x.tags.has(w))).sort((a,b)=>score(b)-score(a)).map(x=>x.row)
    function score(x){return x.title===phrase?100:x.row[2]==='Visual trail'?35:x.row[2]==='Explore'?25:words.every(w=>tokens(x.title).includes(w))?20:0}
  }
  // Move the actual links so focus follows their visible order after rotation.
  const smallScreen=matchMedia('(max-width:800px)')
  function arrangeHome(){
    const intro=main.querySelector('.welcome'),browse=main.querySelector('.browseWays')
    if(!intro||!browse)return
    const resume=main.querySelector('.resumeReading'),walk=main.querySelector('.jrResume')
    const active=[resume,walk].filter(Boolean)
    if(smallScreen.matches)intro.querySelector('.hero').after(browse,...active)
    else{
      intro.after(...active)
      main.querySelector('.jrFeatures').after(browse)
    }
  }
  smallScreen.addEventListener('change',arrangeHome)
  function home(){
    const hero=$('.welcome .hero'),browse=$('.browseWays'),editions=$('.editions')
    const day=Math.floor(ReadingRoom.today()/86400000)
    const heroes=['17_12','42_1','17_13','42_25','35_2','4_10']
    const daily=ReadingRoom.daily()[0]
    const slot=Math.floor(day/7)%heroes.length
    const id=heroes[slot]===daily?heroes[(slot+1)%heroes.length]:heroes[slot],w=W[id]
    hero.style.backgroundImage='linear-gradient(90deg,#11110ef0,#16140e9e 55%,#11110e40),url("'+(w.path||id+'.webp')+'")'
    const caption=hero.querySelector('.caption')
    caption.href='#'+id
    caption.textContent=label(w)+', '+w.title+' · '+(objectFiles[id]?.[0]||'c. '+w.year)+' →'

    const [k,box,q]=DetailRoom.details.find(row=>row[0]===DetailRoom.daily())
    const list=VisualTrails.trails
    const options=list.slice(day%list.length).concat(list.slice(0,day%list.length)).filter(t=>t.pictures.slice(0,2).every(([v])=>![id,daily,k].includes(v)))
    const t=options.find(t=>!info('trails/'+t.slug).at)||options.find(t=>info('trails/'+t.slug).done)||options[0]
    const html=`<section class="jrFeatures">
      <article><a href="#details/${k}"><small>Detail of the day</small><div class="jrCrop">${Explore.crop(k,box,'A detail to identify').replace('style="','style="--ratio:'+((W[k].size||artworkSize[k])[0]*box[2]/((W[k].size||artworkSize[k])[1]*box[3]))+';')}</div><h2>${q} →</h2></a>
      <a href="#details">Guess the detail · A set of five →</a></article>
      <article><a href="#trails/${t.slug}/1"><small>Featured visual trail</small><div class="jrDuo">${t.pictures.slice(0,2).map(p=>Explore.crop(...p)).join('')}</div><h2>${t.title} →</h2><p>${t.teaser}</p></a>
      <a href="#trails">All visual trails →</a></article></section>`
    const active=recent()
    editions.before(browse)
    browse.insertAdjacentHTML('beforebegin',active+html)
    arrangeHome()
    editions.classList.add('jrWeekly')
    if($('.newWork'))$('.newWork').after($('.ownShelf'))
    // Reserve every featured image and route before selecting fresh cards.
    ReadingRoom.suggestHome([id,daily,k,...t.pictures.slice(0,2).map(p=>p[0])])
  }
  function shelves(){
    $('.savedRoom').insertAdjacentHTML('beforeend',collection()+PictureViewer.savedNotes())
  }
  function after(page,l){
    if(page==='home')home()
    if(W[page]&&$('.also')){
      const heading=[...main.querySelectorAll('.detailPage>h2')].find(h=>h.textContent==='Subjects and artists from this period')
      const grid=heading?.nextElementSibling
      if(grid?.matches('.grid')){
        for(const a of grid.querySelectorAll('a.tile'))if(ReadingRoom.visited(a.hash))a.remove()
        heading.remove()
        if(grid.childElementCount){
          const group=document.createElement('details')
          group.className='jrList'
          group.innerHTML='<summary>Subjects and artists from this period</summary>'
          group.append(grid)
          $('.also').append(group)
        }else grid.remove()
      }
    }
    if(page==='collection')shelves()
    if(page==='trails'&&!l||page==='wander'&&!main.querySelector('.jrPlan')){
      main.querySelector('h1')?.insertAdjacentHTML('afterend',recent(page+'/'))
    }
    const origin=history.state?.origin
    for(const back of main.querySelectorAll('.walkBar a,.pairBack a,.fieldBack a')){
      if(back.hash!==origin?.hash||back.onclick)continue
      back.onclick=e=>{
        if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.button)return
        e.preventDefault()
        history.back()
      }
    }
    if(origin&&!history.state?.trail&&!main.querySelector('.wayBack,.walkBar,.courseReturn,.fieldBack')&&
      (/^#(search|gallery|artists|ideas|collection|study|timeline|discover|compare)$/.test(origin.hash)||/^#(trails|wander)\//.test(origin.hash)&&!['trails','wander'].includes(page))){
      const back=document.createElement('a')
      back.className='jrBack'
      back.href=origin.hash
      back.textContent='← '+origin.name
      back.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();history.back()}}
      main.prepend(back)
    }
    position(page)
  }
  return {begin,after,shelves,update,saveButton,progress,info,status,plan,stop,search,catalog}
})()
