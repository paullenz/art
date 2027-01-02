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
  const walkIntroductions={
  "20": [
    "There are visitors in the Arnolfini room who are easy to miss. By the time we reach the card table we’ll have to account for our own place in the room.",
    "How far is it to the bottom of a hill? Bruegel gives us a year’s worth of answers from people carrying hay, driving cattle and coming home from a hunt.",
    "A merchant has left us three words to decipher. Another sitter can make quite an impression with an elbow. See how much each man chooses to give away.",
    "Take a place at the counter. We’ll watch a weighing twice, first with an eye on the money and then with an eye on the customer.",
    "To paint the hand holding her brush, an artist has to move it. From a half-finished face on an easel to a sliver of gold, what gives a self-portrait away?",
    "Andrea Odoni has a houseful of sculpture to show us. A portrait painter can make just as much of a few folds in a coat.",
    "A patch of blue gives away a family sheltering among the trees. Further along, a saint has picked what looks like a particularly precarious place to read.",
    "There’s a spot in front of Masaccio’s fresco where the church wall seems to open up. Follow the lines underfoot from that chapel to a wedding in an Italian square.",
    "Holbein gives a knight an opponent who knows how to get through armour. Follow Death from a single combat into the path of a whole crowd.",
    "Start with a stag above a fireplace. Step outside for a view of Hardwick Hall, then look up at the band of plaster just below the ceiling in the High Great Chamber.",
    "A draughtsman has a device to keep his eye in exactly the right place. What can the best equipment in the world do for an artist who can’t get started?",
    "Follow a dish towards a crowded table, then watch the door. A kitchen can be full of food and still have no room for one more guest.",
    "A hand presses against a chest. A sleeve rises to an eye. Among the stone mourners a very small movement can be enough to interrupt a procession.",
    "A dragon under the horse’s feet, a cloak to cut in two. These riders have some delicate work to do from the saddle.",
    "An angel interrupts three readers. A mother reaches towards her son. In a crowded street it takes a moment to work out whose hand has reached a blind man’s eye.",
    "An apothecary’s book lies open at a picture of a plant. By the end of the walk we’ll be looking for signs of life on the page itself.",
    "Duccio fits a whole night into one hillside. Once the family sets out, a few stones under a donkey’s feet can slow the journey to a walk.",
    "Start with a queen small enough to hold in your hand. Then meet an eighteen-year-old whose name has eluded generations of people looking for royalty."
  ],
  "45": [
    "The same winter that opens a shortcut for a skater makes hard going for a hunter. See how Bruegel’s seasons might have looked together in a single room.",
    "How much ink does it take to suggest the hide of a rhinoceros? In a scholar’s study Dürer saves some of his finest effects for the places he leaves bare.",
    "Light can give a figure a crisp edge or let it fade into the distance. In two versions of the same grotto, look for a gesture that disappears altogether.",
    "Start with an angel in flight and end with a mourner close enough to touch Christ’s body. Where does Giotto leave room for us?",
    "A gust carries Venus towards the shore. Follow the air through Botticelli’s garden and on to a shell held dangerously close to a sleeping ear.",
    "Uccello has a reputation for making everything fall neatly into place. Try keeping track of a single hound once the hunt enters the wood.",
    "How much effort goes into reading a book? Michelangelo gives a woman on a chapel ceiling a lap, a knee and a remarkably awkward page to turn.",
    "There’s a limit to how much of Mary’s ascent an apostle can see from below. Follow the movement from his outstretched arms to a god leaping from a chariot.",
    "A harp would hardly look out of place in heaven. What on earth is it doing in hell? Follow the change of scene from the Last Judgement to Bosch’s garden.",
    "A fisherman has a net full of fish. Mary has a book open in front of her. Duccio catches both just as someone arrives to change their plans.",
    "Two sculptors had the same awkward frame to fill and the same child to save. Watch how late each lets the angel intervene.",
    "Peter turns up three times on a single wall. Follow him through the business of paying a tax, then see how much of a story Masaccio can put into a single footstep.",
    "The disciples are asleep. We can see what’s coming. Follow the soldiers from a bend in Mantegna’s road to the moment of the kiss in Giotto.",
    "Donatello’s first David was meant to be seen high on a cathedral. Look for the parts of the victory that would have been visible from the street.",
    "Watch the traffic at the kitchen door, then take a place at the duke’s feast. For the man at the head of the table, a dinner party could be a private pleasure.",
    "A pair of curtains, a heavy chain, a few words in gold. What does a painter need to make one man unmistakable in a room full of important people?",
    "Get to know a Florentine banker in Bruges. When he takes his family to kneel beside a newborn child, the hardest part of finding him may be his size.",
    "A boy takes news of a birth into the next room. Follow him through a house where the frame of an altarpiece seems to stand in for a wall."
  ]
}
  const reflections={
  "2": [
    "The cards behind the boy’s back change our position at the table. We know more than the person who stands to lose his money.",
    "Even in a crowd of heads and weapons, that great patch of yellow gives us a way straight back to the kiss.",
    "The tree divides work from rest. The sleeper’s legs reach well across the boundary.",
    "The ledge seems to separate us from the sitter. The fly has managed to get on to our side of it.",
    "The better you know this tree, the worse a hiding place it makes.",
    "The egg hangs just clear of the sunlit marble. It’s the dark patch behind it that makes it shine.",
    "An imaginary place becomes surprisingly convincing once you know where to bring a boat ashore.",
    "The furniture tells us this is a study. The sleeping animals tell us how quiet it is.",
    "The couple have got as far as the door. The tiny child carrying a cross has already come through the glass. Mary still has her eyes on the book.",
    "The folds look wonderfully complicated. The pins bring us back to the ordinary business of getting dressed.",
    "Daniel’s finger is ready to take us through the text. Those two enormous opening letters look almost like an attempt to get a word in before Isaiah starts.",
    "That plain band round the middle looked like a pause in the decoration. Pull the goblet apart and it becomes the two rims that will touch somebody’s lips.",
    "Draw the curtains and the women helping with the bath would disappear. We’d still be here. The painter has given us a surprisingly intimate place in this crowded room.",
    "The underside of the ledge tells us how high above us Hawkwood rides. Yet we see horse and rider in profile. Uccello lets us look up at a monument and across at the man it honours.",
    "The lamb has slipped into the group at just the right height to pass for a fourth visitor. Its chin rests almost as comfortably on a shepherd’s head as on a cushion.",
    "The big fish looks like the end of a long chain of meals. A moment later it’s on the menu itself.",
    "The converging edges give the street a depth the stage could never accommodate.",
    "Light can move across the face in the course of a day. By cutting deep under the curl and barely grazing the stone at the eyelid, the carver has given some shadows a much longer life than others."
  ],
  "5": [
    "The two people in the mirror have arrived from much the same direction as we have. The room now extends behind our backs.",
    "Even with the face covered, the sleeve gives us a good idea of the space this sitter expects to occupy.",
    "The wind has already carried Venus’s hair towards the shore. The cloak is billowing out to meet her. Only the little strip of water in front of the shell tells us she has yet to arrive.",
    "The flash lasts an instant. The figures by the water seem to have all the time in the world.",
    "Even where the red tiles are hard to distinguish among the roofs of Florence, the white ribs draw together high above them. They make the outline of the dome legible across a whole city.",
    "Jeremiah has kept his book and lost his metal spectacles. We can still recognise a reader from a distance. Up close, the face we see is missing part of the sculptor’s work.",
    "Look for the person taking the greatest strain. The angle of a wrist can tell us as much as a grieving face.",
    "How much of the fight could you reconstruct if you could see David only from the waist up?",
    "The easel is easy to miss. Fontana has put the evidence of both her accomplishments in plain sight, in the fingers she painted resting on the keys.",
    "The shepherd has put up a hand to shield his eyes. Even with the angel outside this detail, we can tell where to look for the source of the light.",
    "The brightest light on the staircase hides almost everything beyond it. The thin gleam on each handrail gives us a much better guide to the climb.",
    "A shield usually tells us who somebody is. A skull tells us something its owner shares with everyone else.",
    "From the castle to the bridge there’s plenty to tell us how high the hill rises. The tiny figures in the boat give us a measure of the width of the river.",
    "It’s the midwife who needs the baby’s help.",
    "The beam of the scales allows us to see a judgement in the making, even before we know the outcome.",
    "A fish scale is quite ordinary at the fish market. On a creature attacking Saint Anthony it gives us the unnerving sense that we know exactly what its skin would feel like.",
    "We can follow a traveller down the steps on the far shore. The water that made the view seem so inviting now leaves us wondering how anyone out there could join the company on the terrace.",
    "A sleeping guard leaves us free to inspect the very place he’s supposed to be watching."
  ],
  "10": [
    "When the ice goes, quite a few people will have to take the long way round.",
    "The easiest face to remember may belong to somebody with a very small part in the story.",
    "That mouse has good reason to keep an eye on the cat’s paw.",
    "At arm’s length the red flower picks out the queen. Bring her closer and a few specks of light on the sleeve turn into a second garden, small enough to keep to yourself.",
    "A few inches of table can decide whether Judas belongs to the company or has already left it.",
    "Compare the direction of each horse’s head with its rider’s hands. Where do the two seem most likely to disagree?",
    "In a vase, around a mirror, at the foot of a distant view. The same few inches of flowers can help us judge the size of something we could hold or the distance to a town.",
    "First we could read Gabriel’s words in the gold. By the time we reach Botticelli, it’s Mary’s hand we’re watching. Has she begun to reach out or to draw back?",
    "The dance takes up space that a trader might like to use. Siena’s governors had to find a place in the same street for people making a living and people enjoying one.",
    "The seats tell us how close we could come to Mary. Which would be easiest to approach on foot?",
    "The thought of a hand slipping can be enough to make you feel the weight.",
    "We can see two doorways side by side, but Masaccio painted only one. Even a photograph meant to explain a painting can give us something to see that was never on the wall.",
    "The paving takes us straight to the temple door. A single bent stick can detain us in the foreground. Knowing where all the lines meet is only half the business of predicting where we’ll look.",
    "The eye can finish a movement in a fraction of a second. The artist can keep us waiting there for years.",
    "The egg is much easier to spot than Mary’s fingers at the opening of her dress. It’s the smaller detail that helps us put the three scenes in order.",
    "A flight of steps gives us a way into Utopia. A shadow gives a winged woman a foothold on a ball. We’re busy working out how to get there or stand there before we think to object.",
    "Even the blank patch in the middle of a capital A needs planning. Set the crossbar too high and a little extra ink could close it up altogether.",
    "Moses has drawn a foot back under his seat. One good push would get him up. Under the gallery, the women have been shifting their weight for centuries without getting a step further."
  ],
  "20": [
    "The mirror in the Arnolfini room gives away two visitors. At the card table the painter lets us in on a secret. We can see the hand behind the young man’s back as clearly as his accomplice can.",
    "The summer workers have shade to sit in. The hunters are still trudging downhill. It’s the people out on the ice who have found a way to make winter travel look effortless.",
    "Wedigh lets us read his age but makes us work for the words on his slip of paper. Titian’s sitter gets his introduction in first. That blue sleeve is across the ledge almost before we’ve met his eye.",
    "The moneylender’s wife has looked up from her book to watch the scales. The goldsmith’s customer has a much poorer view. It’s easier to trust a weighing when you can check it for yourself.",
    "Van Hemessen can show us her hand at work. In Fouquet’s little disc there’s barely room for his name beside his face. Look how much he does with a gleam of gold, from the loop of a letter to the rim of an eyelid.",
    "Odoni puts a small treasure into the space between us. Titian’s sitter fills it with a sleeve. He’s wearing the thing he wants us to admire.",
    "The smallest patch of shelter can make the landscape around it seem enormous.",
    "In Masaccio’s chapel the lines draw us towards the cross. In Raphael’s square they lead straight to the temple door. Yet a young man bending a stick over his knee can keep us waiting outside.",
    "Holbein brings Death close enough for a knight to fight him. In Dürer’s woodcut Death has a horse of his own. Now it’s the people on the ground who have nowhere to go.",
    "At Hardwick the windows do more than give the guests a view of the park. Inside, the daylight catches on the plaster branches. Even the forest running round the top of the room has real shadows.",
    "Dürer’s drawing apparatus can settle exactly where a line should go. The figure in Melencolia has compasses in hand and a harder question to settle. Where to begin?",
    "The kitchen with food to spare turns a hungry man away. The one with a single dish tries to pull a well-fed man in. In both prints the sharpest comment on the meal comes at the door.",
    "The angel needs a whole sleeve to carry our eye to a tear. The mourner’s hands stay clasped. The fold of stone pressing up under his chin tells us how abruptly he’s turned.",
    "Martin needs his horse to stand still while he divides a cloak. George’s horse gives us a clue to the stage of the story. Is the rider still fighting the dragon or already showing off his victory?",
    "Mary reaches towards a son who keeps his arms firmly folded. In El Greco’s crowd several hands seem to offer help. Only one fingertip actually touches the blind man’s eye.",
    "An apothecary could consult a painted plant to recognise the real thing. Hoefnagel’s insect gives us the opposite difficulty. For a moment we might take it for a visitor to the page.",
    "In Duccio we can see the newborn child twice in one glance. On the road with the donkey we’re down among the stones underfoot. Suddenly we have some idea how long a mile might take.",
    "A collar can frame a queen’s face almost as neatly as a crown. The unknown young woman gives us a useful warning about trusting appearances. We know exactly how old she was and still can’t be sure of her name."
  ],
  "45": [
    "The skaters have made a playground of the ice. The hunters still have to get down that hill. Back under the summer tree, a man has found a way to give his legs the afternoon off.",
    "Look for a patch of almost untouched paper. How much light has the printmaker made by leaving it alone?",
    "The angel’s pointing finger in Paris stands out against a patch of shadow. In London we have to follow a glance instead. Losing one clear outline gives us a choice about which child to look at first.",
    "Of all the gestures of grief, which could you recognise from the far end of a chapel?",
    "A breath turns Chloris into Flora. A blast from a shell can’t even wake Mars. Botticelli gives the gentler puff of air by far the greater power.",
    "The straight lance makes the outcome of George’s hunt look certain. The riders in the wood have plenty of lines to follow, yet we can’t even be sure they’ll catch sight of their quarry.",
    "The Sibyl has brought a heavy book almost to her nose. Adam has only to raise a finger. Michelangelo makes the effort of reading look immense beside the effort of coming to life.",
    "Look again at the figures left on the ground. Their lifted faces carry some of the movement upwards.",
    "Think back to the pleasures of the garden. Which familiar object has undergone the most alarming change of use?",
    "Only a sliver of water separates the fishermen from a very different life on shore.",
    "The small distance between the knife and Isaac is all the time the angel has left.",
    "Peter appears three times and we have to double back across the wall to follow him. Adam takes a single step out of Eden. There’s no going back for him.",
    "In Mantegna we can measure the time left to Christ in bends of a road. By the time we reach Giotto, all that remains of the journey is the space between two faces.",
    "The marble David had to declare his victory to people far below. A gap under his elbow could do that at a distance. Come close to the bronze and even the way a shoulder drops tells us how heavy the giant’s sword is.",
    "Around the Annunciation, a reader’s eye can wander off among the leaves in the margin. At the duke’s dinner the guests have taken over almost every inch of the page. Imagine being able to leaf through a book and find yourself at the head of that table.",
    "We can pick Charles VII out before we read his name. In the Portuguese crowd even the title leaves us trying to identify a prince. A little empty space around a head can do a surprising amount of the work of a crown.",
    "We learnt to pick Tommaso Portinari out by his face. In the Nativity the people who command attention have hardly brought a thing. The shepherds have come close enough to look the baby in the face.",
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
      ${finish?`<p>${a.length===1?'One last look':s.visited.length===a.length?'You’ve visited every stop.':'You reached the last stop.'} · ${reflection(a)}</p>`:s.at&&!s.done?recentItem(k):walkIntroductions[time]?`<p>${walkIntroductions[time][n]}</p>`:'<p>You can come back to this overview at any time.</p>'}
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
    return same?`<a class="vtMore" href="#${same[0]}">More on ${artist(w).title} · ${same[1].name} →</a>`:`<a class="vtMore" href="#wander/${a.time}">Another ${a.time}-minute walk →</a>`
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
