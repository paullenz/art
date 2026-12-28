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
 const leh=['The Met · The Robert Lehman Collection IV, Illuminations · Simon Bening, guild accounts and the Portuguese commission','https://resources.metmuseum.org/resources/metpublications/pdf/The_Robert_Lehman_Collection_Vol_4_Illuminations.pdf#page=115']
 const glasses=['The Met · Self-portrait, 1975.1.2487','https://www.metmuseum.org/art/collection/search/459254']
 const rising=['National Gallery of Art, Washington · The Resurrection, 1964.8.12','https://www.nga.gov/artworks/47220-resurrection']
 const alb=['Fitzwilliam Museum · Hours of Albrecht of Brandenburg, MS 294b and related leaves, technical examination','https://fitzmuseum.cam.ac.uk/illuminated/manuscript/discover/leaves-from-the-hours-of-albrecht-of-brandenburg/folio/ms-294b']
 const getty=['Getty · Simon Bening, an earlier move to Bruges','https://www.getty.edu/art/collection/person/103JTN']
 const milk=['The Met · Virgin and Child, 32.100.53, landscape attribution','https://www.metmuseum.org/art/collection/search/436103']
 registerArtist(146,'Simon Bening','c. 1483/84–1561','Ghent and Bruges','Northern Europe','Simon_Bening',
 [['1508','Joins the Bruges guild for the book trades.'],['1522','Provides a Crucifixion for a missal in lieu of dues.'],['1530','A Portuguese prince commissions a genealogy.'],['1558','Gives his age as seventy-five in his self-portrait.']],
 [['Self-portrait with spectacles',1558,'1558','Tempera and gold leaf on parchment · 8.5 × 5.7 cm','The Met, New York · 1975.1.2487','459254',[442,624],null,'Inscription identifies the sitter as the painter and names his father. Probably intended to stand alone.',glasses[1],'The Metropolitan Museum of Art, New York · Robert Lehman Collection, 1975 · 1975.1.2487'],
 ['The Resurrection',1530,'About 1530','Miniature on vellum · 7 × 4.8 cm','National Gallery of Art, Washington · 1964.8.12','47220',[764,1100],null,'The museum records a nineteenth-century album. Its place in an earlier book remains open here.',rising[1],'National Gallery of Art, Washington · Rosenwald Collection · 1964.8.12 · Public domain']],
 [leh,glasses,rising,alb,getty,milk],
 ['An old man interrupts his work. He takes off his spectacles, looks you over and waits. The picture he has made of the encounter is scarcely wider than the lenses of a pair of reading glasses.','Follow the slant of the picture on the easel until it nearly disappears.','Follow a payment in kind from the painter to the people who made a book.'],
 `#What it cost to belong
In 1522 a debt in Bruges was settled with a picture of a man being put to death. Simon Bening owed his guild money. He supplied a large Crucifixion for a missal, the book from which a priest could say Mass. A binder called Louis de Bloc was there. The detail about the witness is worth keeping. For once we can put a painter and a binder together in the same place without having to argue from the appearance of a book.
^cat146_0
Imagine the transaction from the binder’s point of view. A painting for an open book has to survive being shut. Where will a thick layer of colour come up against the opposite page? How close to a fold can a face be placed before the reader has to put pressure on the sewing to see it? De Bloc might have asked either question. His presence gives us no warrant for putting the missal in his hands to bind.
#Eight years to pay
The entry that brings Bening into the Bruges guild of Saint John and Saint Luke belongs to 1508. He paid his admission fee in 1516. Even then somebody else took it in for him. Antonius van Damme, a scribe, was a good choice of messenger for a painter who would have to work around other people’s writing for a living. The Lehman catalogue identifies at least three books they worked on together much later. It is tempting to move their collaboration back to the day the money changed hands. All we need to explain the errand is trust.
^cat146_0
When did Bening actually move to Bruges? The Getty puts him there by 1500. The Met places his permanent move in 1517. The distinction between coming to a town to sell work and setting up house there could reconcile part of the difference. The annual accounts give us a rather better foothold than the isolated fee. From 1517 his name recurs over nearly four decades. In 1524, 1536 and 1546 he served as dean. A man who had once had someone else go in with his dues could now speak for a body that included booksellers, scribes, painters and binders.
^cat146_4
^cat146_0
#An inheritance written in gold
!146_1
There is a good reason for beginning the story in the middle. Our best witness to the beginning was seventy-five when he gave his evidence. Read the red panel below the portrait. In 1558 Simon took the trouble to identify himself as Alexander’s son. He used a form of the name, Bennik, which you might easily pass over in an alphabetical list of Flemish painters.
^cat146_1
Alexander Bening was himself an illuminator. It is probable that the boy learnt at home. What would be the advantage? Long before he could be trusted with a patron’s book Simon might have watched several different stages of production going on at once. The value of such a childhood would lie partly in knowing when to stop. A stroke that looks thin on the palette can disappear altogether as it dries. Another can obliterate an eye. No indenture for the boy follows from this attractive reconstruction. Even the choice between Ghent and Antwerp for his birthplace is unsettled in the Lehman account.
^cat146_0
The same catalogue describes two marriages and six daughters. Consider the range of occupations a prosperous family might transmit. Levina Teerlinc painted at the English court. Alexandrine dealt in works of art. A good judge of how an artist had gone about a difficult passage could make a living from that judgement without taking up the brush. The inscription commemorates one relation between two men. It gives an exceptionally partial picture of the family business.
^cat146_0
#Four leaves and two
In Cambridge six leaves made for Cardinal Albrecht of Brandenburg allow us to test the word “workshop”. The Fitzwilliam dates them to 1522–23, close to the year of the guild payment. Its researchers assign four to Bening alone and see assistance in the other two. Now try to express that judgement as a percentage of the labour. The arithmetic defeats us. An assistant could have done nearly everything on two leaves, or spent an afternoon finishing their borders. Even the rate at which the two painters worked would matter.
^cat146_3
Open the museum’s Annunciation and go straight to the pond. There is a tree in it. There is also a piece of sky and some grass. As your eye moves from the bank to the reflected bank, keep an eye on the greens. The museum’s examination identifies natural copper sulphates, sometimes mixed with lead-tin yellow. That finding changes the question one might put to a second leaf. Two greens that look different can have much of their preparation in common. Two painters sharing a table might have access to exactly the same mixtures.
^cat146_3
Look up from the pond and find another visit taking place in the distance. Elizabeth goes out to meet Mary. A reader following Gabriel’s announcement indoors can look round the margin to see what Mary will do next. Make a comparison with Jacques Daret, who had room for a whole town behind that meeting. Where does Bening expect the reader to pause long enough to discover a second event?
!144_1
^cat146_3
#The most valuable unfinished book
A Portuguese commission of 1530 helps explain how the name of a famous painter could become so difficult to attach to particular objects. Dom Fernando wanted a genealogy. António de Holanda supplied drawings. On five leaves Simon worked over another artist’s designs. When the prince died in 1534 the enterprise was incomplete. In the nineteenth century, when James Weale put together a life of Bening, this remarkable project was the single surviving work he knew. The Lehman catalogue still treats those five leaves as an especially secure basis for attribution.
^cat146_0
Imagine looking for a sixth. The shape of a head might be a useful lead, but how much of its shape did the drawing already determine? The way a little stroke of white runs out of paint as it travels across a cheek might be more personal. It is an extraordinary predicament. Where the historical link is strongest the painter was least free to choose the outlines by which a connoisseur might hope to recognise him.
#Another painter’s horizon
~146_2/49_2
Now travel from the strip of blue above the soldier’s helmet to the water beside the Virgin in Gerard David’s panel. A route into depth opens at the side of a body in each picture. Once you have found it, ask how many decisions a landscape painter coming second would still have to make. The size of the opening could already be fixed. The rate at which the colours cool as they approach the horizon could transform the distance a spectator seems able to travel through it.
The Met proposes Bening for the landscape in the panel. We have just seen that he could take on part of a work conceived by someone else. That makes a division of labour intelligible. It does very little to identify the painter of a particular stretch of water. For that we would want to compare the construction of foliage and distance with secure examples, allowing for the change from vellum to wood and the possibility of other painters trained to obtain similar effects. Keep a question mark beside the name when you leave the room.
^cat146_5`.split('\n'),['t58'],['A landscape allotted to a second painter?','The Met proposes Simon Bening for part of Gerard David’s panel. Compare the size of the window behind Bening with the opening he may have had to fill beside the Virgin.','49_2'])
 A[146].reference=glasses[1]
 study('Bruges · Near work','146_1','The last thing he put down','49_2','Where do the child’s fingers and the painter’s fingers project towards you? Compare the objects they hold and the difficulty of recognising them end on.',[glasses,leh],`Begin with the two black circles. The eyes are well to the left of them. The hand holding them has one finger almost in the gap between the rims. Follow the outside edge of that finger until you can tell which few millimetres of the room you see through glass. How would you establish that it is glass at all? [1]
Behind the spectacles the window provides an extraordinary comparison. There we see through a collection of diamonds. A tree breaks up their regularity, yet the dark network continues across it. In front, one lens comes close to the wood of the easel, the other approaches the sheet. Try to find an equally clear interruption of a line at either rim.
The sheet itself is tilted so sharply away from you that the painter has almost succeeded in keeping his work private. The Met recognises a Virgin and Child, the subject traditionally painted by Saint Luke. Think of the advantage of suggesting the saint through this tiny picture. The room can remain a recognisable place of work, down to the shallow ledges on which the equipment will balance. [1]
Bening had three times headed a guild bearing Luke’s name. Imagine the portrait hanging in a room full of men who knew that. Then imagine giving it to someone who could read only the name and age below. Which part of the compliment to himself has he made certain will travel? Neither imagined audience identifies an original owner. [2]`)
 study('Bruges · Near work','146_2','Four chances to see a miracle','140_4','Compare the guards who have a direct sightline to the risen Christ. Which painter introduces a witness whose role needs an explanation outside the story?',[rising,library.sources.hm13],`At bottom left a bare hand comes up between a face and the light. Farther up a man has managed to put his whole forearm across his eyes. On the right a man in blue has turned his back. The fourth seems to have the considerable advantage of looking straight up. Follow the direction of his gaze past the red cloak. Does it actually meet Christ’s eyes? [1]
Verticals provide a second way of taking attendance. Begin with the weapon at the far left, cross the staff with the fluttering banner and come to the point above the helmet on the right. At this size a change in the inclination of a shaft can tell us a good deal about the state of its owner. One man has a perfectly upright bearing. The others could scarcely manage to stand.
Just below the skyline on the left are three shapes small enough to be mistaken for strokes of shading. They seem to be on their way here. A reader who takes time over the guards has a chance of noticing another party approaching the scene. Return to the Frankfurt panel and see how differently an additional observer can be used to steer a reading. [2]
The Washington provenance takes us back to a purchase in Madrid in 1849 and an album bearing William Stirling’s device. An album is already an arrangement of things worth keeping. It cannot by itself tell us which prayer, if any, once faced the miniature. [1]`)
})()
