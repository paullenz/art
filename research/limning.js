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
 const town=['Edward Town · British Art Studies 17 · Hilliard and the painters of London','https://britishartstudies.ac.uk/issues/17/hilliard-and-the-painters-of-1560s-london/']
 const va=['V&A · Nicholas Hilliard, an introduction · Richard and Alice, the French journey and the treatise','https://www.vam.ac.uk/articles/nicholas-hilliard-an-introduction']
 const small=['The Met · Portrait of a Woman, 32.100.311','https://www.metmuseum.org/art/collection/search/436651']
 const large=['The Met · Portrait of a Woman, 35.89.2','https://www.metmuseum.org/art/collection/search/436650']
 const boy=['The Met · Young man, probably the second Earl of Essex, 35.89.4','https://www.metmuseum.org/art/collection/search/436649']
 registerArtist(151,'Nicholas Hilliard','c. 1547–1619','Exeter, London and France','Northern Europe','Nicholas_Hilliard',
 [['1562','Enrolled as an apprentice in London.'],['1569','Free of the Goldsmiths’ Company.'],['1571','Royal likenesses for marriage diplomacy.'],['1576','Leaves for France.'],['1578','Paints Alice Brandon in France.']],
 [['Portrait of a Woman in a jewelled mount',1590,'About 1590','Vellum laid on card · oval 27 × 22 mm','The Met, New York · 32.100.311','436651',[507,624],null,'Date and dimensions refer to the miniature. The history of the surrounding jewel is a separate question.',small[1],'The Metropolitan Museum of Art, New York · The Friedsam Collection, Bequest of Michael Friedsam, 1931 · 32.100.311'],
 ['Portrait of a Woman with a pendant',1597,'1597','Vellum · oval 47 × 39 mm','The Met, New York · 35.89.2','436650',[498,624],null,'The museum leaves the sitter unnamed. Compare the area occupied by the two ruffs.',large[1],'The Metropolitan Museum of Art, New York · Fletcher Fund, 1935 · 35.89.2'],
 ['Portrait of a Young Man, probably Robert Devereux, second Earl of Essex',1588,'1588','Vellum laid on card · oval 40 × 33 mm','The Met, New York · 35.89.4','436649',[529,624],null,'The identification is qualified by the museum. The letter forms and the sitter’s age deserve independent inspection.',boy[1],'The Metropolitan Museum of Art, New York · Fletcher Fund, 1935 · 35.89.4']],
 [town,va,small,large,boy],
 ['Hilliard had good reasons for wanting goldsmiths kept away from his paints. He was a goldsmith himself.','Try separating the things in this portrait that would shine if you moved it from the things that only look as though they would.','Visit two workshops, then follow a miniature out of one of them.'],
 `#The air in the room
!151_1
Start at the very bottom. A pale bead hangs in the crook of a piece of gold. Above it, well inside the little gold fence round the portrait, more beads run up the sides of a dark dress. It takes an effort to decide at which point to stop calling them all pearls. Imagine bringing a candle towards the object from the left. The points of light on the lower ornament should shift. Even a beautifully painted white spot will stay stubbornly in place. What if the painter has built up the surface, or touched it with silver?
^cat151_2
Edward Town draws attention to Hilliard’s use of silver to catch the light on painted pearls. That possibility makes the candle experiment interesting. A painted ornament could behave a little like the substance it represented. Whether it does so here would take examination of the miniature. The photograph has already performed one trick by giving metal, glass and paint exactly the same smooth surface.
^cat151_0
Nicholas grew up in Exeter, the son of Richard Hilliard, a goldsmith. Father and son might have worked together. We come onto firmer ground in London on 13 November 1562, when Nicholas entered the records of the Goldsmiths’ Company as an apprentice. His master Robert Brandon supplied plate to the court. A man who could deliver such an order had to command other people’s labour. It is easy to imagine a boy learning fine engraving beside him. Just how often would a customer dealing with Brandon actually have seen Brandon wield a tool?
^cat151_1
Town brings a small anomaly to light. By July 1569 Hilliard had gained his freedom. Count the months. London ordinarily required at least seven years of service, a rule other masters got into trouble for breaking. The discrepancy is real. An influential master, earlier experience in Exeter or a late registration could each make a good story of it. The dates alone cannot choose between stories.
^cat151_0
#How to lose a teacher
~151_1/150_1
Limning meant working with a fine brush and colours in a water-based medium. A bench where men were gilding could be an exceptionally bad place to do it. Around 1600, writing about his craft, Hilliard warned of the harm that the very air in a goldsmith’s shop could do to colour. Town hears the voice of experience here. Think of the cost of discovering that a batch of prepared colour had gone bad before the person who had agreed to sit could make time for you.
^cat151_0
If the two trades required different conditions, who opened the door to the quieter room? Levina Teerlinc was already supplying the queen with small paintings. A teacher of that distinction would explain a great deal. Yet we lack a record of the proposed tuition, and the pictures used to demonstrate her manner come with their own problems of authorship. To recognise the teacher by resemblance to her supposed pupil, then to use the resemblance to prove the lesson, would get us nowhere.
^cat151_0
There is another way in. Look for the moment the young man became a teacher himself. By 1571 Hilliard was already supervising people born in England and abroad. He could learn from someone he paid. He could study an imported portrait. A company book will pick up certain kinds of instruction very efficiently and leave two painters bending over a third painter’s work almost entirely invisible.
^cat151_0
#A marriage in prospect and a marriage made
!151_3
By the middle of that same year Hilliard was producing images of Elizabeth for negotiations over a possible French marriage. A recipient might reasonably want to know what she looked like. Whoever chose the picture to send had a rather more difficult commission. What sort of inspection would a sovereign consent to undergo in her absence? A very small face puts even a prince in the position of having to lean forward.
^cat151_0
In 1576 Hilliard went to France himself. Open the V&A account at the portrait he made there in 1578 of Alice Brandon. She was his wife and the daughter of his former master. The same London household thus belongs to the history of his training, his access to court business and his family. The little ear of wheat on Alice’s dress has been read as a wish for fertility. That reading gives an engaging account of a choice of ornament. It cannot tell us who chose it.
^cat151_1
Try thinking of the French journey as a separation of people who had previously lived within walking distance of one another. A likeness could travel between them, or go with someone leaving home. The V&A suggests Alice’s portrait might have been such a keepsake. The anonymous women in New York set a useful limit on what we can recover. Each sits close enough for us to inspect her jewellery. We have lost even the names by which to address them.
~151_1/151_2
^cat151_3`.split('\n'),['t58'],['Who could teach a goldsmith to paint?','Compare the relation of the face to its surround in these small court pictures. The tradition of a lesson from Teerlinc is difficult to substantiate.','150_1'])
 A[151].reference=small[1]
 study('Elizabethan portraits · What travels?','151_1','A second collar outside the picture','151_2','Compare the arcs of beads above one woman and below the other. Where does the weight of each ornament come to rest?',[small,large,town],`Cover the setting with two hands. An arc of white runs up behind the woman’s ears and stops against her dark hair. Uncover the top. A second arc of pale round forms now clears her head altogether. The gap between these collars is narrowest where the dark shape above the hair seems to catch against the gold rim. One pleasure of this particular assembly is the way the head appears twice crowned. [1]
Which craft takes the lead? The goldsmith has arranged for the largest white forms to stand quite free of the rim. You can see grey through the spaces and small dark shadows behind them. The painter can make a much finer mesh but has to provide a blue of his own to show through it. See how the blue bites into the outside of the ruff at the right. [1]
The Met gives the little oval a width of twenty-two millimetres. Mark that distance on paper, then mark thirty-nine for the other portrait. Now try to draw an eye to suit each width. A jeweller’s way of working seems very relevant to the first task. Even knowing that Hilliard had the training to make ornaments, we still need a history of this mount before crediting him with the pleasure of that double arc. [2] [3]`)
 study('Elizabethan portraits · What travels?','151_2','The point at the bottom of the oval','151_3','In which portrait could you trace an unbroken line of skin from the lower lip to the bottom of the frame? Where does the other painterly route lead instead?',[large,boy],`The first thing to find is a tiny dark drop very near the bottom. Work back up its thread. The line travels over the bare chest, comes close to a large spreading jewel and climbs towards the side of the neck. Now follow the much shorter necklace. It makes a V almost exactly where the longer loop has left an expanse of pale skin. The device gives the eye two successive measures of the distance down from the chin. [1]
Try moving the lower edge up until the drop disappears. The jewel survives, but its relation to the body changes. It begins to look like an ornament fixed to the frame. The few millimetres the painter has allowed below it are doing almost all the work of suspension.
In the young man’s portrait a tight row of dark openings under his chin cuts off this whole territory. We get a remarkably full account of the fall of hair on either side of his face instead. Both sitters have great quantities of white lace. It is the decision to part it or close it that determines how much of a body we are invited to imagine. [2]`)
 study('Elizabethan portraits · What travels?','151_3','A space left for a flourish','151_1','Which sitter has more blue to spare? Compare what occupies the interval between each cheek and the rim.',[boy,small],`On the left a fine gold line curls down into an almost empty pocket of blue. Look across at its partner. The two turns sit like handles either side of the head. Above them the characters have had to climb the sides of the oval to avoid the hair. Read the date before trying to make sense of the rest. Where would you start if the loop for suspension were missing? [1]
An inscription which gives a year and an age can eliminate a candidate very quickly. To make a positive identification would require several further steps. Allow for a birthday falling either side of a sitting. Establish whether the inscription belongs to the first making of the picture. Find an independently named portrait close enough in date to compare the line of the nose or the setting of the eyes. Even the Met’s unusually informative title retains its “probably”. [1]
Compare the much smaller woman in her elaborate mount. For her, the painter has allowed the ruff to occupy the very areas where the young man’s gold lines turn. Try inserting a date of the same relative size. Empty blue was a resource the painter had to budget for before the last stroke of lettering went in. [2]`)
})()
