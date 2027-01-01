// Each question has a stable artwork key, a short reading and one further experiment.
const Discover=(()=>{
  const original=[
    ['35_2','What would give the cheat away?', 'Two boys are playing cards. Only one of them knows how much help he’s getting.',
     [
       "The boy on the left is engrossed in his cards. The older man is close enough to look over his shoulder. Across the table his opponent is watching for a signal.",
       "A gloved hand rises beside the boy’s head. The older man can tell his accomplice what he has seen without saying a word. With his eyes on his cards, the boy misses a signal made only inches from his face.",
       "At the lower right black stripes run the length of the young man’s yellow doublet. Where they meet his belt, the pattern breaks up into smaller patches of red and black. Among them are the marks on the spare cards.",
       "The feather in his hat sweeps back over his shoulder, towards the hand at his waist. His face, meanwhile, is turned towards his opponent. Anyone watching for a guilty glance would be looking at the wrong end of the painting.",
       "The striped player leans forward, bracing himself against the table with one arm while the other reaches back. If his opponent glanced up, he would have a whole body to rearrange.",
       "From the boy’s seat the striped player’s back would hide the spare card. Caravaggio gives us just enough of a view round the table to see both halves of the deception."
     ],
     'discover/44_4','What does a slip of paper give away in Holbein’s portrait?'],
    ['83_2','Why is there a battle at dinner?', 'Just below the blue arch, on the left, a pale horse raises its head above the guests in red hats.',
     [
       "The horse belongs to an army. Behind it, helmets and long weapons fill the space above the dinner table. Nobody at the feast seems in the least alarmed.",
       "The battle is woven into a tapestry hanging on the wall. The difficulty is seeing where the tapestry ends. The soldiers are much the same size as the guests, and the bright reds and blues carry on from one crowd into the other.",
       "A tapestry could change the character of a room as completely as a new coat of paint. It could also be taken down, rolled up and carried to another residence. For a travelling court, that made a whole wall of pictures portable.",
       "All that woven cloth, and the company gathered in front of it, fit on a page you could turn with one hand.",
       "On the right, the Duke of Berry sits in a blue gown and black hat. The pale round screen behind his head sets him apart from all that bustle.",
       "January in the Duke’s book of hours gives us a view of the new year from the place of honour at a feast. We have to look elsewhere for winter work in the fields."
     ],
     '42_25','Step outside with Bruegel’s hunters'],
    ['43_8','The rhinoceros Dürer never saw', 'How far can the front leg swing before it hits that row of studs?',
     [
       "One horn rises from the nose. The second, a small twisted spike just above the shoulders, is an invention.",
       "In May 1515 an Indian rhinoceros arrived in Lisbon. Albrecht Dürer was in Nuremberg. He never saw the animal. A written account and a sketch made the journey to him, and that same year he produced this woodcut.",
       "Just behind the head a broad plate edged with raised studs looks for all the world like armour. Lower down the plates give way to small, overlapping scales.",
       "A woodcut begins with a raised surface. The cutter removes the wood wherever the paper is to stay white. Each fine black line round a scale has to survive that cutting, standing just high enough to take the ink.",
       "The dots and dashes change from one part of the hide to the next. Even without colour, a fingertip seems likely to meet a different texture at every turn.",
       "The curved plate ends just where the foreleg needs to swing. We can almost see how one sheet would slide under the next as the animal walked. Dürer’s imagined armour is persuasive because he has given it a working joint."
     ],
     '43_10','Find the moving joints in a knight’s armour'],
    ['7_4','How close is the knife?', 'An angel has only the width of a panel in which to prevent a killing.',
     [
       "The blade is already at Isaac’s throat. Abraham holds his son’s head back with one hand. His other hand grips the knife.",
       "An angel reaches in from the left and catches Abraham’s arm. The two arms meet above Isaac’s shoulder. The angel has stopped the stroke, yet Abraham’s grip on his son is still tight.",
       "Three hands crowd into a space scarcely larger than Isaac’s head. From here we can follow Abraham’s arm to the blade or the angel’s outstretched arm back towards the sky.",
       "The two movements meet in a grip. In a story about a voice calling out from heaven, Brunelleschi has made the interruption something Abraham can feel.",
       "Below them, a seated man bends over his foot and a donkey lowers its head. The line of the donkey’s back separates the urgency of the struggle from the stillness of the two servants.",
       "Brunelleschi made this bronze panel in a competition for a set of doors in Florence. His rival Ghiberti had to fit the same story into the same awkward outline. See how much further Ghiberti’s angel still has to travel."
     ],
     'compare/7_4/8_8','See how a rival stages the same instant'],
    ['42_1','A little space under the pear tree', 'At midday under a pear tree, one man has secured an extravagant amount of space.',
     [
       "His companions have tucked their feet out of one another’s way. The sleeper has a stretch of stubble all to himself.",
       "Just beyond him a man carrying a load comes towards us through a narrow opening in the grain. He can probably see very little of what lies ahead. We can see all the way to the water.",
       "The Antwerp merchant Nicolaes Jongelinck owned a series of landscapes in which Bruegel followed the work of the year. Here you can tell how far the harvest has got by the amount of stubble.",
       "Somebody had to cut quite a lot of grain to make room for that nap."
     ],
     'seasons','Follow the year through Bruegel’s landscapes'],
    ['44_1','What has gone wrong with the floor?', 'Among all the expensive objects belonging to Holbein’s ambassadors, the real puzzle lies on the floor.',
     [
       "The floor is the last place you would expect to lose your bearings. The men stand firmly on the paving and its pattern tells you which way the room goes. Yet something long and pale seems to float across it.",
       "Turn your screen until you are looking almost along its surface from the right. Move slowly. There’s a point at which the smear begins to gather itself into a skull. If the reflection on your screen defeats you, try it again with the picture enlarged.",
       "This kind of distortion is called anamorphosis. Holbein has put two different viewing positions into a single painting. From one you can inspect the globes, books and musical instruments. From the other the skull makes sense and the two beautifully dressed men have become difficult to see.",
       "Face the picture squarely again. Can you still see the skull now you know what it is?",
       "The instruments on the shelves offer ways of measuring the world, finding the time or plotting a position. Down on the floor, a piece of ingenious calculation produces the one thing we struggle to recognise.",
       "A skull was a familiar reminder of mortality. Holbein gives that reminder a peculiar timing. It can arrive just as a visitor who has finished admiring the two men turns to leave."
     ],
     'measure','Try constructing a viewpoint with thread'],
    ['194_1','At the foot of a queen’s page', 'The queen who owned this little book had plenty to enjoy once she reached the bottom of the text.',
     [
       "The queen could hold the book in one hand. Enlarge the page until you can see what’s happening beneath the writing, then spare a thought for the person who had to paint it.",
       "On the left Christ is being arrested. On the right an angel has come to tell Mary that she will bear a child. Between the pictures and the figures at the bottom lie a few orderly lines of prayer.",
       "The large pictures have the proportions of little upright panels. Beneath the words the painter has a strip of parchment several times wider than it is high. A figure standing upright here would have to be tiny.",
       "A procession, a chase or even a long outstretched arm can make use of that width. The shape of the space helps decide which stories will fit.",
       "Down in the lower right corner the figures have room to stretch out sideways. Follow an outstretched arm and you’re reading across the page again.",
       "The Metropolitan Museum counts about seven hundred pictures in the margins of this little book. Someone returning to the same prayers each day could still find an unfamiliar scene at the foot of a page."
     ],
     'bookarts','Explore what changes when a book opens'],
    ['30_4','The man behind the blue sleeve', 'There’s enough blue cloth in this portrait to change how close we feel to the man wearing it.',
     [
       "How much of the top of the stone ledge would you have to invent to draw it from one side of the painting to the other?",
       "Titian has put an elbow in the way. The sleeve comes down, flattens where it meets the stone and then swells up again. If you wanted to know how far the young man was leaning towards you, the cloth would be a better place to start than his face.",
       "Where exactly is the elbow? A line of stitching may lead you astray. The tailor has given the sleeve a shape of its own. There is a much thinner arm somewhere inside it.",
       "For a time the sitter was thought to be the poet Ariosto. His identity is still uncertain, though the painter left a clue to his own. The National Gallery identifies Titian’s initials on the parapet near the sleeve. They’re hard to make out at this size, but their position is revealing. The stone belongs to the sitter’s surroundings and also gives the painter a place to sign his work.",
       "The man displays a costly piece of clothing. Titian displays his ability to paint it.",
       "The elbow seems to rest on the very edge of the space we occupy. The man can keep his distance behind the stone and still give the impression of leaning out to meet us."
     ],
     'compare/30_4/32_7','Meet another sitter who turns towards you'],
    ['311_2','A day in the print shop', 'Two stacks of paper fill the foreground. The open pages on the left already carry columns of print.',
     [
       "Behind the two stacks four men share the work of getting words onto paper.",
       "Two people in the background work on opposite sides of a sloping case. In a workshop using movable type, each letter has to come from somewhere. A compositor picks out individual pieces of type and assembles a line. Think of the number of times the same hand has to go back for an e.",
       "On the finished page a line reads from left to right. On the surface that prints it, the letters face backwards. The impression reverses them, just as a stamp leaves a readable word on an envelope.",
       "A single misplaced letter could be lifted out of a line of type and replaced. Correcting a word cut into a wooden block was a different order of work.",
       "In front, the man on the right holds a round pad in each hand to spread ink over the type. His neighbour handles the sheet in a hinged frame. Once the paper and the type meet, the press can apply the pressure needed to transfer the ink.",
       "Jost Amman’s picture of a printing shop was itself printed. A block carrying this whole crowded room could go through a press in a single impression. Someone had to put each of those little figures into the block first."
     ],
     'imprints','Investigate whose name reached the page'],
    ['48_1','The street in the goldsmith’s shop', 'There are three people at the counter. The shop has a rather larger audience.',
     [
       "At the right-hand end of the counter a little round mirror catches two men and a falcon. Behind them runs a street.",
       "The shelves are so full and the customers so close that it comes as a surprise to find a whole town at our backs. The glass bulges towards us, squeezing the buildings into the curve of its rim.",
       "The Met has a suggestion about the couple in the shop. In 1449, the date on the painting, Philip the Good commissioned a wedding gift for Mary of Guelders from the Bruges goldsmith Willem van Vleuten. Could these customers be Mary and James II of Scotland? The coincidence is tantalising. Their identities remain uncertain.",
       "The goldsmith has two delicate instruments within reach. With his balance he can detect minute differences in weight. With a slight turn of the mirror he could make two men disappear."
     ],
     'compare/12_1/48_1','Compare the street at the counter with the doorway in Van Eyck’s mirror'],
    ['20_5','Why put the flowers in two different pots?', 'The patterned jar and the clear glass stand side by side in front of a bundle of straw.',
     [
       "The tall leaves on the left disappear into the mouth of a painted jar. We can only guess how far they reach down inside it.",
       "The smaller glass on the right gives us a view of the stems all the way down to the water. A streak of reflected light cuts across the dark lines and makes the glass itself visible.",
       "The flowers painted on the curved sides of the jar repeat at regular intervals. Above them the living flowers lean out in different directions, each on a stem of its own.",
       "In the full view of the Portinari Altarpiece the flowers stand close to the newborn Christ lying on the ground. The bundle behind the vessels is a sheaf of grain.",
       "Bread made from grain had a particular significance for people standing at an altar for Mass. The humble objects at the front connect the stable in the story with the church in which the painting stood.",
       "Hugo van der Goes brings these vessels so close that we can study the difference between them before we notice the smallest flowers of all, scattered on the ground at their feet."
     ],
     '20_4','Pull back to see the whole altarpiece'],
    ['43_6','Can a still image make a racket?', 'The horses’ heads form a diagonal from the thin animal at the front to the right edge of the print.',
     [
       "It’s easy to count four heads. How many forelegs can you separate as the hooves cut across the bodies of the fallen?",
       "Short, closely spaced lines darken the sky behind the riders. Against them the pale flanks and raised legs stand out, repeating the same few curves at slightly different heights.",
       "The archer in the distance has nearly reached the right edge. The gaunt horse closest to us is still some way behind. The further back into the picture we look, the further the charge has advanced.",
       "This sheet was one of fifteen narrative woodcuts in the Apocalypse that Dürer published in 1498. A reader could turn a page and find the space ahead suddenly filled with horses.",
       "On the ground a face turns up towards a hoof. How long before they meet?",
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
  // Keep companion pieces accessible in either order and offer a third work from both.
  const beyondPair=new Map()
  for(const [first,second,target,label] of [
    ["12_3","47_1","43_21","Inspect the stitching on Dürer’s shirt"],
    ["25_2","44_3","44_4","Read a slip of paper tucked into a closed book"],
    ["68_1","73_1","43_38","Try drawing with your head held perfectly still"],
    ["5_9","25_1","20_1","Where do you leave a gift for a newborn king?"],
    ["10_7","28_1","26_1","Walk round a temple where the columns never meet a corner"],
    ["4_11","4_10","42_26","Join the queue in a snowbound village"],
    ["49_1","19_4","8_4","Follow Adam through several episodes on a single panel"],
    ["3_1","17_18","3_2","Discover what was painted on the back of an Annunciation"],
    ["6_14","142_2","2_7","Compare the grief of angels and mourners on the ground"],
    ["149_2","149_1","150_2","Identify a queen in miniature by her hands"],
    ["44_7","137_1","43_17","Find a skull among the trappings of a knight"],
    ["42_6","42_7","66_7","Find the men bringing food to Saint Anthony"],
    ["0_1","1_2","11_2","Look for a tiny Crucifixion at the foot of a throne"],
    ["65_9","43_17","43_20","Consider what a prickly plant might tell us about a sitter"],
    ["164_1","164_2","167_1","Count the storeys of a house with a surprise on its roof"],
    ["21_4","135_1","21_1","Pick an owl out of a tree in another strange landscape"],
    ["65_7","66_9","15_4","Find a fallen knight by the soles of his feet"]
  ]){
    for(const key of [first,second])beyondPair.set(key,['discover/'+target,label])
  }
  // The two hands lead either to another encounter or to a painter studying her own grip.
  beyondPair.set('27_4',['discover/68_1','Try holding a brush still long enough to paint your own hand'])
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
    const onward=beyondPair.get(id)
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
      ${id==='48_1'?'<div class="credit"><a href="https://www.metmuseum.org/art/collection/search/459052">Who might the customers be? · The Met ↗</a></div>':''}
      ${id==='12_1'?'<div class="credit"><a href="https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait">Van Eyck’s thumbprint · National Gallery ↗</a></div>':''}
      ${['42_6','42_7'].includes(id)?'<div class="credit"><a href="https://feast-and-fast.fitzmuseum.cam.ac.uk/labels/the-thin-kitchen">The inscriptions on both kitchens · Fitzwilliam Museum ↗</a></div>':''}
      ${id==='43_8'?'<div class="credit"><a href="https://www.clevelandart.org/art/1993.9">How the news reached Dürer · Cleveland Museum of Art ↗</a></div>':''}
      ${id==='194_1'?'<div class="credit"><a href="https://www.metmuseum.org/art/collection/search/470309">Inside the queen’s book · The Met ↗</a></div>':''}
      <div class="walkActions">${link(next,why+' →')}${onward?link(onward[0],onward[1]+' →'):''}${link(id,'Artwork, sources and notes →')}</div></div></div></section>`
    $('#surprise').onclick=()=>surprise(id)
  }
  const titleFor=key=>items.find(row=>'discover/'+row[0]===key)?.[1]
  return {render,titleFor,items}
})()
