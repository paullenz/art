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
  'The first surviving notice of his son Agnolo at work takes us away from Florence again. In 1369, three years after Taddeo’s death, Agnolo was assisting his brother Giovanni at the Vatican. A family tree drawn downwards from Giotto through Taddeo to Agnolo misses that sideways relationship. At the moment we can first put Agnolo on a particular job, the other painter we can put beside him is his brother. Agnolo would return to Santa Croce to paint the story of the True Cross. The family’s association with the church survived an interval in which its painters found employment together elsewhere.',
  '^cat82_2'
 ])
 insert('a31','A banker recruits in Venice',[
  'Vasari names Giovanni Bellini as Sebastiano’s teacher, a tradition reported by the Thyssen. The National Gallery allows for training with Giorgione. There is a difference between recognising a painter’s example and knowing who made room for a young man in his shop. A spectator who could see a Venetian altarpiece could learn a great deal about placing a figure above a flight of steps. To find out how the painter arrived at that arrangement beneath the finished surface would ordinarily take much closer access.',
  '^seal','^ng31'
 ])
 insert('a31','The journey to France',[
  'The National Gallery records another event around the unveiling at the Vatican in December 1519. Sebastiano’s first son was born and Michelangelo became his godfather. The relationship that survives for us in the form of drawings and requests for help had acquired obligations in the household too. The date matters. The painter had already shown Lazarus in his studio in May. The choice of godfather tells us how close the two men had become by the end of the undertaking. It cannot explain who devised the figure at its beginning.',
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
  'An interruption in a calendar can outlast everyone who planned it. By 1416 the brothers and the duke were dead. The Nijmegen researchers suggest plague as the probable cause for the brothers. The manuscript cannot diagnose an illness. What it preserves is the awkward practical legacy of a court appointment. A new owner could obtain the painted leaves and a stock of drawings still awaiting colour. The duke could no longer be consulted about what should happen on the next leaf.',
  '^limHome','^limMet'
 ])
 insert('a51','Reading a dispersed altarpiece',[
  'The Roman job continued after Gentile died. Pisanello took it up and left it unfinished in turn. What survives of the paint is a scrap of architectural decoration. For the figures we have to change witnesses. The humanist Bartolomeo Facio singled out the busts of prophets for their resemblance to marble. The drawing by Borromini discussed in the Dizionario Biografico offers evidence about the disposition of the scheme. An indication of how to read the wall and a judgement about the illusion of stone come down to us separately. Neither tells us exactly where the second painter took over.',
  '^r8GentileLife'
 ])

 revise("a6","a12",{"type":"Ducal employment","text":"Two dukes of Burgundy employed these artists a generation apart. The repetition of the name Philip can conceal the change of employer."})
 revise("a6","a13",{"type":"Gestures of grief","text":"Compare an angel on the surviving pedestal of the Great Cross with a human mourner in Rogier’s Descent. The Champmol figure shown here belongs to a Calvary, distinct from the procession around the duke’s tomb."})
 revise("a7","a9",{"type":"One room, two commissions","text":"Brunelleschi designed the Old Sacristy at San Lorenzo. Donatello worked on its bronze doors and coloured stuccoes."})
 revise("a8","a9",{"type":"The Baptistery workshop","text":"Donatello worked on Ghiberti’s first set of bronze doors for the Florentine Baptistery."})
 revise("a7","a11",{"type":"Arches in use","text":"Compare Brunelleschi’s Foundling Hospital arcade with the painted arches of Angelico’s San Marco Annunciation. Similar forms alone cannot establish a shared patron."})
 revise("a12","a21",{"type":"Two court records","text":"Philip the Good’s employment of Jan and Philip the Handsome’s order from Bosch belong to different generations of Burgundian patronage."})
 revise("a83","a51",{"type":"Courtly crowds","text":"Locate the duke at his New Year feast and the first king arriving before the child. What makes a high-ranking person recognisable among so many richly dressed companions?","pics":["83_2","51_1"]})
})()
