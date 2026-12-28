;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(14,{
  "italy10_i14": [
    "National Gallery · Saint Michael, NG769",
    "https://www.nationalgallery.org.uk/paintings/piero-della-francesca-saint-michael"
  ],
  "italy10_m14": [
    "Museo Poldi Pezzoli · Augustinian Polyptych, technical findings, p. 19",
    "https://museopoldipezzoli.it/wp-content/uploads/2024/03/MPP-Piero-CS-FIN2-HR-LRpdf.pdf#page=19"
  ]
},`#Fifteen years on the books
In 1454 Piero signed another substantial agreement in his home town. The Augustinians of Sansepolcro wanted a painted altarpiece. Their neighbours in the confraternity of the Misericordia had already been waiting nine years for theirs. There was an obvious advantage in employing a man whose work was sought well beyond the walls of the town. There was also the problem of getting him home.
The Augustinian work appears to have been finished by 1469. Those fifteen years tell us a great deal about the experience of being Piero’s customer and very little about the number of days he spent painting a particular saint. The National Gallery suggests pressure of other business. A church willing to wait for a celebrated local painter might also have had quite definite ideas about whom it wanted to see when the work was installed.
^italy10_i14
One candidate had an unusually strong claim. The patron was called Angelo di Giovanni. He might take a particular interest in an archangel. Michael also had a following in the town quite independent of Angelo’s preferences. The journey to the sanctuary at Monte Sant’Angelo in the far south of Italy was a favourite pilgrimage among the inhabitants of Sansepolcro. A single figure could give a private name a public resonance.
#The corner of a missing picture
In London, look down past the fangs of the severed head and the blood escaping from its mouth. At the bottom right, where there is very little space left for incident, a step and a piece of expensive fabric intrude. We have reached the edge of Michael’s panel before reaching the end of Piero’s invention. The things coming towards us from the right belong to the lost centre of the altarpiece.
^italy10_i14
What stood there? The National Gallery cites descriptions that would put a Madonna and Child immediately beside Michael. At the Milan reunion of the surviving panels in 2024, investigators proposed a Coronation of the Virgin. In their reconstruction the ermine lining of the crimson brocade, the porphyry steps and the breadth available between the saints give a kneeling queen room to receive a crown from her grown son. Minute remnants of angel wings survive where the separation of the pictures had made an isolated feather difficult to explain.
^italy10_m14
There are two sorts of intimacy with the lost painting here. An earlier observer might have seen more of it than we can. A conservator can examine a fragment of pigment more closely than a visitor standing below the altar could ever have done. The Coronation makes a persuasive use of the available width. Neither porphyry nor ermine alone determines the age of Christ. A responsible reconstruction should still let us see exactly where the surviving fabric ends and the proposed figure begins.
^italy10_m14`)
extend(16,{
  "italy10_m16": [
    "National Gallery · The Triumphs of Caesar, including the letter of 26 August 1486",
    "https://www.nationalgallery.org.uk/paintings/andrea-mantegna-the-triumphs-of-caesar"
  ],
  "italy10_i16": [
    "Royal Collection · The Trumpeters, RCIN 403958",
    "https://www.rct.uk/collection/403958/the-triumphs-of-caesar-1-the-trumpeters"
  ]
},`#A duke comes to see work in progress
On 26 August 1486 a letter about the visit of Ercole d’Este to Mantua recorded a stop on the Duke of Ferrara’s itinerary. He had been taken to see Mantegna’s Triumphs of Caesar. In the life of a court artist there must have been many occasions when an important guest wanted to see something before it was ready. Few can have been quite as revealing as this one. The cycle probably occupied Mantegna intermittently until shortly before his death in 1506.
What could Ercole have seen? The letter leaves us without a count of finished pictures. Even the identity of the original commissioner is less secure than one might expect. The Royal Collection favours Francesco II Gonzaga, who had succeeded as marquis in 1484. The letter gives us a firmer foothold in the social life of the paintings. Whatever stage the work had reached, the Gonzaga already had something worth showing a neighbouring ruler.
^italy10_m16
^italy10_i16
There is an advantage to a court in showing a visitor an unfinished undertaking. A completed painting testifies to money once spent. A whole procession gradually taking shape under the eye of a resident artist gives a visitor some idea of the resources a household can continue to command. For Andrea it meant that the spectacle of his own industry could form part of the entertainment.
#How to keep Caesar waiting
The nine canvases describe a single march. Trumpeters can announce the presence of someone far beyond the limits of the first picture. Standards reward the spectator for looking up. Captives give a reason to look down again. By the time Caesar himself arrives in his chariot a good deal of the work of establishing his importance has been done by people who occupy considerably more canvas than he does.
The Royal Collection suggests several writers whom Mantegna could have consulted, among them Plutarch, Appian and Suetonius. A text could supply an order of march and an inventory of things carried in triumph. Drawings after Roman monuments offered other kinds of information. A relief crowded with overlapping bodies can show a painter how to leave someone just enough visible forehead and cheek to make a further rank of people felt.
^italy10_i16
The London catalogues disagree over the precision of the historical reference. The National Gallery connects the celebration with Caesar’s campaigns in Gaul. The Royal Collection doubts that the procession can be assigned to any one campaign. The difference matters for the kind of scholar we imagine at work in Mantua. Reconstructing one occasion demands choices among competing reports of the same event. Inventing a convincing Roman triumph gives a painter licence to combine the most effective moments from several.
^italy10_m16
^italy10_i16`)
extend(0,{
  "italy10_l0": [
    "Louvre · Maestà, collection record",
    "https://collections.louvre.fr/en/ark%3A/53355/cl010064463"
  ],
  "italy10_j0": [
    "Louvre · A New Look at Cimabue, conservation findings",
    "https://presse.louvre.fr/wp-content/uploads/2025/02/1822cad1bd4b850e41f7bf699cf0d7a6.pdf#page=2"
  ],
  "italy10_i0": [
    "Louvre · The paintings at San Francesco, Pisa",
    "https://www.louvre.fr/en/what-s-on/exhibitions/a-new-look-at-cimabue"
  ]
},`#The painter at the choir screen
For a substantial part of his working life we can follow Cenni more easily by asking where a picture had to fit than by trying to plot his journeys. The Louvre associates its great Virgin and Child with the screen dividing the nave from the choir at San Francesco in Pisa. At more than four metres high and nearly three metres wide, the panel would have been an architectural fact for anyone coming into the church. Its lower edge alone offered almost three metres of space in which to address a spectator.
^italy10_i0
The rows of figures in the lower frame belong to the object Cenni supplied. How far up the screen did it stand? The Louvre’s reconstruction gives us a use for the panel and a location inside San Francesco, but an exact viewing height would require firmer evidence of how it was mounted. Consider what changes if the spectators could approach the edge of the wood. In the bottom corners the angels can look out past the throne and the frame can be read at the same time. Suspended higher, the outsize faces and gold would make their effect considerably earlier than the small medallions.
^italy10_l0
Study the arch at the foot of the throne in the Louvre’s face-on photograph. A wedge of patterned floor appears below the hem. Above it the high seat turns slightly to one side. Together they give the picture its own directions even though the gabled perimeter has to sit within somebody else’s architecture. The panel could carry a way of directing the eye from a Florentine shop to a screen in Pisa. The figures in the margins helped it address the community there.
#What the workshop had to know about cloth
Conservation at the Louvre recovered a red border carrying marks that imitate Arabic writing and brought the textile behind the throne back into clearer view. The richness of the blues owes much to lapis lazuli. These are unusually informative remnants of the decisions that had to precede the painting of a face. Somebody had to obtain the pigment, judge how widely it could be distributed and decide which effects associated with costly woven goods were worth translating into paint.
^italy10_j0
The border poses a particular challenge. To imitate the disciplined movement of a script one need not be able to read it. To identify an actual length of cloth in the painter’s possession would require much more than a resemblance between painted ornament and a class of imported goods. The surest evidence here concerns what the painter expected a Pisan audience to value.
The Louvre places Giotto’s Saint Francis Receiving the Stigmata on the same screen a few years later. The two painters so often made to compete for a place in a story about progress had work to do for the same community in the same stretch of architecture. That is a much more concrete relationship than the celebrated story of a first encounter between a master and a gifted boy.
^italy10_i0`)
extend(10,{
  "italy10_lorenzo": ["Metropolitan Museum of Art · Scheggia, The Triumph of Fame, both faces and measurements", "https://www.metmuseum.org/art/collection/search/436516"],
  "italy10_j10": [
    "Neville Rowley · Birth tray, Gemäldegalerie Berlin",
    "https://search.smb.museum/object/obj-863076?involved=Masaccio"
  ]
},`#A commission that might be turned over
The small round painting in Berlin puts the two sons of the notary within touching distance of one another. On the front, attributed to Masaccio, a household is receiving callers after a birth. On the reverse a little boy plays with a dog. The second painting has been attributed to Giovanni, whom we know as Scheggia. The thickness of the support separates a fairly confident judgement about one brother from a much more speculative judgement about the other.
The object belongs to a class of presents called deschi da parto, trays given to families on the birth of a child. Neville Rowley, writing for the Berlin gallery, suggests from its fine condition that this example may have been treasured too much ever to carry anything. If so, the owner would have had the particular pleasure of looking at the picture of a man bringing a birth tray on the very surface that a gift might otherwise have concealed.
^italy10_j10
#The men waiting outside
The new mother is in the room to the right. The women coming to visit have an architectural route to her bedside through a colonnade. At the left a horn carries a little banner with the Florentine lily. The men who might have made the most noise on arrival are still outside the intimate gathering. It takes less time to identify the occasion than to establish who has permission to go where.
Why give a domestic event the setting of a cloister? Rowley draws attention to the extraordinary opportunity the repeated columns offered a young painter interested in perspective. There is another advantage to the setting. A line of columns lets us see somebody approaching the room at the very moment when a wall would ordinarily hide them. At the end of the arcade the scrap of a leg and a cloak barely escape concealment. The painter has found a way to admit us farther into the house than some of the invited guests.
^italy10_j10
The claim for Scheggia on the reverse rests partly on a perceived drop in quality. That judgement deserves resistance. One face had to carry a complex account of the ceremony by which the household presented itself to its neighbours. The other had to make a child and a dog interesting enough to reward someone for turning the object over. A change of register was practically written into the commission.
Giovanni’s subsequent success with objects for domestic use makes him an attractive candidate. It also makes for a dangerous shortcut. Assign all the simpler domestic pictures to the brother with the longer career in that business and we lose the chance to discover how much of it the young Masaccio might have undertaken for himself.
^italy10_j10
#A second tray and three diameters
To give Giovanni a fair hearing, leave the disputed child and dog for a moment. Go to the Metropolitan Museum’s record for the tray he painted to celebrate the birth of Lorenzo de’ Medici in 1449. Open the two photographs at the same size. How much of the circle has the painter been allowed to use on each face?
The catalogue gives three answers to the innocent question of how big this object is. Across the frame it measures 92.7 centimetres. The painting of Fame occupies a circle 62.5 centimetres across. Turn the tray over and the painted field expands to 75.2 centimetres. That extra hand’s breadth gives the reverse nearly half as much surface again. The face we are accustomed to calling the back is the larger painting.
^italy10_lorenzo
Berlin gives a diameter of 66 centimetres for its poplar panel. If you were laying out a comparison on a screen, would you match that circle to the New York frame or to the scene inside it? The Berlin entry gives no equivalent set of three measurements. Aligning the photographs by their outer edges would answer a question about the space the trays might take up on a wall. It could badly mislead someone comparing the scale at which the brothers painted figures.
^italy10_j10
#What the knights are promising
Look first at the men’s hands. A succession of arms reaches up towards Fame. Imagine the same knights with their hands on their reins. We should still have a splendid gathering of horsemen, but the gathering would have lost its purpose. The men have come to pledge themselves. Fame has a sword and a winged Cupid at her disposal. Which of the two will earn the child a place in the world?
On the wider field behind them Giovanni had a different problem. He had to make two families legible. Find the paired coats of arms near the upper edge, then move down to the ring and the three feathers. The arms bring the Tornabuoni and Medici together. The device belongs specifically to the child’s father, Piero. On one side a crowd agrees on a single object of allegiance. On the other a marriage between two houses leaves considerably more room for one partner’s emblem.
^italy10_lorenzo
Lorenzo kept the tray in his private rooms. Try looking at it once as a present for a newborn boy and again as a possession of the grown man. Fame has meanwhile acquired a past against which her promise can be measured. The object could do that work long after the occasion for giving it had passed.
More than twenty years separate Lorenzo’s birth from Masaccio’s death. The younger brother had a career of his own in which to learn what a powerful household wanted to see. His solution in 1449 gives us an excellent reason to take the design of a reverse seriously. It gives us very little purchase on who painted a particular dog in the early 1420s.
^italy10_lorenzo`)
extend(8,{
  "italy10_m8": [
    "Opera del Duomo · Assumption of the Virgin, rose window",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/ingresso-storico/9064/lorenzo-ghiberti-assunzione-della-vergine-1405"
  ],
  "italy10_i8": [
    "Opera del Duomo · Ghiberti’s cathedral commissions",
    "https://duomo.firenze.it/en/opera-magazine/post/12032/lorenzo-ghiberti-and-the-opera-del-duomo-of-florence-beauty-technique-and-thought"
  ]
},`#The man on the other side of the glass
In 1404, while the Baptistery commission was still in its early years, Lorenzo supplied the design for the great circular window inside the façade of Florence Cathedral. The following year a glassmaker called Nicolò di Pietro Tedesco translated it into glass. The window is more than six metres across. To understand what the cathedral authorities had entrusted to a young man in his twenties, imagine drawing the outline of an angel large enough to remain legible across the nave and then watching another craftsman decide where the glass must be divided.
^italy10_m8
On one side the angels carry a scroll. On the other they have a small portable organ. High above them Christ comes down towards the ascending Virgin. The two opposed movements make the top of the circle a meeting place. Here the problem of composition is very different from fitting a story into one of the compartments of a door. The eye must pass through a field of light bright enough to obliterate a weak silhouette.
^italy10_m8
The cathedral came back to Ghiberti for the smaller round windows to either side, with Lawrence and Stephen enthroned, and eventually for dozens of other designs. His ability to supply a working drawing was a substantial part of the service he offered Florence. An account of his life based on the objects that passed through his own foundry would leave a visitor to the cathedral quite unprepared for how much of the light came through his work.
^italy10_i8
#What was left after Saint Stephen
Another connection between jobs was more tangible. According to the cathedral works, bronze left from the casting of Saint Stephen for the wool guild at Orsanmichele went into the shrine of Saint Zenobius. Ghiberti won the competition for the reliquary in 1432. The same material that had been available for the ample folds of a standing figure could now be put to work describing a miracle in a shallow space.
The front gives the long field to the restoration of a young woman to life. Two further miracles occupy the short ends. Walk round to the back and the story gives way to six angels carrying a garland around words composed by Leonardo Bruni, chancellor of Florence. The man responsible for the city’s official correspondence and the man who had supplied its cathedral with designs for glass met here in the service of a dead bishop.
^italy10_i8
A sentence has a physical length when it has to be cast in bronze. The spacing of the letters, the size of the garland and the reach of the angels’ arms all depend on one another. Somewhere between Bruni’s desk and the foundry the inscription had to become a drawing. That passage from one trade to another was familiar territory for Ghiberti.
^italy10_i8`)
extend(7,{
  "italy10_i7": [
    "Museo degli Innocenti · The building campaigns",
    "https://www.museodeglinnocenti.it/en/museo/percorsi-espositivi/architettura/"
  ],
  "italy10_p10k": [
    "Museo degli Innocenti · The foundation and first admission",
    "https://www.museodeglinnocenti.it/en/museo/storia/"
  ]
},`#Twenty-six years to admit a child
In 1419 Florence’s silk guild entrusted Brunelleschi with a building for abandoned children. Money left by the merchant Francesco Datini of Prato helped make the foundation possible. The first child arrived on 5 February 1445. She was given the names Agata and Smeralda. The distance between the decision to build and the arrival of that one little girl was long enough for a baby born at the foundation to have children of her own.
^italy10_p10k
The long interval can disappear in a photograph of the façade. Columns, arches and the pale surfaces between them look so thoroughly thought out in relation to one another that it is easy to assume the institution opened its doors as soon as its architect had finished drawing it. The hospital’s own account of the building separates the work into campaigns. Brunelleschi directed construction from 1419 to 1427. His responsibilities included a church and a dormitory for the children as well as the famous covered walk.
^italy10_i7
There is a particularly instructive distinction in the history of the men’s courtyard. The museum credits Filippo with its design. Construction belongs to the period of Francesco della Luna, who took charge in 1436. A gallery above the loggia and the women’s courtyard also belong to that later campaign. A person could follow a route devised by one architect through a space for which another had accepted responsibility on site.
#The building behind the arches
The most consequential journey through the hospital was a short one. A child had to pass from the person who brought her to somebody able to feed her. The institution employed wet nurses within the building. Among them were poor women who had themselves been received into its care. The neat division we might make between the people for whom the building was erected and the people who ran it immediately begins to break down.
^italy10_p10k
Imagine the different kinds of supervision involved. From a public square a citizen could follow the progress of a whole row of stone arches. To establish whether the children were warm, fed and attended to required admission to the rooms behind them. The silk guild needed a building that could give a conspicuous account of its expenditure and accommodate work whose very nature required some privacy.
Even the approach from the square has a history. The museum dates the entrance stair to the building campaigns between 1445 and 1500. When we admire the measured ascent towards the portico we are responding to decisions made over a much longer period than Brunelleschi’s direct supervision. The architect’s achievement includes the remarkable ease with which other people could make later decisions look as if he had taken them himself.
^italy10_i7`)
extend(18,{
  "italy10_l18": [
    "National Gallery of Art · The Feast of the Gods, provenance note 1",
    "https://www.nga.gov/artworks/1138-feast-gods?opensection=history"
  ],
  "italy10_j18": [
    "National Gallery of Art · Layers of Power in The Feast of the Gods",
    "https://www.nga.gov/stories/articles/layers-power-feast-gods"
  ]
},`#Who ordered the party?
In 1514 Alfonso d’Este made the final payment to Giovanni Bellini for The Feast of the Gods. The picture belonged to the celebrated group of paintings in the Duke of Ferrara’s private rooms. A small qualification in the Washington catalogue opens up another possibility for the beginning of the story. The person who first approached Bellini may have been Alfonso’s sister Isabella.
That possibility changes the questions we can reasonably ask of the old painter. If the commission began with Isabella, how much could he have known when he started about the pictures that would eventually hang beside his? Even if Alfonso always intended the canvas for himself, an artist making one of the first contributions to a room runs a peculiar risk. The success of every subsequent acquisition can make the first picture look a little out of place.
^italy10_l18
The company Bellini has assembled could scarcely be more at ease. Glasses and jugs catch small, sharp lights across the foreground. Washington suggests that the vessels may recall the prized work of Venetian glassmakers. A visitor admitted to Alfonso’s study might have recognised things he had handled at the duke’s own table. The ancient gods appear to have access to excellent contemporary suppliers.
^italy10_j18
#The sound that ends a painting
At the right Priapus is lifting the dress of the sleeping Lotis. At the left is the animal whose braying, in Ovid’s account, will wake her and frustrate the assault. The distance between the two makes a considerable demand on the beholder. To see what is about to happen to the woman one has to take an interest in a donkey in another part of the party. A reader who knows the ending can already hear the interruption. A guest unfamiliar with the story may have time to enjoy a good many more glasses and jugs before noticing the danger.
^italy10_j18
After Bellini died in 1516 two other painters had an opportunity to change the setting. The attribution of the delicate foliage at upper right to Dosso Dossi depends in part on comparison with trees elsewhere in his work. The bird high among the branches may also be his. The great mass of rocky country that now rises behind the company belongs to the history of alteration in which Titian also participated.
^italy10_j18
It is a curious reversal of the position Giovanni had occupied when he inherited an unfinished canvas from his brother. At Ferrara others had the freedom to open up the distance behind figures for which he had already been paid. The duke possessed the surface on which these reputations met. The painter who had done most to establish the action could exercise no control over the view behind the guests.
^italy10_l18
^italy10_j18`)
extend(9,{
  "italy10_k9": [
    "Opera del Duomo · Donatello’s cantoria",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie/8630/donatello-cantoria"
  ],
  "italy10_i9": [
    "Opera del Duomo · The two singing galleries",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie"
  ]
},`#The other side of the crossing
In the early 1430s the people responsible for Florence Cathedral could at last begin to plan what worship would sound like beneath the great dome. They needed places for singers and organs. Two galleries were to face into the crossing from high on the piers near the altar. Luca della Robbia and Donatello each had the chance to give visible form to an activity whose practitioners would spend much of the service above the congregation’s heads.
^italy10_i9
Donatello’s gallery was for the south side over the sacristy of the canons. The Opera’s records put Neri di Gino Capponi between the works officials and the sculptor in July 1433. They expected its initial price to stay below that of Luca della Robbia’s gallery. The two teams shared a building and a budgeting problem. An account for one gallery could enter the negotiation over the other before someone carved a foot or joined a piece of mosaic.
^r5Choir
^italy10_k9
#Making the beat visible
The children hold hands and dance behind pairs of columns. Follow a forearm until the stone shaft cuts it off. The fingers that complete the gesture may be difficult to find, yet the next body is already responding to the pull. By allowing an obstruction to recur at regular intervals Donatello has given the spectator a means of judging how quickly these irregular little people are moving.
The mosaic does something else. A continuous pale background would make each dancing body easy to pick out. A surface broken up into reflective pieces gives the spaces between bodies an independence of their own. When one bright patch attracts the eye a leg can seem momentarily to disappear. What a photograph records as a scatter of highlights would have varied with the illumination of the cathedral and the position of the observer.
^italy10_k9
Across the crossing Luca supplied words as well as bodies. The text of Psalm 150 runs beneath the musicians, calling on a succession of instruments to praise God. Reading a list and watching the dancers afford two ways of anticipating a sound. With Luca we can wait for the next instrument to have its turn. With Donatello we can feel a recurrent accent even when the organ is silent.
^italy10_i9
Compare the two heads below the gallery with the children in the frieze. A head can stand alone against the support where the other figures need a stretch of marble in which to dance. The Opera’s catalogue identifies a reference to the second bronze head in an account of October 1439. A 1456 entry concerns the gilding of the heads. The accounts give those pieces a history at the level of casting and finishing. Whether they are prophets and how much work to assign to Donatello or to another sculptor remain questions to put to the objects and compare with other evidence.
^r5Choir
^italy10_k9`)
extend(23,{
  "italy10_i23": [
    "National Gallery of Art · Giuliano de’ Medici, 1937.1.127",
    "https://www.nga.gov/artworks/134-giuliano-de-medici"
  ],
  "italy10_j23": [
    "National Gallery of Art · Technical research on Verrocchio’s Medici tombs",
    "https://www.nga.gov/press/verrocchios-first-comprehensive-exhibition-explores-his-innovation-renaissance-art-and-culture"
  ]
},`#Three generations at San Lorenzo and a young man in armour
By the time Giuliano de’ Medici was old enough to take a conspicuous part in a Florentine tournament, Andrea had already been occupied for years with the commemoration of his family. The National Gallery of Art dates the tomb of Cosimo to 1467 or earlier and the double monument to Giovanni and Piero to about 1470–73. Both were for San Lorenzo. The family had repeatedly trusted the same workshop to decide what sort of presence its dead should have in a church.
^italy10_j23
The terracotta bust in Washington offered a quite different problem. Giuliano was Lorenzo’s younger brother. At a joust in 1475 he could present himself to Florence as a young man with a future of his own. The museum suggests a connection between the portrait and that occasion. Its broader dating of about 1475–78 leaves room for other circumstances. An image of a man in armour can prolong the memory of a particular day or give him the appearance he would like to have on every day of the year.
^italy10_i23
#Two mouths in the same portrait
The mouth on the breastplate is open wide enough to show the teeth and tongue. Wings sweep up beside the head and the hair moves in waves. Above this noisy little face Giuliano keeps his lips together. The contrast is particularly effective from directly in front. The shoulders offer the armour squarely to the spectator while the chin lifts and the head turns away. The ornament addresses us with an energy the young man can apparently afford to withhold.
^italy10_i23
Clay makes a curious equaliser. A curl at the temple, an ear on the breastplate and an edge that ought to be hard enough to turn a blade can all be built out of the same yielding stuff. What separates flesh from armour now is largely the difference between the transitions Andrea allows his fingers or tools to make. A cheek passes almost imperceptibly into the region beneath the eye. An ornament on the shoulder comes to an emphatic point.
The finished bust once had colour. Washington also allows for the possibility of a metal helmet and further adornment. A real piece of metal above the forehead would change the balance of the whole. The head that seems to turn so easily would acquire weight, and the simulated metal below it would have to bear comparison with the real thing.
^italy10_i23
On 26 April 1478 Giuliano was murdered during Mass in Florence Cathedral. It is almost impossible to put that knowledge aside when looking at the exposed young face above the elaborate protection. Yet the possibility that the portrait celebrated his coming of age deserves to be kept alive. The man who commemorated the family’s dead had also found a way of showing how much it expected of the living.
^italy10_i23`)
extend(11,{
  "italy10_u11": ["Uffizi · Glorification of Mary and its predella", "https://www.uffizi.it/en/artworks/angelico-glorification"],
  "italy10_u11b": ["Uffizi · The reunion of the panels and the transfer of the Thebaid", "https://www.uffizi.it/en/news/the-glorification-of-the-virgin-by-fra-angelico"],
  "italy10_desert": ["Uffizi · Thebaid, on loan to San Marco", "https://www.uffizi.it/en/artworks/thebaid"],
  "italy10_k11": [
    "Opificio delle Pietre Dure · Il Tabernacolo dei Linaioli restaurato",
    "https://opificiodellepietredure.cultura.gov.it/pubblicazioni/il-tabernacolo-dei-linaioli-del-beato-angelico-restaurato/"
  ],
  "italy10_j11": [
    "Museo di San Marco · Tabernacolo dei Linaioli",
    "https://museitoscana.cultura.gov.it/gallerie/tabernacolo-dei-linaioli/"
  ],
  "italy10_l11": [
    "Museo di San Marco · Compianto and the payment in wheat",
    "https://museitoscana.cultura.gov.it/news/firenze-museo-di-san-marco-apre-al-pubblico-la-nuova-sala-del-beato-angelico-interamente-riallestita-grazie-al-contributo-dei-friends-of-florence/"
  ]
},`#A friar at the guild headquarters
On 11 August 1433 the Florentine linen merchants entrusted the painted part of a great tabernacle to Fra Giovanni. He was coming to a job for which some of the most important decisions had already been taken. In the previous year the guild had gone to Lorenzo Ghiberti for the design of the marble surround. The destination was the guild’s own headquarters. The men who would see the work in the ordinary conduct of business had every reason to take a close interest in the representation of valuable materials.
^italy10_k11
The names attached to the making of the structure include Jacopo di Bartolommeo da Settignano, Simone di Nanni da Fiesole and a woodworker called Jacopo di Piero, known as Il Papero. One advantage of knowing about the carpenter is that it becomes harder to think of the frame as the last thing somebody ordered when the painter had finished. Two substantial shutters had to move within a structure combining wood and carved stone. The places where they would turn and meet had consequences for the friar before he began to paint.
^italy10_k11
#What happens at the edge of the gold
The central panel rises almost three metres. A deep, splayed border gives the musical angels an extraordinary place to perform. They stand at the transition between the solid architecture of the guild room and the space occupied by the Virgin and Child. Seen at an angle, the near and far sides of that border offer very different amounts of painted surface to the eye.
The conservation study singles out Angelico’s handling of gold leaf. With so much metal in play, the illumination of the surrounding room becomes part of the image. A passage of painted yellow can hold its place in a pattern while an adjacent gilded surface grows brilliantly conspicuous or almost dark. A visitor who moves to inspect one musician may find another suddenly claiming attention across the opening.
^italy10_k11
The guild register places the painting between 1433 and 1435. The marble itself was painted and gilded. Working out where the contribution of the sculptors ended and that of the painter began therefore requires more than a decision about where we can see colour. Fra Giovanni’s ability to give substantial bodies to the four saints had to survive comparison with the real depth of the stonework around them.
^italy10_j11
#Payment in wheat
The accounts of another Florentine undertaking offer a glimpse of the practical value of a friar’s earnings. For the Lamentation painted for Santa Maria della Croce al Tempio, dated between 1436 and 1441, part of the payment took the form of sixty staia of wheat. The measure belongs as properly in a biography of Angelico as the dimensions of the tabernacle. An artist living in a religious community could earn something that his brothers would quite literally consume. We know the quantity more securely than we know how the convent distributed it.
^italy10_l11
#A name sewn into the picture
In a crowd of more than forty saints, how would a painter let a visitor know which one had a particular claim on the building? Try to find Giles in the Glorification of Mary before reading the Uffizi description. A bishop can be recognised by his dress. Recognising one particular bishop among the many who had become saints presents a much harder problem.
Start low on the left with Jerome in his cardinal’s clothes. Pass the black and white habit of Dominic and look closely at the bishop’s collar. Angelico has put the name there in gold. The letters do two jobs. From a distance they enrich a piece of ecclesiastical dress. To a reader who can come close enough they give the painting an address.
^italy10_u11
The panel stood on an altar in the screen dividing the hospital church of Santa Maria Nuova in Florence. The church was dedicated to Giles. A visitor to the hospital could have supplied the name before making out a single letter. In a gallery the order of discovery can run the other way. A few marks on a collar lead us out of the painted assembly and back into a building.
Now cross to Lucy on the right. She has brought her lamp. Compare the two devices as solutions to a practical difficulty in a painter’s shop. An assistant asked to preserve the identity of Lucy in a smaller version might keep the lamp and simplify the folds of her blue dress. What happens to Giles if the lettering becomes too small to read? A commission to reduce a design could require someone to rethink how it conveyed information. This is an experiment in looking. We have no instructions here for such a copy.
^italy10_u11
#A crown with a question inside
The Uffizi’s Glorification of Mary is dated 1431–35 and preserves a rare variation on the Coronation: Christ is about to add a precious stone rather than simply place a crown. The difference is small enough to disappear in a quick reproduction. It changes the action, however. The painting asks us to watch an object being made more valuable, not merely to witness a ceremony already complete.
^italy10_u11
The Uffizi connects the detail with Bridget of Sweden’s visions, but marks the connection as probable. That wording is useful. A Dominican painter could draw on a text or devotional tradition without giving us a direct statement of intention. The jewels are evidence of a theological imagination at work; the specific route by which the idea reached Angelico remains an inference.
^italy10_u11
#What the hospital lost
There were once two more scenes below the assembly. In the low strip known as the predella, Mary married and her life on earth ended. Read those events from left to right and then raise your eyes. The movement upwards takes you from a funeral to the same woman alive, seated beside her son. A visitor who saw the upper panel by itself had to supply the funeral from memory.
The lower scenes were detached in the second half of the sixteenth century, possibly during alterations to the church. They turn up in a Medici inventory by 1629. The great gathering above them stayed at the hospital until 1825. For nearly two centuries we can therefore follow the parts of a single commission through different kinds of record. A search confined to the possessions of the Medici would recover the beginning and end of Mary’s earthly story and lose the very picture that gave the sequence its point.
^italy10_u11
After the Second World War the lower panels went to San Marco and the upper one to the Uffizi. Their reunion in 2024 restored a direction of looking. It could hardly restore the position of a person approaching the hospital screen. Try the sequence once more, this time beginning with the tiny stone above Mary’s head. How much further does Christ’s hand seem from the funeral when you have to travel down through all those faces to reach it?
^italy10_u11b
#An attribution that changed rooms
The Thebaid now shown with Angelico’s works at San Marco carries a different kind of history. The Uffizi records that it entered the collection attributed to Gherardo Starnina, was associated with Angelico’s early career by Roberto Longhi in 1940 and only gained wider acceptance later. The painting’s move through attributions is part of its biography, not an embarrassment to hide.
^italy10_u11b
A landscape crowded with monks, animals and small acts of care can look like a catalogue of Angelico’s interests. It is safer to say that the panel fits a Florentine taste for images of monastic life and that its attribution has been debated. The open question changes how we use it: as evidence of the painter’s range only with a qualification, and as evidence of the period’s appetite for contemplative narrative with much greater confidence.
^italy10_desert`)
})()
