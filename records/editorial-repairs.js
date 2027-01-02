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
 pair("a2",23,"Imagine the first time a junior assistant was al","2_10/1_6","The lowest pair of angels in Duccio’s Rucellai Madonna provides a useful comparison. Their knees find no purchase in the gold. Giotto brings his two flower bearers down on to the same strip of ground and lets us measure the rise of the steps against their bodies.",["1.2","r7Ognissanti"])
 pair("a3",52,"There is still room to argue, as many scholars h","3_1/11_1","In Simone and Lippo’s painting the angel’s greeting crosses the gold towards a woman drawing back. At San Marco Fra Angelico makes you look across a column to discover Mary returning Gabriel’s gesture of crossed arms.",["comm8_p3","sanMarcoStairs"])
 pair("a4",25,"In the Annunciation of 1344 the pavement seems t","4_5/3_1","The two Sienese Annunciations had quite different audiences. Simone and Lippo painted for a cathedral altar. Ambrogio made his for the city’s tax office, the Gabella. Where Gabriel’s words span the gap in the cathedral picture, a slender column now stands on the axis of the floor.",["edAnn","3.3"])
 pair("a7",25,"The competition panel gives an unusually close v","7_4/8_8","Find the donkey in each relief. Brunelleschi stretches its back below the altar. With a servant at either end, it fills the bottom lobe. Ghiberti packs all three to one side of a sloping ridge.",["edBronze"])
 pair("a8",22,"The two trial reliefs in the Bargello fit the sa","8_8/7_4","",["edBronze"])
 pair("a10",15,"Ask what Masaccio might have contributed in retu","10_7/15_1","Try looking up twice. In the Trinity you can see deep into the coffers above the cross. Uccello lets you see under Hawkwood’s pedestal, then gives you a remarkably level view of the horse. How much of the rider would disappear if the second view obeyed the first?",["r7Trinity","r6Acuto"])
 pair("a11",13,"^sanMarcoStairs","11_1/10_7","Look through the arches here and in Masaccio’s Trinity. Masaccio draws the eye to a cross on the centre line of a vault. Angelico puts a column almost exactly where a visitor seeking that central figure would look. The action has to be assembled across two openings.",["r7Trinity"])
 pair("a15",33,"London, Florence and Paris now have one panel ea","15_4/15_6","In London a fallen man lies among broken shafts on a conspicuously open stretch of ground. In Paris the horses press almost to the bottom edge. To see how the troops are deploying you have to look above their heads, where the lances fan out.",["r6Gordon","edSan"])
 revise("a0","a1",{"type":"Commission and attribution","text":"A turned throne and ranks of angels connect these pictures visually. The Florentine commission for the Rucellai Madonna names a Sienese painter."})
 revise("a3","a4",{"type":"Cathedral programme","text":"Siena Cathedral’s Marian altarpieces included the Annunciation that Simone Martini and Lippo Memmi painted in 1333 and Ambrogio Lorenzetti’s Presentation of 1342."})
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
 pair("a12",22,"The frame is painted to resemble costly stone.","12_3/13_5","The photograph here stops inside the frame. Margareta’s pleated linen falls in dense white strips beside her cheeks; in Rogier’s Portrait of a Lady the dark ground shows through the transparent wings of the veil.",["mar","edLady"])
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
  'The first surviving notice of his son Agnolo at work takes us away from Florence again. In 1369, three years after Taddeo’s death, Agnolo was assisting his brother Giovanni at the Vatican. A family tree drawn downwards from Giotto through Taddeo to Agnolo misses that sideways relationship. Agnolo would return to Santa Croce to paint the story of the True Cross. The family’s association with the church survived an interval in which its painters found employment together elsewhere.',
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
 revise("a1","a5",{"type":"Two births","text":"How does each painter open the front of a building and still let us see how far the room goes back?"})
 revise("a2","a3",{"type":"The king as employer and subject","text":"Robert of Anjou appears in two different kinds of evidence, a record of employment and a painted argument about succession."})
 revise("a2","a5",{"type":"Lowering and mourning","text":"Follow the hands nearest Christ’s head in Giotto’s Lamentation and Pietro’s Deposition. How much of the body still needs supporting?"})
 revise("a3","a5",{"type":"Siena Cathedral altars","text":"In the Annunciation the flanking saints stand apart from the central scene. In Pietro’s interior we can see across all three panels."})
 revise("a4","a5",{"type":"Family","text":"Ambrogio and Pietro Lorenzetti were brothers. Kinship alone cannot tell us whether they shared employees or premises."})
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
 revise("a12","a21",{"type":"Two court records","text":"Philip the Good employed Jan. Philip the Handsome ordered a painting from Bosch. The two court records belong to different generations of Burgundian patronage."})
 revise("a83","a51",{"type":"Courtly crowds","text":"Locate the duke at his New Year feast and the first king arriving before the child. What makes a high-ranking person recognisable among so many richly dressed companions?","pics":["83_2","51_1"]})
 Object.assign(library.sources,{
  "edAnna": [
    "Stadt Regensburg · Bei uns 219, September 2020, p. 16, the purchases with Anna",
    "https://www.regensburg.de/sixcms/media.php/464/bei-uns-219-September-2020.pdf#page=16"
  ]
})
 insert('a56','An employer with a fifty-year memory',[
  'The family in Cortona complicates any attempt to trace Luca’s education to a single master elsewhere. According to the Dizionario Biografico, his father Gilio and successive generations before him had practised painting there. Luca was the only child of Gilio and Bartolomea. Even the modest processional banners that occupied some of his early working years belong in an account of how a local trade sustained a family.',
  'Luca and Gallizia Carnesecchi had four children. We know more about his obligations to his neighbours than about how the household fitted around his absences. Between 1480 and 1523 he served twelve times as one of Cortona’s priors. A list of distant commissions makes him seem perpetually on the road. The elections give us a reason to keep looking for him at home.',
  '^r8SigLife'
 ])
 insert('a67','A borrower with a very particular interest',[
  'There is a gap in that account of his education. The sequence of lessons with Hugo and then Cornelis comes down through Van Mander, as the Thyssen biography explains. Even if we accept both names, who taught Lucas to cut a copper plate? A painter could show him how to distribute figures along a road. How hard to push the burin as the road narrows to a hairline is a different lesson. The surviving impressions show how early he had learnt it. They leave the teacher unnamed.',
  '^lucThyssen'
 ])
 insert('a141','Letters on a necklace',[
  'How much can a family portrait tell us about a workshop? The Kunstmuseum Basel places both sons in their father’s Augsburg workshop for their first instruction. Hans Reinhardt, writing about Ambrosius in the Neue Deutsche Biographie, treats that training as probable. The drawing establishes the father’s scrutiny of his sons. It tells us little about what they saw him do.',
  'A better indication of how early Ambrosius could work for someone outside the family comes from Lake Constance. Reinhardt accepts a Madonna dated 1514 for Johannes von Botzheim, a canon of Constance Cathedral. The patron’s name puts a churchman in the story before the Basel printers enter it.',
  '^cat141_1','^cat141_0'
 ])
 library.chapters.a138.refs.push('edAnna')
 insert('a138','A view with an address',[
  'One person disappears when we use the house as a measure of the painter’s earnings. The city of Regensburg names his wife Anna as a joint buyer in 1513 and distinguishes a dwelling in the Bachgasse from a garden house on the western outskirts. Both purchases belong to the history of the couple. To calculate how much Albrecht could afford to risk on a print we would first need to know what each brought to the transaction and how much of their wealth remained available in cash.',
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

 revise("a17","a20",{"type":"Ghirlandaio between two commissions","text":"Ghirlandaio connects his Florentine colleague Botticelli with Hugo van der Goes, whose work travelled from Bruges. How do the grounds for the two connections differ?"})
 revise("a24","a25",{"type":"A contract in Rome","text":"Ghirlandaio and Perugino shared a contract for the Sistine walls. Compare the bystanders in the square with the visitors approaching a bed in Ghirlandaio’s Florentine Birth of the Virgin."})
 revise("a17","a24",{"type":"A Roman commission","text":"Botticelli and Perugino contracted for the Sistine wall paintings in 1481. Compare the intervals between heads in Perugino’s painted square with those in the grove of Botticelli’s Primavera."})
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
 revise("a18","a29",{"type":"A tradition about training","text":"At Castelfranco a porphyry sarcophagus under the throne raises the Virgin still higher above the two saints. Does a familiar arrangement of figures tell us who trained its painter?"})
 revise("a29","a31",{"type":"An early collector’s testimony","text":"A Venetian visitor credited more than one artist with The Three Philosophers. How far can we follow his account when looking at the surface?"})
 revise("a30","a33",{"type":"A very short apprenticeship?","text":"Compare Titian’s Assumption with Tintoretto’s Miracle of the Slave. Could the younger painter have studied the Assumption in public without serving an apprenticeship in Titian’s shop?"})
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
 revise("a66","a43",{"type":"One altarpiece, different responsibilities","text":"Jakob Heller’s Frankfurt altarpiece brought work by both artists into one ensemble. A shared destination does not demonstrate an apprenticeship or a shared workshop. Dürer’s engraving here was a separate undertaking."})
 revise("a66","a65",{"type":"A saint in armour","text":"Compare the space allotted to Saint Maurice in Grünewald’s panel and in the painting the Met gives to Cranach and his workshop."})
 revise("a66","a21",{"type":"Finding a creature","text":"Look for the moment when a contour resolves into an animal. Compare the branches of The Owls’ Nest with the attack at Isenheim."})
 revise("a144","a140",{"type":"An abbot and an order","text":"Compare one abbot in the painted Visitation with the ranks of Dominicans on Holbein’s shutters. How do we know where each figure belongs?"})
 revise("a49","a136",{"type":"Making a second version","text":"In Bruges, what could David carry from one painting of the Virgin and Child into another? Compare their outlines with those that a printer could repeat by inking a block again."})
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
 revise("a153","a150",{"type":"Dressing two rulers","text":"Compare the space allowed to two rulers’ clothes. The miniature was once attributed to Levina Teerlinc. We cannot safely judge her handling from it."})
 revise("a154","a153",{"type":"Books at work","text":"The royal librarian and the apothecary both sit near an open book. Which details invite a visitor to look over the sitter’s shoulder?"})
 revise("a153","a154",{"type":"Father and son in royal service","text":"Father and son both used the name Janet. Follow the hands in the portraits of the king and the apothecary. How far can a gesture identify the painter?"})
 revise("a155","a153",{"type":"How wide should a king be?","text":"Compare the gap between the curtains around Charles VII with the span of the sleeves of Francis I."})
 revise("a157","a156",{"type":"Reconstructing a viewpoint","text":"How far to one side could you move before losing the gesture? Compare a carved figure finished on three sides with a horse turning on a flat canvas."})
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
  'In the apse of Pisa Cathedral the difficulty is almost reversed. The figure of Saint John the Evangelist survives, and so do the records of payments to Cenni for the mosaic. From the pavement John’s face has to make sense beside the figure of Christ. The records narrow the distance between an artist’s name and a surviving figure. They cannot guide the eye to the last piece of glass he set himself.',
  '^cimRecords')
 insertAt(cenni,'^0.0','^cimRecords')
 insertAt(cenni,'#The painter at the choir screen','^r7Dante',
  'The Uffizi calls Giotto Cimabue’s pupil. The National Gallery glossary presents the relationship as a tradition. The difference is worth keeping in mind when comparing the two great Madonnas. Both painters let us look through the furniture. In Cimabue’s picture the openings give four men room beneath the Virgin. In Giotto’s, two bearded faces appear through the sides of the throne, almost level with the child’s face. The slender shafts cut across their halos. How much of that change would require access to a master’s drawings? A visitor to a church could have seen what a painted opening made possible.',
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
  'Look at the church’s detail of John at the right end of the cross. Patches of a quieter colour interrupt the red of his mantle. About sixty per cent of the paint on the cross was lost. Umberto Baldini’s method, called astrazione cromatica, used strokes of colour related to the surviving paint around a loss. From the floor the eye can carry the red across the gap. Close up, the strokes stop well short of inventing the path of a fold through it. A garment can become legible again while the drawing of it remains lost.',
  '^croceTreatment',
  '~0_4/5_4',
  'In the earlier photograph Christ’s fingertips almost touch the little compartments occupied by Mary and John. John rests his head in his hand. What looks at first like another hand against his cheek belongs to Christ, separated from him by the narrow gold border. The bare beam in Pietro Lorenzetti’s Deposition at Assisi offers a comparison. Below it on the left a mourner bends to press a face against the hand hanging down. A small interval that the Florentine painter kept open has closed.',
  '^edDep')
})()
