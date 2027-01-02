// Each question has a stable artwork key, a short reading and one further experiment.
const Discover=(()=>{
  const original=[
    ['35_2','Keeping a straight face', 'The most useful thing the cardsharp can do just now is keep looking at his opponent.',
     [
       "The boy on the left has a good view of the other player’s face. What he can’t see is the older man behind him reading the same cards.",
       "A gloved hand goes up beside the boy’s head. His opponent can read the signal without appearing to take his eyes off the game.",
       "At the lower right black stripes run the length of the young man’s yellow doublet. Where they meet his belt, the pattern breaks up into smaller patches of red and black. Among them are the marks on the spare cards.",
       "Follow the sweep of the feather in his hat. It points us towards the hand he’s keeping behind his back.",
       "The striped player leans forward, bracing himself against the table with one arm while the other reaches back. If his opponent glanced up, he would have a whole body to rearrange."
     ],
     'discover/44_4','Read the slip of paper tucked into a merchant’s book'],
    ['83_2','An army at dinner', 'A horse has put its head above the guests in red hats. Nobody has turned round.',
     [
       "Under the blue arch on the left there’s a whole army behind it. How far down towards the table can you follow the helmets and weapons?",
       "The battle is woven into a tapestry hanging on the wall. The difficulty is seeing where the tapestry ends. The soldiers are much the same size as the guests, and the bright reds and blues carry on from one crowd into the other.",
       "A court on the move could take the battle with it. Roll up the tapestry, carry it to the next residence and a bare room becomes a hall fit for a feast.",
       "On the right, the Duke of Berry sits in a blue gown and black hat. The pale round screen behind his head sets him apart from all that bustle.",
       "This is January in the duke’s book of hours. A roomful of guests, the duke and an army small enough to carry away in one hand."
     ],
     '42_25','Spend a winter afternoon outside with Bruegel'],
    ['43_8','The rhinoceros Dürer never saw', 'Dürer fitted a rhinoceros with armour. Would the animal still be able to walk?',
     [
       "Start with the nose. The horn belongs there. The smaller twisted spike on the shoulders is an invention.",
       "An Indian rhinoceros reached Lisbon in May 1515. Dürer was in Nuremberg. Working at second hand, probably from a description and a sketch, he published this woodcut the same year.",
       "Just behind the head a broad plate edged with raised studs looks for all the world like armour. Lower down the plates give way to small, overlapping scales.",
       "A woodcut begins with a raised surface. The cutter removes the wood wherever the paper is to stay white. Each fine black line round a scale has to survive that cutting, standing just high enough to take the ink.",
       "The curved plate ends just above the foreleg. You can almost see one sheet sliding under the next. Dürer has worked out how to give his imaginary armour a serviceable joint."
     ],
     '43_10','Find the moving joints in a knight’s armour'],
    ['7_4','The instant the knife stops', 'Which of Abraham’s hands has the angel managed to stop?',
     [
       "The blade has reached Isaac’s throat. With his free hand Abraham is still forcing his son’s head back.",
       "From the left an angel catches the arm holding the knife. Three hands crowd into a space scarcely larger than Isaac’s head.",
       "The two movements meet in a grip. In a story about a voice calling out from heaven, Brunelleschi has made the interruption something Abraham can feel.",
       "Below them, a seated man bends over his foot and a donkey lowers its head. The line of the donkey’s back separates the urgency of the struggle from the stillness of the two servants.",
       "Brunelleschi made this bronze relief in a competition for the doors of the Florentine baptistery. His rival had the same story and the same cramped outline. Watch what happens to the gap between the angel’s arm and Abraham’s."
     ],
     'compare/7_4/8_8','Compare Ghiberti’s entry with Brunelleschi’s'],
    ['42_1','A little space under the pear tree', 'A whole working day in white shirts and bits of linen.',
     [
       "The whitest patch under this tree is quite low down in the picture. All round it are patches of much the same shape but different colours. The harvesters have brought their lunch out into the field.",
       "A little way up the slope a second patch of white catches the light. A person in a white shirt is still at work, bent almost double. Further on there’s another.",
       "What a lot you can tell about the progress of the meal from the position of a white shirt. At the right a back bends towards the food. Further back somebody has tilted a jug up for a drink.",
       "And on the left of the trunk one white sleeve has found its way behind a head. I hope its owner gets a good long sleep."
     ],
     'seasons','Follow the year through Bruegel’s landscapes'],
    ['44_1','A change of position', 'There’s a place from which Holbein’s ambassadors are almost impossible to see. From there the object at their feet looks perfectly ordinary.',
     [
       "Face the picture squarely first. The pattern in the paving tells you which way the floor runs. A long pale shape seems to float across it.",
       "Move slowly to the right until you’re looking almost along the surface. Somewhere along the way the pale streak gathers itself into a skull.",
       "This kind of distortion is called anamorphosis. Holbein has put two different viewing positions into a single painting. From one you can inspect the globes, books and musical instruments. From the other the skull makes sense and the two beautifully dressed men have become difficult to see.",
       "Face the picture squarely again. Can you still see the skull now you know what it is?",
       "A skull was a familiar reminder of mortality. Holbein gives that reminder a peculiar timing. It can arrive just as a visitor who has finished admiring the two men turns to leave."
     ],
     'measure','Try constructing a viewpoint with thread'],
    ['194_1','After the last line of prayer', 'How do you fit a story into a strip of parchment scarcely high enough for a person to stand up in?',
     [
       "The last line on the right runs into a little winged figure. Keep going down the page and there’s another line you can read almost as easily, although there isn’t a word in it.",
       "On the right, a trailing skirt stretches tight between two people who seem to be in a hurry to get away from one another. At the other end a woman bends low over a seated figure.",
       "Stand the seated figure up and there’s a good chance of putting a head among the prayers.",
       "The Metropolitan Museum counts about seven hundred pictures in the margins of this little book. A reader who knew every word of the prayers by heart could still meet a stranger at the foot of a page."
     ],
     'bookarts','Explore what changes when a book opens'],
    ['30_4','The missing elbow', 'It’s a magnificent sleeve. Where inside it is the arm?',
     [
       "Try continuing the stone ledge across the width of the picture. Quite a stretch of it is missing.",
       "Titian has put an elbow in the way.",
       "The stitching ought to help us locate the joint. The tailor isn’t co-operating.",
       "For years the sitter was thought to be the poet Ariosto. His identity remains uncertain. The painter was more forthcoming about his own. The National Gallery points out Titian’s initials on the parapet, just where the sleeve has left him room to sign.",
       "The elbow seems to rest on the very edge of the space we occupy. The man can keep his distance behind the stone and still give the impression of leaning out to meet us."
     ],
     'compare/30_4/32_7','Compare the space Andrea Odoni needs for his sleeve'],
    ['311_2','How often do you need an e?', 'Somebody in this workshop has to find a separate piece of metal for every letter on those pages.',
     [
       "There are four men at work behind the stacks of paper. Start with the two furthest away.",
       "They’re on opposite sides of a sloping case. A compositor picks out the pieces of type one at a time and assembles a line. Count the e’s in this paragraph for a small sample of the work.",
       "On the finished page a line reads from left to right. On the surface that prints it, the letters face backwards. The impression reverses them, just as a stamp leaves a readable word on an envelope.",
       "A single misplaced letter could be lifted out of a line of type and replaced. Correcting a word cut into a wooden block was a different order of work.",
       "In front, the man on the right holds a round pad in each hand to spread ink over the type. His neighbour handles the sheet in a hinged frame. The press brings paper and type together to transfer the ink.",
       "Jost Amman’s woodcut of the workshop could go through a press like this one. Changing a man’s hat in the picture would have been a much bigger job than replacing a letter in a line of type."
     ],
     'imprints','Investigate whose name reached the page'],
    ['48_1','The street in the goldsmith’s shop', 'There are three people at the counter. The shop has a rather larger audience.',
     [
       "At the right-hand end of the counter a little round mirror catches two men and a falcon. Behind them runs a street.",
       "The shelves are so full and the customers so close that it comes as a surprise to find a whole town at our backs. The glass bulges towards us, squeezing the buildings into the curve of its rim.",
       "For the benefit of a man coming along the street a goldsmith might choose a splendid piece of work to put in the window. The one thing these two men could hardly fail to notice as they passed would be a small, rapidly approaching likeness of themselves.",
       "The goldsmith has two delicate instruments within reach. With his balance he can detect minute differences in weight. With a slight turn of the mirror he could make two men disappear."
     ],
     'compare/12_1/48_1','Which mirror would you rather own?'],
    ['20_5','Where the stems go', 'One of these vessels is keeping a secret. The other nearly gives away the length of every stalk.',
     [
       "On the left the tall leaves disappear into the mouth of a decorated jar. There’s no telling how far down inside it they reach.",
       "The smaller glass on the right gives us a view of the stems all the way down to the water. A streak of reflected light cuts across the dark lines and makes the glass itself visible.",
       "The flowers painted on the curved sides of the jar repeat at regular intervals. Above them the living flowers lean out in different directions, each on a stem of its own.",
       "In the full view of the Portinari Altarpiece the flowers stand close to the newborn Christ lying on the ground. The bundle behind the vessels is a sheaf of grain.",
       "Bread made from grain had a particular significance for people standing at an altar for Mass. The humble objects at the front connect the stable in the story with the church in which the painting stood.",
       "The flowers easiest to overlook are the ones nobody has picked. Look on the ground in front of the two vessels."
     ],
     '20_4','Pull back to see the whole altarpiece'],
    ['43_6','The noise overhead', 'What could you hear above the din of sixteen hooves?',
     [
       "On the right a hand has pulled a bowstring taut. Farther left, a sword is at the top of its swing. Neither the twang of the string nor the blow of the blade has happened yet.",
       "One rider carries a pair of scales. The little pans have swung wide apart. Imagine the thin metallic clatter of that apparatus going full tilt across country.",
       "Above the riders an angel flies with wings outstretched. Down on the ground people have opened their mouths. In the narrow space between them Dürer has packed so much impending noise that it takes a moment to remember what a quiet business it is to turn the page of a book. This was one of the fifteen narrative woodcuts in the Apocalypse that Dürer published in 1498."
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
    ["149_2","149_1","150_2","Fit Elizabeth into a circle"],
    ["44_7","137_1","43_17","Whose coat of arms is on Dürer’s shield?"],
    ["42_6","42_7","66_7","Find the men bringing food to Saint Anthony"],
    ["0_1","1_2","11_2","Meet the two men kneeling on Mary’s carpet"],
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
    const fresh=pool.filter(id=>!ReadingRoom.visited('discover/'+id))
    const choices=fresh.length?fresh:pool.length?pool:ids.filter(id=>id!==exclude)
    location.hash='discover/'+choices[Math.floor(Math.random()*choices.length)]
  }
  function card([id,title]){
    return `<a href="#discover/${id}">${img(id)}<span>${title}</span><small>${label(W[id])}</small></a>`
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
    const unread=ReaderNav.readingFilter(filter.parentElement,ids.map(id=>'discover/'+id),refresh)
    function refresh(){
      const value=filter.value
      history.replaceState({...history.state,discoveryTheme:value},'')
      const matches=list.filter(row=>(!value||String(row[6])===value)&&unread.allows('discover/'+row[0]))
      $('.discoverGrid').innerHTML=matches.map(card).join('')
      unread.report(matches.length)
    }
    filter.value=history.state?.discoveryTheme||''
    filter.onchange=refresh
    refresh()
    $('#surprise').onclick=()=>surprise()
  }
  function render(key){
    const item=items.find(row=>row[0]===key)
    if(!item)return menu()
    const [id,title,prompt,reading,next,why,theme]=item
    const onward=beyondPair.get(id)
    const options=[[next,why],onward].filter(row=>row&&!ReadingRoom.visited(row[0]))
    if(!options.length){
      const fresh=items.filter(row=>row[0]!==id&&!ReadingRoom.visited('discover/'+row[0]))
      const other=fresh.find(row=>W[row[0]].a===W[id].a)||fresh.find(row=>row[6]===theme)
      if(other)options.push(['discover/'+other[0],other[1]])
    }
    if(!remaining.length)remaining=ids.slice()
    remaining=remaining.filter(x=>x!==id)
    save()
    main.innerHTML=`<section class="discover singleLook">
      <div class="walkActions">${link('discover','← All discoveries')}<button id="surprise">Surprise me →</button></div>
      <div class="lookPair"><div><h1>${title}</h1><p>${prompt}</p></div>
      <figure><button type="button" class="enlargeLook" aria-label="Enlarge picture" onclick="show('${id}')">${img(id)}</button>
      <figcaption>${label(W[id])} · ${link(id,W[id].title)} · ${objectFiles[id]?.[0]||W[id].year}
      ${W[id].credit.includes('|')?'<br>'+reproductionCredit(id):''}</figcaption></figure>
      <div class="discoveryText">${reading.map(text=>'<p>'+text+'</p>').join('')}
      ${id==='44_4'?'<div class="credit"><a href="https://www.metmuseum.org/art/collection/search/436658">The ring and the inscription · The Met ↗</a></div>':''}
      ${id==='48_1'?'<div class="credit"><a href="https://www.metmuseum.org/art/collection/search/459052">Who might the customers be? · The Met ↗</a></div>':''}
      ${id==='12_1'?'<div class="credit"><a href="https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait">The print in the shadow · National Gallery catalogue ↗</a></div>':''}
      ${['42_6','42_7'].includes(id)?'<div class="credit"><a href="https://feast-and-fast.fitzmuseum.cam.ac.uk/labels/the-thin-kitchen">The inscriptions on both kitchens · Fitzwilliam Museum ↗</a></div>':''}
      ${id==='43_8'?'<div class="credit"><a href="https://www.clevelandart.org/art/1993.9">How the news reached Dürer · Cleveland Museum of Art ↗</a></div>':''}
      ${id==='194_1'?'<div class="credit"><a href="https://www.metmuseum.org/art/collection/search/470309">Inside the queen’s book · The Met ↗</a></div>':''}
      <div class="walkActions">${options.map(([url,text])=>link(url,text+' →')).join('')}${link(id,'Artwork, sources and notes →')}</div></div></div></section>`
    $('#surprise').onclick=()=>surprise(id)
  }
  const titleFor=key=>items.find(row=>'discover/'+row[0]===key)?.[1]
  return {render,titleFor,items}
})()
