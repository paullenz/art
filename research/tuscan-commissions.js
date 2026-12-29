;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
// The published detail stops below the angel. Keep the same view and chapter anchors.
const shepherds=library.chapters.a82.lines
const crop=shepherds.indexOf('!82_1')
if(crop<0 || shepherds[crop+3]!=='^cat82_0')throw Error('Check the Baroncelli detail exercise')
shepherds.splice(crop+1,2,
'The angel is outside this photograph. Use the ridge of light on the hillside, the lifted hand and the angle of the dog’s head to predict where the angel will be. Which clue gives the best indication of height?',
'Open the chapel record below and find the full scene. How much of the night sky and how many trees had to go before the sleepers filled the picture?')
objectFiles['82_1'][3]='Detail of the shepherds and flock. The angel above them is visible in the full scene in the chapel record.'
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
One angel at the side of the Ognissanti throne can carry a crown in two open hands. The one opposite presents a little vessel with a lid. Across the interval between the presents, the child already has his right hand up to bless. His other hand closes round a rolled parchment. Try accounting for all three objects in the time of a single encounter.
The vessel is a pyx, a container for the consecrated host. Daniela Parenti suggests that it anticipates the Passion. Her reading gives the offerings an unexpected order in time. One angel brings the insignia of the rank Mary already enjoys on her throne. The other brings an object whose use depends on the death of the boy sitting so securely on her knee.
^r7Ognissanti
Giotto came back to work for the same church. Lorenzo Ghiberti, writing about a century after the painter’s death, credited him with a chapel, a large crucifix and four panels there. The restorers at the Opificio delle Pietre Dure can put names to just two of those panels, the Madonna now in Florence and the Dormition in Berlin. We have a valuable early estimate of the amount of work one institution could give an artist. We still lack an account of who commissioned what, how many times the shop went back or which pictures were meant to be seen together.
^tuscCross
One of those commissions brings us unusually close to the business of putting a picture in position. The painted cross that Giotto and his workshop made for this church weighs over four hundred kilos. Five iron rings survive on the back structure. Chains from the roof took the load. Even the backs of the carved leaves of the frame received a coat of red ochre and glue. A friar looking from behind would have seen a finished surface. The proposal that the cross hung centrally over the screen separating the friars from the laity has a good deal to recommend it. The rings alone could never tell us what hung beside it.
The restorers found a much smaller adjustment inside this enormous construction. An X-ray showed that the projecting support for Christ’s halo had been larger and higher up. Someone reduced and lowered it after the cloth went on and before the ground of gesso and glue was laid. The little pieces of coloured glass that would sparkle around the head had to go into that ground before the application of gold leaf. A revision that would eventually have involved taking apart a piece of jewellery could still be made with woodworking tools. The decision came just in time.
^tuscCross`)
extend(3,{
  "tuscIt": [
    "Uffizi · Simone Martini and Lippo Memmi, Italian record for 1890 nos. 451–453",
    "https://www.uffizi.it/opere/annunciazione-e-i-santi-ansano-e-massima"
  ],
  "tuscMav": [
    "Yale, MAVCOR · Annunciation, object 240014, dimensions and inventory",
    "https://mavcor.yale.edu/material-objects/annunciation-1"
  ],
  "edAnn": [
    "Pinacoteca Nazionale di Siena · Ambrogio Lorenzetti, Annunciazione, 1344, for the Gabella",
    "https://www.pinacotecanazionalesiena.it/portfolio/dal-palazzo-pubblico-di-siena/"
  ]
},`#Keeping the page
Mary has found a precarious place for her book. It rests against the arm of the chair, almost over the edge, with the red cover turned out towards us. Her fingers hang down over it. A narrow strip of pale pages shows above her hand. If she were to use both hands to pull her cloak about her, what would become of the book?
^comm8_p3
~3_1/4_5
Eleven years later Ambrogio Lorenzetti gave Mary the use of both hands. The book lies open across her knees. It would take very little to send it sliding down the blue cloth, but for the moment the bend of her legs supplies a perfectly adequate reading desk. She has crossed her hands high on her breast. She can look up and answer.
^edAnn
The Pinacoteca in Siena understands Ambrogio to have chosen the moment of assent. On that reading the two paintings offer a lovely experiment in the amount of time a painter can put into the interruption of a reader. Simone and Lippo let Mary attend to two things at once. The hand that keeps hold of the red binding belongs to the occupation of a moment ago. The other, raised to her throat, registers the news. In Ambrogio’s version only the open pages remain to tell us what she was doing. Look away from the faces and the difference between surprise and composure survives.
The life of a painter in Siena can look deceptively tidy when the works are arranged by date. First an Annunciation by two brothers-in-law, then another by a competitor. Did the cathedral authorities want a second opinion on the subject? The work they obtained from Ambrogio for the chapel of San Crescenzio was a Presentation in the Temple, dated 1342. His Annunciation of 1344 belonged to the municipal tax office. The paintings that make the closest pair for a reader interested in Mary’s gestures part company in the history of the commissions.
^r3Pres
^edAnn
Even a comparison of their size calls for care. The Italian Uffizi entry and Yale’s record give the signed work a width of 210 centimetres. The English Uffizi entry gives 168. All three list the same inventory numbers and a height of 184 centimetres. It would be convenient if we could assign the difference to the frame. None of these entries gives us the two sets of measuring points that would establish that explanation.
^tuscIt
^tuscMav
^comm8_p3`)
extend(4,{
  "tuscCity": [
    "Museo Civico, Siena · the trades and cathedral on the east wall",
    "https://museocivico.comune.siena.it/opere/effetti-del-buon-governo-in-citta"
  ],
  "tuscFields": [
    "Museo Civico, Siena · olives, vines and grain in the contado",
    "https://museocivico.comune.siena.it/opere/effetti-del-buon-governo-in-campagna"
  ],
  "tuscHook": [
    "Judith Hook · Siena, pp. 88–89, Security and the mechanical arts (NJIT, The Siena Reader II, PDF)",
    "https://archlib.njit.edu/sites/archlib/files/lcms/docs/2004-summer-soa-siena-reader-partII.pdf#page=46"
  ],
  "tuscDance": [
    "Desmond Manderson · The Dancer from the Dance, pp. 22–23 and fig. 2, including Skinner’s interpretation (PDF)",
    "https://www.index-journal.org/media/pages/issues/law/part-1-lawscapes/the-dancer-from-the-dance-by-desmond-manderson/ea86420f3b-1727496902/desmond-manderson.pdf#page=6"
  ]
},`#Does a dancer count as a worker?
The tailor has an unfair advantage over the dancer. Give the tailor a bench, a length of material and a customer and we can name a trade. Give the dancer a hand to hold and a place in the street and we are quite likely to conclude that the working day is over.
~4_10/4_11
Ambrogio painted these two stretches of the same east wall for a room in which the Nine conducted government. The red battlements occur in both photographs. On the town side the Museo Civico identifies the premises of a tailor, a goldsmith and a shoemaker. Outside, it distinguishes a belt of olive trees and vines close to the walls from the grain grown on flatter land further off. A very small change to the order of the shops would probably escape us. A reversal of the bands of cultivation would alter the character of the whole approach to the city.
^tuscCity
^tuscFields
Judith Hook proposed a way of sorting this abundance that would have made sense to a learned observer in Siena. She grouped the occupations under the medieval mechanical arts. The manufacture of cloth, for instance, could include people whose places of work were quite separate. Agriculture could embrace the tending of a garden as well as ploughing. And one of the arts, theatrica, made room for music and dancing. On her account the company in the street supplies something a functioning city needs as surely as a customer needs shoes.
^tuscHook
There is a second difficulty about describing that company. Hook saw girls. Desmond Manderson, following Quentin Skinner, reads the dancers as young men performing a ceremonial expression of joy. He counts nine dancers and leaves the singer with the tambourine out of the total. Nine is an enticing number in this room. To get there we have to decide that the person who makes the music stands apart from the people whose movements depend on it.
^tuscDance
Look just to the left of the instrument. Two arms make an arch and a head ducks beneath it. Further along, dancers with their backs to us turn the line out into the street again. A linked hand that restrained the next person for a moment too long could bring the whole business to a halt. That seems to me the strongest part of Manderson’s political reading. Ambrogio has found an activity in which the freedom to move depends on the constant attention of other people. The argument still works if we disagree about who is wearing the dresses.
Over the fields Security holds out a written promise. In Hook’s translation the two liberties singled out are travelling without fear and sowing. The second takes much longer to test. Someone who puts grain into the ground today has to count on getting back to the field months hence. A government prepared to take credit for the spectacle of a safe road has made a commitment extending well beyond the day’s journey.
^tuscHook`)
extend(82,{
  "tuscCenn": [
    "Cennino Cennini · The Book of the Art, p. 5, a pupil’s account of the Gaddi family (PDF)",
    "https://resources.warburg.sas.ac.uk/pdf/cnh925b2209242.pdf#page=49"
  ],
  "tuscRule": [
    "Cennino Cennini · The Book of the Art, chapter 104, p. 87, a proposed course of training (PDF)",
    "https://resources.warburg.sas.ac.uk/pdf/cnh925b2209242.pdf#page=131"
  ],
  "tuscBar": [
    "Opera di Santa Croce · Giotto’s Baroncelli Polyptych and the alteration of the frame",
    "https://www.santacroceopera.it/en/catalogue-of-works/giotto-baroncelli-polyptych/"
  ],
  "tuscSan": [
    "San Diego Museum of Art · 1945.26, God the Father with Angels, digital label (PDF, p. 17)",
    "https://www.sdmart.org/wp-content/uploads/2020/10/EuropeanArt-DigitalLabels10192020.pdf#page=17"
  ],
  "tuscCut": [
    "San Diego Museum of Art · Masterpiece Minute, episode 10, saw marks on the fragment (PDF, pp. 3–4)",
    "https://www.sdmart.org/wp-content/uploads/2020/06/Masterpiece-Min-Ep10-Giotto.pdf#page=3"
  ],
  "tuscTart": [
    "Angelo Tartuferi · Giotto, the Baroncelli commission and its dating, Treccani (2016)",
    "https://www.treccani.it/enciclopedia/giotto-la-nascita-del-linguaggio-figurativo-moderno-dell-occidente_%28I-classici-della-pittura%29/"
  ]
},`#What the pupil of a pupil knew
Cennino Cennini gives two lengths of service on a single page. He spent twelve years learning from Agnolo Gaddi. Agnolo learnt from his father Taddeo, whom Cennino calls Giotto’s godson and pupil for twenty-four years. The first figure belongs to Cennino’s own working life. For the second he had access to a particularly good source of family information in Agnolo. He also had a considerable interest in the answer. He is about to offer advice on how to paint. It helps if his reader can follow an unbroken succession of teachers all the way back to Giotto.
^tuscCenn
Much further on, in chapter 104, Cennino offers a timetable. After at least a year drawing on tablets, the beginner should spend six years in a shop learning such things as preparing glue, grinding colours and gilding. Painting on walls comes in the course of another six. Drawing continues throughout. The twelve years Cennino gives for his own instruction fit his recommendation for time in the shop remarkably well. Taddeo’s twenty-four would take a man through it twice. The discrepancy is worth keeping. It leaves room in a painter’s idea of discipleship for a great deal of work as a mature colleague.
^tuscRule
#Two ways of shielding the eyes
In Taddeo’s night scene the man on the ground puts up an open hand. His companion has all but disappeared into the crook of his arm. The dog below them lifts its muzzle. Beside it the flock offers a small inventory of responses, down to the animal still curled up with its head tucked away. A visitor who has already recognised the angel can work out how rapidly the news is travelling down the slope.
^cat82_0
Until the late fifteenth century a visitor could have seen a related experiment high above the altar. The rectangular frame around Giotto’s Coronation hides the extent to which the chapel has changed. To bring the ensemble up to date the old points were sawn off. The San Diego museum records the marks of a saw along the foot of the piece now identified as the central pinnacle. Federico Zeri recognised the connection in 1957.
^tuscBar
^tuscCut
^tuscTart
In the point of the triangle God the Father looks straight out. Below him, angels on either side shade their eyes. Two in blue hold up little dark discs through which to look. What the San Diego curators identify as darkened lenses solve a problem that even angels apparently have in heaven. In the pasture below, a sleeve will do.
^tuscSan
The pleasure of putting the two inventions together is that either could have supplied the other painter with an idea. The difficulty is establishing an order. Santa Croce sees the effect of Giotto’s stay in Naples on the altarpiece. Angelo Tartuferi favours completion close to the foundation of the chapel in 1328, around the time Giotto left for Naples. He also reports proposals for participation by Taddeo himself in the workshop production of the pinnacle. A familiar gesture might have passed between colleagues in conversation long before either painted it. The gesture on its own will hardly identify the hand that held the brush.
^tuscBar
^tuscTart
#The size of a mouthful
~82_1/82_2
These photographs reverse the problem of looking in the two rooms. In the chapel detail we can see the little bowl on the rock quite clearly and have to work out what lies beyond the edge of the photograph. In the refectory we have the entire wall, nearly twelve metres across. It takes some effort to find a man taking a drink.
Look one storey above the Last Supper, on the left. Louis of Toulouse is waiting on the poor. In Santa Croce’s close view of this meal, a diner has thrown back his head to drain a glass. His neighbour still has his fingers at his mouth. Between us and the diners two people carrying food pass in opposite directions. The big table below runs almost the whole width of the wall. Here, in the little subsidiary scene, the traffic in front of a table cuts across our view of the people eating. For a friar carrying the next dish into the room, the smaller picture offered a place in the story quite different from that of a friar already seated.
The Opera dates the wall to about 1345–50 in its catalogue heading and records proposals ranging from 1333 to 1360 in the accompanying account. The interval matters if we want to trace Taddeo’s growing independence from Giotto, who died in 1337. It makes less difference to the experience of a diner looking up from his own place to find another man in the act of swallowing.
^cat82_1`)
})()
