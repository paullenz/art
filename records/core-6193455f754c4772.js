// research/tuscan-commissions.js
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
'§46§',
'Open the chapel record below and find the full scene. How much of the night sky and how many trees had to go before the sleepers filled the picture?')
objectFiles['82_1'][3]='Detail of the shepherds and flock. The angel above them is visible in the full scene in the chapel record.'
extend(1,{
  "tuscGold": [
    "Bastian Eclercy · Nimbendekor in der toskanischen Dugentomalerei, pp. 5–6, the Laudesi contract and the tooling of the halos (PDF)",
    "https://noah.nrw/ulbmshsnoah/download/pdf/4283654#page=5"
  ]
},`#Where the saints went
§53§
^1.2
§55§
§56§
^tuscGold
~1_6/2_10
§59§
^r7Ognissanti`)
extend(2,{
  "tuscCross": [
    "Opificio delle Pietre Dure · Ognissanti cross, GR 11053, historical account, support and radiography",
    "https://opificiodellepietredure.cultura.gov.it/attivita/giotto-croce-1315-1320-ca-chiesa-di-ognissanti-firenze/"
  ]
},`#Five iron rings
§65§
§66§
^r7Ognissanti
§68§
^tuscCross
§70§
§71§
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
§60§
^comm8_p3
~3_1/4_5
§63§
^edAnn
§65§
§66§
^r3Pres
^edAnn
§69§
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
§53§
~4_10/4_11
§55§
^tuscCity
^tuscFields
§58§
^tuscHook
§60§
^tuscDance
§62§
§63§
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
§64§
^tuscCenn
§66§
^tuscRule
#Two ways of shielding the eyes
§69§
^cat82_0
§71§
^tuscBar
^tuscCut
^tuscTart
§75§
^tuscSan
§77§
^tuscBar
^tuscTart
#The size of a mouthful
~82_1/82_2
§82§
§83§
§84§
^cat82_1`)
})()

;
// research/italian-commissions-29.js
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
'§29§',
'^itKitchen')

