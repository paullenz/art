// New readings use existing figures and leave chapter and notebook identifiers intact.
;(()=>{
 const extend=(id,text)=>{
   const chapter=library.chapters[id]
   const lines=text.trim().split('\n')
   const keys=lines.filter(s=>s.startsWith('^')).map(s=>s.slice(1))
   chapter.refs=[...new Set([...chapter.refs,...keys])]
   chapter.lines.push(...lines)
 }
 Object.assign(library.sources,{
  "q3arr": [
    "Uffizi · The Nativity in the collections, see Hugo van der Goes",
    "https://www.uffizi.it/en/online-exhibitions/nativity-2018"
  ],
  "q3burg": [
    "Metropolitan Museum · Court life and patronage in the Burgundian Netherlands",
    "https://www.metmuseum.org/fr/essays/burgundian-netherlands-court-life-and-patronage"
  ],
  "q3gd3": [
    "National Museum in Gdańsk · The triptych and its construction",
    "https://sadostateczny.mng.gda.pl/en"
  ],
  "q3gd5": [
    "National Museum in Gdańsk · The seizure of the San Matteo",
    "https://www.sadostateczny.mng.gda.pl/en/the-history-of-the-painting"
  ],
  "q3gh": [
    "KIK-IRPA · Uncovering the Lamb (PDF)",
    "https://www.kikirpa.be/files/Pers/Dossier-Het-Lam-Gods/2018.06.19-Restoration-Ghent-Altarpiece-Original-Lamb.pdf#page=3"
  ],
  "q3gold": [
    "Metropolitan Museum · Petrus Christus, A Goldsmith in his Shop",
    "https://www.metmuseum.org/art/collection/search/459052"
  ],
  "q3sa": [
    "KMSKA · Seven Sacraments, workshop and conservation",
    "https://kmska.be/en/masterpiece/the-seven-sacraments"
  ],
  "q3trone": [
    "Brecht Dewilde and colleagues · Navigability and the maps of Bruges, Urban History",
    "https://www.cambridge.org/core/journals/urban-history/article/so-one-would-notice-the-good-navigability-economic-decline-and-the-cartographic-conception-of-urban-space-in-late-fifteenth-and-sixteenthcentury-bruges/9F1DF5482E5B8F9E0B6190BCA4ABD27F"
  ]
})
 extend("t31",`#The painter paid to look down a drain
Between 1480 and 1483 the authorities in Bruges paid a painter called Jan Fabiaen for work on the waterways of the city. Among the items for which he was paid were two plans showing the canals, moats, drains and other channels. The plans have gone. For a moment the municipal accounts give us a view of a painter at work on a subject which has almost no chance of appearing in a gallery of Flemish masterpieces.
The dates are particularly good. In those same years a great consignment of painted wood made for a Florentine banker in Bruges was being prepared for the high altar of a hospital church in Florence. We can still stand in front of the paintings by Hugo van der Goes. What made the city willing to spend money on Fabiaen helps explain how the other pictures could ever have left it.
^q3trone
#The cost of deep water
Bruges had a long front door. Coming from the North Sea a ship had to negotiate the Zwin, a tidal inlet in a low coastal landscape. Sand accumulated in the approaches. A channel which a small craft could use might admit a ship carrying a large and profitable cargo only under favourable conditions. A master could wait, take advice, or take his business elsewhere. The decision could cost the city considerably more than the dues on a single cargo.
One answer was to make the approaches easier to read. The city employed pilots. Masts in the dunes, buoys and beacons gave the man on deck a series of marks by which to judge a stretch of moving water. In 1456 the city installed a system of signals for shipping. Another answer was to change the channel itself. Money went into straightening and deepening it. Imagine trying to persuade a merchant abroad that recent expenditure had made his next voyage less risky. A drawing of the approach in which the channel looked deep, broad and continuous would be a very useful thing to have.
This is where the loss of Fabiaen’s plans matters. The payment tells us that people with power over the water wanted it pictured. It cannot tell us whether he had to show a fault to somebody capable of repairing it or to demonstrate the ease of passage to somebody contemplating a voyage. The same sandbank might have required quite different treatment in the two jobs.
^q3trone
#A quarrel over the same stretch of water
In 1436, when the craft guilds were in open revolt against the city’s rulers and the duke, their deans called for improvements to navigation on the Zwin. For once we can put a fairly specific economic demand beside the familiar claims about a prosperous trading city. People prepared to fight their rulers could agree with them about the importance of an inlet.
Imagine the consequences of a loaded ship going elsewhere for a workshop buying expensive materials. A delayed delivery might interfere with a promise already made to a customer. The absence of the merchant himself might cost the painter the chance to take a likeness, obtain an introduction to a second buyer or collect a debt before a man went home. Only the first of those difficulties would be solved by putting the goods on a smaller vessel.
Foreign merchants organised themselves into associations called nations. Florence, Genoa and Venice had distinct interests here. So did merchants from the Hanseatic towns, the Iberian kingdoms and the British Isles. Calling a patron Italian tells us very little about whom he knew in Bruges. An employer, a home town, a relative and a proposed destination for a work of art are much better beginnings.
^q3trone
#A purchase at the lodge
On 6 July 1444 a different sort of newcomer bought something indispensable. Petrus Christus, the son of Pieter from Baerle, purchased citizenship at the burghers’ lodge. We owe the unusually sharp focus of this event to the clerk who entered his purpose. Christus meant to work as a painter. Citizenship made admission to the guild possible. He had acquired an opportunity to earn a living in a city which had only recently emerged from its conflict with Philip the Good.
^brugesTrade
Philip’s court was based in Brussels from 1441, but the household moved between residences. A visit drew in people seeking business and others who had business to give. One of the interesting things about the distinction between a court artist and a guild painter is how little it tells us about who might come into the shop.
^q3burg
!48_1
Look at the sloping shelves of Petrus Christus’s goldsmith. The vessels at the top have room to stand clear of one another. The little objects below have to be sorted into boxes, strung up or hung from hooks. At the counter a customer could look down at a small weight and then up at the stock. What would she need to know to judge a fair exchange? Which of her questions could be settled with the balance?
In 1449, the year on the picture, Philip ordered a gift from a Bruges goldsmith for Mary of Guelders on her marriage to James II of Scotland. The Met discusses Hugo van der Velden’s proposal that the man in red is that craftsman, Willem van Vleuten. The case contains several steps worth keeping apart. The order establishes a connection between a court and a shop. The more elaborate underdrawing of the goldsmith’s face than of those of the couple makes a portrait possible. One would still like an independent way of recognising Willem. An additional material finding changed the identification of the entire scene: the halo which once encouraged the name of Saint Eligius was found to be a later addition and removed. The small painting can thus be understood as a representation of the goldsmith’s profession without requiring the sitter to be identified. Technical examination can rule out a significant premise of an earlier reading without furnishing a replacement name.
^q3gold
~48_1/12_1
#An ingredient in the cargo
One of the most valuable things carried on the San Matteo in 1473 was alum. It helped fix dyes. The ship carried textiles, furs and leather too, and an altarpiece commissioned by Angelo Tani, a Florentine who had managed the Medici bank in Bruges. Look at Michael’s elaborate cloak in the centre of Memling’s picture. For a short time a painted luxury cloth travelled in company with materials used in the business of making real cloth valuable.
!19_1
Privateers led by Paul Beneke intercepted the ship. The altarpiece passed to three men in Gdańsk with an interest in the privateering vessel. They gave it to Saint Mary’s church, where it hung by the chapel of Saint George, associated with the brotherhood to which they belonged. The intended destination had been a family chapel at the Badia Fiesolana outside Florence. Two groups of people now had quite different reasons to think of the picture as theirs. Only one couple occupied the outside of the wings.
^q3gd5
What did the Florentine community in Bruges export? The answer looks different according to whether one counts orders, departures, arrivals or subsequent gifts. Tommaso Portinari’s altarpiece gives us a rare date of arrival in Florence. Memling’s gives us an unusually good account of how an object could acquire new patrons without a painter having to touch it again.
^q3arr
~19_1/20_4`)
 extend("t13",`#The years when the Lamb had four ears
A student asked to name the distinguishing features of early Netherlandish painting might reasonably begin with an extraordinary fidelity to the appearance of things. Consider the trouble caused by a small white animal whose ears, for much of the twentieth century, were twice as numerous as anyone would expect.
!12_2
The Lamb on the altar in Ghent occupies a tiny fraction of the open altarpiece. Our reproduction will get you as far as the group of kneeling angels and the red hanging below the white cloth. For the head itself use the conservation photographs. They offer a rare opportunity to watch an animal acquire a different relationship with the human beings in front of it.
The conservation photographs show two distinct faces and, during the interval between treatments, two sets of ears. The older treatment exposed parts of the original head while leaving the face from the later campaign in place. A photographic record of this intermediate state is valuable evidence of both dates of paint and of a conservation decision. It belongs between the records of the fully overpainted head and the face visible after treatment in 2019.
^q3gh
#Which face looks alive?
With the later paint removed, the earlier eyes look out with an insistence that can be quite uncomfortable. Cover them in the conservation photograph. How much of a woolly animal is left in the muzzle? Uncover one eye and then both. The shift in the direction from which you seem to be regarded makes a difference to the whole company assembled around the altar. There is someone here capable of returning a look.
A test of accuracy based on a visit to a farm would reward the later painter for some of the very decisions which the recent treatment has reversed. In a Christian account of the sacrifice, the victim on this altar is Christ, understood to have accepted death willingly. The earlier face invites us to consider an animal capable of a human decision. Its strangeness can do as much for that idea as the most exact description of fleece.
Conservators estimated that later paint covered about 45 per cent of the surface of this central Adoration panel. Take care with the denominator. This is one panel of a many-part object. Nor does an area covered tell us how much original paint was missing underneath. Some of the most consequential decisions in a conservation studio turn on the difference between those quantities.
^q3gh
#Making light with something opaque
Another difficulty with a familiar description of these paintings arises when we try to account for their luminosity. Imagine being told to make Michael’s armour shine by laying transparent colour over transparent colour. What would send the light back towards you?
!19_1
At Gdańsk the museum describes a sequence beginning on oak with a pale ground of chalk and glue. Over the preparatory work came white paint in oil. Light areas were built up with white and the colour applied in layers of different thickness and composition. A thin coloured film can change the light returning from a bright layer underneath it. A thicker passage can put a highlight exactly where a curved surface turns towards a window. To say that a picture owes its brilliance to glazes is to leave out much of the work that makes a glaze worth applying.
Look for a stripe of brightness on the breastplate. Try matching it first with a strip of plain white paper and then with a much darker strip surrounded by black. Which gets closer? The surrounding values matter as well as the sequence of layers. It would take an examination of that exact stripe to say which pigments and binders supplied it. The museum gives us a method for the picture as a whole.
^q3gd3
#A line under a line
In the Gdańsk technical account the museum pairs details with infrared views. Choose one of the heads and align the two images using a landmark outside the face. Trace a short segment of an eyelid or jaw, then find where the corresponding painted edge actually fell. A discrepancy may preserve a decision about proportion made at the easel. Agreement can be just as interesting when it lasts through a particularly awkward turn.
In the Seven Sacraments in Antwerp some faces entered the picture on their own small metal supports. Now consider the risk in generalising from the finish of two heads. A continuous skin of paint might conceal a revision made on the wood or the edge of a likeness first worked up somewhere else. A regional style can be a useful description of what satisfied a group of viewers. It makes a poor set of instructions for reconstructing the business of satisfying them.
~19_1/13_6
^q3sa`)
 Object.assign(library.sources,{
  "q3mar": [
    "Musea Brugge · Margareta and the frame",
    "https://www.museabrugge.be/en/collection/work/id/0000_GRO0162_I"
  ],
  "q3memB": [
    "Musea Brugge · The reliquary of Saint Ursula",
    "https://www.museabrugge.be/en/collection/work/id/o_sj0176_i"
  ],
  "q3memx": [
    "Musea Brugge · Jan Floreins and the Adoration of the Magi",
    "https://closertomemling.be/en/adoration"
  ],
  "q3prdx": [
    "J. R. J. van Asperen de Boer, R. Van Schoute, M. C. Garrido and J. M. Cabrera · Prado technical study, 1983 (Spanish PDF, access may vary)",
    "https://boletin.museodelprado.es/index.php/bmp/en/article/download/1215/1215/1215#page=2"
  ],
  "q3rlx": [
    "Musée du Louvre · La Vierge du chancelier Rolin, history and both faces",
    "https://collections.louvre.fr/en/ark:/53355/cl010061856"
  ],
  "q3rogx": [
    "Alte Pinakothek · Columba Altarpiece, centre and history",
    "https://www.sammlung.pinakothek.de/de/artwork/jWLpO7nxKY"
  ],
  "q3roll": [
    "Musée du Louvre · A new look at Van Eyck, 2024",
    "https://presse.louvre.fr/a-new-look-at-van-eyck/?lang=en"
  ],
  "q3sa": [
    "KMSKA · Seven Sacraments, workshop and conservation",
    "https://kmska.be/en/masterpiece/the-seven-sacraments"
  ],
  "q3urb": [
    "Musea Brugge · Shrine of Saint Ursula, photographs and 3D model",
    "https://closertomemling.be/en/st-ursula-shrine"
  ]
})
 extend("a12",`#A commission with a back to it
Jan could be employed by a prince and still have to solve a problem familiar to a maker of quite modest domestic objects. What would the customer see on turning the thing round? The answer in the case of Nicolas Rolin is a surface streaked with green, yellow and black, a piece of marble conjured out of an oak board. Compare it with the reverse of Margareta’s small portrait in Bruges. Expensive stone was one of the things a painter could supply without hiring a stonecutter.
^q3rlx
^mar
In the Louvre photograph, begin at the seam where the foot of the chancellor’s blue desk covering meets the patterned pavement. Work upwards past the open book to his hands. They have parted company with the page. Continue across the interval between the hands and the infant. The space that separates them contains enough visible country for a long journey. Two people have reached the garden wall ahead of us and stopped to take in the view.
The Louvre cataloguers can distinguish mills and vines in the countryside, a castle on an island and a considerable difference in the density of building on the two banks of the river. They cannot give the city a secure name. One of the uses of an artist with experience of travel on ducal business might have been his ability to make many places cohere in a single view. No itinerary survives for this particular act of invention.
!12_3
#An anonymous visitor remembers
There is a small trap in the history of the commission. The panel was in the church of Notre-Dame-du-Châtel in Autun. How far back can we take that statement? The first description cited by the Louvre was written in 1748 by someone recalling a visit in 1705. Try the subtraction twice, once to establish how long the visitor had had to remember the church and again to establish the distance between the visit and Jan’s working lifetime.
A later church setting offers an answer to the question of who could have seen Rolin in prayer. The labour spent on the reverse keeps another question alive. Could the painted back once have been presented to somebody who handled or approached the object from another side? A finished back would be useful in more than one arrangement. A portable possession could subsequently have an extremely long life in a church.
Even the appearance of depth has a history. For the Louvre’s 2024 exhibition conservators removed layers of discoloured varnish. When two writers disagree about how readily the eye travels out into the distance, check which state of the picture each had the opportunity to see. Sometimes we can date a difference of opinion more closely than we can date the painting.
^q3rlx
^q3roll`)
 extend("a13",`#The man who had to move his eyes
A little way in from the right of the Descent from the Cross a balding man peers over a richly dressed shoulder. Find the pot of ointment and follow the hands up to the owner’s head. One of the most useful pieces of evidence for Rogier’s way of composing a picture lies across this man’s nose.
!13_1
Infrared reflectography picks up a second pair of eyelids at the height of the man’s painted nose. The Prado research team interpret them as evidence of an earlier, lower position for his head. Their montage also shows a limit to the investigation. The infrared could not penetrate the gold around the head to recover any drawing there. Compare figures 7 and 8 if you have the paper to hand. On the colour image alone, use the neighbouring dark cap as a fixed point. If you lower the man’s gaze and head again, how much of the face can you still see clear of the figure in front?
^q3prdx
Moving a head by the distance between eyes and nose sounds like a local adjustment. It affects a remarkable number of people in this company. A little extra height gives a man behind the bearers a clear view of Christ. It also opens up the question of how far back he can be standing in a box so shallow that the people in front are practically on the moulding. Try following his body down to the feet that would establish his position. Another man’s expensive clothes have intervened.
Here we get a little closer to the business of running a workshop. A useful pattern for a mourner could settle the fall of an eyelid or the tension at a mouth. It would leave open the exact height at which that mouth could appear between two heads already occupying the board. Infrared examination recovers a stage in the negotiation. It would take a different sort of evidence to tell us who held the brush on each occasion.
#The owner of a chapel and the man in a picture
At the left of the central panel of the Columba Altarpiece a kneeling man has almost disappeared behind Joseph. In Munich’s image find the strip of dark clothing beyond the red mantle. The visitor whose identity we would most like to know has been given less space than the sleeve of a king.
The painting was in the Lady Chapel of Saint Columba in Cologne. Johann Rinck had the chapel built between 1458 and 1464. The Alte Pinakothek dates the painting about 1455 and doubts that Rinck is the man represented. A round date for a painting has some give in it. Even so, a chapel, the man who paid for building work and a painted worshipper make three distinct starting points for an enquiry into how a Brussels painter found business in Cologne.
^q3rogx
A more certain relationship joins the buildings in the picture. The temple visible from outside on the centre panel becomes an interior in the Presentation on the right. Someone planning the set could take the visitor round a corner without asking them to move. Compare this with the decision in Antwerp to carry a single church across three panels. A workshop selling large altarpieces could offer very different experiences of a building to people standing still in front of one.
!13_6
^q3sa`)
 extend("a19",`#Two men called Jan
In 1479 a brother of Saint John’s Hospital in Bruges took care to leave both his usual name and an alternative name on the frame of his triptych. Jan Floreins, also called Van der Rijst, had caused the work to be made. There was room at the end to name the other Jan, the painter we call Hans Memling. The two men emerge from the inscription with unusually clear responsibilities. How much of the design was settled between them remains a much livelier question.
^q3memx
Look at the hospital’s detail of the Adoration. At the extreme left a man dressed in black has set an open book on a low brick wall. A king in a splendid light collar has got in ahead of him. The two faces are near enough to make the difference in their attention legible. The king has his business with the child. The reader can contemplate the whole encounter. Memling has solved the problem of including a hospital brother in an audience of kings by giving him a little of the spectator’s privilege.
Turn the wings in your mind. Joseph holds a candle at the birth on one side and carries birds to the temple on the other. Close them and the Baptist with his lamb appears opposite Veronica with the cloth bearing Christ’s face. For a man whose own name and the name of his house both recalled John, the closed picture had a particular intimacy. What had the two Jans agreed should be visible on an ordinary day?
^q3memx
#A building that could be carried
A decade later the same institution had a very different use for a painter. On Ursula’s feast, 21 October, a little gilded building could be brought out for people to see. It housed relics attributed to several saints. On its long sides the story of Ursula and her companions unfolded in stages. The painter had to reckon with a possibility foreign to most altarpieces. On a procession the building itself might pass the spectator.
^q3memB
Open the three-dimensional model supplied by Musea Brugge. Settle on one long side and turn the shrine slowly until the far end begins to come into view. At what angle do you lose the ability to follow a story through a succession of compartments? What remains identifiable for longest, a sail, a face, a gilded upright or a patch of red?
The roof has its own audience. Music-making angels occupy small roundels there. Larger ones accommodate a coronation and a company of virgins. Small figures stand at the corners. To see the full programme from a single position would take a spectator with considerable powers of levitation. The model lets a reader enjoy precisely those powers. Bring the viewpoint back down to the height of somebody standing beside a moving crowd.
^q3urb
Memling’s career in the hospital can look extraordinarily consistent if we compile a list of religious subjects ordered by members of one community. A named brother at a low wall and a company of people awaiting the passage of a shrine give a better idea of his range. In one job he made room for a particular spectator inside the scene. In another he had to make provision for people who might see only a few seconds of his work.`)
})()
