;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(1,{
  "tuscGold": [
    "Bastian Eclercy · Nimbendekor in der toskanischen Dugentomalerei, pp. 5–6, the Laudesi contract and the tooling of the halos (PDF)",
    "https://noah.nrw/ulbmshsnoah/download/pdf/4283654#page=5"
  ]
},`#Where the saints went
A Florentine who wanted to find Saint Dominic in Duccio’s great Madonna would have had to look down. At the foot of the picture, among a row of little discs set into the frame, the black and white habits identify members of the order that served Santa Maria Novella. Daniela Parenti recognises Dominic and Peter Martyr here. The singers who ordered the picture belonged to the Laudesi. The friars whose saints appear in it provided the church in which the singers met. The Rucellai gave the painting its familiar name by owning the chapel to which it moved centuries later. Three different relationships with the same piece of wood.
^1.2
The terms agreed on 15 April 1285 make curious reading beside this very particular arrangement. Mary and her son are specified. A great deal of what we see comes under the extraordinarily elastic description of other figures. The men ordering the panel reserved a say in those. One would like to know who decided that the two Dominicans should come within inches of the lower edge. The wording leaves room for just such a conversation without recording it.
Bastian Eclercy draws attention to three jobs in the undertaking. Duccio was to paint, to gild and to ornament. It takes some effort now to see quite how much work that last verb could entail. A patch of gold surrounding a head has already cost the patron something in materials and the painter something in labour. At that point work on the halo can begin again. Eclercy describes how lines cut into the gold, dots and impressions from punches vary even within the circumference of a single disc. A modern photograph can lose most of this second expenditure of time in one bright reflection.
^tuscGold
~1_6/2_10
Set the two paintings to the same scale. The apex of Duccio’s panel stands a metre and a quarter higher than Giotto’s. Yet in the smaller Ognissanti Madonna a bearded saint at the right can look through an opening in the throne at almost the level of the child. Giotto has brought the saints inside the picture and given them a difficult view. Duccio gives each of his tiny witnesses a window of his own. Seen from far enough away for the habits to become illegible, their regular intervals still mark out the whole perimeter. They do some of the work of ornament too.
^r7Ognissanti`)
extend(2,{
  "tuscCross": [
    "Opificio delle Pietre Dure · Ognissanti cross, GR 11053, historical account, support and radiography",
    "https://opificiodellepietredure.cultura.gov.it/attivita/giotto-croce-1315-1320-ca-chiesa-di-ognissanti-firenze/"
  ]
},`#Five iron rings
A saint has just enough room to get an eye to the opening in the right side of the throne. The little arch cuts across his head. Further out, a gold halo takes a bite out of somebody else’s face. In the Ognissanti Madonna the privilege of seeing the child comes in degrees. The two angels in green who have got nearest with their presents have beautifully clear profiles. We can see what each carries, down to the points of the crown on the left and the lid of the little vessel on the right.
The vessel is a pyx, a container for the consecrated host. Daniela Parenti suggests that it anticipates the Passion. Her reading gives the offerings an unexpected order in time. One angel brings the insignia of the rank Mary already enjoys on her throne. The other brings an object whose use depends on the death of the boy sitting so securely on her knee.
^r7Ognissanti
The painting poses a practical question for the history of Giotto’s business. How much could a painter count on knowing about the people who would stand in front of his work when he went back to a church he knew? The Uffizi dates the Madonna to about 1300–05 and allows two very different possibilities for its first home. A side altar would have allowed someone to turn aside and approach it. On the screen between the laity and the choir of the Humiliati it could have faced people looking down the length of the nave. Neither arrangement can be recovered from the angle of the painted steps.
^r7Ognissanti
A second job for Ognissanti brings us unusually close to the business of putting a picture in position. The painted cross that Giotto and his workshop made for this church weighs over four hundred kilos. Five iron rings survive on the back structure. Chains from the roof took the load. Even the backs of the carved leaves of the frame received a coat of red ochre and glue. A friar looking from behind would have seen a finished surface. The proposal that the cross hung centrally over the screen has a good deal to recommend it. The rings alone could never tell us what hung beside it.
The restorers found a much smaller adjustment inside this enormous construction. An X-ray showed that the projecting support for Christ’s halo had been larger and higher up. Someone reduced and lowered it after the cloth went on and before the ground of gesso and glue was laid. We can place a change of mind within the sequence of work in a Florentine shop with more confidence than we can place its most famous panel in the church.
^tuscCross`)
})()