// Keep the photographed face of the pulpit distinct from the one in the film.
const giovanni=library.chapters.a80.lines
const violence=giovanni.indexOf('#Who makes the violence?')
if(violence<0 || giovanni[violence+1]!=='!80_1' || giovanni[violence+3]!=='^cat80_1')throw Error('Check the Pistoia passage')
giovanni.splice(violence+2,2,
'§54§',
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
§56§
§57§
^51.0
§59§
^51.0
§61§
§62§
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
§73§
^itVerse
~81_1/5_9
§76§
^itSiena
§78§
§79§
^itVerse
§81§
^kinney`)
extend(79,{
  "itCioli": [
    "Gianni Cioli · The Crucifixion and Last Judgement on the Pisano pulpits, pp. 223–24, especially the view from the font",
    "https://ftic.discite.it/ppd/documenti/documento.jsp?id_allegato=1793&id_docente=635&s=417CBA3D02E1235407BB17CDF23D3976&t=ATTACH#page=3"
  ]
},`#What can you see from the font?
~79_1/79_2
§66§
^itCioli
§68§
^nicWundram
§70§
^edNic
§72§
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
§71§
^itInscr
§73§
^itInter
§75§
^edGio
§77§
The change gives the pourer an extraordinary responsibility. Put a finger over her and there is little to connect the bed with the water below except the fact that one partly conceals the other. Leave her in place and she bends across the division as easily as someone leaning over the side of a real bed.`)
})()

;
// records/editorial-repairs.js
// Existing records only. Keep each comparison beside the passage it tests.
;(()=>{
 function pair(id,position,anchor,works,reading,keys){
  const chapter=library.chapters[id]
  const i=chapter.lines.findIndex((line,j)=>j===position && (line.startsWith(anchor)||/^§\d+§$/.test(line)))
  if(i<0)throw Error('Missing comparison anchor in '+id)
  chapter.refs=[...new Set([...chapter.refs,...keys])]
  chapter.lines.splice(i+1,0,...(reading?[reading]:[]),...keys.map(k=>'^'+k),'~'+works)
 }
 function revise(from,to,changes){
  const matches=library.ties.filter(t=>t.ids.join('/')===from+'/'+to)
  if(matches.length!==1)throw Error('Ambiguous connection '+from+'/'+to)
  Object.assign(matches[0],changes)
 }
 Object.assign(library.sources,{
  "edAnn": [
    "Pinacoteca Nazionale di Siena · Ambrogio Lorenzetti, Annunciazione, 1344, for the Gabella",
    "https://www.pinacotecanazionalesiena.it/portfolio/dal-palazzo-pubblico-di-siena/"
  ],
  "edSan": [
    "Louvre · Uccello, the counterattack at San Romano",
    "https://collections.louvre.fr/ark%3A/53355/cl010065339"
  ],
  "edPaolo": [
    "Dillian Gordon · Uccello’s early employment, National Gallery catalogue",
    "https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/paolo-uccello"
  ],
  "edBronze": [
    "Smarthistory · The two competition reliefs in the Bargello",
    "https://smarthistory.org/filippo-brunelleschi-and-lorenzo-ghiberti-sacrifice-of-isaac/"
  ]
})
 pair("a0",29,"Study the arch at the foot of the throne in the ","0_9/0_1","At Santa Trinita Cimabue opens up the very place where the Louvre throne presents a solid front. Under the seat there is room for four men with scrolls. At either end a prophet turns his head up towards the child.",["0.2"])
 pair("a2",23,"Imagine the first time a junior assistant was al","2_10/1_6","Look at the lowest pair of angels in Duccio’s Rucellai Madonna. Their knees find no purchase in the gold. Giotto brings his two flower bearers down on to the same strip of ground and lets us measure the rise of the steps against their bodies.",["1.2","r7Ognissanti"])
 pair("a3",52,"There is still room to argue, as many scholars h","3_1/11_1","In Simone and Lippo’s painting the angel’s greeting crosses the gold towards a woman drawing back. At San Marco Fra Angelico makes you look across a column to discover Mary returning Gabriel’s gesture of crossed arms.",["comm8_p3","sanMarcoStairs"])
 pair("a4",25,"In the Annunciation of 1344 the pavement seems t","4_5/3_1","The two Sienese Annunciations had quite different audiences. Simone and Lippo painted for a cathedral altar. Ambrogio made his for the city’s tax office, the Gabella. Where Gabriel’s words span the gap in the cathedral picture, a slender column now stands on the axis of the floor.",["edAnn","3.3"])
 pair("a7",25,"The competition panel gives an unusually close v","7_4/8_8","Find the donkey in each relief. Brunelleschi stretches its back below the altar. With a servant at either end, it fills the bottom lobe. Ghiberti packs all three to one side of a sloping ridge.",["edBronze"])
 pair("a8",22,"The two trial reliefs in the Bargello fit the sa","8_8/7_4","",["edBronze"])
 pair("a10",15,"Ask what Masaccio might have contributed in retu","10_7/15_1","Try looking up twice. In the Trinity you can see deep into the coffers above the cross. Uccello lets you see under Hawkwood’s pedestal, then gives you a remarkably level view of the horse. How much of the rider would disappear if the second view obeyed the first?",["r7Trinity","r6Acuto"])
 pair("a11",13,"^sanMarcoStairs","11_1/10_7","Look through the arches here and in Masaccio’s Trinity. Masaccio draws the eye to a cross on the centre line of a vault. Angelico puts a column almost exactly where a visitor seeking that central figure would look. The action has to be assembled across two openings.",["r7Trinity"])
 pair("a15",33,"London, Florence and Paris now have one panel ea","15_4/15_6","In London a fallen man lies among broken shafts on a conspicuously open stretch of ground. In Paris the horses press almost to the bottom edge. To see how the troops are deploying you have to look above their heads, where the lances fan out.",["r6Gordon","edSan"])
 revise("a0","a1",{"type":"Commission and attribution","text":"A turned throne and ranks of angels connect these pictures visually. The Florentine commission for the Rucellai Madonna names a Sienese painter."})
 revise("a3","a4",{"type":"Cathedral programme","text":"Simone Martini and Lippo Memmi’s Annunciation of 1333 and Ambrogio Lorenzetti’s Presentation of 1342 belonged to the Marian altarpieces in Siena Cathedral."})
 revise("a7","a8",{"type":"Rivals and colleagues","text":"The Bargello preserves their rival trials for the Baptistery doors. The two men later held office together on the cathedral dome.","pics":["7_4","8_8"]})
 revise("a10","a11",{"type":"Painted openings","text":"Look at the space a visitor might imagine entering in Masaccio’s Trinity and Angelico’s Annunciation."})
 revise("a10","a14",{"type":"A vertical axis","text":"The dove of the Holy Spirit offers a precise way to compare the central axes of the Trinity and the Baptism."})
 Object.assign(library.sources,{
  "edLady": [
    "NGA · Portrait of a Lady, provenance and dimensions",
    "https://www.nga.gov/artworks/51-portrait-lady"
  ],
  "edVich": [
    "Fernando Benito Doménech · Prado bulletin, Vich provenance and the 1656 will",
    "https://boletin.museodelprado.es/index.php/bmp/en/article/download/1339/1339/1339"
  ],
  "edHospice": [
    "Hospices Civils de Beaune · The closed wings and the commission",
    "https://musee.hospices-de-beaune.com/le-musee"
  ]
})
 pair("a12",22,"There are other pleasures in the frame. It is pa","12_3/13_5","The photograph here stops inside the frame. Compare the two headdresses instead. Margareta’s pleated linen falls in dense white strips beside her cheeks. In Rogier’s Portrait of a Lady the dark ground shows through the transparent wings of the veil.",["mar","edLady"])
 pair("a13",33,"There is a harder problem in the portraits of Ha","13_5/19_8","The hands change the terms of the comparison. Rogier’s sitter lays one hand across the other at the bottom of the panel. Maria Portinari raises both towards someone beyond the left edge. Her gesture gives the absent neighbour a place.",["edLady","45.0"])
 pair("a14",28,"Federico da Montefeltro generally offered painte","14_4/14_7","In the Baptism the dove hovers above Christ’s head. In the altarpiece the egg hangs above Mary’s. Cover the top of each painting and the joined hands below still mark the centre. The geometry survives a change of subject more readily than the meaning of a suspended white shape.",["r5Brera","r7Baptism"])
 pair("a16",29,"In the Lamentation in Milan, the soles have come","16_8/13_1","Rogier van der Weyden takes us along the length of Christ’s body. We can follow the pull of its weight from one bearer to the next. Mantegna turns the same distance into the short, steep climb from the soles to the chin.",["r6Brera","r9DescentCanon"])
 pair("a17",10,"Follow Gabriel’s arm in the Cestello Annunciatio","17_18/11_1","Fra Angelico gives each speaker a separate arch. Their folded arms rhyme across the column. Botticelli unfolds both gestures and brings the fingertips almost together. Now the interruption is a sliver of air.",["sanMarcoStairs"])
 pair("a43",25,"^p1600DAdamOwn","43_1/10_5","Masaccio gives Adam another use for his hands. The man leaving Eden covers his eyes as he walks. Dürer lets us see Adam looking towards Eve, with a branch in his grasp. The difference in gesture measures the distance between temptation and its consequences. The two views of Masaccio show the same fresco before and after restoration.",["techw11"])
 pair("a31",26,"Compare the weight carried by Christ with the we","31_28/31_27","",["edVich"])
 pair("a34",19,"The red cloak of the central figure gives one re","34_2/34_7","Try to pick out the host at Cana. The central place belongs to Christ, a guest. At the Persian family’s reception the kneeling women direct us towards two standing men, then leave us with the same problem of rank that unsettled the queen mother.",["darius","v26Can"])
 revise("a12","a19",{"type":"Heads and veils","text":"Compare the boundaries of cloth against darkness in Jan’s portrait of Margareta and Memling’s portrait of Maria Portinari."})
 revise("a13","a20",{"type":"Mourning","text":"Follow the hands of the people closest to Christ in the Descent and closest to Mary in the Death of the Virgin."})
 revise("a14","a15",{"type":"Straight lines and turning bodies","text":"How do the painters make us aware of a turn away from the picture plane in the Baptism and the Battle of San Romano?","pics":["14_7","15_4"]})
 // Keep the underlying editorial and deferred chapter order identical.
 function insert(id,heading,lines){
  const chapter=library.chapters[id]
  const at=chapter.lines.indexOf('#'+heading)
  if(at<0)throw Error('Missing section in '+id)
  chapter.lines.splice(at,0,...lines)
 }
 insert('a82','Reading across the three rooms',[
  '§35§',
  '^cat82_2'
 ])
 insert('a31','A banker recruits in Venice',[
  '§5§',
  '^seal','^ng31'
 ])
 insert('a31','The journey to France',[
  '§19§',
  '^lazarus'
 ])
 Object.assign(library.sources,{
  "edCroce": [
    "Opera di Santa Croce · conservation history",
    "https://www.santacroceopera.it/en/catalogue-of-works/cimabue-crucifix/"
  ],
  "edDep": [
    "Web Gallery of Art · colour and the Deposition",
    "https://www.wga.hu/html/l/lorenzet/pietro/1/3arch/3deposit.html"
  ],
  "edMassa": [
    "Musei di Maremma · Ambrogio’s Maestà in Massa Marittima",
    "https://www.museidimaremma.it/en/museums/museum-complex-of-san-pietro-allorto/"
  ],
  "edBirth": [
    "Web Gallery of Art · chapel, dimensions and signature",
    "https://www.wga.hu/html_m/l/lorenzet/pietro/2/15birth.html"
  ],
  "edNat": [
    "Washington · Nativity, dimensions and procession",
    "https://www.nga.gov/artworks/10-nativity-prophets-isaiah-and-ezekiel"
  ],
  "edNap": [
    "Treccani · Giotto at Robert’s court, documents of 1328–33",
    "https://www.treccani.it/enciclopedia/giotto-la-nascita-del-linguaggio-figurativo-moderno-dell-occidente_%28I-classici-della-pittura%29/"
  ],
  "edLouis": [
    "Capodimonte · Louis, Robert and the Angevin succession",
    "https://capodimonte.cultura.gov.it/litalia-chiamo-capodimonte-oggi-racconta-il-san-ludovico-di-tolosa-che-incorona-roberto-dangio-di-simone-martini/"
  ]
})

 revise("a0","a5",{"type":"The weight of the cross","text":"What supports the body in the Santa Croce Crucifix and in the Deposition in the lower church at Assisi?"})
 revise("a1","a3",{"type":"Two audiences for Mary","text":"Start at the outer edge of the gathering in the Rucellai Madonna and the civic Maestà. How far is it from the nearest figure to the throne?"})
 revise("a1","a4",{"type":"The foot of the throne","text":"Compare the Rucellai Madonna with Ambrogio’s Maestà in Massa Marittima. Neither picture is Duccio’s high altarpiece for Siena Cathedral."})
 revise("a1","a5",{"type":"Two births","text":"How does the painter open the front of a building while keeping the room inside it legible?"})
 revise("a2","a3",{"type":"The king as employer and subject","text":"Robert of Anjou appears in two different kinds of evidence, a record of employment and a painted argument about succession."})
 revise("a2","a5",{"type":"Lowering and mourning","text":"Follow the hands nearest Christ’s head in Giotto’s Lamentation and Pietro’s Deposition. How much of the body still needs supporting?"})
 revise("a3","a5",{"type":"Siena Cathedral altars","text":"Compare the separation of the flanking saints from the Annunciation with the view across three adjoining fields in Pietro’s interior."})
 revise("a4","a5",{"type":"Family","text":"Ambrogio and Pietro Lorenzetti were brothers. Kinship alone cannot tell us which employees or premises they shared."})
 Object.assign(library.sources,{
  "edDuomoDon": [
    "Florence Cathedral · Donatello on Ghiberti’s North Door",
    "https://duomo.firenze.it/it/opera-magazine/post/6760/donatello-e-l-opera-del-duomo"
  ],
  "edGoz": [
    "Museo Benozzo Gozzoli · The Gates of Paradise",
    "https://www.museobenozzogozzoli.it/en/discover-benozzo-and-his-museum/benozzo-works/benozzo-in-the-international-scene/visit-of-the-queen-of-sheba-to-king-solomon-and-the-stories-of-saul-and-david/"
  ],
  "edMarco": [
    "Museo di San Marco · Cosimo, Michelozzo and Angelico’s frescoes",
    "https://museitoscana.cultura.gov.it/news/firenze-museo-di-san-marco-il-museo-festeggia-i-150-anni-con-il-ritorno-della-pala-di-san-marco-del-beato-angelico-restaurata-dallu2019opificio-delle-pietre-dure/"
  ],
  "edMichel": [
    "Treccani · Michelozzo’s sculptural collaborations",
    "https://www.treccani.it/enciclopedia/michelozzo/"
  ],
  "edBiondi": [
    "Museo di San Marco · Lucia Biondi on the limits of reconstructing the Strozzi Deposition",
    "https://museodisanmarco.blog/2026/09/25/il-restauro-pittorico-come-traduzione-intervista-a-lucia-biondi-restauratrice-di-tre-opere-di-beato-angelico/"
  ],
  "edOld": [
    "Web Gallery of Art · Donatello’s stuccoes and doors in the Old Sacristy",
    "https://www.wga.hu/html/d/donatell/2_mature/sacristy/index.html"
  ],
  "edBos": [
    "Museum Boijmans Van Beuningen · Bosch, advance payment of September 1504",
    "https://www.boijmans.nl/index.php/collectie/kunstenaars/3077/jheronimus-bosch"
  ]
})
 insert('a83','Reading by the leaf',[
  '§34§',
  '^limHome','^limMet'
 ])
 insert('a51','Reading a dispersed altarpiece',[
  '§41§',
  '^r8GentileLife'
 ])

 revise("a6","a12",{"type":"Ducal employment","text":"Two dukes of Burgundy employed these artists a generation apart. The repetition of the name Philip can conceal the change of employer."})
 revise("a6","a13",{"type":"Gestures of grief","text":"Compare an angel on the surviving pedestal of the Great Cross with a human mourner in Rogier’s Descent. The Champmol figure shown here belongs to a Calvary, distinct from the procession around the duke’s tomb."})
 revise("a7","a9",{"type":"One room, two commissions","text":"Brunelleschi designed the Old Sacristy at San Lorenzo. Donatello worked on its bronze doors and coloured stuccoes."})
 revise("a8","a9",{"type":"The Baptistery workshop","text":"Donatello worked on Ghiberti’s first set of bronze doors for the Florentine Baptistery."})
 revise("a7","a11",{"type":"Arches in use","text":"Compare Brunelleschi’s Foundling Hospital arcade with the painted arches of Angelico’s San Marco Annunciation. Similar forms alone cannot establish a shared patron."})
 revise("a12","a21",{"type":"Two court records","text":"Philip the Good’s employment of Jan and Philip the Handsome’s order from Bosch belong to different generations of Burgundian patronage."})
 revise("a83","a51",{"type":"Courtly crowds","text":"Locate the duke at his New Year feast and the first king arriving before the child. What makes a high-ranking person recognisable among so many richly dressed companions?","pics":["83_2","51_1"]})
 Object.assign(library.sources,{
  "edAnna": [
    "Stadt Regensburg · Bei uns 219, September 2020, p. 16, the purchases with Anna",
    "https://www.regensburg.de/sixcms/media.php/464/bei-uns-219-September-2020.pdf#page=16"
  ]
})
 insert('a56','An employer with a fifty-year memory',[
  '§13§',
  '§14§',
  '^r8SigLife'
 ])
 insert('a67','A borrower with a very particular interest',[
  '§11§',
  '^lucThyssen'
 ])
 insert('a141','Letters on a necklace',[
  '§10§',
  '§11§',
  '^cat141_1','^cat141_0'
 ])
 library.chapters.a138.refs.push('edAnna')
 insert('a138','A view with an address',[
  '§41§',
  '^edAnna'
 ])
 revise("a67","a42",{"type":"Delay","text":"How does a stretch of pale hide or yellow wheat slow the search for people at work?"})
 revise("a128","a127",{"type":"Who directed the workshop?","text":"Compare the Met’s degree of confidence about the weaving of the Last Supper with the alternatives it gives for the Crucifixion. Does identifying the designer settle either question?"})
 revise("a43","a67",{"type":"An exchange in Antwerp","text":"Lucas and Dürer met after both these engravings were made. The record of their exchange does not identify these sheets as the gifts."})
 revise("a44","a43",{"type":"Two ways of cutting a line","text":"Follow the lines inside a skeleton’s chest and across a living torso. What must be cut away to leave a white rib or a dark shadow?"})
 revise("a138","a137",{"type":"Architecture and authority","text":"Judge the distance to the next opening in each building. How much of the route does the figure in front allow you to see?"})
 revise("a143","a137",{"type":"Designer and block cutter","text":"Compare The Three Christian Heroines with Lovers Surprised by Death. What distinguishes the hands of a designer and a cutter when both names belong to both sheets?"})
 Object.assign(library.sources,{
  "edFish": [
    "Vatican Museums · The Miraculous Draught of Fishes",
    "https://www.museivaticani.va/content/dam/museivaticani/pdf/eventi_novita/iniziative/mostre/2024/33_raffaello_pesca_miracolosa_en.pdf#page=1"
  ],
  "edSist": [
    "Vatican Museums · Sistine chronology, 27 October 1481, PDF p. 36",
    "https://www.museivaticani.va/content/dam/museivaticani/pdf/eventi_novita/iniziative/eventi/2014/convegno_sistina_guida_en.pdf#page=36"
  ]
})

 revise("a17","a20",{"type":"Ghirlandaio between two commissions","text":"Ghirlandaio connects a Florentine colleague with a painter whose work travelled from Bruges. How do the grounds for the two connections differ?"})
 revise("a24","a25",{"type":"A contract in Rome","text":"Ghirlandaio and Perugino shared a contract for the Sistine walls. Compare the bystanders in the square with the visitors approaching a bed in Ghirlandaio’s Florentine Birth of the Virgin."})
 revise("a17","a24",{"type":"A Roman commission","text":"Botticelli and Perugino contracted for the Sistine wall paintings in 1481. Compare the intervals between heads in a grove and in a public square."})
 Object.assign(library.sources,{
  "ecLeo": [
    "Louvre · Isabella d’Este, portrait drawing",
    "https://collections.louvre.fr/ark:/53355/cl020111146"
  ],
  "ecPar": [
    "Louvre · Mantegna, Parnassus",
    "https://collections.louvre.fr/ark:/53355/cl010059312"
  ],
  "ecApp": [
    "Gerald S. Davies · Ghirlandaio, Household and Workshop, memorandum of 1 April 1488 (PDF p. 161)",
    "https://resources.warburg.sas.ac.uk/pdf/cna750b2242783.pdf#page=161"
  ],
  "ecSan": [
    "National Gallery · Giuliano da Sangallo and the joint appointment",
    "https://www.nationalgallery.org.uk/paintings/glossary/giuliano-da-sangallo"
  ],
  "ecTomb": [
    "Turismo Roma · Michelangelo, Julius II’s monument",
    "https://turismoroma.it/en/itineraries/michelangelo"
  ],
  "ecTemp": [
    "Turismo Roma · Tempietto at San Pietro in Montorio",
    "https://www.turismoroma.it/en/node/1528"
  ],
  "ecDon": [
    "Italian national catalogue · Donatello’s bronze David",
    "https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900007363"
  ],
  "ecVer": [
    "Italian national catalogue · Verrocchio’s bronze David",
    "https://www.catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900006745"
  ],
  "ecOgn": [
    "Finestre sull’Arte · Ognissanti, the position of Judas",
    "https://www.finestresullarte.info/operadelgiorno/2012/31-domenico-ghirlandaio-ultima-cena.php"
  ]
})
 revise("a16","a22",{"type":"Gonzaga court","text":"Isabella d’Este received a painting for her study from Mantegna and sat for Leonardo. What can we recover of her wishes from the objects alone?"})
 revise("a26","a28",{"type":"Architectural succession","text":"After Bramante died in 1514, Raphael shared responsibility for the new Saint Peter’s. Compare the painted architecture in his earlier fresco with the building as it stands."})
 revise("a26","a22",{"type":"From Milan to Rome","text":"A Roman shrine and a Milanese refectory present different problems of finding the centre. Which one fixes a spectator’s position more firmly?"})
 revise("a26","a27",{"type":"A church and a tomb","text":"Julius II ordered a tomb from Michelangelo before he laid the first stone of the new Saint Peter’s. The monument that eventually housed Moses stands at San Pietro in Vincoli."})
 revise("a22","a27",{"type":"Battle pictures for Florence","text":"For Florence’s council hall the artists planned two battle scenes. Compare the tension before a fight in David with the reaction to an announcement at supper."})
 Object.assign(library.sources,{
  "ecMich": [
    "Treccani · Sebastiano, Michiel’s report and Solomon",
    "https://www.treccani.it/enciclopedia/sebastiano-del-piombo/"
  ],
  "ecSleeve": [
    "National Gallery · Titian, the quilted sleeve and the Fondaco",
    "https://www.nationalgallery.org.uk/paintings/titian-portrait-of-gerolamo-barbarigo"
  ]
})
 revise("a18","a29",{"type":"A tradition about training","text":"The porphyry sarcophagus below the throne at Castelfranco adds height to the separation between the Virgin and the two saints. Does a familiar arrangement of figures tell us who trained its painter?"})
 revise("a29","a31",{"type":"An early collector’s testimony","text":"A Venetian visitor credited more than one artist with The Three Philosophers. How far can we follow his account when looking at the surface?"})
 revise("a30","a33",{"type":"A very short apprenticeship?","text":"Compare Titian’s Assumption with Tintoretto’s Miracle of the Slave. Could the younger painter have studied the public example without working as an apprentice?"})
 revise("a31","a33",{"type":"A crowd witnesses a miracle","text":"Follow Christ’s pointing hand in Sebastiano’s Raising of Lazarus and the gestures of the onlookers in Tintoretto’s Miracle of the Slave. Who understands the event first?"})
 Object.assign(library.sources,{
  "edMet435580": [
    "Met · Christ Crowned with Thorns (32.100.82) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/435580"
  ],
  "edMet435851": [
    "Met · The Meditation on the Passion (11.118) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/435851"
  ],
  "edMet435581": [
    "Met · Portrait of a Young Man (14.40.645) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/435581"
  ],
  "edMet338399": [
    "Met · Studies of a Seated Youth in Armor (54.119) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/338399"
  ],
  "edMet467594": [
    "Met · Virgin and Child (33.23) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/467594"
  ],
  "edMet470304": [
    "Met · Annunciation Triptych (Merode Altarpiece) (56.70a–c) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/470304"
  ],
  "edMet436892": [
    "Met · Madonna and Child (49.7.10) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/436892"
  ],
  "edMet436101": [
    "Met · The Rest on the Flight into Egypt (49.7.21) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/436101"
  ],
  "edMet336222": [
    "Met · Adam and Eve (19.73.1) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/336222"
  ],
  "edMet435641": [
    "Met · Madonna and Child (08.183.1) · object data only (JSON)",
    "https://collectionapi.metmuseum.org/public/collection/v1/objects/435641"
  ]
})
 revise("a129","a127",{"type":"Between paper and loom","text":"What survives of a design when the column changes position and the king still has to kneel? Compare the two Met records before assigning a hand to either object."})
 revise("a66","a43",{"type":"One altarpiece, different responsibilities","text":"Jakob Heller’s Frankfurt altarpiece brought work by both artists into one ensemble. A shared destination does not demonstrate an apprenticeship or a shared workshop."})
 revise("a66","a65",{"type":"A saint in armour","text":"Compare the space allotted to Saint Maurice in Grünewald’s panel and in the painting the Met gives to Cranach and his workshop."})
 revise("a66","a21",{"type":"Finding a creature","text":"Look for the moment when a contour resolves into an animal. Compare the branches of The Owls’ Nest with the attack at Isenheim."})
 revise("a144","a140",{"type":"An abbot and an order","text":"Compare one abbot in the painted Visitation with the ranks of Dominicans on Holbein’s shutters. How do we know where each figure belongs?"})
 revise("a49","a136",{"type":"Making a second version","text":"In Bruges, what could be carried from one painting into another? Compare the outlines with those that a printer could repeat by inking a block again."})
 // Supplemental Met object metadata. Preserve the order of existing numbered references.
 for (const [chapter,keys] of Object.entries({
  "a142": [
    "edMet467594"
  ],
  "a47": [
    "edMet470304"
  ],
  "a55": [
    "edMet436892"
  ],
  "a18": [
    "edMet435641",
    "edMet336222"
  ],
  "a63": [
    "edMet435581",
    "edMet435580"
  ],
  "a64": [
    "edMet435851",
    "edMet338399",
    "edMet436101"
  ]
})) library.chapters[chapter].refs.push(...keys)
 Object.assign(library.sources,{
  "edJoubert": [
    "Persée · Fabienne Joubert, Revue de l’Art 88 (1990), pp. 39–47 · journal record and preview",
    "https://www.persee.fr/doc/rvart_0035-1326_1990_num_88_1_347834"
  ]
})
 revise("a153","a150",{"type":"Dressing two rulers","text":"Compare the space allowed to two rulers’ clothes. The miniature belongs here because of its attribution history. It cannot stand as a secure sample of Teerlinc’s handling."})
 revise("a154","a153",{"type":"Books at work","text":"The royal librarian and the apothecary both sit near an open book. Which details invite a visitor to look over the sitter’s shoulder?"})
 revise("a153","a154",{"type":"Father and son in royal service","text":"Father and son both used the name Janet. Follow the hands in the portraits of the king and the apothecary. How far can a gesture identify the painter?"})
 revise("a155","a153",{"type":"How wide should a king be?","text":"Compare the gap between the curtains around Charles VII with the span of the sleeves of Francis I."})
 revise("a157","a156",{"type":"Reconstructing a viewpoint","text":"How far to one side could you move before losing the gesture? Compare a carved figure finished on three sides with a horse turning on a flat panel."})
 revise("a158","a155",{"type":"Who belongs to the picture?","text":"Compare a single head set apart on the frame at Melun with the faces that press together in the Saint Vincent Panels. Where does a viewer find a possible identity?"})
 revise("a165","a164",{"type":"A church screen and a palace","text":"Compare the shallow space available for figures on a church screen with the reliefs above the windows of a palace. Which gestures could still be read from across a courtyard?"})
 revise("a168","a167",{"type":"Two halls at Hardwick","text":"Compare the stag inside Hardwick Old Hall with the tiers of windows in the New Hall. Use the room descriptions to locate the forest scenes in the second house."})
 library.chapters.a144.refs.push('edJoubert')
 library.sources.ducBohl=["Thomas Bohl · Louvre exhibition catalogue, pp. 29–30, ornament and the proposed sequence (French)","https://api-www.louvre.fr/sites/default/files/2026-06/Cimabue_Francese_doppia-1-32%20extrait%20pour%20site.pdf#page=15"]
 library.chapters.a1.refs.push('ducBohl')
 const ducPair=library.chapters.a1.lines.indexOf('~1_6/0_9')
 if(ducPair<0)throw Error('Check Rucellai comparison')
 library.chapters.a1.lines.splice(ducPair,0,'^ducBohl')
 Object.assign(library.sources,{
  "cimContract": [
    "Silvia Marcheselli · Santa Chiara, pp. 102–03 and documents 1a–b, ASPi 12, fols. 29–30 (Italian and Latin)",
    "https://server.predella.it/Archivio-numeri/56/Mono/5_Marcheselli.pdf#page=15"
  ],
  "cimRecords": [
    "Treccani · Cimabue, the Roman act, Pisa payments and uncertain fate of the panel",
    "https://www.treccani.it/enciclopedia/cenni-di-pepo-detto-cimabue/"
  ],
  "cimTeacher": [
    "National Gallery · glossary, the tradition of teaching Giotto",
    "https://www.nationalgallery.org.uk/paintings/glossary/cimabue"
  ],
  "giottoLife": [
    "Schwarz and Theis · Giottos Leben, pp. 14, 43, 50–53 and documents I a 117–18, pp. 208–12 (German and Latin)",
    "https://e-book.fwf.ac.at/api/object/o%3A148/download#page=16"
  ]
})
 const giottoLife=library.chapters.a2
 const cenni=library.chapters.a0
 function insertAt(ch,title,...lines){
  const i=ch.lines.indexOf(title)
  if(i<0)throw Error('Check passage '+title)
  ch.lines.splice(i,0,...lines)
  for(const line of lines)if(line.startsWith('^')&&!ch.refs.includes(line.slice(1)))ch.refs.push(line.slice(1))
 }
 insertAt(cenni,'^cen','^cimContract',
  '§9§',
  '^cimRecords')
 insertAt(cenni,'^0.0','^cimRecords')
 insertAt(cenni,'#The painter at the choir screen','^r7Dante',
  '§35§',
  '^0.2','^cimTeacher','^r7Ognissanti','~0_1/2_10')
 insertAt(giottoLife,'#Ciuta’s side of the business','^giottoLife','^26.0')
 insertAt(giottoLife,'^gio','^giottoLife')
 // Read the pre-flood plate against the church's two later views.
 library.sources.croceTreatment=["Opera di Santa Croce · the flood and Umberto Baldini’s treatment of losses (Italian)","https://www.santacroceopera.it/60-anni-di-alluvione/il-crocifisso-di-cimabue-oltre-lalluvione-prima-del-1288/"]
 const cross=library.chapters.a0
 const floor=cross.lines.indexOf('#A cross seen from the floor')
 if(floor<0 || cross.lines[floor+3]!=='#The cost of being somebody’s predecessor')throw Error('Check Cimabue cross sequence')
 cross.refs.push('edCroce','croceTreatment','edDep')
 cross.lines.splice(floor+3,0,
  '^edCroce',
  '§27§',
  '^croceTreatment',
  '~0_4/5_4',
  '§30§',
  '^edDep')
})()

;
// records/florence-1401.js
;(()=>{
// Keep the course, the chapters and the guided pictures on the same source records.
Object.assign(library.sources,{
  "fPippo": [
    "Treccani · Brunelleschi, guild dates, the Pistoia workshop and the Roman journey (Italian)",
    "https://www.treccani.it/enciclopedia/filippo-brunelleschi_%28Dizionario-Biografico%29/"
  ],
  "fPistoia": [
    "Italian national catalogue · San Giovanni Evangelista, attribution and the revision of the Pistoia agreement (Italian)",
    "https://catalogo.cultura.gov.it/detail/HistoricOrArtisticProperty/0900126097-1_23_1"
  ],
  "fMemoir": [
    "Lorenzo Ghiberti · Commentarii, II, section 19, pp. 45–46, Schlosser edition (Italian)",
    "https://resources.warburg.sas.ac.uk/pdf/cnh955b2403138.pdf#page=61"
  ],
  "fAccounts": [
    "Finestre sull’Arte · the biographer’s account of the two entries, with photographs",
    "https://www.finestresullarte.info/en/works-and-artists/the-1401-competition-that-changed-art-history-the-challenge-between-ghiberti-and-brunelleschi"
  ],
  "fNanni": [
    "Romano Nanni · Il Badalone, pp. 66–72, privilege, river transport and the disputed loss (Italian)",
    "https://oajournals.fupress.net/index.php/asf/article/download/8006/8004/7883#page=2"
  ],
  "fJune": [
    "Cathedral works · 12 June 1427, low water and two deadlines, II 2 1, f. 61r (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C114/T003/TBLOCK00.HTM"
  ],
  "fDec": [
    "Cathedral works · 4 December 1427, revised terms for the marble, f. 72v (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C136/T009/TBLOCK00.HTM"
  ],
  "fMay": [
    "Cathedral works · 12 May 1428, eight days to move the marble, f. 83v (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C156/T006/TBLOCK00.HTM"
  ],
  "fOct": [
    "Cathedral works · 1 October 1428, authority to hire carts, f. 92r (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C173/T007/TBLOCK00.HTM"
  ],
  "fClose": [
    "Cathedral works · 3 December 1432, the four destinations and settlement, f. 191v (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C353/T001/TBLOCK00.HTM"
  ],
  "fWright": [
    "Alison Wright · The Politics of the Gilded Body, pp. 9–10, especially note 16 on the trial for gilding",
    "https://discovery.ucl.ac.uk/id/eprint/10109060/3/Wright_Politics%20of%20the%20Gilded%20Body%20with%20figs.%20post%20AW.pdf#page=9"
  ],
  "fFlog": [
    "Opera di Santa Maria del Fiore · Flagellation, position on the door and the four attendants (Italian)",
    "https://catalogo.duomo.firenze.it/operedarte/4323"
  ],
  "fBack": [
    "Opera di Santa Maria del Fiore · North Doors seen from inside",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/galleria-delle-sculture/9253/lorenzo-ghiberti-retro-della-porta-nord-di-ghiberti"
  ],
  "fSize": [
    "Zanichelli · the two bronzes illustrated together, p. 17, figs 15.23–24 (Italian)",
    "https://staticmy.zanichelli.it/catalogo/assets/9788808840202_04_CAP.pdf#page=17"
  ],
  "fMatt": [
    "Opificio delle Pietre Dure · Saint Matthew, the failed pour, silver inlay and surviving gold (Italian)",
    "https://opificiodellepietredure.cultura.gov.it/attivita/lorenzo-ghiberti-san-matteo-1419-1422-chiesa-di-orsanmichele-firenze/"
  ],
  "fNiche": [
    "Web Gallery of Art · Saint Matthew and his tabernacle, photograph and commentary",
    "https://www.wga.hu/html_m/g/ghiberti/various/st_matt1.html"
  ],
  "fJohn": [
    "Web Gallery of Art · Saint John the Baptist at Orsanmichele",
    "https://www.wga.hu/html_m/g/ghiberti/various/st_john.html"
  ],
  "fOrs": [
    "Musei del Bargello · Orsanmichele, position of the original statues and guide to the collection",
    "https://bargellomusei.it/wp-content/uploads/2024/01/ORS-brochure-1.pdf"
  ],
  "fCossa": [
    "Palazzo Medici Riccardi · the executors, permission to build, payments and attributions (Italian)",
    "https://mediateca.palazzomediciriccardi.it/works_and_environment/monumento-funerario-dellantipapa-giovanni-xxiii-baldassarre-coscia-o-cossa/"
  ],
  "fOpera": [
    "Opera di Santa Maria del Fiore · the Cossa monument, height, location and heraldry",
    "https://duomo.firenze.it/en/discover/baptistry/9144/"
  ],
  "fImages": [
    "Web Gallery of Art · full views, inscription, effigy and canopy",
    "https://www.wga.hu/html/d/donatell/1_early/antipope/index.html"
  ],
  "fVigil": [
    "Alison Wright · The Politics of the Gilded Body, pp. 30–36 and 39–42, the funeral and the light on the effigy",
    "https://discovery.ucl.ac.uk/id/eprint/10109060/3/Wright_Politics%20of%20the%20Gilded%20Body%20with%20figs.%20post%20AW.pdf#page=30"
  ],
  "fAbraham": [
    "Opera di Santa Maria del Fiore · Stories of Abraham, the servants and the arrest of the knife (Italian)",
    "https://catalogo.duomo.firenze.it/operedarte/1324"
  ]
})
function passage(id,anchor,remove,body){
 const c=library.chapters[id],i=c.lines.indexOf(anchor)
 if(i<0||c.lines.lastIndexOf(anchor)!==i)throw Error('Check Florence insertion in '+id+' '+anchor)
 const rows=body.trim().split('\n')
 for(const line of rows)if(line.startsWith('^')){
  const key=line.slice(1)
  if(!library.sources[key])throw Error('Missing source '+key)
  if(!c.refs.includes(key))c.refs.push(key)
 }
 c.lines.splice(i,remove,...rows)
}

passage('a7','#How much of Rome did two friends measure?',0,`
#A trial before the famous trial
§6§
§7§
^fPippo
§9§
§10§
^fPistoia
§12§
^fPippo
^fPistoia
`)

passage('a7','#An experiment you had to stand inside',0,`
#How to lose a commission
§40§
§41§
^fAccounts
§43§
§44§
^r8BrunBargello
^fSize
`)

passage('a7','#A hole held up in the air',0,`
#The architect’s boat
§71§
§72§
^fNanni
§74§
^fJune
§76§
^fDec
§78§
^fMay
^fOct
§81§
^fClose
§83§
^fNanni
`)


passage('a8','#The education of a workshop',0,`
#Counting the men in the room
§26§
§27§
^fMemoir
^ghi
§30§
§31§
^fMemoir
^fAccounts

#Three reliefs a year
§36§
§37§
^ghi
§39§
§40§
^ghi
^r7NorthDoor
§43§
^fBack
^ghi
§46§
^ghi
`)

passage('a8','#The man on the other side of the glass',0,`
#The price of a second pour
§58§
§59§
^fJohn
^ghi
§62§
^fNiche
§64§
^fMatt
§66§
§67§
^fMatt
^ghi
§70§
^fOrs
`)


passage('a9','#A school without a register',0,`
#A tomb that must leave room to walk
§16§
§17§
^fVigil
§19§
^fOpera
^fCossa
§22§
^fImages
§24§
^fCossa
^fOpera

#When did the partners start?
§29§
§30§
^fCossa
§32§
^fImages
^fCossa
§35§
§36§
^fVigil
`)


const history=library.chapters.t9
const oldVerdict=history.lines.find(s=>s.startsWith('The accounts of the competition differ'))
// In the published reader superseded sentences remain literal in their original source.
if(!oldVerdict)throw Error('Check the account of the Baptistery jury')
passage('t9',oldVerdict,1,`
§15§
^fMemoir
^fAccounts
#A competition for the surface
§19§
§20§
^fWright
§22§
§23§
^fWright
^ghi
`)
passage('t9','#The public already knew how to read a door',0,`
#An old subject in a new place
§31§
^ghi
§33§
^fAbraham
§35§
~8_8/8_5
`)

const lesson=foundations.lessons[9]
if(lesson[0]!=='The tender and the verdict')throw Error('Check week 11')
const place=lesson.indexOf('#File two reports')
if(place<0)throw Error('Check concluding exercise')
for(const key of ['fMemoir','fWright'])foundations.sources[key]=library.sources[key]
lesson.splice(place,0,
 '#Check the clerk’s arithmetic',
 'On printed page 46 of the first reading, put a mark beside each name from Filippo to Lamberti. Find the two words fumo sei immediately afterwards. They mean “we were six”. Write the number of competitors you would put on a museum label and underline the part of your answer that the reader could challenge.',
 '@fMemoir',
 '?What can I check without reading Italian?|You can check that there are six names before that phrase, that Lorenzo has yet to name himself in the list and that the number 34 further down the page refers to the judges. The vote is being reported by one of the competitors. This page is a printed edition of his account.',
 'Now return to your first vote. If you used the colour of either relief as evidence for its maker’s skill, read Alison Wright’s note 16 on page 9. Make a second version of your sentence which gives the designer credit only for what you can still defend. If you voted on other grounds, explain whether the decision to test gilders might have mattered to the guild’s timetable.',
 '@fWright')
})()
