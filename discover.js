// Each question has a stable artwork key, a short reading and one further experiment.
const Discover=(()=>{
  const original=[
    ['35_2','What would give the cheat away?', 'Two boys are playing cards. Only one of them knows how much help he’s getting.',
     [
       "Only the boy on the left can afford to give his cards his full attention. The older man is close enough to look over his shoulder. Across the table the third player is watching for a signal.",
       "A gloved hand rises beside the boy’s head. The older man can tell his accomplice what he has seen without saying a word. With his eyes on his cards, the boy misses a signal made only inches from his face.",
       "The second clue is down at the lower right. Black stripes run the length of the young man’s yellow doublet. Where they meet his belt, the pattern breaks up into smaller patches of red and black. Among them are the marks on the spare cards.",
       "The feather in his hat sweeps back over his shoulder, towards the hand at his waist. His face, meanwhile, is turned towards his opponent. Anyone watching for a guilty glance would be looking at the wrong end of the painting.",
       "The striped player leans forward, bracing himself against the table with one arm while the other reaches back. If his opponent glanced up, he would have a whole body to rearrange.",
       "From the boy’s seat the striped player’s back would hide the spare card. Caravaggio gives us just enough of a view round the table to see both halves of the deception."
     ],
     'compare/359_1/35_2','Compare him with a man interrupted at lunch'],
    ['83_2','Why is there a battle at dinner?', 'Just below the blue arch, on the left, a pale horse raises its head above the guests in red hats.',
     [
       "The horse belongs to an army. Behind it, helmets and long weapons fill the space above the dinner table. Nobody at the feast seems in the least alarmed.",
       "The battle is woven into a tapestry hanging on the wall. The difficulty is seeing where the tapestry ends. The soldiers are much the same size as the guests, and the bright reds and blues carry on from one crowd into the other.",
       "A tapestry could change the character of a room as completely as a new coat of paint. It could also be taken down, rolled up and carried to another residence. For a travelling court, that made a whole wall of pictures portable.",
       "The painters have compressed the woven scene and the people looking at it into a page small enough to turn by hand.",
       "On the right, the Duke of Berry sits in a blue gown and black hat. The pale round screen behind his head sets him apart from all that bustle.",
       "This is January in the Duke’s book of hours. A picture of a month might show us winter weather or work in the fields. Here we learn what the new year looks like from the place of honour at a feast."
     ],
     '42_25','Step outside with Bruegel’s hunters'],
    ['43_8','The rhinoceros Dürer never saw', 'A curved line runs up behind the front leg. A row of studs follows the curve.',
     [
       "There are two horns in this woodcut. One rises from the nose. The other, a small twisted spike just above the shoulders, is an invention.",
       "In May 1515 an Indian rhinoceros arrived in Lisbon. Albrecht Dürer was in Nuremberg. He never saw the animal. A written account and a sketch made the journey to him, and that same year he produced this woodcut.",
       "The skin starts to look like armour just behind the head. A row of raised studs runs round the edge of a broad plate. Lower down, broad sheets give way to small, overlapping scales.",
       "A woodcut begins with a raised surface. The cutter removes the wood wherever the paper is to stay white. Each fine black line round a scale has to survive that cutting, standing just high enough to take the ink.",
       "The dots and dashes change from one part of the hide to the next. Even without colour, a fingertip seems likely to meet a different texture at every turn.",
       "The curved plate ends just where the foreleg needs to swing. We can almost see how one sheet would slide under the next as the animal walked. Dürer’s imagined armour is persuasive because he has given it a working joint."
     ],
     '43_10','Find the moving joints in a knight’s armour'],
    ['7_4','How close is the knife?', 'An angel has only the width of a panel in which to prevent a killing.',
     [
       "The blade is already at Isaac’s throat. Abraham holds his son’s head back with one hand. His other hand grips the knife.",
       "An angel reaches in from the left and catches Abraham’s arm. The two arms meet above Isaac’s shoulder. The angel has stopped the stroke, yet Abraham’s grip on his son is still tight.",
       "There are three hands to sort out in a space scarcely larger than Isaac’s head. The eye can follow Abraham’s arm towards the blade or travel the other way, back along the angel’s outstretched arm towards the sky.",
       "The two movements meet in a grip. In a story about a voice calling out from heaven, Brunelleschi has made the interruption something Abraham can feel.",
       "Below them, a seated man bends over his foot and a donkey lowers its head. The line of the donkey’s back separates the urgency of the struggle from the stillness of the two servants.",
       "Brunelleschi made this bronze panel in a competition for a set of doors in Florence. His rival Ghiberti had to fit the same story into the same awkward outline. See how much further Ghiberti’s angel still has to travel."
     ],
     'compare/7_4/8_8','See how a rival stages the same instant'],
    ['42_1','A little space under the pear tree', 'At midday under a pear tree, one man has secured an extravagant amount of space.',
     [
       "In the shade of the pear tree the harvesters sit close enough to share their food. Beside them one man has stretched out at full length.",
       "The people eating have bent their knees and tucked their feet out of one another’s way. The sleeper has a stretch of stubble to himself. His legs spread out into the open field.",
       "Follow that leg back into the picture. A man carrying a load is coming towards us through a narrow opening in the grain. From where we stand we can see across the fields to the water. From where he stands he may have trouble seeing much beyond the next few yards.",
       "The Harvesters belonged to a series of pictures of the seasons owned by the Antwerp merchant Nicolaes Jongelinck. A year could be followed round a room through the changing colour of the land and the work people did on it.",
       "Here Bruegel gives us a much shorter measure of time as well. The meal will end, the sleeper will get up and the cutting will begin again.",
       "The standing grain makes it possible to judge how much cutting still lies ahead. The space the sleeper takes up is a measure of the work already done."
     ],
     'seasons','Follow the year through Bruegel’s landscapes'],
    ['44_1','What has gone wrong with the floor?', 'Among all the expensive objects belonging to Holbein’s ambassadors, the real puzzle lies on the floor.',
     [
       "The floor is the last place you would expect to lose your bearings. The men are standing firmly on it. The pattern in the paving tells you which way the room goes. Yet something long and pale seems to float across it.",
       "Turn your screen until you are looking almost along its surface from the right. Move slowly. There’s a point at which the smear begins to gather itself into a skull. If the reflection on your screen defeats you, try it again with the picture enlarged.",
       "This kind of distortion is called anamorphosis. Holbein has put two different viewing positions into a single painting. From one you can inspect the globes, books and musical instruments. From the other the skull makes sense and the two beautifully dressed men have become difficult to see.",
       "Once you have recognised the skull it is hard to forget it. Face the picture squarely again and the pale streak across the floor now has a name, even though the likeness has vanished.",
       "The instruments on the shelves offer ways of measuring the world, finding the time or plotting a position. Down on the floor, a piece of ingenious calculation produces the one thing we struggle to recognise.",
       "A skull was a familiar reminder of mortality. Holbein gives that reminder a peculiar timing. It can arrive just as a visitor who has finished admiring the two men turns to leave."
     ],
     'measure','Try constructing a viewpoint with thread'],
    ['194_1','At the foot of a queen’s page', 'The queen who owned this little book had plenty to enjoy once she reached the bottom of the text.',
     [
       "This book belonged to a queen. It was small enough to hold in one hand. Enlarge the page until you can see what is going on underneath the writing, then spare a thought for the person who had to paint it.",
       "The two large scenes have a fairly clear claim on our attention. On the left Christ is being arrested. On the right an angel has come to tell Mary that she will bear a child. Between the pictures and the figures at the bottom lie a few orderly lines of prayer.",
       "The large pictures have the proportions of little upright panels. Beneath the words the painter has a strip of parchment several times wider than it is high. A figure standing upright here would have to be tiny.",
       "A procession, a chase or even a long outstretched arm can make use of that width. The shape of the space helps decide which stories will fit.",
       "Look at the lower right corner. The people down here have room to stretch out sideways. Follow their arms. Their actions can draw your eye across the page just as efficiently as the lines of writing above them.",
       "The Metropolitan Museum counts about seven hundred pictures in the margins of this little book. Someone returning to the same prayers each day could still find an unfamiliar scene at the foot of a page."
     ],
     'bookarts','Explore what changes when a book opens'],
    ['30_4','The man behind the blue sleeve', 'There’s enough blue cloth in this portrait to change how close we feel to the man wearing it.',
     [
       "Try to follow the top of the stone ledge from one side of this painting to the other. You have to invent a surprisingly long stretch of it.",
       "Titian has put an elbow in the way. The sleeve comes down, flattens where it meets the stone and then swells up again. If you wanted to know how far the young man was leaning towards you, the cloth would be a better place to start than his face.",
       "Now see if you can locate the elbow itself. Follow a line of stitching and you may find yourself travelling in quite the wrong direction. The tailor has given the sleeve a shape of its own. There is a much thinner arm somewhere inside it.",
       "For a time the sitter was thought to be the poet Ariosto. His identity is still uncertain, though the painter left a clue to his own. The National Gallery identifies Titian’s initials on the parapet near the sleeve. They’re hard to make out at this size, but their position is revealing. The stone belongs to the sitter’s surroundings and also gives the painter a place to sign his work.",
       "That puts the two claims on our attention side by side. The man displays a costly piece of clothing. Titian displays his ability to paint it.",
       "The elbow seems to rest on the very edge of the space we occupy. The man can keep his distance behind the stone and still give the impression of leaning out to meet us."
     ],
     'compare/30_4/32_7','Meet another sitter who turns towards you'],
    ['311_2','How does a roomful of people print a page?', 'Two stacks of paper fill the foreground. The open pages on the left already carry columns of print.',
     [
       "The blank stack and the printed sheets sit side by side. Behind them four men divide the labour of getting words onto paper.",
       "Two people in the background work on opposite sides of a sloping case. In a workshop using movable type, each letter has to come from somewhere. A compositor picks out individual pieces of type and assembles a line. Think of the number of times the same hand has to go back for an e.",
       "On the finished page a line reads from left to right. On the surface that prints it, the letters face backwards. The impression reverses them, just as a stamp leaves a readable word on an envelope.",
       "A single misplaced letter could be lifted out of a line of type and replaced. Correcting a word cut into a wooden block was a different order of work.",
       "In front, the man on the right holds a round pad in each hand to spread ink over the type. His neighbour handles the sheet in a hinged frame. Once the paper and the type meet, the press can apply the pressure needed to transfer the ink.",
       "Jost Amman’s picture of a printing shop was itself printed. A block carrying this whole crowded room could go through a press in a single impression. Someone had to put each of those little figures into the block first."
     ],
     'imprints','Investigate whose name reached the page'],
    ['48_1','The street in the goldsmith’s shop', 'There are three people at the counter. The shop has a rather larger audience.',
     [
       "Two men outside the shop have found their way into the painting. To see them, go to the right-hand end of the counter and look into the little round mirror.",
       "The glass holds a street, some buildings and two men. Look up from it. The shelves at the back of the shop are so full, and the three figures take up so much of the remaining space, that it is quite a surprise to find there is a whole town immediately behind you.",
       "The mirror bulges towards us. A convex surface gathers a wide view into a small area, bending the lines of buildings as it goes. That is how a sliver of the counter can accommodate a street.",
       "The Met suggests that the customers might be Mary of Guelders and James II of Scotland. In 1449, the date on the painting, a goldsmith called Willem van Vleuten supplied a wedding gift for Mary. That coincidence gives us a possible story for the visit, though the couple’s identity remains open.",
       "Beside the mirror the goldsmith has a balance for detecting minute differences in weight. Two instruments sit within reach of his hand, one for measuring precisely and one that makes distances difficult to judge.",
       "Follow the curve of the mirror’s rim. Its owner could pick it up and turn it a few degrees. The people in the street would vanish. The rest of the painting could stay exactly as it is.",
       "Jan van Eyck hung a mirror on the far wall of a bedroom. Petrus Christus brings his right up to the counter, where a customer leaning forward to inspect the goods might expect to see a reflection."
     ],
     'compare/12_1/48_1','Compare two mirrors facing different worlds'],
    ['20_5','Why put the flowers in two different pots?', 'The patterned jar and the clear glass stand side by side in front of a bundle of straw.',
     [
       "The tall leaves on the left disappear into the mouth of a painted jar. We can only guess how far they reach down inside it.",
       "The smaller glass on the right gives us a view of the stems all the way down to the water. A streak of reflected light cuts across the dark lines and makes the glass itself visible.",
       "There are flowers on the jar too. The ones painted on its curved sides repeat at regular intervals. Above them the living flowers lean out in different directions, each on a stem of its own.",
       "This is a detail of the Portinari Altarpiece. In the complete painting the flowers stand close to the newborn Christ, who lies on the ground. The bundle behind the vessels is a sheaf of grain.",
       "Bread made from grain had a particular significance for people standing at an altar for Mass. The humble objects at the front connect the stable in the story with the church in which the painting stood.",
       "Hugo van der Goes brings these vessels so close that we can study the difference between them before we notice the smallest flowers of all, scattered on the ground at their feet."
     ],
     '20_4','Pull back to see the whole altarpiece'],
    ['43_6','Can a still image make a racket?', 'The horses’ heads form a diagonal from the thin animal at the front to the right edge of the print.',
     [
       "The four heads are easy enough to separate. Below them the forelegs overlap, hooves cut across the bodies of the fallen and the riders seem to arrive in a single rush.",
       "Short, closely spaced lines darken the sky behind the riders. Against them the pale flanks and raised legs stand out, repeating the same few curves at slightly different heights.",
       "The archer in the distance has nearly reached the right edge. The gaunt horse closest to us is still some way behind. The further back into the picture we look, the further the charge has advanced.",
       "This sheet was one of fifteen narrative woodcuts in the Apocalypse that Dürer published in 1498. A reader could turn a page and find the space ahead suddenly filled with horses.",
       "In the lower part of the print the people on the ground have no such overview. A face turns up towards a hoof. The small interval between the two gives the charge its speed.",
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
      <div class="walkActions">${link(next,why+' →')}${link(id,'Artwork, sources and notes →')}</div></div></div></section>`
    $('#surprise').onclick=()=>surprise(id)
  }
  const titleFor=key=>items.find(row=>'discover/'+row[0]===key)?.[1]
  return {render,titleFor,items}
})()
