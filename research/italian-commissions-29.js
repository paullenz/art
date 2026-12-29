;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
// Keep the first Deposition and the later comparison. Night work needs the kitchen.
const lines=library.chapters.a5.lines
const night=lines.indexOf('#Night work in Assisi')
if(night<0 || lines[night+2]!=='!5_4' || lines[night+4]!=='#Two brothers, two interiors')throw Error('Check the Assisi passage')
lines.splice(night+2,2,'!5_2',
'The man with the cloth has turned his head, though his hands are still at work on a plate. His companion bends down to him. At the other end of the picture John has brought his head against Christ. Pietro has found room for an intimate exchange on each side of the wall. With the faces alone to go on, which of the two conversations would you expect to hear?',
'^itKitchen')

// Keep the photographed face of the pulpit distinct from the one in the film.
const giovanni=library.chapters.a80.lines
const violence=giovanni.indexOf('#Who makes the violence?')
if(violence<0 || giovanni[violence+1]!=='!80_1' || giovanni[violence+3]!=='^cat80_1')throw Error('Check the Pistoia passage')
giovanni.splice(violence+2,2,
'This photograph shows the Nativity. For the Slaughter of the Innocents on another face, pause the Smarthistory film or find the photograph captioned Strage degli innocenti in Interguglielmi’s article. At the top left a soldier holds a child upside down. What do you expect his raised elbow to do next? Find a second child held horizontally to the right. How many hands are pulling in different directions?',
'^cat80_1','^itInter',
'A common account opposes a calm father to an agitated son. A massacre gives its sculptor other reasons to carve struggle. Reconsider the argument using only the two Nativity scenes. Which part of it remains defensible?')
extend(5,{
  "itKitchen": [
    "Web Gallery of Art · Assisi, kitchen detail from the Last Supper",
    "https://www.wga.hu/html_m/l/lorenzet/pietro/1/1vault/2lastsu1.html"
  ],
  "itBirth": [
    "Web Gallery of Art · The Birth of Mary, Siena, inscription and dimensions",
    "https://www.wga.hu/html_m/l/lorenzet/pietro/2/15birth.html"
  ]
},`#The smallest figure on the altar
A man brings a little white figure into a room. He has covered his hands with a cloth. A golden apple rests in the outstretched hand of the figure he carries. A few moments later, if the story runs its course, the precious object will be in pieces on the floor.
Follow the National Gallery link to Saint Sabinus before the Roman Governor of Tuscany. This was once part of the same piece of furniture as the Birth of the Virgin. We have got used to seeing a particularly beautiful solution to the problem of fitting a house into three arches. A visitor to the altar in Siena could have looked down from the birth of a child to the impending destruction of an image.
^51.0
The catalogue gives us an unexpected reason to pay attention to the apple. In the legend the god brought to Sabinus was Jupiter. Here the attribute suggests Venus. The official seated on the right, in a brilliant red garment on an extraordinary seat made of lions, is called Venustianus. Might the change of deity have supplied a joke at his expense? The National Gallery offers that possibility. The apple is much easier to establish than the reason for putting it there.
^51.0
Two kinds of craftsmanship meet in that small white figure. The painter has to persuade us that a sculptor could make something worth carrying into the governor’s presence with such ceremony. The more successfully he conveys its value, the greater the affront that Sabinus is about to offer. The picture leaves us just enough time to admire the object whose destruction will demonstrate the saint’s devotion.
The upper and lower stories have come down to us with different claims to authorship. Pietro put his name and the date 1342 on the frame of the Birth. The London catalogue credits Pietro and his workshop with the Sabinus panel. The distinction matters for anyone trying to follow the development of Pietro’s painting by comparing the two rooms. In both, a narrow upright comes between us and somebody close to the centre of the action. A master could have established that relationship across the tiers of an altar at the drawing stage and left much of the painting to a colleague. The survival of just one narrative from the predella makes the extent of any such plan difficult to test.
^itBirth
^51.0`)
extend(81,{
  "itVerse": [
    "Richard Stracke · Santa Maria in Trastevere, photograph and translation of the Birth inscription",
    "https://christianiconography.info/sicily/birthMarySMTrastevere.html"
  ],
  "itSiena": [
    "Web Gallery of Art · Pietro Lorenzetti, The Birth of Mary, Siena",
    "https://www.wga.hu/html_m/l/lorenzet/pietro/2/15birth.html"
  ]
},`#The room in the last line
In the lower right corner of Cavallini’s Birth of Mary a woman tips a jug. Another has slipped a hand into the water. She is holding the child quite steadily with her other arm. The easiest way to understand that exploratory hand is to imagine the water coming out of the jug a little too hot. The painter gives us a pause before the bath, long enough for someone to decide whether it is safe to go ahead.
^itVerse
~81_1/5_9
Pietro Lorenzetti’s painting for Siena offers a parallel. One woman has tipped a jug right down towards the basin. Above it a second, much more conspicuous vessel stands out against a pale hanging at the right. The pale upright of the frame cuts right through the red dress of the woman seated between the two vessels. The eye can do a small piece of work here that the great difference in size between the two jugs makes particularly satisfying. It can follow what happens to a supply of water from the moment it enters the room until it reaches the infant. Whether the two vessels contain the same thing is another matter.
^itSiena
In Rome the second delivery goes to the mother. An attendant in green offers a dish. Round loaves sit on the cloth. A second woman has a jug ready. Food and water pass from hand to hand across the width of a bedchamber that looks as if the whole front of a palace had been taken off for our benefit.
The last line beneath the mosaic supplies a much stranger chamber. Look for THALAMVS, the word for a bridal chamber. In Richard Stracke’s translation the prayer asks that the Virgin herself may be that shining room of silver for the creator. It takes a moment to make the change of scale. The smallest person in the house, still being held clear of the bath, will one day contain the person to whom the prayer is addressed.
^itVerse
Dale Kinney describes the trouble taken to differentiate the lines. Black letters on white give way to gold on dark blue, then black on white again. The final turn in the poem comes with a return to the colours of the first line. The reader of the mosaic can move from a word back to the child almost directly above it. The verses could travel to Avignon. That short journey of the eye belonged to the wall in Rome.
^kinney`)
extend(79,{
  "itCioli": [
    "Gianni Cioli · The Crucifixion and Last Judgement on the Pisano pulpits, pp. 223–24, especially the view from the font",
    "https://ftic.discite.it/ppd/documenti/documento.jsp?id_allegato=1793&id_docente=635&s=417CBA3D02E1235407BB17CDF23D3976&t=ATTACH#page=3"
  ]
},`#What can you see from the font?
~79_1/79_2
It is tempting to look for a very small version of the reclining Virgin in the photograph of the whole pulpit. The relief facing the camera shows a different moment in the child’s life. Two adults face one another across a narrow pedestal. The woman on the left holds out her hands. Opposite her a man bends forward with the child. Above them are several little roofs. This is the Presentation in the Temple. Round the corner to the right the long upright of the cross comes into view.
^itCioli
The Presentation gives us a way to check an idea of Wundram’s about the order in which Nicola worked. He thinks the Magi came first and that the sculptor gradually reduced the size of his protagonists to accommodate more incident. Take the width of the space between the small red columns as a constant. In the Nativity, Mary could almost bridge that space with her body. In the Presentation there is room to fit people behind both principals and to give the building a skyline. A change in the demands of the story could account for some of that difference. The proposed sequence is a reconstruction. There is no separate date on each scene.
^nicWundram
Nicola put his name under the Last Judgement. In the verse, the part of him singled out for praise is his trained hand. Francesco Aceto locates the inscription on the narrow strip below the relief and brings the canons’ accounts to bear on the date. He makes the canons likely patrons and suggests completion in the latter part of 1259. The Pisan year inscribed on the stone would also allow the first months of 1260, up to 24 March.
^edNic
The position of that last relief matters to anyone coming here for baptism. From inside the font one looks towards the Crucifixion and the Judgement. Gianni Cioli sets two readings of this sightline side by side. Maria Laura Testi Cristiani thought a congregation gathered for baptism might more appropriately have faced the scenes of infancy and proposed a different original arrangement. For Max Seidel the existing view made excellent sense. In Paul’s letter to the Romans, chapter six, to be baptised is to enter into Christ’s death and rise to a new life.
^itCioli
The same carved bath might thus figure quite differently in two accounts of Nicola’s work. In one it offers the people around the water an image of their own activity. In the other they have to leave the font and walk round the pulpit to find it. The close photograph gives the basin a wonderfully legible rim. It costs us every clue to the position of our feet.`)
extend(80,{
  "itInter": [
    "Francesca Interguglielmi · Sant’Andrea in Pistoia, commission, relocation and photographs including the Strage degli innocenti",
    "https://www.finestresullarte.info/opere-e-artisti/il-pulpito-di-pistoia-di-giovanni-pisano-un-capolavoro-innovativo"
  ],
  "itInscr": [
    "Italian heritage catalogue 0900013029-0 · Pistoia, transcription of the inscription beneath the reliefs",
    "https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900013029-0"
  ]
},`#Whose names go under the pictures?
A visitor following the line of lettering under the pulpit at Sant’Andrea has to get past several names before reaching Giovanni’s. First comes Arnoldo, the priest of the parish. Then come Andrea Vitelli and Tino di Vitale. Only after the verses have found room for these three men do we hear who carved the marble.
^itInscr
The distinction between taking care of money and supplying it matters here. Francesca Interguglielmi credits Andrea and Tino with financing the work. The inscription calls the two dispensatores, men entrusted with disbursement. They may well have put money in. It would take another kind of record to establish how much came out of their own pockets. Interguglielmi points to the standing of Sant’Andrea in the city. Its priest held the right to baptise and ranked immediately after the bishop. The prominent place given to Arnoldo on the pulpit makes a little local hierarchy visible to anyone who could read the Latin.
^itInter
Giovanni’s part of the inscription sets a puzzle of its own. Valerio Ascani prints the words that identify the sculptor as Nicola’s son and credit him with superior knowledge. Superior to whose? The proximity of the father’s name invites a comparison with him. Read as a public commendation of the sculptor’s learning, the lines can also do their work without requiring the son to pass judgement on his father. A public claim to distinction tells us very little about how the two got on.
^edGio
The woman pouring bathwater on the first relief gives a clue to how Giovanni adapted his father’s design. In Pisa the woman to the right of the basin kneels and tips a little vessel towards the baby in the bath. Her head comes very close to the great sweep of Mary’s mantle. At Pistoia her counterpart stands to pour the water. The jug is so far below her face that we can follow the fall of her arm and then the short descent of the stream. Above her, Mary stretches a hand out to the baby in the manger. For an instant the two women seem to reach in opposite directions from a single waist.
The change gives the pourer an extraordinary responsibility. Put a finger over her and there is little to connect the bed with the water below except the fact that one partly conceals the other. Leave her in place and she bends across the division as easily as someone leaning over the side of a real bed.`)
})()
