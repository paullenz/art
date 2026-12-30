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
 '15_4':['c. 1438–40','Panel · 182 × 320 cm','National Gallery, London · NG583','The London painting is one of three panels. Check the loan information before travelling.',['National Gallery · The Battle of San Romano',ng+'paintings/paolo-uccello-the-battle-of-san-romano']]
 })
 const places={
 oxford:{city:'Oxford',name:'Ashmolean Museum',address:'Beaumont Street, Oxford OX1 2PH',image:'15_7',list:['11_14','18_11','15_7'],focus:'15_7',
 title:'How far into a picture can you get?',
 intro:'A folding shrine, a man reading at the mouth of a cave and a hunt disappearing into the night. In two neighbouring galleries, find out how much a painter can change the distance between you and a piece of wood.',
 start:'Take the lift or stairs to Level 2. Begin in Early Italian Art, Gallery 42, then go to Italian Renaissance, Gallery 43. For the short visit go straight to 43.',
 practical:'General admission is free. Individuals can walk in. Advance booking is recommended at busy times. Normally 10am–5pm, last entry 4.45pm. Check holiday closures before leaving.',
 access:'Level access and lifts serve the galleries. Pick up a folding stool if available. Choose a position clear of circulation routes. Use dry drawing materials. Respect no-photo signs and loan restrictions. No flash, selfie sticks or tripods.',
 links:[['Opening, booking and closures',ox+'plan-your-visit'],['Floor plan and visitor rules (PDF)',ox+'sitefiles/ashmolean-museum-floor-plan-oct-2026'],['Access and seating',ox+'access'],['Photography and FAQs',ox+'faqs'],['Gallery 42',early],['Gallery 43',renaissance]],
 break:'After Gallery 42, take five minutes away from the pictures. Sketch the triptych as three empty shapes. Carry the sketch into 43 and see whether Bellini needs three panels to make three spaces.',
 long:'In Gallery 43 find Botticelli’s Virgin and Child Enthroned if the loan is hanging. Compare the amount of space it takes to enthrone two people with the space Fra Angelico gives an entire company. If it is away, use another enthroned Virgin in 42. Return to the Hunt and draw only the intervals between the four most conspicuous tree trunks. Can those intervals do the work of hinges?',
 finish:'Which painting made the strongest claim on your position in the gallery? Defend your answer with a measurement, even if the only unit you had was the width of your hand at arm’s length.'},
 london:{city:'London',name:'National Gallery',address:'Trafalgar Square, London WC2N 5DN',image:'30_4',list:['15_2','17_14','30_4'],focus:'30_4',
 title:'What comes across the frame?',
 intro:'Follow a lance, a spear and a sleeve. Two pictures made for very different encounters share a room. A third asks what happens when the person inside the picture appears to notice you.',
 start:'Enter via the Sainsbury Wing. Start on Level 2 in Room 62, then use the current floor plan to reach Room 15. Allow time for diversions. The short visit starts in Room 15.',
 practical:'The permanent collection is free. Book free fast-track entry or walk up. Normally 10am–7pm, Fridays until 9pm. Closed 24–26 December and 1 January. Allow extra time for entry.',
 access:'For step-free entry use the Getty Entrance. Lifts and folding stools are available. Ask staff for help finding one. Use pencil on paper no larger than A3, clear of doorways. Take personal photos only where allowed. Follow signs and separate exhibition rules.',
 links:[['Admission, hours and photography',ng+'visiting/plan-your-visit'],['Level 2 map and closures',ng+'visiting/floorplans'],['Access and seating',ng+'visiting/access/'],['Sketching rules',ng+'visiting/sketching-in-the-gallery'],['Room 62',ng+'visiting/floorplans/level-2/room-62'],['Room 15',ng+'visiting/floorplans/level-2/room-15']],
 break:'Before leaving Room 62, find a seat or use a stool. Draw the two long weapons from memory or from your written descriptions. One conducts force towards a target. What, precisely, is the other doing?',
 long:'In Room 15, choose another portrait with a turning sitter. Start with the lower edge. Can you tell what the person is leaning on? Look back at Titian’s parapet. Write a label explaining how the second painter has made it easier or harder for a stranger to approach. Use another nearby portrait if the hang changes.',
 finish:'Which action in the three paintings would end soonest if time resumed? Use one detail to explain how the painter has made you conscious of the next second.'}
 }
 const stops={
 '11_14':{room:'42',work:'A little building in gold',weeks:[3,5,6,9,15],essay:'a11',pair:'1_6',url:early,
 predict:'Which will you notice first across a room, the seated figures or the gold around them?',
 look:['Stand far enough away to see the outer tips of both wings at once. Find the two men who have almost a whole panel each. Count the figures sharing the middle. Would the person with most space get your vote for most important?','Move a little to one side, or turn your head from a seat. Find one patch of gold that changes brightness and one painted fold that holds its tone. The gallery light becomes part of your evidence.','Locate the hinges without touching the frame. Trace the edges that would meet if the wings closed. Who would disappear first? Separate an inference about possible use from proof of how often this object travelled.'],
 compare:'Put Duccio’s 4.5-metre panel beside this triptych on the screen. Name the first false impression the equal-sized photographs create. Reconstruct one viewer’s distance for each.',
 other:'In 42 use Fra Angelico’s Crucifixion, WA2024.83. Follow a gold boundary past a painted body. Without hinges, what else marks the limit of the sacred space?',
 revise:'What did the photograph flatten about the relation between gilding, frame and figures?'},
 '18_11':{room:'43',work:'How quiet is the desert?',weeks:[3,12,15,22],essay:'a18',pair:'18_2',url:renaissance,
 predict:'Will the reader seem cut off from other people, or within easy reach of them?',
 look:['Start with the book. Follow the bright page to the edge of the rock. Find the narrowest interval through which you can see buildings or a road. How far would Jerome have to turn to see what you see?','Now attend to the foreground below his feet. Compare the light there with the light on the distant town. Locate the first patch of ground you could plausibly walk across.','Step sideways or shift your seated view. The gilded frame catches real light. The opening in the rock keeps its painted shadow. Describe the effect of one enclosure sitting inside the other.'],
 compare:'The other Bellini shows a different Jerome. Find the animal in that picture. What work does the open book do in Oxford that the animal does there? Keep the two objects distinct.',
 other:'Stay in 43. Use the gap between two foreground trees in Uccello’s Hunt as your window. Which part of the foreground blocks the easiest imagined path to the distance?',
 revise:'Replace the word “solitary” with a sentence specifying exactly what the saint can and cannot see.'},
 '15_7':{room:'43',work:'The horse that refuses to vanish',weeks:[7,10,12,17,18,20,24],essay:'t11',pair:'15_2',url:ox+'hunt-forest',
 predict:'The panel is 177 cm wide and 73.3 cm high. Mark its width against your outstretched arms. From the centre, will you be able to attend to both ends at once?',
 look:['Begin several paces back, if space permits. Pick the point where you expect the hunters to disappear. Use one spear, one fallen branch and the diminishing dogs to test whether all three really take you there.','Look at the large horses nearest the edges. Follow a rump, a turning neck and a flash of red. Which keeps pulling you back to the surface? Explain how Uccello gets a spectator to linger over a hunt that is racing away.','From one side, or seated with the panel off centre, try the same three lines again. Find the smallest highlight in the foliage you can reliably see. The museum records traces of gold. Which glints could equally well be yellow paint or reflected gallery light?'],
 compare:'In London, Uccello’s lance has a brutally precise destination. Compare it with the spears here. Can a weapon be more useful for measuring a space than for telling a story?',
 other:'In 43 use Bellini’s Saint Jerome. Follow a bank or path from near to far and find the point where it disappears. If the room is closed, use the long painted furniture panels in 42 or the image here.',
 revise:'Write two sentences for week 17. Which feature supports a domestic setting? Which part of your imagined room remains conjecture?'},
 '15_2':{room:'62',work:'Two endings for one dragon',weeks:[11,12,18,19],essay:'a15',pair:'15_7',url:ng+'paintings/paolo-uccello-saint-george-and-the-dragon',
 predict:'Which will you spot first, the knight’s lance or the princess’s lead?',
 look:['Look at the cave before the combat. Match its outline to the curve of the dragon. Does the animal seem to have emerged from the rock, or to be on its way back inside?','Trace the line from the princess’s hand to the dragon. Then follow the lance from the opposite side. Which of the two people appears to have the animal under control?','At a greater distance notice which line disappears first. Can the story change simply because the finer stroke is no longer legible? Try the same test seated by looking at the reduced image.'],
 compare:'In the Oxford Hunt, a multitude of shafts helps make space. Here two competing lines make time difficult. Write one account of what has just happened that explains both.',
 other:'Stay in 62 with Venus and Mars. Compare the long shaft carried by the little satyrs with the line of the shell aimed at the sleeper. Which action is nearest completion?',
 revise:'Explain how the two episodes can coexist without assuming the artist made a mistake.'},
 '17_14':{room:'62',work:'A joke nearly six feet wide',weeks:[5,10,17,18],essay:'a17',pair:'15_7',url:ng+'paintings/sandro-botticelli-venus-and-mars',
 predict:'Will you be able to see the insects and read the expression of Venus without moving your head?',
 look:['Start at the sleeper’s ear. Locate the shell and the insects. Estimate which device you could recognise from the far side of the room. Who gets the quieter joke?','From a position opposite Venus, follow her gaze across the panel. Repeat from the middle. Does either station make the two adults feel like a couple?','Compare the glints on the helmet with those on the dress. How does the picture persuade you that metal is harder than cloth? Choose one passage where the distinction almost fails.'],
 compare:'The Hunt is only a few centimetres wider. The two works share a problem of furnishing a long surface. Which painter makes the spectator travel furthest with the eye?',
 other:'Use another horizontal painting in 62. Find a crucial action close to one end and test whether it remains legible from the other.',
 revise:'Name one thing the scale supports about a possible domestic setting and one thing it cannot prove about a wedding.'},
 '30_4':{room:'15',work:'How near is a stranger?',weeks:[1,13,22,24],essay:'a30',pair:'32_7',url:ng+'paintings/titian-portrait-of-gerolamo-barbarigo',
 predict:'Retrieve your first impression from week 1. Estimate how much of the sitter’s apparent nearness depends on the sleeve.',
 look:['Start far enough back to lose the little ridges in the fabric. What still comes towards you? Trace the dark outer silhouette before attending to the expression.','Move closer if there is space. Find the point where a fold crosses the top of the ledge. Trace the ledge across the canvas. Where could your hand rest without occupying the same place as his elbow?','Hold your position as you switch attention between the white linen and the lower sleeve. Choose a colour word before rereading the technical study in week 22. Paint analysis and a gallery impression answer different questions.'],
 compare:'Return to Lotto’s Andrea Odoni online. Compare a hand bearing an object with an elbow offering nothing. Which sitter gives you a clearer role in the encounter?',
 other:'In Room 15 choose another portrait with a turning head. Follow the lower edge of the frame towards the face. Name the device that replaces the parapet.',
 revise:'Quote your first sentence from week 1. Keep one verb and replace one adjective with a measured relationship.'},
 '16_2':{room:'63',work:'How long can three men sleep?',weeks:[11,15,19,22],essay:'a16',pair:'19_4',url:ng+'paintings/andrea-mantegna-the-agony-in-the-garden',
 predict:'The picture is only eighty centimetres wide. From the opposite side of the room, which danger will you register first, the weapons in the sky or the people coming along the road?',
 look:['Four minutes from a distance. Find the strongest change of height in the ground. Without moving closer, follow the edge of the ledge until you lose it. Estimate how many strides separate the nearest soldier from the nearest sleeper.',
 'Four minutes closer in. Choose one animal or bird. Use its position to locate the nearest change in the path. A companion should be able to find the turn from your directions alone. Online, return to the whole panel after each enlargement.',
 'Four minutes at the edge. Give the landscape beyond the kneeling figure a time of day. Name one colour or cast shadow which would force you to revise the time. If people block your view, start with the sky and come back to the feet.'],
 compare:'In Memling’s Passion, trace the route to the arrest using buildings. Then try giving directions in Mantegna without once mentioning a person. Which painter makes the length of the walk matter more?',
 other:'Look for Giovanni Bellini’s Agony in the Garden, NG726. Find the single cup in place of a collection of instruments. Compare the colour of the cloud with the colour of Christ’s clothing. The museum links below also work away from the gallery.',
 revise:'Change your estimate of the time left for the sleepers. Name the detail which made the greatest difference.'},
 '12_1':{room:'C',work:'The smallest people in the room',weeks:[1,9,13,14],essay:'a12',pair:'12_10',url:ng+'paintings/jan-van-eyck-the-arnolfini-portrait',
 predict:'At what distance do you expect the mirror to become a second scene?',
 look:['Begin with the whole panel. Locate the window, the joined hands and the tiny disc. Which commands the most space in the painted room and which in your account of it?','Without obstructing other visitors, establish when you can distinguish bodies in the reflection. If the room is crowded, record what remains visible from your actual position.','Read the writing only after making your count. How much does the name above the glass influence your willingness to identify a face inside it?'],
 compare:'Compare the enlarged mirror with the whole work. Mark the point at which magnification gives you a confidence the painting itself could not sustain.',
 other:'For a free alternative, return to Room 62 and look for the wasps beside Mars. What happens to a proposed identity when its smallest clue becomes invisible?',
 revise:'Distinguish what you saw in the room from what you supplied from the enlargement.'}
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
 const heading=id=>artist(W[id]).title+' · '+label(id)
 const when=()=>date()>'2027-01-25'?'Room information is over a month old. Check each museum link before travelling.':'Locations can change. Check the museum links on the day.'
 const fieldNames={before:'Before the visit',seen:'What I could see',after:'Revised claim'}
 const fields=id=>Object.entries(fieldNames).map(([k,name])=>`<label>${name}<textarea data-field="${k}" rows="3" placeholder="${k==='before'?'Make one prediction.':k==='seen'?'Record your position, a detail and any limits on access.':'Keep your original sentence. What would you change?'}"></textarea></label>`).join('')
 const studies={
 flight:{venue:'Louvre · Cour Carrée and the Henri II stair',title:'Predict the landing from the courtyard',time:25,week:4,body:()=>`
 <p>Use the photographs throughout if access to the stair is restricted. Start in the Cour Carrée facing the west side. Find the length of wall south of the central pavilion in ${link('164_1','the courtyard view')}. Allow five minutes to choose the door behind which you would expect to meet a stair. Mark one clue above head height and one at ground level.</p>
 <h2>Ten minutes with a plan</h2>
 <p>Turn ${link('166_2','du Cerceau’s plans')} until the word for courtyard lies in front of you. Start on the right-hand plan and trace a route to the first long flight. Count the window openings you pass on the way. Exchange your original prediction for a second one about the source of light at the landing.</p>
 <h2>Ten minutes inside</h2>
 <p>Use ${link('164_2','the staircase photograph')}. Decide which hand would be nearest the light as you turn. If the photograph cannot tell you the direction of the turn, draw both possibilities. Save an instruction for a companion to check the one observation that would settle the matter. In a museum, today’s permitted route may differ from either of them.</p>`},
 fountaincorner:{venue:'Paris · Les Halles, Petit Palais and Louvre online',title:'Return a fountain to a corner',time:30,week:7,body:()=>`
 <p>Draw two streets meeting at a right angle. From ${link('165_3','the account of the fountain')} put two arches on one street and one on the other. Give yourself five minutes to walk a pencil along both approaches. Mark the point where you first see a second face of the building.</p>
 <h2>Fifteen minutes with the displaced figures</h2>
 <p>Open the Petit Palais record from the study. Give each upright nymph a paper strip. Try sharing a support between the two neighbouring arches and then giving each arch two supports of its own. Which scheme can accommodate five women? Decide what happens at the corner before committing yourself.</p>
 <p>Cut a strip for ${link('165_2','the reclining nymph')} in the ratio of height to width given by the Louvre. Find two positions where that proportion might work. Label each as a proposal.</p>
 <h2>Ten minutes in the square</h2>
 <p>Return to the photograph of the fountain under repair. Separate the date of the royal entry, the removal of the horizontal relief and the replacement of the vertical figures. Write a visitor label that explains why an original stone and a working water supply might now have to be seen at separate addresses.</p>`},
 gallerymusic:{venue:'Louvre · Salle des Caryatides',title:'Give the musicians a sightline',time:20,week:12,body:()=>`
 <p>Spend four minutes on ${link('165_4','the four figures')}. Choose one fold that seems pressed by a weight and one that hangs freely. Follow each to its upper end before deciding whether it describes the pressure of a load or a way of dressing.</p>
 <h2>Eight minutes across the room</h2>
 <p>Use ${link('166_3','the raised end in the book')}. Place a dancer below the steps and a guest at the top. Draw a side view of the gallery opposite. What would have to be true of the gallery rail for a seated musician to take a signal from the guest? Make your unknown heights conspicuous.</p>
 <h2>Eight minutes to change the room</h2>
 <p>Read ${link('a165','Goujon’s career')} and the museum history of the hall. Strike out anything in your side view that depends on a later doorway, a sculpture now standing in the room or the modern treatment of the ceiling. Record the most consequential loss.</p>`},
 prospect:{venue:'Wollaton and Hardwick · online exterior study',title:'Find the entrance without using the path',time:25,week:11,body:()=>`
 <p>Give the two houses the same width on screen. For five minutes ignore the lawns, paths and visitors. At ${link('167_1','Wollaton')} circle the most expensive-looking feature. At ${link('167_2','Hardwick')} mark the deepest shadow. Predict the main entrance of each house from those two clues.</p>
 <h2>Ten minutes in the listings</h2>
 <p>Use the Historic England descriptions to test both decisions. At Wollaton identify the side you have actually been looking at. At Hardwick compare the description of the opposite side with the entrance side. Write down the smallest alteration that could make your test unreliable.</p>
 <h2>Ten minutes for a client</h2>
 <p>Return to ${link('a167','Smythson’s patrons')}. Suppose a guest arrives late, after the household has gone inside. Give instructions for directing attention to the right door using only changes in the stonework. Save a second version for somebody approaching in failing light.</p>`},
 plaster:{venue:'Hardwick Old Hall and New Hall · online',title:'Borrow a plasterer for a day',time:30,week:13,body:()=>`
 <p>Take five minutes to inspect ${link('168_1','the surviving stag')}. Make an inventory of the surfaces needed to keep this piece of work dry. Distinguish protection offered by a roof over the room from the small cover visible today.</p>
 <h2>Fifteen minutes for two crafts</h2>
 <p>Enlarge ${link('168_3','the deer among the trees')}. Trace one branch in two colours. Use one for an edge you think would cast a shadow and the other for colour lying flat against the ground. Use dots wherever the photograph leaves a choice. Repeat the test on a hoof. Which part would benefit most from a second photograph lit from the side?</p>
 <h2>Ten minutes for the accounts</h2>
 <p>Read ${link('a168','the letters to Longleat')}. Draft a request for the loan of a craftsman, specifying the task so precisely that the recipient knows whether to send a modeller or a painter. Underneath your request write one reason an account naming a single man might conceal a team.</p>`},
 roomsurvey:{venue:'Hardwick · the prospect from the Old Hall',title:'Two houses on the same afternoon',time:20,week:24,body:()=>`
 <p>Begin with ${link('167_3','the view through the ruin')}. For five minutes write the history that the photograph seems to tell. Give each event a verb. Include one decision you think the owner made.</p>
 <h2>Ten minutes to challenge the sequence</h2>
 <p>Use English Heritage’s dates and ${link('168_1','the record of plasterwork')} to draw a separate line for each building campaign. Shade their overlap. Choose a year inside it and write a possible instruction that would require a workman to visit both houses that afternoon.</p>
 <h2>Five minutes to revise</h2>
 <p>Compare your account with ${link('167_2','the entrance front')}. Replace one verb that made the new house sound inevitable. Keep a sentence explaining why the instruction you invented remains possible and one piece of surviving evidence that would be needed to claim it was actually given.</p>`},
 tribunal:{venue:'Prado, Madrid · two panels from Ávila',title:'Separate the hearing from the sentence',time:20,week:23,body:()=>`
 <p>The second picture includes an execution. For an alternative use only ${link('159_1','the trial of the books')} and make a diagram of the hands that could touch a book. Give yourself five minutes before consulting the account of the miracle.</p>
 <h2>Eight minutes for two witnesses</h2>
 <p>Choose a person beside the fire and a spectator behind. Mark the parts of the test each can see. If you use ${link('159_2','the tribunal')} instead, choose a spectator above the rail and one below. Draw a line to the person who appears to have the power to stop proceedings. What interrupts it?</p>
 <h2>Seven minutes with the label</h2>
 <p>Read ${link('a159','the account of the friary walls')}. Write a label of fifty words explaining how the order wanted to be remembered. Remove any sentence that claims to know what a prisoner believed. Save the detail that forced the largest change.</p>`},
 thorn:{venue:'Museo Nacional de Escultura, Valladolid · San Francisco',title:'At the edge of the burial chapel',time:25,week:15,body:()=>`
 <p>Allow five minutes for ${link('160_1','the whole group')}. Stand far enough back to take in both ends without moving your head, or reduce the image accordingly. Pick the first gesture that seems directed at you. Give its position as a fraction of the width.</p>
 <h2>Ten minutes at the left end</h2>
 <p>Open ${link('160_2','the closer view')}. Draw only the spaces between the fingers. Read the museum’s account and use a different colour to mark where its identification would require a small object. How much of the drawing changed? If the view is obstructed in the gallery, record the obstruction.</p>
 <h2>Ten minutes to change chapels</h2>
 <p>At ${link('160_3','Saint Anthony')} find an equally small point of contact that bears weight. Write one instruction for lighting each sculpture. Identify a shadow you would keep and one that might give a visitor the wrong idea about the original setting.</p>`},
 seal:{venue:'Museu de Lamego and Museu de Setúbal · online',title:'An inventory of interruptions',time:20,week:14,body:()=>`
 <p>Spend four minutes on ${link('161_2','the room at Lamego')}. Inventory everything you can see that was already there before the angel came. Put a question mark next to anything that could have arrived with him.</p>
 <h2>Eight minutes in another household</h2>
 <p>Repeat the exercise in ${link('162_1','the room at Setúbal')}. Match the two books by their distance from a hand. On which page would it be easiest to resume reading? Mark one edge that could be a page, a shelf or a fold depending on the reproduction.</p>
 <h2>Eight minutes to authenticate a message</h2>
 <p>Follow the museum reference in ${link('a161','the Lamego commission')} to the bishop’s seal. Compare its purpose with the seals described on Gabriel’s parchment. Record a similarity and a reason the bishop’s letter cannot prove what the artist intended.</p>`},
 carver:{venue:'Lisbon and Setúbal · online altarpiece room',title:'Send a question to the carpenter',time:25,week:13,body:()=>`
 <p>Use five minutes to draw the outer dimensions of ${link('163_1','two friars')} and ${link('163_2','the burial')} at one tenth scale. Keep the bottom edges level. Mark the point at which the heads of the standing friars would fall in the other picture.</p>
 <h2>Ten minutes for a disputed arrangement</h2>
 <p>Read ${link('a163','the account of Olivier de Gand')}. Place the two rectangles on opposite sides of a central strip reserved for sculpture. Move one up a row. What would a surviving length of moulding have to preserve to show which layout was possible?</p>
 <h2>Ten minutes for a second community</h2>
 <p>Set ${link('162_2','the three women')} beside the friars. Choose a reason to put them at the same height and a reason to hesitate. Write a request for a measurement from Setúbal that a carpenter could answer without knowing the names of the saints.</p>`},
 passage:{venue:'Museu Nacional Grão Vasco, Viseu · online',title:'Test an old installation photograph',time:20,week:21,body:()=>`
 <p>Give yourself three minutes to decide where the seat ends in ${link('161_3','the detail of Peter')}. Sketch its missing foot. Then open the full image in the museum source. Use a broken line to correct your prediction.</p>
 <h2>Ten minutes beneath the floor</h2>
 <p>Count the figures along the bottom and note one attribute for each pair. Consult the curator’s list. Imagine an earlier photograph showed a different row of men in precisely that space. Write two explanations before reading the display history.</p>
 <h2>Seven minutes to decide what travels</h2>
 <p>Compare ${link('161_1','the Magi from the chancel')}. What trace would you look for on the edge of a panel to determine whether a carpenter had fitted it into a fresh opening? Save a caption that distinguishes the date of the painting from the date of a photograph.</p>`},
 niche:{venue:'New York and Valladolid · online sculpture study',title:'Build a corner for a missing saint',time:25,week:12,body:()=>`
 <p>Prop two books upright at right angles. Cut a paper strip ten centimetres tall for ${link('156_1','the unidentified figure at the Met')}. At roughly one tenth scale mark the turn of the head and the reach of the arm. Leave the first five minutes for moving the books apart and together until the hand just clears the corner.</p>
 <h2>Three approaches in ten minutes</h2>
 <p>Walk a pencil towards the corner from the left, the right and straight ahead. Keep the point below the level of the feet. Which approach reveals the gesture first? Draw a dotted line for the face you would leave unpainted to save materials. Compare your decision with the Met record.</p>
 <h2>Ten minutes in a known niche</h2>
 <p>Replace the strip with a second one scaled to ${link('156_2','Abraham and Isaac')}. Mark the depth given by the Spanish museum. If a ledge hid the lowest quarter of the group, which person would suffer most? Leave a note for a designer explaining why ${link('a156','Berruguete’s workshop')} might need to know the viewing height before beginning a carving.</p>`},
 paving:{venue:'The Met, New York · online painting room',title:'A crowd at the edge of a cure',time:20,week:19,body:()=>`
 <p>Give yourself four minutes with ${link('157_3','Christ Healing the Blind')}. Make a tally of people whose eyes are visible, people whose direction of attention you can infer from a turn of the head and people you cannot place in either group. Mark the most troublesome example.</p>
 <h2>Eight minutes to make a route</h2>
 <p>Start at the arch. Use the pavement to walk towards the viewer until you meet a body. Can you reach the kneeling man without crossing the line of an outstretched arm? Compare this interruption with a hand that cuts across the table in the week’s meal. Decide which gesture you could remove at less cost to the story.</p>
 <h2>Eight minutes with no witnesses</h2>
 <p>Open ${link('compare/157_3/157_4','the two New York canvases')}. In the second place a witness where you think the artist has left a gap. Write three sentences about the effect of that insertion on the viewer’s position. Check the proposed function in the museum entry before revising the last sentence.</p>`},
 contract:{venue:'Toledo · online document room',title:'Settle an account for three altars',time:30,week:23,body:()=>`
 <p>Read the Toledo section in ${link('t28','Who judged a religious picture?')}. Follow the municipal link to document 14. Spend five minutes finding the words for three retablos and the provision for a third person. The account in the chapter supplies a route through the Spanish.</p>
 <h2>A ledger for the next fifteen minutes</h2>
 <p>Draw a line for each stage from design to installation, appraisal and payment. Beside each put the person who can authorise the next step. If the document leaves an appointment open, leave the name blank. Distinguish an amount received from an amount still to be agreed. What could the painter reasonably promise to pay a carpenter on the day of signing?</p>
 <h2>Ten minutes to hear an objection</h2>
 <p>Bring ${link('157_2','the painting with two female saints')} before the appraisers. One questions the identity of the woman with the palm. Decide whether that objection could be settled from the words of the contract. Consult ${link('a157','the account of the two patrons')} before writing a reply. State what would count as contrary evidence.</p>`},
 assembly:{venue:'Museu Nacional de Arte Antiga, Lisbon · online panel study',title:'A seat at the front in Lisbon',time:25,week:9,body:()=>`
 <p>Open ${link('158_1','the whole assembly')}. On a strip of paper give each person in the back row a single mark for the width of a head. Repeat with the foremost rank, leaving spaces where a body turns sideways. After five minutes compare the number of people who can share the same width of oak.</p>
 <h2>Ten minutes for two acts of prayer</h2>
 <p>Match the heights of ${link('compare/158_3/158_4','the two narrow panels')} using the recorded dimensions. Put a dot beside the nearest pair of hands in each. How much of each person’s face can another worshipper behind him see? Give one reason why the painter might want the spectator to see more.</p>
 <h2>Ten minutes to test a name</h2>
 <p>In ${link('158_2','the third panel')} find the hat used in the argument about Prince Henry. Read ${link('a158','the history of the identification')}. Write one caption for a display about court dress and another for a history of the Avis dynasty. Underline every word in the second that needs evidence outside this room.</p>`},
 chapel:{venue:'National Gallery of Art, Washington · online rehang',title:'Leave a space for Joseph',time:20,week:10,body:()=>`
 <p>Set ${link('compare/157_2/157_1','the two side paintings')} in their original order. On paper sketch two rectangles in the ratio given by the object records. Leave a space between them. Spend four minutes sketching the lines of the sword, the palm, the rein and the child’s arm.</p>
 <h2>Eight minutes for the absent centre</h2>
 <p>Extend each line into the gap if it will go there. Which movements send your eye towards the main altar? Which bring it back to the worshipper? Now exchange the sides. Record a single observation that makes you prefer the historical order or the alternative.</p>
 <h2>Eight minutes with a patron</h2>
 <p>Follow the Athens catalogue in ${link('a157','El Greco’s chapter')} to the chapel. Add the subject of the main altar and the names of the family members proposed for commemoration. Compare the evidence of a repeated personal name with the evidence of a written instruction. Could either settle the original spacing of the pictures?</p>`},
 jewels:{venue:'The Met, New York · online object table',title:'How small is a court?',time:25,week:9,body:()=>`
 <p>Before opening the images, draw three ovals on paper. Give them heights of 27, 40 and 47 millimetres and widths of 22, 33 and 39. Leave a thumb’s breadth between them. The measurements refer to the paintings. Keep the sheet on the table throughout the visit.</p>
 <h2>Seven minutes to set the scale</h2>
 <p>Match ${link('151_1','a woman with a pendant')}, ${link('151_2','a woman in a jewelled surround')} and ${link('151_3','a young man in black')} to the ovals using their object records. Mark the height of the eyes and the lowest visible point of the chin on each. Which sitter has effectively bought the most room for a face?</p>
 <h2>Ten minutes to change the light</h2>
 <p>Set ${link('compare/151_1/151_2','the women together')}. Is the brightest point on each head inside the painted oval? Find one shadow cast on the photographic background and one you think the painter supplied. Give a reason for your distinction. Use ${link('a151','Hilliard’s training')} to suggest a third possibility for a highlight.</p>
 <h2>Eight minutes for an ambassador</h2>
 <p>Read the episode involving Henry Unton in ${link('t58','The Northern Renaissance')}. With the paper in your palm, rehearse showing a portrait without relinquishing it. Write a two-sentence instruction for an envoy about the distance and angle of display. Finish with one difficulty that could only be resolved by handling the case.</p>`},
 patternroom:{venue:'Yale Center for British Art and National Portrait Gallery · online comparison',title:'An afternoon left to finish Essex',time:30,week:13,body:()=>`
 <p>Give yourself five minutes alone with ${link('152_1','the Yale Essex')}. On tracing paper or a blank sheet copy just the outline of the collar and the lowest ten hairs you can distinguish. Mark the point at which you have begun to guess. Save your first impression of why work stopped.</p>
 <h2>Ten minutes in London</h2>
 <p>Follow Catherine MacLeod’s article from the study to figures 4 and 5. The first gives the National Portrait Gallery version and the next brings the eyes close. Make two lists. What can you match point for point? Where does the range of colours differ? Rank the evidence of a curl, a catchlight and a collar for deciding whether these are independent sittings.</p>
 <h2>Ten minutes with another customer</h2>
 <p>Scroll to figure 6. Draw three boxes headed hair, dress and ground. Put a tick wherever the sequence you proposed for Essex would also work for the queen. Explain why preparing an image for an engraver might affect your judgement of the ground. Check your reasoning against ${link('a152','Oliver’s portrait practice')}.</p>
 <h2>Five minutes for the outgoing loan label</h2>
 <p>Choose between “unfinished miniature” and “possible studio pattern”. Make the strongest case you can for the discarded wording before writing a forty-word label. Include a detail visible without magnification.</p>`},
 bathhouse:{venue:'National Gallery of Art, Washington · online close study',title:'A household in five verbs',time:20,week:14,body:()=>`
 <p>Start with ${link('154_2','A Lady in Her Bath')}. Give each of the five people a separate verb. Try to find one that describes the woman in front without simply registering her position. Keep the list. It will become the key to a plan of the room.</p>
 <h2>Eight minutes on the floor</h2>
 <p>Draw a rectangle for the tub and an arc for the reach of the child’s arm. Put in the fireplace. Mark the shortest possible route for the woman carrying the vessel. Where have you silently supplied floorboards, a gap between bodies or a piece of furniture? Hatch the parts the painter never shows.</p>
 <h2>Eight minutes at the table</h2>
 <p>Choose a fruit and read the discussion of it in the French Paintings catalogue linked with the study. Write one interpretation that depends on the kind of fruit and another that would survive the substitution of a pear. In ${link('compare/154_2/154_1','the second signed painting')} try the same exchange with a page in the book.</p>
 <p>Spend the last four minutes adding a sixth verb for the viewer. Explain which of your two interpretations gives that viewer the more interesting job.</p>`},
 janet:{venue:'The Louvre and The Met · online portrait cabinet',title:'Can a book identify its owner?',time:25,week:18,body:()=>`
 <p>Open ${link('compare/153_2/154_1','the librarian and the apothecary')} and hide the captions. Spend five minutes writing a description for someone who has to match the two paintings to an inventory. You may use objects and measurements. Leave personal names out.</p>
 <h2>Read in two languages</h2>
 <p>Follow the Met link on ${link('153_2','the smaller panel')} to the translation of the Greek sentence. At the Louvre, open the inscriptions for ${link('154_1','the larger one')}. Set aside ten minutes to underline the parts of either text that would still be true of a second sitter. Can you recover an age, a job or a personal relationship without consulting a modern title?</p>
 <h2>Exchange the labels</h2>
 <p>Give the two inventories to an imaginary cataloguer who knows only that a painter called Janet worked for the king. Use ${link('a153','the father’s drawings')} and ${link('a154','the son’s career')} to write a correction in the margin. Spend the remaining ten minutes identifying the single strongest reason for assigning each painting to its present author. Record one new piece of evidence that would make you change your mind.</p>`},
 velvet:{venue:'Paris, Berlin and Antwerp · online reconstruction',title:'Where would you put the painter?',time:30,week:24,body:()=>`
 <p>Use ${link('155_2','the enamel self-portrait')} to begin a reconstruction of a missing frame. At one tenth scale, draw two panels side by side, each roughly 85 millimetres wide and 94 high. Cut out a paper circle a little over seven millimetres across. This miniature of a miniature represents the copper alone.</p>
 <h2>Ten minutes on the border</h2>
 <p>From ${link('a155','Fouquet’s chapter')} open the Berlin photographs of the two panels. Mark the level of Chevalier’s eyes and the direction of the saint’s arm. Add the border described in the Louvre entry. Give it a provisional width in pencil. Try the disc above the interval between the panels, then beside the donor. What changes about the company the painter keeps?</p>
 <h2>Ten minutes at the back of the church</h2>
 <p>Prop the paper up at arm’s length. Decide how much of a Latin name a visitor could plausibly read. Compare ${link('155_1','the lettering round Charles VII')}. List the circumstances in which you could recognise the subject yet have no chance of recognising the maker.</p>
 <h2>Ten minutes to dismantle the model</h2>
 <p>Remove the disc. Write a catalogue entry for it as an independent portrait, then rewrite the first sentence for an exhibition of church furnishings. Identify one claim you would have to retract if a description of the exact position of the enamel came to light.</p>`},
 openings:{venue:'British Library, London · online reconstruction',title:'What could the reader see at once?',time:25,week:3,body:()=>`
 <p>Cut or fold two rectangles thirteen centimetres tall and nine and a half wide. Stand them together like the pages of a book. These are approximately the dimensions given for the Sforza Hours. The library catalogue supplies a sequence even where its digitised images are unavailable.</p>
 <h2>Five minutes to get the sides right</h2>
 <p>Label the left page 12v and the right 13r. Mark a rectangle sixty-five millimetres high and fifty wide on each to suggest the ordinary writing area. Open ${link('147_2','the last side of the Gospel extracts')}. On the left page sketch the curve under the boys’ feet. How much room have they left for the text?</p>
 <h2>Ten minutes to make a transition</h2>
 <p>On the right write a heading for the Hours of the Cross. Leave the rest blank. Read from the top of the left page to the heading on the right. Now try starting at the red figure pulling on the rope. Which route puts the greatest distance between two consecutive pieces of writing?</p>
 <h2>Ten minutes to audit the model</h2>
 <p>Check the first volume in the catalogue linked under the painting. Mark in pencil everything the record fixes. Ring the places where you invented a layout. Take one ring back to ${link('a147','the account of the missing leaves')} and explain what a new photograph could settle.</p>`},
 sureties:{venue:'Ghent and Bruges · online study room',title:'Whose credit is good in Ghent?',time:20,week:13,body:()=>`
 <p>Begin with ${link('a20','Hugo van der Goes')} and the section on standing surety. Allow five minutes to make two lists of people willing to take a financial or professional risk for a painter. Keep the dates beside the names.</p>
 <h2>Ten minutes with a difficult comparison</h2>
 <p>Set ${link('compare/20_4/146_2','the Portinari Altarpiece next to the Resurrection')}. Try to locate three people in each who have further to walk. Copy the spaces between them as short horizontal strokes. Measure the distance between your marks. Is the sense of a group stronger when the gaps are equal or when one member seems to be getting ahead?</p>
 <h2>Five minutes for the counterargument</h2>
 <p>Open ${link('a146','the life of Simon Bening')}. Give the strongest reason a model might have reached him from Hugo’s circle. Now delete the names. Does anything in your drawings require that particular route of transmission? Record a second way to arrive at the same solution.</p>`},
 glasscase:{venue:'The Met, New York and Fitzwilliam Museum, Cambridge · online',title:'Give the viewer a lens',time:25,week:15,body:()=>`
 <p>Begin with ${link('146_1','Simon Bening’s self-portrait')}. On a piece of paper draw the outer dimensions from the record. Mark the two circles of the spectacles inside it before attempting the face. Give yourself five minutes. Note which rim was easier to place.</p>
 <h2>Ten minutes in Cambridge</h2>
 <p>Follow the Fitzwilliam link in ${link('a146','Four leaves and two')}. The Annunciation has a pond in its border. Find an area of grass with no apparent change of colour. Then look at the museum’s magnified view of the grass. Record a colour you had missed and estimate how far it would be visible at the scale of your drawing.</p>
 <h2>Ten minutes in New York</h2>
 <p>Find the distant door in ${link('49_2','the Virgin and Child')}. Choose one detail beside it that you would like to see under the same magnification. Write a request for a photograph precise enough for a conservator to know where to point the camera. Explain why the result might still leave the landscape painter anonymous.</p>`},
 layers:{venue:'Yale Center for British Art, New Haven · technical images online',title:'Three views, one young woman',time:30,week:22,body:()=>`
 <p>Set aside ten minutes for each view. Use only the images for the first pass. In the field notes give three separate answers to the question “Where does the face end?”</p>
 <h2>Start behind the picture</h2>
 <p>Open ${link('149_2','the reverse')}. Keep the room light steady. Find the shadow of the sitter and draw an arrow indicating the direction she faces. Put a mark at the darkest part of the outer edge. Before turning over, predict which side of the picture will have suffered most.</p>
 <h2>Turn to the colour photograph</h2>
 <p>Look at ${link('149_1','the blue beside the hood')}. Write down the direction of your new arrow. Decide where a patch of brown is most likely to be a loss. Give one reason to hesitate before describing a feature of the portrait as a mistake in painting.</p>
 <h2>Take the light away</h2>
 <p>Use ${link('compare/149_3/149_1','the infrared comparison')}. Follow the lower lip down to the necklace. Which contour can you see independently? Read Saltmarsh’s account and put her finding on a new line. End with one change you would make to the display label and one name you would keep off it.</p>`},
 ivorybox:{venue:'Royal Collection · online inventory exercise',title:'The wrong picture in the right box',time:25,week:24,body:()=>`
 <p>Imagine that a collection has been moved and the labels on two cases have come loose. Your task is to identify the pictures. It would be helpful to know who painted them. It should also be possible to finish the job without that information.</p>
 <h2>Ten minutes to describe</h2>
 <p>Compare ${link('compare/150_1/150_2','the two Elizabeths')}. Allow exactly twelve words per picture. Exclude colours until you have named one feature of the dress that would work in a monochrome reproduction. Cover one portrait and try to recognise the other from the wrong description.</p>
 <h2>Ten minutes with an earlier inventory</h2>
 <p>Open ${link('150_2','the record of the folded hands')}. Follow the museum link to the account of the ivory box. Which detail of your description would have been most useful to Charles I’s surveyor? Which detail in his record has been lost to a viewer of a cropped photograph?</p>
 <h2>Five minutes to return a name</h2>
 <p>Read ${link('a150','Levina Teerlinc’s gift history')}. Add one sentence about a picture of Elizabeth known through a written record. Explain why you have resisted pasting the label for it onto either case.</p>`},
 pennant:{venue:'STAM, Ghent · two collection photographs',title:'Which side of the street?',time:25,week:9,body:()=>`
 <p>Take a piece of paper you can see through against a window. Fold it lengthwise, draw a tapering outline and give the broad end a pole. You are going to try out two jobs a city painter might have been given.</p>
 <h2>A signal from a distance · ten minutes</h2>
 <p>Look at ${link('145_1','the first face of the standard')} for five seconds. Close it. Give yourself just six pencil strokes to get the figure and the animal onto the paper. Pinch the pole between finger and thumb and carry your drawing past a light. Which of your six strokes disappears first when the paper turns?</p>
 <h2>A message at close quarters · ten minutes</h2>
 <p>Now add the city’s initial. Move to the opposite pavement by turning your sheet over. Copy the corresponding detail from ${link('145_2','the other photograph')} onto this side. Hold the paper up again. Find a place where following the marks already on the cloth would make the painter’s second job harder.</p>
 <h2>At the museum desk · five minutes</h2>
 <p>Ask for the object by subject. Then write a second request using ${link('a145','the proposed painter’s name')}. Give a reason why the first request could still work if the second failed. Leave a note explaining what the transmitted light in your model cannot establish about the original textile.</p>`},
 shutters:{venue:'Berlin and Madrid · online',title:'An exhibition for a closed day',time:30,week:13,body:()=>`
 <p>Set out two postcard-sized rectangles of paper. These stand for the two pictures you have managed to borrow for a display on Jacques Daret. Leave space for two you could not borrow. No photograph of the original ensemble is available.</p>
 <h2>Ten minutes with each loan</h2>
 <p>On one card draw the slope of the ground under the feet of ${link('144_1','Mary and Elizabeth')}. Mark the abbot’s position with a cross. On the other trace the lowest edge of the shelter in ${link('144_2','the Nativity')} and put a cross where you think a visitor might stand without obstructing a midwife. Include a scale in centimetres from the object files.</p>
 <h2>Five minutes for the installer</h2>
 <p>Set the two cards one above the other. Then set them side by side. In which arrangement is it easier to make a continuous walk from one scene to the next? Put a small pencil dot where the two drawings fail to join. Save both arrangements.</p>
 <h2>Five minutes for the label</h2>
 <p>Read ${link('a144','the account of the commission')}. Give the visitor one reason for showing these works together that would hold even if your preferred arrangement were proved wrong. Finish by explaining why an exhibition about a working day in the chapel might have to turn every card face down.</p>`},
 measurechild:{venue:'The Met, New York · collection online',title:'Two paintings at the same scale',time:20,week:14,body:()=>`
 <p>Find a ruler and two scraps of paper. Make a mark ten centimetres from the edge of the first piece and another twenty centimetres along the second. The ratio between these distances is close to the ratio between the widths of the painted images at the museum.</p>
 <h2>Before looking up the measurements</h2>
 <p>Open ${link('49_2','the small Virgin and Child')}. Adjust the image to the shorter measure if your device allows. Otherwise use a strip as wide as the picture and fold it into quarters. Record the width of the child’s face as a fraction of the whole. Repeat for ${link('49_1','the Rest on the Flight')} using the longer measure or a fresh strip. Keep the dark margin outside your calculation.</p>
 <h2>A disagreement worth keeping</h2>
 <p>Compare your answer with the estimate from the <em>height</em> of the heads in ${link('a49','Gerard David’s chapter')}. If you reach different conclusions, locate one discrepancy that might result from the angle of the head. What would be the best two points to measure between if you could examine both pictures at the same table?</p>`},
 treesofkin:{venue:'Städel Museum, Frankfurt · online',title:'Who gets a place on the tree?',time:30,week:23,body:()=>`
 <p>This visit considers an antisemitic caricature. Begin with the organisation that ordered the paintings. You can complete the exercise using the exterior alone.</p>
 <h2>Read from the bottom · fifteen minutes</h2>
 <p>Set ${link('140_2','the two painted trees')} side by side on screen. Start with one seated man on each. Pick out a gesture and a piece of furniture. Now work up through the branches, stopping as soon as you meet a figure whose position you can explain from his dress alone. Give one other reason he might have been placed here. Record how much of the lettering you could actually read.</p>
 <h2>Change the speaker · fifteen minutes</h2>
 <p>Write a welcome for a novice who is to join the community, using the ancestry claimed on the shutters. Then write the first question a Frankfurt neighbour might ask about that ancestry. Test both against the history of the city in ${link('a140','Holbein’s chapter')}.</p>
 <p>If studying the interior, open ${link('140_4','the Resurrection')} and use the museum commentary to identify an addition to the biblical narrative. In your label make the painter or the commissioners the subject of the verb describing the exclusion. Cite a detail. State where you lack the evidence to decide which party chose it.</p>`},
 vapour:{venue:'The Met, New York · online print room',title:'A change of weather in the print room',time:25,week:24,body:()=>`
 <p>Imagine that the lender has room for only one impression in a case devoted to the history of light. You may ask for a second if you can demonstrate something that vanishes from the exhibition when the first is shown alone.</p>
 <h2>Prepare the case · ten minutes</h2>
 <p>Start with ${link('136_4','the earlier Witches')}. Choose one of the small shapes just above the pot. Enlarge it until you can describe how the boundary is made. Write instructions for finding it from the nearest hand. Try your directions on ${link('136_1','the grey impression')}. A difference in the margins of the two sheets may throw you off if you begin from a corner.</p>
 <h2>Prepare the loan request · ten minutes</h2>
 <p>In ${link('compare/136_4/136_1','parallel view')} locate an area apparently untouched by either ink. Use its neighbours to explain why the same paper can look almost dull on one side and brilliantly illuminated on the other. Check whether you have assumed the photographs were taken under identical conditions.</p>
 <h2>The curator objects · five minutes</h2>
 <p>The case could hold two different designs. What would ${link('136_2','Saint Sebastian')} add? Decide which two sheets to request. Record the third accession number and the single most serious loss involved in leaving it out.</p>`},
 letters:{venue:'Santa Maria in Trastevere, Rome · in church or online',title:'Read the middle line first',time:25,week:5,body:()=>`
 <p>Use the two photographs if the church is in use, access is limited or the lower band of the apse is hard to see. Find the lower row of stories before you try to identify a figure. The best starting point is a line of red.</p>
 <h2>Five minutes to separate the bands</h2>
 <p>Choose one section of the frame. Draw the relative sizes of a square, an oval and the small discs between. Follow that series towards the floor. Where it changes direction, identify the first piece of this pattern that you can pick out again. Record which side of the turn was easier to follow.</p>
 <h2>Ten minutes with the writing</h2>
 <p>Open ${link('81_1','the birth of Mary')}. On a strip of paper make three bands for the verses. Use just two pencils or two pressures of the same pencil to show the change in contrast. Reduce the photograph until one band begins to merge with its background. Which lasts longest, the division between words, the outline of an individual letter or the impression of a continuous line?</p>
 <h2>Ten minutes with another reader</h2>
 <p>Repeat this on ${link('81_2','the Presentation')}. Mark where the camera loses the ends of the lines. Read ${link('a81','the story of the manuscript in Avignon')}. Give two reasons why the reader with a book might be at an advantage over a person standing here and identify one word for which the Roman had an advantage. Say which claims depend on eyesight and which on local knowledge.</p>`},
 elbow:{venue:'Bargello, Florence · two collection photographs',title:'Leave a gap for an elbow',time:20,week:12,body:()=>`
 <p>Set ${link('compare/9_1/9_8','the two Davids')} side by side. Work from the photographs even if you have visited Florence. You are going to test what the photographer can change. Start by fitting both full figures into view.</p>
 <h2>Five minutes in the dark</h2>
 <p>Make a small drawing of just the piece of background trapped between the bent arm and the hip in each view. Include any light that comes through. Do the same for the opening between the legs. Label each shape with the part of the body responsible for its narrowest point.</p>
 <h2>Ten minutes with a new background</h2>
 <p>Give the outline of the marble the arch that you see in the room behind the bronze. Move its vertical edge slowly across the gap at the elbow. Find a position that makes two edges appear to join. Which sentence in your account of the pose would now need revising? Decide whether a step sideways in the gallery would settle the question.</p>
 <h2>Five minutes for a commission</h2>
 <p>Write the instructions you would send a photographer to obtain a fairer comparison. Specify one constant, such as the height of the camera above the figure’s feet, and one deliberate variation. Read ${link('a9','the evidence from the square at Prato')} and name a question that even excellent new photographs of a museum installation could never answer.</p>`},
 model:{venue:'The Met and the Vatican Museums · online',title:'A sheet with two fronts',time:30,week:20,body:()=>`
 <p>In ${outside('https://www.metmuseum.org/art/collection/search/337497','the Met record for 24.197.2')} find the red drawing and the dark one on the other side of the paper. Keep the catalogue essay closed for the first part of the visit. If the viewer fails, open the Met’s photographs of the ${outside('https://images.metmuseum.org/CRDImages/dp/original/DP826907.jpg','recto in red chalk')} and the ${outside('https://images.metmuseum.org/CRDImages/dp/original/DP807402.jpg','verso in black chalk')}. Check the edges before matching the scale. One photograph includes a wider margin.</p>
 <h2>Ten minutes for the other side</h2>
 <p>Draw two rectangles of the same size. Locate the largest head on each side and mark the point furthest from it that you can still connect with the same body. Do you have to turn one drawing to make the comparison? Mark the edge of the paper you used as a baseline.</p>
 <h2>Ten minutes to move the weight</h2>
 <p>Open ${link('27_7','the red chalk study')}. Make two tiny diagrams of the main figure. Put a low stool under one and a much higher seat under the other. Work out how much of the missing leg you would need to supply to make each convincing. Then open ${outside('https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta/sibille-e-profeti/sibilla-libica.html','the Vatican view')}. Mark the new information in a second colour.</p>
 <h2>Ten minutes on the scaffold</h2>
 <p>Imagine that you are to carry just one of these diagrams up to someone working on ${link('27_3','the vault')}. Add the one measurement you would most want to be sure of. Now read the Met’s argument about the order in which the two sides were used. Would a different order have changed your choice? If you have only the photographs, try each sequence in turn. Leave the museum’s own conclusion open.</p>`},
 cutedge:{venue:'Berlin and Florence · online',title:'An exhibition with a removable top',time:25,week:16,body:()=>`
 <p>Begin with ${link('20_1','the surviving Berlin panel')}. Cover the label. Copy the horizontal line where the picture stops at the top. Hang a short vertical stroke from it wherever a figure seems to be cut off or a line of masonry comes to an abrupt end.</p>
 <h2>Ten minutes to place an addition</h2>
 <p>Give yourself an extra piece of paper. Extend the architecture by continuing only lines already visible on your drawing. Mark the first decision for which you have no instruction from the painting. Read the first page of ${outside('https://www.smb.museum/fileadmin/website/Presse/Pressematerial/2023/03/02_GG_230330_HugovanderGoes_ExhibtionTexts_en.pdf#page=1','Berlin’s 2023 exhibition texts')}. Replace one guess with a measurement and leave an explanation of what the number refers to.</p>
 <h2>Ten minutes with a different commission</h2>
 <p>Look at the junctions between the shutters and the centre in ${link('20_4','the Portinari triptych')}. Identify a line in the landscape that encourages you to ignore a join. Find a change in scale that makes that same join significant. Which of these strategies would make an addition to Berlin more persuasive than the evidence warranted?</p>
 <h2>Five minutes for the label</h2>
 <p>Give a visitor a way of detecting the intervention without having to read a long account of the project. Draft a label of forty words. Specify which part could be taken away at the end of the exhibition. Do not assume the temporary display is still in place.</p>`},
 proof:{venue:'The Metropolitan Museum of Art, New York · online print room',title:'What did the cutter leave behind?',time:30,week:24,body:()=>`
 <p>You need four sheets of scrap paper and a pencil. The works are small. Use the collection images online so that you can put impressions normally kept apart beside one another.</p>
 <h2>Ten minutes for a control</h2>
 <p>Begin with ${link('compare/143_3/137_1','the two impressions of the lovers')}. Choose an area of masonry that contains no figures. On separate scraps copy five adjoining joints or mouldings from each print. Lay the drawings over one another against a light. How much variation has your own copying introduced into something that looked identical?</p>
 <h2>Ten minutes to change the subject</h2>
 <p>Move to ${link('compare/143_1/143_2','the two trios of heroes and heroines')}. Choose the smallest patch in which you can identify a repeated shape. A feather, the edge of a veil or a row of studs will do. Make two more drawings. Compare the range of differences you see now with the range you produced by accident in the first experiment.</p>
 <h2>Ten minutes for the catalogue</h2>
 <p>Cover the printed initials. Would you put all four prints under one name on this evidence? Uncover them and consult ${link('a143','the cutter’s biography')} and ${link('a137','the designer’s biography')}. Prepare a catalogue card with separate lines for who devised the image, who cut it and who printed this particular impression. Identify the source of each name. Keep a blank line wherever one of those activities has left no reliable record.</p>`},
 beans:{venue:'Florence · cathedral square or online',title:'Three salaries and a hole in the sky',time:25,week:10,body:()=>`
 <p>Choose a public position from which the lantern is visible, or use ${link('7_1','the distant view of the cathedral')}. No climb is required. Keep a space at the bottom of your page for three names.</p>
 <h2>Five minutes on the ground</h2>
 <p>Draw the line where a red slope gives way to the white structure above it. Make two drawings of a possible opening seen from above, one twice as wide as the other. Can you eliminate either from here? Which measurement would you ask a mason to bring down?</p>
 <h2>Ten minutes at the guild</h2>
 <p>Look at the three names set apart in the ${outside('https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S011/C064/T001/TBLOCK00.HTM','resolution of April 1420')}. Copy the names, then consult ${link('a7','Brunelleschi’s chapter')} for the terms. Draw a line across the page for the day the new payments begin. Put Battista’s old and new payments on the appropriate sides of it. Keep daily wages separate from monthly allowances.</p>
 <h2>Ten minutes with a model</h2>
 <p>Visit the ${outside('https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C316/T007/TBLOCK00.HTM','record of the lantern opening in 1432')}. Find the same names in the sentence containing <i>modellum</i>. Write a decision the three could now communicate to a mason. Compare the result with your original two drawings. In a last sentence explain why sharing a decision in August does not settle who had to supply another model in October.</p>`},
 leaves:{venue:'V&A South Kensington, London',title:'The tree in the Weston Cast Court',time:30,week:11,body:()=>`
 <p>Start with the ${outside('https://www.vam.ac.uk/collections/cast-collection','V&A Cast Courts')}. Look for the Gates of Paradise in the Weston Cast Court, Room 46b. Confirm access before travel. Remotely use ${outside('https://archive.artic.edu/ghiberti/selected_02.html','the full view of the Florence doors')} for the position of the panel and mark your notes as a photograph study. If the Chicago links fail, open ${outside('https://commons.wikimedia.org/wiki/File%3ALorenzo_ghiberti%2C_porta_del_paradiso%2C_1425-52%2C_00.JPG','the museum doors in Florence on Wikimedia Commons')}. Use the whole photograph for the first exercise. Then enlarge the upper left panel for the tree. Which comparisons still need a view from the side?</p>
 <h2>Ten minutes to find the scale</h2>
 <p>Locate Adam and Eve at the top left. Without zooming or moving closer, make a list of the living things you can distinguish. Draw a line at the point where recognition becomes guesswork. Repeat for one of the lowest panels. If you are using a screen, try holding it higher than your eyes and tilting it back. Note which difference between your two experiments a photograph cannot reproduce.</p>
 <h2>Ten minutes for the leaves</h2>
 <p>Open the ${outside('https://archive.artic.edu/ghiberti/selected_00.html','photograph of the museum original')} and ${link('8_4','the photograph of the Florence replacement')}. Find the same fork in a tree in both. Describe a difference that might be caused by lighting. At the V&A move sideways to see if a comparable change occurs in the London metal.</p>
 <h2>Ten minutes to correct a label</h2>
 <p>Start with the deliberately inadequate label “Lorenzo Ghiberti, 1452, bronze”. Rewrite it for the London object after consulting the ${outside('https://pssauk.org/public-sculpture-of-britain/biography/franchi-g-son/','record of Franchi’s firm')} and ${link('t12','the comparison of the three surfaces')}. Include the name of a maker, a dated event and the means by which the design travelled. Underline the word you would have to change first if the label went back to Florence.</p>`},
 rosebud:{venue:'National Gallery, London',title:'How far away is the other hand?',time:30,week:14,body:()=>`
 <p>Check ${outside('https://www.nationalgallery.org.uk/paintings/quinten-massys-an-old-woman-the-ugly-duchess','NG5769, Quinten Massys, An Old Woman')} before setting out. Room 54 was listed at the time of checking. You will also need ${outside('https://www.nationalgallery.org.uk/paintings/catalogues/national-gallery-2024/an-old-woman-the-ugly-duchess','figures 1 and 2 of Emma Capron’s catalogue entry')}. The man was a visitor to London for two exhibitions. Work from the photographs if either panel is away.</p>
 <h2>Eight minutes without a name</h2>
 <p>Take a position from which you can see both corners of the ledge. Let the wall on either side of the frame stand for a missing picture. Where would you put a listener? Mark three heights on a strip of paper for the eyes, the flower and the highest knuckle of the hand on the ledge. At home keep the whole of the London picture in view.</p>
 <h2>Twelve minutes to hang a pair</h2>
 <p>Open figure 1. Match the heights of the two painted panels on screen. Transfer your three marks, then add the tip of the man’s raised hand. Draw an imaginary frame around each picture the width of two fingers. Does the distance you have added make an offer of the flower more or less plausible? Record one feature of his gesture which your proposed conversation fails to explain.</p>
 <h2>Ten minutes in the workshop</h2>
 <p>Exchange the man on oak for the man on paper in figure 2. Try to recover the scale of the head from the measurements in the catalogue. What did you gain by losing the hands? Read ${link('a50','the evidence of the two oak joins')} and draft a label in which the first sentence explains why these two panels belong together and the second explains what we cannot recover about the frames.</p>`},
 procession:{venue:'Cleveland and Dijon · online',title:'A procession in two museums',time:25,week:9,body:()=>`
 <p>Use the ${outside('https://musees.dijon.fr/artworks/tombeau-de-philippe-le-hardi/','Dijon tomb photograph')} and the three Cleveland sculptures in ${link('a142','Claus de Werve’s chapter')}. Keep the image of the tomb open in another tab. This exercise needs two collections and an ordinary ruler.</p>
 <h2>Five minutes at a distance</h2>
 <p>Find a run of three arches. Count how many vertical lines you can follow from the base up to the slab. Separate architectural supports from the folds of gowns. Where does the eye hesitate? Mark this stretch of the arcade on a rough plan.</p>
 <h2>Ten minutes to set a pace</h2>
 <p>Draw three rectangles, in millimetres, 13 by 41, 18 by 41 and 17 by 42. These approximate the figures at one tenth of their size. Put a dot in each for the place where the hands meet or disappear. Use the ${link('compare/142_2/142_3','man looking sideways and the man counting beads')} to check the heights. Slide the rectangles past the supports. Which gesture can you conceal most completely?</p>
 <h2>Ten minutes to return a cast</h2>
 <p>The ${outside('https://www.clevelandart.org/art/1958.66','record for the bearded mourner')} mentions his double in Dijon. Compare this with ${link('t8','the exchange of mourners')} in the history of International Gothic. Give a curator one reason to show a plaster copy in the arcade and one reason to show a carved replacement separately. State which of your observations requires the actual alabaster.</p>`},
 board:{venue:'National Gallery, London',title:'A picture with a downstairs',time:25,week:6,body:()=>`
 <p>Find ${outside('https://www.nationalgallery.org.uk/paintings/cimabue-the-virgin-and-child-with-two-angels','Cimabue, The Virgin and Child with Two Angels, NG6583')}. The Gallery listed Room 65 when checked. Confirm before travel. At home use its photograph and mark out 25.6 × 20.8 cm on paper. Keep the proportions of the original if the screen is too small.</p>
 <h2>Five minutes to set a distance</h2>
 <p>Start far enough away to take in the adjacent pictures too. Choose the first thing in this one which you can describe as an action. Move forward until you can say what the child is doing with his hands. Record the change in paces. A zoom slider will do at home. Which comes first into focus, the attention of the angels or the contact between two hands?</p>
 <h2>Ten minutes on the bottom step</h2>
 <p>Copy the steps below the throne, using your pencil to follow the short returns at the ends of the treads. Add a line for the ground under each angel. If you kept only those lines, could a friend tell which person sat highest? Now carry the sides of the picture down another handspan on your page. Decide whether the steps lead you out of the picture or stop you at its edge.</p>
 <h2>Ten minutes for the join</h2>
 <p>Open the ${outside('https://c2rmf.fr/actualite/la-derision-du-christ-de-cimabue-etude-de-loeuvre','French laboratory’s illustrations of the Mocking of Christ')}. Find the radiographs before reading ${link('a0','the account of the investigation')}. Mark a continuous feature of the wood across the two photographs. On the same drawing put a dotted line where the investigators suggest another scene could go. Write a key that would tell a visitor why the two lines deserve different degrees of confidence.</p>`},
 mitres:{venue:'The Met Cloisters, New York',title:'An order for two cases',time:30,week:4,body:()=>`
 <p>This is a study of German limewood sculpture. Both the ${outside('https://www.metmuseum.org/art/collection/search/470315','Seated Bishop')} and ${outside('https://www.metmuseum.org/art/collection/search/471993','Standing Bishop')} were listed in Gallery 20 when checked. Confirm the display or work remotely with the museum views and ${link('compare/139_1/139_2','the paired photographs')}. Bring a pencil and a sheet of squared paper.</p>
 <h2>Ten minutes for the carpenter</h2>
 <p>Sketch a plan of each base from a position slightly to one side, where the display permits. At home draw the smallest rectangle you think each figure could stand in. Put a cross at the point which decided your estimate of the depth. Commit to an order, shallower one first, then consult the dimensions and draw both rectangles again at one tenth of full size.</p>
 <h2>Ten minutes for the person who lights the case</h2>
 <p>Follow the bright edge of a fold down from the standing bishop’s elbow. Shift sideways and find where the brightness has gone. Compare a dark mark close to the seated figure’s eye. Which mark would you expect to travel if the light moved? On screen, open the Met’s ${outside('https://images.metmuseum.org/CRDImages/cl/original/DP366900.jpg','Seated Bishop')} and ${outside('https://images.metmuseum.org/CRDImages/cl/original/CT_40301.jpg','Standing Bishop')} in separate tabs. Try the ${outside('https://images.metmuseum.org/CRDImages/cl/original/DP366902.jpg','close view of the seated bishop’s face')}. The change in scale makes the eye easier to inspect. What could a second angle tell you that enlargement alone cannot? Record where the single view of the other bishop leaves you guessing.</p>
 <h2>Ten minutes for the label writer</h2>
 <p>Read the two catalogue attributions aloud, including the words before the artist’s name. Now read the account of the surface of ${link('139_2','the standing figure')}. Write a label of forty words for somebody convinced that the more expensive-looking figure must have been carved by the master. Identify the evidence for an alteration and one question about workshop practice it cannot settle. Compare your label with ${link('a139','the workshop history')}.</p>`},
 perugia:{venue:'National Gallery, London',title:'A lower shelf for a sermon',time:30,week:20,body:()=>`
 <p>Start with the Gallery’s records for ${outside(ng+'paintings/raphael-the-ansidei-madonna','The Ansidei Madonna, NG1171')}, ${outside(ng+'paintings/raphael-saint-john-the-baptist-preaching','Saint John the Baptist Preaching, NG6480')} and ${outside(ng+'paintings/raphael-the-procession-to-calvary','The Procession to Calvary, NG2919')}. All three were listed in Room 61 when checked. Confirm the display before travelling. If one has moved, keep it at its catalogue proportions on screen and record the change of scale.</p>
 <h2>Ten minutes in the wrong place</h2>
 <p>Stand where you can see the whole throne. Give the person nearest its left arm a name. Now sit down if there is a free seat and write the same instruction as though you occupied the throne. Test both sets of directions by asking someone to locate Saint John. Which would a clerk describing an altar be more likely to use?</p>
 <h2>Ten minutes with the listeners</h2>
 <p>Find the little preaching scene. Look for the figure in red stockings who stands with his back towards you. Match the height of his shoulders against somebody seated closer to the preacher. Where would the bank have to flatten out to allow all those people to stand? Draw a rectangle for the missing story beneath Saint Nicholas. Give it a subject only after reading the evidence in ${link('a28','Raphael’s chapter')}.</p>
 <h2>Ten minutes to disprove a match</h2>
 <p>Look for another long panel by Raphael with a crowd on foot. Before checking the label, write down one reason for making it the missing companion and two reasons for refusing it. Test your answer against the ${outside('https://www.metmuseum.org/art/collection/search/437372','Met reconstruction of the Colonna Altarpiece')}. The ${outside('https://www.nationalgallery.org.uk/research/publications/studying-raphael/studying-raphael-division-of-altarpieces','National Gallery’s study of divided altarpieces')} also shows how the lower scenes fit together. Find the description of a single plank. What difference does that make to your proposed neighbour? Stop with a two-line label explaining why two neighbouring objects in a gallery might be poor neighbours in a chapel.</p>`},
 redeemer:{venue:'National Gallery, London',title:'A missing cloud in Venice',time:25,week:22,body:()=>`
 <p>Find ${outside(ng+'paintings/giovanni-bellini-the-blood-of-the-redeemer','Giovanni Bellini, The Blood of the Redeemer, NG1233')}. The Gallery listed Room 63 at the time of checking. If the display has changed, use the collection image and the photographs in the conservation report. Work with the whole picture in view before enlarging anything.</p>
 <h2>Five minutes at arm’s length</h2>
 <p>Hold a finger above your notebook and point in the direction of the falling blood. Now draw that direction without looking down at the paper. How far would the angel have to move the chalice for the action to fail? If the fine line disappears at your viewing distance, which two shapes still tell you where it must go?</p>
 <h2>Ten minutes with a missing floor</h2>
 <p>Choose two dark paving stones separated by a light one. Continue their edges across the patch behind Christ’s legs in a sketch. Mark the first place where you have had to invent an edge. Compare the result with the photographs in ${outside(ng+'media/15877/braham_wyld_plesters1978.pdf#page=9','Technical Bulletin 2, pp. 19–22')}. Find a restorer who faced a version of your problem. Did you agree?</p>
 <h2>Ten minutes for a correction</h2>
 <p>Return to the painting. Choose one feature for which looking longer is helpful and one for which it is useless without an earlier photograph. Record what changed your mind. Close with a sentence about the original blue that a visitor could check against the evidence in ${link('a18','Bellini’s chapter')}. Keep your first attempt beside the correction.</p>`},
 tobias:{venue:'National Gallery, London',title:'Two journeys with Tobias',time:30,week:16,body:()=>`
 <p>Find the two paintings by their inventory numbers. The Gallery listed ${outside('https://www.nationalgallery.org.uk/paintings/workshop-of-andrea-del-verrocchio-tobias-and-the-angel','Tobias and the Angel, NG781')} in Room 60 and ${outside('https://www.nationalgallery.org.uk/paintings/pietro-perugino-the-archangel-raphael-with-tobias','Raphael with Tobias, NG288.3')} in Room 61 when checked on 28 December 2026. Confirm both on the day. If one has moved, do its exercise online and mark the change of evidence in your notes.</p>
 <h2>Ten minutes with a walking boy</h2>
 <p>Begin far enough back to see both pairs of feet. Draw a single horizontal line and put four dots on it where the feet would meet the ground. Give a lifted heel a little arrow. Which traveller is setting the pace? Before you move closer, predict which of them is carrying the more valuable thing.</p>
 <p>Move in until the little container and the fish are equally clear. The boy has been sent to recover a debt. His companion has kept parts of the fish for a cure. Name the first detail that would persuade a customer that the painter had actually handled a fish. Now look for the place where grass shows through the dog. Could a late addition also be a carefully observed one?</p>
 <h2>Ten minutes with a boy who has stopped</h2>
 <p>At Perugino’s panel, leave the faces until last. Find a dog using only the lower edge. What would you mistakenly conclude about the artist’s interest in animals if you had no information about the trimming of the panel? Follow the red stockings up to the meeting of two hands and decide whether you would describe this as leading, steadying or presenting.</p>
 <h2>Ten minutes to change your mind</h2>
 <p>Use the companions to Perugino’s panel to reconstruct the direction in which a worshipper’s attention might travel. Try the same operation with the workshop picture. Write one sentence about format that you could have written at the gallery entrance and a second that required the walk between rooms.</p>
 <p>${link('a23','Verrocchio and the repeated hand')} · ${link('a24','Perugino and the Certosa panels')} · ${outside('https://www.nationalgallery.org.uk/technical-bulletin/dunkerton2011','Technical bulletin')}</p>`},
 cartoons:{venue:'V&A South Kensington, London',title:'From paper in London to thread in Rome',time:35,week:20,body:()=>`
 <p>Check the ${outside('https://www.vam.ac.uk/collections/raphael-cartoons','V&A display list')} for the Raphael Court. Look for The Miraculous Draught of Fishes, Royal Loans 2. The painted paper in London and ${link('28_4','the Vatican tapestry')} are separate objects. The ${outside('https://www.vam.ac.uk/articles/explore-the-raphael-cartoons','museum viewer')} also supports a complete remote visit.</p>
 <h2>Eight minutes across the room</h2>
 <p>With the entire cartoon in sight, name the first person you see. Let your eye get as far as the boats before you read the label. Trace an imaginary line from the head of the kneeling man to the nearest pair of working hands. Note where your eye slows down. What can you already tell about the weight of the catch?</p>
 <h2>Twelve minutes along the paper</h2>
 <p>Walk parallel to the surface at a comfortable viewing distance. Look for a line that crosses more than one represented material. A seam can run across water, cloth and a leg without changing direction. If you cannot see one, record the obstruction or the distance. On the museum viewer compare the same patch in colour and in the surface recording. Keep a ridge in the support separate from a dark line in the drawing.</p>
 <h2>Fifteen minutes with the weavers</h2>
 <p>Turn to the woven version. Give directions to a friend looking for Peter, using no words for left or right. Check that your directions work in both images. Now add a fifth instruction which will work only in the Vatican, using the band of figures beneath the water. What has that addition done to the identity of the person honoured by the hanging?</p>
 <p>If the court is closed, use colour, infrared and surface views of one elbow. Which view is least helpful for deciding what the fisherman is doing? ${outside('https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons','How the designs reached Brussels')} · ${link('t23','The High Renaissance')} · ${link('t24','The Sack of Rome')}</p>`}
 }
 function studyLink(id){
  const s=studies[id]
  return '<p>'+link('visits/'+id,s.title)+' · '+s.venue+' · '+s.time+' minutes</p>'
 }
 function studyPage(id){
  const s=studies[id]
  main.innerHTML=`<section class="field"><small>${s.venue} · ${s.time} minutes</small><h1>${s.title}</h1>
  <p>${link('visits','All field guides')} · ${link('course/'+s.week,'Week '+s.week)}</p>
  <article class="visitStop" data-stop="${id}">${s.body()}
  <div class="fieldNotes"><div class="row"><label>Visit date<input type="date" data-field="date"></label><label>Evidence<select data-field="mode"><option value="">Choose a source</option><option>Original</option><option>Reproduction</option><option>Mixed</option><option>Not available</option></select></label></div>
  ${fields(id)}<p class="fieldStatus hint" role="status">Saved in this browser and included in both downloads.</p></div></article>${controls()}</section>`
 }
 function exportNotes(){
  return [...Object.keys(stops),...Object.keys(studies)].filter(id=>notes[id]&&Object.values(notes[id]).some(Boolean)).map(id=>{
   const d=notes[id]
   return [studies[id]?.venue||places[city(id)].name,studies[id]?.title||heading(id),d.date,d.mode,...Object.entries(fieldNames).map(([k,name])=>d[k]?name+'\n'+d[k]:'')].filter(Boolean).join('\n\n')
  }).join('\n\n———\n\n')
 }
 const save=()=>{
  let msg='Saved in this browser · included in Download course notes.'
  try{localStorage.setItem(key,JSON.stringify(notes))}catch{msg='Browser storage unavailable. Download your visit notes before leaving.'}
  main.querySelectorAll('.fieldStatus').forEach(el=>el.textContent=msg)
 }
 function preview(id){
  return `<a class="visitThumb" href="#${routeTo(id)}">${img(id)}<span><small>${places[city(id)].city} · ${room(id)}</small><b>${heading(id)}</b>${stops[id].work} →</span></a>`
 }
 function index(){
  main.innerHTML=`<section class="field"><small>The History of Looking · Field guides</small><h1>Oxford &amp; London</h1>
  <p class="lead">Start with a single painting or follow a route. Bring a pencil and give the first minute to the picture. The label can wait.</p>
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
  <p>For a separate Oxford visit, take the question of light to ${link(routeTo('18_11'),'Jerome’s book at the Ashmolean')}. Save the two observations on their own pages and download them together.</p></div>
  <h2>Two cities, one question</h2><p>How does a straight line direct a chase? Begin at ${link(routeTo('15_7'),'the Hunt in Oxford')}, then meet ${link(routeTo('15_2'),'the dragon in London')}. At home, ${link('compare/15_7/15_2','compare both paintings at once')}. Describe one line that seems to enter the picture and another that appears to lie on its surface.</p>
  <div class="visitList">${Object.keys(stops).map(preview).join('')}</div>
  <div class="courseBox" id="regattaVisit"><h2>Race day on the Grand Canal</h2>
  <p>London · National Gallery · Canaletto, <a href="https://www.nationalgallery.org.uk/paintings/canaletto-venice-a-regatta-on-the-grand-canal" target="_blank" rel="noopener">Venice, A Regatta on the Grand Canal, NG938</a>. Check the current display before travel. Allow fifteen minutes. The online record supports the same exercise.</p>
  <p>Stand back until you can follow the race but cannot pick out individual faces. Trace the route of the boats with your eye. Move closer and locate a spectator waving a white cloth. Which of these directions of attention do the people facing away from us encourage?</p>
  <p>Online, start with the full frame and enlarge the balconies. Count the openings where a hanging textile or a spectator breaks the architectural rhythm. Repeat on one bank of the <a href="#131_1">Rialto view</a>. Give a reason other than the presence of a race for the difference. Record your viewing distance or zoom setting.</p>
  <p><a href="#course/y2w16">Return to Who owns the view?</a></p></div>
  <div class="courseBox" id="leidenVisit"><h2>At the dealer’s distance</h2>
  <p><b>London · National Gallery · 30 minutes</b> · Check display on both collection pages. Use their zoom views if either is unavailable. Leave room for other visitors and respect the barriers.</p>
  <p>With <a href="https://www.nationalgallery.org.uk/paintings/gerrit-dou-a-poulterer-s-shop">Dou’s A Poulterer’s Shop, NG825</a>, start two paces back. Record which of stone, cloth and metal you identify first. Move closer. Trace the edge of the cloth under the pail, then look for the distorted reflection on its curved side. Is the reflection easier to recognise once you know what is nearby?</p>
  <p>At <a href="https://www.nationalgallery.org.uk/paintings/jan-steen-the-effects-of-intemperance">Steen’s The Effects of Intemperance, NG6442</a>, repeat the test. Start with the sleeping adult. Move in until you can tell what the children are giving the animals. Which joke survives best from a distance? Read the Gallery’s explanation only after committing yourself.</p>
  <p>Compare the moment when a material becomes identifiable with the moment when an action becomes blameworthy. For a digital visit record the zoom setting where possible. A screen cannot establish a viewing distance in the gallery. <a href="#course/y2w15">Return to the Leiden tutorial</a>.</p></div>
  <div class="courseBox" id="broomVisit"><h2>Two ways to frame a doorway</h2>
  <p><b>London · National Gallery · 25 minutes</b> · Check the display listing for <a href="https://www.nationalgallery.org.uk/paintings/pieter-de-hooch-the-courtyard-of-a-house-in-delft">NG835</a>. At a distance, draw just the light areas in the passage. Step closer to inspect the join between brick and the inscribed stone. Can you now see the broom without looking down? Record one difference between the route your eyes took in the room and the route on the <a href="#97_1">catalogue image</a>.</p>
  <p><b>Oxford · Bodleian and Radcliffe Square · 20 minutes</b> · The <a href="https://www.bodleian.ox.ac.uk/about/media/talbot-collection">Bodleian account of the Gaisford collection</a> identifies early photographs of the Radcliffe Camera. This is an outdoor exercise. No access to the originals is assumed. From a public position in the square, frame one doorway so that as little of the famous building as possible remains. Sketch the edges. Move until the building becomes identifiable again and note what happened to the shadows. Compare your first sketch with <a href="#116_1">Talbot’s stable door</a>.</p>
  <p><b>Remote option</b> · Mask the inscription and arch in NG835, then uncover one at a time. State which one gives you stronger evidence for a place and which for a period. <a href="#course/y2w14">Return to the seminar on Dutch pictures in Britain</a>.</p></div>
  <div class="courseBox" id="landVisit"><h2>A skyline under cross-examination</h2>
  <p><b>London · National Gallery · 30 minutes</b> · Check display on each record before travelling. Use the collection views at home for either absent work. Take a sheet folded in thirds and leave the captions until last.</p>
  <p>At <a href="https://www.nationalgallery.org.uk/paintings/jan-van-goyen-a-windmill-by-a-river">Van Goyen, A Windmill by a River, NG2578</a>, draw the horizon across the first third. Add only three verticals. Step back until you can no longer separate the people. Which of the verticals remain? Turn the sheet over. Could somebody recognise this place from your sketch, or only the kind of country?</p>
  <p>At <a href="https://www.nationalgallery.org.uk/paintings/salomon-van-ruysdael-a-view-of-deventer-seen-from-the-north-west">Salomon van Ruysdael, A View of Deventer seen from the North-West, NG6338</a>, make the same drawing. Then draw the curve of the fishing net in the last third. Compare the spacing of the floats with the spacing of the distant buildings. Read the Gallery’s account of their positions. Which changes could you have detected without it?</p>
  <p>Back in the catalogue compare <a href="#102_2">Fishing Boats on a River</a>. Give a reason to buy a river scene without a named destination. <a href="#course/y2w13">Return to the landscape tutorial</a>.</p></div>
  <div class="courseBox" id="lettersVisit"><h2>Who can see whom?</h2>
  <p><b>London · National Gallery · 25 minutes</b> · Check both display listings before travel. Use the linked images for either missing stop. Start with <a href="https://www.nationalgallery.org.uk/paintings/pieter-de-hooch-the-courtyard-of-a-house-in-delft">De Hooch’s Delft courtyard</a>. Sketch the two openings. Draw an arrow from each adult’s eyes to what she could see. Stand to one side, respecting the barrier. Which sight lines change for you and which remain fixed for the figures?</p>
  <p>Turn to <a href="https://www.nationalgallery.org.uk/paintings/johannes-vermeer-a-young-woman-standing-at-a-virginal">Vermeer’s A Young Woman standing at a Virginal</a>. At two paces, compare the direction of her gaze with the position of the empty chair. Move closer and inspect the card in the picture of Cupid. Does the card identify anyone who might fill the chair? Give the most persuasive reason to doubt a romantic reading.</p>
  <p>Back at the <a href="#98_1">Amsterdam reader</a>, find the area corresponding to Cupid. What would you have to establish about the map to make the same argument? <a href="#course/y2w12">Return to the letters tutorial</a>.</p></div>
  <div class="courseBox" id="stillVisit"><h2>Who touched the table?</h2>
  <p>Allow twenty minutes in either city. Check display before travelling. The collection images provide a remote route.</p>
  <p><b>Oxford · Ashmolean</b> · Open Rachel Ruysch’s <a href="https://www.ashmolean.org/a-forest-floor-still-life-of-flowers">A ‘Forest Floor’ still life of Flowers, WA1940.2.64</a>. Find the lowest point where a flower touches something solid. Trace the nearest stem to its end. Does the ground give you better evidence of how the plant came to be there than the neck of <a href="#87_1">the painted vase</a>? Identify a mark of damage or decay. Explain why that trace might have persuaded a buyer of the painter’s skill.</p>
  <p><b>London · National Gallery</b> · In <a href="https://www.nationalgallery.org.uk/paintings/willem-kalf-still-life-with-drinking-horn">Kalf’s Still Life with Drinking-Horn, NG6444</a> identify the horn by outline alone. Now find evidence for its association with a particular group of people. Compare the museum’s account with the knife on <a href="#89_1">Peeters’s table</a>. Which object allows you to identify a user more precisely? Separate a civic association from the identity of the person who paid for the painting.</p>
  <p><a href="#course/y2w11">Return to Dutch commerce and art · week 3</a> with one detail visible at two metres and another you needed to approach.</p></div>
  <div class="courseBox" id="portraitVisit"><h2>The price of a likeness · Oxford and London</h2>
  <p>Take twenty minutes. Both exercises work online. Check access before setting out, especially for works on paper.</p>
  <p><b>Oxford · a teacher’s objection.</b> Use the Ashmolean’s <a href="https://ruskin.ashmolean.org/collection/8979/object/14871">Ruskin teaching collection, engraving by L. Metalli after Van Dyck</a>. Start at the horse’s neck and follow the edge against the background. Does a continuous outline or a change in the density of strokes give the stronger sense of a curve? Now read Ruskin’s criticism of the engraving. Argue back in two sentences. What can an impression teach about the painting when the teacher dislikes the translation?</p>
  <p><b>London · the weight of an elbow.</b> At the National Gallery find <a href="https://www.nationalgallery.org.uk/paintings/rembrandt-self-portrait-at-the-age-of-34">Rembrandt’s Self Portrait at the Age of 34</a> or open its collection image. Compare the <a href="#71_4">1639 print</a>. Mark the gap between chin and sleeve in units of the sitter’s eye width. Stand back until both heads occupy roughly the same visual angle. Which version first loses the texture of the cuff? Record how the direction of the turn changes and what that does to your position.</p>
  <p>Take one observation and one objection back to <a href="#course/y2w10">Dutch commerce and art · week 2</a>.</p></div>
  <div class="courseBox" id="printVisit"><h2>Rembrandt · what can a second object prove?</h2>
  <p>Allow twenty minutes. These are collection studies. Check current display before travel and use the museum images if the works are away.</p>
  <p><b>Oxford</b> · Begin with the Ashmolean’s <a href="https://ashmolean.org/press/rembrandt-discovery-press-release">Head of a Bearded Man</a>. Read the 2020 account as a dated intervention in an attribution debate. Draw the angle of the eyelids and the limit of the lit cheek. Then list the objects connected through the growth rings of the oak. Which comparison locates a workshop, and which might distinguish a hand? Explain how more than one painter could use boards from the same tree.</p>
  <p><b>London</b> · Face the National Gallery’s <a href="https://www.nationalgallery.org.uk/paintings/rembrandt-ecce-homo">Ecce Homo, NG1400</a>. Trace the lightest route from the crowd to the platform. Reverse your sketch to model printing from a plate. Which figure becomes an obstacle when you enter the reversed scene from the left? This grisaille prepared a different print from the <a href="#71_3">1655 drypoint</a>. Compare the organisation of the crowd without assuming a preparatory relationship between them.</p>
  <p>Return to <a href="#course/y2w09">Dutch commerce and art · week 1</a> with one visible correspondence that could mislead an attribution.</p></div>
  <div class="courseBox" id="newSpainVisit"><h2>New Spain · two comparisons from Britain</h2>
  <p>Allow twenty minutes for either exercise. The works in Mexico and New York are digital comparisons. Confirm display with the museum before travelling.</p>
  <h3>Oxford · What moves when you move?</h3>
  <p>Check the ${outside('https://jameelcentre.ashmolean.org/collection/921/object/12110','Ashmolean’s Japanese coffer, EA1985.53')}, about 1600. Begin with a corner where the decoration turns. Pick a single pale fragment. If the case and other visitors permit, move one step sideways. Compare what changes in that fragment and in the adjacent gold fitting. Exclude reflections moving across the case glass.</p>
  <p>Open ${link('59_1','the Adoration attributed to González')}. Follow a border through a right angle. Does the comparison support a claim about design, material or the path of a specific object? If the coffer is unavailable, use its online record and ${link(routeTo('11_14'),'the Ashmolean triptych')} to test the difference between a fixed highlight and a gilded surface.</p>
  <h3>London · Draw the direction of a cure</h3>
  <p>Check ${outside('https://www.nationalgallery.org.uk/paintings/peter-paul-rubens-the-brazen-serpent','Rubens, The Brazen Serpent, NG59')}. From a distance locate the woman in black. Trace the line from her eyes to the object above. Compare the angle of a second head before approaching. In ${link('57_1','Villalpando’s Puebla canvas')} draw the shortest route from a victim to the remedy. Which painter gives a viewer an easier task?</p>
  <p>If NG59 is away, use its online photograph and compare ${link(routeTo('15_2'),'Uccello’s dragon')} for a second way of leading the eye to a dangerous creature. Record the most serious limit of the comparison in ${link('course/y2w08','the Week 8 field notebook')}.</p></div>
  <p>Checked 26 December 2026. ${when()} The guides are optional. You can use every stop online and record the limits of a reproduction. Notes stay on this device unless you download them.</p>
  ${controls(false)}<p>${link('course','← Back to the course')}</p></section>`
 }
 function controls(print=true){
  return `<div class="fieldTools"><button data-download>Download visit notes</button>${print?'<button data-print>Print this route</button>':''}<span role="status" class="fieldStatus hint"></span></div>`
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
  <div class="fieldNav">${link('visits','← Both cities')}${link('course','Course overview')}</div>
  <small>${v.city} · ${v.address}</small><h1>${v.name}</h1>
  <p class="lead">${one?stops[ids[0]].work:v.title}</p>
  <nav class="routeOptions" aria-label="Choose a route">${Object.entries(routeNames).map(([id,duration])=>`<a href="#visits/${k}/${id}" ${mode===id?'aria-current="page"':''}>${duration}<span>${{short:'One picture',core:'Three stops',long:'Extended study'}[id]}</span></a>`).join('')}</nav>
  <div class="fieldInfo"><small>${one?'One work · 20 minutes':routeNames[mode]+' · three stops'} · Checked ${ids[0]==='16_2'?'27':'26'} December 2026</small>
  ${holiday?'<p><b>Closed today for the holiday. Use the digital route below.</b></p>':''}
  <p>${one?room(ids[0])+' · '+heading(ids[0])+'. Allow 3 minutes to settle, 12 to look and 5 to revise your prediction.':v.start+' Allow 15 minutes per picture, 20 for navigation and a break, and 10 to write.'}</p>
  ${mode==='long'?'<p>Add 25 minutes for a fourth encounter and 20 for a second look and a written comparison.</p>':''}
  <p>${ids[0]==='12_1'?ticket()+' '+outside(exhibition,'Exhibition and tickets'):'Free collection route. '+(oxford?'Both galleries are on Level 2.':'The ticketed Van Eyck exhibition is separate.')} ${when()}</p>
  <details class="practical"><summary>Getting in, seating and sketching</summary><p>${v.practical}</p><p>${v.access}</p></details><div class="paperInfo"><p>${v.practical}</p><p>${v.access}</p></div>
  <div class="fieldLinks">${v.links.map(([name,url])=>outside(url,name)).join('')}</div></div>
  ${controls()}
  ${ids.map((id,i)=>stopPage(id,i,one)+(!one&&i===(oxford?0:1)?`<aside class="pause"><small>Pause · five minutes</small><p>${v.break}</p></aside>`:'')).join('')}
  ${mode==='long'?`<div class="pause"><h2>Take a second look</h2><p>${v.long}</p></div>`:''}
  <h2>After the visit</h2><p>${one?stops[ids[0]].revise:v.finish} Put the answer under “Revised claim” and keep the first version. Return to ${link('course/24','the project notebook')} to use it in your research.</p>
  ${controls()}
  <div class="visitMore"><h2>Choose a single picture</h2><div class="visitList">${[...v.list,...(oxford?[]:['16_2','12_1'])].map(preview).join('')}</div>
  ${oxford?'':`<p><b>Optional Van Eyck visit.</b> ${ticket()} ${outside(exhibition,'Exhibition and tickets')}</p><p>${date()>'2027-03-01'?'Check whether the Battle of San Romano has returned to display.':'The National Gallery lists The Battle of San Romano on loan to Florence for an exhibition through 1 March 2027. Use Saint George instead.'} ${outside(ng+'paintings/paolo-uccello-the-battle-of-san-romano','Check NG583')}</p>`}
  <p>${link('visits/'+(oxford?'london':'oxford'),'Explore '+(oxford?'London':'Oxford')+' →')}</p></div></section>`
 }
 function secondLook(id){
  if(id==='16_2')return `<div class="courseBox"><h3>Fifteen more minutes · change the painter</h3>
   <p>${outside(ng+'paintings/giovanni-bellini-the-agony-in-the-garden','Giovanni Bellini · NG726')} and ${outside(ng+'visiting/floorplans/level-2/room-63','the room list')} · checked 27 December 2026.</p>
   <p>Give Bellini five minutes before looking back at Mantegna. Find the smallest point of light on the horizon that makes a change to the colour of a sleeping figure. Trace the route of the approaching party. Where do you need the bridge?</p>
   <p>Spend five minutes with the two skies. Compare the space taken up by a single cup and by the instruments in Mantegna. If you cannot turn from one painting to the other, write down a colour and the shape of an edge before moving.</p>
   <p>Use your last five minutes to write one sentence for each painter beginning “Before the soldiers arrive …”. Keep one point of comparison constant. In the notes below, distinguish what you could see in the room from what you checked online.</p>
   <div class="fieldLinks">${link('a18','Giovanni Bellini')}${link('18_8','Francis and the direction of light')}</div></div>`
  if(id==='18_11')return `<div class="courseBox"><h3>Five more minutes · where the frame ends</h3>
   <p>Keep the same viewing distance. With a piece of paper held close to your own eye, mask the gilding along one side. Leave a margin so that you can still see the edge of the paint. Which is easier to locate now, the lip of the rock or the beginning of the road?</p>
   <p>Compare the whole photograph here with the detail on the museum page. Record one decision a photographer has made for you. At home, try the same test on the edge of the shelter in New York.</p>
   <div class="fieldLinks">${link('compare/18_11/18_8','Compare Jerome and Francis')}${link('visits/london/16_2','Try the two London gardens')}</div></div>`
  if(id==='12_1')return `<div class="courseBox"><h3>Five more minutes · a change of mind</h3>
   <p>Sketch the angle of the woman’s glance with one line. Add a second line showing the earlier direction reported in the ${outside(ng+'paintings/jan-van-eyck-the-arnolfini-portrait','National Gallery account of the underdrawing')}. Name which of your lines you could draw from the painting alone.</p>
   <div class="fieldLinks">${link('compare/12_10/48_1','Two mirrors and a doorway')}${link('t31','Bruges and its customers')}</div></div>`
  return ''
 }
 function stopPage(id,i,one){
  const st=stops[id],w=W[id],rec=objectFiles[id]
  const place=id==='12_1'?ticket():city(id)==='oxford'?'Listed by the museum as a gallery highlight.':'Room listed in the National Gallery catalogue.'
  return `<article class="visitStop" data-stop="${id}">
  <small>${one?'Single study':'Stop '+(i+1)+' · 15 minutes'} · ${room(id)}</small><h2>${st.work}</h2>
  <p><b>${heading(id)}</b> · ${rec[0]}<br>${rec[1]} · ${rec[2]}</p>
  <p class="hint">${place} ${outside(st.url,'Museum record')} <span class="printURL">${st.url}</span></p>
  <div class="fieldPair"><div class="fieldImage">${figure(id)}</div><div><h3>Before you look</h3><p>${st.predict}</p>
  <h3>In front of the work</h3><ol>${st.look.map(x=>'<li>'+x+'</li>').join('')}</ol></div></div>
  <p class="planB"><b>If it’s missing</b> · ${st.other} At home, enlarge the image above and identify one question the screen leaves open.</p>
  <h3>Across the course</h3><p>${st.compare}</p>
  <div class="fieldLinks">${link('compare/'+id+'/'+st.pair,'Compare with '+W[st.pair].title+' →')}${link(st.essay,entry(st.essay).title)}${st.weeks.map(n=>link('course/'+n,'Week '+n)).join('')}</div>
  ${one?secondLook(id):''}
  <h3>Field notes</h3><p>${st.revise}</p>
  ${id==='30_4'?'<details class="firstNotes"><summary>Read my first impressions from week 1</summary><p></p></details>':''}
  <div class="fieldNotes"><div class="row"><label>Visit date<input type="date" data-field="date"></label><label>Evidence<select data-field="mode"><option value="">Choose a source</option><option>Original</option><option>Substitute</option><option>Reproduction</option><option>Not available</option></select></label></div>
  ${fields(id)}<p class="fieldStatus hint" role="status">Saved locally as you type. Download a copy before changing devices.</p></div></article>`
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
