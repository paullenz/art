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
Move across to Pietro Lorenzetti’s painting for Siena. One woman has tipped a jug right down towards the basin. Above it a second, much more conspicuous vessel stands out against a pale hanging at the right. The pale upright of the frame cuts right through the red dress of the woman seated between the two vessels. The eye can do a small piece of work here that the great difference in size between the two jugs makes particularly satisfying. It can follow what happens to a supply of water from the moment it enters the room until it reaches the infant. Whether the two vessels contain the same thing is another matter.
^itSiena
In Rome the second delivery goes to the mother. An attendant in green offers a dish. Round loaves sit on the cloth. A second woman has a jug ready. Food and water pass from hand to hand across the width of a bedchamber that looks as if the whole front of a palace had been taken off for our benefit.
The last line beneath the mosaic supplies a much stranger chamber. Look for THALAMVS, the word for a bridal chamber. In Richard Stracke’s translation the prayer asks that the Virgin herself may be that shining room of silver for the creator. It takes a moment to make the change of scale. The smallest person in the house, still being held clear of the bath, will one day contain the person to whom the prayer is addressed.
^itVerse
Dale Kinney describes the trouble taken to differentiate the lines. Black letters on white give way to gold on dark blue, then black on white again. The final turn in the poem comes with a return to the colours of the first line. The reader of the mosaic can move from a word back to the child almost directly above it. The verses could travel to Avignon. That short journey of the eye belonged to the wall in Rome.
^kinney`)
})()
