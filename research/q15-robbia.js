// Separate biography and object records. No photo is cached for the three source-only entries.
;(()=>{
 const luca=[
  [
    "Giancarlo Gentilini · Luca, Dizionario Biografico degli Italiani (Italian)",
    "https://www.treccani.it/enciclopedia/luca-della-robbia_%28Dizionario-Biografico%29/"
  ],
  [
    "Opera del Duomo · The organ gallery and its reconstruction",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie/8629/luca-della-robbia-cantoria"
  ],
  [
    "Photograph · Tambourines and dance, Opera del Duomo",
    "https://commons.wikimedia.org/wiki/File%3ACantoria_by_Luca_della_Robbia_OPA_Florence.jpg"
  ],
  [
    "Allan Marquand · Luca della Robbia, door contract, document 5, pp. 196–198 (Latin and Italian)",
    "https://upload.wikimedia.org/wikipedia/commons/f/f7/Luca_della_Robbia_%28IA_lucadellarobbia00marq_0%29.pdf#page=240"
  ],
  [
    "Opera del Duomo · The two galleries, with photographs (Italian)",
    "https://duomo.firenze.it/it/opera-magazine/post/4647/le-cantorie-di-luca-della-robbia-e-donatello-due-capolavori-assoluti-del-rinascimento-fiorentino_"
  ],
  [
    "Web Gallery of Art · The sacristy doorway and the Resurrection",
    "https://www.wga.hu/html/r/robbia/luca/duomo/index.html"
  ],
  [
    "The Met · Madonna and Child in a niche · 67.55.98",
    "https://www.metmuseum.org/art/collection/search/204722"
  ],
  [
    "The Met · Madonna and Child with Scroll · 14.40.685",
    "https://www.metmuseum.org/art/collection/search/192725"
  ],
  [
    "National Gallery of Art · Modelling and firing in the Della Robbia workshop",
    "https://www.nga.gov/press/first-us-exhibition-della-robbia-sculptures-travels-national-gallery-art-washington"
  ],
  [
    "Sailko · Photograph of the panel identified as Augustine",
    "https://commons.wikimedia.org/wiki/File%3ALuca_della_robbia%2C_michelozzo%2C_maso_di_bartolomeo_e_altri%2C_porte_della_sagrestia_delle_messe%2C_1445-77%2C_17_agostino.jpg"
  ],
  [
    "Marquand · Later stages of the bronze door, pp. 199–200",
    "https://upload.wikimedia.org/wikipedia/commons/f/f7/Luca_della_Robbia_%28IA_lucadellarobbia00marq_0%29.pdf#page=243"
  ],
  [
    "Opera del Duomo · Bronze door, catalogue 7009 (Italian)",
    "https://catalogo.duomo.firenze.it/operedarte/7009"
  ],
  [
    "Giancarlo Gentilini · Andrea, Dizionario Biografico degli Italiani (Italian)",
    "https://www.treccani.it/enciclopedia/andrea-della-robbia_%28Dizionario-Biografico%29/"
  ],
  [
    "Allan Marquand · Luca della Robbia, family documents 8–9, tax and testament, pp. xxxvii–xxxviii (Italian and Latin)",
    "https://upload.wikimedia.org/wikipedia/commons/f/f7/Luca_della_Robbia_%28IA_lucadellarobbia00marq_0%29.pdf#page=41"
  ],
  [
    "Gerardo Doti · Michelozzo and the date of the sacristy contract (Italian)",
    "https://www.treccani.it/enciclopedia/michelozzo-michelozzi_%28Dizionario-Biografico%29/"
  ],
  [
    "Yair Haklai · Photograph of the reconstructed organ gallery",
    "https://commons.wikimedia.org/wiki/File%3ACantoria_by_Luca_della_Robbia-Museo_dell%27Opera_del_Duomo_%28Florence%29.jpg"
  ],
  ["Margaret Haines · Documentation on the Gates of Paradise (2007), p. 84 and n. 15, the 1427 tax declaration","https://www.academia.edu/40188535/Documentation_on_the_Gates_of_Paradise_Through_a_Glass_Darkly"]
]
 const andrea=[
  [
    "Giancarlo Gentilini · Andrea, Dizionario Biografico degli Italiani (Italian)",
    "https://www.treccani.it/enciclopedia/andrea-della-robbia_%28Dizionario-Biografico%29/"
  ],
  [
    "Allan Marquand · Luca della Robbia, family documents 8–9, tax and testament, pp. xxxvii–xxxviii (Italian and Latin)",
    "https://upload.wikimedia.org/wikipedia/commons/f/f7/Luca_della_Robbia_%28IA_lucadellarobbia00marq_0%29.pdf#page=41"
  ],
  [
    "The Met · Virgin Adoring the Christ Child · 65.181.23",
    "https://www.metmuseum.org/art/collection/search/204566"
  ],
  [
    "The Met · Virgin Adoring the Christ Child · 39.186.2",
    "https://www.metmuseum.org/art/collection/search/198564"
  ],
  [
    "The Met · Prudence · 21.116",
    "https://www.metmuseum.org/art/collection/search/194838"
  ],
  [
    "The Met · Saint Michael the Archangel · 60.127.2",
    "https://www.metmuseum.org/art/collection/search/202499"
  ],
  [
    "Opificio delle Pietre Dure · The Innocenti roundels, construction, condition and treatment (Italian)",
    "https://opificiodellepietredure.cultura.gov.it/attivita/andrea-della-robbia-tondi-con-putti-1487-ospedale-degli-innocenti-firenze/"
  ],
  [
    "The Met · Workshop of Andrea, Madonna and Child · 49.7.62",
    "https://www.metmuseum.org/art/collection/search/200557"
  ],
  [
    "Allan Marquand · Andrea della Robbia and his atelier, vol. I, documents 67–69, division and revocation (Latin, doc. 69 starts on PDF 68)",
    "https://upload.wikimedia.org/wikipedia/commons/f/ff/Andrea_della_Robbia_and_his_atelier_%28IA_andreadellarobbi01marq%29.pdf#page=64"
  ],
  ["Rufus G. Mather · Unpublished Documents Relating to the Will of Andrea Della Robbia, American Journal of Archaeology 24 (1920), p. 145, doc. 4 (PDF 31)","https://archive.org/download/sim_american-journal-of-archaeology_1920_24_2/sim_american-journal-of-archaeology_1920_24_2.pdf#page=31"]
]
 registerArtist(172,'Luca della Robbia','1399/1400–1482','Florence','Italy','Luca_della_Robbia',
 [['1427','A goldsmith’s tax declaration describes him as working on the Baptistery doors.'],['1431–38','From buying marble to installing the organ gallery.'],['1442','The Opera orders a glazed Resurrection.'],['1446','Contracts for the sacristy door with Michelozzo and Maso. Buys a house with his brother Marco.'],['1464','Takes responsibility for the bronze reliefs.'],['1471','Accounts for the value of teaching Andrea in his will.'],['1482','Dies in Florence.']],
 [
  [
    "Madonna and Child in a niche (Bliss Madonna)",
    1460,
    "c. 1460",
    "Glazed terracotta with gilt and painted details",
    "The Metropolitan Museum of Art, New York · 67.55.98",
    "robbia-204722",
    [
      1351,
      1450
    ],
    null,
    "47.3 × 38.7 × 8.9 cm. The arms suggest a marriage. A particular wedding has yet to be identified.",
    "https://www.metmuseum.org/art/collection/search/204722",
    "The Metropolitan Museum of Art · 67.55.98 · Bequest of Susan Dwight Bliss, 1966 · CC0 1.0 · resized"
  ],
  [
    "Cantoria · Gallery for the cathedral organ",
    1438,
    "1431–38",
    "Marble · reconstructed architectural setting",
    "Museo dell’Opera del Duomo, Florence",
    "",
    null,
    null,
    "328 × 560 cm. Ten reliefs. Part of the framing is a reconstruction.",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie/8629/luca-della-robbia-cantoria",
    "View at source"
  ],
  [
    "North sacristy door · Luca, Michelozzo, Maso and collaborators",
    1466,
    "1437–74 in the Opera catalogue · installation reported in 1475",
    "Bronze · two leaves",
    "Santa Maria del Fiore, Florence",
    "",
    null,
    null,
    "433 × 288 cm. The first commission went to Donatello. The group agreement dates to February 1446 in modern reckoning. Individual attributions vary.",
    "https://catalogo.duomo.firenze.it/operedarte/7009",
    "View at source"
  ],
  [
    "Madonna and Child with Scroll",
    1455,
    "c. 1455",
    "Glazed terracotta",
    "The Metropolitan Museum of Art, New York · 14.40.685",
    "robbia-192725",
    [
      1088,
      1450
    ],
    null,
    "The Met lists 79.4 cm and a separate 108.6 × 71.4 cm measurement. Their respective limits are unclear. A placement over a doorway has been suggested.",
    "https://www.metmuseum.org/art/collection/search/192725",
    "The Metropolitan Museum of Art · 14.40.685 · Bequest of Benjamin Altman, 1913 · CC0 1.0 · resized"
  ]
],luca,
 ['A cathedral door promised in three years took the working lives of several sculptors to finish.',
 'Follow Luca through three jobs at a single doorway in Florence, then look at a building small enough to put on a shelf.',
 'The marble gallery and the bronze door open at source. The two glazed Madonnas can be enlarged here.'],
 `#A model changes hands
When the cathedral authorities in Florence engaged three sculptors to make a bronze door, one of the things they wanted from the artists was an object that already existed. A model was in the possession of Michelozzo and his partners. It was to be kept in the room where the cathedral officers met. In any subsequent discussion of a variation, both sides would have something to point to. One of the partners, Luca della Robbia, lived long enough to see a door in place which differed in several important respects from the one described in the agreement.
^cat172_3
A model could perform quite a different service in Luca’s working life. It could be the means by which a mother inclined her head to touch her child’s in more than one Florentine household. The survival of closely related reliefs makes it possible to ask where a second performance began to differ from the first. For six years in his early career he had been making ten very different groups of figures carry out variations on a single instruction from the Psalms. Praise the Lord.
^cat172_6
^cat172_1
#A sculptor before registration
Luca was the third son of Simone di Marco and Margherita. He was probably born in Florence, between July 1399 and July 1400. Near the hospital of Santa Maria Nuova his father had shared a house with two brothers. A tempting explanation of the family name takes us to the dyers. Robbia is madder, the source of a red dye. The trade connection is easier to establish than the derivation. Two of Luca’s uncles belonged to the wool guild. In 1427 he and his brothers belonged to it too. Marco kept a wool business. Giovanni was a notary.
^cat172_0
Luca was already working as a sculptor when he began to figure in the records of his profession. On 10 September 1432 he enrolled as one in the guild of masters of stone and wood. He had already been buying marble for a major independent undertaking in October of the previous year. And a goldsmith’s tax declaration from 1427 identifies him as working on the Baptistery doors. Haines notes that the credits in the cited shop account may refer to earlier work, although she considers the early years of the east doors most likely. Take registration as the beginning of his career and we lose the better part of what we actually know of his formation.
^cat172_0
^cat172_16
Moving the beginning of Luca’s career back another decade on the strength of a supposed apprenticeship raises problems of its own. Vasari gives him a named goldsmith as master, Leonardo di ser Giovanni, and an adventure in Rimini at about fifteen, making reliefs for Sigismondo Malatesta. The lives of the people concerned do not fit that timetable. A later writer can have a very good idea of the skills useful to a young relief sculptor without knowing where this particular boy acquired them. Even the reference to Ghiberti attests collaboration more readily than instruction. We cannot go round the east doors picking out passages to illustrate Luca’s youth with any confidence.
^cat172_0
#What a singer does between notes
!172_2
The marble was for the gallery of the principal organ of Santa Maria del Fiore. To judge the height of the sculpture, imagine passing through the great doorway on your way out of the sacristy of the Masses. Above that, in due course, comes a semicircular relief of the Resurrection. Higher still, great stone brackets carry a floor out into the church. Four groups of figures fit in the intervals between the brackets. Another six, including the two at the ends, form part of the parapet. When the gallery went up in the spring of 1438, the Resurrection was still to come.
^cat172_15
^cat172_1
^cat172_0
The words of Psalm 150 run in bands along the gallery. Read along a line of capitals and the action keeps starting afresh. Praise him with one kind of instrument, praise him with another. The small columns which divide up the parapet make good visual equivalents for the repeated imperative. But a sculptor has a problem a singer escapes. A mouth open in song will stay open for several hundred years. How do we see the taking of breath and the coming in together that make a group of people a choir?
At the back of the tambourine relief, faces of much the same size appear at much the same height. An instrument held nearly edge on comes across in front of one of them. Further along, a second player tips the skin of a drum towards us. We can see much more of the circle and a hand poised to strike. The two discs help us to read the interval between actions. So do the dancers below them. A foot comes off the ground behind one child’s body while the other child lifts a knee in front. Try to stand like either of them and remain there.
^cat172_2
The most improbable passage lies between the dancers’ bellies. There is enough room to see a fall of cloth belonging to somebody behind. Across it pass the arms and clasped hands which make the dancers dependent on one another for their balance. The narrow upright strip of drapery makes the swing away to either side look quite reckless. Luca has made the stillest person in the group indispensable to the effect of a dance.
The cathedral museum offers a productive contrast between Luca’s separate, lucid groups and the rush of bodies behind the columns of Donatello’s companion gallery. Much depends on the distance at which we accept it. Walk towards Luca and the little panel just examined begins to look almost too full to hold its occupants. Approach Donatello and the column that breaks up a running figure gives you a very exact measure of how far that figure has got. Parts of Luca’s gallery came down in 1688. Some of the architectural setting of the parapet we now use to judge his sense of order had to be supplied in reconstruction.
^cat172_4
^cat172_1
It took most of the years from 1432 to 1438 to make the gallery. A valuation of August 1434 helps Giancarlo Gentilini suggest an order of execution, beginning with the ends and possibly two of the central panels above. The more animated groups belong later in his reconstruction and attracted better pay. The children dancing on the Prato pulpit were attracting attention in 1434. The suggestion that Luca learnt something from Donatello as the work went on has the considerable merit of allowing a sculptor to change his mind in the course of a commission. The valuation cannot tell us what he saw in Prato, or even whether he went.
^cat172_0
#An experiment in full public view
Back at the doorway of the sacristy of the Masses in Florence, the authorities were willing to try another material. On 21 July 1442 they commissioned the Resurrection on the evidence of a design for the whole and a sample of the proposed technique. In January 1444 it was in position. A sample of glaze might answer a question quite beyond the powers of a drawing. What would happen to the light as it crossed the edge of a fold? The change from a patch of white to a much brighter, travelling point on its surface can be considerable when the spectator walks past. A photograph shows how much white there is and where it falls. To see the highlight travel you have to move.
^cat172_0
^cat172_5
The image had to survive a succession of quite different hazards before anyone could see it there. Clay could be built up where a block of stone would have to be cut away. It would also shrink as it dried. Large compositions could be made in sections for firing. The sculptor had to anticipate where they would meet again and what the application and firing of a glassy coating would do to the detail of the modelling. A sample which came safely through a kiln gave very partial assurance about what would happen to a group spread across the head of a door. The order for an Ascension for the other sacristy in 1446 gives us a better indication of how the patrons judged the result.
^cat172_8
^cat172_0
#Three years to make a door
!172_3
In 1437 Donatello had undertaken doors for both sacristies. Very little had come of it. By July 1445 Luca had an invitation to work with Michelozzo on one. Maso di Bartolomeo, experienced in casting and already a business associate of Michelozzo, joined them. On printed page 196 of Marquand’s book the three men appear together in an entry dated 24 December 1445, immediately above the formal contract. Doti’s life of Michelozzo gives 1445 for the formal agreement. Gentilini’s life of Luca gives 1446. Allan Marquand’s transcription prints the date as 28 February 1445 and supplies the equivalent 1446. In Florence the year turned on 25 March. A February which came after July 1445 could still belong to 1445. Counting from January puts the agreement in 1446.
^cat172_14
^cat172_3
^cat172_0
On the next page the official Latin gives way to Italian as we come to the specification in Michelozzo’s hand. It starts from a severe constraint. The opening determines the height and breadth. Two leaves, five compartments apiece, double frames. Between the mouldings the officers have a choice of gold and silver together or silver alone for the damascene work. Each principal figure is to sit in a little architectural shrine, with an angel standing to either side. Even the people going out through the other side of the door have been considered. They get the pattern of the frames without the figures.
^cat172_3
There were to be 1,100 gold florins for skill and labour. The authorities would supply metal. They were to advance 250 florins and then provide 25 a month. Some of the extra ornament visible on the model in the meeting room fell outside the agreed price. Whoever held office at the relevant time would have to decide how much more it was worth. Even with words and an object side by side it was possible to agree to make a door without knowing its final cost. These are terms offered to a group of men with expenses to meet. To divide 1,100 by three and call the result Luca’s earnings would be hazardous.
^cat172_3
~172_3/8_7
Set one of the compartments beside Ghiberti’s Flagellation. The border of the earlier bronze bends in and out, making little reserves of space into which a head or an elbow can go. Here there is a remarkably long stretch of level ground. In the compartment usually identified as Augustine’s one angel stoops over a book and the other stands almost upright. The little building stipulated for him has gone. The great spread of drapery over his knees gives him a base, and the two wings rising behind his attendants mark the limits of his space. The sculptor has obtained something very like the shelter of a niche with two more people.
^cat172_9
^cat172_5
The damascene decoration too fell away. The three years allowed for the work went by many times over. Michelozzo and Maso received payment for frames cast in 1446. Maso died in 1457. His brother Giovanni was still fitting and cleaning up the metalwork in the early 1460s. With Michelozzo away, a fresh agreement of 4 August 1464 named Luca alone for the reliefs. There is a sting in the preamble. Of the four hundred florins or more mentioned there as having gone to the three men, Michelozzo and Maso had received the money and Luca had had nothing. This is the officers’ account of that particular payment. It says little about any private arrangements between partners. The new price to Luca for finishing the job was seven hundred florins. Adding it to the old price as though the first bargain had been carried out would count some of the work twice.
^cat172_10
Even that change to a single contractor can mislead the eye. Pasquino da Montepulciano assisted with casting between 1465 and 1467. There was still the laborious finishing of the cast surfaces to do.
^cat172_10
^cat172_0
The Opera’s catalogue dates the enterprise from 1437 to 1474. Under number 16 on printed page 200 Marquand cites Milanesi for completion on 27 June 1474. This is a reference to another scholar, quite different from the long transcription above it. Gentilini, following Margaret Haines, puts installation in December 1475. Completion in a workshop and hanging a door are quite separable events. Whether that accounts for the precise difference here remains open. Look up from the door to the coloured lunette. The apparent advance from traditional bronze to experimental glazed clay has been turned on its head. The experiment had been there for a generation by the time the bronze arrived.
^cat172_11
^cat172_10
^cat172_0
#A building small enough to carry
!172_1
The Madonna once owned by the Bliss family stands less than half a metre high, architecture included. A series of ribs runs up the back of the recess and bends over the two heads. Follow the lines down at either edge. They end at the narrow ledge on which a boy has contrived to get a foot down. He needs almost all the space between ledge and arch to stand, whereas we see only part of his mother’s body. Two people of vastly different sizes can accordingly look out of one small opening almost cheek to cheek.
The child’s arm crosses the woman’s throat and his fingers catch the edge of her veil. Below, her hand reaches around his hip. Between these two grips the stiff little upright of his body appears almost independent of her. The niche makes it possible to imagine what might happen if she let go. The ledge looks desperately narrow. A mother’s care has become a question of the depth of a shelf.
^cat172_6
The Met identifies the coats of arms of the Bartorelli and Baldi families in the corners. A marriage would make excellent sense of the two devices on a single piece of household sculpture. The occasion has yet to be identified. Another version in Boston may have come from the same mould, with differences in the treatment of the mantle. A member of a second family could have precisely this exchange of embraces under another coat of arms. Even the name of the maker has changed in accounts of the New York relief. It was once given to Andrea, Luca’s nephew.
^cat172_6
!172_4
In the Madonna with the scroll, the child sits well out on the supporting arm. A band of writing descends in a curve beside it. The woman’s other arm, almost horizontal across the front, provides a broad counterweight to the dangling end. Strip away the architecture and the line of the forearm does much of the work of a sill. The Met suggests a position above a doorway. Seen from below, the underside of that hand and the sweep of the band would have been particularly conspicuous. We have a plausible destination of a kind, without an address.
^cat172_7
#What an uncle could leave
In August 1446, in the year of the great bronze contract, Luca and his brother Marco bought a house in Via Guelfa with a court, a loggia, a well and a garden. A later generation’s arrangements for a kiln there are sometimes easier to picture than the life of the original purchasers. After Marco died in 1448 Luca had a further responsibility to his brother’s household. One of the boys was Andrea.
^cat172_0
^cat172_12
In a tax declaration of 1470 Andrea reported that his uncle claimed a considerable sum from him. If he owed it, little would remain to him. In February 1471 Luca made a will which put quite another valuation on what had passed between them. He had taught Andrea an art from which the young man was already earning, enough to provide for his family in time to come. He had taught Andrea’s brother Simone nothing. Simone was to be his principal heir. An education could be entered on the other side of the account from a house.
^cat172_13
The conditional in Andrea’s declaration matters. We have neither a settlement of the debt nor a reliable measure of affection between the two men. What Luca offers us is an unusually explicit account of what he thought the transmission of a craft was worth. He died in February 1482. The liberty to do something quite different with a model of a mother and child was one part of the inheritance that his pupil had long since exercised.
~172_1/173_1
^cat172_0`.split('\n'),
 ['t9','t10'],['The door as a frame','Follow the contours of a quatrefoil and a square. How much of the setting does each sculptor have to build inside it?','8_7','172_3'])
 registerArtist(173,'Andrea della Robbia','1435–1525','Florence','Italy','Andrea_della_Robbia',
 [['1445','Carries a loan from Luca to Maso di Bartolomeo.'],['1455','Receives an order for a Madonna from Bartolomeo Serragli.'],['1465','Marries Giovanna Paoli.'],['1481','Recorded at La Verna.'],['1487','Ten infants for the Innocenti.'],['1498','Sanctioned for support of Savonarola.'],['1522–24','Plans, revises and revokes a division of the family property.'],['1525','Dies in Florence.']],
 [
  [
    "Virgin Adoring the Christ Child · Lehman relief",
    1470,
    "c. 1470",
    "Glazed terracotta",
    "The Metropolitan Museum of Art, New York · 65.181.23",
    "robbia-204566",
    [
      1053,
      1450
    ],
    null,
    "74.9 × 51 × 12.7 cm without frame. Probably modelled by Andrea himself.",
    "https://www.metmuseum.org/art/collection/search/204566",
    "The Metropolitan Museum of Art · 65.181.23 · Bequest of Adele L. Lehman, in memory of Arthur Lehman, 1965 · CC0 1.0 · resized"
  ],
  [
    "Prudence",
    1475,
    "c. 1475",
    "Glazed terracotta",
    "The Metropolitan Museum of Art, New York · 21.116",
    "robbia-194838",
    [
      1428,
      1450
    ],
    null,
    "164.5 cm across. Previously attributed to Luca. Original setting unknown.",
    "https://www.metmuseum.org/art/collection/search/194838",
    "The Metropolitan Museum of Art · 21.116 · Purchase, Joseph Pulitzer Bequest, 1921 · CC0 1.0 · resized"
  ],
  [
    "Swaddled children · Ten roundels",
    1487,
    "1487",
    "Glazed terracotta",
    "Ospedale degli Innocenti and Museo degli Innocenti, Florence",
    "",
    null,
    null,
    "Ten originals, of which two are in the museum. Use the conservation photographs of number 6.",
    "https://opificiodellepietredure.cultura.gov.it/attivita/andrea-della-robbia-tondi-con-putti-1487-ospedale-degli-innocenti-firenze/",
    "View at source"
  ],
  [
    "Saint Michael the Archangel",
    1475,
    "c. 1475",
    "Glazed terracotta",
    "The Metropolitan Museum of Art, New York · 60.127.2",
    "robbia-202499",
    [
      1450,
      949
    ],
    null,
    "79.1 × 157.2 cm. Made for a church façade in Faenza.",
    "https://www.metmuseum.org/art/collection/search/202499",
    "The Metropolitan Museum of Art · 60.127.2 · Harris Brisbane Dick Fund, 1960 · CC0 1.0 · resized"
  ],
  [
    "Virgin Adoring the Christ Child · Pratt relief",
    1480,
    "After 1479",
    "Relief: glazed terracotta; frame: gilt wood (not original)",
    "The Metropolitan Museum of Art, New York · 39.186.2",
    "robbia-198564",
    [
      1008,
      1450
    ],
    null,
    "91.4 × 47 cm. The Met photograph is monochrome and includes a replacement frame.",
    "https://www.metmuseum.org/art/collection/search/198564",
    "The Metropolitan Museum of Art · 39.186.2 · Bequest of George D. Pratt, 1935 · CC0 1.0 · resized"
  ],
  [
    "Madonna and Child · Workshop of Andrea della Robbia",
    1485,
    "c. 1480–90",
    "Relief: glazed terracotta; frame: wood, polychromed and gilt",
    "The Metropolitan Museum of Art, New York · 49.7.62",
    "robbia-200557",
    [
      1450,
      1450
    ],
    null,
    "Diameter 54.6 cm. Workshop attribution. This view shows the roundel without its wooden frame.",
    "https://www.metmuseum.org/art/collection/search/200557",
    "The Metropolitan Museum of Art · 49.7.62 · The Jules Bache Collection, 1949 · CC0 1.0 · resized"
  ]
],andrea,
 ['How do you deliver an altarpiece in hundreds of pieces to a chapel on a mountain?',
 'A Florentine sculptor made repetition the occasion for an extraordinary variety of gestures. A pair of misplaced patches of glaze lets us into his workshop.',
 'Use the conservation photographs for the Innocenti. The last Madonna is catalogued as workshop production.'],
 `#The boy with the money
On 21 August 1445 a boy of nine took some money to the bronze founder Maso di Bartolomeo. A carrier had come from Urbino and needed paying. The loan came from Luca della Robbia and the boy was his nephew Andrea. In time Andrea would have considerable need of the services of carriers. He would have to get a very large number of fragile things to the right place in the right order.
^cat173_0
He had been born in Florence on 20 October 1435, the fourth child of Marco di Simone, a partner in a wool business, and Antonia. His mother died in 1444. In 1446 Marco and Luca bought a house together in Via Guelfa. By the end of 1448 Marco too was dead. Andrea was thirteen and the eldest surviving boy in a substantial household. His uncle, an established sculptor in marble with a new line of work in glazed clay, taught him his trade. We know this on unusually good authority. Luca explained in his will why he considered that he had already made ample provision for Andrea.
^cat173_1
^cat173_0
The errand tells us how much an adult could already trust Andrea to do. It would be lovely to know whether he was already allowed to press clay into a mould. The first independent order we can put a date to gives us an almost exactly opposite difficulty. On 25 September 1455 the dealer Bartolomeo Serragli commissioned a Madonna from Andrea. We know which young man he approached. We should be hard put to recognise the object. Giovanni di Cosimo de’ Medici’s villa at Fiesole is an attractive but unconfirmed suggestion for its destination. A great deal of the young sculptor’s production must still shelter under the name of his uncle’s shop.
^cat173_0
#The distance between two hands
!173_1
In one of the small arched reliefs intended to be used at home a baby has been put down in the grass. The ground rises quite steeply to carry his head. Behind him a lily grows so tall that the tip of one of its flowers almost touches his mother’s forehead. At first glance she seems to be in the act of stooping to pick him up. Look again at her hands. The palms meet and her fingers point upwards. For the time being he is quite on his own.
~173_1/172_1
In Luca’s Madonna in a niche the child has got hold of his mother’s neck. Here he has to make do with his own hands, brought close to his mouth. There is a stretch of blue between the lily and the folds of her dress where a supporting arm could so easily have gone. By changing what the hands do, Andrea has given the mother and the person in front of the relief the same occupation. Both are at liberty to adore the child. Only one of them can see the winged heads which have assembled overhead.
^cat173_2
Follow the white from the child’s feet up the long illuminated ridge of the Virgin’s bent leg. Higher up it splits into a multitude of much shorter lines in the material gathered at her wrists. By the time we get to the little heads the white is breaking into separate islands, with brilliant blue showing through in small irregular patches. The passage from earth to heaven can be made without introducing a single cloud as a boundary. A household image which might be described from memory as white on blue depends a good deal on the dark green mound which gets the journey started.
!173_5
The Met dates the Lehman Adoration to about 1470 and tentatively assigns its actual making to Andrea on the strength of the unusual composition and his habit of reworking a model. Put beside it the taller, narrower Adoration which the museum connects with the Brizi relief at La Verna of 1479. Now the child’s head comes right up against the inner edge of the arch at the left. Above the kneeling woman a much more compact gathering fills the available space. The words running over the arch make a second frame within the later wooden one. A buyer could have much the same subject and a very different balance between the child below and the apparition above.
^cat173_3
The advantages of offering buyers a choice of formats are easy to imagine. It is much harder to establish that these two versions came out of the same mould. Repetition of a devotional subject, reuse of a design and reuse of a piece of workshop equipment are three different propositions. Even the rarity of the first arrangement among surviving examples leaves open the possibility of an assistant’s hand in the production of this one.
^cat173_2
#Who ran the shop?
In 1465 Andrea married Giovanna Paoli, known in the family as Nannina. They had twelve children. At least five took part in their father’s business. Gentilini judges that by about 1470 Andrea was effectively managing the Via Guelfa workshop. The clues lie in the scale and character of production and the financial dealings between Andrea and his uncle Luca. On what day could anyone have taken down Luca’s sign and put up Andrea’s?
^cat173_0
A dealer could place an order directly with Andrea in 1455. His registration as a carver in the guild of masters of stone and wood came on 16 December 1458. When it came to the inheritance, Andrea’s training gave his brother Simone an advantage. Luca, who had given Simone no such start in life, made him his principal heir. It took transactions in 1482 and 1485, after Luca’s death, for Simone’s share in the premises to pass to Andrea. The right to take a commission and the right to dispose of the building in which it was made were separated by the better part of a working life.
^cat173_1
^cat173_0
#The woman who looks both ways
!173_2
One of the most ambitious statements of Andrea’s independence was for a long time given to Luca. Prudence is more than a metre and a half across. She has taken a mirror up to the level of her eyes and turns to examine it. What could she see if she looked a little further round? At the back of her head, looking the other way, is the face of an elderly man. The crown between the two is disconcertingly bare. There is nowhere for the transition from one sex and age to another to hide.
The snake gives an excellent demonstration of what this body has to accommodate. Follow the green curve from down by the water, over the light fabric and through the steadying hand. There is quite enough going on already to make it difficult to distinguish one more fold in a white dress. The green allows the animal to keep a continuous course even where it crosses the deepest gathering of the drapery. The same colour recurs in the heavy garland at the edge. At a distance we can pick out the attribute by the colour of the surrounding leaves.
^cat173_4
There was a precedent in Florence at San Miniato al Monte. In the chapel of the Cardinal of Portugal, Luca had set four virtues around the Holy Spirit in the ceiling. His Prudence, facing the other way, has wings. Hair grows quite persuasively from the young head into the old man’s beard. The Met catalogue accepts that Andrea worked here with Luca. Gentilini is more cautious about his participation. Either way the distinction between the hair and the expanse of bare scalp makes a particularly good test of the relationship. The younger man’s version makes it much more difficult to escape the physical oddity of being able to look ahead and behind at once.
^cat173_4
^cat173_0
In 1980 John Pope-Hennessy argued for Andrea as the author of the New York roundel. Little wrinkles in the sleeves and the accumulation of layers of dress are among the clues discussed in the catalogue. A proposed home for it in Brunelleschi’s Pazzi Chapel also lost favour. It takes some imagination to fit this extraordinary harvest of fruit and fir cones into the sober stone surrounds there. Three other virtues, Faith, Temperance and Justice, have a claim to belong with Prudence. Try to put them back on a ceiling like the one at San Miniato and another problem arises. Faith has taken the place one would expect Fortitude to occupy in a set of the four cardinal virtues. How much of a larger scheme might we be missing?
^cat173_4
#A church entrance and a mountain road
!173_4
In a semicircle made for a church in Faenza the distance between the tips of an angel’s wings is almost exactly the distance between the ends of the moulding over a doorway. Above, the curls of Saint Michael come forward of that moulding. Below, a pair of scales hangs free of the feathers. There is very little room for movement in the great white fan of the wings. A shift as small as the tilt of the bar of the balance consequently becomes an event.
This is a peculiarly appropriate place to weigh souls. Somebody passing through the entrance has a brief opportunity to look up into the pans. The little figure in one of them is a very different order of creature from the calm youth with the sword. Yet they occupy the same remarkably shallow depth above the visitor’s head. Michael, the patron saint of the church, meets each arrival with a demonstration of the powers of his office.
^cat173_5
An order for the Franciscans at La Verna involved a quite different negotiation with architecture. On 6 August 1481 Andrea can be placed at the mountain sanctuary. Gentilini suggests that he may have been there to supervise the installation of the Crucifixion commissioned by Tommaso degli Alessandri for the chapel of the Stigmata. He gives a height of six metres and a count of 720 pieces. Even allowing for considerable differences in the size of a piece, the figure changes one’s sense of what the patron was buying. There would have to be a way of telling a man on a scaffold which piece to ask for next.
^cat173_0
#Two pieces touch
!173_3
A clue to how the workshop solved this problem survives at the hospital of the Innocenti in Florence. The openings in the spandrels of the arcade were already there. Andrea supplied ten roundels of swaddled children in 1487. The conservation team at the Opificio delle Pietre Dure found marks scratched into the clay before firing to identify the pieces that belonged together. Here at least a work could leave the shop with part of the information needed to put it back together written on the work itself.
~173_3/7_6
^cat173_6
Take the child labelled 6 in the photographs of the dismantled reliefs. Light bands of wrapping angle down towards one hip and turn sharply back upwards. On either side a real division in the blue runs down towards the edge of the circle. The child seems to be pushing out against the two halves of the sky with the palms of its hands. Look at the photograph with the pieces apart. A break runs right down through the head. We cannot safely assume that every separation visible today began as a deliberate cut.
The workshop began with discs about four centimetres thick, applied moulded infants, hollowed the backs behind the children to even out the thickness and cut the work into sections. An accident allows us to follow the next operation. One piece of background lacks a patch of glaze. On another the corresponding patch has a double layer. The conservators deduce that the surfaces touched before firing and that the pieces of blue stood on edge in the kiln. That arrangement would save room. In the absence of the second patch, the first would be a very unpromising guide to workshop economy.
^cat173_6
A long walk across the square allows the same series of little white bodies to resolve into quite different gestures. The act of recognising an institution by its emblem becomes an encounter with a succession of individuals. Counting the children takes some care. Four more, in porcelain, joined the original ten when the front was extended in the nineteenth century. Following conservation, eight of Andrea’s went back on the façade and two into the museum.
^cat173_6
#The household divides
!173_6
The small circular Madonna which the Met assigns to the workshop takes us back to an embrace. Two winged heads fit into the shallow crescents left between the pair and the circumference. There is room for a remarkably elaborate exchange of hands at the centre. The catalogue stops short of naming the person who made them. Knowing the names of sons who worked with their father does very little to settle a question like that.
^cat173_7
Two of Andrea’s sons, Marco Giovanni and Francesco Iacopo, received the Dominican habit from Girolamo Savonarola at San Marco. Andrea himself had joined in testifying to the pope in support of the friar’s teaching. On 19 June 1498 he was among the Florentines formally admonished for their support. He lost eligibility for public office for two years. There is good evidence here of an allegiance which cost him something. We would be on very insecure ground if we read it back into the bowed head of a Virgin he had modelled a quarter of a century earlier.
^cat173_0
When Andrea came to divide the enlarged house in Via Guelfa between Giovanni Antonio, Luca Bartolomeo and Girolamo Domenico in 1522, an awkward question arose about a room by the kitchen. It contained a kiln and troughs. The arrangement would give Girolamo the room but require Giovanni to build a wall to make a passage two and a half braccia wide to the garden. In February 1523 Andrea changed his mind. Giovanni was to have the room intact, with a door through to the garden. Girolamo was to have a small room elsewhere. Even the position of a brick column by a path mattered to the settlement.
^cat173_8
In June 1524 Andrea revoked the will. Look at the opening line of document 69 in Marquand. The number twelve belongs to the indiction, a cycle used in dating documents. The day follows in words, die tertio, the third. Gentilini gives 12 June. Rufus G. Mather’s 1920 publication of the document gives 3 June, and Marquand cites that very page; the printed transcriptions are a single line of transmission rather than two independent witnesses. To settle the discrepancy we would need to check the notary’s register against the printed Latin. He died in Florence on 4 August 1525 and his funeral took place at San Marco. We cannot use those beautifully detailed provisions as a plan of the workshop the sons actually inherited. They tell us something almost as valuable. The family had learnt to break up an altarpiece six metres high and put it together again on a mountain. Yet even a second attempt to settle the use of a single room at home proved provisional.
^cat173_9
^cat173_8
^cat173_0`.split('\n'),
 ['t10'],['A lesson in clay','Andrea learnt his trade from his uncle. Compare where the weight of the child falls and what that leaves the mother free to do.','172_1'])
 for(const n of [172,173])A[n].reference=library.sources['cat'+n+'_0'][1]
 for(const [id,attribution] of [['172_2','Luca della Robbia'],['172_3','Luca della Robbia, Michelozzo, Maso di Bartolomeo and collaborators'],['173_3','Andrea della Robbia']]){
  Object.assign(W[id],{external:true,sourceType:'VIEW AT SOURCE',sourceNote:'Open the institutional record for photographs. Permission to reproduce them here has not been established.',attribution})
  delete W[id].path
  delete W[id].size
 }
 W['173_6'].attribution='Workshop of Andrea della Robbia'
 library.ties.push(
  {ids:['a172','a9'],group:4,type:'Facing organ galleries',text:'Does a dancer move more freely inside a separate panel or behind a row of columns? Allow for the reconstruction of the galleries.'},
  {ids:['a172','a171'],group:1,type:'Partners on the bronze door',text:'The 1446 contract names both men and Maso di Bartolomeo. A new agreement in 1464 gives Luca responsibility for the reliefs.'},
  {ids:['a173','a7'],group:4,type:'The circle above a column',text:'The circular openings in the arcade preceded the arrival of the swaddled children in 1487.',pics:['173_3','7_6']}
 )
})()
