// Each question has a stable artwork key, a short reading and one further experiment.
const Discover=(()=>{
  const original=[
    ['35_2','What would give the cheat away?', 'Follow the striped player’s arms. Which hand would you watch if you were the boy opposite?',
     [
       "There are three men at the table and only one of them can afford to look at his own cards. The boy on the left studies his hand so intently that the man behind him has been able to borrow the view.",
       "Look at the fingers raised beside the boy’s head. The older man has to tell his accomplice what he has seen. He can hardly call it out. For a moment the most important conversation in the room is going on between two hands, one in plain sight and the other tucked behind a belt.",
       "Now try to straighten up from the striped player’s position. One arm is busy fishing out a spare card. The other is taking his weight on the table. If the boy were to glance up, the cheat would have a whole body to rearrange.",
       "Caravaggio lets us see both signals. Imagine sitting a little further round the table. How far could you move before the cheating became invisible?"
     ],
     'compare/359_1/35_2','Compare him with a man interrupted at lunch'],
    ['83_2','Who gets to come in from the cold?', 'Start with the blue arch above the feast. Then find the fire, the table and the little dogs.',
     [
       "An entire battle is being fought just above the heads of the dinner guests. You might have expected at least one of the dogs to take an interest.",
       "Start at the fire and work upwards until you find horses and weapons. The fighting belongs to a tapestry hanging in the room. Now try to draw a line with your finger between the last of the soldiers and the first of the guests. A bright sleeve or an elaborate headdress can put you on the wrong side of it remarkably easily.",
       "This is January in a book of hours made for the Duke of Berry. The blue arch gives the month a sky of its own. Beneath it we get to spend the winter indoors, with food on the table and the best place by the fire occupied.",
       "What would you need to change to show January from the point of view of somebody bringing in the wood?"
     ],
     '42_25','Step outside with Bruegel’s hunters'],
    ['43_8','Where does skin turn into armour?', 'Trace the line behind the front leg. Where would you put a hinge?',
     [
       "There’s a horn on this rhinoceros that has no business being there. Leave the great one on the nose alone and follow the line of the animal’s back towards its ears. Just above the shoulders there’s a little twisted spike.",
       "In May 1515 an Indian rhinoceros arrived in Lisbon. Albrecht Dürer was in Nuremberg. He never saw the animal. A written account and a sketch made the journey to him, and that same year he produced this woodcut.",
       "The extra horn is easy to dismiss once somebody has pointed it out. The shoulder is harder to give up. A curved plate comes to an end just where the foreleg needs to swing. Along its edge runs a row of little bosses. Further down, the great sheets of armour give way to small, flexible scales.",
       "Try lifting that front foot an inch. You can almost see which piece would slide underneath its neighbour. Dürer has given us such a good explanation of how the animal moves that it hardly seems necessary to ask whether he ever saw it move."
     ],
     '43_10','Find the moving joints in a knight’s armour'],
    ['7_4','How close is the knife?', 'Find the angel entering from the left. Follow the arm until it meets Abraham’s.',
     [
       "For a moment, try to forget the knife. Look at the hand Abraham has placed on his son’s head. If he suddenly let go, which way would Isaac fall?",
       "Brunelleschi has given Abraham two jobs. He has to hold his son up in that desperately uncomfortable position and he is about to kill him. The angel coming in from the left has reached the arm that carries the blade. The other hand still has its grip.",
       "A few inches below this emergency a man is having a look at his foot. A donkey puts its head down. Run your finger along the animal’s back and you have a fairly good dividing line between people with all the time in the world and a boy who may have less than a second.",
       "Brunelleschi made this bronze panel in a competition for a set of doors in Florence. His rival Ghiberti had to fit the same story into the same awkward outline. See how much further Ghiberti’s angel still has to travel."
     ],
     'compare/7_4/8_8','See how a rival stages the same instant'],
    ['42_1','Who has the most room to rest?', 'Find the sleeper under the tree. Compare the space between his feet with the width of a distant field worker.',
     [
       "There’s a small problem with lying down in a field at lunchtime. Where do you put your legs?",
       "Under the tree the people eating have bent their knees and tucked their feet out of one another’s way. The sleeping man has abandoned the whole business of being considerate. One leg stretches so far across the stubble that you could almost trip over it.",
       "Follow that leg back into the picture. A man carrying a load is coming towards us through a narrow opening in the grain. From where we stand we can see across the fields to the water. From where he stands he may have trouble seeing much beyond the next few yards.",
       "Cover the sleeper with a hand. The tracks still carry your eye a considerable distance into the landscape. What disappears is a very good indication of how it might feel to have walked across it."
     ],
     'seasons','Follow the year through Bruegel’s landscapes'],
    ['44_1','What has gone wrong with the floor?', 'Look at the objects on the shelves. Now find the long pale shape below them. Try looking across your screen from the right edge.',
     [
       "The floor is the last place you would expect to lose your bearings. The men are standing firmly on it. The pattern in the paving tells you which way the room goes. Yet something long and pale seems to float across it.",
       "Turn your screen until you are looking almost along its surface from the right. Move slowly. There’s a point at which the smear begins to gather itself into a skull. If the reflection on your screen defeats you, try it again with the picture enlarged.",
       "This kind of distortion is called anamorphosis. Holbein has put two quite different viewing positions into a single painting. From one you can inspect the globes, books and musical instruments. From the other the skull makes sense and the two beautifully dressed men have become difficult to see.",
       "Imagine the picture hanging beside a door. Which of its two views might you carry away as you left the room?"
     ],
     'measure','Try constructing a viewpoint with thread'],
    ['194_1','What happens below the last line?', 'Cover the two upper scenes with your hand. Look at the space under the writing on each page.',
     [
       "This book belonged to a queen. It was small enough to hold in one hand. Enlarge the page until you can see what is going on underneath the writing, then spare a thought for the person who had to paint it.",
       "The two large scenes have a fairly clear claim on our attention. On the left Christ is being arrested. On the right an angel has come to tell Mary that she will bear a child. Between the pictures and the figures at the bottom lie a few orderly lines of prayer.",
       "Now look at the lower right corner. The people down here have room to stretch out sideways. Follow their arms. Their actions can draw your eye across the page just as efficiently as the lines of writing above them.",
       "The Metropolitan Museum counts about seven hundred pictures in the margins of this little book. Imagine returning to the same prayer every morning. How long would it take before you knew all your neighbours?"
     ],
     'bookarts','Explore what changes when a book opens'],
    ['30_4','How much of a portrait can a sleeve do?', 'Cover the blue sleeve. Look at the face. Now uncover the sleeve and judge how close the man seems.',
     [
       "Try to follow the top of the stone ledge from one side of this painting to the other. You have to invent a surprisingly long stretch of it.",
       "Titian has put an elbow in the way. The sleeve comes down, flattens where it meets the stone and then swells up again. If you wanted to know how far the young man was leaning towards you, the cloth would be a better place to start than his face.",
       "Now see if you can locate the elbow itself. Follow a line of stitching and you may find yourself travelling in quite the wrong direction. The tailor has given the sleeve a shape of its own. There is a much thinner arm somewhere inside it.",
       "Cover the blue with a piece of paper. The man still turns to look at you. Has he moved any further away?"
     ],
     'compare/30_4/32_7','Meet another sitter who turns towards you'],
    ['311_2','How does a roomful of people print a page?', 'Start with the sheets at the front. How many pairs of hands can you find at work behind them?',
     [
       "How much of this room would you have to employ to print a single word?",
       "Two people in the background work on opposite sides of a sloping case. In a workshop using movable type, each letter has to come from somewhere. A compositor picks out individual pieces of type and assembles a line. Think of the number of times the same hand has to go back for an e.",
       "Over on the right the work calls for a different sort of movement. Look at the long bar projecting from the press and imagine the sweep of the arm needed to pull it. How much floor space would you have to keep clear?",
       "Jost Amman’s picture of a printing shop was itself printed. A block carrying this whole crowded room could go through a press in a single impression. Someone had to put each of those little figures into the block first."
     ],
     'imprints','Investigate whose name reached the page'],
    ['48_1','How did the street get into the shop?', 'Look at the three people at the counter. How many more people can you find in the picture?',
     [
       "Two men outside the shop have found their way into the painting. To see them, go to the right-hand end of the counter and look into the little round mirror.",
       "The glass holds a street, some buildings and two men. Look up from it. The shelves at the back of the shop are so full, and the three figures take up so much of the remaining space, that it is quite a surprise to find there is a whole town immediately behind you.",
       "Now follow the curve of the mirror’s rim. Its owner could pick it up and turn it a few degrees. The people in the street would vanish. The rest of the painting could stay exactly as it is.",
       "Jan van Eyck put a mirror on the far wall of a bedroom. Petrus Christus brings his right up to the counter. Which of the two would you find it easier to imagine seeing yourself in?"
     ],
     'compare/12_1/48_1','Compare two mirrors facing different worlds'],
    ['20_5','Which flowers could survive the washing up?', 'Follow the stems down. Which flowers have vessels, and which lie loose at the front?',
     [
       "There are two quite different answers here to the question of what happens to a flower stalk when you put it in water.",
       "On the left the stems go into a dark opening and that is the last we see of them. On the right you can follow a stalk down through the side of the glass. Try to decide exactly where you lose it. Does another stem cross it, or does a patch of light get in the way?",
       "The solid pot has a little garden of its own painted on the outside. Cover the flower heads above it. Hugo van der Goes has used the same pigments to make one set of flowers look as if they might wilt by tomorrow and another as if they could survive a hundred years of washing up.",
       "There are flowers lower down still, lying loose. Look at the whole altarpiece and see who else has been laid on the ground."
     ],
     '20_4','Pull back to see the whole altarpiece'],
    ['43_6','Can a still image make a racket?', 'Count the horses, then try to give each animal its own set of legs.',
     [
       "Four horses ought to give you sixteen legs. Good luck.",
       "Begin at the mouths instead. Collect the heads one at a time, then try to follow each neck down to its proper pair of forelegs. Just when you think you have a line to yourself, another animal gets in the way.",
       "The curious thing is that the horses nearest to us are bringing up the rear. The archer in the distance is already well over to the right. The gaunt animal in the foreground has some catching up to do. Between them the riders have spread across most of the width of the road.",
       "In the Book of Revelation the riders appear one after another as successive seals are opened. Dürer has sent them all down the road together. Look at the people under the horses and see if you can find a gap big enough to escape through."
     ],
     '43_7','See what happens when the action changes direction']
  ]
  const themes=['Faces and portraits','Rooms and perspective','Landscapes and journeys','Gestures and drama','Buildings and sculpture','Prints, books and small objects','Crowds and everyday life','Faith and the body']
  const originalThemes=[6,5,5,4,2,0,5,0,5,1,7,5]
  const groups=themes.map((_,i)=>{
    const group=discoveryReadings.filter(row=>row[6]===i)
    // Mix the two editions, so returning visitors see fresh choices straight away.
    const earlier=group.slice(0,11), later=group.slice(11)
    return later.flatMap((row,j)=>earlier[j]?[row,earlier[j]]:[row]).concat(earlier.slice(later.length))
  })
  const items=[]
  // Deal a mix of subjects, keeping each artwork’s permanent URL.
  for(let i=0;i<Math.max(original.length,...groups.map(group=>group.length));i++){
    if(original[i])items.push([...original[i],originalThemes[i]])
    for(const group of groups)if(group[i])items.push(group[i])
  }
  const ids=items.map(row=>row[0])
  let remaining=[],offset=0
  try{
    const saved=JSON.parse(sessionStorage.getItem('looking.discover.v3'))
    if(Array.isArray(saved?.remaining))remaining=ids.filter(id=>saved.remaining.includes(id))
    else {
      const prior=JSON.parse(sessionStorage.getItem('looking.discover.v2'))
      if(prior?.remaining?.length)remaining=ids.filter(id=>prior.remaining.includes(id)||discoveryReadings.slice(88).some(r=>r[0]===id))
    }
    if(Number.isInteger(saved?.offset)&&saved.offset>=0)offset=saved.offset%ids.length
  }catch{}
  function save(){
    try{sessionStorage.setItem('looking.discover.v3',JSON.stringify({remaining,offset}))}catch{}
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
      <div class="walkActions"><button class="solid" id="surprise">Surprise me →</button></div>
      <label class="discoverFilter">Browse by theme
        <select id="discoveryTheme"><option value="">All ${ids.length} discoveries</option>
          ${themes.map((theme,i)=>`<option value="${i}">${theme} (${items.filter(row=>row[6]===i).length})</option>`).join('')}
        </select>
      </label>
      <div class="discoverGrid"></div>
      </section>`
    const filter=$('#discoveryTheme')
    function refresh(){
      const value=filter.value
      history.replaceState({...history.state,discoveryTheme:value},'')
      $('.discoverGrid').innerHTML=list.filter(row=>!value||String(row[6])===value).map(card).join('')
    }
    filter.value=history.state?.discoveryTheme||''
    filter.onchange=refresh
    refresh()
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
      <figure><button type="button" class="enlargeLook" aria-label="Enlarge picture" onclick="show('${id}')">${img(id)}</button>
      <figcaption>${label(W[id])} · ${link(id,W[id].title)} · ${objectFiles[id]?.[0]||W[id].year}
      ${W[id].credit.includes('|')?'<br>'+reproductionCredit(id):''}</figcaption></figure>
      <div class="discoveryText">${reading.map(text=>'<p>'+text+'</p>').join('')}
      ${id==='43_8'?'<div class="credit"><a href="https://www.clevelandart.org/art/1993.9">How the news reached Dürer · Cleveland Museum of Art ↗</a></div>':''}
      ${id==='194_1'?'<div class="credit"><a href="https://www.metmuseum.org/art/collection/search/470309">Inside the queen’s book · The Met ↗</a></div>':''}
      <div class="walkActions">${id==='149_2'?link('149_1','Turn the miniature over →'):''}${link(next,why+' →')}${link(id,'Artwork, sources and notes →')}</div></div></div></section>`
    $('#surprise').onclick=()=>surprise(id)
  }
  const titleFor=key=>items.find(row=>'discover/'+row[0]===key)?.[1]
  return {render,titleFor}
})()
