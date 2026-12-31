// Each question has a stable artwork key, a short reading and one further experiment.
const Discover=(()=>{
  const original=[
    ['35_2','What would give the cheat away?', 'Follow the striped player’s arms. Which hand would you watch if you were the boy opposite?',
     [
       "There are three men at the table and only one of them can afford to look at his own cards. The boy on the left studies his hand so intently that the man behind him has been able to borrow the view.",
       "Look at the fingers raised beside the boy’s head. The older man has to tell his accomplice what he has seen. He can hardly call it out. For a moment the most important conversation in the room is going on between two hands, one in plain sight and the other tucked behind a belt.",
       "Try to straighten up from the striped player’s position. One arm is busy fishing out a spare card. The other is taking his weight on the table. If the boy were to glance up, the cheat would have a whole body to rearrange.",
       "From the boy’s seat the striped player’s back would hide the spare card. Caravaggio gives us just enough of a view round the table to see both halves of the deception."
     ],
     'compare/359_1/35_2','Compare him with a man interrupted at lunch'],
    ['83_2','Why is there a battle at dinner?', 'Just below the blue arch, on the left, a pale horse raises its head above the guests in red hats.',
     [
       "The horse belongs to an army. Behind it, helmets and long weapons fill the space above the dinner table. Nobody at the feast seems in the least alarmed.",
       "The battle is woven into a tapestry hanging on the wall. The difficulty is seeing where the tapestry ends. The soldiers are much the same size as the guests, and the bright reds and blues carry on from one crowd into the other.",
       "On the right, the Duke of Berry sits in a blue gown and black hat. The pale round screen behind his head sets him apart from all that bustle.",
       "This is January in the Duke’s book of hours. The tapestry gives us a sense of the scale of his household. Even a hanging large enough to show an army almost disappears behind the guests who have come to dine."
     ],
     '42_25','Step outside with Bruegel’s hunters'],
    ['43_8','Where does skin turn into armour?', 'A curved line runs up behind the front leg. A row of studs follows the curve.',
     [
       "There are two horns in this woodcut. One rises from the nose. The other, a small twisted spike just above the shoulders, is an invention.",
       "In May 1515 an Indian rhinoceros arrived in Lisbon. Albrecht Dürer was in Nuremberg. He never saw the animal. A written account and a sketch made the journey to him, and that same year he produced this woodcut.",
       "The skin begins to look like armour just behind the head. A curved plate ends where the foreleg needs to swing. Along its edge runs a row of raised studs. Lower down, the broad sheets give way to small, overlapping scales.",
       "At the shoulder we can almost see how one plate would slide under the next as the animal walked. Dürer’s imagined armour is persuasive because he has given it a working joint."
     ],
     '43_10','Find the moving joints in a knight’s armour'],
    ['7_4','How close is the knife?', 'Find the angel entering from the left. Follow the arm until it meets Abraham’s.',
     [
       "The blade is already at Isaac’s throat. Abraham holds his son’s head back with one hand. His other hand grips the knife.",
       "An angel reaches in from the left and catches Abraham’s arm. The two arms meet above Isaac’s shoulder. The angel has stopped the stroke, yet Abraham’s grip on his son is still tight.",
       "Below them, a seated man bends over his foot and a donkey lowers its head. The line of the donkey’s back separates the urgency of the struggle from the stillness of the two servants.",
       "Brunelleschi made this bronze panel in a competition for a set of doors in Florence. His rival Ghiberti had to fit the same story into the same awkward outline. See how much further Ghiberti’s angel still has to travel."
     ],
     'compare/7_4/8_8','See how a rival stages the same instant'],
    ['42_1','Who has the most room to rest?', 'Find the sleeper under the tree. Compare the space between his feet with the width of a distant field worker.',
     [
       "In the shade of the pear tree the harvesters sit close enough to share their food. Beside them one man has stretched out at full length.",
       "The people eating have bent their knees and tucked their feet out of one another’s way. The sleeper has a stretch of stubble to himself. His legs spread out into the open field.",
       "Follow that leg back into the picture. A man carrying a load is coming towards us through a narrow opening in the grain. From where we stand we can see across the fields to the water. From where he stands he may have trouble seeing much beyond the next few yards.",
       "The standing grain makes it possible to judge how much cutting still lies ahead. The space the sleeper takes up is a measure of the work already done."
     ],
     'seasons','Follow the year through Bruegel’s landscapes'],
    ['44_1','What has gone wrong with the floor?', 'Look at the objects on the shelves. Find the long pale shape below them. Look across your screen from the right edge.',
     [
       "The floor is the last place you would expect to lose your bearings. The men are standing firmly on it. The pattern in the paving tells you which way the room goes. Yet something long and pale seems to float across it.",
       "Turn your screen until you are looking almost along its surface from the right. Move slowly. There’s a point at which the smear begins to gather itself into a skull. If the reflection on your screen defeats you, try it again with the picture enlarged.",
       "This kind of distortion is called anamorphosis. Holbein has put two different viewing positions into a single painting. From one you can inspect the globes, books and musical instruments. From the other the skull makes sense and the two beautifully dressed men have become difficult to see.",
       "From the front we can study the possessions of two living men. From the side the skull comes into focus and the men themselves become difficult to see."
     ],
     'measure','Try constructing a viewpoint with thread'],
    ['194_1','What happens below the last line?', 'Cover the two upper scenes with your hand. Look at the space under the writing on each page.',
     [
       "This book belonged to a queen. It was small enough to hold in one hand. Enlarge the page until you can see what is going on underneath the writing, then spare a thought for the person who had to paint it.",
       "The two large scenes have a fairly clear claim on our attention. On the left Christ is being arrested. On the right an angel has come to tell Mary that she will bear a child. Between the pictures and the figures at the bottom lie a few orderly lines of prayer.",
       "Look at the lower right corner. The people down here have room to stretch out sideways. Follow their arms. Their actions can draw your eye across the page just as efficiently as the lines of writing above them.",
       "The Metropolitan Museum counts about seven hundred pictures in the margins of this little book. Someone returning to the same prayers each day could still find an unfamiliar scene at the foot of a page."
     ],
     'bookarts','Explore what changes when a book opens'],
    ['30_4','How much of a portrait can a sleeve do?', 'Cover the blue sleeve. Look at the face. Now uncover the sleeve and judge how close the man seems.',
     [
       "Try to follow the top of the stone ledge from one side of this painting to the other. You have to invent a surprisingly long stretch of it.",
       "Titian has put an elbow in the way. The sleeve comes down, flattens where it meets the stone and then swells up again. If you wanted to know how far the young man was leaning towards you, the cloth would be a better place to start than his face.",
       "Now see if you can locate the elbow itself. Follow a line of stitching and you may find yourself travelling in quite the wrong direction. The tailor has given the sleeve a shape of its own. There is a much thinner arm somewhere inside it.",
       "Without the sleeve the man still turns to look at us. What we lose is the sense that his elbow is resting on the very edge of the space we occupy."
     ],
     'compare/30_4/32_7','Meet another sitter who turns towards you'],
    ['311_2','How does a roomful of people print a page?', 'Two stacks of paper fill the foreground. The open pages on the left already carry columns of print.',
     [
       "The blank stack and the printed sheets sit side by side. Behind them four men divide the labour of getting words onto paper.",
       "Two people in the background work on opposite sides of a sloping case. In a workshop using movable type, each letter has to come from somewhere. A compositor picks out individual pieces of type and assembles a line. Think of the number of times the same hand has to go back for an e.",
       "In front, the man on the right holds a round pad in each hand to spread ink over the type. His neighbour handles the sheet in a hinged frame. Once the paper and the type meet, the press can apply the pressure needed to transfer the ink.",
       "Jost Amman’s picture of a printing shop was itself printed. A block carrying this whole crowded room could go through a press in a single impression. Someone had to put each of those little figures into the block first."
     ],
     'imprints','Investigate whose name reached the page'],
    ['48_1','How did the street get into the shop?', 'Look at the three people at the counter. How many more people can you find in the picture?',
     [
       "Two men outside the shop have found their way into the painting. To see them, go to the right-hand end of the counter and look into the little round mirror.",
       "The glass holds a street, some buildings and two men. Look up from it. The shelves at the back of the shop are so full, and the three figures take up so much of the remaining space, that it is quite a surprise to find there is a whole town immediately behind you.",
       "Follow the curve of the mirror’s rim. Its owner could pick it up and turn it a few degrees. The people in the street would vanish. The rest of the painting could stay exactly as it is.",
       "Jan van Eyck hung a mirror on the far wall of a bedroom. Petrus Christus brings his right up to the counter, where a customer leaning forward to inspect the goods might expect to see a reflection."
     ],
     'compare/12_1/48_1','Compare two mirrors facing different worlds'],
    ['20_5','Why put the flowers in two different pots?', 'The patterned jar and the clear glass stand side by side in front of a bundle of straw.',
     [
       "The tall leaves on the left disappear into the mouth of a painted jar. We can only guess how far they reach down inside it.",
       "The smaller glass on the right gives us a view of the stems all the way down to the water. A streak of reflected light cuts across the dark lines and makes the glass itself visible.",
       "There are flowers on the jar too. The ones painted on its curved sides repeat at regular intervals. Above them the living flowers lean out in different directions, each on a stem of its own.",
       "Hugo van der Goes brings these vessels so close that we can study the difference between them before we notice the smallest flowers of all, scattered on the ground at their feet."
     ],
     '20_4','Pull back to see the whole altarpiece'],
    ['43_6','Can a still image make a racket?', 'The horses’ heads form a diagonal from the thin animal at the front to the right edge of the print.',
     [
       "The four heads are easy enough to separate. Below them the forelegs overlap, hooves cut across the bodies of the fallen and the riders seem to arrive in a single rush.",
       "Short, closely spaced lines darken the sky behind the riders. Against them the pale flanks and raised legs stand out, repeating the same few curves at slightly different heights.",
       "The archer in the distance has nearly reached the right edge. The gaunt horse closest to us is still some way behind. The further back into the picture we look, the further the charge has advanced.",
       "In the Book of Revelation the riders appear one after another as successive seals are opened. Dürer sends them down the road together. The repeated beat of all those hooves is almost audible."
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
