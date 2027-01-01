// Reader-facing routes and presentation. Essay photographs supplement existing catalogue records.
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
    <a href="#trails">Visual trails <span>Follow a detail through five works →</span></a>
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
      ["A visitor on a sunbeam", "47_2", "discover/47_2"],
      ["Two pins and a length of linen", "47_1", "discover/47_1"],
      ["A conversation round a corner", "6_12", "discover/6_12"],
      ["A goblet with two tops", "138_3", "discover/138_3"],
      ["Who brought the bathwater?", "154_2", "discover/154_2"],
      ["The horse that needs to turn", "15_1", "discover/15_1"],
      ["A fourth head among the shepherds", "25_4", "discover/25_4"],
      ["How many dinners in one fish?", "42_4", "discover/42_4"],
      ["A street that fits on a stage", "169_3", "discover/169_3"],
      ["A curl cut in stone", "176_3", "discover/176_3"]],
    5:[['Visitors in the mirror','12_1','12_1'],['A blue sleeve','30_4','30_4'],['A goddess comes ashore','17_13','17_13'],
      ["A storm across the river", "29_3", "29_3"],
      ["A dome for Florence", "7_1", "7_1"],
      ["Jeremiah up close", "6_16", "6_16"],
      ["The weight of a body", "13_1", "13_1"],
      ["David after the fight", "9_1", "9_1"],
      ["A painter at the spinet", "73_1", "73_1"],
      ["Night falls on the flock", "82_1", "82_1"],
      ["Climbing the Louvre by daylight", "164_2", "164_2"],
      ["A skull on a shield", "43_17", "43_17"],
      ["A boat on the Neckar", "70_2", "70_2"],
      ["The midwife’s hands", "144_2", "144_2"],
      ["An archangel weighs a soul", "173_4", "173_4"],
      ["How to build a monster", "135_1", "135_1"],
      ["The terrace by the water", "18_10", "18_10"],
      ["Asleep against the tomb", "14_1", "14_1"]],
    10:[['A village on ice','42_25','guide/snow'],['The face in the crowd','17_5','guide/crowds'],['An uneasy truce','43_1','guide/animals'],
      ["A portrait in your pocket", "146_1", "guide/miniatures"],
      ["Where to seat Judas", "5_2", "guide/supper"],
      ["Who’s steering the horse?", "23_4", "guide/horses"],
      ["How to keep a flower", "20_5", "guide/flowers"],
      ["Three ways for an angel to arrive", "3_1", "guide/angels"],
      ["A city worth living in", "4_10", "guide/city"],
      ["A throne for the Virgin", "0_1", "guide/thrones"],
      ["How heavy is a dead man?", "16_8", "guide/weight"],
      ["A fly and a missing face", "149_2", "guide/artifice"],
      ["Across an empty square", "24_1", "guide/square"],
      ["The instant before impact", "15_6", "guide/war"],
      ["Is she expecting a child?", "14_9", "guide/secrets"],
      ["Making the impossible work", "43_18", "guide/oddities"],
      ["From a capital A to a human body", "43_31", "guide/drawing"],
      ["How long can you hold that pose?", "165_4", "guide/stone"]],
    20:[['Who else is in the room?','12_1','discover/12_1','guide/glass','compare/12_1/48_1'],['The working year','42_23','guide/harvest','42_25','compare/42_1/42_25'],['Reading a portrait','44_4','discover/44_4','guide/faces','30_4'],
      ["The price of gold", "50_2", "discover/50_2", "guide/money", "compare/12_1/48_1"],
      ["Painting yourself at work", "68_1", "discover/68_1", "guide/self", "155_2"],
      ["How to look prosperous", "32_7", "discover/32_7", "guide/dress", "compare/30_4/32_7"],
      ["Finding shelter", "49_1", "discover/49_1", "guide/earth", "compare/18_11/18_2"],
      ["A room inside a wall", "10_7", "discover/10_7", "guide/columns", "28_2"],
      ["Death calls on a knight", "44_7", "discover/44_7", "guide/death", "43_6"],
      ["A forest upstairs at Hardwick", "168_1", "discover/168_1", "guide/buildings", "compare/167_2/168_2"],
      ["When the tools lie idle", "43_38", "discover/43_38", "guide/tools", "43_11"],
      ["Who gets a share of supper?", "33_13", "discover/33_13", "42_6", "compare/213_2/42_7"],
      ["A mourner turns his head", "142_1", "discover/142_1", "6_14", "compare/142_2/142_4"],
      ["Saint George on horseback", "137_2", "discover/137_2", "157_1", "compare/137_2/138_2"],
      ["A hand held out", "162_2", "discover/162_2", "guide/touch", "157_3"],
      ["Insects among the letters", "154_1", "discover/154_1", "198_1", "compare/194_1/198_2"],
      ["A child on the road", "1_3", "discover/1_3", "guide/journeys", "135_2"],
      ["Can you recognise a queen?", "150_2", "discover/150_2", "149_1", "compare/150_2/153_1"]],
    45:[['A season with Bruegel','42_25','guide/snow','a42','compare/42_1/42_25'],['The printmaker’s eye','43_1','guide/animals','a43','compare/43_11/43_13'],['Looking with Leonardo','22_100','guide/light','a22','compare/22_10/22_102'],
      ["Giotto and the gestures of grief", "2_7", "guide/grief", "a2", "compare/16_8/2_7"],
      ["Botticelli’s restless air", "17_12", "guide/wind", "a17", "compare/17_12/17_14"],
      ["Into the woods with Uccello", "15_7", "guide/woods", "a15", "compare/15_2/15_7"],
      ["Michelangelo’s readers and their hands", "27_5", "guide/books", "a27", "compare/27_4/27_5"],
      ["Titian takes flight", "30_7", "guide/flight", "a30", "compare/30_7/30_9"],
      ["The far side of Bosch’s garden", "21_3", "guide/heaven", "a21", "compare/21_3/21_5"],
      ["Duccio leaves the shore", "1_1", "guide/water", "a1", "compare/1_1/1_9"],
      ["Ghiberti and the knife above Isaac", "8_8", "guide/danger", "a8", "compare/7_4/8_8"],
      ["Masaccio puts three moments on one wall", "10_3", "guide/time", "a10", "compare/10_3/10_5"],
      ["Keeping watch with Mantegna", "16_2", "guide/sleep", "a16", "compare/16_2/2_6"],
      ["Donatello’s two Davids", "9_8", "guide/heroes", "a9", "compare/9_8/9_1"],
      ["The Limbourg brothers at the duke’s table", "83_2", "guide/food", "a83", "compare/83_1/83_2"],
      ["Jean Fouquet at the French court", "155_1", "guide/kings", "a155", "compare/155_1/158_2"],
      ["The Portinari family and Hugo van der Goes", "20_4", "guide/patrons", "a20", "compare/20_1/20_4"],
      ["Pietro Lorenzetti and the father next door", "5_9", "guide/birth", "a5", "compare/5_9/81_1"]]
  }
  function trailLink(time,n,step,text){
    const route=walks[time][n][step+2]
    return `<a data-journey="${time}/${n}/${step}" href="#${route}">${text}</a>`
  }
  function wander(t){
    const time=Object.hasOwn(walks,t)?t:'10'
    // Put the latest additions first without renumbering journeys in browser history.
    const cards=walks[time].map(([name,id],n)=>trailLink(time,n,0,`<div class="roomCard">${img(id,'')}<small>${artist(W[id]).title}</small><h3>${name} →</h3></div>`))
    main.innerHTML=`<section class="wander"><small>Time to look</small><h1>Take a wander</h1><p>Choose one of ${Object.values(walks).flat().length} walks through the collection. The times are approximate. Linger as long as you like.</p>
      <div class="times">${Object.keys(walks).map(k=>`<a href="#wander/${k}" ${time===k?'aria-current="page"':''}>${k} min</a>`).join('')}</div>
      <h2>${({2:'One detail to notice',5:'Spend time with a work',10:'Three pictures, one idea',20:'Three short stops',45:'A guide, an essay and a comparison'})[time]}</h2>
      <div class="roomCards">${cards.slice(9).concat(cards.slice(0,9)).join('')}</div></section>`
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
    ['22_100',[34,15,32,46],'Where do the edges of the room lead?','An opening in the back wall','Follow the lines of the ceiling towards the light. The head of Christ sits just where the architecture directs our attention.'],
    ["359_1", [16, 9, 56, 58], "What have we interrupted?", "A spoonful of beans", "His mouth is open and the beans are halfway there. Only his eyes have had time to register our arrival. Even his other hand stays on the bread."],
    ["48_2", [32, 73, 32, 19], "Would you brush it away?", "A fly on the ledge", "The painted fly has landed on the strip of wood separating us from the monk. For a moment it seems to have got into the gallery."],
    ["219_1", [24, 39, 58, 61], "Whose turn is it?", "A game of chess", "One sister has her fingers on a piece. Across the board another raises a hand, as if she has something to say about the move. The smallest girl seems delighted."],
    ["355_1", [12, 10, 73, 52], "What would you pick first?", "An emperor made of fruit", "Try taking the pear out of the middle. It leaves quite a hole in Rudolf’s face, though the cheeks would still make a good pair of apples."],
    ["352_1", [71, 44, 29, 53], "What are these men running towards?", "Whales on the beach", "Beyond the fence lie three stranded whales. The men give us a way of measuring the nearest one. Imagine lining them up along its flank."],
    ["14_4", [16, 3, 72, 58], "What hangs from the shell?", "An egg above the Virgin", "The thread is so fine that the egg seems to float. Drop an imaginary line from its tip and see whose head it reaches first."],
    ["316_2", [4, 2, 65, 50], "How much furniture will fit inside a letter?", "A bed in an illuminated initial", "The curve of the letter gathers the visitors round Mary’s bed. At the right the scribe has already begun the next few letters."],
    ["280_2", [5, 61, 49, 39], "Who is sleeping through the visit?", "A dog on the tiles", "The little dog has found a place just clear of the trailing dress. Higher up, the visitors have to negotiate a much busier stretch of floor."],
    ["287_2", [42, 11, 58, 72], "What is the painter showing us on his canvas?", "A piece of paper", "Mor has pinned a sheet to the expanse of canvas beside him. The painted edge of the paper gives that remarkably empty surface a depth of its own."],
    ["238_2", [19, 36, 68, 43], "Which animal has ended up on its back?", "The dragon under the horse", "Start at the hoof and follow the second creature along the lower curve of the carving. Saint George’s opponent has barely enough room to turn over."],
    ["25_3", [33, 42, 36, 57], "Who has a whole side of the table to himself?", "Judas at supper", "The other diners sit shoulder to shoulder. Judas could stretch out both arms on his side, yet he leans in towards Christ."],
    ["354_1", [24, 45, 57, 49], "Where can you sign a drawing of your own hand?", "A name beneath the palm", "Goltzius used the narrow strip of paper left free by the lifted palm. His drawing hand had to do two jobs here."],
    ["198_2", [4, 0, 92, 30], "How many legs can you untangle?", "Two insects above a line of writing", "Follow one leg all the way back to its owner. Where the insects meet, their fine strokes could almost belong to the pen that wrote the line below."],
    ["7_4", [10, 48, 39, 43], "What could be more pressing than a sacrifice?", "A servant tending to his foot", "While Abraham raises the knife, a servant bends over his own foot. The two men seem to have quite different notions of an emergency."],
    ["213_2", [43, 31, 40, 46], "What has already been washed and folded?", "Table linen in the kitchen", "The square edges of the linen stand out among the lumps and bumps of the food. Farther back, a meal is already under way."],
    ["355_2", [15, 12, 76, 58], "Where does the bark turn into skin?", "Winter in profile", "Follow the broken edge of the trunk down past the eye. A projecting stump makes a nose and a split in the wood gives the old man a mouth."],
    ["281_1", [69, 2, 31, 64], "Which room has the angel walked into?", "A bedchamber", "The red curtains have been pulled apart far enough to show the pillow. Mary receives her astonishing visitor within a few steps of where she sleeps."],
    ["43_13", [19, 24, 80, 73], "Would you step over this animal?", "Jerome’s lion", "The lion occupies the floor between us and the scholar. The dog has settled down beside it, which is some reassurance."],
    ["263_1", [8, 7, 61, 72], "How do you cross the courtyard without going downstairs?", "A gallery over an arch", "Look underneath the row of windows. The floor is carried across the gap high enough to leave a way through at ground level."],
    ["211_1", [21, 23, 57, 47], "What is the boy trying to get out?", "A thorn in his foot", "He has brought one foot right up onto the opposite knee. His head bends so far forward that we get a better view of his hair than of his face."],
    ["14_7", [22, 16, 64, 45], "Is that a cloud or a pair of wings?", "The dove at the baptism", "Piero gives the bird the same long, pale shape as the clouds beyond it. Its position just above Christ’s head helps us pick it out."],
    ["226_2", [6, 46, 54, 39], "What does this shop sell?", "Shoes on the counter", "The shoes are lined up in profile. Several pairs would fit in the space taken up by the customer’s cloak. Mark’s errand here begins with a perfectly ordinary need for a repair."],
    ["352_2", [15, 31, 52, 56], "Where do the folds get smaller?", "A ruff behind an ear", "At the back of Beck’s neck you can follow the inside of each loop. Under his chin the same strip of linen looks crimped into a much tighter space."],
    ["48_1", [62, 62, 37, 32], "Who is outside the shop?", "Two men in a convex mirror", "A little round mirror at the edge of the counter catches the street behind us. The two men have a view into the shop much like ours."],
    ["311_1", [2, 2, 66, 78], "Who gets the window seat?", "A cutter of woodblocks", "The cutter needs daylight on the little patch of wood beneath his hand. The window occupies almost as much of this print as the man."],
    ["214_1", [26, 17, 54, 72], "How much sky would there have been here?", "A gap in the Roman baths", "The surviving walls rise on either side of a patch of open sky. Try joining the broken arches overhead and watch the daylight disappear."],
    ["331_1", [0, 17, 76, 53], "What is still dangling over the side?", "A fishing net", "The fisherman has his gear out when Peter gets into trouble. Look at the different reasons the men have for reaching down towards the water."],
    ["15_2", [0, 45, 61, 49], "Who has the dragon on a lead?", "The princess and her captive", "A remarkably thin line runs from the princess’s hand to the dragon. On the other side of the picture George has brought a lance to the encounter."],
    ["234_2", [7, 4, 91, 45], "What are the two hands holding between them?", "A rose in stone", "The tiny flower that gives the statue its name is easy to overlook. Follow the child’s reaching arm until it meets Mary’s fingers."],
    ["199_1", [15, 54, 75, 45], "Which end of this fruit is resting on the page?", "A pear on its side", "The stalk turns upwards and catches among the stems. Below the fruit, a faint shadow gives the paper a flat surface for the pear to rest on."],
    ["7_1", [39, 0, 26, 46], "What joins the white ribs at the top?", "The lantern of Florence Cathedral", "Follow the pale strips up the red tiles. Just where they draw together, another little building begins, with a roof of its own."],
    ["247_1", [9, 3, 86, 63], "How heavy is a head?", "A face propped on a hand", "The fingers press into the cheek. Cover them with a thumb and the whole tilt of the head becomes rather difficult to account for."],
    ["307_1", [54, 19, 46, 80], "Who needs to watch his step?", "A soldier and a dog", "The dog is almost under the soldier’s boot. There’s plenty of clear space above the men for their weapons and precious little below for a small animal."],
    ["47_2", [2, 4, 47, 91], "How close can the couple get to Mary?", "An open door in a triptych", "The kneeling couple are painted on a separate wing. An open door offers them a way into the next panel, across the physical join in the wood."],
    ["216_1", [29, 36, 69, 64], "Where is the elbow?", "A striped sleeve", "The stripes crowd together on the inside of the bend and spread apart on the outside. You can follow the arm all the way to the wrist by the stripes alone."],
    ["241_1", [0, 0, 48, 59], "How many times does the same figure appear?", "The first days of Creation", "Read across the upper row. A fresh compartment gives the Creator room to begin again, with a change of gesture to tell us that time has passed."],
    ["212_1", [0, 5, 61, 76], "Can you see a way out of the market?", "A road beyond the meat stall", "Look between the hanging cuts of meat. There’s just enough space to see the road beyond, where a small act of charity is taking place."],
    ["68_1", [0, 25, 52, 58], "Whose hand is making this mark?", "The painter inside her own portrait", "Catharina van Hemessen shows herself touching a brush to the canvas. The hand we see at work is itself the work of that very hand."],
    ["188_1", [8, 7, 36, 47], "How often does the flower repeat?", "A lattice of yellow flowers", "Pick one bloom and trace the dark lines enclosing it. The next flower has its own little compartment of glass, and a slightly different outline."],
    ["288_1", [3, 44, 63, 56], "How many more people could stand here?", "A patch of dry rock", "In the Flood, the ledge has become a precious piece of ground. Count the hands reaching up to it as well as the people who have found a foothold."],
    ["24_1", [35, 51, 26, 39], "What is changing hands?", "The keys of heaven", "Christ stands and Peter kneels. Between them the long keys hang down against the paving, where their outlines are easy to read from a distance."],
    ["205_1", [0, 39, 68, 58], "Whose arm lies across Christ?", "A grey sleeve in the Lamentation", "The sleeve leads back to the woman supporting him. Follow it in the other direction and her hand comes to rest against his bare body."],
    ["200_2", [11, 29, 76, 60], "Which visitor is dressed in red?", "Christ appearing to his mother", "The red figure stands just inside a room with a view through to daylight. Mary has to lift her eyes from the level of her knees to meet his."],
    ["67_1", [14, 32, 53, 45], "How do you draw a round belly with straight strokes?", "The flank of a cow", "The marks change direction and bunch together where the animal’s side turns away from the light. Step back and the individual strokes disappear into the hide."],
    ["221_1", [33, 56, 66, 43], "What has the writer just taken off?", "Morigia’s spectacles", "He still has the pen in his writing hand. In the other, a pair of lenses catches enough light to give us a glimpse of the windows in the room."],
    ["5_9", [0, 39, 33, 57], "Who is waiting in the next room?", "Joachim outside the birth chamber", "A visitor has come to speak to the seated father. We can see through the wall to the newborn Mary and the women attending her mother. Joachim can’t."],
    ["359_2", [47, 37, 47, 61], "Which way is this man facing?", "A butcher on his knees", "The white apron is tied behind him, with a knot just above his waist. Carracci gives us a view past the kneeling man into the shop, under the meat hanging from the rail."],
    ["202_1", [5, 7, 63, 67], "Which branches are made of metal?", "A lamp between olive trees", "The curving arms of the lamp rise in an orderly fan against the blue. On either side the olive branches take a more wandering route to the top of the page."],
    ["286_2", [11, 21, 56, 61], "Which saint has pulled up a chair to paint?", "Luke at his easel", "Luke has made himself comfortable for a long sitting. His arm reaches across the gap to the picture while the rest of him stays firmly planted in the chair."],
    ["50_2", [23, 37, 55, 42], "Which has claimed the reader’s attention, the book or the scales?", "The moneylender’s balance", "The woman has a finger on the page but her eyes have strayed towards the weighing. A few inches of tabletop separate two quite different demands on her attention."],
    ["191_1", [16, 10, 65, 51], "How has she kept her hair off her face?", "Marie’s hair beneath a circlet", "The hair is arranged in two neat rolls beside the cheeks. The sculptor has given each a pattern of tiny incisions quite unlike the smooth band across her forehead."],
    ["213_1", [15, 35, 46, 64], "Where will they put all those fish?", "A catch at the water’s edge", "Two people bend over the catch with barely room to work. Farther along the bank a cart and horses are ready to carry a good deal of fish away."],
    ["83_2", [27, 29, 70, 70], "Who gets to sit down at this party?", "The Duke of Berry at table", "Look for the man in blue with a great round screen behind his head. The people standing round his table have come to pay their respects at New Year."],
    ["209_1", [24, 14, 54, 43], "How far apart would you put his feet?", "Pan on the move", "The vessels spread his arms wide. Below the waist the bronze narrows to two surprisingly slender legs, one already well ahead of the other."],
    ["204_2", [22, 1, 56, 67], "Which way up does this tree grow?", "A tree on a plate", "Its trunk starts near the centre and the crown points out towards the rim. Turn the dish a quarter of a turn and another tree takes its place."],
    ["218_1", [4, 6, 67, 76], "Can he get away with his clothes intact?", "Joseph escaping Potiphar’s wife", "Joseph’s legs are carrying him out of reach. His garment still stretches back to the seated woman, who will keep it as evidence against him."],
    ["234_1", [21, 18, 56, 67], "How many different ways can you make a stripe?", "The interior of Santa Maria della Spina", "The bands of stone run straight across the wall. At the arches the dark and light pieces turn like the spokes of a wheel."],
    ["16_8", [12, 53, 77, 47], "Where are we standing in relation to the body?", "At the foot of the slab", "The soles of Christ’s feet almost touch the lower edge. To reach his face our eyes have to travel the entire length of his body."],
    ["208_1", [19, 39, 61, 34], "What is happening below the portrait?", "The attack on Giuliano de’ Medici", "The medal has room for a whole crowd beneath one man’s head. The tiny figures show the attack in Florence Cathedral in which Giuliano was killed."],
    ["314_2", [11, 13, 81, 40], "Who is supposed to read this book?", "Francis holds the page out to us", "The red letters face the congregation. Francis’s thumb comes round the bottom of the page to keep the book open at just the place he wants us to see."],
    ["23_2", [34, 18, 52, 32], "What makes the triangle beside his waist?", "David’s arm akimbo", "The hand on the hip leaves an opening right through the bronze. Walk round the sculpture and the shape of that triangle will change with every step."],
    ["357_1", [38, 58, 35, 41], "What might the visitor trip over?", "A basket beside the reading desk", "The cloth spills out over the rim into the space between Gabriel and Mary. It’s a small reminder of the work going on here before the angel arrived."],
    ["287_1", [33, 21, 67, 60], "Who gets all that room to one side?", "Mary Tudor’s chair", "Mary sits well to the left. The patterned upholstery continues beyond her shoulder, and the arm of the chair reaches towards us beside her hand."],
    ["217_1", [39, 3, 61, 78], "Where will the roofs meet?", "An imaginary street", "The cornices on the right slope down towards the far end of the street. Across the road a shorter run of buildings points towards much the same spot."],
    ["195_1", [29, 34, 56, 59], "What interrupts the story carved in ivory?", "A lock on a casket", "A little metal square occupies the space where you might expect another figure. To follow the story you have to read past the fittings that make the box useful."],
    ["4_10", [20, 53, 48, 37], "What can people do in a well-governed street?", "Dance in public", "The dancers have enough open pavement to form a chain. Elsewhere in Lorenzetti’s city, traders and laden animals have to find their own ways through the traffic."],
    ["281_2", [0, 5, 47, 66], "Who has looked up from his reading?", "Joseph with the Holy Family", "Joseph’s writing is still in front of him. A slight turn of his head brings his gaze across to the child occupying Mary’s lap."],
    ["5_2", [0, 43, 27, 55], "Who is working while the apostles eat?", "The kitchen at the Last Supper", "At the edge of the supper room Lorenzetti lets us see into the service quarters. Follow the dishes back from the table and there’s a whole second scene to explore."],
    ["243_2", [0, 41, 72, 58], "Where is the newborn child?", "A bed at the Nativity", "The great red bed takes up so much room that the baby is easily missed. Look up by the pillow, where Mary has drawn her child right up to her cheek."],
    ["189_2", [22, 0, 56, 61], "How do you fit a crowd into a point?", "The top of York’s Great East Window", "At the bottom the stonework allows for regular rows. Higher up it branches into smaller openings, each with its own patch of coloured glass."],
    ["336_2", [19, 21, 61, 50], "Which hand has the world in it?", "Christ blessing", "One hand is raised in blessing. The other supports a globe so pale that its curve almost disappears against the folds of the robe."],
    ["18_8", [0, 10, 48, 53], "Who has been left to graze?", "A donkey below the town", "Bellini has tucked the animal into a strip of ground between Francis’s rocky retreat and the distant buildings. It takes a little searching to find it again."],
    ["200_1", [0, 51, 45, 49], "What is growing at the wedding?", "A plant in a pot", "Down at the left of the feast at Cana a small plant has its own patch of floor. Compare the size of its pot with the great vessels waiting for water."],
    ["203_1", [0, 1, 73, 51], "What are the lions facing?", "A pomegranate as big as a lion", "A pair of animals flank the fruit. The weaver has made the pomegranate large enough to hold its ground each time the pattern repeats across the cloth."],
    ["25_1", [59, 49, 37, 50], "Who needs a bath?", "Water for the newborn Mary", "A woman bends forward to pour water into the basin. Follow the arc of the stream down, then look to the left for the small person it’s intended for."],
    ["220_1", [3, 43, 65, 55], "What almost disappears against the dress?", "The stem in Catherine’s hand", "Two fingers rest along the neckline. Between them and the dark background it takes a moment to distinguish the slender stem of her palm, an emblem of martyrdom."],
    ["314_1", [34, 7, 47, 72], "Whose job is it to take the weight?", "Men lowering Christ from the cross", "One man has climbed high enough to gather up the legs. Another takes the upper body against his own. Imagine either of them letting go."],
    ["73_1", [50, 0, 49, 43], "What other profession is hidden in the shadows?", "An easel behind the musician", "Lavinia Fontana presents herself at a keyboard. Look past her head and the equipment of her trade is waiting for her at the back of the room."],
    ["356_2", [0, 0, 49, 69], "Who is answering the door?", "Joseph at the Nativity", "While Mary bends towards the light around the child, Joseph has gone to the dark edge of the room. Someone outside would like to come in."],
    ["210_1", [34, 17, 49, 60], "How well would this animal manage on land?", "A sea monster in bronze", "The forelimbs spread flat against the surface. The head strains upwards while the tail curls back, as if the creature had just been deposited on the beach."],
    ["64_2", [39, 58, 40, 37], "Why has the artist drawn an extra foot?", "A second attempt at a spur", "The spare foot gives the artist room to try the angle of the ankle and the fitting at the heel again, without redrawing the seated figure."],
    ["333_2", [8, 46, 84, 53], "Where does the robe finish and the floor begin?", "Saint Baldiri’s hem", "Both the cloth and the pavement are covered in pattern. Look for the point where the straight lines of the tiles vanish under the curved edge of the garment."],
    ["199_2", [1, 0, 98, 39], "What are the birds supervising?", "A lesson in lettering", "Beneath the birds, circles and ruled lines show how to construct a letter. The heavy black f lets us see what all that fine scaffolding is for."],
    ["29_3", [0, 38, 44, 61], "Who is watching from the riverbank?", "The man in Giorgione’s Tempest", "He stands with a long staff on one side of the water. Across the gap a woman nurses a child. Whether the two know each other is an open question."],
    ["215_2", [14, 60, 65, 40], "Is the lettering safe from the harvest?", "A scythe at the edge of Summer", "Follow the long shaft down to the border. The reaper has swung his blade into the narrow strip set aside for the words."],
    ["229_2", [11, 36, 77, 43], "Who drew the curtains back?", "Attendants at a cardinal’s tomb", "A figure at either end holds the curtains apart. Between them Cardinal Guillaume de Braye lies in full view of anyone passing through the church."],
    ["22_10", [32, 38, 64, 43], "Where does the finger point?", "The angel in the Louvre’s Virgin of the Rocks", "Follow the finger across the gap to the kneeling child on the left. The angel looks out towards us, as though checking that we have followed the direction."],
    ["219_2", [41, 53, 56, 47], "What is she keeping open with one hand?", "Lucia Anguissola’s book", "One hand marks the place in a little book. The other rises to Lucia’s chest. Try copying the two gestures and see how much room they leave for the pages to turn."]
  ]
  function crop(id,box,label){
    const [x,y,w,h]=box,[width,height]=W[id].size||artworkSize[id]
    return `<span class="fragment" style="aspect-ratio:${width*w}/${height*h}"><img alt="${htmlText(label)}" loading="lazy" src="${W[id].path||id+'.webp'}" style="width:${10000/w}%;left:-${100*x/w}%;top:-${100*y/h}%"></span>`
  }
  function detailGame(key){
    const n=Math.max(0,details.findIndex(d=>d[0]===key))
    const [id,box,question,label,why]=details[n]
    const next=(n+1)%details.length
    const go=link('details/'+details[next][0],next?'Another detail →':'Back to the first detail →')
    const [width,height]=W[id].size||artworkSize[id]
    const aspect=width*box[2]/(height*box[3])
    const jump=`<label>Jump to <select aria-label="Jump to detail">${details.map(([work],i)=>`<option value="${work}" ${i===n?'selected':''}>${i+1}</option>`).join('')}</select></label>`
    main.innerHTML=`<section class="detailGame"><div class="row" style="justify-content:space-between;margin-block:0"><small>Guess the detail · ${n+1} of ${details.length}</small>${jump}</div>
      <h1>${question}</h1><div class="mystery" style="max-width:min(100%,610px,${Math.min(65,57*aspect)}vh)">${crop(id,box,'A detail from a work in the collection')}</div>
      <div class="row"><button class="solid">Reveal the picture</button>${go}</div></section>`
    $('.detailGame select').onchange=e=>{location.hash='details/'+e.target.value}
    $('.detailGame button').onclick=()=>{
      ReadingRoom.seen(id)
      $('.mystery + .row').remove()
      $('.mystery').outerHTML=`<div class="answer"><div>${figure(id,true)}</div><article><h2 tabindex="-1">${label}</h2><p>${why}</p><button type="button" class="cropButton" style="max-width:340px" aria-label="View this detail in the full picture" onclick="PictureViewer.works(['${id}'],false,[${box}])">${crop(id,box,label)}</button><div class="row">${link(id,'Explore the work →')} ${go}</div></article></div>`
      $('.answer h2').focus({preventScroll:true})
      $('.answer').scrollIntoView({block:'start'})
    }
  }
  // Revisit a detail when the complete composition has already been shown.
  function closeup(id,box,text){
    return `<figure class="closeStudy"><button class="cropButton" onclick="PictureViewer.works(['${id}'],false,[${box}])" aria-label="View all of ${htmlText(W[id].title)}">${crop(id,box,text)}</button>
      <figcaption>${text} · ${link(id,W[id].title)}<br>Detail · Select to see the full work</figcaption><aside class="credit">${reproductionCredit(id)}</aside></figure>`
  }
  function recall(id){
    return `<button class="recall" onclick="show('${id}')">View ${W[id].title} again</button>`
  }
  // Independent photographs for essays whose catalogue records link to external images.
  const essayPhotos={
  "supper": [
    "74_1",
    2050,
    673,
    "Sailko",
    "by",
    "Nelli’s Last Supper in Santa Maria Novella",
    "A long white cloth runs the length of the table, with Judas seated on the near side.",
    "Plautilla_nelli%2C_ultima_cena%2C_1560_ca.%2C_da_s._caterina_al_cafaggio%2C_01.jpg"
  ],
  "table": [
    "74_1",
    1646,
    1960,
    "Sailko",
    "by",
    "The hands above the table · detail",
    "Three diners lean towards one another over bread and plates.",
    "Plautilla_nelli%2C_ultima_cena%2C_1560_ca.%2C_da_s._caterina_al_cafaggio%2C_03.jpg"
  ],
  "bishop": [
    "170_1",
    1071,
    1540,
    "Museu Nacional Grão Vasco via Google Arts & Culture",
    "pd",
    "Bishop Miguel da Silva · detail only",
    "The donor in green looks upwards past a shoulder in the foreground.",
    "D._Miguel_da_Silva_%28pormenor_de_Cristo_em_Casa_de_Marta%2C_1535-40%2C_Gaspar_Vaz_-_MNGV%29.png"
  ],
  "library": [
    "171_1",
    1480,
    1253,
    "KU Leuven. EuroPhot. GD018671",
    "pd",
    "San Marco library · historic glass slide",
    "Two rows of columns converge on the far doorway, with desks between them.",
    "Firenze._Convento_di_San_Marco_Bibliotheek%2C_GD018671.jpg"
  ],
  "courtyard": [
    "171_2",
    1480,
    996,
    "Julian Lupyan",
    "zero",
    "Palazzo Medici · looking up from the courtyard",
    "Paired windows rise above the arches, half in shade.",
    "Palazzo_Medici_Riccardi%2C_Inner_Fa%C3%A7ade%2C_Florence%2C_Italy.jpg"
  ],
  "bruni": [
    "174_1",
    931,
    1540,
    "Armin Kleiner",
    "sa",
    "Leonardo Bruni’s tomb · Santa Croce",
    "An arch and a roundel rise above the reclining chancellor and the inscription.",
    "Bernardo_Rossellino%2C_Monumental_tomb_for_Leonardo_Bruni%2C_1445-50%2C_Santa_Croce%2C_Florence.jpg"
  ],
  "marsuppini": [
    "175_1",
    864,
    1540,
    "Armin Kleiner",
    "sa",
    "Carlo Marsuppini’s tomb · Santa Croce",
    "A high canopy frames the tomb, with two small figures flanking the sarcophagus.",
    "Desiderio_da_Settignano%2C_Memorial_Tomb_for_Carlo_Marsuppini%2C_1453-55%2C_Santa_Croce%2C_Florence.jpg"
  ]
}
  function enlargeEssay(key,box){
    const [id,,,,,title,alt]=essayPhotos[key]
    ReadingRoom.seen(id)
    PictureViewer.open([{title,alt,box,src:'plates/essays/'+key+'.webp'}])
  }
  function essayPhoto(key,box,caption,existing){
    const [id,width,height,author,terms,title,alt,file]=essayPhotos[key]
    const licence={
      pd:'Public domain',
      by:sourceLink('https://creativecommons.org/licenses/by/3.0/','CC BY 3.0'),
      sa:sourceLink('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0'),
      zero:sourceLink('https://creativecommons.org/publicdomain/zero/1.0/','CC0')
    }[terms]
    const src='plates/essays/'+key+'.webp'
    const [x,y,w,h]=box||[0,0,100,100]
    const image=box
      ? `<span class="fragment" style="aspect-ratio:${width*w}/${height*h}"><img alt="${caption}" loading="lazy" src="${src}" style="width:${10000/w}%;left:-${100*x/w}%;top:-${100*y/h}%"></span>`
      : `<img src="${src}" width="${width}" height="${height}" alt="${alt}" loading="${existing?.closest('.split')?'eager':'lazy'}">`
    const credit=sourceLink('https://commons.wikimedia.org/wiki/File:'+file,author)
    const button=`<button type="button" class="openPlate${box?' cropButton':''}" style="display:block;width:100%;border:0;padding:0;cursor:zoom-in" onclick="Explore.enlargeEssay('${key}',${JSON.stringify(box||null)})" aria-label="Enlarge photograph · ${title}">${image}</button>`
    const info=`<aside class="credit">${credit} · ${box?'Cropped detail':'Resized'} · ${licence} · ${sourceLink(W[id].rights,key==='bishop'?'Complete painting at source':'View at source')}</aside>`
    if(existing){
      existing.querySelector('.viewWork').outerHTML=button
      existing.querySelector('figcaption').insertAdjacentHTML('afterbegin',(caption||title)+'<br>')
      existing.querySelector('.credit').outerHTML=info
      return
    }
    return `<figure class="${box?'closeStudy':'plate'}">${button}<figcaption>${caption||title}<br>${link(id,W[id].title)}</figcaption>${info}</figure>`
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
    const opening={a74:'supper',a170:'bishop',a171:'library',a174:'bruni',a175:'marsuppini'}[page]
    if(opening){
      const lead=main.querySelector('.detailPage>.split>figure.plate')
      if(lead?.querySelector('.viewWork'))essayPhoto(opening,null,null,lead)
      const insert=(prefix,key,box,label)=>{
        const plate=section(prefix)?.querySelector('a.viewWork')?.closest('figure')
        if(plate)essayPhoto(key,box,label,plate)
      }
      if(page==='a74')insert('Who eats when','table')
      if(page==='a170')insert('The bishop at the table','bishop',[12,3,75,60],'The bishop’s gaze · detail of the donor portrait')
      if(page==='a171'){
        insert('The room seen','library',[24,7,53,82],'A view down the library · slide detail')
        insert('How many arches','courtyard')
      }
      if(page==='a174'){
        place('The book in',1,essayPhoto('bruni',[21,58,58,30],'The book, the bier and the inscription'))
        place('Across the nave',1,essayPhoto('bruni',[13,15,72,38],'The arch above Bruni'),essayPhoto('marsuppini',[16,17,69,41],'The canopy above Marsuppini'))
      }
      if(page==='a175'){
        place('Two chancellors',1,essayPhoto('bruni',[20,56,60,37],'Bruni and the inscription'),essayPhoto('marsuppini',[16,66,68,27],'Marsuppini and the two attendants'))
        place('What happens at the edge',1,essayPhoto('marsuppini',[57,31,28,23],'The winged figure beside the arch'))
      }
      return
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
      case 'a160':
        replace("The chronicler’s grave",'160_1',closeup('160_1',[24,29,48,40],"Mourners bending over Christ"))
        replace("The work of the painted",'160_2',closeup('160_2',[12,43,85,56],"Gold across the folds of Joseph’s cloak"))
        break
      case 'a169':
        replace("The length of a journey",'169_2',closeup('169_2',[63,40,36,49],"The seated figure at the roadside"))
        replace("The city becomes an obje",'169_1',closeup('169_1',[18,16,44,68],"The skyline behind the procession"))
        break
      case 'a172':
        replace("A building small enough",'172_1',closeup('172_1',[25,22,50,48],"The child’s arm and the edge of the veil"))
        replace("A building small enough",'172_4',closeup('172_4',[35,28,48,49],"The space between the two faces"))
        break
      case 'a80':
        replace("Who makes the violence?",'80_1',closeup('80_1',[18,5,55,44],"The Nativity above the arch"))
        place("Who makes the violence?",2,closeup('79_1',[10,21,79,53],"Nicola Pisano’s Nativity in Pisa"))
        break
      case 'a79':
        replace("One body holds the field",'79_1',closeup('79_1',[25,24,56,47],"The slope of Mary’s body"))
        replace("The column below the sto",'79_2',closeup('79_2',[15,34,74,53],"The view between the columns"))
        break
      case 'a148':
        replace("A very small amount of b",'148_1',closeup('148_1',[14,0,70,49],"The cap and the rim of the miniature"))
        break
      case 'a173':
        replace("The distance between two",'173_1',closeup('173_1',[7,52,75,45],"The child on the rising ground"))
        replace("The woman who looks both",'173_2',closeup('173_2',[23,22,54,56],"The snake in Prudence’s hand"))
        break
      case 'a23':
        replace("Getting a boy to stand s",'23_2',closeup('23_2',[34,18,52,32],"The triangle of air beneath David’s arm"))
        replace("The pupil who spoiled a",'23_1',closeup('23_1',[22,0,61,47],"The hands above Christ and the dove"))
        break
      case 'a162':
        replace("The cost of making a roo",'162_1',closeup('162_1',[4,42,95,55],"The hem of Mary’s robe against the floor"))
        replace("The cost of making a roo",'162_2',closeup('162_2',[24,18,71,59],"The angel above the kneeling figures"))
        break
      case 'a52':
        replace("Where does one painter s",'52_1',closeup('52_1',[14,16,71,51],"Anne’s red mantle behind Mary"))
        break
      case 'a142':
        replace("A choice of neighbours",'142_1','')
        place("A choice of neighbours",1,closeup('142_1',[27,9,46,61],"A hand at the chest"),closeup('142_2',[25,6,50,61],"A head turned to one side"))
        break
      case 'a26':
        replace("The church that ran out",'26_2',closeup('26_2',[14,12,71,81],"The later façade facing the street"))
        replace("The smallest building wi",'26_1',closeup('26_1',[1,42,98,54],"The doorway between the columns"))
        break
      case 'a33':
        replace("A broken instrument of p",'33_3',closeup('33_3',[19,42,58,56],"The crowd closing around the fallen man"))
        replace("A board meeting with an",'33_5',closeup('33_5',[19,17,63,67],"Saint Roch in the oval"))
        break
      case 'a54':
        replace("Giving a crowd a job",'54_2','')
        place("Giving a crowd a job",2,closeup('54_1',[14,24,63,72],"Peter and the fallen magician"),closeup('54_2',[18,28,60,70],"Totila before the seated saint"))
        break
      case 'a127':
        replace("The king who has just st",'127_1',closeup('127_1',[48,43,51,56],"The train of the mantle and the flowered border"))
        break
      case 'a161':
        replace("A place in a team",'161_1',closeup('161_1',[9,31,79,53],"The visitors gathered around the child"))
        replace("A bishop’s two pieces of",'161_2',closeup('161_2',[8,36,85,53],"The angel and Mary in the lower half of the panel"))
        break
      case 'a56':
        replace("An imperial household",'56_1','')
        place("An imperial household",2,closeup('56_1',[9,2,64,67],"The ornament beside Mary’s face"),closeup('56_1',[39,31,59,61],"The child against the gold"))
        break
      case 'a31':
        replace("What came through the po",'31_10',closeup('31_10',[40,38,57,56],"The men helping Lazarus out of his wrappings"))
        break
      case 'a51':
        replace("Gold that takes up space",'51_1',closeup('51_1',[23,36,48,46],"The crowns among the visitors"))
        place("A throne taking root",1,closeup('51_2',[6,44,88,54],"The plants around Mary’s seat"))
        break
      case 'a140':
        replace("A drawing the width of a",'140_1',closeup('140_1',[19,19,60,58],"The space between the boys’ noses"))
        replace("A family album with an e",'140_1',closeup('140_1',[3,14,42,70],"The curls on the left"))
        break
      case 'a143':
        place("Whose initials belong on",1,closeup('143_1',[1,62,97,37],"The ground beneath the Christian heroines"),closeup('143_2',[1,62,97,37],"The ground beneath the pagan heroes"))
        break
      case 'a47':
        replace("Two quite different unce",'47_1',closeup('47_1',[22,14,55,45],"The turn of the sitter’s head"))
        replace("A door opened after the",'47_2',closeup('47_2',[2,4,47,91],"The donors and the open door"))
        replace("The light under a fold",'47_1',closeup('47_1',[15,42,69,34],"White linen against the dark dress"))
        break
      case 'a165':
        replace("A career measured in rec",'165_1',closeup('165_1',[12,18,55,77],"The hands supporting Christ"))
        replace("How a body stays afloat",'165_2',closeup('165_2',[45,3,54,90],"The nymph leaning on her elbow"))
        break
      case 'a146':
        replace("An inheritance written i",'146_1',closeup('146_1',[31,23,54,51],"Bening’s spectacles and hand"))
        place("Another painter’s horizo",1,closeup('146_2',[44,18,54,50],"The horizon behind the soldiers"),closeup('49_2',[76,28,24,26],"Water beside the house in Gerard David’s landscape"))
        break
      case 'a163':
        replace("Work in another city",'163_1',closeup('163_1',[11,21,80,42],"The saints beneath the carved arches"))
        place("A pair of saints in sear",2,closeup('163_1',[13,55,73,40],"The hems of the two habits"))
        place("The view along the grave",1,closeup('163_2',[2,23,93,53],"Carrying the body towards the grave"))
        break
      case 'a159':
        replace("A patron who supplied a",'159_1',closeup('159_1',[10,51,83,48],"The fire on the paving stones"))
        place("The dangerous convenienc",1,closeup('159_2',[6,4,88,49],"The tribunal above the crowd"))
        break
      case 'a83':
        place("Guests who might be sold",1,closeup('83_2',[27,29,70,70],"The duke at table"))
        place("Two ways to mark time",1,closeup('83_1',[8,6,80,67],"The arch and the flowering border"))
        break
      case 'a168':
        replace("A trade that could survi",'168_1',closeup('168_1',[14,9,68,55],"The surviving plaster above the fireplace"))
        place("An edge in two trades",1,closeup('168_2',[9,31,69,49],"The forest beneath the ceiling"))
        break
      case 'a167':
        replace("Giving the stone a secon",'167_1',closeup('167_1',[22,2,56,57],"The high room on the skyline"))
        replace("The windows on the other",'167_2',closeup('167_2',[17,14,62,54],"The windows across the centre of Hardwick"))
        break
      case 'a157':
        replace("Two men called Martín",'157_1',closeup('157_1',[4,16,74,53],"The cloak between Martin and the beggar"))
        break
      case 'a128':
        replace("Cloth within cloth",'128_1',closeup('128_1',[18,44,64,38],"A woven tablecloth within the tapestry"))
        place("How much is a repeat?",1,closeup('128_2',[28,12,61,77],"A fork in the blue pattern"))
        break
      case 'a166':
        replace("An audience of one and a",'166_1',closeup('166_1',[23,6,51,86],"The centre of the Louvre elevation"))
        replace("A house with one side mi",'166_2',closeup('166_2',[1,9,56,67],"The junction of the wings in the left plan"))
        replace("What a wall can hide",'166_2',closeup('166_2',[48,17,51,71],"The arrangement in the right plan"))
        break
      case 'a67':
        replace("What the cow hides",'67_1',closeup('67_1',[14,32,53,45],"The changing marks on the cow’s flank"))
        replace("Reading a road backwards",'67_2',closeup('67_2',[39,29,60,67],"The crowd around Saul"))
        break
      case 'a136':
        replace("The angel at ankle heigh",'136_2',closeup('136_2',[44,52,55,47],"The winged child at the foot of the tree"))
        replace("How to print darkness",'136_1',closeup('136_1',[3,48,57,49],"Light across the seated woman’s back"))
        break
      case 'a135':
        replace("What a demon weighs",'135_1',closeup('135_1',[51,54,49,46],"The sliver of rock at the lower edge"))
        replace("A hungry family",'135_2',closeup('135_2',[11,3,75,52],"The high branches of the palm"))
        replace("Two impressions of a man",'135_1',closeup('135_1',[24,15,51,42],"Saint Anthony’s gaze"))
        break
      case 'a141':
        place("Two boys and a strip of",1,closeup('141_1',[6,9,86,77],"The upright behind the dark-haired boy"),closeup('141_2',[6,1,86,77],"The arch over the fair-haired boy"))
        break
      case 'a164':
        replace("The man behind a very lo",'164_1',closeup('164_1',[20,14,62,65],"The central bays facing the courtyard"))
        replace("Two beginnings",'164_2',closeup('164_2',[17,0,69,60],"The vault above the stair"))
        break
      case 'a150':
        place("The fate of a name",2,closeup('150_1',[16,0,70,63],"The flower against the rim"),closeup('150_2',[13,0,76,70],"The blue ground on either side of the ruff"))
        break
      case 'a139':
        replace("The empty space to the r",'139_1',closeup('139_1',[22,3,56,64],"The seated bishop’s turn"))
        replace("The gold bishop",'139_2',closeup('139_2',[25,10,51,53],"The book held against the chest"))
        break
      case 'a137':
        replace("A mouthful of cloth",'137_1',closeup('137_1',[6,29,76,42],"The outstretched arm against the masonry"))
        replace("The dragon under the hor",'137_2',closeup('137_2',[14,30,81,57],"The horse across the width of the street"))
        break
      case 'a155':
        replace("How far could a portrait",'155_1',closeup('155_1',[7,6,86,54],"Charles between the curtains"))
        replace("The painter with the sma",'155_2',closeup('155_2',[9,19,82,55],"The name on either side of the face"))
        break
      case 'a153':
        replace("A drawing that stayed us",'153_1',closeup('153_1',[19,0,58,39],"The edge of the cap and the beard"))
        replace("A witness who could writ",'153_2',closeup('153_2',[6,61,72,35],"The pen and the open book"))
        break
      case 'a154':
        replace("A life among other trade",'154_1',closeup('154_1',[35,65,64,29],"The apothecary’s hand beside the book"))
        replace("Two signatures, two very",'154_2',closeup('154_2',[45,15,49,43],"The sitter beneath the curtain"))
        replace("A cabinet of rival expla",'154_2',closeup('154_2',[15,12,44,44],"The room beyond the bath"))
        break
      case 'a138':
        replace("Two men on a stone floor",'138_1',closeup('138_1',[33,21,65,71],"The opening at the end of the passage"))
        replace("A town above a fight",'138_2','')
        place("A town above a fight",2,closeup('138_2',[5,27,88,68],"Altdorfer’s knight and the dragon"),closeup('137_2',[7,25,90,69],"Burgkmair’s rider in the street"))
        break
      case 'a158':
        replace("How a saint acquired a p",'158_1',closeup('158_1',[26,18,48,63],"The two broad panels"))
        replace("A prince seen twice",'158_2',closeup('158_2',[41,4,58,53],"The readers around the open book"))
        break
      case 'a179':
        replace("Getting a man across a r",'179_1',closeup('179_1',[4,1,55,55],"The sword above the bridge"))
        replace("A house full of errands",'179_2',closeup('179_2',[2,46,78,51],"The women in the foreground"))
        break
      case 'a129':
        replace("An attribution exercise",'129_3',closeup('129_3',[5,16,73,72],"Figures on either side of the column"))
        break
      case 'a178':
        replace("A payment early in 1514",'178_2',closeup('178_2',[20,62,60,38],"The white patch beneath the crowd"))
        replace("A ribbon under tension",'178_1',closeup('178_1',[11,53,80,43],"The course of the ribbon"))
        break
      case 'a177':
        replace("A signature in the sky",'177_2',closeup('177_2',[37,4,60,40],"The inscription above the eagle’s wing"))
        replace("Eight centimetres high",'177_1',closeup('177_1',[33,28,45,66],"The shepherd below the houses"))
        break
      case 'a182':
        replace("A fare on a stormy night",'182_1',closeup('182_1',[10,35,75,53],"The fisherman at the steps"))
        replace("A much smaller opening",'182_2',closeup('182_2',[33,0,66,45],"The opening onto the sky"))
        break
      case 'a181':
        replace("A procession comes to a",'181_1',closeup('181_1',[15,33,70,58],"The men in white on the bridge"))
        replace("A wound in Alexandria",'181_2',closeup('181_2',[1,51,60,48],"The white horse beside the workbench"))
        break
      case 'a180':
        replace("What a woodcutter has to",'180_1',closeup('180_1',[4,34,47,63],"The seated figure beneath the trees"))
        replace("Two versions of the same",'180_2',closeup('180_2',[50,42,49,57],"The apostle at the edge of the group"))
        break
      case 'a192':
        replace("The distance a block can",'192_2',closeup('192_2',[16,8,69,62],"The overlapping heads and shoulders"))
        replace("A field of flowers",'192_1',closeup('192_1',[11,64,78,30],"The flowers below the head"))
        break
      case 'a176':
        place("A belt twisted in marble",1,closeup('176_2',[17,34,54,53],"The child and the folds across Mary’s lap"))
        place("A boy looking down",1,closeup('176_3',[31,31,48,48],"The cheek above the rough skin"))
        break
      case 'a299':
        replace("A long way from the floo",'299_1',closeup('299_1',[26,24,48,54],"The central bays of the altarpiece"))
        replace("Under the hem",'299_2',closeup('299_2',[16,54,68,42],"Feet above the angels"))
        break
      case 'a345':
        replace("A friar with his feet in",'345_1',closeup('345_1',[30,26,54,72],"Francis at the fork of the tree"))
        replace("A very attentive audienc",'345_2',closeup('345_2',[40,39,58,60],"The audience beside Francis"))
        break
      case 'a300':
        replace("Water in the shallows",'300_1',closeup('300_1',[11,57,79,42],"The riverbank at Christ’s feet"))
        replace("A last moment of contact",'300_2',closeup('300_2',[10,31,89,63],"The kneeling saint and his executioner"))
        break
      case 'a201':
        replace("The seats outside",'201_1',closeup('201_1',[0,38,39,56],"Musicians at the edge of the room"))
        replace("Landing space",'201_2',closeup('201_2',[9,10,82,56],"Gabriel’s wings and the verticals of the room"))
        break
      case 'a296':
        replace("The girl on the left",'296_1',closeup('296_1',[23,13,61,53],"The ruff and the embroidered bodice"))
        replace("An elderly king",'296_2',closeup('296_2',[1,39,63,49],"Philip’s hand and the red chair"))
        break
      case 'a232':
        replace("A good man in an emergen",'232_1',closeup('232_1',[17,8,65,66],"The rose window and the gables"))
        replace("Out of Adam’s side",'232_2',closeup('232_2',[20,13,78,81],"Eve rising above Adam"))
        break
      case 'a293':
        replace("Oxfordshire underfoot",'293_1',closeup('293_1',[10,64,78,35],"The queen’s shoes on the map"))
        replace("A relation of the champi",'293_2',closeup('293_2',[13,36,75,61],"Lee’s bare legs below the armour"))
        break
      case 'a290':
        replace("The width of a face",'290_1',closeup('290_1',[0,7,100,45],"The lettering on either side of the sitter"))
        break
      case 'a190':
        replace("A room with a very old f",'190_1',closeup('190_1',[5,0,90,64],"The repeating spans of the roof"))
        replace("Twenty-six angels",'190_2',closeup('190_2',[1,14,54,60],"Where the timber meets the wall"))
        break
      case 'a187':
        replace("A figure small enough to",'187_1',closeup('187_1',[11,8,79,66],"Apollo drawing his bow"))
        replace("A little staff in the sk",'187_2',closeup('187_2',[10,0,80,47],"The mark above the angel and the sleeper"))
        break
      case 'a294':
        replace("The cost of wearing blac",'294_1',closeup('294_1',[12,22,73,56],"The pattern across Essex’s doublet"))
        replace("A pair of gloves",'294_2',closeup('294_2',[2,52,97,47],"The sleeves and the gloves"))
        break
      case 'a242':
        replace("A letter in the sky",'242_1',closeup('242_1',[36,0,61,45],"The curling scroll over Bethlehem"))
        replace("Company arrives",'242_2',closeup('242_2',[8,31,87,66],"The kneeling king in red"))
        break
      case 'a262':
        replace("The constable’s hands",'262_1',closeup('262_1',[13,10,55,67],"The lace at Montmorency’s wrist"))
        replace("Two addresses for one ma",'262_2',closeup('262_2',[10,39,76,56],"The figures around the foot of the column"))
        break
      case 'a271':
        replace("The ceiling is real",'271_2',closeup('271_2',[13,5,73,62],"The crossing bands of the ceiling"))
        replace("An accident in the court",'271_1',closeup('271_1',[13,28,71,48],"The low roofline above the courtyard"))
        break
      case 'a318':
        replace("The children of a Bohemi",'318_1',closeup('318_1',[24,54,59,35],"The shields near the foot of the pages"))
        replace("Which one is speaking?",'318_2',closeup('318_2',[3,19,74,48],"A hand on a neighbour’s shoulder"))
        break
      case 'a235':
        replace("The tailors arrive late",'235_1',closeup('235_1',[3,0,94,45],"The gallery above the altar"))
        replace("The tailors arrive late",'235_2',closeup('235_2',[11,15,78,61],"The tiers of the retable"))
        break
      case 'a305':
        replace("Some difficulty with the",'305_1',closeup('305_1',[0,0,100,54],"The red ring above the waters"))
        replace("A gap in the road",'305_2',closeup('305_2',[1,41,97,40],"The arches across the river"))
        break
      case 'a185':
        replace("The book nobody can read",'185_2',closeup('185_2',[6,47,73,41],"Bonghi’s hand in the book"))
        replace("A founder at home",'185_1',closeup('185_1',[14,31,77,45],"Lucrezia’s book above the inscription"))
        break
      case 'a276':
        replace("A small adjustment in Vi",'276_1',closeup('276_1',[15,24,63,72],"The two storeys of arches"))
        replace("Standing in the thicknes",'276_2',closeup('276_2',[26,24,71,57],"Sunlight along the loggia"))
        break
      case 'a317':
        replace("The woman with the slopi",'317_1',closeup('317_1',[4,14,91,62],"The woman working at a lectern"))
        replace("Fruit picking",'317_2',closeup('317_2',[18,13,80,65],"The basket and the tree in the margin"))
        break
      case 'a249':
        replace("A short journey from Ulm",'249_1',closeup('249_1',[8,17,81,67],"The altarpiece against the windows"))
        replace("Five people and a child",'249_2',closeup('249_2',[15,1,68,67],"The central figures in the shrine"))
        break
      case 'a332':
        replace("How to get a dragon into",'332_1',closeup('332_1',[8,6,85,83],"The line of the lance"))
        replace("Firewood",'332_2',closeup('332_2',[5,48,56,50],"The man by the firewood"))
        break
      case 'a297':
        replace("A place at supper",'297_1',closeup('297_1',[13,54,68,45],"The jug and basin in front of the table"))
        replace("An appointment with the",'297_2',closeup('297_2',[12,32,72,67],"The breastplate and the crown"))
        break
      case 'a254':
        replace("The other side",'254_2',closeup('254_2',[6,6,86,56],"Christ between the curtains"))
        replace("A family visit",'254_1',closeup('254_1',[75,11,24,80],"The family on the right wing"))
        break
      case 'a340':
        replace("Eleven children and room",'340_1',closeup('340_1',[5,45,90,54],"Children on either side of the steps"))
        replace("A customer in Mantua",'340_2',closeup('340_2',[27,28,59,57],"The company in the clearing"))
        break
      case 'a250':
        replace("An unsatisfactory pair o",'250_1',closeup('250_1',[5,61,91,39],"The Magdalene’s feet on the base"))
        replace("What held her up?",'250_2',closeup('250_2',[20,38,76,54],"The hands and the sweep of hair"))
        break
      case 'a272':
        replace("An author gives his occu",'272_1',closeup('272_1',[15,27,64,43],"Vasari’s name on the title page"))
        replace("The painter’s patron sai",'272_2',closeup('272_2',[1,11,76,77],"Luke at the easel"))
        break
      case 'a295':
        replace("A precarious arrangement",'295_1',closeup('295_1',[31,30,40,41],"The loop of flowers between the girls"))
        replace("An unexpected piece of c",'295_2',closeup('295_2',[1,56,98,43],"Bernard and Francis beside Sebastian"))
        break
      case 'a344':
        replace("Where the sentence start",'344_1',closeup('344_1',[18,14,62,67],"The nun and the curling strip of white"))
        replace("A job before the portrai",'344_2',closeup('344_2',[5,1,85,50],"The opening lines and the painted border"))
        break
      case 'a302':
        replace("The man with the striped",'302_1',closeup('302_1',[33,24,55,68],"The striped jacket in the path of the horse"))
        replace("What is painted on the t",'302_2',closeup('302_2',[12,29,75,48],"Lowering the body into the tomb"))
        break
      case 'a244':
        replace("A private performance",'244_1',closeup('244_1',[8,11,82,62],"The angels and the child in the garden"))
        replace("A council with visitors",'244_2',closeup('244_2',[26,30,49,66],"The company around Mary"))
        place("The distribution of blue",1,closeup('244_1',[17,12,70,78],"Mary’s blue mantle in the garden"),closeup('244_3',[11,10,36,55],"The intercessor in the Last Judgement"))
        break
      case 'a337':
        replace("The price of a comfortab",'337_1',closeup('337_1',[1,32,96,52],"The arms of the throne and the cushion"))
        replace("What the congregation sa",'337_2',closeup('337_2',[48,14,51,82],"The mounted saint on the right"))
        break
      case 'a255':
        replace("Seventy years late for w",'255_1',closeup('255_1',[6,58,88,41],"The swineherd and the pigs beneath the trees"))
        replace("The new owners",'255_2',closeup('255_2',[7,32,87,39],"The donors kneeling on their brackets"))
        break
      case 'a353':
        replace("Following a star indoors",'353_1',closeup('353_1',[1,1,68,46],"The rays descending from the star"))
        replace("A man who worked for his",'353_2',closeup('353_2',[1,0,98,44],"The inscription over the composer"))
        break
      case 'a282':
        replace("Miscellaneous letters",'282_1',closeup('282_1',[3,62,93,36],"Papers and hands on the desk"))
        replace("An angel takes a hand",'282_2',closeup('282_2',[40,44,56,53],"The angle of Luke’s drawing board"))
        break
      case 'a298':
        replace("A visitor on his knees",'298_1',closeup('298_1',[8,31,83,65],"The visitor bending towards the child"))
        replace("A family tree",'298_2',closeup('298_2',[8,47,68,51],"Adam lifting himself from the ground"))
        break
      case 'a184':
        replace("Fifty ducats",'184_1',closeup('184_1',[14,7,66,50],"The sitter above the keyboard"))
        place("A page the right way up",1,closeup('184_1',[1,55,65,44],"The music turned towards us"))
        break
      case 'a335':
        replace("The knight who brought a",'335_1',closeup('335_1',[1,9,97,59],"Michael’s sword above the red cloak"))
        replace("A contract with a differ",'335_2',closeup('335_2',[11,20,80,56],"The seated saint and his book"))
        break
      case 'a343':
        replace("What a congregation saw",'343_1',closeup('343_1',[12,58,77,38],"The angel and the curling band on the back"))
        replace("An expensive front",'343_2',closeup('343_2',[9,5,82,41],"The wings below the neckline on the front"))
        break
      case 'a265':
        replace("An unpopular name for a",'265_1',closeup('265_1',[22,53,56,45],"The pedestal and the figures at Mary’s feet"))
        replace("A tailor’s son",'265_2',closeup('265_2',[14,33,84,62],"The linen and the baby by the fire"))
        break
      case 'a321':
        replace("Two presentations",'321_1',closeup('321_1',[22,22,56,56],"Christ between the two kneeling figures"))
        replace("The grain market",'321_2',closeup('321_2',[12,27,76,56],"The framed image within the tabernacle"))
        break
      case 'a259':
        replace("The resting place",'259_1',closeup('259_1',[3,12,53,56],"Angels at the heads of the effigies"))
        replace("The woman with a dragon",'259_2',closeup('259_2',[2,1,96,78],"The crest above Fortitude’s face"))
        break
      case 'a252':
        replace("An accident in the choir",'252_1',closeup('252_1',[22,21,55,65],"The wreath suspended in the church"))
        replace("An interruption to the r",'252_2',closeup('252_2',[20,35,59,53],"Gabriel and Mary inside the ring"))
        break
      case 'a266':
        replace("The family chapel",'266_1',closeup('266_1',[0,31,97,64],"The bearers beneath Christ"))
        replace("The width of a window",'266_2',closeup('266_2',[2,34,96,58],"The window between Gabriel and Mary"))
        break
      case 'a273':
        replace("An attribution by a cat",'273_1',closeup('273_1',[21,36,69,60],"The tablecloth and the floor below"))
        replace("The people left standing",'273_2',closeup('273_2',[1,11,44,74],"The servant arriving with a cloth"))
        break
      case 'a313':
        replace("A bishop in a hurry",'313_1',closeup('313_1',[61,21,19,30],"The kneeling men beside the throne"))
        replace("A figure the width of a",'313_2',closeup('313_2',[8,2,86,47],"The hands and the habit"))
        break
      case 'a306':
        replace("The king beside the door",'306_1',closeup('306_1',[11,12,75,55],"The carving over the west doorway"))
        replace("Who made the king?",'306_2',closeup('306_2',[7,24,67,63],"The recumbent king beneath the canopy"))
        break
      case 'a275':
        replace("Three people in search o",'275_1',closeup('275_1',[10,51,78,48],"The man crouching at the base"))
        replace("A public water supply",'275_2',closeup('275_2',[5,54,92,45],"The figures around the foot of the fountain"))
        break
      case 'a341':
        replace("The address on the outsi",'341_1',closeup('341_1',[27,69,71,29],"The letter facing the spectator"))
        replace("A mother in a hurry",'341_2','')
        place("A mother in a hurry",3,closeup('341_1',[8,10,87,89],"Bianchini with the letter"),closeup('341_2',[6,6,87,90],"Federico with the chain"))
        break
      case 'a268':
        replace("A book with nothing in i",'268_1',closeup('268_1',[0,68,69,31],"The fingers marking the page"))
        replace("A child in white",'268_2',closeup('268_2',[18,47,69,50],"The chain against Bia’s dress"))
        break
      case 'a283':
        replace("The man who had been the",'283_1',closeup('283_1',[27,23,46,54],"The distant city in the central panel"))
        replace("An inventory in Haarlem",'283_2',closeup('283_2',[31,42,47,51],"The jar in the Magdalene’s hands"))
        break
      case 'a322':
        replace("The most difficult place",'322_1',closeup('322_1',[8,61,85,35],"The ranks at the front of Paradise"))
        replace("A woman alone at the foo",'322_2',closeup('322_2',[7,45,87,38],"The figures at the foot of the cross"))
        break
      case 'a230':
        replace("A useful little picture",'230_1',closeup('230_1',[26,16,57,79],"The figures beneath the pointed gable"))
        replace("An emperor in pieces",'230_2',closeup('230_2',[40,22,59,66],"The figures across the museum wall"))
        break
      case 'a291':
        replace("A white diagonal",'291_1',closeup('291_1',[0,19,59,61],"The staff and the edge of the picture"))
        replace("A lady in a ruff",'291_2',closeup('291_2',[12,5,77,61],"The ruff framing the sitter’s face"))
        break
      case 'a338':
        replace("The agreeable occupation",'338_1',closeup('338_1',[13,24,71,73],"The couple beneath the trees"))
        replace("A very small harvest",'338_2',closeup('338_2',[12,8,78,62],"Lucy’s red sleeves and the palm"))
        break
      case 'a264':
        replace("An order for two prisone",'264_1',closeup('264_1',[6,39,82,56],"The figures between the columns"))
        replace("The king might come to s",'264_2',closeup('264_2',[23,12,55,77],"The central bays of the north front"))
        break
      case 'a289':
        replace("A small failure of symme",'289_1',closeup('289_1',[19,30,62,52],"The brooch and the queen’s hands"))
        replace("A very wet soldier",'289_2',closeup('289_2',[24,2,75,63],"The ship behind Luttrell"))
        break
      case 'a346':
        replace("The line that would not",'346_1',closeup('346_1',[2,26,96,56],"The third line from the bottom"))
        break
      case 'a183':
        replace("A bowl of blue",'183_1',closeup('183_1',[23,12,54,46],"Enamelled figures against blue glass"))
        replace("A second drink",'183_2',closeup('183_2',[12,38,74,60],"The stem and the spreading foot"))
        break
      case 'a274':
        replace("The problem with a good",'274_1',closeup('274_1',[21,0,74,50],"The head held above Perseus"))
        replace("Dinner with the king of",'274_2',closeup('274_2',[0,0,100,78],"The figures at either end of the table"))
        break
      case 'a292':
        replace("An improbable local resi",'292_1',closeup('292_1',[5,50,91,48],"The animal stretched across the road"))
        replace("The difficulty with blow",'292_2',closeup('292_2',[13,25,72,65],"The encounter at the table"))
        break
      case 'a284':
        replace("A second appearance",'284_1',closeup('284_1',[38,4,61,75],"The Colosseum beyond the painter"))
        replace("A working woman",'284_2',closeup('284_2',[2,45,80,53],"The wheel and the sitter’s hands"))
        break
      case 'a303':
        replace("A second marriage",'303_1',closeup('303_1',[14,17,76,59],"The couple beneath the canopy"))
        replace("The width of a message",'303_2',closeup('303_2',[73,4,26,87],"Mary on the narrow right wing"))
        break
      case 'a342':
        replace("A dog in the distance",'342_1',closeup('342_1',[0,10,34,47],"The distant path beside Mary"))
        replace("A visitor in white",'342_2',closeup('342_2',[40,41,59,58],"The kneeling man in the white hood"))
        break
      case 'a285':
        replace("What the glass ought to",'285_1',closeup('285_1',[35,20,61,57],"The face in the mirror"))
        replace("An awkward picture for t",'285_2',closeup('285_2',[13,30,68,66],"The little space left for writing"))
        break
      case 'a323':
        replace("From a town hall to a me",'323_1',closeup('323_1',[2,26,62,64],"The stories painted beneath the arch"))
        replace("A family at the foot of",'323_2',closeup('323_2',[5,69,90,30],"The three donors at the foot of the panel"))
        break
      case 'a329':
        replace("A book made of wood",'329_1',closeup('329_1',[15,4,60,76],"Two studies of the turn of a head"))
        replace("A street full of timber",'329_2',closeup('329_2',[2,19,88,75],"The crowd around the cross"))
        break
      case 'a231':
        replace("A complaint about the se",'231_1',closeup('231_1',[9,35,80,42],"The reliefs across the front of the shrine"))
        replace("How to tell which way to",'231_2',closeup('231_2',[15,5,68,64],"The roundels above the compartments"))
        break
      case 'a304':
        replace("A chair for a growing bo",'304_1',closeup('304_1',[4,38,89,61],"The king beside his chair"))
        replace("A dog takes an interest",'304_2',closeup('304_2',[1,38,67,61],"The dog’s muzzle at Sebastião’s hand"))
        place("Two collections",2,closeup('304_1',[22,2,64,44],"The young king beside the curtain"),closeup('304_2',[20,2,63,44],"Sebastião in armour"))
        break
      case 'a328':
        replace("A wheel small enough to",'328_1',closeup('328_1',[7,22,87,56],"Catherine’s hand and the edge of the wheel"))
        replace("A different sort of appo",'328_2',closeup('328_2',[8,7,81,61],"The seated figure inside the frame"))
        place("How to turn a sitter",3,closeup('328_1',[2,0,96,94],"Catherine in stone"),closeup('328_2',[11,10,76,54],"Philip in shades of grey"))
        break
      case 'a324':
        replace("The biography of a piece",'324_1',closeup('324_1',[14,18,66,65],"The painted wall behind the arch"))
        replace("The inside of a mantle",'324_2',closeup('324_2',[4,10,92,44],"The crowning of the Virgin"))
        break
      case 'a253':
        replace("The queen’s company",'253_1',closeup('253_1',[5,12,88,62],"The queen and the saints around her"))
        replace("A king takes off his hat",'253_2',closeup('253_2',[4,53,75,45],"The crown and helmet at the king’s feet"))
        place("A second king on his kne",3,closeup('253_2',[6,16,76,76],"Louis kneeling on the cushion"),closeup('253_3',[6,34,77,64],"The king offering his gift"))
        break
      case 'a315':
        replace("Room for two",'315_1',closeup('315_1',[28,20,45,49],"The two figures on a shared throne"))
        replace("An old face in a new chu",'315_2',closeup('315_2',[23,7,58,41],"The face above the cross"))
        break
      case 'a358':
        replace("Three pieces of copper",'358_1',closeup('358_1',[3,6,94,86],"The great cross above the crowd"))
        replace("Five years over an altar",'358_2',closeup('358_2',[12,42,75,49],"The figures gathered for Communion"))
        break
      case 'a258':
        replace("Another man in Lyon",'258_1',closeup('258_1',[0,43,59,56],"The green triangle inside the elbow"))
        replace("A helpful customer",'258_2',closeup('258_2',[13,8,75,51],"Aymeric beneath the black cap"))
        place("Black against black",1,closeup('153_1',[0,34,98,65],"Stripes across the sleeves of Francis I"),closeup('258_1',[2,34,96,65],"Light along the black sleeves"))
        break
      case 'a301':
        replace("An occupational hazard",'301_1',closeup('301_1',[54,3,45,95],"The archer with his back to us"))
        replace("The visitors at the door",'301_2',closeup('301_2',[35,45,61,52],"The kneeling king and his gift"))
        break
      case 'a308':
        replace("An extra Christian name",'308_1',closeup('308_1',[1,0,57,42],"The inscription above Adam"))
        replace("Four pictures for a para",'308_2',closeup('308_2',[51,6,48,63],"The landscape beyond the pigs"))
        break
      case 'a260':
        replace("An appointment with a de",'260_1',closeup('260_1',[13,0,81,63],"The raised arm above the ribcage"))
        replace("The distance between two",'260_2',closeup('260_2',[26,0,52,82],"The surviving strands across the neck"))
        break
      case 'a233':
        replace("The man who went into th",'233_1',closeup('233_1',[1,13,48,80],"The company on the left"))
        replace("The end of the story",'233_2',closeup('233_2',[6,30,90,53],"The body across the lower lobes"))
        break
      case 'a310':
        replace("A better conducted proce",'310_1',closeup('310_1',[3,20,57,67],"The passenger beneath the standard"))
        replace("A room of his own",'310_2',closeup('310_2',[10,1,80,48],"The corner of the room behind the sitter"))
        break
      case 'a339':
        replace("The view under a chair",'339_1',closeup('339_1',[20,45,60,51],"The narrow opening beneath the throne"))
        replace("A priest’s distance",'339_2',closeup('339_2',[8,29,84,65],"Christ across Mary’s lap"))
        break
      case 'a240':
        replace("The merchants’ floor",'240_1',closeup('240_1',[4,9,69,89],"The shafts reflected in the floor"))
        replace("The missing capital",'240_2',closeup('240_2',[4,0,52,97],"The spiral running into the vault"))
        break
      case 'a270':
        replace("A hand of considerable p",'270_1',closeup('270_1',[3,51,94,48],"The hand against the curved edge"))
        replace("A finger in a Roman chur",'270_2',closeup('270_2',[5,49,91,49],"John’s gesture across the foreground"))
        break
      case 'a309':
        replace("The seam in the bone",'309_1',closeup('309_1',[2,39,54,60],"The seam across the back of the skull"))
        replace("The hand in the fur",'309_2',closeup('309_2',[20,48,64,51],"Fingers closing on the edge of the gown"))
        break
      case 'a186':
        replace("A tree at the end of an",'186_1',closeup('186_1',[1,4,60,59],"The arms beside the tree"))
        replace("Half a judgement",'186_2',closeup('186_2',[0,0,71,54],"The hand entering at the upper left"))
        break
      case 'a350':
        replace("A kitchen experiment",'350_1',closeup('350_1',[1,39,50,59],"The experiment in the lower corner"))
        replace("Another furnace",'350_2',closeup('350_2',[21,32,64,57],"The men cutting the cane"))
        break
      case 'a245':
        replace("The laundry",'245_1',closeup('245_1',[9,28,57,31],"The far bank beyond the boat"))
        replace("An order for water",'245_2',closeup('245_2',[5,15,87,59],"The vessels held out for the king"))
        break
      case 'a277':
        replace("A passenger with a decis",'277_1',closeup('277_1',[1,22,56,66],"The boat and the rocky passage"))
        replace("Seventeen centimetres",'277_2',closeup('277_2',[14,51,65,48],"The travellers beneath the crags"))
        break
      case 'a267':
        replace("An unhappy customer",'267_1',closeup('267_1',[19,49,63,50],"The angels below the throne"))
        replace("A job involving ladders",'267_2',closeup('267_2',[0,0,99,58],"The men working above the ladders"))
        place("The space between two bl",3,closeup('267_2',[0,51,56,45],"The mourner at Volterra"),closeup('267_3',[2,51,78,46],"The fallen figure at the well"))
        break
      case 'a248':
        replace("The occupation of Hans M",'248_1',closeup('248_1',[2,41,93,57],"The soldiers around the tomb"))
        replace("The spare man at the doo",'248_2',closeup('248_2',[14,12,72,69],"Christ between the doors"))
        break
      case 'a236':
        replace("A family wedding",'236_1',closeup('236_1',[2,2,97,65],"The figures in relief"))
        replace("The king in the museum",'236_2',closeup('236_2',[13,5,59,62],"The king’s mantle and belt"))
        break
      case 'a312':
        replace("A woman at a window",'312_1',closeup('312_1',[39,4,60,76],"The procession between the houses"))
        replace("A customer with a curved",'312_2',closeup('312_2',[1,20,93,58],"Urania among the columns"))
        break
      case 'a327':
        replace("A prison with a serving",'327_1',closeup('327_1',[1,9,39,89],"The prison at the left"))
        replace("Where the axe will fall",'327_2',closeup('327_2',[2,31,86,68],"The tilted head of Saint Denis"))
        break
      case 'a330':
        replace("The king’s tailor has be",'330_1',closeup('330_1',[55,21,44,70],"The badges on the angels’ robes"))
        replace("Outside the audience cha",'330_2',closeup('330_2',[52,29,47,66],"The white hart at rest"))
        place("Outside the audience cha",3,closeup('330_2',[1,35,48,63],"Richard’s shield"),closeup('318_1',[27,52,59,39],"The two small shields in Bonne’s prayer book"))
        break
      case 'a279':
        replace("A medal on a red cap",'279_1',closeup('279_1',[4,60,88,39],"The sitter’s hand beside his sword"))
        replace("Three visitors",'279_2',closeup('279_2',[2,32,82,64],"The visitors waiting behind the kneeling king"))
        break
      case 'a334':
        replace("A very long wait for a b",'334_1',closeup('334_1',[6,16,81,66],"The vestments around the central figure"))
        replace("A king on his knees",'334_2',closeup('334_2',[4,25,91,69],"The visitors beneath the roof"))
        break
      case 'a269':
        replace("The advantage of a dome",'269_1',closeup('269_1',[13,11,71,64],"The figures circling the light"))
        replace("Another account of a bir",'269_2','')
        place("Another account of a bir",3,closeup('269_2',[18,28,57,54],"Mary’s hands in the Florence painting"),closeup('269_3',[38,21,53,43],"The pool of light in Dresden"))
        break
      case 'a347':
        replace("A lion at the foot of th",'347_1',closeup('347_1',[23,32,54,23],"The lion beneath the desk"))
        replace("The sun has a face",'347_2',closeup('347_2',[15,11,68,61],"The sun at the centre of the device"))
        break
      case 'a246':
        replace("The expensive part",'246_1',closeup('246_1',[27,10,48,82],"The carved shrine between the wings"))
        replace("The space above the head",'246_2',closeup('246_2',[13,6,68,73],"The opening above the central figures"))
        place("Two studies",1,closeup('246_3',[24,12,74,80],"The visitor at Augustine’s desk"),closeup('43_13',[19,24,80,73],"The lion in Jerome’s study"))
        break
      case 'a319':
        replace("The child who caught a v",'319_1',closeup('319_1',[14,6,79,58],"The child’s hand on the cloth"))
        replace("Reading from the roof",'319_2',closeup('319_2',[4,1,92,63],"Daniel beneath the pointed frame"))
        place("A family business in Sie",2,closeup('319_1',[21,8,51,42],"Ugolino’s band of pale cloth"),closeup('1_2',[32,16,33,32],"The edge of the veil in Duccio"))
        break
      case 'a251':
        replace("A building for a piece o",'251_1',closeup('251_1',[0,6,100,64],"The spire rising into the vault"))
        replace("An introduction to the c",'251_2',closeup('251_2',[5,17,89,73],"The figure crouched beneath the platform"))
        break
      case 'a349':
        replace("The rear of an elephant",'349_1',closeup('349_1',[1,3,43,63],"The elephant moving away from us"))
        replace("A hand in a cloak",'349_2',closeup('349_2',[12,9,71,53],"The sitter’s face and collar"))
        break
      case 'a326':
        replace("A painter on the wrong s",'326_1',closeup('326_1',[14,13,69,63],"The faces around Christ in the round panel"))
        replace("A picture that has chang",'326_2',closeup('326_2',[5,22,62,68],"The strip of loss on the left"))
        break
      case 'a351':
        replace("Who is carrying the weig",'351_1',closeup('351_1',[2,46,34,45],"The implements at the bearer’s side"))
        replace("An open door and a round",'351_2',closeup('351_2',[25,38,60,41],"The meeting below the window"))
        break
      case 'a278':
        replace("A conversation outside a",'278_1',closeup('278_1',[1,20,60,77],"The travellers beneath the castle"))
        replace("A king at a window",'278_2',closeup('278_2',[29,21,67,75],"The garden beside the palace"))
        break
      case 'a320':
        replace("The missing baby",'320_1',closeup('320_1',[23,26,53,61],"Mary’s hands above the ledge"))
        replace("Thirty-five centimetres",'320_2',closeup('320_2',[6,29,90,68],"The figures on either side of the cross"))
        break
      case 'a237':
        replace("A row of men in Madrid",'237_1',closeup('237_1',[11,5,76,55],"The row beneath the arches"))
        replace("An exceptionally destruc",'237_2',closeup('237_2',[0,42,99,57],"The space below the royal tombs"))
        break
      case 'a257':
        replace("Two purchases in 1993",'257_1','')
        replace("Two purchases in 1993",'257_2','')
        place("Two purchases in 1993",2,closeup('257_1',[10,3,82,80],"The sitter facing right"),closeup('257_2',[9,4,80,77],"The sitter facing left"))
        break
      case 'a354':
        replace("A signature with a hand",'354_1',closeup('354_1',[24,45,57,49],"The signature below the palm"))
        replace("The sole of a foot",'354_2',closeup('354_2',[8,11,59,73],"The upturned face and outstretched arm"))
        break
      case 'a316':
        replace("A very expensive pig",'316_1',closeup('316_1',[13,43,43,39],"At the feet of Chastity"))
        replace("A bed inside a letter",'316_2',closeup('316_2',[4,2,65,50],"A bed inside the initial"))
        break
      case 'a352':
        replace("News from the Dutch coas",'352_1',closeup('352_1',[71,44,29,53],"The fence at the edge of the beach"))
        replace("A silver line",'352_2',closeup('352_2',[15,31,52,56],"The loops of the ruff behind the ear"))
        break
      case 'a256':
        replace("A large square in Rome",'256_1',closeup('256_1',[8,54,47,46],"The figures at the foot of the statue"))
        replace("A closer inspection",'256_2',closeup('256_2',[21,31,58,45],"The figure with a raised weapon"))
        break
      case 'a359':
        replace("The cost of an interrupt",'359_1',closeup('359_1',[16,9,56,58],"The spoon suspended above the bowl"))
        replace("An Oxford shop",'359_2',closeup('359_2',[47,37,47,61],"The kneeling butcher"))
        break
      case 'a281':
        replace("A visitor to a bedroom",'281_1',closeup('281_1',[69,2,31,64],"The curtains and pillow"))
        replace("Joseph has brought his s",'281_2',closeup('281_2',[0,5,47,66],"Joseph looking up from his reading"))
        break
      case 'a357':
        replace("The laundry basket",'357_1',closeup('357_1',[38,58,35,41],"The basket beside the desk"))
        replace("A different address in B",'357_2',closeup('357_2',[0,21,69,68],"The figures gathered below the Virgin"))
        break
      case 'a288':
        replace("The last piece of dry la",'288_1',closeup('288_1',[3,44,63,56],"The crowded ledge"))
        replace("A name overheard",'288_2',closeup('288_2',[20,23,72,60],"The hunter bending over Procris"))
        break
      case 'a238':
        replace("Twenty gold florins",'238_1',closeup('238_1',[19,5,66,67],"The relief framed by stone tracery"))
        replace("What to do with the corn",'238_2',closeup('238_2',[19,36,68,43],"The dragon beneath the horse"))
        break
      case 'a286':
        replace("The men with swords",'286_1',closeup('286_1',[28,51,71,49],"The tangle of falling bodies"))
        replace("The other man in the stu",'286_2',closeup('286_2',[22,26,52,63],"The painter at his easel"))
        break
      case 'a263':
        replace("The well in the way",'263_1',closeup('263_1',[8,7,61,72],"The gallery spanning the courtyard"))
        replace("A larger customer",'263_2',closeup('263_2',[10,2,65,63],"The chapel dome and its flanking towers"))
        break
      case 'a314':
        replace("The man at the foot of t",'314_1',closeup('314_1',[34,7,47,72],"The men at the ladder"))
        replace("Behind the altar",'314_2',closeup('314_2',[11,13,81,40],"The open book in Francis’s hands"))
        break
      case 'a331':
        replace("Two boats and one fisher",'331_1',closeup('331_1',[0,17,76,53],"The net beside the boat"))
        replace("The price of a wall of p",'331_2',closeup('331_2',[5,38,90,42],"Two tiers of small scenes"))
        break
      case 'a336':
        replace("The little couple on the",'336_1',closeup('336_1',[1,44,49,51],"The two kneeling donors"))
        replace("A different way of holdi",'336_2',closeup('336_2',[19,21,61,50],"The blessing hand and the globe"))
        break
      case 'a348':
        replace("The wrong name in large",'348_1',closeup('348_1',[15,19,70,53],"The printer’s device"))
        break
      case 'a247':
        replace("A hand up to the mouth",'247_1',closeup('247_1',[9,3,86,63],"The head resting against the hand"))
        replace("The other side of a cros",'247_2',closeup('247_2',[13,13,72,51],"The body against the cross"))
        break
      case 'a355':
        replace("A difficult present",'355_1',closeup('355_1',[12,10,73,52],"The fruit that forms the emperor’s face"))
        replace("A cold wind in Vienna",'355_2',closeup('355_2',[15,12,76,58],"The profile in the gnarled trunk"))
        break
      case 'a333':
        replace("Five vacancies next year",'333_1',closeup('333_1',[1,33,41,64],"The councillors to the Virgin’s right"))
        replace("Another surface entirely",'333_2',closeup('333_2',[8,46,84,53],"The hem of the vestment against the tiled floor"))
        break
      case 'a234':
        replace("A church out of the rive",'234_1',closeup('234_1',[21,18,56,67],"The three arches above the altar"))
        replace("The flower",'234_2',closeup('234_2',[7,4,91,45],"The space between the two hands"))
        break
      case 'a325':
        replace("A roof with a piece miss",'325_1',closeup('325_1',[4,33,54,62],"The open room of the Annunciation"))
        replace("Somebody has to walk",'325_2',closeup('325_2',[4,34,55,62],"The company inside the temple"))
        break
      case 'a206':
        replace("An expensive foot",'206_1',closeup('206_1',[9,19,83,47],"The two curving branches"))
        replace("The poultry trade",'206_2',closeup('206_2',[14,5,57,80],"The raised weapons and interlocking arms"))
        break
      case 'a191':
        replace("A little too late for a",'191_1',closeup('191_1',[16,10,65,51],"Marie’s hair beneath the circlet"))
        replace("How soft is too soft?",'191_2',closeup('191_2',[27,3,46,46],"The Magdalene’s covered vessel"))
        break
      case 'a261':
        replace("The contents of a vase",'261_1',closeup('261_1',[24,5,54,56],"The three figures supporting the urn"))
        replace("Two appearances at Saint",'261_2',closeup('261_2',[1,26,66,73],"The two heads on their pillows"))
        break
      case 'a243':
        replace("A serviceable cross",'243_1',closeup('243_1',[25,0,49,100],"The central Crucifixion"))
        replace("Two beds in Dortmund",'243_2',closeup('243_2',[0,41,72,58],"The bed beneath the red canopy"))
        break
      case 'a311':
        replace("The best seat in the hou",'311_1',closeup('311_1',[2,2,66,78],"The block cutter beside the window"))
        replace("Four men and a press",'311_2',closeup('311_2',[2,11,62,63],"The type cases by the windows"))
        break
      case 'a229':
        replace("A letter from the king",'229_1',closeup('229_1',[17,4,64,56],"The king seated in judgement"))
        replace("Two appointments with th",'229_2',closeup('229_2',[11,36,77,43],"The curtains drawn back at the tomb"))
        break
      case 'a356':
        replace("The boy who has heard so",'356_1',closeup('356_1',[0,51,66,49],"The child among the petitioners"))
        replace("A door opens in the dark",'356_2',closeup('356_2',[0,0,49,69],"Joseph at the door"))
        break
      case 'a280':
        replace("A tree grows out of a de",'280_1',closeup('280_1',[26,7,47,78],"The foot of the cross"))
        replace("An earlier attempt to st",'280_2',closeup('280_2',[5,61,49,39],"The dog asleep on the floor"))
        break
      case 'a239':
        replace("Ten pounds of alabaster",'239_1',closeup('239_1',[14,2,73,60],"The mourner’s hood and folded drapery"))
        replace("Four years at Vic",'239_2',closeup('239_2',[27,4,48,88],"The central division of the altarpiece"))
        break
      case 'a307':
        replace("The dog changes sides",'307_1',closeup('307_1',[54,19,46,80],"The soldier stepping over the dog"))
        replace("The dog changes sides",'307_2',closeup('307_2',[0,19,46,80],"The dog on the other side in the print"))
        break
      case 'a200':
        replace("Something under the tabl",'200_1',closeup('200_1',[0,51,45,49],"The plant at the lower left"))
        replace("Two visits to the Virgin",'200_2',closeup('200_2',[11,29,76,60],"The two figures beneath the vault"))
        break
      case 'a207':
        replace("A job with a deadline",'207_1',closeup('207_1',[6,7,87,54],"The emblems in Faith’s hands"))
        replace("A much smaller piece of",'207_2',closeup('207_2',[25,1,68,45],"Pearls along the hair"))
        break
      case 'a241':
        replace("In the beginning",'241_1',closeup('241_1',[0,0,48,59],"The opening scenes of Creation"))
        replace("An orderly creation",'241_2',closeup('241_2',[2,1,63,57],"Two gestures of creation"))
        break
      case 'a193':
        replace("A hand with nothing in i",'193_1',closeup('193_1',[3,0,89,48],"The head and shoulders of the effigy"))
        break
      case 'a287':
        replace("The spare chair",'287_1',closeup('287_1',[33,21,67,60],"The expanse of upholstery beside Mary"))
        replace("An empty panel",'287_2',closeup('287_2',[42,11,58,72],"The paper pinned to the canvas"))
        break
      case 'a213':
        replace("Getting the fish ashore",'213_1',closeup('213_1',[15,35,46,64],"The figures stooping over the catch"))
        replace("The linen cupboard",'213_2',closeup('213_2',[43,31,40,46],"Folded linen among the provisions"))
        break
      case 'a209':
        replace("Where the weight goes",'209_1',closeup('209_1',[24,14,54,43],"The satyr above the waist"))
        replace("The men at the ends of t",'209_2',closeup('209_2',[14,18,66,63],"The hands supporting Christ"))
        break
      case 'a188':
        replace("The flower with the miss",'188_1',closeup('188_1',[8,7,36,47],"Yellow flowers in the lattice"))
        replace("A design lying flat",'188_2',closeup('188_2',[26,20,49,56],"The leaves around the central medallion"))
        break
      case 'a217':
        replace("The view from across the",'217_1',closeup('217_1',[39,3,61,78],"The converging rooflines"))
        replace("Somewhere to put the dec",'217_2',closeup('217_2',[8,29,64,59],"The figures beneath the cornice"))
        break
      case 'a203':
        replace("A lion too many",'203_1',closeup('203_1',[0,1,73,51],"The lions flanking the fruit"))
        replace("Between the walls",'203_2',closeup('203_2',[11,12,75,66],"The flower inside the interlace"))
        break
      case 'a208':
        replace("A murder in Florence",'208_1',closeup('208_1',[25,39,50,37],"The attack beneath Giuliano’s portrait"))
        replace("The other escape",'208_2',closeup('208_2',[24,39,51,37],"The defence beneath Lorenzo’s portrait"))
        break
      case 'a196':
        replace("The woman in black",'196_1',closeup('196_1',[4,22,69,55],"The women in white"))
        break
      case 'a211':
        replace("A very low viewpoint",'211_1',closeup('211_1',[21,23,57,47],"The boy bending over his foot"))
        replace("A prize in the palm",'211_2',closeup('211_2',[23,14,61,54],"The gilded head of Paris"))
        break
      case 'a212':
        replace("A customer at the counte",'212_1',closeup('212_1',[0,5,61,76],"A glimpse of the road through the stall"))
        replace("A second sort of propert",'212_2',closeup('212_2',[31,15,69,70],"The lettering on the board"))
        break
      case 'a222':
        replace("A sheet for a sculptor",'222_1',closeup('222_1',[39,24,61,73],"Joseph stepping away from the bed"))
        replace("A label on the floor",'222_2',closeup('222_2',[7,50,85,48],"The pavement beneath the witnesses"))
        break
      case 'a202':
        replace("Where the oil comes from",'202_1',closeup('202_1',[5,7,63,67],"One olive tree and the branching lamp"))
        replace("Four corners to fill",'202_2',closeup('202_2',[50,14,42,70],"The widening lines of the right-hand page"))
        break
      case 'a210':
        replace("The master of the dragon",'210_1',closeup('210_1',[34,17,49,60],"The splayed limbs"))
        replace("The god who has lost his",'210_2',closeup('210_2',[27,13,45,39],"Mercury’s raised chin"))
        break
      case 'a189':
        replace("The man at the bottom",'189_1',closeup('189_1',[21,73,58,27],"The lowest lights of the window"))
        replace("The last few feet",'189_2',closeup('189_2',[22,0,56,61],"The narrowing spaces at the apex"))
        break
      case 'a198':
        replace("The most difficult word",'198_1',closeup('198_1',[5,54,62,41],"The black initial beside the insect"))
        replace("Writing between the line",'198_2',closeup('198_2',[4,0,92,30],"The two insects above the writing"))
        break
      case 'a218':
        replace("The wrong end of the sto",'218_1',closeup('218_1',[4,7,58,75],"Joseph turning as he leaves"))
        replace("How to get out of a shir",'218_2',closeup('218_2',[6,8,69,69],"The loop of cloth below the elbow"))
        break
      case 'a205':
        replace("What is holding him up?",'205_1',closeup('205_1',[0,39,68,58],"The grey sleeve across Christ’s body"))
        break
      case 'a204':
        replace("The order",'204_1',closeup('204_1',[14,13,57,64],"The arms and the painted border"))
        replace("Something that looks lik",'204_2',closeup('204_2',[22,1,56,67],"One blue tree above the central star"))
        break
      case 'a199':
        replace("A pear with a problem",'199_1',closeup('199_1',[15,54,75,45],"The pear and its bent stalk"))
        replace("A letter takes shape",'199_2',closeup('199_2',[5,0,89,45],"The birds above the ruled letters"))
        break
      case 'a220':
        replace("A saint from Classe",'220_1',closeup('220_1',[3,43,65,55],"Catherine’s hand at her breast"))
        replace("Which page?",'220_2',closeup('220_2',[12,49,88,51],"The Child and the gilt scroll"))
        break
      case 'a216':
        replace("A lady with two surnames",'216_1',closeup('216_1',[29,36,69,64],"The striped sleeve and the hand on the chair"))
        replace("What the money does",'216_2',closeup('216_2',[26,46,63,50],"The fallen strongbox"))
        break
      case 'a227':
        replace("The jaws",'227_1',closeup('227_1',[41,5,59,71],"The jaws of Hell"))
        replace("Who is doing the pulling",'227_2',closeup('227_2',[23,22,73,76],"The first figures at the entrance"))
        break
      case 'a197':
        replace("A centaur clears a space",'197_1',closeup('197_1',[1,12,65,62],"The press of fighting on the left"))
        replace("The cost of a hand",'197_2',closeup('197_2',[15,23,77,68],"The figures in the surviving fragment"))
        break
      case 'a195':
        replace("Where would you put the",'195_1',closeup('195_1',[29,34,56,59],"The lock on the front of the casket"))
        replace("Where would you put the",'195_2',closeup('195_2',[32,27,56,57],"The carving around the lock"))
        break
      case 'a225':
        replace("A room with a reading or",'225_1',closeup('225_1',[51,7,43,44],"The ladder in the upper register"))
        replace("Somebody has to turn rou",'225_2',closeup('225_2',[14,9,79,60],"The kneeling Virgin"))
        break
      case 'a228':
        replace("A concert at Tortosa",'228_1',closeup('228_1',[62,3,38,83],"The musicians on the right"))
        replace("A concert at Tortosa",'228_2',closeup('228_2',[2,19,58,72],"The players on the opposite side"))
        break
      case 'a194':
        replace("The man on the ground",'194_1',closeup('194_1',[18,17,33,67],"The miniature on the left-hand page"))
        break
      case 'a214':
        replace("The weather over the bat",'214_1',closeup('214_1',[26,17,54,72],"The opening between the arches"))
        replace("A good place for a weed",'214_2',closeup('214_2',[9,7,62,80],"The columns beside the broken arcade"))
        break
      case 'a219':
        replace("Twenty-eight centimetres",'219_2',closeup('219_2',[41,53,56,47],"The book held open"))
        replace("A fourth sister",'219_1',closeup('219_1',[24,39,58,61],"Hands over the chessboard"))
        break
      case 'a223':
        replace("What the child is sittin",'223_1',closeup('223_1',[12,64,76,35],"The Virgin’s pointed shoes"))
        replace("The attraction of a face",'223_2',closeup('223_2',[22,5,52,65],"The folds framing the Virgin’s face"))
        break
      case 'a221':
        replace("Somebody has come in",'221_1',closeup('221_1',[33,56,66,43],"The pen and spectacles"))
        replace("Two little windows",'221_2',closeup('221_2',[17,8,59,82],"Reflections in the two lenses"))
        break
      case 'a215':
        replace("A vacancy for two season",'215_1',closeup('215_1',[0,32,56,68],"The gardeners at work"))
        replace("The end of the blade",'215_2',closeup('215_2',[36,58,64,42],"The blades and the lower margin"))
        break
      case 'a226':
        replace("The best possible custom",'226_1',closeup('226_1',[0,37,35,39],"Mark in the cobbler’s shop"))
        replace("A new pair of shoes",'226_2',closeup('226_2',[7,46,56,39],"The shoes on the counter"))
        break
      case 'a224':
        replace("The date beneath the sho",'224_1',closeup('224_1',[6,17,86,51],"The Child on the Virgin’s knee"))
        replace("The date beneath the sho",'224_2',closeup('224_2',[6,14,69,80],"The folds at the base of the throne"))
        break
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
  return {render,after,begin,results,illustrate,related,enlargeEssay,crop}
})()
