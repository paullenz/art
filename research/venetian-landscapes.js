;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(18,{
 "vFrancis": [
  "The Frick Collection · Mapping Provenance, the Contarini household and the proposed commission",
  "https://www.frick.org/blogs/curatorial/mapping_provenance_bellinis_st_francis_desert"
 ],
 "vHale": [
  "The Frick Collection · The Met examination of Saint Francis, 2010",
  "https://www.frick.org/exhibitions/past/2011/bellini"
 ],
 "vBrow": [
  "In a New Light · Saint and Stigmata, figure 43, detail of the infrared reflectogram",
  "https://www.frick.org/sites/default/files/shop/preview/new-light-bellini-sample-pages.pdf#page=19"
 ]
},`#How much light can you draw?
~18_8/18_10
The donkey has stayed in the shade. The wall of the town behind it has caught the light. Between the two a bare tree spreads so fine a net of branches across the shadows that it takes a little while to discover just how much of the landscape it conceals. Let your eyes adjust to this comparatively dark passage of the Saint Francis and then look straight at the cliff above the saint. The effect is very like stepping out of doors.
There are two good reasons to resist the temptation to explain that sensation by saying that Bellini had learnt what you could do with oil. One is the forehead of Francis. The other is the sloping board on which he has left his book.
In 2010 the Frick sent the panel across Manhattan to the Metropolitan Museum. Charlotte Hale and her colleagues were able to assemble an infrared picture of the drawing beneath the paint across the entire surface. One can get a great deal out of this immense undertaking by looking at a few millimetres of the result. Find the enlargement of the head in figure 43 of the Frick publication. The painter had taken some trouble over where to put the edge of the skull. There are several attempts at it. But he had also laid down short parallel strokes to give the forehead its turn into shadow.
^vHale
^vBrow
Suppose the painter had stopped there. We should already know quite a lot about how light was falling on this particular man. Even the little creases between his eyebrows were there before the colour of his flesh. Oil gave Bellini a remarkable range of means of bringing that head to life, including the possibility of letting the white preparation contribute to the light coming back through the paint. A decision about the direction of light could precede the mixing of a single flesh tint.
Now look at the desk on the right. The upper surface makes a little patch of honey colour in the darkness of the shelter. The skull at the far end seems in danger of rolling down it. Below the board the straight uprights of the furniture are almost indistinguishable at first from the poles holding up the grapevine. The light has sorted out for us which of these bits of wood a man has taken the trouble to plane smooth. The same illumination that makes an event of a man lifting his face makes it possible to tell what he has been doing all morning. Reading is a guess. An abandoned place to read is there in considerable detail.
^vFrancis
Try to find an equivalent stretch of shade in the Holy Allegory. There is one practically in the middle of the picture. A small tree stands in a vessel so dark that the join between the two almost disappears. The light catches the naked child reaching up to it. Above him the foliage runs into the darkness of the opposite bank. For an instant a tree small enough to move about a terrace seems to be growing out of a mountain. The play between near and far that takes a few steps to discover in the meadow behind Francis happens here within the reach of a child’s arm.
^r6Allegory
What sort of customer had time for these discoveries? We have a better answer for one panel than the other, provided we allow for the passage of nearly half a century. In 1525 Marcantonio Michiel saw the Francis in Taddeo Contarini’s palace in Venice. An inventory of the possessions of Taddeo’s son Dario records it again in 1556. Two generations of a family could have grown familiar with the animal in the meadow. The proposal that another Michiel, Zuan, originally wanted the work for an island church would give it a very different first audience. The palace is documented. The church remains a proposal. For the terrace in Florence even the attractive idea of a place in Isabella d’Este’s private study is contested.
^vFrancis
^r6Allegory`)
extend(61,{
 "vMountain": [
  "Musée du Louvre · Montagnes, RF 1513, 54, upper part of RF 1514",
  "https://collections.louvre.fr/en/ark:/53355/cl020113198"
 ],
 "vMartyr": [
  "Musée du Louvre · Martyre de saint Isidore, RF 1514, 55, and the verso of folio 45",
  "https://collections.louvre.fr/en/ark:/53355/cl020113199"
 ]
},`#A stag above a horse
~61_1/18_8
Look past the shoulder of the little prince. The wall of a fortified town comes up behind him at such an angle that it seems almost an extension of his back. Follow the wall away from him and you will come to a very dark interval before the mountains rise in earnest. Now try getting across to the buildings on the other side of the valley. An entire range of hills could be missing behind the body of the child.
It takes some ingenuity to give a reader of a book a comparable experience of a mountain. The Paris album offers a solution so simple that it is easy to miss when looking through the catalogue. Ask for Mountains and you will be shown a stag. Ask for the Martyrdom of Saint Isidore and you will be shown a horse. The Louvre gives each drawing a title, an inventory number and a height of thirty-eight centimetres. To see the landscape Jacopo devised you need both records.
^vMountain
^vMartyr
Open the two photographs and put the stag above the horse. The drawing with the stag occupies the back of leaf 45. The fold of the open book runs across the mountainside. Near the left edge of the upper drawing, a column bearing a figure stands on a ledge so narrow that the slightest fall of rock might bring the whole monument down. Below and a little to its right two tiny bodies hang from a gallows. Continue down over the fold. There is now a group of people so close that you can see a man pulling his drapery across his legs. At their feet lies another body.
Look at the extraordinary economy of the hillside above the rider. A series of nearly upright strokes breaks the mass of the rock into successive faces. The stag stands on the very edge of one of them. Its feet supply a measure of the breadth of the ledge and its branching antlers give the scale of the apparently enormous bare slopes overhead. Cover the stag. What would prevent us from seeing that same piece of terrain as a pile of quite small stones?
The horse is doing something very different. It has to supply a motive force for a line drawn diagonally across almost the entire lower half of the composition. Trace that line from the feet of the victim up to the harness. The horse is going to the right. The rider looks back to the left. The length of the line gives the spectator time to feel the pull between the two. To take in the whole height of the mountain we have to turn away from an act of cruelty.
^vMartyr
There is an instructive difference between that stag and the donkey in Giovanni’s Saint Francis. Jacopo gives the animal a precarious footing to make us conscious of height. Giovanni plants his squarely in a meadow. The surprise comes when we follow the grass to the left and find that the meadow itself ends in a precipice. A spectator who had learnt to look down from Jacopo’s ledge would have had some preparation for the drop. This is one sense in which the practice of a family workshop might survive a thorough change of technique. The comparison requires neither a tracing of the stag nor proof that Giovanni once held this particular book open on a table.
^vMountain
^cat61_0`)
})()
