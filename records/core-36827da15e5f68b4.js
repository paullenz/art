// research/pre1600-north-one.js
// Pre-1600 consolidation, package P1600-01. Extend existing pages without changing artist or work IDs.
;(()=>{
const refs={
  "r7Fish":["Albertina · Bruegel’s drawing of Big Fish Eat Little Fish, inv. 7875", "https://sammlungenonline.albertina.at/objects/28754/die-groen-fische-fressen-die-kleinen"],
  "r7Heller":["Dürer to Heller · shorter text in T. Sturge Moore, Albert Dürer (1905), search for July 24, 1509", "https://www.gutenberg.org/cache/epub/9837/pg9837-images.html"],
  "r7Goldsmith":["Albertina · Albrecht Dürer the Elder and the training of his son, pp. 7–8", "https://www.albertina.at/site/assets/files/3587/presskit_duerer.pdf#page=7"],

  p1600DStadel:['Städel Museum · Albrecht Dürer: biography and collection','https://sammlung.staedelmuseum.de/en/person/duerer-albrecht'],
  p1600DMorgan:['Morgan Library & Museum · Defining Beauty: Albrecht Dürer (2010)','https://www.themorgan.org/exhibitions/defining-beauty/Who-Was-Albrecht-D%C3%BCrer'],
  p1600DMet:['Jacob Wisse, Metropolitan Museum · Albrecht Dürer (1471–1528)','https://www.metmuseum.org/essays/albrecht-durer-1471-1528'],
  p1600DThyssen:['Museo Thyssen-Bornemisza · Albrecht Dürer','https://www.museothyssen.org/en/collection/artists/durer-albrecht'],
  p1600DApoc:['Met · Four Horsemen, 1498, 19.73.209','https://www.metmuseum.org/art/collection/search/336215'],
  p1600DAdam:['Met · Adam and Eve, 1504, 19.73.1 (different impression from curated plate)','https://www.metmuseum.org/art/collection/search/336222'],
  p1600DAdamOwn:['Met · Adam and Eve, 1504, 68.793.16 (curated impression)','https://www.metmuseum.org/art/collection/search/360385'],
  p1600DMel:['Met · Melencolia I, 1514, 43.106.1: interpretation and record','https://www.metmuseum.org/art/collection/search/336228'],
  p1600DMelAlt:['Met · Melencolia I, 1514, 19.73.85: alternative discussion','https://www.metmuseum.org/art/collection/search/360018'],
  p1600DProp:['National Library of Medicine · Vier Bücher von menschlicher Proportion (1528)','https://www.nlm.nih.gov/exhibition/historicalanatomies/durer_bio.html'],
  p1600DRhine:['Met · Dürer and Beyond: Central European Drawings, 1400–1700 (2012), catalogue','https://resources.metmuseum.org/resources/metpublications/pdf/Durer_and_Beyond_Central_European_Drawings_1400_1700.pdf'],
  p1600DBill:['Dürer to Jakob Heller, 24 July 1509, translation Cristina Neagu · Early Modern Letters Online','https://emlo-edit.bodleian.ox.ac.uk/culturesofknowledge/transcripts/durer/1049401_Durer_Heller_24071509_Neagu_transl_v3.pdf'],
  p1600DArt:['Minneapolis Institute of Art · Who was Albrecht Dürer?','https://www.khanacademy.org/humanities/art-history/renaissance-reformation/northern/durer/a/who-was-albrecht-drer'],
  p1600BLife:['Museum Mayer van den Bergh · A shadowy life: chronology and family','https://museummayervandenbergh.be/en/page/shadowy-life'],
  p1600BMet:['Jacob Wisse, Met · Pieter Bruegel the Elder (ca. 1525–1569)','https://www.metmuseum.org/essays/pieter-bruegel-the-elder-ca-1525-1569'],
  p1600BFine:['Royal Museums of Fine Arts of Belgium · Bruegel, biography and exhibition materials (2014), p. 4','https://fine-arts-museum.be/uploads/releases/files/20141204_pf_bruegel.pdf#page=4'],
  p1600BFish:['Met · Pieter van der Heyden after Bruegel, Big Fish Eat Little Fish (1557)','https://www.metmuseum.org/art/collection/search/338694'],
  p1600BHarvest:['Met · The Harvesters (1565), 19.164, catalogue and technical notes','https://www.metmuseum.org/art/collection/search/435809'],
  p1600BWinter:['Susan Anderson · CODART Canon: Hunters in the Snow (1565), GG 1838','https://canon.codart.nl/artwork/hunters-in-the-snow/'],
  p1600BBabel:['Kunsthistorisches Museum exhibition research · Two Towers of Babel compared','https://bruegel.at/en/the-tower-of-babel/'],
  p1600BBabelDetail:['Cäcilia Bischoff, KHM Picture Gallery guide (2010) · The Tower of Babel','https://artsandculture.google.com/asset/the-tower-of-babel-pieter-bruegel-the-elder/bAGKOdJfvfAhYQ'],
  p1600NPrint:['Wendy Thompson, Met · The Printed Image in the West: Woodcut','https://www.metmuseum.org/essays/the-printed-image-in-the-west-woodcut'],
  p1600NEtch:['Met · The Renaissance of Etching, exhibition galleries (2019–20)','https://www.metmuseum.org/exhibitions/listings/2019/renaissance-of-etching/exhibition-galleries'],
  p1600NRef:['Jacob Wisse, Met · The Reformation','https://www.metmuseum.org/it/essays/the-reformation'],
  p1600NSculpt:['Julien Chapuis, Met · Late Medieval German Sculpture','https://www.metmuseum.org/essays/late-medieval-german-sculpture-images-for-the-cult-and-for-private-devotion'],
  p1600NGrand:['Met · Grand Design: Pieter Coecke van Aelst and Renaissance Tapestry (2014)','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf'],
  p1600BWeek:['KHM · Bruegel exhibition dossier (2018), selected works and attributions','https://press.khm.at/fileadmin/content/KHM/Presse/2018/Bruegel/PT_Bruegel_E.pdf']
}
Object.assign(library.sources,refs)
function extend(id,keys,lines){
 const ch=library.chapters[id]
 ch.lines=[...lines,...ch.lines]
 ch.refs=[...new Set([...ch.refs,...keys])]
}
extend('a43',[...Object.keys(refs).filter(k=>k.startsWith('p1600D')),'r7Heller','r7Goldsmith'],[
 '#A goldsmith’s son, a painter’s ambition',
 '§1§',
 "§2§",
 "^r7Goldsmith",
 '^p1600DStadel',
 '#Learning in a city of books',
 '§6§',
 '§7§',
 '^p1600DRhine',
 '§9§',
 '^p1600DMorgan',
 '#Agnes Frey, friendship and intellectual life',
 '§12§',
 '§13§',
 '^p1600DMorgan',
 '#The Apocalypse, a business in repeated images',
 '§16§',
 '^p1600DApoc',
 '§18§',
 '§19§',
 '#Italy, a dialogue rather than a conversion',
 '§21§',
 '!43_1',
 '^p1600DAdam',
 "§24§",
 "^p1600DAdamOwn",
 '§29§',
 '^p1600DThyssen',
 '#The artist’s bill and the status of labour',
 "§32§",
 "^r7Heller",
 '^p1600DBill',
 '§35§',
 '#Imperial patronage and the autonomous print',
 '§37§',
 '§38§',
 '^p1600DMet',
 '#Melencolia, knowledge and its limits',
 '§41§',
 '^p1600DMel',
 '§43§',
 '^p1600DMelAlt',
 '#Late career: travel, religion and instruction',
 '§46§',
 '§47§',
 '^p1600DMet',
 '§49§',
 '^p1600DProp',
 '#An artist who taught through objects',
 '§52§',
 '^p1600DThyssen',
 '§54§'
])
extend('a42',[...Object.keys(refs).filter(k=>k.startsWith('p1600B')),'r7Fish'],[
 '#The artist whose origins are still disputed',
 '§1§',
 '§2§',
 '^p1600BLife',
 '#The Coecke household and the education of a versatile painter',
 '§5§',
 '§6§',
 '^p1600BFine',
 '§8§',
 '#Antwerp and a career which begins in the records',
 '§10§',
 '^p1600BFine',
 '§12§',
 '#Italy and the mountains',
 '§14§',
 '§15§',
 '^p1600BWinter',
 '#Hieronymus Cock: the business of reproducing an invention',
 '§18§',
 "§19§",
 "^r7Fish",
 '^p1600BFish',
 '§22§',
 '~42_1/21_3',
 '#Languages of everyday life',
 '§25§',
 '^p1600BMet',
 '§27§',
 '^p1600BWeek',
 '#Marriage, Brussels and the unstable political world',
 '§30§',
 '^p1600BLife',
 '§32§',
 '#The Tower of Babel: the engineer’s attention and the moralist’s question',
 '§34§',
 '^p1600BBabelDetail',
 '§36§',
 '^p1600BBabel',
 '#A patron, seasonal work and the scale of a room',
 "§39§",
 '!42_1',
 '^p1600BHarvest',
 "§42§",
 '^p1600BWinter',
 '§44§',
 '#Religious pictures, crowded centres and spectators who miss the story',
 '§46§',
 '!42_2',
 '§48§',
 '#The two sons, copying and the afterlife of a name',
 '§50§',
 '^p1600BLife',
 '§52§',
 '§53§'
])
A[43].ev=[['1471','Born in Nuremberg to Albrecht Dürer, goldsmith, and Barbara Holper'],['1486–89','Trains with Michael Wolgemut after work in his father’s shop'],['1490–94','Journeyman travels in the Upper Rhine region'],['1494','Marries Agnes Frey'],['1495','Established independently in Nuremberg'],['1498','Publishes Apocalypse'],['1504','Engraves Adam and Eve'],['1505–07','Second Italian journey; correspondence from Venice'],['1512–19','Works for Maximilian I'],['1514','Melencolia I'],['1520–21','Travels in the Low Countries'],['1525','Publishes manual of measurement'],['1526','Four Apostles'],['1528','Dies; Four Books on Human Proportion published posthumously']]
A[42].ev=[['c. 1525–30','Born; precise place and year uncertain'],['c. 1545–50','Probable apprenticeship in Coecke circle'],['1551–52','Master in Antwerp guild; Mechelen commission with Baltens'],['1552–54','Travels to Italy'],['1555–63','Print designs for Hieronymus Cock'],['1559','Netherlandish Proverbs'],['1563','Marries Mayken Coecke in Brussels; Tower of Babel'],['1564','The Adoration of the Kings'],['1565','Six seasonal paintings including The Harvesters'],['1569','Dies in Brussels']]
library.ties.push(
 {ids:['a43','a18'],type:'Venice and the visiting printmaker',text:'Dürer’s correspondence from Venice records Bellini’s importance to him. Compare the engraved flesh of Adam and Eve with Bellini’s painted handling of skin and light. Similar ambition does not require identical technique.',group:4,pics:['43_1','18_8']},
 {ids:['a43','a67'],type:'Engraving across northern workshops',text:'Place the human figures of Dürer beside a print by Lucas van Leyden. Separate influence through circulating impressions from an undocumented apprenticeship.',group:4,pics:['43_1','67_2']},
 {ids:['a42','a69'],type:'An inheritance of designs',text:'Pieter the Younger was a small child when his father died. A surviving design could carry a composition into the next generation without carrying every material decision made by its inventor.',group:4,pics:['42_1','69_1']},
 {ids:['a42','a70'],type:'Family connections and divergent practices',text:'Jan and Pieter Brueghel inherited a family reputation but pursued different kinds of painting. Compare landscape scale and the arrangement of small details rather than assuming a single familial style.',group:4,pics:['42_1','70_1']}
)
// New anchor pages are appended after all previously registered topics.
function topic(title,year,kind,im,p,q,r,ids,keys,lines){
 const id='t'+T.length
 T.push({id,title,year,kind,im,link:refs[keys[0]][1],p,q,r})
 library.chapters[id]={lines,refs:keys}
 library.subjects[id]=ids
 return id
}
const northern=topic('The Northern Renaissance: images across borders',1500,'Movement','43_1',
 'An engraving by Dürer, a portrait by Holbein and a landscape by Bruegel may have little in common at first sight. Study what happened when a workshop, a court and a commercial market could all sustain artistic invention.',
 'Northern Renaissance is a modern organizing term for overlapping artistic traditions in the Low Countries, German-speaking lands, France and Britain. It does not imply a uniform style or straightforward imitation of Italy.',
 'Compare the accessibility of a painted room, a print held at reading distance and a valley seen from above. How does each form construct a different experience of looking?',
 [12,13,19,21,42,43,44,47,48,50,65,66,67,68,69,70,83,127,129],['p1600DMet','p1600BMet','p1600NPrint','p1600NEtch','p1600NSculpt','p1600NGrand','p1600NRef'],[
 '#Regions, rather than one school',
 '§1§',
 '§2§',
 '~12_1/44_1',
 '#The trade in mobile designs',
 '§5§',
 '^p1600NPrint',
 '§7§',
 '^p1600NEtch',
 '~43_1/67_2',
 '#Italy, classical antiquity and local transformations',
 '§11§',
 '§12§',
 '^p1600NGrand',
 '#A movement with several competing kinds of realism',
 '§15§',
 '~44_1/42_1',
 '#The Reformation and what survives',
 '§18§',
 '^p1600NSculpt',
 '§20§',
 '^p1600NRef',
 '#Testing the category',
 '§73§'
 ])
const history=topic('Print, trade and religious change, 1450–1600',1517,'History','42_1',
 'How could a printer, a merchant and a religious reformer use the same technology to communicate with entirely different audiences?',
 'The growth of printing increased the possibilities for publishing designs, likenesses, texts and arguments. City institutions, patrons, publishers and confessional conflicts gave those possibilities particular forms.',
 'Place a repeatable image beside a unique painted panel. Which claims about their audiences are established by the object and which would still require documentary evidence?',
 [42,43,44,65,66,67,68,69,70,127,129],['p1600NPrint','p1600NEtch','p1600NRef','p1600NSculpt','p1600BFish','p1600DMet','p1600NGrand'],[
 '#A workshop connected to a wider public',
 '§1§',
 '^p1600NPrint',
 '§3§',
 '#Two cities and two kinds of artistic business',
 '§5§',
 '^p1600DMet',
 '^p1600NEtch',
 '§8§',
 '^p1600BFish',
 '#When the question of images became a religious dispute',
 '§11§',
 '^p1600NRef',
 '§13§',
 '^p1600NSculpt',
 '#Art, commercial wealth and political spectacle',
 '§16§',
 '^p1600NGrand',
 '§18§',
 '#A practical historical enquiry',
 '§71§'
 ])
// Cross-reference the new independent pages in the artist essays.
library.chapters.a43.lines.push('#Read across the period','The Northern Renaissance and the history of printing, trade and religious change give this individual career a broader framework. Use the related movement and history links below to compare Dürer’s conditions of work with Bruegel’s.')
library.chapters.a42.lines.push('#Read across the period','The linked Northern Renaissance and printing history essays provide wider comparisons for Bruegel’s career. Use them to test a historical explanation that goes beyond the Antwerp shop.')
})()

