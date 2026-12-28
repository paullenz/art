// New readings use existing figures and leave chapter and notebook identifiers intact.
;(()=>{
 const extend=(id,text)=>{
   const chapter=library.chapters[id]
   const lines=text.trim().split('\n')
   const keys=lines.filter(s=>s.startsWith('^')).map(s=>s.slice(1))
   chapter.refs=[...new Set([...chapter.refs,...keys])]
   chapter.lines.push(...lines)
}
 function study(label,id,heading,pair,question,refs,text){
   const group=studyRoutes[label] ||= Object.create(null)
   group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
   guidedWorks[id]={...group[id],label,group}
   studyQuestions[id]=question
   W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const louv=['Musée du Louvre · Du palais au musée, p. 11 · the Renaissance wing and the expansion of the court','https://api-www.louvre.fr/sites/default/files/2022-07/1_Du%20Palais%20au%20mus%C3%A9e-OK.pdf#page=11']
 const masons=['Revue de l’Art · D’un fossé à l’autre · a reconstruction from the building contracts, figures 10–13','https://www.persee.fr/doc/rvart_0035-1326_1987_num_78_1_347665']
 const les=['Larousse · Pierre Lescot · training, Paris commissions and dates','https://www.larousse.fr/encyclopedie/personnage/Pierre_Lescot/129603']
 const ball=['Musée du Louvre · the royal ballroom, musicians and subsequent alterations','https://musee.louvre.fr/en/explore/the-palace/at-the-heart-of-the-renaissance-palace']
 const stair=['Louvre collections · a later print of the stair reliefs · plate 30','https://collections.louvre.fr/ark%3A/53355/cl020532466']
 registerArtist(164,'Pierre Lescot','born c. 1510–15 · died 1578','Paris','Northern Europe','Pierre_Lescot',
 [['1540s','Projects in Paris include the screen of Saint-Germain-l’Auxerrois.'],['1546','François I puts him in charge of rebuilding at the Louvre.'],['1549','Henri II retains him and requires changes to the scheme.'],['1553–55','The west range reaches completion. Work continues towards the Seine.']],
 [['Louvre · Lescot wing from the Cour Carrée',1554,'1546–55 · principal campaign','Palace architecture · modern photograph, April 2005','Musée du Louvre, Paris · south part of the west side of the court','lesFront',[960,719],'Paris_75001_Cour_Carrée_Louvre_Aile_Lescot_01a_frontal.jpg','The photograph isolates a section of the present courtyard. The architectural sculpture involved Jean Goujon.',louv[1],'Beckstet via Wikimedia Commons · resized|by-sa/3.0'],
 ['Louvre · stair of Henri II',1551,'Revised scheme from 1549','Palace staircase · modern interior view','Musée du Louvre, Paris · Lescot wing','lesStair',[960,1280],'Paris_Palais_du_Louvre_staircase_Henri_II_stair_flight_and_vault.jpg','A flight and its vault. The view cannot date the individual carved surfaces or establish the original glazing.',masons[1],'Vania Teofilo via Wikimedia Commons · resized|by-sa/3.0']],
 [les,louv,masons,ball,stair],
 ['The middle door looks important enough for a king. If you followed the evidence of the outside alone, you might spend quite a while behind that door looking for the great stair.','What evidence would persuade you that somebody changed the plan?','A Paris architect keeps his job through a change of reign and has to find more room twice.'],
 `#The man behind a very long building
It is possible to stand in the middle of the Cour Carrée in Paris and credit Pierre Lescot with far too much. Walk towards the western side. The portion to look for lies south of the central pavilion. Even that instruction has a little trap in it. To Lescot, the building you are looking for had a middle of its own.
!164_1
An uncertainty of five years attends the beginning of his life. Larousse gives 1515 and the Louvre’s teaching dossier gives 1510. Both end his career in 1578. The distinction matters if we are trying to imagine the age and experience of the man to whom François I entrusted part of his Paris residence. By either reckoning he was still in his thirties or only just entering them.
^cat164_0
^cat164_1
Larousse describes an education weighted towards the humanities. A modern biographer could easily turn that into a scene with a boy reading Latin while somebody else learns to cut stone. We lack the evidence for such a division of his working life. A more useful clue to his formation is the range of problems he and the sculptor Jean Goujon encountered in Paris. A screen in a church, a fountain in a public street and a wing of a palace each required a decision about the distance at which a person could recognise a carved figure.
#Two beginnings
The museum dates the king’s appointment of Lescot to 1546. A study of the building papers in the Revue de l’Art traces an order for stone back to December 1545. There is no obligation to choose between these years until we know what we mean by a beginning. An arrangement for materials could precede the event that a palace history chooses to mark as the beginning of a reign in architecture.
^cat164_2
François died in 1547. His son Henri II kept the architect. To understand what it cost to keep the architect and change the requirements, try the following alteration on paper. Draw a long narrow building with a stair in the middle and a hall alongside it. Lengthen the hall until its end runs across the foot of the stairs. You have just created an urgent problem for anybody wishing to get to the floor above.
!164_2
The reconstruction from the documents puts the revised instruction in 1549. The stair moved to the north end. Three parts of the front now came forward where one central projection had been envisaged. A person arriving in the court could still recognise a centre. Somebody arranging a reception had gained an uninterrupted length of floor. Those two successes came at the price of making the outside a less reliable guide to the circulation within.
^cat164_3
#Which way does a contract point?
One of the difficulties in telling this story is that a mason and a carpenter can leave documents which look very similar on a list of dates. In the analysis published in the Revue de l’Art, some agreements with the masons amount to reckonings for work already done. Other trades contracted for work ahead. Put all the dates in order without attending to that difference and a perfectly sensible building operation can look like a series of blunders.
^cat164_2
It matters particularly at roof level. The study corrects the date of a major carpentry agreement from 1550 to June 1553. By then Goujon had already undertaken work for the tops of the three projecting sections. In the reconstructed earlier design those three pieces rose clear of the main wall. Look again at the stretches between them. A strip of wall with three windows now fills each interval. The author suggests that the court wanted better lit accommodation up under the roof. We can count the windows with considerably greater assurance than we can recover the conversation that put them there.
~164_1/164_2
Lescot’s work continued towards the river. Other architects would eventually enlarge the court to roughly four times its earlier area. The success with which they prolonged the family likeness makes the courtyard a particularly treacherous place to start a biography. To recover the risks Lescot took, stand close enough to see just the length of wall that had to change when a room grew longer.
^cat164_1`.split('\n'),['t58','t23'],['Where does a visitor stand?','Compare the low barrier of the apothecary’s table in François Clouet’s portrait with the sill of a palace window. What can the person on the other side reach?','154_1'])
 A[164].reference=les[1]
 study('Paris · Building for two kings','164_1','The six windows that arrived late','164_2','Choose the projecting bay you would expect to contain the stair. How could the view inside help you check?',[louv,masons],`Put a finger on the round opening over the middle door. Move straight up. A tall window intervenes before you reach the carved figures against the sky. Now go back to the round opening and move sideways. The dark arches immediately next to it climb almost to the height occupied by the circle. What looked like an extra storey at the entrance has been fitted inside the height of a neighbour’s window.
Try the same exercise one level higher. Above one window is a shallow triangle, above its neighbour a curve. Each has an individual cap. Then a much larger curve gathers a whole projecting section together at the roof. If you find yourself counting to three in more than one direction, draw the groups separately. The eye is quite capable of giving the same piece of wall to two different families.
There is a good historical reason to pay particular attention to the short upper windows between the great curved crowns. In the reconstruction from the contracts this length of wall was once going to be roof. Cover the two strips of three openings with paper the colour of slate. The three projections now have considerably more independence. Which version would be easier to continue along another side of a courtyard? [2]
The small party against the wall at the right gives a rough indication of size. Take one of the standing figures as a unit and estimate the height of the lowest arch. State why moving that person towards the camera would ruin the estimate. The opportunity to back away this far is itself part of the subsequent history of the court. [1]`)
 study('Paris · Building for two kings','164_2','A landing bright enough to erase the view','164_1','Find a ground-floor opening that looks dark from outside. Could it give this much light to a person inside?',[les,masons,stair],`Let the photograph fill the screen. The brightest area is almost entirely empty of information. A dark upright and a crosspiece survive in the glare. On either side the two handrails pick up very thin lines of light. Use those lines to follow the ascent when the individual treads become difficult to distinguish.
Look above your head. The steps give a succession of close horizontal edges. Overhead a second succession of divisions runs at a much slower rate. You might take several steps while looking at a single compartment in the vault. The comparison is worth making with your feet if you have access to the stair. Mark the point at which you have to tip your head back to continue looking at the same ornament.
A straight flight gives the person about to climb a view of a destination. It also asks for an inconveniently long piece of a building. Return to the decision to move this stair towards the end of the wing. A procession approaching it along the hall would have to change direction. The picture begins after that choice has been made for us. [1] [2]
The Louvre catalogues a print of details from the decoration of this staircase. Compare the interests of the printmaker and the photographer. One can make an animal in a carving easier to recognise by taking away almost everything that tells us how difficult it is to look up at it. The other has recorded the light on a particular day. Neither establishes the state of the stone in Henri’s lifetime. [3]`)
})()
