// Each question has a stable artwork key, a short reading and one further experiment.
const Discover=(()=>{
  const items=[
    ['35_2','What would give the cheat away?', 'Follow the striped player’s arms. Which hand would you watch if you were the boy opposite?',
     'The hand behind his back has the spare cards. But try getting up from that position. The other arm is taking his weight on the table. If the boy glances up, the cheat has a whole body to rearrange.',
     'compare/359_1/35_2','Compare him with a man interrupted at lunch'],
    ['83_2','Who gets to come in from the cold?', 'Start with the blue arch above the feast. Then find the fire, the table and the little dogs.',
     'The calendar gives January a whole sky. The people celebrating it have walls, rich cloth and a fire between them and the weather. Even the dogs get close to the food. Imagine illustrating exactly this month from outside the door.',
     '42_25','Step outside with Bruegel’s hunters'],
    ['43_8','Where does skin turn into armour?', 'Trace the line behind the front leg. Where would you put a hinge?',
     'One plate seems to slide under another at the shoulder. Rows of little marks look almost like rivets. The woodcut offers a wonderfully convincing account of how a heavy animal might bend, even where the details belong more comfortably in an armourer’s shop.',
     '43_10','Find the moving joints in a knight’s armour'],
    ['7_4','How close is the knife?', 'Find the angel entering from the left. Follow the arm until it meets Abraham’s.',
     'The rescue has already become physical. Follow the chain from the angel’s fingers through Abraham’s wrist to the blade. The tiny space beside Isaac’s throat now matters more than the much larger space occupied by the donkey below.',
     'compare/7_4/8_8','See how a rival stages the same instant'],
    ['42_1','Who has the most room to rest?', 'Find the sleeper under the tree. Compare the space between his feet with the width of a distant field worker.',
     'The man who has stopped working sprawls across a generous patch of ground. The people still cutting grain can nearly disappear into it. Try covering the sleeper. The harvest continues, but it becomes much harder to imagine how tired your legs might feel.',
     'seasons','Follow the year through Bruegel’s landscapes'],
    ['44_1','What has gone wrong with the floor?', 'Look at the objects on the shelves. Now find the long pale shape below them. Try looking across your screen from the right edge.',
     'The shape resolves into a skull from an oblique angle. To get a better view of it you have to give up the comfortable position from which you can inspect the globes and instruments. Holbein makes you choose what to see clearly.',
     'measure','Try constructing a viewpoint with thread'],
    ['194_1','What happens below the last line?', 'Cover the two upper scenes with your hand. Look at the space under the writing on each page.',
     'The little figures at the foot of the pages have a strip of ground of their own. Above them the writing gives your eye a firm horizontal path. Below it, bodies pull you sideways again. Which part would you have called the margin if the page had no words?',
     'bookarts','Explore what changes when a book opens'],
    ['30_4','How much of a portrait can a sleeve do?', 'Cover the blue sleeve. Look at the face. Now uncover the sleeve and judge how close the man seems.',
     'The elbow advances almost to the edge of the painting. To reach the eyes you have to look back across that extraordinary expanse of blue. The cloth gives you a measure of the distance to the face, and the head has turned just far enough to meet you.',
     'compare/30_4/32_7','Meet another sitter who turns towards you'],
    ['311_2','How many jobs make a printed page?', 'Start with the sheets at the front. Work backwards through the hands in the room until you reach the press.',
     'The finished paper is nearest to us. Behind it, the sloping surface at the left and the tall press at the right divide the room into different kinds of work. Imagine how little of this activity a single name on a title page could tell you.',
     'imprints','Investigate whose name reached the page'],
    ['48_1','How did the street get into the shop?', 'Look along the counter to the little round mirror. How many people can you find outside?',
     'Two figures appear in the glass. The shop seems to end at the counter until you notice that the mirror faces out towards a street. Now consider where you would have to stand to see the customers and those passers-by at once.',
     'compare/12_1/48_1','Compare two mirrors facing different worlds'],
    ['20_5','Why leave flowers on the ground?', 'Follow the stems down. Which flowers have vessels, and which lie loose at the front?',
     'Two containers lift some of the flowers into view. Others stay so low that your eyes have to drop almost to the edge. In the whole altarpiece this small shift in attention leads to a much more important figure lying on the ground.',
     '20_4','Pull back to see the whole altarpiece'],
    ['43_6','Can a still image make a racket?', 'Count the horses, then try to give each animal its own set of legs.',
     'The heads and weapons let you separate the riders. Down among the hooves the outlines run into one another. Try tapping once for each hoof you can follow. The difficulty of keeping a steady beat is part of the effect.',
     '43_7','See what happens when the action changes direction']
  ]
  const ids=items.map(row=>row[0])
  let remaining=[],offset=0
  try{
    const saved=JSON.parse(sessionStorage.getItem('looking.discover.v1'))
    if(Array.isArray(saved?.remaining))remaining=ids.filter(id=>saved.remaining.includes(id))
    if(Number.isInteger(saved?.offset)&&saved.offset>=0)offset=saved.offset%ids.length
  }catch{}
  function save(){
    try{sessionStorage.setItem('looking.discover.v1',JSON.stringify({remaining,offset}))}catch{}
  }
  function surprise(exclude){
    if(!remaining.length)remaining=ids.slice()
    const pool=remaining.filter(id=>id!==exclude)
    const choices=pool.length?pool:ids.filter(id=>id!==exclude)
    location.hash='discover/'+choices[Math.floor(Math.random()*choices.length)]
  }
  function card([id,title]){
    return `<a href="#discover/${id}">${img(id)}<span>${title}</span><small>${artist(W[id]).title}</small></a>`
  }
  function menu(){
    let start=history.state?.discoveryStart
    if(!Number.isInteger(start)||start<0||start>=ids.length){
      start=offset
      offset=(offset+3)%ids.length
      history.replaceState({...history.state,discoveryStart:start},'')
      save()
    }
    const list=items.slice(start).concat(items.slice(0,start))
    main.innerHTML=`<section class="discover">
      <small>A few minutes with a picture</small><h1>Discover something</h1>
      <div class="walkActions"><button class="solid" id="surprise">Surprise me →</button>
      ${link('walk/rooms/1','Three painted rooms →')}${link('walk/glass/1','Mirrors and spectatorship →')}</div>
      <div class="discoverGrid">${list.slice(0,3).map(card).join('')}</div>
      <details class="moreLooks"><summary>See the other ${items.length-3} discoveries</summary><div class="discoverGrid">${list.slice(3).map(card).join('')}</div></details>
      </section>`
    $('#surprise').onclick=()=>surprise()
  }
  function render(key){
    const item=items.find(row=>row[0]===key)
    if(!item)return menu()
    const [id,title,prompt,reading,next,why]=item
    if(!remaining.length)remaining=ids.slice()
    remaining=remaining.filter(x=>x!==id)
    save()
    main.innerHTML=`<section class="discover singleLook">
      <div class="walkActions">${link('discover','← All discoveries')}<button id="surprise">Surprise me again →</button></div>
      <div class="lookPair"><div><h1>${title}</h1><p>${prompt}</p></div>
      <figure><a href="#${id}" aria-label="Open the artwork and its record">${img(id)}</a>
      <figcaption>${artist(W[id]).title} · ${link(id,W[id].title+' →')}</figcaption></figure>
      <div><details><summary>Take a closer look</summary><p>${reading}</p></details>
      <div class="walkActions">${link(next,why+' →')}${link(id,'Artwork, sources and notes →')}</div></div></div></section>`
    $('#surprise').onclick=()=>surprise(id)
  }
  return {render}
})()
