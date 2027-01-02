// Guided readings for the published works associated with Mayken Verhulst.
;(()=>{
 function study(label,id,heading,pair,question,refs,text){
   const group=studyRoutes[label] ||= Object.create(null)
   group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
   guidedWorks[id]={...group[id],label,group}
   studyQuestions[id]=question
   W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const label='Women and the printed image'
 const process=['Met · 28.85.7a,b, Procession of Sultan Süleyman','https://www.metmuseum.org/art/collection/search/375772']
 const caravan=['Met · 28.85.2, Passage of a Caravan','https://www.metmuseum.org/art/collection/search/422765']
 const serlio=['Met · 41.100.143, five books of Serlio, Book II fol. XXVI','https://www.metmuseum.org/art/collection/search/356967']
 const frieze=['Nadine Orenstein · Grand Design, pp. 176–182, the frieze','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=188']
 const books=['Grand Design · catalogue 17, Serlio’s editions','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=98']
 const permit=['Grand Design · timeline, the printer’s permit and editions','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=33']
 const seville=['University of Seville · digitised 1553 Book II','https://idus.us.es/items/5314ea04-afd2-493f-bb29-3adf6105e34b']
 study(label,'169_1','Reading a procession through several sheets','169_2','Mark the seam in the sheets. What part of the action and what part of the architecture continue across it?',[process,frieze,permit],`
Halfway along the upper border, to the left of the obelisk, the line breaks. Follow the join in the paper down through the buildings and into the procession. How much of a disturbance does it make among the heads? The crowd had to be planned across a space larger than a single block or sheet.
Choose two very tall elements, the slender obelisk and the supports at the extreme right. Neither moves with the passing riders. Concentrate next on an area where the procession runs back into the city at the left. The narrowing intervals between bodies suggest the length of the crowd, even where individual people are difficult to see. The city and the people furnish different sorts of visual scale.
The Metropolitan Museum measures the sheet assembly at 35.2 by 87.3 centimetres. This is one of seven scenes in a frieze about fifteen feet long. Museum curator Nadine Orenstein identifies the sultan to the right and notes that the buildings are displaced from their actual positions to accommodate the composition. Where else could the obelisk go without disrupting the spectacle? [1] [2]
The drawing is associated with Pieter Coecke’s journey in 1533, the edition with Mayken Verhulst in 1553. The title and the publisher’s permit offer different kinds of evidence. Who cut the blocks remains an open question. [2] [3]
Set the sheet beside the Caravan. In each picture follow a body that occupies the foreground and then the route occupied by figures at the furthest visible distance. Compare the changes in size and ask where the landscape or architecture starts to direct the eye. You can trace the procession quite precisely and still doubt the accuracy of the street plan.
`)
 study(label,'169_2','Who keeps a convoy moving?','169_1','Find three actions required to continue the journey and classify them by labour, exchange and travel.',[caravan,frieze],`
Examine the two long rectangular loads just below the centre of the print. Identify their edges and the straps or lines which attach them to pack animals. The regularity of the packages makes a strong contrast with the slope of the ground and the folds of dress. What was difficult to render here was not the formal geometry of the load but the contact of the animal, the bundle, the earth and the people clustered around them.
The tree on the left divides the immediate foreground from a downward path, while the rocks above the centre conceal part of the distant route. Where the road disappears, scattered groups let us imagine how the caravan continues. Some of the people beside the road seem to be selling or supplying things. Their activity makes the long journey a matter of repeated transactions.
The Met’s sheet 28.85.2 measures 34.7 by 68.2 centimetres. Both edges and the central paper join are visible here. The print is almost as high as the Procession and considerably narrower. Imagine the same incident at tapestry size and at the size of a small illustration in a travel book. The distance from which you could recognise the task of an individual figure would change profoundly. [1]
The exhibition catalogue relates the prints to a journey Coecke made in 1533 and to probable designs for a textile set. It is uncertain how close the designs were to publication at his death. The 1553 edition enabled readers to see scenes whose initial commercial purpose may have gone unrealised. Write a description of the publisher’s agency that would remain true under either hypothesis about the preparation of the blocks. [2]
Compare the open countryside with the last scene of the frieze. How does a named city change the value of a picture for a buyer seeking information about travel? How far could you follow the road with a map in hand?
`)
 study(label,'169_3','Can a page teach you to build a stage?','169_1','Extend three lines of the paving on a tracing. What features of the page help establish an imagined spectator’s location?',[serlio,books,seville],`
Even without a word of Dutch you can try out the method in the broad expanse of empty paving below the text. Extend two lines of the paving that lead back from the lower corners of the square. Try a second pair of these orthogonals nearer the centre. Check where your extensions meet in relation to the narrow building at the rear.
The square looks symmetrical even though the buildings on either side differ in height and ornament. Find the vertical edges which stay upright while the horizontal ledges turn into receding diagonals. A draftsperson adapting the image could make an entirely different street using the same geometry.
At the bottom of the print the paving rests on a row of arches. That narrow strip beneath the square gives the game away. We are looking at a stage, and the view of the town depends on where the spectator sits. The page offers a portable model which an architect or designer could consult in a workshop. [1] [2]
Read the names in the University of Seville’s record of the Dutch 1553 Second Book. Distinguish Sebastiano Serlio’s authorship, Coecke’s work of translation, Verhulst’s publication and Coppens van Diest’s printing. The Met’s measurements concern the complete bound volume. Our photograph is one leaf with text and print; we do not assert a separate measured size for it. [1] [3]
Set this leaf beside the Procession. The large print shows a ceremony moving through a city. On the book page, lines converge to give a stage set depth. What could a buyer learn from each, and what else would a builder need to reproduce either place?
`)
})()
