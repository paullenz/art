const visits=(()=>{
 const ox='https://www.ashmolean.org/',ng='https://www.nationalgallery.org.uk/'
 const early=ox+'early-italian-art-gallery',renaissance=ox+'node/158711',exhibition=ng+'exhibitions/van-eyck-the-portraits'
 const add=(id,a,year,title,file,size,credit='Public-domain painting · Wikimedia Commons')=>{
  W[id]={id,a,year,title,file,size,credit,path:'plates/'+id+'.jpg'}
  A[a].keys.push(id)
 }
 const peel='Photograph by Mike Peel (www.mikepeel.net), resized|by-sa/4.0'
 add('15_7',15,1468,'The Hunt in the Forest','Paolo_Uccello_-_The_Hunt_in_the_Forest_-_WGA23239.jpg',[1581,600])
 add('11_14',11,1453,'The Virgin and Child with Angels and a Dominican Saint · with studio','At_Ashmolean_Museum_2026_181.jpg',[1340,1497],peel)
 add('18_11',18,1485,'Saint Jerome reading in a Landscape','At_Ashmolean_Museum_2026_165.jpg',[1284,1500],peel)
 Object.assign(objectFiles,{
 '15_7':['c. 1465–70','Tempera and oil with traces of gold on panel · 73.3 × 177 cm','Ashmolean Museum, Oxford · WA1850.31','The proportions suggest a spalliera, a furnishing viewed at about shoulder height. Its first owner and the precise room remain unknown.',['Ashmolean · The Hunt in the Forest',ox+'hunt-forest']],
 '11_14':['c. 1450–55','Tempera and gilding on panel · triptych','Ashmolean Museum, Oxford · WA1850.5','Fra Angelico and studio. Peter and Paul occupy the wings. Notice how the central group changes scale within its own architectural frame.',['Ashmolean · Early Italian Art',early]],
 '18_11':['c. 1480–90 · gallery dating','Tempera and possibly oil on panel','Ashmolean Museum, Oxford · WA1899.CDEF.P1','Bellini places the reader at the threshold of a rocky shelter. The Ashmolean describes the panel as recently reframed. Compare the edge of the opening with the physical frame.',['Ashmolean · Italian Renaissance',renaissance]],
 '15_2':['c. 1470','Oil on canvas · 55.6 × 74.2 cm','National Gallery, London · NG6294','The princess has already secured the dragon on a lead while the mounted saint strikes. Test how two episodes can coexist in a single space.',['National Gallery · Saint George and the Dragon',ng+'paintings/paolo-uccello-saint-george-and-the-dragon']],
 '15_4':['Probably about 1438–40','Egg tempera with some oil on poplar · 182 × 320 cm','National Gallery, London · NG583','The London painting is one of three panels. Check the loan information before travelling.',['National Gallery · The Battle of San Romano',ng+'paintings/paolo-uccello-the-battle-of-san-romano']]
 })
 const places={
 oxford:{city:'Oxford',name:'Ashmolean Museum',address:'Beaumont Street, Oxford OX1 2PH',image:'15_7',list:['11_14','18_11','15_7'],focus:'15_7',
 title:'How far into a picture can you get?',
 intro:'A folding shrine, a man reading at the mouth of a cave and a hunt disappearing into the night. In two neighbouring galleries, find out how much a painter can change the distance between you and a piece of wood.',
 start:'Take the lift or stairs to Level 2. Begin in Early Italian Art, Gallery 42, then go to Italian Renaissance, Gallery 43. For the short visit go straight to 43.',
 practical:'General admission is free. Individuals can walk in. Advance booking is recommended at busy times. Normally 10am–5pm, last entry 4.45pm. Check holiday closures before leaving.',
 access:'Level access and lifts serve the galleries. Pick up a folding stool if available. Choose a position clear of circulation routes. Use dry drawing materials. Respect no-photo signs and loan restrictions. No flash, selfie sticks or tripods.',
 links:[['Opening, booking and closures',ox+'plan-your-visit'],['Floor plan and visitor rules (PDF)',ox+'sitefiles/ashmolean-museum-floor-plan-oct-2026'],['Access and seating',ox+'access'],['Photography and FAQs',ox+'faqs'],['Gallery 42',early],['Gallery 43',renaissance]],
 break:'After Gallery 42, take five minutes away from the pictures. In Gallery 43 Bellini also gives us several places to look. Where would you put the hinges in his landscape?',
 long:'In Gallery 43 find Botticelli’s Virgin and Child Enthroned if the loan is hanging. Compare the amount of space it takes to enthrone two people with the space Fra Angelico gives an entire company. If it is away, use another enthroned Virgin in 42. Back at the Hunt the four most conspicuous tree trunks divide up the wood. Where does a horse get through?',
 finish:'Was there a picture that made you step back, move closer or lean to one side? What came into view when you moved?'},
 london:{city:'London',name:'National Gallery',address:'Trafalgar Square, London WC2N 5DN',image:'30_4',list:['15_2','17_14','30_4'],focus:'30_4',
 title:'What comes across the frame?',
 intro:'Follow a lance, a spear and a sleeve. Two pictures made for very different encounters share a room. A third asks what happens when the person inside the picture appears to notice you.',
 start:'Enter via the Sainsbury Wing. Start on Level 2 in Room 62, then use the current floor plan to reach Room 15. Allow time for diversions. The short visit starts in Room 15.',
 practical:'The permanent collection is free. Book free fast-track entry or walk up. Normally 10am–7pm, Fridays until 9pm. Closed 24–26 December and 1 January. Allow extra time for entry.',
 access:'For step-free entry use the Getty Entrance. Lifts and folding stools are available. Ask staff for help finding one. Use pencil on paper no larger than A3, clear of doorways. Take personal photos only where allowed. Follow signs and separate exhibition rules.',
 links:[['Admission, hours and photography',ng+'visiting/plan-your-visit'],['Level 2 map and closures',ng+'visiting/floorplans'],['Access and seating',ng+'visiting/access/'],['Sketching rules',ng+'visiting/sketching-in-the-gallery'],['Room 62',ng+'visiting/floorplans/level-2/room-62'],['Room 15',ng+'visiting/floorplans/level-2/room-15']],
 break:'Before leaving Room 62, find a seat or use a stool. George’s lance has found its target. What, precisely, are the satyrs doing with the spear?',
 long:'In Room 15, choose another portrait with a turning sitter. Start with the lower edge. Can you tell what the person is leaning on? Look back at Titian’s parapet. Which of the two would you rather approach? Use another nearby portrait if the hang changes.',
 finish:'If the three scenes came to life, which action would be over first? What gave you that sense of timing?'}
 }
 const stops={
 '11_14':{room:'42',work:'A little building in gold',weeks:[3,5,6,9,15],essay:'a11',pair:'1_6',url:early,
 predict:'From across the room, will you notice the seated figures first or the gold around them?',
 look:['Stand far enough away to see the outer tips of both wings at once. Two men have almost a whole panel each. How many people share the middle? Who would you take for the most important person here if you went by space alone?','Move a little to one side, or turn your head from a seat. As the light catches the gold, does the painted shadow in a fold of cloth change too?','Without touching the frame, follow the hinges and imagine the wings swinging shut. Who would disappear first? How often the picture travelled is harder to tell.'],
 compare:'On screen it’s easy to miss a difference in size. Duccio’s panel stands 4.5 metres high. How far back would you have to go to see the top of it?',
 other:'In Gallery 42 look for Fra Angelico’s Crucifixion, WA2024.83. Follow a gold boundary past a painted body. Without hinges, what else marks the limit of the sacred space?',
 revise:'What did you notice about the gold, the frame or the figures here that you missed in the photograph?'},
 '18_11':{room:'43',work:'How quiet is the desert?',weeks:[3,12,15,22],essay:'a18',pair:'18_2',url:renaissance,
 predict:'Will the reader seem cut off from other people, or within easy reach of them?',
 look:['Across the bright page and beyond the edge of the rock, a glimpse of road or buildings gives away the world outside. How far would Jerome have to turn to see it?','Is the ground below his feet as bright as the distant town? Where could you get a foothold on the way there?','In the gallery, step sideways or shift in your seat. The light on the gilded frame moves with you. The shadow in the mouth of the cave stays put.'],
 compare:'In another painting of Jerome, Bellini gives the saint an animal companion. Which Jerome seems more absorbed in his own company?',
 other:'In Gallery 43 look between two trees at the front of Uccello’s Hunt. What gets in the way of a clear path into the distance?',
 revise:'How much of the world outside his shelter can Jerome see? Would you still describe him as solitary?'},
 '15_7':{room:'43',work:'The horse that refuses to vanish',weeks:[7,10,12,17,18,20,24],essay:'t11',pair:'15_2',url:ox+'hunt-forest',
 predict:'The panel is 177 cm wide, about an adult’s arm span. From the middle, will you be able to take in both ends at once?',
 look:['Begin several paces back, if space permits. Pick the point where you expect the hunters to disappear. Use one spear, one fallen branch and the diminishing dogs to test whether all three really take you there.','A rump, a turning neck, a flash of red. Which of these near the edges catches your eye just as the hunt is racing away from you?','From one side, or seated with the panel off centre, follow the spear, fallen branch and dogs again. Find the smallest highlight in the foliage you can reliably see. The museum records traces of gold. Which glints could equally well be yellow paint or reflected gallery light?'],
 compare:'In London you can see exactly where Uccello’s lance will strike. Here, how far into the forest can you follow the line of a spear?',
 other:'In Gallery 43 look for Bellini’s Saint Jerome. Follow a bank or path from near to far and find the point where it disappears. If the room is closed, use the long painted furniture panels in 42 or the image here.',
 revise:'If this painting hung in a house, how large a room would it need? Which details of that room can we only guess at?'},
 '15_2':{room:'62',work:'Two endings for one dragon',weeks:[11,12,18,19],essay:'a15',pair:'15_7',url:ng+'paintings/paolo-uccello-saint-george-and-the-dragon',
 predict:'Which will you spot first, the knight’s lance or the princess’s lead?',
 look:['The cave curves much like the dragon. Is the animal coming out of the rock or heading back in?','Trace the line from the princess’s hand to the dragon. Then follow the lance from the opposite side. Which of the two people appears to have the animal under control?','From further back, which line disappears first? Who seems to be winning now? You can also try this seated by reducing the image on screen.'],
 compare:'In the Oxford Hunt the spears point into the depths of the forest. Here the lance and the princess’s lead take us to the same dragon.',
 other:'In Room 62 the little satyrs in Venus and Mars have a long shaft to carry and a shell to blow. Which comes closer to the sleeping man’s head?',
 revise:'How could the princess already have the dragon on a lead while George is still fighting it?'},
 '17_14':{room:'62',work:'A joke nearly six feet wide',weeks:[5,10,17,18],essay:'a17',pair:'15_7',url:ng+'paintings/sandro-botticelli-venus-and-mars',
 predict:'Will you be able to see the insects and read the expression of Venus without moving your head?',
 look:['Near the sleeper’s ear are two possible sources of noise, a shell and a few insects. Which part of the joke can you still see from across the room?','Follow Venus’s gaze from directly in front of her, then from the middle of the panel. Where do the two seem most like a couple?','Both helmet and dress catch the light. Where does the cloth come closest to gleaming like metal?'],
 compare:'The Hunt is only a few centimetres wider. Which painter makes your eye travel further across much the same width?',
 other:'In Room 62 choose another long painting with something happening near one end. Can you still tell what’s going on from the other?',
 revise:'Where in a house might a painting this wide have hung? How much can its size tell us about a possible wedding gift?'},
 '30_4':{room:'15',work:'How near is a stranger?',weeks:[1,13,22,24],essay:'a30',pair:'32_7',url:ng+'paintings/titian-portrait-of-gerolamo-barbarigo',
 predict:'How close would this man seem if you could see only his face? His sleeve takes up quite a bit of the space between you.',
 look:['Start far enough back to lose the little ridges in the fabric. Can you still feel the sleeve coming towards you once all you can see is its outline?','Move closer if there is space. A fold spills across the top of the ledge. Is there room beside his elbow to rest your hand?','Stay where you are and let your eye move between the white linen and the lower sleeve. What colour would you call the sleeve here?'],
 compare:'In Lotto’s portrait online, Andrea Odoni holds something out to us. Here we get an elbow. Which sitter seems to expect a reply?',
 other:'In Room 15 choose another portrait with a turning head. What comes between you and the sitter where Titian put his parapet?',
 revise:'When you first saw the portrait, how close did the sitter seem? Has that changed now you’ve seen the size of his sleeve?'},
 '16_2':{room:'63',work:'How long can three men sleep?',weeks:[11,15,19,22],essay:'a16',pair:'19_4',url:ng+'paintings/andrea-mantegna-the-agony-in-the-garden',
 predict:'The picture is only eighty centimetres wide. From the opposite side of the room, where do you first spot danger? In what the angels carry or in the people coming along the road?',
 look:['Spend four minutes at a distance. Where does the ground fall away most sharply? Follow the ledge as far as you can and reckon how many strides separate the nearest soldier from the nearest sleeper.',
 'For the next four minutes come closer. Could you direct a friend to a bend in the path using a bird or an animal as a landmark? Online, return to the whole panel after each enlargement.',
 'Give the edges four minutes. What time of day is it beyond the kneeling figure? Is there a colour or shadow that makes you hesitate? If people block your view, start with the sky and come back to the feet.'],
 compare:'In Memling’s Passion, trace the route to the arrest using buildings. Then try giving directions in Mantegna without once mentioning a person. Which painter makes the length of the walk matter more?',
 other:'Look for Giovanni Bellini’s Agony in the Garden, NG726. Find the single cup in place of a collection of instruments. Compare the colour of the cloud with the colour of Christ’s clothing. The museum links below also work away from the gallery.',
 revise:'How long do the sleepers have before the soldiers arrive? Was there a bend in the road you missed at first?'},
 '12_1':{room:'C',work:'The smallest people in the room',weeks:[1,9,13,14],essay:'a12',pair:'12_10',url:ng+'paintings/jan-van-eyck-the-arnolfini-portrait',
 predict:'At what distance do you expect the mirror to become a second scene?',
 look:['The window, the joined hands and the tiny disc take up very different amounts of space. Which would take up most of your account of the picture?','How far away can you stand and still distinguish people in the reflection? If the room is crowded, see what you can make out from where you are.','Count the figures before reading the writing above the glass. Does the name make you feel any more certain you recognise a face?'],
 compare:'When you’ve seen the enlarged mirror, go back to the whole painting. Can you still pick out the visitors in the doorway?',
 other:'For a free alternative, return to Room 62. How close must you get to Mars before you spot the wasps?',
 revise:'What could you make out in the mirror here? What only became clear in the enlargement?'}
 }
 const key='history-of-looking.visits.v1'
 let notes={}
 try{notes=JSON.parse(localStorage.getItem(key))||{}}catch{}
 const date=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/London'})
 const city=id=>places.oxford.list.includes(id)?'oxford':'london'
 const label=id=>id==='30_4'?'Portrait of Gerolamo (?) Barbarigo':W[id].title
 const routeTo=id=>'visits/'+city(id)+'/'+id
 const room=id=>id==='12_1'?'Gallery C · Level 0 · ticketed at last check':(city(id)==='oxford'?'Gallery ':'Room ')+stops[id].room+' · Level 2'
 const routeNames={short:'20 min',core:'75 min',long:'2 hours'}
 const heading=id=>(W[id].attribution||artist(W[id]).title)+' · '+label(id)
 const when=()=>date()>'2027-01-25'?'Room information is over a month old. Check each museum link before travelling.':'Locations can change. Check the museum links on the day.'
 const fieldNames={before:'Before the visit',seen:'What I could see',after:'On reflection'}
 const fields=id=>Object.entries(fieldNames).map(([k,name])=>`<label>${name}<textarea data-field="${k}" rows="3" placeholder="${k==='before'?'What interests you?':k==='seen'?'Where were you standing? What caught your eye?':'What, if anything, has changed your mind?'}"></textarea></label>`).join('')
 // Each stop has a self-contained visit and its original lesson activity.
 // Both use the same route, object links and saved notes.
 const studies={
 flight:{venue:'Louvre · Cour Carrée and the Henri II stair',title:'Predict the landing from the courtyard',time:25,week:4,body:()=>`
 <p>Use the photographs throughout if access to the stair is restricted. Start in the Cour Carrée facing the west side. Find the length of wall south of the central pavilion in ${link('164_1','the courtyard view')}. Allow five minutes to choose the door behind which you would expect to meet a stair. Mark one clue above head height and one at ground level.</p>
 <h2>Ten minutes with a plan</h2>
 <p>Turn ${link('166_2','du Cerceau’s plans')} until the word for courtyard lies in front of you. Start on the right-hand plan and trace a route to the first long flight. Count the window openings you pass on the way. When you reach the landing, where do you expect the light to come from?</p>
 <h2>Ten minutes inside</h2>
 <p>Use ${link('164_2','the staircase photograph')}. Decide which hand would be nearest the light as you turn. If the turn is hard to read, sketch both possibilities. What could a friend standing on the stairs check for you? Visitors today may have to take a different route.</p>`,
 reading:()=>`
 <p>If the stair is closed, the photographs give us the view from both sides of the wall. Start in the Cour Carrée facing west. In ${link('164_1','the courtyard view')}, just south of the central pavilion, which door looks as though it might lead to a staircase? The best clue may be well above the heads of the visitors.</p>
 <h2>The first flight</h2>
 <p>Turn ${link('166_2','du Cerceau’s plans')} until the word for courtyard lies in front of you. Start on the right-hand plan and trace a route to the first long flight. Count the window openings you pass on the way. When you reach the landing, where do you expect the light to come from?</p>
 <h2>Turning on the landing</h2>
 <p>In ${link('164_2','the staircase photograph')}, which hand would be nearer the light as you turn? The photograph leaves some room for doubt and visitors today may have to take a different route.</p>`},
 fountaincorner:{venue:'Paris · Les Halles, Petit Palais and Louvre online',title:'Return a fountain to a corner',time:30,week:7,body:()=>`
 <p>Draw two streets meeting at a right angle. From ${link('165_3','the account of the fountain')} put two arches on one street and one on the other. Spend five minutes tracing both approaches with a pencil. At what point on each street can you see round the corner?</p>
 <h2>Fifteen minutes with the displaced figures</h2>
 <p>Open the Petit Palais record from the study. Give each upright nymph a paper strip. Try sharing a support between the two neighbouring arches and then giving each arch two supports of its own. Which scheme can accommodate five women? The difficulty comes at the corner.</p>
 <p>Cut a strip for ${link('165_2','the reclining nymph')} in the ratio of height to width given by the Louvre. Where might a figure of those proportions fit? Try the strip in two places.</p>
 <h2>Ten minutes in the square</h2>
 <p>Return to the photograph of the fountain under repair. Separate the date of the royal entry, the removal of the horizontal relief and the replacement of the vertical figures. Why might a visitor have to go to two different addresses to see an original carving and the fountain at work?</p>`,
 reading:()=>`
 <p>Imagine approaching the fountain along either of two streets that meet at a right angle. As ${link('165_3','the account of the fountain')} explains, one street had two arches and the other only one. How close to the corner would you have to get to discover the third?</p>
 <h2>Five women for three arches</h2>
 <p>The Petit Palais record shows the upright nymphs. If each arch had two supports to itself, there would be room for six women. What happens to the count when two arches share a support? The difficulty comes at the corner.</p>
 <p>The Louvre gives the height and width of ${link('165_2','the reclining nymph')}. Even before seeing her, you might wonder where a figure of those proportions could fit among the others.</p>
 <h2>Back in the square</h2>
 <p>The photograph of the fountain under repair belongs to a much later episode than the royal entry. The removal of the horizontal relief and the replacement of the upright figures have histories of their own. Why might a visitor now need two addresses to see an original carving and the fountain at work?</p>`},
 gallerymusic:{venue:'Louvre · Salle des Caryatides',title:'Give the musicians a sightline',time:20,week:12,body:()=>`
 <p>Spend four minutes on ${link('165_4','the four figures')}. Follow two folds to their upper ends. Where does the fabric pull tight under a load and where does it hang free?</p>
 <h2>Eight minutes across the room</h2>
 <p>Use ${link('166_3','the raised end in the book')}. Place a dancer below the steps and a guest at the top. Draw a side view of the gallery opposite. Could a seated musician see a signal from the guest over the rail? Mark any heights you had to guess.</p>
 <h2>Eight minutes to change the room</h2>
 <p>Read ${link('a165','Goujon’s career')} and the museum history of the hall. Strike out anything in your side view that depends on a later doorway, a sculpture now standing in the room or the modern treatment of the ceiling. Which change makes the greatest difference to what the musician can see?</p>`,
 reading:()=>`
 <p>On ${link('165_4','the four figures')}, follow a fold to its upper end. Where does the fabric pull tight under a load and where does it hang free?</p>
 <h2>A signal from across the room</h2>
 <p>In ${link('166_3','the raised end in the book')}, imagine a dancer below the steps and a guest at the top. Could a seated musician in the opposite gallery see a signal from the guest over the rail? A few inches either way would make quite a difference.</p>
 <h2>What the musician could see</h2>
 <p>The account of ${link('a165','Goujon’s career')} and the museum’s history of the hall help us to look past the later doorways, the sculptures now in the room and the present ceiling. Which change makes the greatest difference to the view from the gallery?</p>`},
 prospect:{venue:'Wollaton and Hardwick · online exterior study',title:'Find the entrance without using the path',time:25,week:11,body:()=>`
 <p>Give the two houses the same width on screen. For five minutes ignore the lawns, paths and visitors. At ${link('167_1','Wollaton')} circle the most expensive-looking feature. At ${link('167_2','Hardwick')} mark the deepest shadow. Where would you knock at each house?</p>
 <h2>Ten minutes in the listings</h2>
 <p>Use the Historic England descriptions to test both decisions. At Wollaton identify the side you have actually been looking at. At Hardwick compare the description of the opposite side with the entrance side. How little would have to change for you to pick the wrong door?</p>
 <h2>Ten minutes for a client</h2>
 <p>Return to ${link('a167','Smythson’s patrons')}. Suppose a guest arrives late, after the household has gone inside. Could you guide a visitor to the right door using only the stonework? Which of your landmarks would still be visible at dusk?</p>`,
 reading:()=>`
 <p>Give the two houses the same width on screen and ignore the lawns, paths and visitors. At ${link('167_1','Wollaton')} the most expensive piece of decoration might be a clue to the entrance. At ${link('167_2','Hardwick')} the deepest shadow might be a better guide. Where would you knock at each house?</p>
 <h2>Which side of the house?</h2>
 <p>Use the Historic England descriptions to test both decisions. At Wollaton identify the side you have actually been looking at. At Hardwick compare the description of the opposite side with the entrance side. How little would have to change for you to pick the wrong door?</p>
 <h2>A late arrival</h2>
 <p>Return to ${link('a167','Smythson’s patrons')}. Suppose a guest arrives late, after the household has gone inside. Could you guide a visitor to the right door using only the stonework? Which of your landmarks would still be visible at dusk?</p>`},
 plaster:{venue:'Hardwick Old Hall and New Hall · online',title:'Borrow a plasterer for a day',time:30,week:13,body:()=>`
 <p>Take five minutes to inspect ${link('168_1','the surviving stag')}. How much of the stag can the small cover above it keep dry? Where would the roof of the room have made a difference?</p>
 <h2>Fifteen minutes for two crafts</h2>
 <p>Enlarge ${link('168_3','the deer among the trees')}. Trace one branch in two colours. Use one for an edge you think would cast a shadow and the other for colour lying flat against the ground. Use dots wherever the photograph leaves a choice. Repeat the test on a hoof. Which part would benefit most from a second photograph lit from the side?</p>
 <h2>Ten minutes for the accounts</h2>
 <p>Read ${link('a168','the letters to Longleat')}. You need to borrow a craftsman. Describe the job clearly enough for your correspondent to know whether to send a modeller or a painter. If just one name appeared in the accounts, whose help might go unrecorded?</p>`,
 reading:()=>`
 <p>How much of ${link('168_1','the surviving stag')} can the small cover above it keep dry? Where would the roof of the room have made a difference?</p>
 <h2>Paint or plaster?</h2>
 <p>Enlarge ${link('168_3','the deer among the trees')} and follow one branch. Where does its edge seem to stand proud of the wall, far enough to cast a shadow? A change in the colour of the paint could produce much the same effect. Would a photograph lit from the side tell you more about the branch or a hoof?</p>
 <h2>A craftsman on loan</h2>
 <p>In ${link('a168','the letters to Longleat')} the question becomes a practical one. If you needed to borrow a craftsman for this job, would you ask for a modeller or a painter? If just one name appeared in the accounts, whose help might go unrecorded?</p>`},
 roomsurvey:{venue:'Hardwick · the prospect from the Old Hall',title:'Two houses on the same afternoon',time:20,week:24,body:()=>`
 <p>Begin with ${link('167_3','the view through the ruin')}. Spend five minutes piecing together the history the photograph suggests. Where in that story did the owner have a choice?</p>
 <h2>Ten minutes to challenge the sequence</h2>
 <p>Use English Heritage’s dates and ${link('168_1','the record of plasterwork')} to draw a separate line for each building campaign. Shade their overlap. Pick a year in the overlap. What job could have taken a workman to both houses in a single afternoon?</p>
 <h2>Five minutes to revise</h2>
 <p>Compare your account with ${link('167_2','the entrance front')}. Does anything in your first account make the new house sound inevitable? What trace of your workman’s errand would you hope to find in the household papers?</p>`,
 reading:()=>`
 <p>Begin with ${link('167_3','the view through the ruin')}. At what point in the history of the two houses did the owner still have a choice?</p>
 <h2>An afternoon at Hardwick</h2>
 <p>The dates in the English Heritage account and ${link('168_1','the record of plasterwork')} put the two building campaigns together for a while. What job could have taken a workman to both houses in a single afternoon?</p>
 <h2>Looking back from the new house</h2>
 <p>Seen from ${link('167_2','the entrance front')}, the decision to build a new house can seem almost inevitable. The workman who had just spent the morning at the old one might have been less sure. What trace of his errand might survive in the household papers?</p>`},
 tribunal:{venue:'Prado, Madrid · two panels from Ávila',title:'Separate the hearing from the sentence',time:20,week:23,body:()=>`
 <p>The second picture includes an execution. For an alternative use only ${link('159_1','the trial of the books')} and make a diagram of the hands that could touch a book. Give yourself five minutes before consulting the account of the miracle.</p>
 <h2>Eight minutes for two witnesses</h2>
 <p>Choose a person beside the fire and a spectator behind. Mark the parts of the test each can see. If you use ${link('159_2','the tribunal')} instead, choose a spectator above the rail and one below. Draw a line to the person who appears to have the power to stop proceedings. What interrupts it?</p>
 <h2>Seven minutes with the label</h2>
 <p>Read ${link('a159','the account of the friary walls')}. You have fifty words to say how the order wanted to be remembered. Whose version of events have you been given? A prisoner’s beliefs are harder to recover from these walls.</p>`,
 reading:()=>`
 <p>The second picture includes an execution. You can stay with ${link('159_1','the trial of the books')} throughout. Before reading the account of the miracle, see how many hands are within reach of a book.</p>
 <h2>Two witnesses</h2>
 <p>A person beside the fire can see things hidden from a spectator further back. If you choose to look at ${link('159_2','the tribunal')}, the rail makes a similar division. Who can see the person with the power to stop proceedings?</p>
 <h2>The story on the walls</h2>
 <p>In ${link('a159','the account of the friary walls')}, how did the order want to be remembered? A prisoner’s beliefs are harder to recover from these walls.</p>`},
 thorn:{venue:'Museo Nacional de Escultura, Valladolid · San Francisco',title:'At the edge of the burial chapel',time:25,week:15,body:()=>`
 <p>Allow five minutes for ${link('160_1','the whole group')}. Stand far enough back to take in both ends without moving your head, or reduce the image accordingly. Which gesture first seems meant for you? How far across the group is it?</p>
 <h2>Ten minutes at the left end</h2>
 <p>Open ${link('160_2','the closer view')}. Draw only the spaces between the fingers. Read the museum’s account and use a different colour to mark where its identification would require a small object. Where did the object alter your drawing? If something blocked your view in the gallery, leave a gap there.</p>
 <h2>Ten minutes to change chapels</h2>
 <p>At ${link('160_3','Saint Anthony')} find an equally small point of contact that bears weight. If you could move the gallery lights, which shadow would you keep? Which might mislead a visitor about the original setting?</p>`,
 reading:()=>`
 <p>Stand far enough back to take in both ends of ${link('160_1','the whole group')} without moving your head, or reduce the image accordingly. Which gesture first seems meant for you? How far across the group is it?</p>
 <h2>Between the fingers</h2>
 <p>In ${link('160_2','the closer view')}, look for the spaces between the fingers. The museum’s identification calls for a very small object. Where does it fit, and how much of it could a visitor in front of the group hope to see?</p>
 <h2>A different chapel</h2>
 <p>At ${link('160_3','Saint Anthony')} find an equally small point of contact that bears weight. If you could move the gallery lights, which shadow would you keep? Which might mislead a visitor about the original setting?</p>`},
 seal:{venue:'Museu de Lamego and Museu de Setúbal · online',title:'An inventory of interruptions',time:20,week:14,body:()=>`
 <p>Spend four minutes on ${link('161_2','the room at Lamego')}. What was in the room before the angel came? Put a question mark beside anything he might have brought with him.</p>
 <h2>Eight minutes in another household</h2>
 <p>Repeat the exercise in ${link('162_1','the room at Setúbal')}. Match the two books by their distance from a hand. On which page would it be easiest to resume reading? Mark one edge that could be a page, a shelf or a fold depending on the reproduction.</p>
 <h2>Eight minutes to authenticate a message</h2>
 <p>Follow the museum reference in ${link('a161','the Lamego commission')} to the bishop’s seal. What do the bishop’s seal and the seals on Gabriel’s parchment have in common? Where does the resemblance cease to tell us much about the painter’s intentions?</p>`,
 reading:()=>`
 <p>What was in ${link('161_2','the room at Lamego')} before the angel arrived? There are a few things he might have brought with him.</p>
 <h2>Another household</h2>
 <p>In ${link('162_1','the room at Setúbal')}, how close is the book to a hand? Which of the two readers could most easily find her place again? Even an edge that looks very like a page can turn into a shelf or a fold in a different reproduction.</p>
 <h2>Who sent the message?</h2>
 <p>Follow the museum reference in ${link('a161','the Lamego commission')} to the bishop’s seal. What do the bishop’s seal and the seals on Gabriel’s parchment have in common? Where does the resemblance cease to tell us much about the painter’s intentions?</p>`},
 carver:{venue:'Lisbon and Setúbal · online altarpiece room',title:'Send a question to the carpenter',time:25,week:13,body:()=>`
 <p>Use five minutes to draw the outer dimensions of ${link('163_1','two friars')} and ${link('163_2','the burial')} at one tenth scale. Keep the bottom edges level. Mark the point at which the heads of the standing friars would fall in the other picture.</p>
 <h2>Ten minutes for a disputed arrangement</h2>
 <p>Read ${link('a163','the account of Olivier de Gand')}. Place the two rectangles on opposite sides of a central strip reserved for sculpture. Move one up a row. What would a surviving length of moulding have to preserve to show which layout was possible?</p>
 <h2>Ten minutes for a second community</h2>
 <p>Set ${link('162_2','the three women')} beside the friars. Would you hang both at the same height? What measurement could a carpenter in Setúbal send you to help you decide?</p>`,
 reading:()=>`
 <p>Imagine standing ${link('163_1','two friars')} and ${link('163_2','the burial')} side by side with their bottom edges level. Where would the heads of the friars come in the scene of the burial? The dimensions in the two records help with the comparison.</p>
 <h2>Room for the carving</h2>
 <p>In ${link('a163','the account of Olivier de Gand')} the panels have to share an altarpiece with sculpture. They might have flanked a carving, or one might have stood a row higher than the other. What would a surviving length of moulding have to preserve to settle the question?</p>
 <h2>A carpenter in Setúbal</h2>
 <p>Set ${link('162_2','the three women')} beside the friars. Would you hang both at the same height? What measurement could a carpenter in Setúbal send you to help you decide?</p>`},
 passage:{venue:'Museu Nacional Grão Vasco, Viseu · online',title:'Test an old installation photograph',time:20,week:21,body:()=>`
 <p>Give yourself three minutes to decide where the seat ends in ${link('161_3','the detail of Peter')}. Sketch its missing foot. Then open the full image in the museum source. Use a broken line to correct your prediction.</p>
 <h2>Ten minutes beneath the floor</h2>
 <p>Count the figures along the bottom and note one attribute for each pair. Consult the curator’s list. Suppose an old photograph showed a different row of men in precisely that space. How might the change have come about? See which possibilities the display history rules out.</p>
 <h2>Seven minutes to decide what travels</h2>
 <p>Compare ${link('161_1','the Magi from the chancel')}. What trace would you look for on the edge of a panel to determine whether a carpenter had fitted it into a fresh opening? How long after the panel was painted does the photograph show it?</p>`,
 reading:()=>`
 <p>Where does the seat end in ${link('161_3','the detail of Peter')}? The photograph cuts the foot off. How far down would you expect it to come? The full image is in the museum record.</p>
 <h2>Beneath the floor</h2>
 <p>The curator’s list may help give names to the pairs of figures along the bottom. Suppose an old photograph showed a different row of men in precisely that space. How might the change have come about? See which possibilities the display history rules out.</p>
 <h2>A panel on the move</h2>
 <p>Compare ${link('161_1','the Magi from the chancel')}. What trace would you look for on the edge of a panel to determine whether a carpenter had fitted it into a fresh opening? How long after the panel was painted does the photograph show it?</p>`},
 niche:{venue:'New York and Valladolid · online sculpture study',title:'Build a corner for a missing saint',time:25,week:12,body:()=>`
 <p>Prop two books upright at right angles. Cut a paper strip ten centimetres tall for ${link('156_1','the unidentified figure at the Met')}. At roughly one tenth scale mark the turn of the head and the reach of the arm. Spend the first five minutes adjusting the angle between the books until the hand just clears the corner.</p>
 <h2>Three approaches in ten minutes</h2>
 <p>Walk a pencil towards the corner from the left, the right and straight ahead. Keep the point below the level of the feet. Which approach reveals the gesture first? Which surface could the painter safely leave bare because nobody would see it? Check your choice against the Met record.</p>
 <h2>Ten minutes in a known niche</h2>
 <p>Replace the strip with a second one scaled to ${link('156_2','Abraham and Isaac')}. Mark the depth given by the Spanish museum. If a ledge hid the lowest quarter of the group, which person would suffer most? What would ${link('a156','Berruguete’s workshop')} need to know about the height of the ledge before carving the group?</p>`,
 reading:()=>`
 <p>Imagine ${link('156_1','the unidentified figure at the Met')} standing in a corner. The turn of the head is one guide to the angle the figure might have occupied. The reach of the arm sets a different limit. How much room would the hand need to clear the wall?</p>
 <h2>Three approaches</h2>
 <p>From a position below the feet, would you see the gesture first from the left, the right or straight ahead? Which surface could the painter safely leave bare because nobody would see it? The Met record may help.</p>
 <h2>A known niche</h2>
 <p>The Spanish museum gives the depth of ${link('156_2','Abraham and Isaac')}. If a ledge hid the lowest quarter of the group, which person would suffer most? What would ${link('a156','Berruguete’s workshop')} need to know about the height of the ledge before carving the group?</p>`},
 paving:{venue:'The Met, New York · online painting room',title:'A crowd at the edge of a cure',time:20,week:19,body:()=>`
 <p>Give yourself four minutes with ${link('157_3','Christ Healing the Blind')}. Count the people whose eyes you can see. How many more betray the direction of their gaze by the turn of a head? Who still has you guessing?</p>
 <h2>Eight minutes to make a route</h2>
 <p>Follow the paving from the arch towards us until somebody gets in the way. Can you reach the kneeling man without crossing the line of an outstretched arm? How much of the story would you lose if that arm were missing?</p>
 <h2>Eight minutes with no witnesses</h2>
 <p>Open ${link('compare/157_3/157_4','the two New York canvases')}. In the second canvas, imagine a witness standing in the gap. Where would that leave you? Does the museum’s suggestion about how the picture was used make you want to move?</p>`,
 reading:()=>`
 <p>In ${link('157_3','Christ Healing the Blind')}, whose eyes can you see? How many other people betray the direction of their gaze by the turn of a head? Who still has you guessing?</p>
 <h2>An arm across the way</h2>
 <p>Follow the paving from the arch towards us until somebody gets in the way. Can you reach the kneeling man without crossing the line of an outstretched arm? How much of the story would you lose if that arm were missing?</p>
 <h2>No witnesses</h2>
 <p>Open ${link('compare/157_3/157_4','the two New York canvases')}. In the second canvas, imagine a witness standing in the gap. Where would that leave you? Does the museum’s suggestion about how the picture was used make you want to move?</p>`},
 contract:{venue:'Toledo · online document room',title:'Settle an account for three altars',time:30,week:23,body:()=>`
 <p>Read the Toledo section in ${link('t28','Who judged a religious picture?')}. Follow the municipal link to document 14. Spend five minutes finding the words for three retablos and the provision for a third person. The chapter will help with the Spanish.</p>
 <h2>A ledger for the next fifteen minutes</h2>
 <p>Draw a line for each stage from design to installation, appraisal and payment. Beside each put the person who can authorise the next step. If the document leaves an appointment open, leave the name blank. Distinguish an amount received from an amount still to be agreed. What could the painter reasonably promise to pay a carpenter on the day of signing?</p>
 <h2>Ten minutes to hear an objection</h2>
 <p>Bring ${link('157_2','the painting with two female saints')} before the appraisers. One questions the identity of the woman with the palm. How far could the contract settle the objection? Read ${link('a157','the account of the two patrons')}. What evidence would make you reconsider?</p>`,
 reading:()=>`
 <p>The Toledo section of ${link('t28','Who judged a religious picture?')} leads to document 14 in the municipal collection. Look there for the three retablos and the provision for a third person. The chapter will help with the Spanish.</p>
 <h2>When could the carpenter expect to be paid?</h2>
 <p>Between a design and a payment lay the installation and the appraisal. At each stage somebody had to authorise the next step. Where the document leaves an appointment open or an amount still to be agreed, how much could the painter reasonably promise a carpenter on the day of signing?</p>
 <h2>The woman with the palm</h2>
 <p>Bring ${link('157_2','the painting with two female saints')} before the appraisers. One questions the identity of the woman with the palm. How far could the contract settle the objection? Read ${link('a157','the account of the two patrons')}. What evidence would make you reconsider?</p>`},
 assembly:{venue:'Museu Nacional de Arte Antiga, Lisbon · online panel study',title:'A seat at the front in Lisbon',time:25,week:9,body:()=>`
 <p>Open ${link('158_1','the whole assembly')}. On a strip of paper give each person in the back row a single mark for the width of a head. Repeat with the foremost rank, leaving spaces where a body turns sideways. After five minutes compare the number of people who can share the same width of oak.</p>
 <h2>Ten minutes for two acts of prayer</h2>
 <p>Match the heights of ${link('compare/158_3/158_4','the two narrow panels')} using the recorded dimensions. Put a dot beside the nearest pair of hands in each. How much of each person’s face can another worshipper behind him see? Where has the painter given us a better view than anyone in the crowd?</p>
 <h2>Ten minutes to test a name</h2>
 <p>In ${link('158_2','the third panel')} find the hat used in the argument about Prince Henry. Read ${link('a158','the history of the identification')}. What could a caption about court dress tell us from the hat alone? How much more would we need for a caption about the Avis dynasty?</p>`,
 reading:()=>`
 <p>In ${link('158_1','the whole assembly')}, heads are a useful measure of how many people can share the same width of oak. Along the back row they are easy to count. In the front rank a body turned sideways can make quite a difference to the space available to its neighbour.</p>
 <h2>Two acts of prayer</h2>
 <p>Look for the nearest pair of hands in each of ${link('compare/158_3/158_4','the two narrow panels')}. How much of each person’s face can another worshipper behind him see? Where has the painter given us a better view than anyone in the crowd?</p>
 <h2>A prince’s hat</h2>
 <p>In ${link('158_2','the third panel')} find the hat used in the argument about Prince Henry. Read ${link('a158','the history of the identification')}. What could a caption about court dress tell us from the hat alone? How much more would we need for a caption about the Avis dynasty?</p>`},
 chapel:{venue:'National Gallery of Art, Washington · online rehang',title:'Leave a space for Joseph',time:20,week:10,body:()=>`
 <p>Start with ${link('compare/157_2/157_1','the two side paintings')} in the order given by the Athens catalogue, the horse on your right. On paper sketch two rectangles in the ratio given by the object records. Leave a space between them. Spend four minutes sketching the lines of the sword, the palm, the rein and the child’s arm.</p>
 <h2>Eight minutes for the absent centre</h2>
 <p>Extend each line into the gap if it will go there. Which movements send your eye towards the main altar? Which bring it back to the worshipper? Swap the pictures. Which line changes most, and in which order does it make better sense?</p>
 <h2>Eight minutes with a patron</h2>
 <p>Follow the Athens catalogue in ${link('a157','El Greco’s chapter')} to the chapel. Add the subject of the main altar and the names of the family members proposed for commemoration. Compare the evidence of a repeated personal name with the evidence of a written instruction. Could either settle the original spacing of the pictures?</p>`,
 reading:()=>`
 <p>Start with ${link('compare/157_2/157_1','the two side paintings')} in the order given by the Athens catalogue, the horse on your right. Imagine a space between the pictures. The sword, the palm, the rein and the child’s arm each offer a line to follow.</p>
 <h2>The absent centre</h2>
 <p>Extend each line into the gap if it will go there. Which movements send your eye towards the main altar? Which bring it back to the worshipper? Swap the pictures. Which line changes most, and in which order does it make better sense?</p>
 <h2>A family name</h2>
 <p>Follow the Athens catalogue in ${link('a157','El Greco’s chapter')} to the chapel, the subject of the main altar and the names of the family members proposed for commemoration. A repeated personal name and a written instruction offer different kinds of evidence. Could either settle the original spacing of the pictures?</p>`},
 jewels:{venue:'The Met, New York · online object table',title:'How small is a court?',time:25,week:9,body:()=>`
 <p>Before opening the images, draw three ovals on paper. Give them heights of 27, 40 and 47 millimetres and widths of 22, 33 and 39. Leave a thumb’s breadth between them. The measurements refer to the paintings. Keep the sheet on the table throughout the visit.</p>
 <h2>Seven minutes to set the scale</h2>
 <p>Match ${link('151_1','a woman with a pendant')}, ${link('151_2','a woman in a jewelled surround')} and ${link('151_3','a young man in black')} to the ovals using their object records. Mark the height of the eyes and the lowest visible point of the chin on each. Which portrait leaves most room for the face?</p>
 <h2>Ten minutes to change the light</h2>
 <p>Set ${link('compare/151_1/151_2','the women together')}. Is the brightest point on each head inside the painted oval? Find one shadow cast on the photographic background and one you think the painter supplied. What gives the shadows away? The account of ${link('a151','Hilliard’s training')} suggests another way to make a highlight.</p>
 <h2>Eight minutes for an ambassador</h2>
 <p>Read the episode involving Henry Unton in ${link('t58','The Northern Renaissance')}. With the paper in your palm, rehearse showing a portrait without relinquishing it. How close should the envoy stand, and at what angle should he hold the portrait? What would you still need to know about the case?</p>`,
 reading:()=>`
 <p>The three painted ovals measure 27 by 22, 40 by 33 and 47 by 39 millimetres. Even the tallest would leave room to spare in the palm of a hand.</p>
 <h2>How much room for a face?</h2>
 <p>The object records give the dimensions for ${link('151_1','a woman with a pendant')}, ${link('151_2','a woman in a jewelled surround')} and ${link('151_3','a young man in black')}. Between the level of the eyes and the bottom of the chin, who has most of that precious space to spare?</p>
 <h2>Two sorts of shadow</h2>
 <p>Set ${link('compare/151_1/151_2','the women together')}. Is the brightest point on each head inside the painted oval? Find one shadow cast on the photographic background and one you think the painter supplied. What gives the shadows away? The account of ${link('a151','Hilliard’s training')} suggests another way to make a highlight.</p>
 <h2>An ambassador’s dilemma</h2>
 <p>Henry Unton’s story in ${link('t58','The Northern Renaissance')} suggests a difficulty in showing someone a portrait without letting go of it. How close should the envoy stand, and at what angle should he hold the portrait? What would you still need to know about the case?</p>`},
 patternroom:{venue:'Yale Center for British Art and National Portrait Gallery · online comparison',title:'An afternoon left to finish Essex',time:30,week:13,body:()=>`
 <p>Give yourself five minutes alone with ${link('152_1','the Yale Essex')}. On tracing paper or a blank sheet copy just the outline of the collar and the lowest ten hairs you can distinguish. Mark the point at which you have begun to guess. Save your first impression of why work stopped.</p>
 <h2>Ten minutes in London</h2>
 <p>Follow Catherine MacLeod’s article from the study to figures 4 and 5. The first gives the National Portrait Gallery version and the next brings the eyes close. Make two lists. What can you match point for point? Where does the range of colours differ? Rank the evidence of a curl, a catchlight and a collar for deciding whether these are independent sittings.</p>
 <h2>Ten minutes with another customer</h2>
 <p>Scroll to figure 6. Draw three boxes headed hair, dress and ground. Put a tick wherever the sequence you proposed for Essex would also work for the queen. Explain why preparing an image for an engraver might affect your judgement of the ground. Check your reasoning against ${link('a152','Oliver’s portrait practice')}.</p>
 <h2>Five minutes for the outgoing loan label</h2>
 <p>Would you label it “unfinished miniature” or “possible studio pattern”? Try the case for each in forty words, using a detail you can see with the naked eye.</p>`,
 reading:()=>`
 <p>At the bottom of the hair in ${link('152_1','the Yale Essex')} the outline of the collar makes a useful comparison. How far can you follow a single hair before you have to guess where it ends? What first gives you the impression that work stopped here?</p>
 <h2>Another Essex in London</h2>
 <p>Figures 4 and 5 in Catherine MacLeod’s article show the National Portrait Gallery version and a close view of the eyes. Which would persuade you that two portraits might come from the same sitting, the turn of a curl, a spot of light in an eye or the shape of a collar?</p>
 <h2>Another customer</h2>
 <p>In figure 6, could the painter have gone about the queen’s hair, dress and background in the same order? An image prepared for an engraver might call for a different treatment of the ground. There’s more on this in ${link('a152','Oliver’s portrait practice')}.</p>
 <h2>Two possible labels</h2>
 <p>“Unfinished miniature” or “possible studio pattern”? From a few feet away, how much of the evidence for either description can you still see?</p>`},
 bathhouse:{venue:'National Gallery of Art, Washington · online close study',title:'A household in five verbs',time:20,week:14,body:()=>`
 <p>Start with ${link('154_2','A Lady in Her Bath')}. Give each of the five people a separate verb. Try to find one that describes the woman in front without simply registering her position. Keep the list. It will become the key to a plan of the room.</p>
 <h2>Eight minutes on the floor</h2>
 <p>Draw a rectangle for the tub and an arc for the reach of the child’s arm. Put in the fireplace. Mark the shortest possible route for the woman carrying the vessel. Where have you silently supplied floorboards, a gap between bodies or a piece of furniture? Hatch the parts the painter never shows.</p>
 <h2>Eight minutes at the table</h2>
 <p>Choose a fruit and read the discussion of it in the French Paintings catalogue linked with the study. Suppose the painter had put a pear there instead. Which parts of the catalogue’s reading would still hold? In ${link('compare/154_2/154_1','the second signed painting')}, would it matter which page of the book lay open?</p>
 <p>In the last four minutes give the viewer a sixth verb. Would you choose the same one for both readings?</p>`,
 reading:()=>`
 <p>Of the five people in ${link('154_2','A Lady in Her Bath')}, which is hardest to describe with a single verb? It’s easy to say where the woman in front is. What is she doing?</p>
 <h2>Room to pass</h2>
 <p>The woman carrying a vessel needs a clear path. There is the tub to get round, the reach of the child’s arm to consider and the fireplace to allow for. How much of the floor you need to see her safely across the room has the painter actually shown?</p>
 <h2>At the table</h2>
 <p>Choose a fruit and read the discussion of it in the French Paintings catalogue linked with the study. Suppose the painter had put a pear there instead. Which parts of the catalogue’s reading would still hold? In ${link('compare/154_2/154_1','the second signed painting')}, would it matter which page of the book lay open?</p>
 <p>The sixth person in this company is the viewer. Do the two pictures give you the same job?</p>`},
 janet:{venue:'The Louvre and The Met · online portrait cabinet',title:'Can a book identify its owner?',time:25,week:18,body:()=>`
 <p>Open ${link('compare/153_2/154_1','the librarian and the apothecary')} and hide the captions. Spend five minutes writing a description for someone who has to match the two paintings to an inventory. You may use objects and measurements. Leave personal names out.</p>
 <h2>Read in two languages</h2>
 <p>Follow the Met link on ${link('153_2','the smaller panel')} to the translation of the Greek sentence. At the Louvre, open the inscriptions for ${link('154_1','the larger one')}. Set aside ten minutes to underline the parts of either text that would still be true of a second sitter. Can you recover an age, a job or a personal relationship without consulting a modern title?</p>
 <h2>Exchange the labels</h2>
 <p>Give the two inventories to an imaginary cataloguer who knows only that a painter called Janet worked for the king. Use ${link('a153','the father’s drawings')} and ${link('a154','the son’s career')} to write a correction in the margin. Spend the last ten minutes on what persuaded you in each case. What discovery would make you change your mind?</p>`,
 reading:()=>`
 <p>Imagine trying to match ${link('compare/153_2/154_1','the librarian and the apothecary')} to an inventory with the captions hidden. What does a set of measurements tell you that you might never have guessed from a glance at the two men’s possessions?</p>
 <h2>Read in two languages</h2>
 <p>The Met entry for ${link('153_2','the smaller panel')} translates the Greek sentence. The Louvre gives the inscriptions for ${link('154_1','the larger one')}. How much of either text could apply just as well to another sitter? Can you recover an age, a job or a personal relationship without a modern title?</p>
 <h2>Which Janet?</h2>
 <p>A cataloguer who knows that a painter called Janet worked for the king still has a problem with these portraits. What do ${link('a153','the father’s drawings')} and ${link('a154','the son’s career')} tell us about the chances of matching each sitter to the right artist?</p>`},
 velvet:{venue:'Paris, Berlin and Antwerp · online reconstruction',title:'Where would you put the painter?',time:30,week:24,body:()=>`
 <p>Use ${link('155_2','the enamel self-portrait')} to begin a reconstruction of a missing frame. At one tenth scale, draw two panels side by side, each roughly 85 millimetres wide and 94 high. Cut out a paper circle a little over seven millimetres across. This miniature of a miniature represents the copper alone.</p>
 <h2>Ten minutes on the border</h2>
 <p>From ${link('a155','Fouquet’s chapter')} open the Berlin photographs of the two panels. Mark the level of Chevalier’s eyes and the direction of the saint’s arm. Add the border described in the Louvre entry. Give it a provisional width in pencil. Try the disc above the interval between the panels, then beside the donor. What changes about the company the painter keeps?</p>
 <h2>Ten minutes at the back of the church</h2>
 <p>Prop the paper up at arm’s length. Decide how much of a Latin name a visitor could plausibly read. Compare ${link('155_1','the lettering round Charles VII')}. List the circumstances in which you could recognise the subject yet have no chance of recognising the maker.</p>
 <h2>Ten minutes to dismantle the model</h2>
 <p>Remove the disc. How would you introduce the same portrait in an exhibition of church furnishings? Which words would you want to check against a description of the enamel in its original position?</p>`,
 reading:()=>`
 <p>How much room might ${link('155_2','the enamel self-portrait')} have taken up on a missing frame? Reduced to a tenth of their size, each of the two panels would be roughly 85 millimetres wide and 94 high. On the same scale the copper on its own would make a disc just over seven millimetres across.</p>
 <h2>A place on the border</h2>
 <p>From ${link('a155','Fouquet’s chapter')} open the Berlin photographs of the two panels. The level of Chevalier’s eyes, the direction of the saint’s arm and the border described in the Louvre entry all bear on the question of where the disc might fit. Try imagining it above the gap between the panels, then beside the donor. What changes about the company the painter keeps?</p>
 <h2>At the back of the church</h2>
 <p>How much of a Latin name would a visitor at this distance be able to read? Compare ${link('155_1','the lettering round Charles VII')}. You might know the subject of a portrait at once and have very little chance of recognising its maker.</p>
 <h2>An enamel on its own</h2>
 <p>Away from the panels, how much can we still say about the painter’s choice of company? A description of the enamel in its original position would be a particularly useful thing to have.</p>`},
 openings:{venue:'British Library, London · online reconstruction',title:'What could the reader see at once?',time:25,week:3,body:()=>`
 <p>Cut or fold two rectangles thirteen centimetres tall and nine and a half wide. Stand them together like the pages of a book. These are approximately the dimensions given for the Sforza Hours. The library catalogue supplies a sequence even where its digitised images are unavailable.</p>
 <h2>Five minutes to get the sides right</h2>
 <p>Label the left page 12v and the right 13r. Mark a rectangle sixty-five millimetres high and fifty wide on each to suggest the ordinary writing area. Open ${link('147_2','the last side of the Gospel extracts')}. On the left page sketch the curve under the boys’ feet. How much room have they left for the text?</p>
 <h2>Ten minutes to make a transition</h2>
 <p>On the right write a heading for the Hours of the Cross. Leave the rest blank. Read from the top of the left page to the heading on the right. Now try starting at the red figure pulling on the rope. Which route puts the greatest distance between two consecutive pieces of writing?</p>
 <h2>Ten minutes to audit the model</h2>
 <p>Check the first volume in the catalogue linked under the painting. Mark in pencil everything the record fixes. Ring the places where you invented a layout. In ${link('a147','the account of the missing leaves')}, which of those uncertainties might a new photograph resolve?</p>`,
 reading:()=>`
 <p>A page of the Sforza Hours is only about thirteen centimetres tall and nine and a half wide. The library catalogue supplies a sequence even where its digitised images are unavailable.</p>
 <h2>A left and a right</h2>
 <p>On the left is page 12v, on the right 13r. The ordinary writing area measures about sixty-five by fifty millimetres. On ${link('147_2','the last side of the Gospel extracts')}, follow the curve under the boys’ feet. How much room have they left for the text?</p>
 <h2>Across the fold</h2>
 <p>The Hours of the Cross begin on the right. Read from the top of the left page to the heading on the right. Now try starting at the red figure pulling on the rope. Which route puts the greatest distance between two consecutive pieces of writing?</p>
 <h2>What a photograph might settle</h2>
 <p>The catalogue entry for the first volume, linked under the painting, takes us only so far in reconstructing the layout. In ${link('a147','the account of the missing leaves')}, which of those uncertainties might a new photograph resolve?</p>`},
 sureties:{venue:'Ghent and Bruges · online study room',title:'Whose credit is good in Ghent?',time:20,week:13,body:()=>`
 <p>Begin with ${link('a20','Hugo van der Goes')} and the section on standing surety. Allow five minutes to make two lists of people willing to take a financial or professional risk for a painter. Keep the dates beside the names.</p>
 <h2>Ten minutes with a difficult comparison</h2>
 <p>Set ${link('compare/20_4/146_2','the Portinari Altarpiece next to the Resurrection')}. Try to locate three people in each who have further to walk. Copy the spaces between them as short horizontal strokes. Measure the distance between your marks. Is the sense of a group stronger when the gaps are equal or when one member seems to be getting ahead?</p>
 <h2>Five minutes for the counterargument</h2>
 <p>Open ${link('a146','the life of Simon Bening')}. How might a model have reached him from Hugo’s circle? Cover the names on your drawings. Is there another way the two artists could have arrived at the same solution?</p>`,
 reading:()=>`
 <p>The section on standing surety in the life of ${link('a20','Hugo van der Goes')} brings together people willing to risk money or a professional reputation for a painter. Who knew whom, and when?</p>
 <h2>Distance between walkers</h2>
 <p>Set ${link('compare/20_4/146_2','the Portinari Altarpiece next to the Resurrection')}. Find three people in each who have further to walk. Do they seem more like a group when the gaps between them are equal or when one member is getting ahead?</p>
 <h2>A possible connection</h2>
 <p>The question takes on a different interest in ${link('a146','the life of Simon Bening')}. How might a model have reached him from Hugo’s circle? Could the two artists have arrived at the same solution independently?</p>`},
 glasscase:{venue:'The Met, New York and Fitzwilliam Museum, Cambridge · online',title:'Give the viewer a lens',time:25,week:15,body:()=>`
 <p>Begin with ${link('146_1','Simon Bening’s self-portrait')}. On a piece of paper draw the outer dimensions from the record. Mark the two circles of the spectacles inside it before attempting the face. Give yourself five minutes. Note which rim was easier to place.</p>
 <h2>Ten minutes in Cambridge</h2>
 <p>Follow the Fitzwilliam link in ${link('a146','Four leaves and two')}. The Annunciation has a pond in its border. Find an area of grass with no apparent change of colour. Then look at the museum’s magnified view of the grass. Record a colour you had missed and estimate how far it would be visible at the scale of your drawing.</p>
 <h2>Ten minutes in New York</h2>
 <p>Find the distant door in ${link('49_2','the Virgin and Child')}. Which detail beside the door would you like to see enlarged? Give a photographer directions precise enough to find it. Would even a perfect photograph tell us who painted the landscape?</p>`,
 reading:()=>`
 <p>In ${link('146_1','Simon Bening’s self-portrait')}, the two circles of the spectacles give us a way into a very small face. Which rim is easier to pick out? The dimensions in the record give some idea of the room Bening had to make it stand out.</p>
 <h2>Grass in Cambridge</h2>
 <p>Follow the Fitzwilliam link in ${link('a146','Four leaves and two')}. In the border of the Annunciation is a pond. Find a patch of grass nearby that appears to be all one colour. How many more colours emerge in the museum’s magnified view? At what distance would they merge again?</p>
 <h2>A door in New York</h2>
 <p>Find the distant door in ${link('49_2','the Virgin and Child')}. Which detail beside the door would you most like to see enlarged? Would even a perfect photograph tell us who painted the landscape?</p>`},
 layers:{venue:'Yale Center for British Art, New Haven · technical images online',title:'Three views, one young woman',time:30,week:22,body:()=>`
 <p>Set aside ten minutes for each view. Use only the images for the first pass. In the field notes give three separate answers to the question “Where does the face end?”</p>
 <h2>Start behind the picture</h2>
 <p>Open ${link('149_2','the reverse')}. Keep the room light steady. Find the shadow of the sitter and draw an arrow indicating the direction she faces. Put a mark at the darkest part of the outer edge. Before turning over, predict which side of the picture will have suffered most.</p>
 <h2>Turn to the colour photograph</h2>
 <p>Look at ${link('149_1','the blue beside the hood')}. Write down the direction of your new arrow. Decide where a patch of brown is most likely to be a loss. Give one reason to hesitate before describing a feature of the portrait as a mistake in painting.</p>
 <h2>Take the light away</h2>
 <p>Use ${link('compare/149_3/149_1','the infrared comparison')}. Follow the lower lip down to the necklace. Which contour can you see independently? What has Saltmarsh been able to see that you missed? How would that change the wording of the label, and whose name would you still leave off?</p>`,
 reading:()=>`
 <p>Where does the face end? Each of the three views below offers a slightly different answer.</p>
 <h2>Start behind the picture</h2>
 <p>Open ${link('149_2','the reverse')}. Which way does the sitter’s shadow face? Notice the darkest part of the outer edge. Before turning the picture over, which side would you expect to have suffered most?</p>
 <h2>Turn to the colour photograph</h2>
 <p>In ${link('149_1','the blue beside the hood')}, does the sitter face the way you expected? A patch of brown might be a loss. What would make you hesitate before describing it as a mistake in the painting?</p>
 <h2>Take the light away</h2>
 <p>In ${link('compare/149_3/149_1','the infrared comparison')}, follow the lower lip down to the necklace. Which contour can you see without help? What has Saltmarsh been able to see that you missed? Is there enough here to put a name to the artist?</p>`},
 ivorybox:{venue:'Royal Collection · online inventory',title:'The wrong picture in the right box',time:25,week:24,body:()=>`
 <p>Two labels have come loose during a move. Can you return each to its case even if you’re unsure who painted the portraits?</p>
 <h2>Ten minutes to describe</h2>
 <p>Compare ${link('compare/150_1/150_2','the two Elizabeths')}. Allow exactly twelve words per picture. Exclude colours until you have named one feature of the dress that would work in a monochrome reproduction. Cover one portrait and try to recognise the other from the wrong description.</p>
 <h2>Ten minutes with an earlier inventory</h2>
 <p>Open ${link('150_2','the record of the folded hands')}. Follow the museum link to the account of the ivory box. Which detail of your description would have been most useful to Charles I’s surveyor? Which detail in his record has been lost to a viewer of a cropped photograph?</p>
 <h2>Five minutes to return a name</h2>
 <p>Read ${link('a150','Levina Teerlinc’s gift history')}. One written record describes a portrait of Elizabeth. What would you need to know before attaching that description to either case?</p>`,
 reading:()=>`
 <p>Two labels have come loose during a move. Can you return each to its case even if you’re unsure who painted the portraits?</p>
 <h2>The portraits without colour</h2>
 <p>Compare ${link('compare/150_1/150_2','the two Elizabeths')}. If the only surviving photographs were in black and white, which detail of the dress would still enable you to tell one queen from the other?</p>
 <h2>An earlier inventory</h2>
 <p>From ${link('150_2','the record of the folded hands')} follow the museum link to the account of the ivory box. What might Charles I’s surveyor have found most helpful in distinguishing the two sitters’ costumes? Which detail in his record is lost to a viewer of a cropped photograph?</p>
 <h2>A name for the portrait</h2>
 <p>Read ${link('a150','Levina Teerlinc’s gift history')}. One written record describes a portrait of Elizabeth. What would you need to know before attaching that description to either case?</p>`},
 pennant:{venue:'STAM, Ghent · two collection photographs',title:'Which side of the street?',time:25,week:9,body:()=>`
 <p>Take a piece of paper you can see through against a window. Fold it lengthwise, draw a tapering outline and give the broad end a pole. You are going to try out two jobs a city painter might have been given.</p>
 <h2>A signal from a distance · ten minutes</h2>
 <p>Look at ${link('145_1','the first face of the standard')} for five seconds. Close it. Give yourself just six pencil strokes to get the figure and the animal onto the paper. Pinch the pole between finger and thumb and carry your drawing past a light. Which of your six strokes disappears first when the paper turns?</p>
 <h2>A message at close quarters · ten minutes</h2>
 <p>Now add the city’s initial. Move to the opposite pavement by turning your sheet over. Copy the corresponding detail from ${link('145_2','the other photograph')} onto this side. Hold the paper up again. Find a place where following the marks already on the cloth would make the painter’s second job harder.</p>
 <h2>At the museum desk · five minutes</h2>
 <p>Ask for the object by subject. Then write a second request using ${link('a145','the proposed painter’s name')}. Which request would still work if the attribution changed? What can light shining through paper tell us about the original cloth, and where does the likeness end?</p>`,
 reading:()=>`
 <p>A city painter had two different audiences to please. A standard had to carry a signal along a street. It might also have to make sense to somebody standing close enough to touch the cloth.</p>
 <h2>From a distance</h2>
 <p>At a glance, which outlines on ${link('145_1','the first face of the standard')} are enough to give you the figure and the animal? Think how little of either you might see as the pole turned in the bearer’s hand.</p>
 <h2>From the opposite pavement</h2>
 <p>The city’s initial gives the painter a new problem. In ${link('145_2','the other photograph')}, how far could he follow the marks already made on the cloth? Will the letter read the right way round for spectators on this side too?</p>
 <h2>At the museum desk</h2>
 <p>You could ask for the standard by its subject or by ${link('a145','the proposed painter’s name')}. Only one of those requests would still work if the attribution changed.</p>`},
 shutters:{venue:'Berlin and Madrid · online',title:'An exhibition for a closed day',time:30,week:13,body:()=>`
 <p>Set out two postcard-sized rectangles of paper. These stand for the two pictures you have managed to borrow for a display on Jacques Daret. Leave space for two you could not borrow. No photograph of the original ensemble is available.</p>
 <h2>Ten minutes with each loan</h2>
 <p>On one card draw the slope of the ground under the feet of ${link('144_1','Mary and Elizabeth')}. Mark the abbot’s position with a cross. On the other trace the lowest edge of the shelter in ${link('144_2','the Nativity')} and put a cross where you think a visitor might stand without obstructing a midwife. Include a scale in centimetres from the object files.</p>
 <h2>Five minutes for the installer</h2>
 <p>Set the two cards one above the other. Then set them side by side. In which arrangement is it easier to make a continuous walk from one scene to the next? Put a small pencil dot where the two drawings fail to join. Save both arrangements.</p>
 <h2>Five minutes for the label</h2>
 <p>Read ${link('a144','the account of the commission')}. Even if you have the order wrong, why would you still show the works together? On an ordinary working day in the chapel, might you have to turn every card face down?</p>`,
 reading:()=>`
 <p>Suppose a museum has managed to borrow two of Jacques Daret’s pictures for a display. Two more are unavailable for the display and there is no photograph of the original ensemble. Where should the first pair go?</p>
 <h2>Two positions for a visitor</h2>
 <p>Follow the slope under the feet of ${link('144_1','Mary and Elizabeth')} to the abbot. In ${link('144_2','the Nativity')}, the lower edge of the shelter gives us another useful line. Where could a visitor stand without obstructing a midwife? The two sets of dimensions help to put the visitors on the same scale.</p>
 <h2>One above the other?</h2>
 <p>It might be easier to make a continuous walk from one scene to the next if the pictures hung side by side. Where does the ground underfoot fail to join up?</p>
 <h2>A day in the chapel</h2>
 <p>There’s a reason to show the works together even if we have the order wrong. In ${link('a144','the account of the commission')}, how much of either picture might have been visible on an ordinary working day in the chapel?</p>`},
 measurechild:{venue:'The Met, New York · collection online',title:'Two paintings at the same scale',time:20,week:14,body:()=>`
 <p>With a ruler, mark off ten centimetres on one scrap of paper and twenty on another. The painted images in the museum differ in width by much the same proportion.</p>
 <h2>Before looking up the measurements</h2>
 <p>Open ${link('49_2','the small Virgin and Child')}. Adjust the image to the shorter measure if your device allows. Otherwise use a strip as wide as the picture and fold it into quarters. Record the width of the child’s face as a fraction of the whole. Repeat for ${link('49_1','the Rest on the Flight')} using the longer measure or a fresh strip. Keep the dark margin outside your calculation.</p>
 <h2>A disagreement worth keeping</h2>
 <p>Compare your answer with the estimate from the <em>height</em> of the heads in ${link('a49','Gerard David’s chapter')}. If the results differ, could the tilt of a head account for it? With both pictures on one table, which two points would you measure between?</p>`,
 reading:()=>`
 <p>On a screen the two pictures can easily look as though they belong in a pair of matching frames. In the museum one painted image is about twice as wide as the other.</p>
 <h2>Before looking up the measurements</h2>
 <p>How much of the width of ${link('49_2','the small Virgin and Child')} does the child’s face occupy? In ${link('49_1','the Rest on the Flight')} the face has a wider stretch of painting to share. Leave the dark margin out of the comparison.</p>
 <h2>A disagreement worth keeping</h2>
 <p>The estimate in ${link('a49','Gerard David’s chapter')} takes the <em>height</em> of the heads instead. Could the tilt of a head account for a difference between the two estimates? With both pictures on one table, which two points would you measure between?</p>`},
 treesofkin:{venue:'Städel Museum, Frankfurt · online',title:'Who gets a place on the tree?',time:30,week:23,body:()=>`
 <p>This visit considers an antisemitic caricature. Begin with the organisation that ordered the paintings. You can complete the exercise using the exterior alone.</p>
 <h2>Read from the bottom · fifteen minutes</h2>
 <p>Set ${link('140_2','the two painted trees')} side by side on screen. Start with one seated man on each. Pick out a gesture and a piece of furniture. Now work up through the branches, stopping as soon as you meet a figure whose position you can explain from his dress alone. Give one other reason he might have been placed here. Record how much of the lettering you could actually read.</p>
 <h2>Change the speaker · fifteen minutes</h2>
 <p>How might the community have used the ancestry claimed on the shutters to welcome a novice? What might a neighbour in Frankfurt have questioned? Test both against the history of the city in ${link('a140','Holbein’s chapter')}.</p>
 <p>If studying the interior, open ${link('140_4','the Resurrection')} and use the museum commentary to identify an addition to the biblical narrative. Which detail shows whom the painting excludes? Can we tell whether the painter or the commissioners chose to put it there?</p>`,
 reading:()=>`
 <p>This visit considers an antisemitic caricature. Begin with the organisation that ordered the paintings. You can stay with the exterior throughout.</p>
 <h2>From the bottom of the trees</h2>
 <p>At the foot of ${link('140_2','the two painted trees')}, compare the gestures of the two seated men and the furniture around them. Further up the branches, how far does someone’s dress account for his position in the tree? In a few places the lettering might settle the question, if we could read it.</p>
 <h2>A new arrival</h2>
 <p>How might the community have used the ancestry claimed on the shutters to welcome a novice? What might a neighbour in Frankfurt have questioned? Test both against the history of the city in ${link('a140','Holbein’s chapter')}.</p>
 <p>If studying the interior, open ${link('140_4','the Resurrection')} and use the museum commentary to identify an addition to the biblical narrative. Which detail shows whom the painting excludes? Can we tell whether the painter or the commissioners chose to put it there?</p>`},
 vapour:{venue:'The Met, New York · online print room',title:'A change of weather in the print room',time:25,week:24,body:()=>`
 <p>Imagine that the lender has room for only one impression in a case devoted to the history of light. You may ask for a second if you can demonstrate something that vanishes from the exhibition when the first is shown alone.</p>
 <h2>Prepare the case · ten minutes</h2>
 <p>Start with ${link('136_4','the earlier Witches')}. Choose one of the small shapes just above the pot. Enlarge it until you can describe how the boundary is made. Write instructions for finding it from the nearest hand. Try your directions on ${link('136_1','the grey impression')}. A difference in the margins of the two sheets may throw you off if you begin from a corner.</p>
 <h2>Prepare the loan request · ten minutes</h2>
 <p>In ${link('compare/136_4/136_1','parallel view')} locate an area apparently untouched by either ink. Use its neighbours to explain why the same paper can look almost dull on one side and brilliantly illuminated on the other. Check whether you have assumed the photographs were taken under identical conditions.</p>
 <h2>The curator objects · five minutes</h2>
 <p>The case could hold two different designs. What would ${link('136_2','Saint Sebastian')} add? Which two sheets would you borrow? Keep the accession number of the third beside a note of what visitors would miss.</p>`,
 reading:()=>`
 <p>Imagine a display case devoted to the history of light with room for just one impression. What would a visitor miss if there were no room for a second?</p>
 <h2>Above the pot</h2>
 <p>In ${link('136_4','the earlier Witches')}, enlarge one of the small shapes just above the pot. The nearest hand makes a useful landmark when you look for the same shape in ${link('136_1','the grey impression')}. A difference in the margins of the two sheets may throw you off if you begin from a corner.</p>
 <h2>Bare paper</h2>
 <p>In ${link('compare/136_4/136_1','parallel view')} find an area apparently untouched by either ink. What is it about its neighbours that makes the paper look dull on one side and brilliantly lit on the other? A good deal depends on whether the photographs were taken under the same conditions.</p>
 <h2>Room for two designs</h2>
 <p>What if the second sheet were ${link('136_2','Saint Sebastian')}? The case would then show two different designs. Would the gain be worth losing the chance to see what happens to a single shape printed twice?</p>`},
 letters:{venue:'Santa Maria in Trastevere, Rome · in church or online',title:'Read the middle line first',time:25,week:5,body:()=>`
 <p>Use the two photographs if the church is in use, access is limited or the lower band of the apse is hard to see. Find the lower row of stories before you try to identify a figure. The best starting point is a line of red.</p>
 <h2>Five minutes to separate the bands</h2>
 <p>Choose one section of the frame. Draw the relative sizes of a square, an oval and the small discs between. Follow that series towards the floor. Where it changes direction, identify the first piece of this pattern that you can pick out again. Which side of the turn was easier to follow?</p>
 <h2>Ten minutes with the writing</h2>
 <p>Open ${link('81_1','the birth of Mary')}. On a strip of paper make three bands for the verses. Use just two pencils or two pressures of the same pencil to show the change in contrast. Reduce the photograph until one band begins to merge with its background. Which lasts longest, the division between words, the outline of an individual letter or the impression of a continuous line?</p>
 <h2>Ten minutes with another reader</h2>
 <p>Repeat this on ${link('81_2','the Presentation')}. Mark where the camera loses the ends of the lines. Read ${link('a81','the story of the manuscript in Avignon')}. Where could a reader with the book see more than someone standing here? Is there a word a Roman might recognise more readily from local knowledge alone?</p>`,
 reading:()=>`
 <p>Use the two photographs if the church is in use, access is limited or the lower band of the apse is hard to see. Find the lower row of stories before you try to identify a figure. The best starting point is a line of red.</p>
 <h2>Around the corner</h2>
 <p>In one section of the frame there is a sequence of shapes, a square, an oval and the small discs between. Follow it towards the floor. Where it changes direction, which part of the pattern comes into view first?</p>
 <h2>Three bands of verse</h2>
 <p>In ${link('81_1','the birth of Mary')} the writing varies in contrast with the ground. Reduce the photograph until one of the three bands of verse begins to merge with its background. Which lasts longest, the division between words, the outline of an individual letter or the impression of a continuous line?</p>
 <h2>A reader in Avignon</h2>
 <p>In ${link('81_2','the Presentation')}, where does the camera lose the ends of the lines? In ${link('a81','the story of the manuscript in Avignon')}, where could a reader with the book see more than someone standing here? Is there a word a Roman might recognise more readily from local knowledge alone?</p>`},
 elbow:{venue:'Bargello, Florence · two collection photographs',title:'Leave a gap for an elbow',time:20,week:12,body:()=>`
 <p>Set ${link('compare/9_1/9_8','the two Davids')} side by side. Work from the photographs even if you have visited Florence. You are going to test what the photographer can change. Start by fitting both full figures into view.</p>
 <h2>Five minutes in the dark</h2>
 <p>Make a small drawing of just the piece of background trapped between the bent arm and the hip in each view. Include any light that comes through. Do the same for the opening between the legs. Label each shape with the part of the body responsible for its narrowest point.</p>
 <h2>Ten minutes with a new background</h2>
 <p>Give the outline of the marble the arch that you see in the room behind the bronze. Move its vertical edge slowly across the gap at the elbow. Find a position that makes two edges appear to join. Which sentence in your account of the pose would now need revising? Decide whether a step sideways in the gallery would settle the question.</p>
 <h2>Five minutes for a commission</h2>
 <p>Suppose you could ask a photographer for a fresh pair of views. Would you keep the camera at the same height above each figure’s feet? What would you vary? Read ${link('a9','the evidence from the square at Prato')} and name a question that even excellent new photographs of a museum installation could never answer.</p>`,
 reading:()=>`
 <p>Set ${link('compare/9_1/9_8','the two Davids')} side by side with both figures in full view. Even if you have seen them in Florence, the photographs offer a useful way of seeing how the pose changes with the angle of view.</p>
 <h2>Light through the gap</h2>
 <p>How much light comes through the gap between the bent arm and the hip in each view? In the opening between the legs, which part of the body makes the narrowest point?</p>
 <h2>A change of background</h2>
 <p>Imagine the arch behind the bronze transferred to the room with the marble. As its edge moves across the gap at the elbow there’s a moment when the outlines appear to join. Would a step sideways in the gallery settle where the arm ends?</p>
 <h2>Another view</h2>
 <p>Suppose you could ask a photographer for a fresh pair of views. Would you keep the camera at the same height above each figure’s feet? What does ${link('a9','the evidence from the square at Prato')} tell us that even the best photographs of a museum installation could never show?</p>`},
 model:{venue:'The Met and the Vatican Museums · online',title:'A sheet with two fronts',time:30,week:20,body:()=>`
 <p>In ${outside('https://www.metmuseum.org/art/collection/search/337497','the Met record for 24.197.2')} find the red drawing and the dark one on the other side of the paper. Keep the catalogue essay closed for the first part of the visit. If the viewer fails, open the Met’s photographs of the ${outside('https://images.metmuseum.org/CRDImages/dp/original/DP826907.jpg','recto in red chalk')} and the ${outside('https://images.metmuseum.org/CRDImages/dp/original/DP807402.jpg','verso in black chalk')}. Check the edges before matching the scale. One photograph includes a wider margin.</p>
 <h2>Ten minutes for the other side</h2>
 <p>Draw two rectangles of the same size. Locate the largest head on each side and mark the point furthest from it that you can still connect with the same body. Do you have to turn one drawing to make the comparison? Mark the edge of the paper you used as a baseline.</p>
 <h2>Ten minutes to move the weight</h2>
 <p>Open ${link('27_7','the red chalk study')}. Make two tiny diagrams of the main figure. Put a low stool under one and a much higher seat under the other. Work out how much of the missing leg you would need to supply to make each convincing. Then open ${outside('https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta/sibille-e-profeti/sibilla-libica.html','the Vatican view')}. Mark the new information in a second colour.</p>
 <h2>Ten minutes on the scaffold</h2>
 <p>Imagine that you are to carry just one of these diagrams up to someone working on ${link('27_3','the vault')}. Which measurement would you check before climbing up? The Met suggests an order in which the two sides were used. Would reversing that order change your choice? With photographs alone it’s worth trying both sequences.</p>`,
 reading:()=>`
 <p>In ${outside('https://www.metmuseum.org/art/collection/search/337497','the Met record for 24.197.2')} find the red drawing and the dark one on the other side of the paper. If the viewer fails, open the Met’s photographs of the ${outside('https://images.metmuseum.org/CRDImages/dp/original/DP826907.jpg','recto in red chalk')} and the ${outside('https://images.metmuseum.org/CRDImages/dp/original/DP807402.jpg','verso in black chalk')}. Check the edges before matching the scale. One photograph includes a wider margin.</p>
 <h2>The other side of the paper</h2>
 <p>On each side, start with the largest head. How far across the sheet can you get and still be sure you are looking at the same body? It may take a turn of the paper to bring the two poses into line.</p>
 <h2>A question of weight</h2>
 <p>In ${link('27_7','the red chalk study')}, imagine the main figure sitting on a low stool, then on a much higher seat. How much of the missing leg would you have to supply to make each convincing? What does ${outside('https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta/sibille-e-profeti/sibilla-libica.html','the Vatican view')} give us that the drawing leaves open?</p>
 <h2>On the scaffold</h2>
 <p>Which measurement would you check before climbing up to someone working on ${link('27_3','the vault')}? The Met suggests an order in which the two sides were used. Would reversing that order change your choice?</p>`},
 cutedge:{venue:'Berlin and Florence · online',title:'An exhibition with a removable top',time:25,week:16,body:()=>`
 <p>Begin with ${link('20_1','the surviving Berlin panel')}. Cover the label. Copy the horizontal line where the picture stops at the top. Hang a short vertical stroke from it wherever a figure seems to be cut off or a line of masonry comes to an abrupt end.</p>
 <h2>Ten minutes to place an addition</h2>
 <p>On another sheet extend the architecture along the lines in your drawing. Stop where you first have to guess. Read the first page of ${outside('https://www.smb.museum/fileadmin/website/Presse/Pressematerial/2023/03/02_GG_230330_HugovanderGoes_ExhibtionTexts_en.pdf#page=1','Berlin’s 2023 exhibition texts')}. Which distance can you now measure?</p>
 <h2>Ten minutes with a different commission</h2>
 <p>Look at the junctions between the shutters and the centre in ${link('20_4','the Portinari triptych')}. Identify a line in the landscape that encourages you to ignore a join. Find a change in scale that makes that same join significant. Which of these strategies would make an addition to Berlin more persuasive than the evidence warranted?</p>
 <h2>Five minutes for the label</h2>
 <p>A visitor to the exhibition has time for forty words. How would you help them spot the part that could be taken away when it closed? The temporary display may since have changed.</p>`,
 reading:()=>`
 <p>Along the top of ${link('20_1','the surviving Berlin panel')}, which figures and lines of masonry come to a sudden stop?</p>
 <h2>Above the edge</h2>
 <p>Let your eye carry the lines of the building beyond the top of the picture. How far can you go before you have to guess? The first page of ${outside('https://www.smb.museum/fileadmin/website/Presse/Pressematerial/2023/03/02_GG_230330_HugovanderGoes_ExhibtionTexts_en.pdf#page=1','Berlin’s 2023 exhibition texts')} gives us a chance to put a measurement to one of those distances.</p>
 <h2>A different commission</h2>
 <p>Look at the junctions between the shutters and the centre in ${link('20_4','the Portinari triptych')}. Identify a line in the landscape that encourages you to ignore a join. Find a change in scale that makes that same join significant. Which of these strategies would make an addition to Berlin more persuasive than the evidence warranted?</p>
 <h2>A temporary addition</h2>
 <p>What would help a visitor to the Berlin exhibition spot the part that could be taken away when it closed? The temporary display may since have changed.</p>`},
 proof:{venue:'The Metropolitan Museum of Art, New York · online print room',title:'What did the cutter leave behind?',time:30,week:24,body:()=>`
 <p>You need four sheets of scrap paper and a pencil. The works are small. Use the collection images online so that you can put impressions normally kept apart beside one another.</p>
 <h2>Ten minutes for a control</h2>
 <p>Begin with ${link('compare/143_3/137_1','the two impressions of the lovers')}. Choose an area of masonry that contains no figures. On separate scraps copy five adjoining joints or mouldings from each print. Lay the drawings over one another against a light. How much variation has your own copying introduced into something that looked identical?</p>
 <h2>Ten minutes to change the subject</h2>
 <p>Move to ${link('compare/143_1/143_2','the two trios of heroes and heroines')}. Choose the smallest patch in which you can identify a repeated shape. A feather, the edge of a veil or a row of studs will do. Draw it twice. How do the differences in the prints compare with the slips you made in the first experiment?</p>
 <h2>Ten minutes for the catalogue</h2>
 <p>Cover the printed initials. Would you put all four prints under one name on this evidence? Uncover them and consult ${link('a143','the cutter’s biography')} and ${link('a137','the designer’s biography')}. Who devised the image, who cut it and who printed this impression? Put the source beside each name and leave a blank where the record runs out.</p>`,
 reading:()=>`
 <p>These are small works normally kept apart. The collection photographs let us see how closely one patch of stonework resembles another.</p>
 <h2>A pair of lovers</h2>
 <p>In ${link('compare/143_3/137_1','the two impressions of the lovers')} the place to begin is a stretch of masonry without a single figure in it. How many neighbouring joints or mouldings can you match? A tiny change of direction is easier to spot where you have a string of them to follow.</p>
 <h2>A feather or a veil</h2>
 <p>In ${link('compare/143_1/143_2','the two trios of heroes and heroines')} look for a small patch where a shape repeats. A feather, the edge of a veil or a row of studs will do. Is the resemblance as close as it was in the stonework?</p>
 <h2>The names under the prints</h2>
 <p>Would you put all four prints under one name if the printed initials were covered? Compare those initials with ${link('a143','the cutter’s biography')} and ${link('a137','the designer’s biography')}. How far can we tell who devised the image, who cut it and who printed this particular impression?</p>`},
 beans:{venue:'Florence · cathedral square or online',title:'Three salaries and a hole in the sky',time:25,week:10,body:()=>`
 <p>Choose a public position from which the lantern is visible, or use ${link('7_1','the distant view of the cathedral')}. No climb is required. Keep a space at the bottom of your page for three names.</p>
 <h2>Five minutes on the ground</h2>
 <p>Draw the line where a red slope gives way to the white structure above it. Make two drawings of a possible opening seen from above, one twice as wide as the other. Can you eliminate either from here? Which measurement would you ask a mason to bring down?</p>
 <h2>Ten minutes at the guild</h2>
 <p>Look at the three names set apart in the ${outside('https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S011/C064/T001/TBLOCK00.HTM','resolution of April 1420')}. Copy the names, then consult ${link('a7','Brunelleschi’s chapter')} for the terms. Draw a line across the page for the day the new payments begin. Put Battista’s old and new payments on the appropriate sides of it. Keep daily wages separate from monthly allowances.</p>
 <h2>Ten minutes with a model</h2>
 <p>Visit the ${outside('https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C316/T007/TBLOCK00.HTM','record of the lantern opening in 1432')}. Find the same names in the sentence containing <i>modellum</i>. What could the three now tell a mason that you couldn’t settle from your two drawings? Does their agreement in August tell us who had to supply another model in October?</p>`,
 reading:()=>`
 <p>Choose a public position from which the lantern is visible, or use ${link('7_1','the distant view of the cathedral')}. No climb is required.</p>
 <h2>From the ground</h2>
 <p>Where the red slope meets the white structure above it, how wide is the opening? If it were twice the width you imagine, could you tell from here? Which measurement would you ask a mason to bring down?</p>
 <h2>Three names at the guild</h2>
 <p>Three names stand apart in the ${outside('https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S011/C064/T001/TBLOCK00.HTM','resolution of April 1420')}. The terms in ${link('a7','Brunelleschi’s chapter')} give us two different ways of reckoning what a man earned. How did Battista’s pay change when the new rates came in? It matters whether a sum is a daily wage or a monthly allowance.</p>
 <h2>The model</h2>
 <p>Visit the ${outside('https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C316/T007/TBLOCK00.HTM','record of the lantern opening in 1432')}. Find the same names in the sentence containing <i>modellum</i>. What could the three now tell a mason that you couldn’t settle from the ground? Does their agreement in August tell us who had to supply another model in October?</p>`},
 leaves:{venue:'V&A South Kensington, London',title:'The tree in the Weston Cast Court',time:30,week:11,body:()=>`
 <p>Start with the ${outside('https://www.vam.ac.uk/collections/cast-collection','V&A Cast Courts')}. Look for the Gates of Paradise in the Weston Cast Court, Room 46b. Confirm access before travel. Remotely use ${outside('https://archive.artic.edu/ghiberti/selected_02.html','the full view of the Florence doors')} for the position of the panel and mark your notes as a photograph study. If the Chicago links fail, open ${outside('https://commons.wikimedia.org/wiki/File%3ALorenzo_ghiberti%2C_porta_del_paradiso%2C_1425-52%2C_00.JPG','the museum doors in Florence on Wikimedia Commons')}. Use the whole photograph for the first exercise. Then enlarge the upper left panel for the tree. Which comparisons still need a view from the side?</p>
 <h2>Ten minutes to find the scale</h2>
 <p>Locate Adam and Eve at the top left. Without zooming or moving closer, make a list of the living things you can distinguish. Draw a line at the point where recognition becomes guesswork. Repeat for one of the lowest panels. If you are using a screen, try holding it higher than your eyes and tilting it back. Note which difference between your two experiments a photograph cannot reproduce.</p>
 <h2>Ten minutes for the leaves</h2>
 <p>Open the ${outside('https://archive.artic.edu/ghiberti/selected_00.html','photograph of the museum original')} and ${link('8_4','the photograph of the Florence replacement')}. Find the same fork in a tree in both. Describe a difference that might be caused by lighting. At the V&A move sideways to see if a comparable change occurs in the London metal.</p>
 <h2>Ten minutes to correct a label</h2>
 <p>Start with the deliberately inadequate label “Lorenzo Ghiberti, 1452, bronze”. Rewrite it for the London object after consulting the ${outside('https://pssauk.org/public-sculpture-of-britain/biography/franchi-g-son/','record of Franchi’s firm')} and ${link('t12','the comparison of the three surfaces')}. Who made the London object, when and how did the design reach them? Which word in your label would need changing first if you took it back to Florence?</p>`,
 reading:()=>`
 <p>Start with the ${outside('https://www.vam.ac.uk/collections/cast-collection','V&A Cast Courts')}. Look for the Gates of Paradise in the Weston Cast Court, Room 46b. Confirm access before travel. At home, ${outside('https://archive.artic.edu/ghiberti/selected_02.html','the full view of the Florence doors')} shows the position of the panel. If the Chicago links fail, open ${outside('https://commons.wikimedia.org/wiki/File%3ALorenzo_ghiberti%2C_porta_del_paradiso%2C_1425-52%2C_00.JPG','the museum doors in Florence on Wikimedia Commons')}. The upper left panel is the one to enlarge for the tree. Which comparisons still need a view from the side?</p>
 <h2>Looking up</h2>
 <p>Adam and Eve are at the top left. From where you can take in the whole door, how many living things can you make out in their company? Try one of the lowest panels from the same spot. Tilting a screen back above eye level gives only a hint of the difference.</p>
 <h2>A fork in the tree</h2>
 <p>Open the ${outside('https://archive.artic.edu/ghiberti/selected_00.html','photograph of the museum original')} and ${link('8_4','the photograph of the Florence replacement')}. Find the same fork in a tree in both. How much of the difference could be due to the lighting? At the V&A move sideways to see if a comparable change occurs in the London metal.</p>
 <h2>Whose doors?</h2>
 <p>“Lorenzo Ghiberti, 1452, bronze” sounds wonderfully precise. How much of it fits the London object? The ${outside('https://pssauk.org/public-sculpture-of-britain/biography/franchi-g-son/','record of Franchi’s firm')} and ${link('t12','the comparison of the three surfaces')} suggest a different set of questions. Who made the London object, when and how did the design reach them?</p>`},
 rosebud:{venue:'National Gallery, London',title:'How far away is the other hand?',time:30,week:14,body:()=>`
 <p>Check ${outside('https://www.nationalgallery.org.uk/paintings/quinten-massys-an-old-woman-the-ugly-duchess','NG5769, Quinten Massys, An Old Woman')} before setting out. Room 54 was listed at the time of checking. You will also need ${outside('https://www.nationalgallery.org.uk/paintings/catalogues/national-gallery-2024/an-old-woman-the-ugly-duchess','figures 1 and 2 of Emma Capron’s catalogue entry')}. The man was a visitor to London for two exhibitions. Work from the photographs if either panel is away.</p>
 <h2>Eight minutes without a name</h2>
 <p>Take a position from which you can see both corners of the ledge. Let the wall on either side of the frame stand for a missing picture. Where would you put a listener? Mark three heights on a strip of paper for the eyes, the flower and the highest knuckle of the hand on the ledge. At home keep the whole of the London picture in view.</p>
 <h2>Twelve minutes to hang a pair</h2>
 <p>Open figure 1. Match the heights of the two painted panels on screen. Transfer your three marks, then add the tip of the man’s raised hand. Draw an imaginary frame around each picture the width of two fingers. Does the distance you have added make an offer of the flower more or less plausible? Is there anything in the man’s gesture that still seems out of place?</p>
 <h2>Ten minutes in the workshop</h2>
 <p>Exchange the man on oak for the man on paper in figure 2. Try to recover the scale of the head from the measurements in the catalogue. What did you gain by losing the hands? What does ${link('a50','the evidence of the two oak joins')} tell us about why the panels belong together? How much of the framing could still be in doubt?</p>`,
 reading:()=>`
 <p>Check ${outside('https://www.nationalgallery.org.uk/paintings/quinten-massys-an-old-woman-the-ugly-duchess','NG5769, Quinten Massys, An Old Woman')} before setting out. Room 54 was listed at the time of checking. You will also need ${outside('https://www.nationalgallery.org.uk/paintings/catalogues/national-gallery-2024/an-old-woman-the-ugly-duchess','figures 1 and 2 of Emma Capron’s catalogue entry')}. The man was a visitor to London for two exhibitions. Work from the photographs if either panel is away.</p>
 <h2>An absent listener</h2>
 <p>Take a position from which you can see both corners of the ledge. Let the wall on either side of the frame stand for a missing picture. Where would you put a listener? The woman’s eyes, the flower and the highest knuckle of the hand on the ledge give you three different heights to go by.</p>
 <h2>Hanging a pair</h2>
 <p>In figure 1, compare the height of each of those details with the tip of the man’s raised hand. Now allow two fingers’ breadth for a frame round each picture. Does that extra distance make an offer of the flower more or less plausible? Is there anything in the man’s gesture that still seems out of place?</p>
 <h2>From oak to paper</h2>
 <p>Exchange the man on oak for the man on paper in figure 2. Try to recover the scale of the head from the measurements in the catalogue. What did you gain by losing the hands? What does ${link('a50','the evidence of the two oak joins')} tell us about why the panels belong together? How much of the framing could still be in doubt?</p>`},
 procession:{venue:'Cleveland and Dijon · online',title:'A procession in two museums',time:25,week:9,body:()=>`
 <p>Use the ${outside('https://musees.dijon.fr/artworks/tombeau-de-philippe-le-hardi/','Dijon tomb photograph')} and the three Cleveland sculptures in ${link('a142','Claus de Werve’s chapter')}. Keep the image of the tomb open in another tab. This exercise needs two collections and an ordinary ruler.</p>
 <h2>Five minutes at a distance</h2>
 <p>Find a run of three arches. Count how many vertical lines you can follow from the base up to the slab. Separate architectural supports from the folds of gowns. Where does the eye hesitate? Mark this stretch of the arcade on a rough plan.</p>
 <h2>Ten minutes to set a pace</h2>
 <p>Draw three rectangles, in millimetres, 13 by 41, 18 by 41 and 17 by 42. These approximate the figures at one tenth of their size. Put a dot in each for the place where the hands meet or disappear. Use the ${link('compare/142_2/142_3','man looking sideways and the man counting beads')} to check the heights. Slide the rectangles past the supports. Which gesture can you conceal most completely?</p>
 <h2>Ten minutes to return a cast</h2>
 <p>The ${outside('https://www.clevelandart.org/art/1958.66','record for the bearded mourner')} mentions his double in Dijon. Compare this with ${link('t8','the exchange of mourners')} in the history of International Gothic. What might a plaster copy restore to the arcade? Would you show a carved replacement there too, or separately? Which details could you check only in the alabaster?</p>`,
 reading:()=>`
 <p>The ${outside('https://musees.dijon.fr/artworks/tombeau-de-philippe-le-hardi/','Dijon tomb photograph')} and the three Cleveland sculptures in ${link('a142','Claus de Werve’s chapter')} give us two very different views of a funeral procession. Keep the tomb open in another tab if you can.</p>
 <h2>At a distance</h2>
 <p>In a run of three arches, how many vertical lines can you follow from the base up to the slab? A long fold of a gown can look remarkably like one of the supports. Where does the eye hesitate?</p>
 <h2>Passing behind a column</h2>
 <p>The three figures are close in height, about 41 or 42 centimetres. Their widths vary from about 13 to 18 centimetres. In the photograph of the ${link('compare/142_2/142_3','man looking sideways and the man counting beads')}, where do their hands meet or disappear? As the procession passes the supports, which gesture would be easiest to lose altogether?</p>
 <h2>A double in Dijon</h2>
 <p>The ${outside('https://www.clevelandart.org/art/1958.66','record for the bearded mourner')} mentions his double in Dijon. Compare this with ${link('t8','the exchange of mourners')} in the history of International Gothic. What might a plaster copy restore to the arcade? Would you show a carved replacement there too, or separately? Which details could you check only in the alabaster?</p>`},
 board:{venue:'National Gallery, London',title:'A picture with a downstairs',time:25,week:6,body:()=>`
 <p>Find ${outside('https://www.nationalgallery.org.uk/paintings/cimabue-the-virgin-and-child-with-two-angels','Cimabue, The Virgin and Child with Two Angels, NG6583')}. The Gallery listed Room 65 when checked. Confirm before travel. At home use its photograph and mark out 25.6 × 20.8 cm on paper. Keep the proportions of the original if the screen is too small.</p>
 <h2>Five minutes to set a distance</h2>
 <p>Start far enough away to take in the adjacent pictures too. Choose the first thing in this one which you can describe as an action. Move forward until you can say what the child is doing with his hands. Record the change in paces. A zoom slider will do at home. Which comes first into focus, the attention of the angels or the contact between two hands?</p>
 <h2>Ten minutes on the bottom step</h2>
 <p>Copy the steps below the throne, using your pencil to follow the short returns at the ends of the treads. Add a line for the ground under each angel. If you kept only those lines, could a friend tell which person sat highest? Now carry the sides of the picture down another handspan on your page. Decide whether the steps lead you out of the picture or stop you at its edge.</p>
 <h2>Ten minutes for the join</h2>
 <p>Open the ${outside('https://c2rmf.fr/actualite/la-derision-du-christ-de-cimabue-etude-de-loeuvre','French laboratory’s illustrations of the Mocking of Christ')}. Find the radiographs before reading ${link('a0','the account of the investigation')}. Draw a solid line along a feature of the wood you can follow across both photographs. Use dots where the investigators suggest another scene might go. What makes you surer of one line than the other?</p>`,
 reading:()=>`
 <p>Find ${outside('https://www.nationalgallery.org.uk/paintings/cimabue-the-virgin-and-child-with-two-angels','Cimabue, The Virgin and Child with Two Angels, NG6583')}. The Gallery listed Room 65 when checked. Confirm before travel. At home the Gallery’s photograph may give you a larger view than you expect. The picture measures just 25.6 × 20.8 cm.</p>
 <h2>A few paces away</h2>
 <p>Start far enough away to take in the adjacent pictures too. Choose the first thing in this one which you can describe as an action. Move forward until you can say what the child is doing with his hands. At home you can do much the same with a zoom slider. Which comes first into focus, the attention of the angels or the contact between two hands?</p>
 <h2>The bottom step</h2>
 <p>Follow the short turns at the ends of the steps below the throne, then the ground under each angel. From those lines alone could you tell who sat highest? Do the steps lead you out of the picture or stop you at its edge?</p>
 <h2>Where the wood joins</h2>
 <p>In the ${outside('https://c2rmf.fr/actualite/la-derision-du-christ-de-cimabue-etude-de-loeuvre','French laboratory’s illustrations of the Mocking of Christ')}, look for the radiographs before reading ${link('a0','the account of the investigation')}. How far can you follow a feature of the wood across both photographs? At what point does the argument for another scene have to rely on something other than what we can see here?</p>`},
 mitres:{venue:'The Met Cloisters, New York',title:'An order for two cases',time:30,week:4,body:()=>`
 <p>This is a study of German limewood sculpture. Both the ${outside('https://www.metmuseum.org/art/collection/search/470315','Seated Bishop')} and ${outside('https://www.metmuseum.org/art/collection/search/471993','Standing Bishop')} were listed in Gallery 20 when checked. Confirm the display or work remotely with the museum views and ${link('compare/139_1/139_2','the paired photographs')}. Bring a pencil and a sheet of squared paper.</p>
 <h2>Ten minutes for the carpenter</h2>
 <p>Sketch a plan of each base from a position slightly to one side, where the display permits. At home draw the smallest rectangle you think each figure could stand in. Put a cross at the point which decided your estimate of the depth. Commit to an order, shallower one first, then consult the dimensions and draw both rectangles again at one tenth of full size.</p>
 <h2>Ten minutes for the person who lights the case</h2>
 <p>Follow the bright edge of a fold down from the standing bishop’s elbow. Shift sideways and find where the brightness has gone. Compare a dark mark close to the seated figure’s eye. Which mark would you expect to travel if the light moved? On screen, open the Met’s ${outside('https://images.metmuseum.org/CRDImages/cl/original/DP366900.jpg','Seated Bishop')} and ${outside('https://images.metmuseum.org/CRDImages/cl/original/CT_40301.jpg','Standing Bishop')} in separate tabs. Try the ${outside('https://images.metmuseum.org/CRDImages/cl/original/DP366902.jpg','close view of the seated bishop’s face')}. You can see the eye more clearly now. What would you learn from a change of angle that you can’t learn from a larger photograph?</p>
 <h2>Ten minutes for the label writer</h2>
 <p>Read the two catalogue attributions aloud, including the words before the artist’s name. Now read the account of the surface of ${link('139_2','the standing figure')}. A visitor thinks the more expensive-looking figure must be the master’s work. You have forty words to show where the surface has changed and explain how far that affects the attribution. Compare your label with ${link('a139','the workshop history')}.</p>`,
 reading:()=>`
 <p>This is a study of German limewood sculpture. Both the ${outside('https://www.metmuseum.org/art/collection/search/470315','Seated Bishop')} and ${outside('https://www.metmuseum.org/art/collection/search/471993','Standing Bishop')} were listed in Gallery 20 when checked. Confirm the display or work remotely with the museum views and ${link('compare/139_1/139_2','the paired photographs')}.</p>
 <h2>Room for a bishop</h2>
 <p>The view from a little to one side helps with a carpenter’s problem. Which bishop needs the deeper shelf? From the front a single projection can easily escape notice. The museum gives the depth of both figures.</p>
 <h2>A moving light</h2>
 <p>Follow the bright edge of a fold down from the standing bishop’s elbow. Shift sideways and find where the brightness has gone. Compare a dark mark close to the seated figure’s eye. Which mark would you expect to travel if the light moved? On screen, open the Met’s ${outside('https://images.metmuseum.org/CRDImages/cl/original/DP366900.jpg','Seated Bishop')} and ${outside('https://images.metmuseum.org/CRDImages/cl/original/CT_40301.jpg','Standing Bishop')} in separate tabs. Try the ${outside('https://images.metmuseum.org/CRDImages/cl/original/DP366902.jpg','close view of the seated bishop’s face')}. You can see the eye more clearly now. What would you learn from a change of angle that you can’t learn from a larger photograph?</p>
 <h2>The words before the name</h2>
 <p>In the two catalogue entries much depends on the words before the artist’s name. How tempting it is to give the more expensive-looking figure to the master. The account of the surface of ${link('139_2','the standing figure')} complicates that judgement. What can its present appearance tell us about ${link('a139','the workshop history')}?</p>`},
 perugia:{venue:'National Gallery, London',title:'A lower shelf for a sermon',time:30,week:20,body:()=>`
 <p>Start with the Gallery’s records for ${outside(ng+'paintings/raphael-the-ansidei-madonna','The Ansidei Madonna, NG1171')}, ${outside(ng+'paintings/raphael-saint-john-the-baptist-preaching','Saint John the Baptist Preaching, NG6480')} and ${outside(ng+'paintings/raphael-the-procession-to-calvary','The Procession to Calvary, NG2919')}. All three were listed in Room 61 when checked. Confirm the display before travelling. If one has moved, keep it at its catalogue proportions on screen and record the change of scale.</p>
 <h2>Ten minutes in the wrong place</h2>
 <p>From where you can see the whole throne, give a friend directions to Saint John using the arms of the throne as landmarks. If there’s a seat free, sit down and imagine giving the directions from the throne itself. Whose left would a clerk describing the altar have meant?</p>
 <h2>Ten minutes with the listeners</h2>
 <p>Find the little preaching scene. Look for the figure in red stockings who stands with his back towards you. Match the height of his shoulders against somebody seated closer to the preacher. Where would the bank have to flatten out to allow all those people to stand? Draw a rectangle for the missing story beneath Saint Nicholas. Give it a subject only after reading the evidence in ${link('a28','Raphael’s chapter')}.</p>
 <h2>Ten minutes to disprove a match</h2>
 <p>Look for another long panel by Raphael with a crowd on foot. What first suggests it might be the missing companion? Before checking the label, see how well that hunch stands up to the details. Test your answer against the ${outside('https://www.metmuseum.org/art/collection/search/437372','Met reconstruction of the Colonna Altarpiece')}. The ${outside('https://www.nationalgallery.org.uk/research/publications/studying-raphael/studying-raphael-division-of-altarpieces','National Gallery’s study of divided altarpieces')} also shows how the lower scenes fit together. Find the description of a single plank. What difference does that make to your proposed neighbour? Would you still hang these neighbours in the same chapel?</p>`,
 reading:()=>`
 <p>Start with the Gallery’s records for ${outside(ng+'paintings/raphael-the-ansidei-madonna','The Ansidei Madonna, NG1171')}, ${outside(ng+'paintings/raphael-saint-john-the-baptist-preaching','Saint John the Baptist Preaching, NG6480')} and ${outside(ng+'paintings/raphael-the-procession-to-calvary','The Procession to Calvary, NG2919')}. All three were listed in Room 61 when checked. Confirm the display before travelling. If one has moved, the proportions in the catalogue will help you compare it on screen with the other two.</p>
 <h2>Whose left?</h2>
 <p>With the whole throne in view, where is Saint John in relation to its arms? Imagine looking out from the throne itself. Whose left would a clerk describing the altar have meant?</p>
 <h2>The listeners</h2>
 <p>Find the little preaching scene. Look for the figure in red stockings who stands with his back towards you. Match the height of his shoulders against somebody seated closer to the preacher. Where would the bank have to flatten out to allow all those people to stand? There is a story missing beneath Saint Nicholas. How far does the evidence in ${link('a28','Raphael’s chapter')} help us recover its subject?</p>
 <h2>A possible companion</h2>
 <p>Look for another long panel by Raphael with a crowd on foot. What first suggests it might be the missing companion? Before checking the label, see how well that hunch stands up to the details. The ${outside('https://www.metmuseum.org/art/collection/search/437372','Met reconstruction of the Colonna Altarpiece')} gives us another possible home for a long panel. The ${outside('https://www.nationalgallery.org.uk/research/publications/studying-raphael/studying-raphael-division-of-altarpieces','National Gallery’s study of divided altarpieces')} also shows how the lower scenes fit together. Find the description of a single plank. What difference does that make to your proposed neighbour? Would you still hang these neighbours in the same chapel?</p>`},
 redeemer:{venue:'National Gallery, London',title:'A missing cloud in Venice',time:25,week:22,body:()=>`
 <p>Find ${outside(ng+'paintings/giovanni-bellini-the-blood-of-the-redeemer','Giovanni Bellini, The Blood of the Redeemer, NG1233')}. The Gallery listed Room 63 at the time of checking. If the display has changed, use the collection image and the photographs in the conservation report. Work with the whole picture in view before enlarging anything.</p>
 <h2>Five minutes at arm’s length</h2>
 <p>Keep your eyes on the painting as you draw the line of falling blood in your notebook. How far would the angel have to move the chalice for the action to fail? If the fine line disappears at your viewing distance, which two shapes still tell you where it must go?</p>
 <h2>Ten minutes with a missing floor</h2>
 <p>Choose two dark paving stones separated by a light one. Continue their edges across the patch behind Christ’s legs in a sketch. Mark the first place where you have had to invent an edge. Compare the result with the photographs in ${outside(ng+'media/15877/braham_wyld_plesters1978.pdf#page=9','Technical Bulletin 2, pp. 19–22')}. Find a restorer who faced a version of your problem. Did you agree?</p>
 <h2>Ten minutes for a correction</h2>
 <p>Back at the painting, where does a longer look help and where would you need an earlier photograph? How would you describe the original blue now? Keep your first attempt and see what you’d change after reading ${link('a18','Bellini’s chapter')}.</p>`,
 reading:()=>`
 <p>Find ${outside(ng+'paintings/giovanni-bellini-the-blood-of-the-redeemer','Giovanni Bellini, The Blood of the Redeemer, NG1233')}. The Gallery listed Room 63 at the time of checking. If the display has changed, use the collection image and the photographs in the conservation report. Work with the whole picture in view before enlarging anything.</p>
 <h2>At arm’s length</h2>
 <p>Follow the line of falling blood. How far would the angel have to move the chalice for the action to fail? If the fine line disappears at your viewing distance, which two shapes still tell you where it must go?</p>
 <h2>A missing floor</h2>
 <p>Follow the edges of two dark paving stones separated by a light one. Where behind Christ’s legs do you have to start guessing how an edge continues? The photographs in ${outside(ng+'media/15877/braham_wyld_plesters1978.pdf#page=9','Technical Bulletin 2, pp. 19–22')} show how a restorer faced much the same problem. Would you have put the edge in the same place?</p>
 <h2>The original blue</h2>
 <p>Back at the painting, where does a longer look help and where would you need an earlier photograph? How much can we recover of the original blue with the help of ${link('a18','Bellini’s chapter')}?</p>`},
 tobias:{venue:'National Gallery, London',title:'Two journeys with Tobias',time:30,week:16,body:()=>`
 <p>Find the two paintings by their inventory numbers. The Gallery listed ${outside('https://www.nationalgallery.org.uk/paintings/workshop-of-andrea-del-verrocchio-tobias-and-the-angel','Tobias and the Angel, NG781')} in Room 60 and ${outside('https://www.nationalgallery.org.uk/paintings/pietro-perugino-the-archangel-raphael-with-tobias','Raphael with Tobias, NG288.3')} in Room 61 when checked on 28 December 2026. Confirm both on the day. If one has moved, do its exercise online and mark the change of evidence in your notes.</p>
 <h2>Ten minutes with a walking boy</h2>
 <p>Begin far enough back to see both pairs of feet. Draw a single horizontal line and put four dots on it where the feet would meet the ground. Give a lifted heel a little arrow. Which traveller is setting the pace? Before you move closer, predict which of them is carrying the more valuable thing.</p>
 <p>Move in until the little container and the fish are equally clear. The boy has been sent to recover a debt. His companion has kept parts of the fish for a cure. Name the first detail that would persuade a customer that the painter had actually handled a fish. Now look for the place where grass shows through the dog. Could a late addition also be a carefully observed one?</p>
 <h2>Ten minutes with a boy who has stopped</h2>
 <p>At Perugino’s panel, leave the faces until last. Find a dog using only the lower edge. What would you mistakenly conclude about the artist’s interest in animals if you had no information about the trimming of the panel? Follow the red stockings up to the meeting of two hands and decide whether you would describe this as leading, steadying or presenting.</p>
 <h2>Ten minutes to change your mind</h2>
 <p>Where do the neighbouring panels lead a worshipper’s eye from Perugino’s picture? What happens beside the workshop picture? How much could you have guessed about their shapes from the gallery entrance?</p>
 <p>${link('a23','Verrocchio and the repeated hand')} · ${link('a24','Perugino and the Certosa panels')} · ${outside('https://www.nationalgallery.org.uk/technical-bulletin/dunkerton2011','Technical bulletin')}</p>`,
 reading:()=>`
 <p>Find the two paintings by their inventory numbers. The Gallery listed ${outside('https://www.nationalgallery.org.uk/paintings/workshop-of-andrea-del-verrocchio-tobias-and-the-angel','Tobias and the Angel, NG781')} in Room 60 and ${outside('https://www.nationalgallery.org.uk/paintings/pietro-perugino-the-archangel-raphael-with-tobias','Raphael with Tobias, NG288.3')} in Room 61 when checked on 28 December 2026. Confirm both on the day. If one has moved, the Gallery’s photographs let you see the two together.</p>
 <h2>A walking boy</h2>
 <p>Stand far enough back to see both pairs of feet. Where does a heel just lift clear of the ground? Which traveller is setting the pace? Before you move closer, which do you think is carrying the more valuable thing?</p>
 <p>Move in until the little container and the fish are equally clear. The boy has been sent to recover a debt. His companion has kept parts of the fish for a cure. Which detail might persuade a customer that the painter had actually handled a fish? Now look for the place where grass shows through the dog. Could a late addition also be a carefully observed one?</p>
 <h2>A boy who has stopped</h2>
 <p>At Perugino’s panel, leave the faces until last. Find a dog using only the lower edge. What would you mistakenly conclude about the artist’s interest in animals if you had no information about the trimming of the panel? Follow the red stockings up to the meeting of two hands and decide whether you would describe this as leading, steadying or presenting.</p>
 <h2>Seen from the entrance</h2>
 <p>Where do the neighbouring panels lead a worshipper’s eye from Perugino’s picture? What happens beside the workshop picture? How much could you have guessed about their shapes from the gallery entrance?</p>
 <p>${link('a23','Verrocchio and the repeated hand')} · ${link('a24','Perugino and the Certosa panels')} · ${outside('https://www.nationalgallery.org.uk/technical-bulletin/dunkerton2011','Technical bulletin')}</p>`},
 cartoons:{venue:'V&A South Kensington, London',title:'From paper in London to thread in Rome',time:35,week:20,body:()=>`
 <p>Check the ${outside('https://www.vam.ac.uk/collections/raphael-cartoons','V&A display list')} for the Raphael Court. Look for The Miraculous Draught of Fishes, Royal Loans 2. The painted paper in London and ${link('28_4','the Vatican tapestry')} are separate objects. The ${outside('https://www.vam.ac.uk/articles/explore-the-raphael-cartoons','museum viewer')} also supports a complete remote visit.</p>
 <h2>Eight minutes across the room</h2>
 <p>Who catches your eye first in the full cartoon? Before reading the label, let your eye travel out to the boats, then from the kneeling man’s head to the nearest working hands. What can you already tell about the weight of the catch?</p>
 <h2>Twelve minutes along the paper</h2>
 <p>Walk parallel to the surface at a comfortable viewing distance. A seam in the paper can run straight across water, cloth and a leg. If the join is hard to see from where you stand, try the museum viewer. Switch between the colour image and the surface recording. Does the dark line follow a ridge in the paper?</p>
 <h2>Fifteen minutes with the weavers</h2>
 <p>Turn to the woven version. Give directions to a friend looking for Peter, using no words for left or right. Check that your directions work in both images. Now add a fifth instruction which will work only in the Vatican, using the band of figures beneath the water. What has that addition done to the identity of the person honoured by the hanging?</p>
 <p>If the court is closed, use colour, infrared and surface views of one elbow. Which view is least helpful for deciding what the fisherman is doing? ${outside('https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons','How the designs reached Brussels')} · ${link('t23','The High Renaissance')} · ${link('t24','The Sack of Rome')}</p>`,
 reading:()=>`
 <p>Check the ${outside('https://www.vam.ac.uk/collections/raphael-cartoons','V&A display list')} for the Raphael Court. Look for The Miraculous Draught of Fishes, Royal Loans 2. The painted paper in London and ${link('28_4','the Vatican tapestry')} are separate objects. The ${outside('https://www.vam.ac.uk/articles/explore-the-raphael-cartoons','museum viewer')} also supports a complete remote visit.</p>
 <h2>Across the room</h2>
 <p>Who catches your eye first in the full cartoon? Before reading the label, let your eye travel out to the boats, then from the kneeling man’s head to the nearest working hands. What can you already tell about the weight of the catch?</p>
 <h2>Along the paper</h2>
 <p>Walk parallel to the surface at a comfortable viewing distance. A seam in the paper can run straight across water, cloth and a leg. If the join is hard to see from where you stand, try the museum viewer. Switch between the colour image and the surface recording. Does the dark line follow a ridge in the paper?</p>
 <h2>With the weavers</h2>
 <p>Turn to the woven version. It’s surprisingly difficult to help somebody find Peter in both pictures if you use the words left and right. In the Vatican the band of figures beneath the water gives us an extra landmark. What has that addition done to the identity of the person honoured by the hanging?</p>
 <p>If the court is closed, use colour, infrared and surface views of one elbow. Which view is least helpful for deciding what the fisherman is doing? ${outside('https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons','How the designs reached Brussels')} · ${link('t23','The High Renaissance')} · ${link('t24','The Sack of Rome')}</p>`}
 }
 function studyLink(id){
  const s=studies[id]
  return '<p>'+link('visits/'+id,s.title)+' · '+s.venue+' · '+s.time+' minutes</p>'
 }
 function studyPage(id){
  const s=studies[id]
  main.innerHTML=`<section class="field"><small>${s.venue} · ${s.time} minutes</small><h1>${s.title}</h1>
  <p>${link('visits','All field guides')}${OptionalReading.active()?' · '+link('course/'+s.week,'Week '+s.week):''}</p>
  <article class="visitStop" data-stop="${id}">${OptionalReading.active()?s.body():s.reading()}
  ${startNotes(id)}
  <div class="fieldNotes"><div class="row"><label>Visit date<input type="date" data-field="date"></label><label>What I saw<select data-field="mode"><option value="">Choose a source</option><option>Original</option><option>Reproduction</option><option>Mixed</option><option>Not available</option></select></label></div>
  ${fields(id)}<p class="fieldStatus hint" role="status">Saved in this browser. Download a copy before changing devices.</p></div></details></article>${controls()}</section>`
 }
 function exportNotes(){
  return [...Object.keys(stops),...Object.keys(studies)].filter(id=>notes[id]&&Object.values(notes[id]).some(Boolean)).map(id=>{
   const d=notes[id]
   return [studies[id]?.venue||places[city(id)].name,studies[id]?.title||heading(id),d.date,d.mode,...Object.entries(fieldNames).map(([k,name])=>d[k]?name+'\n'+d[k]:'')].filter(Boolean).join('\n\n')
  }).join('\n\n———\n\n')
 }
 const save=()=>{
  let msg='Saved in this browser.'
  main.querySelectorAll('[data-download]').forEach(button=>button.hidden=!exportNotes()&&!OptionalReading.active())
  try{localStorage.setItem(key,JSON.stringify(notes))}catch{msg='Browser storage unavailable. Download your visit notes before leaving.'}
  main.querySelectorAll('.fieldStatus').forEach(el=>el.textContent=msg)
 }
 function preview(id){
  return `<a class="visitThumb" href="#${routeTo(id)}">${img(id)}<span><small>${places[city(id)].city} · ${room(id)}</small><b>${heading(id)}</b>${stops[id].work} →</span></a>`
 }
 function index(){
  main.innerHTML=`<section class="field"><small>The History of Looking · Field guides</small><h1>Oxford &amp; London</h1>
  <p class="lead">Start with a single painting or follow a route. Give the first minute to the picture. The label can wait.</p>
  <div class="cityGrid">${Object.entries(places).map(([k,v])=>`<a href="#visits/${k}">${img(v.image)}<small>${v.city} · 20, 75 or 120 minutes</small><h2>${v.name} →</h2><p>${v.intro}</p></a>`).join('')}</div>
  <div class="courseBox"><h2>From the workshop to the gallery</h2>${studyLink("letters")}${studyLink("elbow")}${studyLink("cutedge")}${studyLink("model")}${studyLink("proof")}</div>
  <div class="courseBox"><h2>Paris and the English Midlands</h2>${studyLink("flight")}${studyLink("fountaincorner")}${studyLink("gallerymusic")}${studyLink("prospect")}${studyLink("plaster")}${studyLink("roomsurvey")}</div>
  <div class="courseBox"><h2>From Ávila to Viseu</h2>${studyLink("tribunal")}${studyLink("thorn")}${studyLink("seal")}${studyLink("carver")}${studyLink("passage")}</div>
  <div class="courseBox"><h2>Lisbon, Valladolid and Toledo</h2>${studyLink("niche")}${studyLink("paving")}${studyLink("contract")}${studyLink("assembly")}${studyLink("chapel")}</div>
  <div class="courseBox"><h2>From a royal sitting to the workshop</h2>${studyLink("jewels")}${studyLink("patternroom")}${studyLink("bathhouse")}${studyLink("janet")}${studyLink("velvet")}</div>
  <div class="courseBox"><h2>From the open book to the Tudor portrait</h2>${studyLink("openings")}${studyLink("sureties")}${studyLink("glasscase")}${studyLink("layers")}${studyLink("ivorybox")}</div>
  <div class="courseBox"><h2>From Ghent to the Upper Rhine</h2>${studyLink("pennant")}${studyLink("shutters")}${studyLink("measurechild")}${studyLink("treesofkin")}${studyLink("vapour")}</div>
  <div class="courseBox"><h2>London workshop visits</h2>${studyLink("tobias")}${studyLink("cartoons")}${studyLink("board")}${studyLink("rosebud")}${studyLink("leaves")}${studyLink("perugia")}${studyLink("redeemer")}</div>
  <div class="courseBox"><h2>German sculpture at the Cloisters</h2>${studyLink("mitres")}</div>
  <div class="courseBox"><h2>Burgundy across collections</h2>${studyLink("procession")}</div>
  <div class="courseBox"><h2>Florentine building records</h2>${studyLink("beans")}</div>
  <div class="courseBox"><h2>Two gardens in London</h2>
  <p>Allow 20 minutes for ${link(routeTo('16_2'),'Mantegna’s approaching soldiers')} or 35 for both versions of the Agony in the Garden. The National Gallery lists Mantegna and his brother-in-law Giovanni Bellini in ${outside(ng+'visiting/floorplans/level-2/room-63','Room 63')}. Check the display before travelling. Both pictures can also be studied online.</p>
  <p>For a separate Oxford visit, take the question of light to ${link(routeTo('18_11'),'Jerome’s book at the Ashmolean')}. How far does daylight reach into the shelter?</p></div>
  <h2>Two cities, one question</h2><p>How does a straight line direct a chase? Begin at ${link(routeTo('15_7'),'the Hunt in Oxford')}, then meet ${link(routeTo('15_2'),'the dragon in London')}. At home, ${link('compare/15_7/15_2','compare both paintings at once')}. Which line takes you furthest into the picture?</p>
  <div class="visitList">${Object.keys(stops).map(preview).join('')}</div>
  <p>Checked 26 December 2026. ${when()} Every stop is available online. Any notes you make stay on this device unless you download them.</p>
  ${controls(false)}${OptionalReading.active()?'<p>'+link('course','Course overview')+'</p>':''}</section>`
 }
 function startNotes(id){
  const saved=notes[id]&&Object.values(notes[id]).some(Boolean)
  return '<details class="visitNotebook"'+(OptionalReading.active()?' open':'')+'><summary>'+(saved?'My visit notes':'Add a note')+'</summary>'
 }
 function controls(print=true){
  return `<div class="fieldTools"><button data-download${exportNotes()||OptionalReading.active()?'':' hidden'}>Download visit notes</button>${print?'<button data-print>Print this route</button>':''}<span role="status" class="fieldStatus hint"></span></div>`
 }
 function ticket(){
  return date()>'2027-04-11'?'The advertised exhibition period has ended. Check the new location and admission before visiting.':'The gallery lists this painting in Van Eyck: The Portraits, through 11 April 2027. Allow a separate visit or extra time and check ticket availability.'
 }
 function routePage(k,mode){
  const v=places[k],single=Object.keys(stops).includes(mode)&&city(mode)===k
  if(!single&&!Object.hasOwn(routeNames,mode))mode='core'
  const ids=single?[mode]:mode==='short'?[v.focus]:v.list
  const oxford=k==='oxford',one=ids.length===1
  const holiday=date()==='2026-12-26'||date()==='2027-01-01'
  main.innerHTML=`<section class="field">
  <div class="fieldNav">${link('visits','← Both cities')}${OptionalReading.active()?link('course','Course overview'):''}</div>
  <small>${v.city} · ${v.address}</small><h1>${v.name}</h1>
  <p class="lead">${one?stops[ids[0]].work:v.title}</p>
  <nav class="routeOptions" aria-label="Choose a route">${Object.entries(routeNames).map(([id,duration])=>`<a href="#visits/${k}/${id}" ${mode===id?'aria-current="page"':''}>${duration}<span>${{short:'One picture',core:'Three stops',long:'Longer visit'}[id]}</span></a>`).join('')}</nav>
  <div class="fieldInfo"><small>${one?'One work · 20 minutes':routeNames[mode]+' · three stops'} · Checked ${ids[0]==='16_2'?'27':'26'} December 2026</small>
  ${holiday?'<p><b>Closed today for the holiday. Use the digital route below.</b></p>':''}
  <p>${one?room(ids[0])+' · '+heading(ids[0])+'. Allow about 20 minutes, including time to see it from across the room.':v.start+' There’s time for about 15 minutes with each picture, a break between rooms and a chance to go back to a favourite.'}</p>
  ${mode==='long'?'<p>The longer route gives you another 45 minutes for a fourth work and a chance to compare it with one you’ve seen.</p>':''}
  <p>${ids[0]==='12_1'?ticket()+' '+outside(exhibition,'Exhibition and tickets'):'Free collection route. '+(oxford?'Both galleries are on Level 2.':'The ticketed Van Eyck exhibition is separate.')} ${when()}</p>
  <details class="practical"><summary>Getting in, seating and sketching</summary><p>${v.practical}</p><p>${v.access}</p></details><div class="paperInfo"><p>${v.practical}</p><p>${v.access}</p></div>
  <div class="fieldLinks">${v.links.map(([name,url])=>outside(url,name)).join('')}</div></div>
  ${controls()}
  ${ids.map((id,i)=>stopPage(id,i,one)+(!one&&i===(oxford?0:1)?`<aside class="pause"><small>Pause · five minutes</small><p>${v.break}</p></aside>`:'')).join('')}
  ${mode==='long'?`<div class="pause${OptionalReading.active()?' coursePause':''}"><h2>Take a second look</h2><p>${v.long}</p></div>`:''}
  ${one?'':`<h2>After the visit</h2><p>${v.finish}</p>`}
  ${OptionalReading.active()?'<p class="hint">Use your visit notes in '+link('course/24','the project notebook')+'.</p>':''}
  ${controls()}
  <div class="visitMore"><h2>Choose a single picture</h2><div class="visitList">${[...v.list,...(oxford?[]:['16_2','12_1'])].map(preview).join('')}</div>
  ${oxford?'':`<p><b>Optional Van Eyck visit.</b> ${ticket()} ${outside(exhibition,'Exhibition and tickets')}</p><p>${date()>'2027-03-01'?'Check whether the Battle of San Romano has returned to display.':'The National Gallery lists The Battle of San Romano on loan to Florence for an exhibition through 1 March 2027. Use Saint George instead.'} ${outside(ng+'paintings/paolo-uccello-the-battle-of-san-romano','Check NG583')}</p>`}
  <p>${link('visits/'+(oxford?'london':'oxford'),'Explore '+(oxford?'London':'Oxford')+' →')}</p></div></section>`
 }
 function secondLook(id){
  if(id==='16_2')return `<div class="courseBox"><h3>Fifteen more minutes · change the painter</h3>
   <p>${outside(ng+'paintings/giovanni-bellini-the-agony-in-the-garden','Giovanni Bellini · NG726')} and ${outside(ng+'visiting/floorplans/level-2/room-63','the room list')} · checked 27 December 2026.</p>
   <p>Begin with Bellini. Does the light on the horizon reach the sleeping figures? On the way towards them, where do the newcomers need the bridge?</p>
   <p>In the sky a single cup takes the place of the instruments in Mantegna. How much room does it need?</p>
   <p>If both parties of soldiers set off at the same pace, which Christ would have longer to wait?</p>
   <div class="fieldLinks">${link('a18','Giovanni Bellini')}${link('18_8','Francis and the direction of light')}</div></div>`
  if(id==='18_11')return `<div class="courseBox"><h3>Five more minutes · where the frame ends</h3>
   <p>Shield the gilt edge of the frame with one hand, keeping the paint in view. Which is easier to locate now, the lip of the rock or the beginning of the road?</p>
   <p>Compare the whole photograph here with the detail on the museum page. What has the photographer left outside the frame? At home, try the same test on the edge of Francis’s shelter in New York.</p>
   <div class="fieldLinks">${link('compare/18_11/18_8','Compare Jerome and Francis')}${link('visits/london/16_2','Try the two London gardens')}</div></div>`
  if(id==='12_1')return `<div class="courseBox"><h3>Five more minutes · a change of mind</h3>
   <p>Which way is the woman looking? In ${outside(ng+'paintings/catalogues/campbell-1998/the-arnolfini-portrait','Lorne Campbell’s National Gallery catalogue, figure 13')} you can see the drawing beneath the paint. Campbell places the first pair of eyes lower on her face and sees her gaze shift towards the man as Van Eyck paints. How much of that change could you have guessed from the finished portrait?</p>
   <div class="fieldLinks">${link('compare/12_10/48_1','Two mirrors and a doorway')}${link('t31','Bruges and its customers')}</div></div>`
  return ''
 }
 function stopPage(id,i,one){
  const st=stops[id],w=W[id],rec=objectFiles[id]
  const place=id==='12_1'?'Check admission details before visiting.':city(id)==='oxford'?'Listed by the museum as a gallery highlight.':'Room listed in the National Gallery catalogue.'
  return `<article class="visitStop" data-stop="${id}">
  <small>${one?'One picture':'Stop '+(i+1)+' · 15 minutes'} · ${room(id)}</small><h2>${st.work}</h2>
  <p><b>${heading(id)}</b> · ${rec[0]}<br>${rec[1]} · ${rec[2]}</p>
  <p class="hint">${place} ${outside(st.url,'Museum record')} <span class="printURL">${st.url}</span></p>
  <div class="fieldPair"><div class="fieldImage">${figure(id)}</div><div><h3>Before you look</h3><p>${st.predict}</p>
  <h3>In front of the work</h3><ol>${st.look.map(x=>'<li>'+x+'</li>').join('')}</ol></div></div>
  <p class="planB"><b>If it’s missing</b> · ${st.other}</p>
  <h3>For comparison</h3><p>${st.compare}</p>
  <div class="fieldLinks">${link('compare/'+id+'/'+st.pair,'Compare with '+W[st.pair].title+' →')}${link(st.essay,entry(st.essay).title)}${OptionalReading.active()?st.weeks.map(n=>link('course/'+n,'Week '+n)).join(''):''}</div>
  ${one?secondLook(id):''}
  ${startNotes(id)}<p>${st.revise}</p>
  ${OptionalReading.active()&&id==='30_4'?'<details class="firstNotes"><summary>Read my first impressions from week 1</summary><p></p></details>':''}
  <div class="fieldNotes"><div class="row"><label>Visit date<input type="date" data-field="date"></label><label>What I saw<select data-field="mode"><option value="">Choose a source</option><option>Original</option><option>Substitute</option><option>Reproduction</option><option>Not available</option></select></label></div>
  ${fields(id)}<p class="fieldStatus hint" role="status">Saved locally as you type. Download a copy before changing devices.</p></div></details></article>`
 }
 function render(k,mode){
  let route='visits'
  if(Object.hasOwn(studies,k)){
   route+='/'+k
   studyPage(k)
  }else if(Object.hasOwn(places,k)){
   route+='/'+k
   if(Object.hasOwn(routeNames,mode)||(Object.hasOwn(stops,mode)&&city(mode)===k))route+='/'+mode
   routePage(k,mode)
  }
  else index()
  main.querySelectorAll('[data-stop]').forEach(box=>{
   const id=box.dataset.stop
   const first=box.querySelector('.firstNotes p')
   if(first)first.textContent=course.firstNotes()||'No first impressions saved in this browser yet.'
   box.querySelectorAll('[data-field]').forEach(el=>{
    const field=el.dataset.field
    el.value=notes[id]?.[field]||''
    function mirror(){
     if(el.tagName!=='TEXTAREA')return
     const print=document.createElement('div')
     print.className='printAnswer'
     print.textContent=el.value
     el.nextElementSibling?.remove()
     el.after(print)
    }
    mirror()
    el.oninput=()=>{
     const d=notes[id]??={}
     d[field]=el.value
     const heading=box.querySelector('.visitNotebook > summary')
     heading.textContent=Object.values(d).some(Boolean)?'My visit notes':'Add a note'
     mirror();save()
    }
   })
  })
  main.querySelectorAll('[data-print]').forEach(btn=>btn.onclick=()=>window.print())
  main.querySelectorAll('[data-download]').forEach(btn=>btn.onclick=()=>{
   const body=exportNotes()
   if(!body){btn.parentElement.querySelector('.fieldStatus').textContent='No visit notes saved in this browser yet.';return}
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}))
   a.download='History-of-Looking-visits.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
  })
  return route
 }
 function lesson(n){
  const ids=Object.keys(stops).filter(id=>stops[id].weeks.includes(n))
  const nearby=Object.keys(studies).filter(id=>studies[id].week===Number(n)).map(studyLink).join('')
  return nearby+(ids.length?`<details class="courseBox"><summary>Optional gallery visits · ${ids.length} ${ids.length===1?'work':'works'}</summary><div class="visitList">${ids.map(preview).join('')}</div>${link('visits','All Oxford and London routes →')}</details>`:'')
 }
 function work(id){
  return stops[id]?`<p class="fieldBack">${link(routeTo(id),'Study this work in '+places[city(id)].city+' · '+room(id)+' →')}</p>`:''
 }
 return {render,lesson,work,exportNotes}
})()