;
// research/pre1600-holbein.js
;(()=>{
W["44_2"]={"id": "44_2", "a": 44, "title": "Benedikt von Hertenstein (born about 1495, died 1522)", "year": 1517, "path": "plates/436657.jpg", "size": [985, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/436657"};A[44].keys.push("44_2");objectFiles["44_2"]=["1517", "Oil and gold on paper, laid down on wood", "The Met · 06.1038", "Holbein began on paper and proceeded in oil. The paper is mounted on wood. The inscription puts the portrait in 1517 and records the age of the sitter. Overall 20 1/2 x 15 in. (52.4 x 38.1 cm); painted surface 20 3/8 x 14 5/8 in. (51.4 x 37.1 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/436657"]];
W["44_3"]={"id": "44_3", "a": 44, "title": "Erasmus of Rotterdam", "year": 1532, "path": "plates/459080.jpg", "size": [1043, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/459080"};A[44].keys.push("44_3");objectFiles["44_3"]=["ca. 1532", "Oil on linden panel", "The Met · 1975.1.138", "Erasmus; the pale inscription at upper left is a later addition, linked by the Met with ownership by Lord Lumley. The small linden panel has a painted area of 17.6 × 14 cm. 7 1/4 x 5 9/16 in. (18.4 x 14.2 cm); painted surface 6 15/16 x 5 1/2 in. (17.6 x 14 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/459080"]];
W["44_4"]={"id": "44_4", "a": 44, "title": "Hermann von Wedigh III (died 1560)", "year": 1532, "path": "plates/436658.jpg", "size": [1037, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/436658"};A[44].keys.push("44_4");objectFiles["44_4"]=["1532", "Oil and gold on oak", "The Met · 50.135.4", "The name and age inscriptions and the Terence citation are different kinds of evidence. The panel has an added strip of 1.3 cm at the bottom. 16 5/8 x 12 3/4 in. (42.2 x 32.4 cm), with added strip of 1/2 in. (1.3 cm) at bottom", ["Museum record", "https://www.metmuseum.org/art/collection/search/436658"]];
W["44_5"]={"id": "44_5", "a": 44, "title": "Derick Berck of Cologne", "year": 1536, "path": "plates/436659.jpg", "size": [1068, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/436659"};A[44].keys.push("44_5");objectFiles["44_5"]=["1536", "Oil on canvas, transferred from wood", "The Met · 49.7.29", "The inscription identifies the addressee and the Steelyard. The surface was transferred from its original wood support to canvas. 21 x 16 3/4 in. (53.3 x 42.5 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/436659"]];
W["44_6"]={"id": "44_6", "a": 44, "title": "The Countess, from \"The Dance of Death\"", "year": 1526, "path": "plates/365207.jpg", "size": [1037, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/365207"};A[44].keys.push("44_6");objectFiles["44_6"]=["ca. 1526, published 1538", "Woodcut", "The Met · 19.57.33", "Design by Holbein, block-cutting by Hans Lützelburger. Image designed around 1526, published in 1538. This sheet measures 6.5 × 4.8 cm. sheet: 2 9/16 x 1 7/8 in. (6.5 x 4.8 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/365207"]];
W["44_7"]={"id": "44_7", "a": 44, "title": "The Knight, from \"The Dance of Death\"", "year": 1526, "path": "plates/336310.jpg", "size": [1026, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/336310"};A[44].keys.push("44_7");objectFiles["44_7"]=["ca. 1526, published 1538", "Woodcut", "The Met · 19.57.30", "Design by Holbein, block-cutting by Hans Lützelburger. A separate sheet in the same series, with the same distinction between date of design and publication. ", ["Museum record", "https://www.metmuseum.org/art/collection/search/336310"]];
Object.assign(library.sources,{"holBio": ["Hans Holbein the Younger (1497/8 - 1543) | National Gallery, London", "https://www.nationalgallery.org.uk/artists/hans-holbein-the-younger"], "holBasel": ["Hans Holbein the Younger – Kunstmuseum Basel", "https://kunstmuseumbasel.ch/en/exhibitions/2006/hans-holbein-the-younger"], "holGetty": ["Holbein: Capturing Character in the Renaissance", "https://www.getty.edu/art/exhibitions/holbein/explore.html"], "holFamily": ["Hans Holbein the Younger – Kunstmuseum Basel", "https://kunstmuseumbasel.ch/en/exhibitions/2006/hans-holbein-the-younger"], "holAmb": ["Hans Holbein the Younger | The Ambassadors | NG1314 | National Gallery, London", "https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors"], "holMore": ["Sir Thomas More (1478-1535) | Hans Holbein the Younger (1497/8-1543) | Royal Collection Trust", "https://www.rct.uk/collection/912268/sir-thomas-more-1478-1535"], "holJane": ["Queen Jane Seymour (1508/9-1537) | Hans Holbein the Younger (1497/8-1543) | Royal Collection Trust", "https://www.rct.uk/collection/912267/queen-jane-seymour-1508-9-1537"], "holHenry": ["RCIN 404438 - Henry VIII (1491-1547)", "https://www.rct.uk/collection/exhibitions/holbein-at-the-tudor-court/the-queens-gallery-buckingham-palace/henry-viii-1491-1547"], "holMorgan": ["Holbein: Capturing Character | The Morgan Library & Museum Online Exhibitions", "https://www.themorgan.org/exhibitions/online/holbein"], "holBook": ["New Book Explores the Sophisticated and Engaging Portraits of Renaissance Master Hans Holbein", "https://www.getty.edu/news/new-book-explores-sophisticated-and-engaging-portraits-renaissance-master-hans-holbein/"], "holDance": ["Hans Holbein the Younger - The Dance of Death - The Metropolitan Museum of Art", "https://www.metmuseum.org/art/collection/search/360011"], "holStudy": ["Holbein’s Portraits of the Steelyard Merchants: An Investigation", "https://resources.metmuseum.org/resources/metpublications/pdf/Holbeins_Portraits_of_the_Steelyard_Merchants_The_Metropolitan_Museum_Journal_v_14_1979.pdf#page=1"], "holObj2": ["Met · Benedikt von Hertenstein (born about 1495, died 1522) · 06.1038", "https://www.metmuseum.org/art/collection/search/436657"], "holObj3": ["Met · Erasmus of Rotterdam · 1975.1.138", "https://www.metmuseum.org/art/collection/search/459080"], "holObj4": ["Met · Hermann von Wedigh III (died 1560) · 50.135.4", "https://www.metmuseum.org/art/collection/search/436658"], "holObj5": ["Met · Derick Berck of Cologne · 49.7.29", "https://www.metmuseum.org/art/collection/search/436659"], "holObj6": ["Met · The Countess, from \"The Dance of Death\" · 19.57.33", "https://www.metmuseum.org/art/collection/search/365207"], "holObj7": ["Met · The Knight, from \"The Dance of Death\" · 19.57.30", "https://www.metmuseum.org/art/collection/search/336310"]})
const c=library.chapters.a44;c.refs=[...new Set([...c.refs,...Object.keys({"holBio": ["Hans Holbein the Younger (1497/8 - 1543) | National Gallery, London", "https://www.nationalgallery.org.uk/artists/hans-holbein-the-younger"], "holBasel": ["Hans Holbein the Younger – Kunstmuseum Basel", "https://kunstmuseumbasel.ch/en/exhibitions/2006/hans-holbein-the-younger"], "holGetty": ["Holbein: Capturing Character in the Renaissance", "https://www.getty.edu/art/exhibitions/holbein/explore.html"], "holFamily": ["Hans Holbein the Younger – Kunstmuseum Basel", "https://kunstmuseumbasel.ch/en/exhibitions/2006/hans-holbein-the-younger"], "holAmb": ["Hans Holbein the Younger | The Ambassadors | NG1314 | National Gallery, London", "https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors"], "holMore": ["Sir Thomas More (1478-1535) | Hans Holbein the Younger (1497/8-1543) | Royal Collection Trust", "https://www.rct.uk/collection/912268/sir-thomas-more-1478-1535"], "holJane": ["Queen Jane Seymour (1508/9-1537) | Hans Holbein the Younger (1497/8-1543) | Royal Collection Trust", "https://www.rct.uk/collection/912267/queen-jane-seymour-1508-9-1537"], "holHenry": ["RCIN 404438 - Henry VIII (1491-1547)", "https://www.rct.uk/collection/exhibitions/holbein-at-the-tudor-court/the-queens-gallery-buckingham-palace/henry-viii-1491-1547"], "holMorgan": ["Holbein: Capturing Character | The Morgan Library & Museum Online Exhibitions", "https://www.themorgan.org/exhibitions/online/holbein"], "holBook": ["New Book Explores the Sophisticated and Engaging Portraits of Renaissance Master Hans Holbein", "https://www.getty.edu/news/new-book-explores-sophisticated-and-engaging-portraits-renaissance-master-hans-holbein/"], "holDance": ["Hans Holbein the Younger - The Dance of Death - The Metropolitan Museum of Art", "https://www.metmuseum.org/art/collection/search/360011"], "holStudy": ["Holbein’s Portraits of the Steelyard Merchants: An Investigation", "https://resources.metmuseum.org/resources/metpublications/pdf/Holbeins_Portraits_of_the_Steelyard_Merchants_The_Metropolitan_Museum_Journal_v_14_1979.pdf#page=1"], "holObj2": ["Met · Benedikt von Hertenstein (born about 1495, died 1522) · 06.1038", "https://www.metmuseum.org/art/collection/search/436657"], "holObj3": ["Met · Erasmus of Rotterdam · 1975.1.138", "https://www.metmuseum.org/art/collection/search/459080"], "holObj4": ["Met · Hermann von Wedigh III (died 1560) · 50.135.4", "https://www.metmuseum.org/art/collection/search/436658"], "holObj5": ["Met · Derick Berck of Cologne · 49.7.29", "https://www.metmuseum.org/art/collection/search/436659"], "holObj6": ["Met · The Countess, from \"The Dance of Death\" · 19.57.33", "https://www.metmuseum.org/art/collection/search/365207"], "holObj7": ["Met · The Knight, from \"The Dance of Death\" · 19.57.30", "https://www.metmuseum.org/art/collection/search/336310"]})])];
A[44].ev.splice(0,A[44].ev.length,['1497/98','Born in Augsburg into a painter’s family'],['1515','Moves to Basel with brother Ambrosius'],['1517','Decorates Hertenstein house, Lucerne'],['1519','Basel guild membership'],['1526–28','First English stay'],['1528','Returns to family in Basel'],['1532','Returns to London'],['1533','Signs The Ambassadors'],['By 1536','Painter to Henry VIII'],['1543','Dies in London']);
for(const t of ['t58','t59'])if(!library.subjects[t].includes(44))library.subjects[t].push(44);
library.sources.r7Wyld=["Martin Wyld · The Ambassadors, panel construction, conservation and image analysis","https://www.nationalgallery.org.uk/research/publications/technical-bulletin/the-restoration-history-of-holbein-s-the-ambassadors"];
c.refs.push("r7Wyld");
c.lines=[
 '#Augsburg, Basel and the painter’s family',
 '§1§',
 '§2§',
 '^holBasel',
 '§4§',
 '^holBio',
 '#Lucerne and an early invention of presence',
 '!44_2',
 '§8§',
 '§9§',
 '^holObj2',
 '#A citizen, husband and father who travelled',
 '§12§',
 '§13§',
 '^holFamily',
 '§15§',
 '^holGetty',
 '#A scholar and a letter that opened doors',
 '!44_3',
 '§19§',
 '§20§',
 '§21§',
 '^holObj3',
 '#Drawing for a particular canvas or panel',
 '§24§',
 '^holMore',
 '§26§',
 '§27§',
 '^holMorgan',
 '#London’s Steelyard and an alternative route into patronage',
 '§30§',
 '^holStudy',
 '~44_4/44_5',
 '§33§',
 '^holObj4',
 '§35§',
 '^holObj5',
 '§37§',
 '§38§',
 '^holGetty',
 '#The royal workshop and a portrait multiplied',
 '§41§',
 '§42§',
 '^holJane',
 '§44§',
 '^holHenry',
 '#The Ambassadors and several kinds of uncertainty',
 '!44_1',
 '§48§',
 '§49§',
 '^holAmb',
 "§51§",
 "^r7Wyld",
 '#A dance whose painter did not cut the blocks',
 '~44_6/44_7',
 '§55§',
 '^holDance',
 '§57§',
 '^holObj6',
 '^holObj7',
 '#Reading pathway and field study',
 '§61§',
 '^holAmb',
 '^holObj4',
 '^holObj5',
 '§65§',
 '^holMore',
 '^holMorgan',
 '§68§',
 '^holStudy',
 '^holBook',
 ...c.lines
]
library.ties.push({ids:['a44','a43'],type:'Painters and printers across the Upper Rhine',text:'Compare the Dance of Death designs with Dürer’s engraving. Which marks are decisions of the designer and which depend on the specialist producing a printable surface?',group:4,pics:['44_6','43_1']},{ids:['a44','a12'],type:'The portrait as an inscribed object',text:'Put the signature on the paved floor of the Ambassadors beside the inscription above the mirror in Van Eyck’s double portrait. Ask whether an inscription establishes presence, authorship or both.',group:4,pics:['44_1','12_1']})
})()

;
// research/pre1600-cranach.js
;(()=>{
W["65_4"]={"id": "65_4", "a": 65, "title": "Frederick the Wise and John the Constant of Saxony", "year": 1509, "path": "plates/434112.jpg", "size": [1212, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/434112"};A[65].keys.push("65_4");objectFiles["65_4"]=["1509", "Engraving", "The Met · 20.64.2", "Lucas Cranach the Elder. Double portrait of the two Saxon princes. Engraving. Note both hands entering the common window of the image. Sheet: 4 13/16 × 4 5/8 in. (12.2 × 11.7 cm)\r\nPlate: 5 5/16 × 4 3/4 in. (13.5 × 12 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/434112"]];
W["65_5"]={"id": "65_5", "a": 65, "title": "Saint Christopher", "year": 1506, "path": "plates/622987.jpg", "size": [970, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/622987"};A[65].keys.push("65_5");objectFiles["65_5"]=["1506", "Woodcut; second state of two (Hollstein)", "The Met · 41.1.162", "Lucas Cranach the Elder. Saint Christopher. Second state of two in Hollstein. The printed subject antedates Luther’s 1517 intervention; the state is an additional identification of the impression. Sheet: 11 1/4 × 8 1/16 in. (28.6 × 20.5 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/622987"]];
W["65_6"]={"id": "65_6", "a": 65, "title": "The Martyrdom of Saint Barbara", "year": 1510, "path": "plates/436039.jpg", "size": [1215, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/436039"};A[65].keys.push("65_6");objectFiles["65_6"]=["ca. 1510", "Oil on linden", "The Met · 57.22", "Lucas Cranach the Elder. The coat of arms connects the commission to the Rem family of Augsburg; a particular family member remains unidentified in the museum’s account. Overall 60 3/8 x 54 1/4 in. (153.4 x 137.8 cm); painted surface 59 3/8 x 53 1/8 in. (150.8 x 134.9 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/436039"]];
W["65_7"]={"id": "65_7", "a": 65, "title": "Saint Maurice", "year": 1523, "path": "plates/439081.jpg", "size": [386, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/439081"};A[65].keys.push("65_7");objectFiles["65_7"]=["ca. 1520–25", "Oil on linden", "The Met · 2006.469", "Lucas Cranach the Elder and Workshop. Attributed to Lucas Cranach the Elder and workshop. The Met proposes a reliquary statue from Halle as model. View the complete narrow panel before enlarging the armour. 54 x 15 1/2 in. (137.2 x 39.4 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/439081"]];
W["65_8"]={"id": "65_8", "a": 65, "title": "Luther as an Augustinian Friar, with Cap", "year": 1521, "path": "plates/434162.jpg", "size": [978, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/434162"};A[65].keys.push("65_8");objectFiles["65_8"]=["1521", "Engraving; second state of two (Hollstein)", "The Met · 30.12.4", "Lucas Cranach the Elder. Luther portrayed as Augustinian friar with cap. Second state of two (Hollstein). A separate engraving from 65_1, not an impression from the same plate. Sheet: 8 7/16 × 5 5/8 in. (21.5 × 14.3 cm)\r\nPlate: 8 3/16 × 5 13/16 in. (20.8 × 14.8 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/434162"]];
W["65_9"]={"id": "65_9", "a": 65, "title": "The Judgment of Paris", "year": 1508, "path": "plates/625019.jpg", "size": [955, 1350], "file": null, "credit": "The Metropolitan Museum of Art · Open Access, public domain", "rights": "https://www.metmuseum.org/art/collection/search/625019"};A[65].keys.push("65_9");objectFiles["65_9"]=["1508", "Woodcut", "The Met · 26.106.5", "Lucas Cranach the Elder. The Met, citing Hollstein, describes missing arms, yet the linked image shows two shields. The state of this impression needs checking against the sheet. Sheet: 14 3/8 × 10 1/8 in. (36.5 × 25.7 cm)", ["Museum record", "https://www.metmuseum.org/art/collection/search/625019"]];
Object.assign(library.sources,{"cranBio": ["Lucas Cranach the Elder (1472 - 1553) | National Gallery, London", "https://www.nationalgallery.org.uk/artists/lucas-cranach-the-elder"], "cranCda": ["Lucas Cranach :: Cranach Digital Archive", "https://lucascranach.org/home/lucas-cranach"], "cranTown": ["Lucas Cranach the Elder", "https://lutherstadt-wittenberg.de/en/see-discover/famous-personalities/lucas-cranach-the-elder"], "cranLaw": ["cda :: Paintings :: Law and Grace", "https://lucascranach.org/en/CZ_NGP_O10732/"], "cranProject": ["Cranach Digital Archive - Kunstpalast Düsseldorf", "https://www.kunstpalast.de/en/programme/collection/cranach-digital-archive-en/"], "cranFamily": ["Lucas Cranach the Elder", "https://www.cranach-stiftung.de/en/lucas-cranach-the-elder.html"], "cranPortrait": ["cda :: Paintings :: Portrait of Lucas Cranach the Elder", "https://lucascranach.org/en/IT_GdU_1631"], "cranTech": ["cda :: Paintings :: Let the Children come to me", "https://lucascranach.org/en/DE_AME_7414/"], "cranMaurice": ["\"Lucas Cranach's Saint Maurice\" - The Metropolitan Museum of Art", "https://www.metmuseum.org/met-publications/lucas-cranachs-saint-maurice-the-metropolitan-museum-of-art-bulletin-v-72-no-4-spring-2015"], "cranObj4": ["Met · Frederick the Wise and John the Constant of Saxony · 20.64.2", "https://www.metmuseum.org/art/collection/search/434112"], "cranObj5": ["Met · Saint Christopher · 41.1.162", "https://www.metmuseum.org/art/collection/search/622987"], "cranObj6": ["Met · The Martyrdom of Saint Barbara · 57.22", "https://www.metmuseum.org/art/collection/search/436039"], "cranObj7": ["Met · Saint Maurice · 2006.469", "https://www.metmuseum.org/art/collection/search/439081"], "cranObj8": ["Met · Luther as an Augustinian Friar, with Cap · 30.12.4", "https://www.metmuseum.org/art/collection/search/434162"], "cranObj9": ["Met · The Judgment of Paris · 26.106.5", "https://www.metmuseum.org/art/collection/search/625019"]})
const c=library.chapters.a65;c.refs=[...new Set([...c.refs,...Object.keys({"cranBio": ["Lucas Cranach the Elder (1472 - 1553) | National Gallery, London", "https://www.nationalgallery.org.uk/artists/lucas-cranach-the-elder"], "cranCda": ["Lucas Cranach :: Cranach Digital Archive", "https://lucascranach.org/home/lucas-cranach"], "cranTown": ["Lucas Cranach the Elder", "https://lutherstadt-wittenberg.de/en/see-discover/famous-personalities/lucas-cranach-the-elder"], "cranLaw": ["cda :: Paintings :: Law and Grace", "https://lucascranach.org/en/CZ_NGP_O10732/"], "cranProject": ["Cranach Digital Archive - Kunstpalast Düsseldorf", "https://www.kunstpalast.de/en/programme/collection/cranach-digital-archive-en/"], "cranFamily": ["Lucas Cranach the Elder", "https://www.cranach-stiftung.de/en/lucas-cranach-the-elder.html"], "cranPortrait": ["cda :: Paintings :: Portrait of Lucas Cranach the Elder", "https://lucascranach.org/en/IT_GdU_1631"], "cranTech": ["cda :: Paintings :: Let the Children come to me", "https://lucascranach.org/en/DE_AME_7414/"], "cranMaurice": ["\"Lucas Cranach's Saint Maurice\" - The Metropolitan Museum of Art", "https://www.metmuseum.org/met-publications/lucas-cranachs-saint-maurice-the-metropolitan-museum-of-art-bulletin-v-72-no-4-spring-2015"], "cranObj4": ["Met · Frederick the Wise and John the Constant of Saxony · 20.64.2", "https://www.metmuseum.org/art/collection/search/434112"], "cranObj5": ["Met · Saint Christopher · 41.1.162", "https://www.metmuseum.org/art/collection/search/622987"], "cranObj6": ["Met · The Martyrdom of Saint Barbara · 57.22", "https://www.metmuseum.org/art/collection/search/436039"], "cranObj7": ["Met · Saint Maurice · 2006.469", "https://www.metmuseum.org/art/collection/search/439081"], "cranObj8": ["Met · Luther as an Augustinian Friar, with Cap · 30.12.4", "https://www.metmuseum.org/art/collection/search/434162"], "cranObj9": ["Met · The Judgment of Paris · 26.106.5", "https://www.metmuseum.org/art/collection/search/625019"]})])];
A[65].ev.splice(0,A[65].ev.length,['c. 1472','Born in Kronach into a painter’s family'],['c. 1500–04','Early work and humanist contacts in Vienna'],['1505','Appointed to Saxon electoral court'],['1508','Granted winged-serpent arms and travels to Netherlands'],['c. 1512–13','Marries Barbara Brengebier; son Hans born'],['1515','Birth of Lucas the Younger'],['1520–21','Engraved portraits of Luther'],['1525','Attends Luther’s marriage'],['1537','Hans Cranach dies; Lucas the Younger continues in workshop'],['1547','John Frederick defeated at Mühlberg'],['1550','Joins captive patron'],['1552','Moves with released patron to Weimar'],['1553','Dies at Weimar']);
Object.assign(library.sources,{
 r8CranPrint:["Gunnar Heydenreich · Lucas Cranach the Elder, 2007, documentary chronology","https://lucascranach.org/application/files/6116/2097/3099/Heydenreich_2007_Lucas_Cranach_the_Elder.pdf#page=18"],
 r8MauriceCat:["Met · German Paintings in the Metropolitan Museum of Art, 1350–1600, Saint Maurice catalogue entry","https://resources.metmuseum.org/resources/metpublications/pdf/German_Paintings_in_The_Metropolitan_Museum_of_Art_1350_1600.pdf#page=82"]
});c.refs.push("r8CranPrint","r8MauriceCat");
c.lines=[
 '#A painter’s son and a second city',
 '§1§',
 '^cranCda',
 '§3§',
 '^cranBio',
 '#Frederick the Wise and court employment',
 '!65_4',
 '§7§',
 '§8§',
 '^cranObj4',
 '§10§',
 '^cranFamily',
 '#A transregional career and different scales of invention',
 '§13§',
 '^cranCda',
 '!65_5',
 '§16§',
 '^cranObj5',
 '#Marriage, property and an unusually productive household',
 '§19§',
 '^cranFamily',
 '§21§',
 '^cranTown',
 '^r8CranPrint',
 '§24§',
 '#A pre-Reformation panel for an Augsburg family',
 '!65_6',
 '§27§',
 '§28§',
 '^cranObj6',
 '#One friendship, several kinds of portrait',
 '~65_1/65_8',
 '§32§',
 '§33§',
 '^cranObj8',
 '§35§',
 '~65_2/65_8',
 '^cat65_2',
 '#Cranach and Catholic buyers',
 '!65_7',
 '§40§',
 '§41§',
 '^cranObj7',
 '^cranMaurice',
 '^r8MauriceCat',
 '#Law and Gospel as a problem of arrangement',
 '§46§',
 '^cranLaw',
 '§48§',
 '#Paris before and after the turn to panel',
 '~65_9/65_3',
 '§51§',
 '^cranObj9',
 '§53§',
 '#Cranach after Cranach',
 '§55§',
 '^cranCda',
 '§57§',
 '^cranPortrait',
 '^cranProject',
 '#Essential, extended and scholarly reading',
 '§61§',
 '^cranCda',
 '^cranObj6',
 '^cranObj7',
 '§65§',
 '^cranLaw',
 '^cranBio',
 '§68§',
 '^cranMaurice',
 '^cranPortrait',
 ...c.lines
]
library.ties.push({ids:['a65','a44'],type:'The authority of a printed likeness',text:'Compare the written text beneath Luther with Holbein’s inscription on Wedigh. Which parts of the likeness can be read without identifying the subject?',group:4,pics:['65_8','44_4']},{ids:['a65','a129'],type:'Court employment',text:'Compare Cranach’s connection to the Saxon electors with Van Orley at the Habsburg court. Which evidence establishes the designer’s role and which the producer’s?',group:4,pics:['65_4','129_3']})
})()

;
// research/pre1600-essay-expansion.js
// P1600-E01 · Extended independent movement and history anchor essays. Existing IDs, source links and course routes retained.
;(()=>{
const refs={
  "p1600ENether": [
    "Maryan W. Ainsworth, Met · Early Netherlandish Painting",
    "https://www.metmuseum.org/essays/early-netherlandish-painting"
  ],
  "p1600EArn": [
    "Lorne Campbell, National Gallery · The Arnolfini Portrait, Fifteenth Century Netherlandish Paintings (1998)",
    "https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait"
  ],
  "p1600ECamp": [
    "Lorne Campbell, National Gallery · The Fifteenth Century Netherlandish Paintings (1998), catalogue",
    "https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998"
  ],
  "p1600EPort": [
    "Uffizi · Nativity exhibition, Portinari Altarpiece and the documented journey to Florence",
    "https://www.uffizi.it/en/online-exhibitions/nativity-2018"
  ],
  "p1600EPat": [
    "Met · Joachim Patinir, The Penitence of Saint Jerome, 437261",
    "https://www.metmuseum.org/fr/art/collection/search/437261"
  ],
  "p1600EAnt": [
    "Met · Antwerp Mannerist painter, Adoration of the Magi, 437212",
    "https://www.metmuseum.org/art/collection/search/437212"
  ],
  "p1600EFont": [
    "Château de Fontainebleau · Francis I Gallery",
    "https://www.chateaudefontainebleau.fr/en/collection-et-ressources/les-collections/paintings/francis-i-gallery-at-fontainebleau/"
  ],
  "p1600EAmb": [
    "National Gallery · Holbein, The Ambassadors, NG1314",
    "https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors"
  ],
  "p1600EEng": [
    "Wendy Thompson, Met · The Printed Image in the West: Engraving",
    "https://www.metmuseum.org/essays/the-printed-image-in-the-west-engraving"
  ],
  "p1600EGut": [
    "Library of Congress · Gutenberg Bible, copy and production history",
    "https://loc.gov/exhibits/bibles/interactives/gutenberg/index.html"
  ],
  "p1600EPlant": [
    "Library of Congress / Museum Plantin-Moretus · Officina Plantiniana, royal accounts, 1568–78 (manuscript)",
    "https://www.loc.gov/item/2021667926/"
  ],
  "p1600ECock": [
    "Museum Mayer van den Bergh · Bruegel as print-maker",
    "https://museummayervandenbergh.be/en/page/print-maker"
  ],
  "p1600EIcon": [
    "Rijksmuseum · Frans Hogenberg and other print representations of iconoclasm",
    "https://www.rijksmuseum.nl/en/collection/node/iconoclasm--21d6c8f9ac658435ad6806e0aa124e3e"
  ],
  "p1600EAfter": [
    "Rijksmuseum bibliography · Art after iconoclasm: painting in the Netherlands between 1566 and 1585",
    "https://www.rijksmuseum.nl/en/collection/publication/Art-after-iconoclasm-painting-in-the-Netherlands-between-1566-and-1585--4affdf66bc8b2ee2cd3e6ce137fd192d"
  ],
  "p1600EDiss": [
    "The National Archives · The dissolution of the monasteries (documents and contextual account)",
    "https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/early-modern/the-dissolution-of-the-monasteries/"
  ],
  "p1600ETrent": [
    "Council of Trent, Session XXV, December 1563 · Decree on saints, relics and sacred images (English translation)",
    "https://www.ewtn.com/catholicism/library/twentyfifth-session-of-the-council-of-trent-1492"
  ],
  "p1600EHem": [
    "Rijksmuseum · 10 things you need to know about Catharina van Hemessen",
    "https://www.rijksmuseum.nl/en/story/10-things-you-need-to-know-about-catharina-van-hemessen"
  ],
  "p1600EChron": [
    "Met · Hartmann Schedel, Nuremberg Chronicle, German edition, 369268",
    "https://www.metmuseum.org/art/collection/search/369268"
  ],
  "p1600ECax": [
    "British Library Journal · The use of William Caxton’s type 3 by John Lettou and William de Machlinia (1983)",
    "https://bl.iro.bl.uk/entities/publication/54ad7f91-ed49-4888-bdd1-bc068e90c84f"
  ]
};
Object.assign(library.sources,refs);
const extensions={
  "t58": [
    "#1400–1500: a landscape of courts and towns",
    "§23§",
    "§24§",
    "§25§",
    "§26§",
    "^p1600ENether",
    "#An extraordinary illusion, made by ordinary hands and materials",
    "§29§",
    "§30§",
    "^p1600EArn",
    "§32§",
    "§33§",
    "^p1600ECamp",
    "#A two-way Renaissance: from Bruges to Florence and back",
    "§36§",
    "§37§",
    "^p1600EPort",
    "§39§",
    "^p1600NGrand",
    "#Scale and the movable image: engraving, sculpture and the page",
    "§42§",
    "§43§",
    "^p1600EEng",
    "§45§",
    "^p1600NSculpt",
    "§47§",
    "^p1600DAdam",
    "#1500–1560: Antwerp and the diversification of visible worlds",
    "§50§",
    "^p1600EAnt",
    "§52§",
    "^p1600EPat",
    "§54§",
    "^p1600BHarvest",
    "#France and England: the Renaissance in different court ecologies",
    "§57§",
    "^p1600EFont",
    "§59§",
    "^p1600EAmb",
    "§61§",
    "#Who was allowed to become an artist?",
    "§63§",
    "§64§",
    "^p1600EHem",
    "#What survives by 1600, and what the label leaves out",
    "§67§",
    "§68§",
    "§69§",
    "^p1600ECamp",
    "^p1600NGrand"
  ],
  "t59": [
    "#Before the printed book: a society already skilled in reproduction",
    "§20§",
    "§21§",
    "#Mainz, 1450s: making an expensive technology pay",
    "§23§",
    "§24§",
    "^p1600EGut",
    "§26§",
    "#The illustrated book: Nuremberg and Westminster",
    "§28§",
    "^p1600NPrint",
    "§30§",
    "^p1600EChron",
    "§32§",
    "^p1600ECax",
    "#The economics of pictures without a book",
    "§35§",
    "^p1600EEng",
    "§37§",
    "§38§",
    "^p1600DMet",
    "#1517–1555: religious controversy becomes a publishing opportunity",
    "§41§",
    "§42§",
    "§43§",
    "^p1600NRef",
    "§45§",
    "#England: the Crown, confiscation and a break in patronage",
    "§47§",
    "^p1600EDiss",
    "§49§",
    "#Antwerp: a European market organized by specialist enterprises",
    "§51§",
    "§52§",
    "^p1600BFish",
    "^p1600ECock",
    "§55§",
    "§56§",
    "^p1600EPlant",
    "§58§",
    "#1563–1585: the image as a focus of civic and confessional conflict",
    "§60§",
    "^p1600ETrent",
    "§62§",
    "§63§",
    "^p1600EIcon",
    "§65§",
    "^p1600EAfter",
    "#How the transformation reaches an individual object",
    "§68§",
    "§69§"
  ]
};
for(const [id,lines] of Object.entries(extensions)){
 const ch=library.chapters[id];
 if(!ch) throw new Error('Missing anchor '+id);
 const exercise=ch.lines.findIndex(line=>line===(id==='t58'?'#Testing the category':'#A practical historical enquiry'));
 if(exercise<0) throw new Error('Missing original exercise '+id);
 ch.lines.splice(exercise,0,...lines);
 ch.refs=[...new Set([...ch.refs,...lines.filter(line=>line.startsWith('^')).map(line=>line.slice(1))])];
}
})()

;
// research/pre1600-grunewald.js
// P1600-02c: Grünewald's biography, collaboratively produced ensembles, and verified images.
;(()=>{
const refs={
  "r8GrRest": ["Musée Unterlinden · 2025 group brochure, technical findings from the restoration", "https://www.musee-unterlinden.com/wp-content/uploads/2025/05/2025_BROCHURE_GROUPE_ENG_V2.pdf#page=10"],
  "grBio": [
    "Städel Museum · Mathis Gothart Nithart called Grünewald, archival biography and catalogue",
    "https://sammlung.staedelmuseum.de/en/person/nithart-called-gruenewald-mathis-gothart"
  ],
  "grMock": [
    "Alte Pinakothek · The Mocking of Christ, inv. 10352",
    "https://www.sammlung.pinakothek.de/en/artwork/A9xlyorLWv"
  ],
  "grLaw": [
    "Städel Museum · Saint Lawrence, HM 36 (recto, permanent loan)",
    "https://sammlung.staedelmuseum.de/en/work/saint-lawrence"
  ],
  "grCyr": [
    "Städel Museum · Saint Cyriacus, HM 37 (recto, permanent loan)",
    "https://sammlung.staedelmuseum.de/en/work/saint-cyriacus"
  ],
  "grIsen": [
    "Musée Unterlinden · The Isenheim Altarpiece, commissioning and history",
    "https://www.musee-unterlinden.com/en/oeuvres/the-isenheim-altarpiece/"
  ],
  "grClosed": [
    "Musée Unterlinden · Isenheim Altarpiece closed",
    "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-closed/"
  ],
  "grOuter": [
    "Musée Unterlinden · Isenheim Altarpiece, outer wings opened",
    "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-outer-wings-opened/"
  ],
  "grInner": [
    "Musée Unterlinden · Isenheim Altarpiece, inner wings opened",
    "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-inner-wings-opened/"
  ],
  "grRest": [
    "Musée Unterlinden · Restoration of the Isenheim Altarpiece, 2018–2022",
    "https://www.musee-unterlinden.com/en/the-restoration-of-the-issenheim-altarpiece/"
  ],
  "grMad": [
    "Parish of Mariä Krönung, Stuppach · History of the Stuppach Madonna",
    "https://mariaekroenung-stuppach.drs.de/stuppacher-madonna/historie.html"
  ],
  "grEras": [
    "Alte Pinakothek · St Erasmus and St Maurice, inv. 1044",
    "https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV"
  ],
  "grTaub": [
    "Staatliche Kunsthalle Karlsruhe · The Crucifixion with Mary and John, 1523/24",
    "https://www.kunsthalle-karlsruhe.de/kunstwerke/Matthias-Gr%C3%BCnewald/Christus-am-Kreuz-zwischen-Maria-und-Johannes/BFA3025441F9DC4AEF4D8A93E3A788D0/?ailang=en"
  ],
  "grCarry": [
    "Staatliche Kunsthalle Karlsruhe · Carrying of the Cross (reverse of the Crucifixion panel)",
    "https://www.kunsthalle-karlsruhe.de/kunstwerke/Matthias-Gr%C3%BCnewald/Kreuztragung-Christi/B5671BFA442BBD3147C3118CEF1AB0BD/"
  ],
  "grSmall": [
    "National Gallery of Art · The Small Crucifixion, 46118",
    "https://www.nga.gov/artworks/46118-small-crucifixion"
  ],
  "grMaurice": [
    "Metropolitan Museum · Lucas Cranach's Saint Maurice, Bulletin 72:4 (2015)",
    "https://resources.metmuseum.org/resources/metpublications/pdf/Lucas_Cranachs_Saint_Maurice_The_Metropolitan_Museum_of_Art_Bulletin_v_72_no_4_Spring_2015.pdf"
  ]
};
Object.assign(library.sources,refs);
const works=[
  {
    "id": "66_2",
    "title": "The Mocking of Christ",
    "year": 1504,
    "date": "c. 1503–05",
    "medium": "Painting on spruce",
    "place": "Alte Pinakothek, Munich · 10352",
    "path": "plates/grun-mocking.jpg",
    "size": [
      1040,
      1550
    ],
    "rights": "https://www.sammlung.pinakothek.de/en/artwork/A9xlyorLWv",
    "credit": "Bayerische Staatsgemäldesammlungen – Alte Pinakothek München (image resized)|by-sa/4.0",
    "note": "109 × 73.5 cm. From the Carmelite church, acquired in 1803; original commission uncertain. Photo supplied by the collection, resized, CC BY-SA 4.0.",
    "source": "https://www.sammlung.pinakothek.de/en/artwork/A9xlyorLWv"
  },
  {
    "id": "66_3",
    "title": "Heller Altarpiece · Saint Lawrence",
    "year": 1510,
    "date": "c. 1509–10",
    "medium": "Mixed technique on fir",
    "place": "Städel Museum · HM 36 (Historisches Museum Frankfurt loan)",
    "path": "plates/grun-lawrence.jpg",
    "size": [
      444,
      1024
    ],
    "rights": "https://sammlung.staedelmuseum.de/en/work/saint-lawrence",
    "credit": "Städel Museum, Frankfurt am Main · loan from Historisches Museum · Public Domain (image resized)",
    "note": "99.1 × 43 cm. Stationary wing, recto; the reverse bears a column fragment. Source marks the reproduction Public Domain.",
    "source": "https://sammlung.staedelmuseum.de/en/work/saint-lawrence"
  },
  {
    "id": "66_4",
    "title": "Heller Altarpiece · Saint Cyriacus",
    "year": 1510,
    "date": "c. 1509–10",
    "medium": "Mixed technique on fir",
    "place": "Städel Museum · HM 37 (Historisches Museum Frankfurt loan)",
    "path": "plates/grun-cyriacus.jpg",
    "size": [
      438,
      1024
    ],
    "rights": "https://sammlung.staedelmuseum.de/en/work/saint-cyriacus",
    "credit": "Städel Museum, Frankfurt am Main · loan from Historisches Museum · Public Domain (image resized)",
    "note": "99.1 × 42.8 cm. Stationary wing of the same Heller ensemble, recto; reverse is independently catalogued. Source marks the reproduction Public Domain.",
    "source": "https://sammlung.staedelmuseum.de/en/work/saint-cyriacus"
  },
  {
    "id": "66_5",
    "title": "Isenheim Altarpiece · closed configuration",
    "year": 1514,
    "date": "1512–16",
    "medium": "Mixed media (oil and tempera) on limewood",
    "place": "Musée Unterlinden, Colmar · Isenheim ensemble",
    "path": "plates/grun-isenheim-closed.jpg",
    "size": [
      1550,
      960
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Isenheim_Altarpiece_%E2%80%94_FIRST_OPENING.jpg",
    "credit": "Gsimonov · Wikimedia Commons · CC0 1.0 (reconstruction resized)",
    "note": "376 × 534 cm (museum). Image reconstruction from photographs dated 14 December 2023; compares the traditional configuration, not present mechanical operation. One ensemble, not a separate artwork. Resized for the site.",
    "source": "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-closed/"
  },
  {
    "id": "66_6",
    "title": "Isenheim Altarpiece · outer wings opened",
    "year": 1514,
    "date": "1512–16",
    "medium": "Mixed media (oil and tempera) on limewood",
    "place": "Musée Unterlinden, Colmar · Isenheim ensemble",
    "path": "plates/grun-isenheim-first.jpg",
    "size": [
      1550,
      999
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Isenheim_Altarpiece_%E2%80%94_SECOND_OPENING.jpg",
    "credit": "Gsimonov · Wikimedia Commons · CC0 1.0 (reconstruction resized)",
    "note": "376 × 668 cm (museum). Image reconstruction from photographs dated 14 December 2023; compares the traditional configuration, not present mechanical operation. One ensemble, not a separate artwork. Resized for the site.",
    "source": "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-outer-wings-opened/"
  },
  {
    "id": "66_7",
    "title": "Isenheim Altarpiece · inner wings opened",
    "year": 1514,
    "date": "1512–16",
    "medium": "Painted panels and polychrome sculpture",
    "place": "Musée Unterlinden, Colmar · Isenheim ensemble",
    "path": "plates/grun-isenheim-second.jpg",
    "size": [
      1550,
      960
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Isenheim_Altarpiece_%E2%80%94_THIRD_OPENING.jpg",
    "credit": "Gsimonov · Wikimedia Commons · CC0 1.0 (reconstruction resized)",
    "note": "Painted wings by Grünewald; carved shrine by Niclaus of Haguenau, coloured by Grünewald's workshop (museum restoration analysis). Image reconstruction from photographs dated 14 December 2023; compares the traditional configuration, not present mechanical operation. One ensemble, not a separate artwork. Resized for the site.",
    "source": "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-inner-wings-opened/"
  },
  {
    "id": "66_8",
    "title": "Stuppach Madonna",
    "year": 1516,
    "date": "c. 1516 (dating approximate)",
    "medium": "Painted altarpiece panel",
    "place": "Parish church of Mariä Krönung, Stuppach",
    "path": "plates/grun-stuppach.jpg",
    "size": [
      1223,
      1550
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Stuppacher_Madonna_-_Gr%C3%BCnewald.jpg",
    "credit": "Fokus GmbH Leipzig via Wikimedia Commons · Public Domain Mark (image resized)",
    "note": "Central panel of the former Our Lady of the Snows altarpiece at Aschaffenburg. The parish describes its subsequent transfer and restoration.",
    "source": "https://mariaekroenung-stuppach.drs.de/stuppacher-madonna/historie.html"
  },
  {
    "id": "66_9",
    "title": "Saint Erasmus and Saint Maurice",
    "year": 1522,
    "date": "c. 1520–24",
    "medium": "Painting on limewood",
    "place": "Alte Pinakothek, Munich · 1044",
    "path": "plates/grun-erasmus.jpg",
    "size": [
      1184,
      1550
    ],
    "rights": "https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV",
    "credit": "Bayerische Staatsgemäldesammlungen – Alte Pinakothek München (image resized)|by-sa/4.0",
    "note": "226 × 176 cm. Made for Albrecht of Brandenburg's Neue Stift, Halle; Erasmus has traits of the patron. Photo supplied by the collection, resized, CC BY-SA 4.0.",
    "source": "https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV"
  }
];
for(const w of works){if(W[w.id])throw new Error('Duplicate work '+w.id);W[w.id]={id:w.id,a:66,title:w.title,year:w.year,path:w.path,size:w.size,file:null,rights:w.rights,credit:w.credit};A[66].keys.push(w.id);objectFiles[w.id]=[w.date,w.medium,w.place,w.note,['Museum record',w.source]];}
A[66].im='66_5';A[66].ev=[['c. 1475–83','Born in Würzburg; birth year uncertain'],['c. 1503–05','The Mocking of Christ'],['c. 1509–10','Stationary wings for Heller altarpiece, Frankfurt'],['1511–26','Documented payments from Mainz archbishops'],['1512–16','Isenheim Altarpiece, with Niclaus of Haguenau'],['c. 1516','Our Lady of the Snows altarpiece, Aschaffenburg'],['c. 1520–24','Saint Erasmus and Saint Maurice for Albrecht of Brandenburg'],['1523–24','Tauberbischofsheim retable'],['1526–27','Works in Frankfurt; drawing of Main mills for Magdeburg in 1527'],['1527–28','Halle; dies in 1528']];
A[66].p='Look at the three configurations of the Isenheim Altarpiece before selecting a single panel. Closed, its image of pain dominates; opened, colour, light and sculpture offer quite different possibilities of devotion.';
A[66].q='Mathis Gothart Nithart worked for ecclesiastical and mercantile patrons in the German-speaking lands. His named career, family and training remain imperfectly documented; his work in painting, drawing and engineering is unusually revealing.';
A[66].r='Compare the restrained outer wings of the Heller Altarpiece with the radiant Isenheim Resurrection and the court imagery of Saint Erasmus and Saint Maurice. How does the institution shape the kind of experience that the painter creates?';
const c=library.chapters.a66;c.lines=[...[
  "#A famous picture, a barely recoverable painter",
  "§1§",
  "§2§",
  "§3§",
  "^grBio",
  "#The Upper Rhine and the possibilities offered by a court",
  "§6§",
  "§7§",
  "^grBio",
  "#The Mocking of Christ: the art of refusing spectacle",
  "!66_2",
  "§11§",
  "§12§",
  "^grMock",
  "#A meeting with Dürer through a commission: the Heller retable",
  "!66_3",
  "!66_4",
  "§17§",
  "§18§",
  "§19§",
  "~66_3/66_4",
  "^grLaw",
  "^grCyr",
  "#Isenheim, 1512–16: a commission in a hospital chapel",
  "§24§",
  "§25§",
  "^grIsen",
  "#Closed: the body that connects worshipper and image",
  "!66_5",
  "§29§",
  "§30§",
  "§31§",
  "^grClosed",
  "#Outer wings opened: the Incarnation changes the terms of vision",
  "!66_6",
  "§35§",
  "§36§",
  "§37§",
  "~66_5/66_6",
  "^grOuter",
  "#Inner wings opened: coloured sculpture, institutions and collective labour",
  "!66_7",
  "§42§",
  "§43§",
  "§44§",
  "~66_6/66_7",
  "^grInner",
  "^grRest",
  "#The Stuppach Madonna: a very different conception of light",
  "!66_8",
  "§50§",
  "§51§",
  "^grMad",
  "^grBio",
  "#Albrecht of Brandenburg and a picture of ecclesiastical authority",
  "!66_9",
  "§56§",
  "§57§",
  "~66_9/65_7",
  "^grEras",
  "^grMaurice",
  "#Later work, engineering and death",
  "§62§",
  "^grTaub",
  "^grCarry",
  "§65§",
  "^grBio",
  "#The afterlife of the Isenheim work and how to study it today",
  "§68§",
  "^grIsen",
  "^grRest",
  "^r8GrRest",
  "§72§"
],...c.lines];c.refs=[...new Set([...c.refs,...Object.keys(refs)])];
library.ties.push({ids:['a66','a43'],type:'One altarpiece, different responsibilities',text:'Dürer and Grünewald contributed to Jakob Heller’s Frankfurt commission. Compare the stationarity, monochrome and imitation of carving in Grünewald’s wings with Dürer’s reputation as an inventor of circulating designs. No apprenticeship or personal collaboration beyond the documented commission is established.',group:4,pics:['66_3','43_1']},{ids:['a66','a65'],type:'Patronage of Albrecht of Brandenburg',text:'Compare Saint Maurice in the two workshops’ paintings. The related devotional patronage matters, but does not establish that the artists worked on the same panel.',group:4,pics:['66_9','65_7']},{ids:['a66','a21'],type:'Monsters and moral imagination',text:'Compare the fantastical beings of the innermost Isenheim opening with the inventions of Bosch. Distinguish formal resemblance from documented workshop influence.',group:4,pics:['66_7','21_1']});
// Curated Commons source metadata rechecked 27 December 2026: the paintings are old, but these photographs have their own CC BY-SA terms.
W['22_4'].credit='Photograph: Justin Benttinen · Wikimedia Commons · resized, same licence|by-sa/4.0';
W['29_11'].credit='Photograph: Didier Descouens · Wikimedia Commons · resized, same licence|by-sa/4.0';
// Earlier curated images are resized as described in About; retain the existing photographer and CC licence, explicitly mark that transformation.
for(const w of Object.values(W))if(w.credit?.includes('|')&&!/resiz|crop|edit|adjust|modified/i.test(w.credit))w.credit=w.credit.replace('|',' · resized|');
})()

;
// research/pre1600-upper-rhine.js
;(()=>{
function work(n,title,year,date,medium,accession,size,note){return [title,year,date,medium,'The Met · '+accession,'r'+n,size,null,note,'https://www.metmuseum.org/art/collection/search/'+n,'The Metropolitan Museum of Art · Open Access, public domain']}
function add(i,name,life,city,wiki,ev,works,refs,opening,lines,tie){registerArtist(i,name,life,city,'Northern Europe',wiki,ev,works,refs.concat(works.map(w=>[w[4]+' · '+w[0],w[9]])),opening,lines,['t58','t59'],tie)}
add(135,'Martin Schongauer','c. 1450–1491','Colmar and Breisach','Martin_Schongauer',
[['c. 1450','Born in Colmar, probably around mid-century. Estimates vary considerably.'],['1470s','Engravings include Saint Anthony and the Rest on the Flight into Egypt.'],['1489','Becomes a citizen of Breisach, where he paints the Last Judgement.'],['1491','Dies in Breisach.']],
[work(336142,'Saint Anthony Tormented by Demons',1472,'1470–74','Engraving','20.5.2',[476,625],'Sheet 30 × 21.8 cm. Follow the claws until you can say which way each assailant pulls. What keeps Anthony upright?'),
work(336159,'Rest on the Flight into Egypt',1472,'c. 1470–74','Engraving','29.48.1',[426,625],'Sheet 25.3 × 16.8 cm. Trace the fruit back to the trunk. Who makes it possible for Joseph to reach it?'),
work(336167,'The Censer',1480,'1470–91','Engraving','26.41',[477,624],'Sheet 27.1 × 20.7 cm. Follow one chain into the heap at the foot. At what point do you lose it?')],
[['National Gallery of Art · Schongauer as painter and engraver','https://www.nga.gov/artworks/138708-christ-enthroned-two-angels'],['The Met · Dürer and Beyond, biographical entry for Schongauer','https://resources.metmuseum.org/resources/metpublications/pdf/Durer_and_Beyond_Central_European_Drawings_1400_1700.pdf#page=26'],['Städel · Schongauer and dates of birth','https://sammlung.staedelmuseum.de/en/person/schongauer-martin'],['The Met · Picturesque Ideas on the Flight into Egypt, palm miracle','https://resources.metmuseum.org/resources/metpublications/pdf/Picturesque_Ideas_on_the_Flight_into_Egypt.pdf#page=49']],
['A man in a long habit hangs in the air. A creature has seized his hair. Before asking why the man looks so composed, try working out what holds him up.','In Colmar a goldsmith’s son made a career of drawing convincing things that nobody could have seen. His engravings give a demon’s skin much the same attention as the links of a chain.','Read three sheets at their actual dimensions. Each sets a different problem for the eye, from a cluster of struggling bodies to a quiet family and a piece of church silver.'],
['#A family trade and a gap in the evidence',
'§1§',
'§2§',
'§3§',
'^cat135_2',
'§5§',
'^cat135_1',
'#What a demon weighs','!135_1',
'§9§',
'§10§',
'§11§',
'^cat135_4',
'#A hungry family','!135_2',
'§15§',
'§16§',
'§17§',
'^cat135_3',
'#The chains on the floor','!135_3',
'§21§',
'§22§',
'§23§',
'^cat135_6',
'#What travelled to Italy',
'§26§',
'§27§',
'^cat135_1',
'#From a hand to a wall',
'§30§',
'~135_1/66_7',
'In the inner opening at Isenheim, Anthony comes under attack on the right wing. Which details survive when you stand back far enough to take in the carved figures at the centre? Write two sentences explaining how a viewer locates the saint in each work. Give yourself one further sentence to explain why the shared subject alone cannot establish that Grünewald had a particular impression on his bench.'],
['Anthony under attack','Compare the isolated airborne saint with the attack at the right of the opened Isenheim ensemble. How does proximity to the ground change the danger?','66_7'])
add(136,'Hans Baldung Grien','1484/85–1545','Nuremberg, Strasbourg and Freiburg','Hans_Baldung',
[['1484/85','Probably born in Schwäbisch Gmünd.'],['c. 1503','Works in Albrecht Dürer’s Nuremberg workshop.'],['1509–10','Strasbourg citizenship, marriage to Margarethe Herlin and the chiaroscuro Witches.'],['1510s','Works on the high altar of Freiburg Minster.'],['1534','Makes three woodcuts of wild horses.'],['1545','Dies in Strasbourg.']],
[work(336235,'The Witches',1510,'1510','Chiaroscuro woodcut, grey and black from two blocks, second state','41.1.201',[437,625],'Sheet 38.9 × 27 cm. Find a highlight on a shoulder. Which of the two blocks printed the light?'),
work(416644,'St Sebastian',1512,'1512','Woodcut','18.17.2-2',[426,624],'Sheet 12.8 × 8.7 cm. Look at the angel on the ground. What would you need to see to be certain which way the arrow is moving?'),
work(336237,'Group of Seven Horses',1534,'1534','Woodcut','33.54.2',[600,404],'Sheet 21.8 × 32.6 cm. Count the heads, then try to match each with its legs. Where does the forest interrupt the count?')],
[['Städel Museum · Baldung and the Dürer workshop','https://sammlung.staedelmuseum.de/en/person/baldung-grien-hans'],['National Gallery of Art · German Paintings, Baldung biography, p. 12','https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/german-painting-fifteenth-through-seventeenth-centuries.pdf#page=31'],['The Met · The Witches, first state','https://www.metmuseum.org/art/collection/search/416796']],
['An angel has its hands on an arrow sticking out of a man’s leg. Is it pulling the arrow out or pushing it in? A remarkably large part of the meaning of a small woodcut hangs on that question.','Hans Baldung carried the precision he learnt in Dürer’s workshop into pictures where a perfectly legible gesture could leave the spectator quite uncertain about what had happened.','Start at the foot of Sebastian’s tree. Then turn to a forest in which seven horses have managed to dispense with human company altogether.'],
['#The angel at ankle height','!136_2',
'§2§',
'§3§',
'§4§',
'§5§',
'^cat136_4',
'#The lawyer’s son',
'§8§',
'§9§',
'^cat136_1',
'§11§',
'^cat136_0',
'#How to print darkness','!136_1',
'§15§',
'§16§',
'§17§',
'^cat136_3',
'§19§',
'§20§',
'#A church commission and a private sheet',
'§22§',
'§23§',
'#Who owns the forest?','!136_3',
'§26§',
'§27§',
'^cat136_5',
'~136_1/43_1',
'Return to Dürer’s Adam and Eve and inventory the animals in his forest. A viewer who knows Genesis can identify the animal whose intervention will change everything. Bring that expectation back to Baldung’s two forests in turn. In one a human gathering has commandeered the powers of the natural world. In the other it is difficult to find any place for a human being at all. Try writing a caption for the horses which preserves that difficulty even after you have supplied a possible explanation for the fight.'],
['A forest in two workshops','Compare the passages of light that separate bodies from trees in Baldung’s woodcut and Dürer’s engraving. Which effects depend on the printing process?','43_1'])
})()

;
// research/pre1600-danube.js
;(()=>{
function work(n,title,year,date,medium,accession,size,note){return [title,year,date,medium,'The Met · '+accession,'r'+n,size,null,note,'https://www.metmuseum.org/art/collection/search/'+n,'The Metropolitan Museum of Art · Open Access, public domain']}
function add(i,name,life,city,wiki,ev,works,refs,opening,lines,tie){registerArtist(i,name,life,city,'Northern Europe',wiki,ev,works,refs.concat(works.map(w=>[w[4]+' · '+w[0],w[9]])),opening,lines,['t58','t59'],tie)}
add(137,'Hans Burgkmair the Elder','1473–1531','Augsburg and Colmar','Hans_Burgkmair',
[['1473','Born in Augsburg, son of the painter Thoman Burgkmair.'],['1489 or 1490','Joins Martin Schongauer in Colmar.'],['1498','Licensed as a painter in Augsburg and establishes a workshop.'],['1501–04','Works alongside Hans Holbein the Elder on a cycle for St Catherine’s convent.'],['From 1509','Konrad Peutinger helps bring him major imperial work.'],['1531','Dies in Augsburg.']],
[work(336203,'Lovers Surprised by Death',1510,'1510 design · third state','Chiaroscuro woodcut from three blocks, cut by Jost de Negker','41.1.72',[425,625],'Sheet 23.2 × 15.7 cm. Read the two names, one on the building and the other beneath the frame. Washington dates the design. The Met identifies the state of this impression.'),
work(336204,'Saint George on Horseback',1508,'1508/1518','Chiaroscuro woodcut from two blocks','31.81.4',[447,625],'Sheet 32.5 × 23.1 cm. The Met gives two dates. Locate the dragon before deciding whether you are looking at an encounter or its aftermath.'),
work(431206,'The White King Learning to Conduct a Kitchen',1515,'16th century · from Der Weisskunig','Woodcut','61.626',[560,625],'Sheet 22.1 × 19.7 cm. What evidence of the work of cooking is available to a spectator in this room? The date describes the Met record for this sheet. The complete book appeared much later.')],
[['Städel Museum · family, training, commissions and dates','https://sammlung.staedelmuseum.de/en/person/burgkmair-hans'],['National Gallery of Art · Lovers, dated design and collaborators','https://www.nga.gov/artworks/34657-lovers-surprised-death'],['Art Institute of Chicago · another state of Lovers and its technique','https://www.artic.edu/files/3135a330-4071-4e25-807b-56f6cb682973/AIC_MuseumStudies_30-1_UPDF.pdf#page=74'],['The Met · The Academy of the Sword, Der Weisskunig and the 1775 edition','https://resources.metmuseum.org/resources/metpublications/pdf/The_Academy_of_the_Sword_Illustrated_Fencing_Books_1500_1800.pdf#page=6']],
['Death has a problem. Both hands are occupied with a young man on the pavement and the woman is getting away. So Death takes her skirt between his teeth.','Two people claim credit for this ingenious piece of unpleasantness. One has put his name on the architecture. The other has found a place for his beneath the picture.','Follow the Augsburg painter Hans Burgkmair from his father’s workshop to an imperial commission, keeping an eye on the people who made it possible to put his inventions on paper.'],
['#A mouthful of cloth','!137_1',
'§2§',
'§3§',
'§4§',
'^cat137_4',
'#Two signatures',
'§7§',
'§8§',
'§9§',
'^cat137_2',
'§11§',
'^cat137_1',
'#The painter’s education',
'§14§',
'~137_1/135_1',
'§16§',
'§17§',
'^cat137_0',
'#The dragon under the horse','!137_2',
'§21§',
'§22§',
'§23§',
'^cat137_5',
'#How to educate an emperor','!137_3',
'§27§',
'§28§',
'§29§',
'§30§',
'^cat137_3'],
['A short apprenticeship','Burgkmair joined Schongauer late in his teacher’s life. Compare the contact between wing, hand and cloth in the two attacks.','135_1'])
add(138,'Albrecht Altdorfer','c. 1480–1538','Regensburg','Albrecht_Altdorfer',
[['1505','Admitted to citizenship in Regensburg as a painter from Amberg.'],['1517','Member of the outer council.'],['1519','Involved in the expulsion of Regensburg’s Jews. Etches two views of their synagogue.'],['By 1527','City architect in Regensburg.'],['1529','Dates The Battle of Alexander at Issus.'],['1538','Dies in Regensburg.']],
[work(336256,'The Entrance Hall of the Regensburg Synagogue',1519,'1519','Etching','26.72.68',[438,625],'Sheet 15.9 × 11.1 cm. Examine the inscription and the two men separately. Which part of this image tells you what happened to the building?'),
work(428955,'Saint George Killing the Dragon',1511,'1511','Woodcut','26.3.6',[485,624],'Sheet 19.7 × 15 cm. Follow the horse’s raised foot, the line of the weapon and the curling feathers. Which directs your eye towards the town?'),
work(430256,'Double Goblet with Acanthus-Leaves',1520,'Undated · early 16th century','Etching','53.601.76',[291,625],'Sheet 21.2 × 9.4 cm. Turn the image upside down and compare the feet. The Met gives no precise date for this sheet.')],
[['National Gallery of Art · German Paintings, Altdorfer biography','https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/german-painting-fifteenth-through-seventeenth-centuries.pdf#page=22'],['Alte Pinakothek · The Battle of Alexander at Issus, inv. 688','https://www.sammlung.pinakothek.de/en/artwork/9pL3Qyz4eb/albrecht-altdorfer/historienzyklus-alexanderschlacht-schlacht-bei-issus'],['National Gallery of Art · The Beautiful Virgin of Regensburg','https://www.nga.gov/artworks/46429-beautiful-virgin-regensburg'],['Regensburg · the Jewish community and the new synagogue','https://tourismus.regensburg.de/en/experience-discover/art-culture/new-synagogue']],
['One man is almost through the door. A few more steps will bring a second man to the same threshold. You can judge the distance between them quite accurately by counting the joints in the floor.','In February 1519 the city of Regensburg ordered its Jewish inhabitants to leave. The artist who took such care over the floor of their synagogue was among the men chosen to deliver the order.','Begin with the space between those two figures. Keep a record of what you infer about their movements before reading the history of the print.'],
['#Two men on a stone floor','!138_1',
'§2§',
'§3§',
'§4§',
'#Who was allowed to stay?',
'§6§',
'§7§',
'^cat138_4',
'§9§',
'Compare the porch in New York with the impression of the nave in Berlin. At one threshold the eye is led past a dark pier towards a smaller illuminated opening. In the interior the pattern of vaults allows the room’s width and depth to be read together. The Berlin catalogue also translates the language of the inscription as an appeal to divine sanction for the demolition. That is evidence of the public justification in which the print participated. Even such precise architectural records give little access to the experiences and testimony of the people whose synagogue the council took from them.','^r9SynBerlin',
'#The man the council employed',
'§13§',
'§14§',
'^cat138_0',
'§16§',
'^cat138_2',
'#The use of a dark ground','!138_3',
'§20§',
'§21§',
'§22§',
'^cat138_6',
'#A town above a fight','!138_2',
'§26§',
'~138_2/137_2',
'§28§',
'^cat138_5',
'#How many people can a painter count?',
'§31§',
'§32§',
'^cat138_1',
'Put the vast battle beside the two men at the door. In each case a text occupies a privileged position above people who cannot read what it says about them. Write down one fact the text supplies, one fact you can recover only by looking below it and one question that neither will answer. For the Regensburg print, identify whose account you would most want to find next.'],
['Architecture and authority','In the work of two artists employed on imperial projects, compare the scale of a synagogue doorway with the monumental architecture behind Burgkmair’s rider.','137_2'])
})()

;
// research/pre1600-riemenschneider.js
;(()=>{
const refs=[
['The Met · career, commissions and council service','https://www.metmuseum.org/press-releases/tilman-riemenschneider--master-sculptor-of-the-late-middle-ages-2000-exhibitions'],
['National Gallery of Art · Tilman Riemenschneider, household and workshop','https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/tilman-riemenchneider.pdf#page=75'],
['Rothenburg · St James and the Holy Blood altar','https://www.rothenburg.de/en/entdecken/top-10/jakobskirche']]
const works=[
['Seated Bishop',1495,'c. 1495','Limewood and grey-black stain','The Met Cloisters · 1970.137.1','r470315',[396,625],null,'90.2 × 35.6 × 14.9 cm. Follow the head in the direction of its turn. What is missing that might have given this bishop a name?','https://www.metmuseum.org/art/collection/search/470315','The Metropolitan Museum of Art · Open Access, public domain'],
['Standing Bishop · workshop of Tilman Riemenschneider',1505,'c. 1505','Limewood with later colour and gilding','The Met Cloisters · 1975.25','r471993',[483,625],null,'117 × 34 × 24.1 cm. The Met attributes this figure to the workshop. The paint covers an earlier transparent finish. Inspect the folds before comparing colours.','https://www.metmuseum.org/art/collection/search/471993','The Metropolitan Museum of Art · Open Access, public domain'],
['Saint Lawrence',1505,'1502–08','Lindenwood with polychromy and gilding','Cleveland Museum of Art · 1959.42','c1959.42',[629,893],null,'93.8 × 38.5 × 21.8 cm. Leonard C. Hanna Jr. Fund. Look along the narrow iron object at the left hand. How readily would you recognise it from across a church?','https://www.clevelandart.org/art/1959.42','Cleveland Museum of Art · CC0, public domain'],
['Saint Stephen',1505,'1502–08','Lindenwood with polychromy and gilding','Cleveland Museum of Art · 1959.43','c1959.43',[589,893],null,'93.5 × 35 × 23.5 cm. Leonard C. Hanna Jr. Fund. Find the stones in the gathered fabric. Compare the support for their weight with the grip on the book.','https://www.clevelandart.org/art/1959.43','Cleveland Museum of Art · CC0, public domain']]
registerArtist(139,'Tilman Riemenschneider','c. 1460–1531','Heiligenstadt and Würzburg','Northern Europe','Tilman_Riemenschneider',
[['c. 1460','Born in Heiligenstadt.'],['1483','Recorded in Würzburg as a trained craftsman.'],['1485','Becomes a citizen and master in Würzburg.'],['c. 1500','Holy Blood altar for St James in Rothenburg ob der Tauber.'],['1520–21','Serves as mayor of Würzburg.'],['1525','Imprisoned after the council opposes the prince-bishop.'],['1531','Dies in Würzburg.']],
works,refs.concat(works.map(w=>[w[4]+' · '+w[0],w[9]])),
['A bishop sits with his head turned a little to one side. His hands have gone. So have the people at whom he may once have been looking. How much of a vanished altarpiece could you reconstruct from the angle of his chin?',
'In Würzburg, running a carving workshop meant organising a household, securing the right to trade and training people whose work might eventually be sold under your name. The city that gave Tilman Riemenschneider those rights also made him mayor.',
'Compare two bishops in New York and two deacons in Cleveland. An attribute can give a figure a name. A measurement can tell us which other figures might once have stood beside it. Each kind of evidence has its limits.'],
['#The empty space to the right','!139_1',
'§2§',
'§3§',
'§4§',
'§5§',
'^cat139_3',
'#A man with a title and no name',
'§8§',
'§9§',
'#What Anna brought to the workshop',
'§11§',
'§12§',
'§13§',
'§14§',
'^cat139_1',
'#The gold bishop','!139_2',
'§18§',
'~139_1/139_2',
'§20§',
'§21§',
'§22§',
'^cat139_4',
'#What a deacon carries','~139_3/139_4',
'§26§',
'§27§',
'§28§',
'^cat139_5',
'§30§',
'^cat139_6',
'#Two altars in one town',
'§33§',
'§34§',
'§35§',
'^cat139_2',
'#A seat on the council',
'§38§',
'§39§',
'^cat139_0'],['t58','t59'],['Reconstructing a shrine','Compare the turn of the seated bishop with the carved company at Isenheim. What evidence would place an isolated figure back in a group?','66_7'])
})()

;
// research/pre1600-holbein-family.js
;(()=>{
const source=["https://commons.wikimedia.org/wiki/File:Hans_Holbein_the_Elder_-_Ambrosius_and_Hans%2C_the_sons_of_the_artist_-_Google_Art_Project.jpg","https://commons.wikimedia.org/wiki/File:Ambrosius_and_Hans_Holbein%2C_by_Hans_Holbein_the_Elder.jpg","https://commons.wikimedia.org/wiki/File:Ambrosius_Holbein_-_Portrait_of_a_Boy_with_Fair_Hair%2C_1516._Kunstmuseum_Basel.jpg","https://commons.wikimedia.org/wiki/File:Ambrosius_Holbein_-_Portrait_of_a_Boy_with_Brown_Hair%2C_1516._Kunstmuseum_Basel.jpg","https://commons.wikimedia.org/wiki/File:1518_Thomas_More_Utopia_%28Map_November_edition%29_%28Biblioteca_nacional_de_Portugal%29.jpg","https://commons.wikimedia.org/wiki/File:Print%2C_book-illustration_%28BM_1862%2C0517.6_1%29.jpg","https://commons.wikimedia.org/wiki/File:Print%2C_book-illustration_%28BM_1874%2C0711.1805_1%29.jpg","https://commons.wikimedia.org/wiki/File:Utopia_Hythlodeus.jpg","https://commons.wikimedia.org/wiki/File:Utopia_Woodcut_%28Holbein%2C_1518%29.jpg","https://commons.wikimedia.org/wiki/File:Ambrosius_Holbein_-_Portrait_of_a_Young_Man_-_WGA11473.jpg","https://commons.wikimedia.org/wiki/File:Ambrosius_Holbein_002detail.jpg","https://sammlung.staedelmuseum.de/en/work/christ-washing-st-peters-feet","https://sammlung.staedelmuseum.de/en/work/high-altar-of-the-dominican-church-in-frankfurt-1"]
function work(i,title,year,date,medium,place,size,note){
 const url=i===13?'https://sammlung.staedelmuseum.de/en/work/exterior-wings-of-the-frankfurt-dominican-altarpiece':source[i]
 return [title,year,date,medium,place,'holfamily'+i,size,null,note,url,(i>10?'Städel Museum, Frankfurt · on loan from Historisches Museum Frankfurt am Main':i===0?'Berlin, Kupferstichkabinett · Google Art Project via Wikimedia Commons':i===8?'Folger Shakespeare Library via Wikimedia Commons':i===9?'Web Gallery of Art via Wikimedia Commons':'Kunstmuseum Basel via Wikimedia Commons')+' · public domain']
}
function add(i,name,life,city,wiki,events,works,refs,intro,lines,tie){
 registerArtist(i,name,life,city,'Northern Europe',wiki,events,works,refs.concat(works.map(w=>[w[4]+' · '+w[0],w[9]])),intro,lines,['t58','t59'],tie)
}
add(140,'Hans Holbein the Elder','c. 1464–1524','Augsburg and Frankfurt','Hans_Holbein_the_Elder',
[['c. 1464','Born into an Augsburg tanner’s family.'],['From 1490','Runs a substantial painting workshop in Augsburg.'],['1501','Frankfurt Dominican high altar completed.'],['1511','Draws his sons Ambrosius and Hans.'],['1515','His sons begin working in Switzerland.'],['1524','Death of Hans Holbein the Elder.']],
[work(0,'Ambrosius and Hans, the Artist’s Sons',1511,'1511','Silverpoint on white prepared paper, reworked in pen','Berlin · Kupferstichkabinett, KdZ 2507',[1280,852],'10.3 × 15.5 cm. Cover each head in turn. How much of the relationship between the boys survives when only one is visible?'),
work(13,'Exterior Wings of the Frankfurt Dominican Altarpiece',1501,'1501','Mixed technique on spruce · Holbein and workshop','Städel · HM 6–9',[772,1024],'The museum highlights the outer panels and fades the predella below. Compare the two kinds of family tree, then look for the people at their roots.'),
work(11,'Christ Washing St Peter’s Feet',1501,'1501','Mixed technique on spruce · predella panel','Städel · HM 19',[1024,727],'Part of the base of the Dominican high altar. Follow the angle of Peter’s leg into the basin, then look for Christ’s raised finger.')],
[['Städel · the Augsburg workshop and its painters','https://sammlung.staedelmuseum.de/en/person/holbein-the-elder-hans'],['Berlin · the drawing, materials and inscription','https://search.smb.museum/object/obj-954946'],['Städel · reconstruction of the Frankfurt high altar',source[12]],['Städel · Holbein and Burgkmair in Augsburg','https://holbein.staedelmuseum.de/en']],
['The young Hans Holbein has had his fringe cut almost straight across. His brother Ambrosius has curls that seem to have defeated any attempt at a parting. Their father has given himself a little over fifteen centimetres of paper in which to fit them both.',
'Ten years earlier he and his assistants had delivered a painted genealogy several metres high for the Dominicans of Frankfurt. It too puts two families side by side, with considerable consequences for the people doing the looking.',
'Try reading the two works in reverse order of fame. What would we think of the father’s achievement if neither boy had ever picked up a pen?'],
['#A drawing the width of a handspan','!140_1',
'§2§',
'§3§',
'§4§',
'§5§',
'^cat140_1',
'#A line made of metal',
'§8§',
'§9§',
'#A tanner’s son',
'§11§',
'§12§',
'^cat140_0',
'§14§',
'#How a religious order acquired a family tree','!140_2',
'§17§',
'§18§',
'§19§',
'^cat140_5',
'§21§',
'§22§',
'^cat140_2',
'#The argument over a foot','!140_3',
'§26§',
'§27§',
'§28§',
'~140_3/140_1',
'§30§',
'^cat140_6'],
['Father and son','The young man on the right of the Berlin sheet grew up to paint Benedikt von Hertenstein. Compare the space allowed for an eye to look out of each portrait.','44_2'])
add(141,'Ambrosius Holbein','c. 1494 – last recorded 1519','Augsburg, Stein am Rhein and Basel','Ambrosius_Holbein',
[['c. 1494','Born into the Holbein family in Augsburg.'],['1511','Drawn beside his younger brother Hans.'],['1515','Works with Thomas Schmid at Stein am Rhein.'],['1517','Enters the Basel painters’ guild Zum Himmel.'],['1518','Buys Basel citizenship. The Basel Utopia appears with a new map.'],['1519','Disappears from the surviving record. His place and date of death remain uncertain.']],
[work(3,'Portrait of a Boy with Brown Hair',1516,'1516','Panel painting','Kunstmuseum Basel',[1280,1524],'Notice the little strip of pale surface at the foot of the image. How far behind it does the boy appear to sit?'),
work(2,'Portrait of a Boy with Fair Hair',1516,'1516','Panel painting','Kunstmuseum Basel',[1280,1542],'Follow the red edging from the collar towards the arm. Which parts of the body turn towards us?'),
work(9,'Portrait of a Young Man',1518,'1518','Tempera and oil on wood (online catalogue)','State Hermitage Museum, St Petersburg',[1280,1784],'The inscription gives an age of twenty. Try extending the architecture to the left before deciding what else might have occupied the picture.'),
work(8,'The Island of Utopia',1518,'1518 · Basel edition of Thomas More’s Utopia','Woodcut and printed lettering','Folger Shakespeare Library',[1168,1536],'Start with the two speakers at lower left and the ship behind them. How many different viewing heights do you need to account for this island?')],
[['Deutsche Biographie · Ambrosius, guild, citizenship and the limits of the record','https://www.deutsche-biographie.de/sfz33421.html'],['Kunstmuseum Basel · the brothers in Basel','https://kunstmuseumbasel.ch/en/exhibitions/2006/hans-holbein-the-younger'],['Princeton University Library · the Basel map and More’s island','https://static-prod.lib.princeton.edu/visual_materials/maps/websites/thematic-maps/theme-maps/utopia.html'],['Web Gallery of Art · inscription and proposed companion portrait','https://www.wga.hu/html_m/h/holbein/ambrosiu/portrait.html']],
['Set the brown-haired boy on the left and the fair-haired boy on the right. They seem about to speak. Exchange their places and they have fallen out. Nothing in either face has changed.',
'Ambrosius Holbein arrived in Basel with the skills of an Augsburg painter and a younger brother in much the same position. For a brief period it is possible to watch the elder of the two getting ahead.',
'The surviving evidence takes us from a painted necklace to a citizenship guarantee and a map of an island that never existed. Begin with the two boys and the question of who put them together.'],
['#Two boys and a strip of wall','~141_1/141_2',
'§2§',
'§3§',
'§4§',
'§5§',
'^cat141_4',
'§7§',
'~141_1/140_1',
'§9§',
'#Letters on a necklace',
'§15§',
'§16§',
'§17§',
'^cat141_0',
'#Someone willing to stand surety',
'§20§',
'§21§',
'§22§',
'^cat141_1',
'#The missing companion','!141_3',
'§26§',
'§27§',
'§28§',
'^cat141_3',
'~141_3/44_2',
'§31§',
'#A place vouched for by a traveller','!141_4',
'§34§',
'§35§',
'§36§',
'^cat141_2',
'§38§',
'#Where the record stops',
'§40§',
'§41§',
'^cat141_0'],
['Two generations of portraits','Set a boy painted in Basel beside the Augsburg drawing of the Holbein brothers. What turns separate studies into an apparent conversation?','140_1'])
library.ties.push({ids:['a141','a44'],type:'Brothers in Basel',text:'Compare two young men painted a year apart. Which architectural details would you use to tell the brothers’ work apart?',group:4,pics:['141_3','44_2']})
})()

;
// research/profile-studies.js
// Loaded after the catalogue to preserve all existing routes.
;(()=>{
const prompts=[
 'What does the throne tell us about the weight of the sitter?',
 'How much of a family likeness can a city commission?',
 'What changes when the same patron is seen in stone and paint?',
 'Who could have learnt from a work under construction in a public square?',
 'How much can a painter learn by looking at another artist’s finished wall?',
 'Can two versions of a subject tell us who shared designs within a family?',
 'What does a patron acquire when a painter leaves the work unfinished?',
 'Which features of a picture help it survive a journey to an unexpected destination?'
]
const groups=new Map()
for(const a of A.filter(Boolean)){
 const ch=library.chapters[a.id]
 if(!ch)continue
 const start=ch.lines.findIndex(l=>l.startsWith('#Shared study · '))
 if(start<0)continue
 const key=ch.lines[start],lines=ch.lines.slice(start)
 if(!groups.has(key))groups.set(key,{lines,members:[]})
 const g=groups.get(key)
 if(JSON.stringify(g.lines)!==JSON.stringify(lines))throw Error('Divergent study '+key)
 g.members.push({a,ch,start})
}
for(const [header,{members,lines}] of groups){
 if(members.length<2)continue
 const id='study-'+members[0].a.id
 const names=members.map(m=>m.a.title)
 const refs=[...new Set([...lines.filter(l=>l.startsWith('^')).map(l=>l.slice(1)),...members.flatMap(m=>m.ch.refs)])]
 const title=header.slice('#Shared study · '.length)
 const first=[0,3,6,7,10,16,17,19].indexOf(+members[0].a.id.slice(1))
 const im=lines.find(l=>l.startsWith('!'))?.slice(1)||members[0].a.im
 const year=Math.max(...members.map(m=>m.a.year))
 T.push({id,title,year,kind:'History',im,p:prompts[first],q:names.join(' · '),r:'',link:library.sources[refs[0]][1]})
 library.subjects[id]=members.map(m=>Number(m.a.id.slice(1)))
 library.chapters[id]={refs,lines:['#'+title,...lines.slice(1)]}
 for(const {a,ch,start} of members){
  ch.lines.splice(start,lines.length)
 }
}
})()
;(()=>{
 const c=library.chapters.a45
 const sources={
 lippiReturn:['Dizionario Biografico degli Italiani · Lippi, Filippo (2004), return to Santa Margherita and renewal of vows','https://www.treccani.it/enciclopedia/filippo-lippi_(Dizionario-Biografico)/'],
 lippiPrato:['Musei Diocesani di Prato · Filippo Lippi, chapel commission and glass','https://www.museidiocesanidiprato.it/it/filippo-lippi/'],
 lippiPistoia:['Dillian Gordon · The Pistoia Santa Trinita Altarpiece, especially notes 36–38','https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/the-pistoia-santa-trinita-altarpiece'],
 lippiTrinity:['National Gallery · The Pistoia Santa Trinità Altarpiece, 1455–60','https://www.nationalgallery.org.uk/paintings/francesco-pesellino-and-fra-filippo-lippi-and-workshop-the-pistoia-santa-trinita-altarpiece'],
 lippiMedici:['Dillian Gordon · Medici (Overdoor?) Panels, NG666 and NG667','https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/medici-overdoor-panels'],
 lippiSon:['National Gallery · Filippino Lippi and his training','https://www.nationalgallery.org.uk/artists/filippino-lippi']
 }
 Object.assign(library.sources,sources)
 c.refs.push(...Object.keys(sources))
 c.lines=[
 '#The day Lippi had to put a price on a painting',
 '§1§',
 '§2§',
 '^lippiPistoia',
 '§4§',
 '^lippiTrinity',
 "§6§",
 '^lippiTrinity',
 '#A childhood in the Carmine',
 '§9§',
 '§10§',
 '§11§',
 '^cat45_0',
 '#What the Medici could see from below',
 '§14§',
 '§15§',
 '^lippiMedici',
 '§17§',
 '^cat45_2',
 '#How to fit a miracle into thirty centimetres',
 '§20§',
 '§21§',
 '§22§',
 '§23§',
 '^lippiMedici',
 '#Thirteen years in the main chapel at Prato',
 '§26§',
 '§27§',
 '^lippiPrato',
 '§29§',
 '§30§',
 '^lippiPrato',
 '#Lucrezia Buti and the limits of the family story',
 '§33§',
 '^cat45_0',
 '^lippiSon',
 '^lippiReturn',
 '§37§',
 '^filFamily',
 '^filRegistro',
 '^lippiSon',
 '#The halo and the family likeness',
 "§42§",
 '^cat45_1',
 ...c.lines,
 '#Reading the evidence',
 '§49§',
 '^cat45_1',
 '§51§',
 '^lippiMedici',
 '§53§',
 '^lippiPistoia'
 ]
})()

;
// research/profile-depth.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...text.trim().split('\n').filter(Boolean),...ch.lines]
}
extend(67,{
  "r8LucMemorial": ["Museum De Lakenhal · Devotion in the Middle Ages and Renaissance, triptych commission", "https://www.lakenhal.nl/en/story/devotion-in-the-middle-ages-and-renaissance"],
  "lucRijks": [
    "Rijksmuseum · Lucas van Leyden in ten works",
    "https://www.rijksmuseum.nl/en/story/lucas-leyden-10"
  ],
  "lucLeiden": [
    "Museum De Lakenhal · The Last Judgement and the Leiden workshops",
    "https://www.lakenhal.nl/en/story/verhaal_lucas-van-leyden"
  ],
  "lucThyssen": [
    "Museo Thyssen · Lucas van Leyden",
    "https://www.museothyssen.org/en/collection/artists/leyden-lucas-van"
  ]
},`#A teenager on the road to Damascus
§1§
!67_2
§3§
^cat67_3
^lucRijks
#Learning in Leiden
§7§
§8§
^lucLeiden
§10§
#A borrower with a very particular interest
§14§
^cat67_3
§16§
§17§
#What changed hands in Antwerp
§19§
^lucThyssen
§21§
^lucRijks
§23§
§24§
#The magistrate’s son-in-law
§26§
^lucThyssen
§28§
^r8LucMemorial
^lucLeiden
§31§
§32§
#A feast with a distant idol
§34§
^lucRijks
§36§
§37§
^lucThyssen
#How old is a joke?
§40§
^cat67_2
§42§
§43§
#Three routes through the evidence
§45§
§46§
^lucRijks
§48§
^lucLeiden`)
extend(63,{
  "r8AntonelloCatalogue": ["The Met · Antonello da Messina, entries 4–5, pp. 42–45 · Christ and the portrait (PDF)", "https://cdn.sanity.io/files/cctd4ker/production/66908a726e901356c50d4bc45c969375c27e4882.pdf#page=43"],
  "r8AntonelloDesk": ["National Gallery · Building the Picture, Saint Jerome in his Study", "https://www.nationalgallery.org.uk/research/publications/exhibition-catalogues/building-the-picture/entering-the-picture/antonello-da-messina-saint-jerome"],
  "r8AntonelloMet": ["Keith Christiansen · Antonello da Messina, Met essay, 2010", "https://www.metmuseum.org/essays/antonello-da-messina-ca-1430-1479"],
  "antBless": [
    "National Gallery · Christ Blessing, technique and inscription",
    "https://www.nationalgallery.org.uk/paintings/antonello-da-messina-christ-blessing"
  ],
  "antMadrid": [
    "Museo Thyssen · Antonello da Messina",
    "https://www.museothyssen.org/en/collection/artists/messina-antonello-da"
  ],
  "antJerome": [
    "National Gallery · Saint Jerome in his Study, NG1418",
    "https://www.nationalgallery.org.uk/paintings/antonello-da-messina-saint-jerome-in-his-study"
  ]
},`#The painter who changed his mind about a hand
§1§
^antBless
§3§
§4§
^antBless
#What a workshop in Messina could inherit
§7§
^antMadrid
§9§
§10§
^r8AntonelloMet
^antJerome
§13§
^antMadrid
§15§
#When the picture speaks for itself
§17§
^antBless
§19§
^antMadrid
§21§
#A material history in three small patches
§23§
^antBless
§25§
§26§
^cat63_2
!63_2
#A scholar with a fitted desk
§30§
^antJerome
§32§
^r8AntonelloDesk
§34§
§35§
^antJerome
§37§
^antJerome
#Venice and the problem of scale
§40§
^antMadrid
§42§
§43§
^cat63_0
^antMadrid
§46§
^antMadrid
#A London reading itinerary
§49§
^antBless
§51§
^antJerome
§53§
^antMadrid`)
extend(54,{
  "benDate": ["Enrico Brockhaus · Ricerche sopra alcuni capolavori d’arte fiorentina (1902), chronology under 1444 and note 1, PDF 79", "https://upload.wikimedia.org/wikipedia/commons/c/c1/Ricerche_sopra_alcuni_capolavori_d%27arte_fiorentina_%28IA_gri_33125015573351%29.pdf#page=79"],
  "r8BenGate": ["BeGo · Ghiberti contract, wages and proposed bronze passages", "https://www.museobenozzogozzoli.it/en/discover-benozzo-and-his-museum/benozzo-works/benozzo-in-the-international-scene/visit-of-the-queen-of-sheba-to-king-solomon-and-the-stories-of-saul-and-david/"],
  "benGateDocs": ["Margaret Haines and Francesco Caglioti · Documentation on the Gates of Paradise, in The Gates of Paradise (2007), pp. 83–85 and 94, nn. 10 and 38", "https://www.academia.edu/40188535/Documentation_on_the_Gates_of_Paradise_Through_a_Glass_Darkly"],
  "benEarly": [
    "BeGo · Early training and documents, 1430–47",
    "https://www.museobenozzogozzoli.it/en/discover-benozzo-and-his-museum/benozzos-biography/artistic-development/"
  ],
  "benFamily": [
    "BeGo · Visitation tabernacle, inscription and family records",
    "https://www.museobenozzogozzoli.it/en/discover-benozzo-and-his-museum/benozzo-works/works-at-bego/the-tabernacle-of-the-visitation/"
  ],
  "benMagi": [
    "Palazzo Medici Riccardi · The Magi Chapel",
    "https://www.palazzomediciriccardi.it/en/the-magi-chapel/"
  ],
  "benLondon": [
    "National Gallery · The San Marco confraternity altarpiece",
    "https://www.nationalgallery.org.uk/paintings/benozzo-gozzoli-the-virgin-and-child-enthroned-among-angels-and-saints"
  ]
},`#A tailor’s son and a cloth for the dead
§1§
^benEarly
§3§
§4§
^benEarly
#An education reconstructed from the wrong end
§7§
^benEarly
§9§
§10§
^cat54_0
#What a wage can tell us about a bronze door
§13§
^r8BenGate
§15§
^benGateDocs
^benDate
^r8BenGate
^benEarly
§20§
^r8BenGate
^benGateDocs
§23§
^benEarly
#Two ways into the Medici chapel
§26§
^benMagi
§28§
§29§
^benMagi
§31§
§32§
^benMagi
#A contract for a room full of boys
§35§
^benLondon
§37§
§38§
^benLondon
§40§
§41§
^benLondon
#An almost illegible family business
§44§
^cat54_0
^benFamily
§47§
§48§
^benFamily
§50§
§51§
^benFamily
#Three encounters with patrons
§54§
^benMagi
§56§
^benLondon
§58§
^benFamily`)
extend(82,{
  "tadCareer": [
    "Museo Thyssen · Gaddi’s career and guild",
    "https://www.museothyssen.org/en/collection/artists/gaddi-taddeo"
  ],
  "tadSeat": [
    "Accademia, Florence · St Francis receiving the Stigmata, inv. 8602",
    "https://www.galleriaaccademiafirenze.it/en/artworks/stories-of-christ-and-st-francis-gaddi/"
  ]
},`#Three jobs at the same address
§1§
§2§
^cat82_0
^tadSeat
^cat82_1
#How long can a pupil remain a pupil?
§7§
§8§
^tadCareer
§10§
^cat82_0
#Before a visitor gets inside
§13§
§14§
^cat82_0
§16§
^cat82_0
#A comparison built into a piece of furniture
§19§
^tadSeat
§21§
§22§
^tadSeat
§24§
#The woman beside Francis
§26§
^cat82_1
§28§
^cat82_1
§30§
^cat82_1
#A livelihood beyond the friary
§33§
^tadCareer
#Reading across the three rooms
§38§
^cat82_0
§40§
^tadSeat
§42§
^cat82_1`)
extend(74,{
  "r8NelliSMN": ["Santa Maria Novella · The Last Supper, restoration and reinstalling the painting", "https://www.smn.it/en/magazine/the-last-supper-by-plautilla-nelli-in-santa-maria-novella/"],
  "r8NelliCat": ["Uffizi 2017 exhibition catalogue · workshop Saint Catherine, technical examination and revised inscription", "https://shop.uffizi.it/wp-content/uploads/2022/04/9788883479458-PLAUTILLA-Nelli-Arte-e-devozione_Assaggio.pdf#page=8"],
  "nelIndiana": [
    "Indiana University · A Space of Their Own, Nelli",
    "https://space.artmuseum.indiana.edu/artists/86"
  ],
  "nelLife": [
    "Advancing Women Artists · Plautilla Nelli",
    "https://advancingwomenartists.org/artists/plautilla-nelli/"
  ],
  "nelUffizi": [
    "Uffizi · Fausta Navarro’s exhibition on Nelli and Savonarola",
    "https://www.uffizi.it/en/events/plautilla-nelli-art-and-devotion-in-the-convent-in-savonarola-s-footsteps"
  ],
  "nelGrief": [
    "Advancing Women Artists · Lamentation with Saints",
    "https://advancingwomenartists.org/art-in-need/what-can-i-help-restore-now/plautilla-nellis-lamentation-with-saints"
  ],
  "nelFilm": [
    "PBS · Renaissance Woman Restored, conservation film and transcript",
    "https://www.pbs.org/video/renaissance-woman-restored-y1ttdh/"
  ]
},`#An artist’s education delivered in a bundle
§1§
§2§
^nelIndiana
§4§
#Who paid for the time to learn?
§6§
^nelLife
§8§
§9§
^nelIndiana
§11§
^nelLife
#Two women called Catherine
§14§
^r8NelliCat
^nelUffizi
§17§
§18§
^nelUffizi
#How to make grief visible
§21§
§22§
^nelGrief
#What the canvas let the conservators see
§25§
^r8NelliSMN
^nelFilm
§28§
§29§
^nelFilm
§31§
^cat74_2
#Following a work out of the convent
§34§
^nelFilm
§36§
^nelGrief
§38§
^nelUffizi`)
extend(68,{
  "r8HemMonth": ["National Gallery · March 2026, Portrait of a Woman, painterly technique and biography", "https://www.nationalgallery.org.uk/paintings/picture-of-the-month/picture-of-the-month-march-2026"],
  "hemMan": [
    "National Gallery · Portrait of a Man, signature and date",
    "https://www.nationalgallery.org.uk/paintings/catharina-van-hemessen-portrait-of-a-man"
  ],
  "hemWoman": [
    "National Gallery · Portrait of a Woman, technical examination",
    "https://www.nationalgallery.org.uk/paintings/catharina-van-hemessen-portrait-of-a-woman"
  ],
  "hemLife": [
    "National Gallery · Catharina van Hemessen",
    "https://www.nationalgallery.org.uk/artists/catharina-van-hemessen"
  ]
},`#The painter whose name survived the sitter’s
§1§
§2§
^hemMan
#An Antwerp household
§5§
^cat68_0
§7§
§8§
^hemLife
#Two young women in 1548
§11§
^cat68_0
§13§
§14§
^cat68_0
#Fitting a dog into a portrait
§17§
§18§
^r8HemMonth
^hemWoman
§21§
§22§
^hemWoman
#Borrowing an emperor’s stance
§25§
§26§
^hemMan
§28§
^hemWoman
#An invitation and a paper reputation
§31§
^cat68_0
^hemLife
§34§
^cat68_0
#A London exercise in identification
§37§
^hemWoman
§39§
^hemMan
§41§
^cat68_0`)
extend(61,{
  "r8JacLeaf": ["Louvre Département des arts graphiques · Flagellation, RF 427, formerly in the Paris album", "https://collections.louvre.fr/en/ark:/53355/cl020111973"],
  "jacLife": [
    "Treccani · Iacopo Bellini",
    "https://www.treccani.it/enciclopedia/iacopo-bellini/"
  ],
  "jacBook": [
    "Louvre · Saint Jean-Baptiste and the album’s provenance",
    "https://collections.louvre.fr/en/ark%3A/53355/cl020113241"
  ],
  "jacSquare": [
    "Louvre · Place devant une église, RF 1537, 86",
    "https://collections.louvre.fr/en/ark%3A/53355/cl020113230"
  ],
  "jacMet": [
    "The Met · Venetian School, p. 10 · Bragadin and the Ferrara contest (PDF)",
    "https://cdn.sanity.io/files/cctd4ker/production/2522e5a1d1cc808baaec7268ac4a72db4fc34ac3.pdf#page=21"
  ],
  "jacBrera": [
    "Pinacoteca di Brera · Madonna and Child, 1448",
    "https://pinacotecabrera.org/en/collezioni/collezione-on-line/madonna-and-child-8/"
  ]
},`#What Anna Rinversi could leave to her son
§1§
§2§
^r8JacLeaf
^jacBook
^jacLife
#Before there was a Bellini workshop
§7§
^jacLife
§9§
^jacBrera
§11§
^jacMet
§13§
#Which Este is kneeling?
§15§
^cat61_0
§17§
§18§
^cat61_0
§20§
^cat61_0
#A child reaches out in Milan
§23§
^jacBrera
§25§
#A square between covers
§27§
^jacSquare
§29§
§30§
^jacBook
#Kinship across workshops
§33§
^jacLife
§35§
#An itinerary through the family property
§37§
^jacBrera
§39§
^jacSquare
§41§
^jacBook`)
extend(55,{
  "lippiFather": ["National Gallery · Fra Filippo Lippi, account of the departure from Prato’s convent", "https://www.nationalgallery.org.uk/artists/fra-filippo-lippi"],
  "filFamily": ["Enrico Parlato · Filippino Lippi, Dizionario Biografico degli Italiani 65 (2005), early documents and family", "https://www.treccani.it/enciclopedia/filippino-lippi_(Dizionario-Biografico)/"],
  "filRegistro": ["Herbert P. Horne · Alessandro Filipepi (1908), p. 31, painters’ confraternity register, Libro Rosso f. 56v (PDF 77)", "https://upload.wikimedia.org/wikipedia/commons/9/9b/Alessandro_Filipepi%2C_commonly_called_Sandro_Botticelli%2C_painter_of_Florence_%28IA_alessandrofilipe00horn%29.pdf#page=77"],
  "filPair": [
    "National Gallery · Botticelli and Filippino, Adoration of the Kings",
    "https://www.nationalgallery.org.uk/paintings/sandro-botticelli-and-filippino-lippi-adoration-of-the-kings"
  ],
  "filHermits": [
    "National Gallery · Filippino, Adoration of the Kings",
    "https://www.nationalgallery.org.uk/paintings/filippino-lippi-the-adoration-of-the-kings"
  ],
  "filUffizi": [
    "Uffizi · Daniela Parenti on the San Donato altarpiece",
    "https://www.uffizi.it/en/artworks/adoration-of-the-magi-filippino-lippi"
  ],
  "filStrozzi": [
    "Santa Maria Novella · Filippo Strozzi Chapel",
    "https://www.smn.it/en/artworks/filippo-strozzi-chapel/"
  ]
},`#A recommendation for a painter
§1§
§2§
^cat55_0
#The boy from Prato
§5§
^filFamily
§7§
^lippiFather
^cat55_0
§10§
^filFamily
§12§
^filRegistro
^filFamily
^cat55_0
§16§
#The man rolling up his sleeve
§18§
^filPair
§20§
^filPair
§22§
§23§
^filPair
#A boat from a different story
§26§
§27§
^filPair
§29§
#When the kings visit the hermits
§31§
^filHermits
§33§
§34§
^filHermits
#The commission Leonardo left unfinished
§37§
^filUffizi
§39§
§40§
^filUffizi
#An employer who had to wait
§43§
^filStrozzi
§45§
§46§
^filStrozzi
§48§
^filStrozzi
#The family in the background
§51§
^cat55_1
#Three ways to study the same subject
§54§
^filPair
§56§
^filHermits
§58§
^filStrozzi`)
extend(56,{
  "r8SigLife": ["Dizionario Biografico · Signorelli’s contribution and collaboration in the Sistine Chapel", "https://www.treccani.it/enciclopedia/luca-signorelli_%28Dizionario-Biografico%29/"],
  "r8SigEarly": ["University of Florence · Prospettiva 178 (2020), early Signorelli and Siena documents", "https://flore.unifi.it/handle/2158/1259396"],
  "r8SigZeri": ["Fondazione Federico Zeri · Testament and Death of Moses, disputed collaboration, 1482–83", "https://catalogo.fondazionezeri.unibo.it/scheda/opera/19860/Dei%20Pietro%20Signorelli%20Luca%2C%20Testamento%20e%20morte%20di%20Mos%C3%A8"],
  "sigLadder": [
    "National Gallery · Man on a Ladder and the Matelica commission",
    "https://www.nationalgallery.org.uk/paintings/luca-signorelli-man-on-a-ladder"
  ],
  "sigOrvieto": [
    "Orvieto Cathedral · San Brizio contracts and panoramic viewer (Italian)",
    "https://duomodiorvieto.it/duomo-di-orvieto/la-cappella-di-san-brizio"
  ]
},`#The man who came down the ladder
§1§
^sigLadder
§3§
§4§
^sigLadder
#Learning a trade in central Italy
§7§
^r8SigEarly
^cat56_0
§10§
§11§
^sigLadder
#An employer with a fifty-year memory
§17§
§18§
^sigOrvieto
§20§
§21§
^sigOrvieto
#Two ways of losing a painting
§24§
^sigLadder
§26§
^r8SigZeri
^r8SigLife
^cat56_0
#What Gabriella received
§31§
^cat56_2
§33§
§34§
^cat56_2
§36§
#An apprentice we can watch at a distance
§38§
^cat56_0
#Reading the documents against the pictures
§41§
^sigLadder
§43§
^sigOrvieto
§45§
^cat56_2`)
extend(81,{
  "r9Hermanin": ["Federico Hermanin · Gli affreschi di Pietro Cavallini, 1902, Senate Library scan", "https://www.senato.it/sites/default/files/repository/relazioni/biblioteca/scaffale_memoria/Hermanin%20-%20Gli%20affreschi%20di%20Pietro%20Cavallini_1902%20%28IA%29.pdf#page=32"],
  "cavTomei": [
    "A. Tomei · Cavallini, Enciclopedia dell’Arte Medievale (Italian)",
    "https://www.treccani.it/enciclopedia/pietro-cavallini_%28Enciclopedia-dell%27-Arte-Medievale%29/"
  ],
  "cavRome": [
    "Roma Capitale · Santa Cecilia in Trastevere (Italian)",
    "https://www.turismoroma.it/it/node/702"
  ]
},`#The painter and the man who never wore a hat
§1§
^cavTomei
§3§
§4§
^cavTomei
#Where the occupation is written down
§7§
^cavTomei
§9§
#Six histories and a seventh picture
§11§
^cat81_0
^cavTomei
§14§
§15§
^cat81_0
#What happened to 1291?
§18§
^cavTomei
§20§
#The image behind the arriving worshipper
§22§
^cavRome
§24§
^r9Hermanin
^cavTomei
§27§
^cavTomei
#An absent nave
§30§
^cavTomei
#Testing the chronology
§33§
§34§
^cavRome
§36§
^cavTomei`)
extend(53,{
  "r8DomPerspective": ["Fitzwilliam Museum · The Annunciation, the five predella panels, the pinprick and the bolted door", "https://schools.fitzmuseum.cam.ac.uk/modules/inspire-nature-viewpoints-and-perspectives/"],
  "domWohl": [
    "Hellmut Wohl · Domenico di Bartolomeo da Venezia, Dizionario Biografico (Italian)",
    "https://www.treccani.it/enciclopedia/domenico-di-bartolomeo-da-venezia_%28Dizionario-Biografico%29/"
  ]
},`#The job he failed to get
§1§
^domWohl
§3§
§4§
^cat53_1
^domWohl
#How Venetian was the Venetian?
§8§
^cat53_2
^cat53_1
§11§
^domWohl
#The other Piero
§14§
§15§
^domWohl
§17§
^domWohl
#A garden with a lock on it
§20§
^cat53_1
^r8DomPerspective
§23§
§24§
^r8DomPerspective
§26§
^r8DomPerspective
§28§
^cat53_1
#What happened to the light?
§31§
§32§
^cat53_1
#Twenty payments for two chests
§35§
§36§
^domWohl
#Three kinds of evidence
§39§
^r8DomPerspective
§41§
^cat53_2
§43§
^domWohl`)
extend(73,{
  "r8LavIrish": ["National Gallery of Ireland · Self-Portrait at the Virginal, 1577, Royal Irish Academy of Music", "https://www.nationalgallery.ie/art-and-artists/exhibitions/upcoming-exhibitions/lavinia-fontana-trailblazer-rule-breaker/royal-irish-academy-music-gallery"],
  "r8LavGetty": ["Getty · Lavinia Fontana, household finances and marriage agreement", "https://www.getty.edu/art/collection/person/1052A8"],
  "lavFamily": [
    "Pinacoteca Nazionale di Bologna · La famiglia Gozzadini (Italian)",
    "https://pinacotecabologna.cultura.gov.it/opere-darte/la-famiglia-gozzadini-998"
  ],
  "lavDublin": [
    "National Gallery of Ireland · Five things to know about Lavinia Fontana",
    "https://www.nationalgallery.ie/ga/node/4106"
  ],
  "lavMusic": [
    "Katy Hessel, National Gallery of Art · Fontana and Lucia Bonasoni Garzoni",
    "https://www.nga.gov/stories/articles/lavinia-fontana-and-lucia-bonasoni-garzoni-talented-16th-century-women"
  ]
},`#A family sitting that could never have taken place
§1§
§2§
^lavFamily
§4§
#Learning to take over
§6§
^r8LavGetty
^lavDublin
§9§
§10§
^r8LavIrish
^lavMusic
§13§
#Who inherits?
§15§
^lavFamily
§17§
§18§
^lavFamily
§20§
#An instrument turned over
§22§
^lavMusic
§24§
§25§
^lavMusic
#A godmother in the studio’s history
§28§
^lavMusic
§30§
^lavFamily
#Reading the portraits from both sides
§33§
^lavFamily
§35§
^lavMusic
§37§
^lavFamily`)
extend(80,{
  "r9Fontana": ["Musei di Perugia · Fontana Maggiore and the lower basin", "https://www.museiapperugia.it/it/fontana-maggiore"],
  "edGio": ["Dizionario Biografico degli Italiani · Giovanni Pisano, Siena tax privilege and the 1319 register", "https://www.treccani.it/enciclopedia/giovanni-pisano_%28Dizionario-Biografico%29/"],
  "pisCareer": [
    "Treccani · Giovanni Pisano (Italian)",
    "https://www.treccani.it/enciclopedia/giovanni-pisano/"
  ],
  "pisSirach": [
    "Siena Cathedral · Gesù di Sirah, OA-4745 (Italian)",
    "https://archivi.operaduomo.siena.it/opere/scheda/?id=363"
  ],
  "pisPistoia": [
    "Visit Pistoia · Sant’Andrea and the pulpit (Italian)",
    "https://www.visitpistoia.eu/scopri/chiese/chiesa-di-santandrea/"
  ],
  "pisGenoa": [
    "Museo di Sant’Agostino, Genoa · Margaret of Brabant, PB 2100 (Italian)",
    "https://catalogo.museidigenova.it/oggetti/198058-margherita-di-brabante-regina-dei-romani-sollevata-al-cielo-da-due-angeli"
  ]
},`#A figure who looks away from his own words
§1§
§2§
^pisSirach
#A son enters the payroll
§5§
^cat80_0
§7§
^pisCareer
§9§
§10§
#Two names on a fountain
§12§
^r9Fontana
^pisCareer
§15§
#The former assistant returns as master builder
§17§
^pisCareer
^pisSirach
§20§
§21§
^pisSirach
§23§
^pisSirach
§25§
§26§
^edGio
^pisCareer
#White marble on porphyry
§30§
^pisPistoia
§32§
§33§
^pisCareer
#The weight of a soul
§36§
^pisGenoa
§38§
§39§
^pisGenoa
#Following the direction of a glance
§42§
^pisSirach
§44§
^pisGenoa
§46§
^pisCareer`)
// Shared evidence locators for the workshop chapters.
for(const id of ['a17','a45']){
 const ch=library.chapters[id]
 ch.refs=[...new Set([...ch.refs,'filFamily','filRegistro'])]
}

})()

;
// research/profile-workshops.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...text.trim().split('\n').filter(Boolean),...ch.lines]
}
extend(83,{
  "r9ChantillyLab": ["Chantilly and C2RMF · Très Riches Heures examination, 2025 dossier, p. 12", "https://chateaudechantilly.fr/app/uploads/2025/07/2025_DP_TRH_ete_BD_web-2.pdf#page=12"],
  "limMet": [
    "The Met · The artists and the inventory of 1411",
    "https://blog.metmuseum.org/artofillumination/the-artists-herman-paul-and-jean-de-limbourg/"
  ],
  "limHome": [
    "Maelwael Van Lymborch Studies · Family and training (Dutch)",
    "https://www.maelwaelvanlymborchstudies.com/gebroeders-van-lymborch/"
  ],
  "limCatherine": [
    "The Met · Belles Heures, folio 17v",
    "https://blog.metmuseum.org/artofillumination/manuscript-pages/folio-17v/"
  ],
  "limSept": [
    "Chantilly · September, the grape harvest",
    "https://les-tres-riches-heures.chateaudechantilly.fr/explication24.html"
  ],
  "limJan": [
    "Chantilly · January, the ducal household",
    "https://les-tres-riches-heures.chateaudechantilly.fr/explication8.html"
  ]
},`#The book the duke could never read
§1§
^limMet
§3§
§4§
^limMet
#Three boys, two different pairs
§7§
^limHome
§9§
^limMet
§11§
§12§
^limHome
#Time spent in prison
§15§
^cat83_0
§17§
^limCatherine
§19§
§20§
^limCatherine
#Guests who might be soldiers
§23§
^limJan
§25§
#A harvest that took most of a century
§27§
§28§
^r9ChantillyLab
^limSept
§31§
§32§
^limSept
#Reading by the leaf
§38§
^limCatherine
§40§
^limSept
§42§
^limHome`)
extend(64,{
  "r8CarpOlder": ["The Met · Masterpieces (2006), p. 106 · the earlier reading of Job’s inscription (PDF, 93 MB)", "https://cdn.sanity.io/files/cctd4ker/production/0a2acb9fd192f947e1055b92b7806b36dd5b6015.pdf#page=107"],
  "carWill": [
    "Franco R. Pesenti · Vittore Carpaccio, Dizionario Biografico (Italian)",
    "https://www.treccani.it/enciclopedia/vittore-carpaccio_%28Dizionario-Biografico%29/"
  ],
  "carSon": [
    "Treccani · Benedetto and Pietro Carpaccio (Italian)",
    "https://www.treccani.it/enciclopedia/benedetto-carpaccio_%28Dizionario-Biografico%29/"
  ],
  "carHunt": [
    "Getty · Hunting on the Lagoon and Letter Rack, 79.PB.72",
    "https://www.getty.edu/art/collection/object/103REK"
  ],
  "carRialto": [
    "Accademia · Miracle at Rialto, cat. 566 (Italian)",
    "https://www.gallerieaccademia.it/opera/miracolo-della-reliquia-della-croce-al-ponte-di-rialto/"
  ]
},`#A precaution against a family quarrel
§1§
§2§
^carWill
§4§
^cat64_0
#An impossible flower
§7§
§8§
^carHunt
§10§
#What would a hinge allow?
§12§
^carHunt
§14§
§15§
^carHunt
#A city that can vouch for a miracle
§18§
^carRialto
§20§
§21§
^carRialto
§23§
^carRialto
#The next Pietro
§26§
^carSon
§28§
#Three ways to check a picture
§30§
^carHunt
§32§
^carRialto
§34§
^carSon`)
extend(52,{
  "r8MasAltarpiece": ["National Gallery · Reconstructing the Santa Maria Maggiore double-sided altarpiece", "https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/santa-maria-maggiore-altarpiece"],
  "r8MasMedia": ["Raymond White and Jennifer Pilc · Analyses of Paint Media, National Gallery Technical Bulletin 17, 1996", "https://www.nationalgallery.org.uk/media/15635/white_pilc1996.pdf#page=3"],
  "masFlorence": [
    "Florence · Brancacci Chapel guide (PDF, page 2)",
    "https://cultura.comune.fi.it/riscossioneonline/system/files/2022-01/CB_Depliant_eng-LR.pdf#page=2"
  ],
  "masLife": [
    "Treccani · Masolino da Panicale (Italian)",
    "https://www.treccani.it/enciclopedia/masolino-da-panicale/"
  ],
  "masRome": [
    "National Gallery · A Pope and Saint Matthias, pigments and attribution",
    "https://www.nationalgallery.org.uk/paintings/masolino-a-pope-saint-gregory-and-saint-matthias"
  ],
  "masBapt": [
    "Museo della Collegiata · Castiglione Olona, the baptistery (Italian)",
    "https://www.museocollegiata.it/cosa-vedere/"
  ]
},`#The older man joined second
§1§
§2§
^masFlorence
#A goldsmith’s education?
§5§
^masLife
^cat52_0
§8§
§9§
^masLife
#Sharing a window
§12§
§13§
^masFlorence
§15§
^cat52_1
#The other side of Masaccio
§18§
^r8MasAltarpiece
^masRome
§21§
§22§
^r8MasMedia
^masRome
§25§
^masRome
#A tower made into a landscape
§28§
^masBapt
§30§
§31§
^masBapt
#A test for the London verdict
§34§
^masRome
§36§
^cat52_0
§38§
^masFlorence`)
extend(128,{
  "panContract": [
    "Guy Delmarcel · The Passion Tapestries of Margaret of Austria, documents 1–7",
    "https://www.arts.kuleuven.be/studiesinwesterntapestry/e-articles_delmarcel_passion"
  ],
  "panNetwork": [
    "The Met · Grand Design, Brussels weavers and Antwerp dealers (PDF)",
    "https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=23"
  ],
  "panStone": [
    "The Met · Mercury Changes Aglauros to Stone, Brussels",
    "https://www.metmuseum.org/art/collection/search/226695"
  ],
  "panMaking": [
    "The Met · Making a Tapestry",
    "https://www.metmuseum.org/perspectives/making-a-tapestry"
  ]
},`#A family with an expensive problem
§1§
^panContract
§3§
§4§
^panNetwork
#What the customer agreed to buy
§7§
§8§
^panContract
§10§
§11§
^panContract
#Two suppers
§14§
§15§
^cat128_0
^panContract
§18§
#Is the centre of the table empty?
§20§
^cat128_0
§22§
#Willem and the woman who becomes a building
§24§
^panStone
§26§
§27§
^panStone
#What a name on a label leaves out
§30§
^panMaking
§32§
^cat128_1
#A workshop reading list
§35§
^panMaking
§37§
^panStone
§39§
^panContract`)
extend(62,{
  "r8GentileHall": ["Gallerie dell’Accademia · Sala XX, chronology and collective commission", "https://www.gallerieaccademia.it/esps-opera-sala/sala-xx/"],
  "genThyssen": [
    "Museo Thyssen · Gentile Bellini, family and commissions",
    "https://www.museothyssen.org/en/collection/artists/bellini-gentile"
  ],
  "genDoge": [
    "National Gallery · After Gentile Bellini, Doge Niccolò Marcello",
    "https://www.nationalgallery.org.uk/paintings/after-gentile-bellini-doge-niccolo-marcello"
  ],
  "genBridge": [
    "Accademia · Miracle at San Lorenzo, cat. 568 (Italian)",
    "https://www.gallerieaccademia.it/opera/miracolo-della-reliquia-della-croce-al-ponte-di-san-lorenzo/"
  ],
  "genBrera": [
    "Brera · Saint Mark Preaching, commission and division of hands",
    "https://pinacotecabrera.org/en/collezioni/collezione-on-line/st-mark-preaching-in-alexandria/"
  ],
  "carRialto": [
    "Accademia · Miracle at Rialto, cat. 566 (Italian)",
    "https://www.gallerieaccademia.it/opera/miracolo-della-reliquia-della-croce-al-ponte-di-rialto/"
  ]
},`#A second commission for a room that had burned
§1§
^genThyssen
^genBrera
§4§
#A working arrangement among relatives
§6§
^vMaze
^genThyssen
§9§
^genBrera
§11§
^cat62_2
^genDoge
#A nose, a cap and a name added later
§15§
§16§
^genDoge
§18§
§19§
^genDoge
#A different bargain over a face
§22§
^cat62_0
^genThyssen
§25§
^cat62_0
#Who gets into the water?
§28§
^genBridge
§30§
§31§
^genBridge
§33§
^carRialto
#The last instruction to Giovanni
§36§
§37§
^genBrera
§39§
#A Venetian reading route
§41§
^genDoge
§43§
^genBridge
§45§
^genBrera`)
})()

;
// research/profile-patrons.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...text.trim().split('\n').filter(Boolean),...ch.lines]
}
extend(72,{
  "r8SofCean": ["Diccionario Interactivo Ceán Bermúdez · Felipe II, attribution and radiography", "https://ceanbermudez.es/index.php?mobileaction=toggle_view_mobile&title=Felipe_II_-_Anguissola%2C_Sofonisba"],
  "r8SofPrado": ["Museo del Prado · Felipe II, P001036", "https://www.museodelprado.es/coleccion/obra-de-arte/felipe-ii/7d7280d6-5603-488a-8521-933acc357d7a"],
  "sofBoston": [
    "Museum of Fine Arts, Boston · Self-Portrait, 60.155",
    "https://collections.mfa.org/objects/33656"
  ],
  "sofLife": [
    "Treccani · Sofonisba Anguissola (Italian)",
    "https://www.treccani.it/enciclopedia/sofonisba-anguissola/"
  ],
  "sofFamily": [
    "Nivaagaard Collection · Amilcare, Minerva and Asdrubale",
    "https://nivaagaard.dk/en/the-collection/anguissola-sofonisba/"
  ],
  "sofView": [
    "Alternate image · Boston miniature, Wikimedia Commons",
    "https://commons.wikimedia.org/wiki/File%3ASofonisba_Anguissola_-_Self-Portrait_-_c._1556.jpg"
  ]
},`#A daughter writes her father’s name
§1§
^sofBoston
^sofView
§4§
§5§
^sofBoston
#What a young woman could claim
§8§
^sofBoston
§10§
#From one Bernardino to another
§12§
^sofLife
§14§
§15§
^cat72_1
#The person missing from the chess table
§18§
^cat72_1
§20§
§21§
§22§
^cat72_1
#A family interrupted
§25§
^sofFamily
§27§
#What counts as a royal likeness?
§29§
^r8SofPrado
^r8SofCean
§32§
^cat72_2
§34§
#Three distances from a face
§36§
^sofBoston
§38§
^sofFamily
§40§
^cat72_2`)
extend(49,{
  "r8DavidThyssen": ["Thyssen-Bornemisza · David, proposed northern training and career", "https://www.museothyssen.org/en/collection/artists/david-gerard"],
  "r8DavidRijks": ["Rijksmuseum · David’s guild career and the detached forest wing", "https://www.rijksmuseum.nl/en/collection/object/View-in-a-Forest-outer-right-wing-of-a-triptych--62b1e0bfdb389ea4045c0e72280c36b7"],
  "davMet": [
    "The Met · Gerard David, documents and workshop patterns",
    "https://www.metmuseum.org/essays/gerard-david-born-about-1455-died-1523"
  ],
  "davJustice": [
    "Musea Brugge · Judgement of Cambyses, 1498",
    "https://www.museabrugge.be/en/collection/work/id/0000_gro0040_i-0041_i"
  ],
  "davCanon": [
    "National Gallery · Canon Bernardijn Salviati and Three Saints",
    "https://www.nationalgallery.org.uk/paintings/gerard-david-canon-bernardijn-salviati-and-three-saints"
  ],
  "davWood": [
    "Mauritshuis · Wooded Landscape, 843 B",
    "https://www.mauritshuis.nl/en/our-collection/artworks/843-b-wooded-landscape"
  ]
},`#How to give a painter back his name
§1§
§2§
^davMet
§4§
#A newcomer in a city of newcomers
§6§
^r8DavidThyssen
§8§
^r8DavidRijks
^davMet
§11§
#A picture for the men who passed judgement
§13§
^davJustice
§15§
§16§
^davJustice
#An introduction through a canon
§19§
^davCanon
§21§
§22§
^davCanon
§24§
^davCanon
#A workshop dispute worth following
§27§
^davMet
§29§
^davMet
#What the congregation saw on a closed day
§32§
^davWood
§34§
#Reading a working life
§36§
^davCanon
§38§
^davWood
§40§
^davMet`)
extend(51,{
  "fabRoute": ["Web Gallery of Art · Gentile da Fabriano, Adoration detail, first two paragraphs on the route out of Jerusalem", "https://www.wga.hu/html_m/g/gentile/adormagi/adormag1.html"],
  "r8GentileLife": ["Dizionario Biografico · Gentile’s documented family and Florentine guild entry", "https://www.treccani.it/enciclopedia/gentile-di-niccolo-di-giovanni-di-massi-detto-gentile-da-fabriano_%28Dizionario-Biografico%29/"],
  "fabLife": [
    "Treccani · Gentile da Fabriano, career (Italian)",
    "https://www.treccani.it/enciclopedia/gentile-da-fabriano/"
  ],
  "fabRoyal": [
    "Royal Collection · The Quaratesi Madonna, RCIN 407614",
    "https://www.rct.uk/collection/stories/italian-altarpieces-in-the-royal-collection-1300-1500/the-madonna-and-child-with-angels-the-quaratesi-madonna"
  ],
  "fabSaints": [
    "Uffizi · Quaratesi saints and bequest (Italian)",
    "https://www.uffizi.it/opere/santi-polittico-quaratesi"
  ],
  "fabTomb": [
    "National Gallery of Art · The tomb of Saint Nicholas, 1939.1.268",
    "https://www.nga.gov/artworks/411-crippled-and-sick-cured-tomb-saint-nicholas"
  ],
  "fabPredella": [
    "Louvre Collections · Presentation at the Temple, predella element from the Strozzi altarpiece",
    "https://collections.louvre.fr/en/ark:/53355/cl010064451"
  ]
},`#Two months of May
§1§
^cat51_1
^fabTomb
^fabRoyal
§5§
^fabTomb
#An education with no fixed address
§8§
^r8GentileLife
^fabLife
§11§
§12§
^fabLife
§14§
#A banker’s chapel
§16§
^fabLife
^cat51_1
§19§
^cat51_1
^fabRoute
§22§
§23§
^cat51_1
§25§
^cat51_1
^fabPredella
#What Bernardo Quaratesi bought
§29§
^fabSaints
§31§
^fabRoyal
^fabSaints
§34§
§35§
^fabRoyal
#Who can reach a saint?
§38§
^fabTomb
§40§
§41§
#The last walls
§43§
^fabLife
#Reading a dispersed altarpiece
§48§
^fabRoyal
§50§
^fabRoyal
§52§
^fabTomb`)
extend(79,{
  "r9SienaState": ["Archivio di Stato di Siena · Pulpit contract, relocation and restoration", "https://archiviodistatosiena.cultura.gov.it/archivio-notizie/notizia?cHash=960ac033919c3df495182d6088019405&tx_news_pi1%5Baction%5D=detail&tx_news_pi1%5Bcontroller%5D=News&tx_news_pi1%5Bnews%5D=253"],
  "edNic": ["Dizionario Biografico degli Italiani · Nicola Pisano, the two readings of the pay clause and the 1267–68 accounts", "https://www.treccani.it/enciclopedia/nicola-pisano_%28Dizionario-Biografico%29/"],
  "r9SienaPulpit": ["Opera del Duomo · Siena pulpit catalogue and 1265 contract", "https://archivi.operaduomo.siena.it/opere/scheda/?id=590"],
  "nicWundram": [
    "M. Wundram · Nicola Pisano, Enciclopedia dell’Arte Medievale (Italian)",
    "https://www.treccani.it/enciclopedia/nicola-pisano_%28Enciclopedia-dell%27-Arte-Medievale%29/"
  ],
  "nicWater": [
    "Comune di Perugia · Fontana Maggiore",
    "https://www.comune.perugia.it/luogo/fontana-maggiore/"
  ]
},`#Four visits home
§1§
^nicWundram
§3§
^r9SienaPulpit
#The name on the marble
§6§
^nicWundram
§8§
§9§
^nicWundram
#A piece of architecture inside another
§12§
^nicWundram
§14§
§15§
^cat79_0
#Phaedra belongs in a different panel
§18§
^nicWundram
§20§
§21§
^cat79_0
#Eight, six and four
§24§
^nicWundram
§26§
§27§
^edNic
§29§
^r9SienaState
^cat79_1
#Water for Perugia
§33§
^nicWater
§35§
§36§
^nicWundram
#Reading stone and contracts
§39§
^cat79_0
§41§
^nicWundram
§43§
^nicWater`)
extend(48,{
  "r7Halos":["Maryan Ainsworth · Technical evidence for later alterations, including both Christus halos","https://www.metmuseum.org/essays/intentional-alterations-of-early-netherlandish-painting"],
  "petGrim": [
    "National Gallery · Edward Grimston, NG loan catalogue",
    "https://www.nationalgallery.org.uk/paintings/petrus-christus-edward-grimston"
  ],
  "petThyssen": [
    "Museo Thyssen · Petrus Christus, civic commissions",
    "https://www.museothyssen.org/en/collection/artists/christus-petrus"
  ],
  "petTree": [
    "Museo Thyssen · The Virgin of the Dry Tree",
    "https://www.museothyssen.org/en/collection/artists/christus-petrus/virgin-dry-tree"
  ],
  "petLam": [
    "The Met · The Lamentation, 91.26.12",
    "https://www.metmuseum.org/art/collection/search/435898"
  ]
},`#Two men with the same head
§1§
^petGrim
§3§
#A visitor with business elsewhere
§5§
^petGrim
§7§
^petGrim
§9§
#How many times could he sit?
§11§
^petGrim
§13§
§14§
^cat48_0
#A husband and wife in a confraternity
§17§
^petTree
§19§
§20§
^petTree
§22§
§23§
^petTree
#What could be added to a portrait?
§26§
^r7Halos
#A job on the scale of a street
§29§
^petThyssen
§31§
#How to move a painting by twenty years
§33§
^cat48_0
§35§
^petLam
#Reading a portrait in London
§38§
^petGrim
§40§
^petTree
§42§
^petGrim`)
})()

;
// research/profile-attributions.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...text.trim().split('\n').filter(Boolean),...ch.lines]
}
extend(129,{
  "r9LouvreDecember": ["Louvre · Brussels December, OA 7323, workshop mark and materials", "https://collections.louvre.fr/ark:/53355/cl010099561"],
  "r9LouvreApril": ["Louvre · Brussels April, OA 7315, weaver’s mark and landscape attribution", "https://collections.louvre.fr/ark:/53355/cl010116743"],
  "orleyLife": [
    "Museo Thyssen-Bornemisza · Bernaert van Orley",
    "https://www.museothyssen.org/en/collection/artists/orley-bernaert-van"
  ],
  "orleyOtto": [
    "The Met · Otto and Adelheid, recto and verso",
    "https://www.metmuseum.org/art/collection/search/337487"
  ],
  "orleyKings": [
    "The Met · Adoration of the Kings, 14.40.706",
    "https://www.metmuseum.org/art/collection/search/192746"
  ]
},`#Seven faces of one prince
§1§
^orleyLife
§3§
^orleyLife
§5§
§6§
^orleyLife
#What could arrive in Brussels?
§9§
^orleyLife
§11§
^orleyKings
#Giving a family a landscape
§14§
^orleyOtto
§16§
^r9LouvreApril
^r9LouvreDecember
§19§
^orleyOtto
#Reading the commission
§22§
^orleyLife
§24§
^orleyKings
§26§
^orleyOtto`)
extend(50,{
  "massLife": [
    "National Gallery of Art · Quentin Massys",
    "https://ngabiographies.org/biographies/quentinmassys"
  ],
  "massAmsterdam": [
    "Rijksmuseum · Virgin and Child, technical report and entry",
    "https://www.rijksmuseum.nl/en/collection/object/Virgin-and-Child--85c5d9eae173eced484edfdc0decbd9d"
  ],
  "massMore": [
    "Royal Collection · Erasmus, RCIN 405759",
    "https://www.rct.uk/collection/405759/desiderius-erasmus-1466-1536"
  ]
},`#The smith’s son before the magistrates
§1§
^massLife
§3§
^massAmsterdam
^massLife
§6§
^massAmsterdam
#A silence in the guild books
§9§
^massAmsterdam
§11§
^massLife
#A portrait for someone who knew the handwriting
§14§
^massMore
§16§
§17§
^massMore
#A line that the camera missed
§20§
^massAmsterdam
§22§
^massAmsterdam
#Three kinds of likeness
§25§
^massMore
§27§
^cat50_2
§29§
^massAmsterdam`)
extend(127,{
  "r9Standen": ["Edith A. Standen · Some Sixteenth-Century Flemish Tapestries Related to Raphael’s Workshop, Metropolitan Museum Journal 4", "https://www.metmuseum.org/met-publications/some-sixteenth-century-flemish-tapestries-the-metropolitan-museum-journal-v-4-1971"],
  "aelFamily": [
    "Paul F. State · Historical Dictionary of Brussels, entries Aelst I–III (book record)",
    "https://books.google.com/books?id=ibgwls_TqlkC"
  ],
  "aelLoom": [
    "Thomas P. Campbell · How Medieval and Renaissance Tapestries Were Made",
    "https://www.metmuseum.org/essays/how-medieval-and-renaissance-tapestries-were-made"
  ]
},`#When the father went away
§1§
§2§
^aelFamily
§4§
^q5bank
^q5rome
^aelFamily
^cat127_2
#The cost of a small face
§10§
^cat127_1
^cat127_2
§13§
^aelLoom
§15§
^cat127_1
#How to make a shadow out of separate colours
§18§
^aelLoom
§20§
^r9Standen
^cat127_2
§23§
^aelLoom
#Reading a workshop account
§26§
^cat127_2
§28§
^aelFamily
§30§
^aelLoom`)
extend(47,{
  r7Franciscan:["National Gallery · The Franciscan portrait and a matching oak support","https://www.nationalgallery.org.uk/paintings/workshop-of-robert-campin-portrait-of-a-franciscan"],
  "campLife": [
    "Museo Thyssen-Bornemisza · Robert Campin",
    "https://www.museothyssen.org/en/collection/artists/campin-robert"
  ],
  "campDaret": [
    "National Gallery · The Virgin and Child in an Interior, NG6514",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-robert-campin-possibly-jacques-daret-the-virgin-and-child-in-an-interior"
  ],
  "campHouse": [
    "Museo Thyssen-Bornemisza · Jacques Daret",
    "https://www.museothyssen.org/en/collection/artists/daret-jacques"
  ]
},`#A master at home in Tournai
§1§
^campHouse
§3§
^campLife
§5§
^campHouse
#What a carpenter can tell us
§8§
§9§
^r7Franciscan
^campDaret
§12§
^campDaret
#A fire in broad daylight
§15§
§16§
^campDaret
#When the sky was gold
§19§
^cat47_2
§21§
^cat47_0
^cat47_2
#Following the evidence
§25§
^campHouse
§27§
^campDaret
§29§
^cat47_2`)
})()
