// A reviewed edge describes one proposition. The source may support a narrower
// statement than the comparison. No automatic classification of legacy prose.
const ConnectionPaths = (() => {
  'use strict'
  const kinds = {
    'documented-contact':'Documented contact',
    'possible-access':'Possible access',
    influence:'Influence',
    'visual-analogy':'Visual analogy',
    'teaching-comparison':'Teaching comparison',
    attribution:'Attribution',family:'Family',training:'Training'
  }
  const evidence = {documented:'Documented',observed:'Observed',inferred:'Inferred',disputed:'Disputed'}
  const extra = {
    holAges:['National Gallery · The two age inscriptions, p. 3','https://www.nationalgallery.org.uk/media/31357/notes_holbein-ambassadors.pdf#page=3'],
    casciaTriptych:['Museo Masaccio · The San Giovenale Triptych','https://www.museomasaccio.it/en/the-triptych/'],
    marcoLoggia:['Museo di San Marco · Antonio Paolucci on the Annunciation','https://museodisanmarco.blog/2024/02/06/san-marco-impareggiabile-luogo-dello-spirito-il-museo-e-lannunciazione-di-beato-angelico-nelle-parole-di-antonio-paolucci/'],
    competitionRelief:['Museo Nazionale del Bargello · Brunelleschi and Ghiberti competition reliefs','https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900287016'],
    castileFamily:['PARES · Alonso Berruguete, family and career','https://pares.cultura.gob.es/ParesBusquedas20/catalogo/autoridad/64389'],
    juniInocencio:['Museo Nacional de Escultura · retable by Juni and Inocencio Berruguete','https://ceres.mcu.es/pages/Main?idt=5684&inventary=A26conjunto&museum=MNEV&table=FMUS'],
    henriquesMarriage:['eViterbo, NOVA FCSH · Francisco Henriques, family and commissions','https://eviterbo.fcsh.unl.pt/wiki/Francisco_Henriques'],
    viseuTeam:['Museu Nacional Grão Vasco · early cathedral retable and disputed authorship','https://www.museunacionalgraovasco.gov.pt/?p=258'],
    cranachWords:['Met · Luther as an Augustinian Monk, 20.64.21','https://www.metmuseum.org/art/collection/search/358260'],
    gaddiMeal:['Santa Croce · Taddeo Gaddi, Tree of Life and Last Supper','https://www.santacroceopera.it/en/catalogue-of-works/tree-of-life-and-last-supper-taddeo-gaddi/'],
    mehmet:['National Gallery · Gentile Bellini, The Sultan Mehmet II','https://www.nationalgallery.org.uk/paintings/gentile-bellini-the-sultan-mehmet-ii'],
    fontanaKeys:['Smarthistory · Fontana at the spinet','https://smarthistory.org/lavinia-fontana-self-portrait-spinet/'],
    hemessenEasel:['Smarthistory · Hemessen at the easel alongside Anguissola','https://smarthistory.org/sofonisba-anguissola/'],
    nelliHall:['Santa Maria Novella · Nelli’s Last Supper','https://www.smn.it/en/magazine/the-last-supper-by-plautilla-nelli-in-santa-maria-novella/'],
    perspective:['Max Planck Institute · Reconstructing the geometry','https://www.mpiwg-berlin.mpg.de/research/projects/FG_Dupre_Masaccio_Elements_Painting'],
    padua:['The Met · Italian Paintings, vol. 4, Mantegna (PDF)','https://resources.metmuseum.org/resources/metpublications/pdf/Italian_Paintings_A_Catalogue_of_the_Collection_of_The_Metropolitan_Museum_of_Art_Vol_4_North_Ita.pdf#page=43'],
    francis:['The Frick Collection · Saint Francis','https://www.frick.org/blogs/curatorial/mapping_provenance_bellinis_st_francis_desert'],
    room:['National Gallery · NG186','https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait']
  }
  const reviews=[
    ["a56","a17","visual-analogy","observed","The Met identifies Domitian and Caracalla in the top corners of Signorelli’s ornament. At the far left of Primavera, Mercury reaches into the branches. One painter makes antiquity part of the surface behind a sacred figure, the other gives a god the run of the garden.",["cat56_1","study11_f17"]],
    ["a67","a42","visual-analogy","observed","A cow almost spans the interval from the man’s hand to the woman’s pail. Follow the curve of its back to move between the workers. In The Harvesters the edge of the standing grain takes a much longer route from the reapers towards the group at lunch.",["cat67_2","cat42_1"]],
    ["a128","a127","attribution","disputed","The Met distinguishes a probable Pannemaker weaving for the Last Supper from a possible one for the Crucifixion. For the latter its detailed record favours Pieter van Aelst the Younger. The silver in the textile can tell us about expenditure without deciding between the two men.",["cat128_0","cat127_2"]],
    ["a43","a67","documented-contact","documented","The Thyssen biography records an exchange of prints in Antwerp in 1521. Adam and Eve dates from 1504 and the Conversion from 1509. We can compare the full height of the nude pair with the little bodies on the road, but neither composition could have resulted from that meeting.",["lucThyssen","p1600DAdamOwn","cat67_3"]],
    ["a44","a43","teaching-comparison","documented","The Met names Holbein as draughtsman and Hans Lützelburger as printmaker on The Countess. The narrow gaps between the ribs had to survive the cutting of the wood. In Adam and Eve Dürer could cut the dark line itself into copper.",["holObj6","p1600DAdamOwn"]],
    ["a44","a12","visual-analogy","observed","The National Gallery locates Holbein’s name and date low behind Dinteville. Van Eyck sets his writing above a mirror where two visitors appear. Proximity makes the temptation to name a witness especially strong. The mirror gives neither visitor a name.",["cat44_1","t13study2"],"The portrait as an inscribed object"],
    ["a137","a135","training","documented","The Städel dates the start of Burgkmair’s apprenticeship with Schongauer in Colmar to 1489 or 1490, after instruction from his father Thoman. There is evidence for a teacher here. It would take a closer match to show that the younger man had a particular print before him.",["cat137_0","cat135_4","cat137_4"]],
    ["a138","a137","visual-analogy","observed","In the synagogue porch we can count successive pointed arches above a walking man. Burgkmair’s horse and rider barely fit beneath the top of the sheet. The rider shuts off our view of much of the building, where the pedestrian helps us measure the space left to cross.",["cat138_4","cat137_5"]],
    ["a140","a44","family","documented","Berlin identifies the sitter on the right as Hans the Younger and the draughtsman as his father. The son’s portrait of Hertenstein allows us to reverse the question. Where did a painter once scrutinised at close quarters ask a sitter to direct his eyes?",["holBook","holObj2"]],
    ["a141","a140","family","documented","Berlin identifies Ambrosius on the left of his father’s sheet. The name belongs to the painter of the brown-haired boy. There is no reason to transfer the identification to the child he painted.",["holBook","cat141_0","cat141_4"]],
    ["a141","a44","family","documented","The Basel museum places both brothers in the city in 1515. The Met dates Hans’s Hertenstein to 1517 and the Hermitage dates the young man by Ambrosius to 1518. Those dates give us a close comparison without establishing where the two pictures were painted.",["cat141_1","holObj2","r9HermCatalogue"]],
    ["a143","a137","teaching-comparison","documented","Both Met records credit Burgkmair with the design and Jost de Negker with cutting the block. Follow the black contours round the shields of the Heroines, then look at the pale arm against masonry in the Lovers. A second tone changes how much work the outline has to do.",["cat143_3","cat137_4"]],
    ["a6","a12","teaching-comparison","documented","The Chartreuse credits Philip the Bold with the commission for the great Calvary. The National Gallery places Jan in the service of Philip the Good from 1425. An appointment to the household and an order for a monument are different ways to sustain a career.",["r5Site","12.0"]],
    ["a6","a13","visual-analogy","observed","At Champmol a raised forearm almost meets the angel’s eye. At the right of the Descent the Magdalen bends her whole body over clasped hands. One figure hides part of a face, the other leaves the face exposed.",["r5Site","r9DescentCanon"]],
    ["a7","a9","teaching-comparison","documented","The roundels and the arched reliefs above the doors can be located within Brunelleschi’s architectural divisions. Sharing the building does not tell us how far the architect approved of the sculptor’s decisions.",["38.0","edOld"]],
    ["a8","a9","documented-contact","documented","Florence Cathedral’s account distinguishes two north doors. Donatello assisted in Ghiberti’s enterprise at the Baptistery and took independent commissions at the cathedral’s Porta della Mandorla. Confusing the buildings would change his employment status.",["edDuomoDon","r7NorthDoor"]],
    ["a8","a11","teaching-comparison","documented","The Gozzoli museum records work in two media. An assistant who participated in making the Gates of Paradise also worked with Angelico in a papal chapel. Benozzo provides a link without requiring Ghiberti and Angelico to have worked as partners.",["edGoz","32.0"]],
    ["a9","a11","teaching-comparison","documented","Treccani places Michelozzo alongside Donatello on the exterior pulpit at Prato. The San Marco museum identifies Michelozzo as architect of the convent where Angelico painted. One artist connects a sculptural partnership with a different building campaign.",["edMichel","edMarco"]],
    ["a10","a17","teaching-comparison","documented","Filippino’s place in Botticelli’s workshop and his later interventions at the Brancacci Chapel belong to separate stages in his career. A later painter joining a cycle could study Masaccio’s figures without having met him.",["42.0","masFlorence"]],
    ["a11","a14","teaching-comparison","documented","The restored Strozzi Deposition separates the work on the pinnacles and predella from the central scene. In Arezzo the earlier painter’s Evangelists occupy the vault. The distribution of work survives more clearly than the terms of either handover.",["edBiondi","65.0"]],
    ["a17","a22","teaching-comparison","documented","The Uffizi identifies Filippino’s Adoration as the replacement for Leonardo’s unfinished panel. The Botticelli shown here belongs to another commission. Its elevated group offers a way of measuring how far Leonardo brings the child down among the visitors.",["39.1","r6Lama","magi","42.0"]],
    ["a7","a11","visual-analogy","observed","The hospital loggia gives the person in the square a row of possible entrances. In the painted arcade a central column separates Gabriel from Mary. A similar rhythm of openings can guide movement in a street or divide a conversation.",["italy10_i7","marcoLoggia"]],
    ["a5","a11","visual-analogy","observed","In the Birth a man waits in a room off to one side while women attend to Anne. In the Annunciation the little room beyond Mary stands empty. Looking through a doorway can disclose another episode or show how few people witness this one.",["edBirth","marcoLoggia"]],
    ["a12","a21","teaching-comparison","documented","Jan travelled to Portugal on ducal business in 1428. Bosch received an advance for a Last Judgement in 1504. An advance establishes the order but cannot by itself identify a surviving triptych as its fulfilment.",["12.0","edBos"]],
    ["a51","a3","visual-analogy","observed","The lily vase keeps a strip of gold open between Gabriel and Mary. In Gentile’s foreground the oldest king bends so close that the child can reach his head. The gestures demand quite different amounts of empty space.",["cat51_1","comm8_p3"]],
    ["a83","a51","visual-analogy","observed","In January the duke sits at the right in front of a circular firescreen. Gentile’s oldest king kneels bareheaded before the child. On the page a screen singles out the seated host. On the panel a visitor’s lowered head tells us whom he honours.",["limJan","cat51_1"]],
    ["a0","a5","visual-analogy","observed","The horizontal arms of Cimabue’s painted cross carry the outstretched figure in the Florentine church. At Assisi the beam is already bare above the bent heads. The burden passes to the people lowering Christ.",["edCroce","edDep","5.0"]],
    ["a1","a3","visual-analogy","observed","Duccio stacks three angels on either side of a throne for a Florentine confraternity. Simone spreads a company under a single canopy in Siena’s council chamber. These pictures cannot tell us where Simone trained.",["1.2","r7Maesta"]],
    ["a1","a4","visual-analogy","observed","At the foot of the Rucellai throne two angels kneel clear of the wooden step. Ambrogio fills the steps with seated figures. The route up to Mary has itself become a place for others to sit.",["1.2","edMassa"]],
    ["a1","a5","visual-analogy","observed","The sloping roof frames the reclining Mary in Duccio’s Nativity of Christ. In Pietro’s Birth of the Virgin, Anne’s bed continues behind a division between panels. Follow the dark coverlet from one field to the next to measure the length of the room.",["edNat","edBirth"]],
    ["a2","a3","teaching-comparison","documented","Records place Giotto in Robert’s service from 1328. In Simone’s earlier panel Robert kneels to receive a crown from his brother Louis. The king’s appearance in the painting alone cannot identify who paid for it or establish a meeting between the artists.",["edNap","edLouis"]],
    ["a2","a5","visual-analogy","observed","In Padua the mourners bend towards a face close to the ground. In Assisi the head is still high enough for a standing figure to lean towards it. The difference in height belongs to two successive moments of the Passion.",["techx50","edDep"]],
    ["a3","a5","teaching-comparison","documented","The Annunciation was made for the altar of Ansanus and the Birth of the Virgin for the chapel of Sabinus. The two dedications explain why separate paintings belonged together in the cathedral. They do not imply a shared workshop.",["comm8_p3","edBirth","r3Pres"]],
    ["a4","a5","family","documented","The National Gallery identifies the brothers and qualifies their birth order. The dates on the works shown here refer to different commissions. Pietro’s Birth of the Virgin dates to 1342 and Ambrogio’s Annunciation for the Gabella to 1344.",["4.0","5.0","edAnn","edBirth"]],
    ["a79","a2","visual-analogy","observed","Nicola makes a long ridge of folded cloth run along the reclining mother’s legs. Giotto lets a knee project towards us above the bright edges of the steps. Only in the marble does a change of light in the building move the shadow cast by the fold.",["cat79_0","r2frame1"]],
    ["a80","a79","family","documented","Siena’s contract allowed Nicola to employ his son. Payments confirm that Giovanni worked there. The reliefs compared here come from different jobs, Nicola’s in Pisa and Giovanni’s in Pistoia. The Siena accounts cannot identify a hand on either stone.",["r9SienaState","edNic","cat79_0","pisPistoia"]],
    ["a81","a79","visual-analogy","observed","In Cavallini’s mosaic Anne reclines at the left and the newborn Mary occupies the lower part of the room. Nicola places the bath beneath a reclining mother too, this time in the Nativity of Christ. The arrangement can travel between subjects without proving direct copying.",["cat81_0","kinney","cat79_0"]],
    ["a12","a19","visual-analogy","observed","The pleats beside Margareta’s face catch the light all the way to her shoulders. Maria’s veil nearly disappears into the dark ground. The contrast is visible in the two panels and does not require Memling to have known this particular portrait.",["mar","45.0"]],
    ["a13","a20","visual-analogy","observed","Rogier makes the fainting Virgin repeat the long curve of Christ’s body. In Bruges the dying Virgin remains on the bed while the apostles turn in different directions. These are two ways of distributing grief across a group.",["r9DescentCanon","r6Death"]],
    ["a14","a15","teaching-comparison","observed","A pale tree trunk stands to one side of the central figure in the Baptism. In the London battle a broken lance lies at the feet of the horses. Each provides a straight edge against which the turn of a body can be judged.",["r7Baptism","r6Gordon"]],
    ["a15","a17","teaching-comparison","documented","Gordon traces the battle pictures to the Palazzo Medici in 1492. The Uffizi places Spring in the house of Lorenzo di Pierfrancesco’s heirs. A family name alone would misleadingly collapse two households into one.",["r6Gordon","study11_f17"]],
    ["a19","a20","teaching-comparison","documented","The Met identifies the two portrait sitters. The Uffizi locates the family on the wings of the Nativity. The same patron appearing in both commissions does not establish that the painters worked together.",["45.0","20.5"]],
    ["a27","a31","documented-contact","documented","The National Gallery credits Michelangelo with designs for figures. The technical study distinguishes revisions on the painted surface from the surviving evidence on paper. The attribution does not assign the painting of Lazarus to Michelangelo.",["lazarus","r7Lazarus"]],
    ["a28","a31","teaching-comparison","documented","The National Gallery distinguishes three objects. Sebastiano’s original went to Narbonne. The cardinal kept Raphael’s in Rome and commissioned a copy for France. The common destination in the brief is evidence of patronage, not joint execution.",["lazarus"]],
    ["a43","a42","visual-analogy","observed","The stones at Adam’s feet have separate outlines. In the Harvesters the cut stalks beneath the sleeping man merge into a broad patch of yellow. Compare the scale of a foot against the amount of ground the artist gives it.",["p1600DAdam","p1600BHarvest"]],
    ["a65","a43","visual-analogy","observed","Cranach sets lettering below the parapet that cuts off Luther’s body. Dürer hangs his inscribed tablet from a branch inside the forest. The two engravings give the reader a different place to pause before returning to the figure.",["cat65_1","p1600DAdam"]],
    ["a136","a43","visual-analogy","observed","Baldung sets light lines against areas of tone in a woodcut printed from two blocks. In Dürer’s engraving narrow dark strokes crowd together behind the pale bodies. Similar contrasts result from different ways of carrying ink.",["cat136_3","p1600DAdam"]],
    ["a12","a13","teaching-comparison","documented","Rolin kneels opposite the Virgin in the Louvre painting. On the closed hospital altarpiece he kneels opposite Guigone de Salins. The patrons connect the two commissions without placing the painters in the same room.",["q3rlx","edHospice"]],
    ["a0","a2","training","disputed","The National Gallery identifies a teaching tradition. Dante’s lines concern the change in public esteem and give no account of a workshop arrangement.",["0.0","r7Dante"]],
    ["a0","a1","attribution","documented","The Laudesi commissioned the Rucellai panel from Duccio in 1285. The Uffizi treats his earlier work alongside Cimabue as a likelihood. The commission alone cannot settle that question.",["1.2","italy10_l0"]],
    ["a3","a4","teaching-comparison","documented","The Uffizi identifies two separate destinations in the transept, the altar of Ansanus and the chapel of Crescenzio. This establishes a common programme without requiring a joint contract or personal contact.",["comm8_p3","comm8_p4"]],
    ["a7","a8","documented-contact","documented","The vote of 16 April 1420 also appointed Battista di Antonio. The resolution names all three supervisors and specifies their pay. It cannot tell us which rival had the better competition design nearly twenty years earlier.",["q7beans","edBronze"]],
    ["a8","a15","training","documented","Dillian Gordon identifies Uccello as an assistant and puts the likely dates at 1412–16. Neither the specific panel he touched nor the origin of a particular painted gesture follows from that employment.",["edPaolo","r7NorthDoor"]],
    ["a10","a11","visual-analogy","observed","An arch encloses the cross in Santa Maria Novella. At San Marco two adjacent arches give Gabriel and Mary distinct places to occupy. The comparison concerns the organisation of the wall. It cannot establish a lesson between painters.",["r7Trinity","marcoLoggia"]],
    ["a10","a14","visual-analogy","observed","Trace a line from the dove to Christ in each work. In the Baptism a hand holding a bowl intervenes. In the Trinity the bird fits between the heads of Father and Son. The alignment is visible without reconstructing Piero’s itinerary.",["r7Trinity","r7Baptism"]],
    ["a10","a15","visual-analogy","observed","The cathedral account distinguishes the view up at the painted base from the side view of the horse. Masaccio’s recessed ceiling carries the low view high above the worshippers. These are observable alternatives to a shared problem of height.",["r7Trinity","r6Acuto"]],
    ["a18","a22","teaching-comparison","documented","Isabella d’Este employed different intermediaries. Angelo del Tovaglia reported on Leonardo’s commitments in Florence. Pietro Bembo discussed a subject for Bellini in Venice. The letters document her efforts to obtain work from both painters. They do not establish a meeting between the artists.",["vBembo","vMantua"]],
    ["a64","a49","teaching-comparison","observed","The flight continues among the trees in David’s picture. Try to connect the chase by the water to the kill on the cliff in Carpaccio. Repeated creatures on opposite sides of the throne need not be the same animals at successive moments.",["cat64_1","vHunt","restDavid"]],
    ["a43","a18","documented-contact","documented","Dürer reports a personal visit and an offer to pay. The story of a special brush comes from Camerarius, introduced in an editorial note. Neither the engraving nor the Francis is named in the passage about the visit.",["vDurer","vAdam","vFrancis"]],
    ["a18","a32","influence","inferred","London sees Bellini’s influence on Lotto’s early paintings. Madrid allows both Alvise Vivarini and Bellini as possible teachers. The judgement about style has more support here than a choice between those two workshops.",["ng32","lotto"]],
    ["a66","a63","teaching-comparison","observed","The kneeling witness brings her eyes almost level with the knees of the crucified man. Follow her gaze up to his head. Antonello leaves us alone with the face, and the strip of stone gives us a place from which to look.",["grSmall","cat63_2"]],
    ["a61","a51","teaching-comparison","observed","The oldest king has got close enough for the child to touch his head. The Este prince is close to the hem of a mantle, still a considerable distance below the blessing hand. The Louvre’s old attribution to Gentile gives us another reason to compare these two ways of kneeling.",["cat61_0","cat51_1"]],
    ["a18","a30","attribution","documented","The National Gallery of Art credits Titian as well as Bellini on the painting. Compare the reconstructed screen of trees with the opening in the landscape today. Dosso Dossi also intervened. The sequence shows that painters could work on the same canvas without meeting over it.",["italy10_j18","italy10_l18"]],
    ['a144','a47','training','documented','Madrid records Daret living with Campin’s family from 1418 and lists him as an apprentice in 1428. Berlin gives 1427. The Met separates the making of the wings from the addition of the kneeling woman. Neither date identifies a painter for her.',['cat144_0','cat144_1','cat47_2']],
    ['a145','a144','teaching-comparison','observed','The canopy and the wedding decorations belong to different occasions. Look instead at the surviving standard and shutter. The gold border on Mary’s dress turns back to show a fold. On the flag a fold can move through the decoration when the wind changes.',['cat145_0','cat145_6','cat144_1','cat144_4']],
    ['a142','a6','family','documented','The closing account calls de Werve his uncle’s heir and makes him answerable for any overpayment to Sluter. It is unusually precise about what the nephew inherited. It leaves us to argue about the division of the carving.',['q15Dijon','cat142_0','cat142_2']],
    ['a147','a144','teaching-comparison','observed','A gold staff interrupts the road in the panel. In the book a red cloak interrupts the railing of a bridge. Both pictures bring a distant journey up against a foreground figure. The proposed likeness of Margaret in the book remains a separate hypothesis.',['cat144_1','cat147_6','cat147_7']],
    ['a148','a44','training','inferred','Van Mander names a Master Lucas as Holbein’s teacher in illumination. Saltmarsh identifies him with Horenbout. Both painters found ingenious places for the sitters’ ages. Look for gold on blue, a dagger sheath and the edge of a book. The panel in oils cannot tell us how he learnt to prepare vellum.',['cat148_4','cat148_1','holAmb','holAges']],
    ['a149','a150','possible-access','inferred','The payment in 1551 names George Teerlinc and states the purpose of the journey with his wife. Saltmarsh asks whether Susanna might have had similar access to Mary. No comparable order for her is known here. The Elizabeth shown below is catalogued as British School and cannot document the 1551 commission.',['cat149_0','cat150_2']],
    ['a52','a10','teaching-comparison','observed','The Cascia museum traces the floor lines to a point at Mary’s neck. In the later panel, look to either side of her neck for the ends of Anne’s sleeves. A construction in depth and an embrace can both direct attention to the same place.',['casciaTriptych','cat52_1']],
    ['a53','a11','visual-analogy','observed','An oblique band of shade cuts across the rear wall above the throne at Santa Lucia. In the San Marco fresco the slender column between Gabriel and Mary changes gradually from light to dark. Compare the cast shadow with the shading that makes a shaft look round.',['cat53_1','marcoLoggia']],
    ['a45','a17','training','documented','The National Gallery identifies Filippo as Botticelli’s master. The fringe of fine hair against Mary’s forehead and the loose strands of the woman beside the blue wind in Primavera pose different problems. The apprenticeship alone cannot tell us how Botticelli learnt to paint hair in motion.',['17.0','cat45_1','study11_f17']],
    ['a55','a45','family','documented','The National Gallery cites a report from about 1490 that recommends Filippino by naming his teacher and invoking his father’s reputation. In the two Madonnas, look for the cushion. It has moved from the mother’s chair to the child’s book. Family ties leave the route by which a particular design travelled open.',['cat55_0','cat55_1','cat45_1']],
    ['a170','a161','attribution','inferred','The museum identifies Vaz as a contributor to the predellas. Its attribution of the Cassurrães panel separates the handling of the two men. The 1515 deed places both painters at the same transaction, without documenting a division of brushwork in the 1529 ensemble.',['cat170_2','cat170_5','cat170_10']],
    ['a170','a162','documented-contact','documented','Viterbo’s account likewise identifies Vaz as in Afonso’s service. The museum says he trained in Afonso’s shop. This is stronger evidence than resemblance, but neither source sets out the terms of an apprenticeship.',['cat170_2','cat170_3','cat170_1']],
    ['a170','a43','influence','inferred','Compare the museum’s proposed source for Mary with Melencolia I itself. The Prodigal Son is also proposed for the architecture. The engravings suggest a route for visual ideas, not an encounter between artists.',['cat170_4','cat170_11','cat170_12']],
    ['a162','a161','visual-analogy','observed','In the two Annunciations both angels have entered a room: the distribution of space differs. This comparison concerns the painted arrangements rather than a specific lesson. See the separate entry for the documented 1515 transaction.',['cat162_3','cat161_2'],'One subject, two rooms'],
    ['a162','a161','documented-contact','documented','Viterbo identifies both Viseu painters as witnesses to Maria Lopes’s assent to a property transaction in Lisbon. Vaz is described as attached to Afonso. Viterbo regards the earlier training of Fernandes with Afonso as a hypothesis, not a documented part of that deed.',['cat170_2','cat161_5'],'Gaspar Vaz between two shops'],
    ['a163','a162','family','documented','Henriques married a sister of Afonso; one of their daughters married Garcia Fernandes. The family link says nothing about which painter executed the particular figures shown here.',['henriquesMarriage','cat162_9']],
    ['a163','a161','attribution','disputed','The Viseu museum considers Henriques the likely leader of the early cathedral team, with the young Fernandes among its members, while explicitly acknowledging disagreement over authorship. Neither of these works supplies a signature establishing that distribution.',['viseuTeam','cat163_4']],
    ['a159','a156','family','documented','The Spanish archival authority names Pedro and Elvira González as Alonso’s parents. It does not specify all of the son’s training. The painted and carved compositions are distinct commissions.',['castileFamily','cat159_6','cat156_3']],
    ['a160','a156','teaching-comparison','observed','The original groups belong to different churches. The Museo Nacional de Escultura records Inocencio Berruguete, Alonso’s nephew and Juni’s follower, working on a retable contracted by Juni. That is an independently attested workshop connection, not proof of shared execution of the two works shown.',['juniInocencio','cat160_1','cat156_2']],
    ['a161','a156','teaching-comparison','observed','Use the collection records to compare how each kneeling figure presents a gift, and how the figure receiving it is placed. Different media and distinct commissions; resemblance alone does not establish contact.',['cat161_1','cat156_3']],
    ['a163','a160','teaching-comparison','observed','The Lisbon inventory names Anthony and describes his book and crucifix; the Valladolid record identifies the sculpted child. Changes of attributes help establish how recognition works across distinct commissions.',['cat163_2','cat160_2']],
    ['a156','a7','teaching-comparison','observed','Compare the sacrifice at San Benito with Brunelleschi’s Baptistery competition relief, not the unrelated Met figure. Similarities in pose cannot demonstrate that Alonso studied this specific relief.',['cat156_2','cat156_4','competitionRelief']],
    ['a68','a65','visual-analogy','observed','Hemessen’s written self-description identifies the painter at work; Cranach’s inscription distinguishes the mortal likeness from Luther’s enduring thought. His emblem identifies his own authorship. Compare the functions of text without claiming any meeting.',['cat68_0','cranachWords']],
    ['a72','a62','teaching-comparison','observed','The Prado portrait was altered after its first execution; the National Gallery notes the different material and condition history of Gentile’s portrait. Compare how the two courts made an authority legible, without treating the present surfaces as unchanged original evidence.',['cat72_0','r8SofCean','mehmet']],
    ['a82','a74','teaching-comparison','observed','Gaddi’s fresco occupied the far wall of the friars’ dining room at Santa Croce; Nelli’s canvas belonged to the Dominican sisters’ refectory. Follow these two source links to view the meals in context. The legacy Gaddi chapel detail is not the refectory picture. No direct influence is asserted.',['gaddiMeal','nelliHall']],
    ['a150','a146','family','documented','Levina was Simon’s daughter. The red inscription beneath his own likeness names his father. Nothing comparable on the English miniature names its maker. The Royal Collection now catalogues it as British School.',['cat150_4','cat146_1','cat150_2']],
    ['a146','a49','attribution','inferred','Read the Met’s artist heading alongside its description. Two names appear above the picture, but the curator says Bening probably painted the landscape. The proposal concerns only part of the panel.',['cat146_5','cat146_3']],
    ['a20','a146','possible-access','inferred','The Ghent guild transaction of 1469 links Hugo to Alexander Bening. Simon was born years afterwards. Drawings could have travelled through the family without the two painters ever meeting. The guarantee cannot tell us which sheets Simon saw.',['ghentSurety','cat146_0']],
    ['a148','a147','family','documented','The father and son are securely identified. For the proposed lessons we depend on a reconstruction of how Gerard’s workshop functioned. No date for Lucas’s first instruction follows from the date of a manuscript.',['cat148_0','cat147_3']],
    ['a147','a149','family','documented','Dürer identifies Susanna through her father and then records paying her for a little image of Christ. The subject matters. That transaction documents a devotional image, while the portrait shown here raises a separate question of authorship.',['cat149_5','cat149_0']],
    ['a149','a148','family','documented','Susanna and Lucas were siblings. Saltmarsh’s first caption gives the Yale portrait to Lucas. Her conclusion considers Susanna as a possibility. A reader who stops at the caption misses the question the article sets out to answer.',['cat149_0','cat148_1']],
    ['a151','a150','training','disputed','The Starr catalogue entertains instruction by Teerlinc. Town examines the difficulties with that proposal. If we use an uncertain Teerlinc attribution to identify her teaching in Hilliard, what independent check have we left?',['cat152_6','cat151_0','cat150_2']],
    ['a151','a152','training','documented','Oliver is recorded as Hilliard’s pupil. The Starr catalogue explains why the dates often given for an apprenticeship remain estimates. The relevant run of guild records was lost in a fire.',['cat152_1','cat152_6']],
    ['a152','a151','teaching-comparison','observed','Compare how the lower edge of each beard meets the ruff. The Met qualifies its identification of the younger sitter. A likeness between the two beards would still leave open the possibility of a shared fashion.',['cat152_4','cat151_4']],
    ['a73','a68','visual-analogy','observed','In Hemessen’s picture the brush almost touches the face taking shape on the easel. In Fontana’s the fingers nearest us are at the keyboard. The empty easel behind her leaves us to supply a second activity for those hands.',['fontanaKeys','hemessenEasel']],
    ['a74','a73','teaching-comparison','observed','Nelli’s canvas is roughly seven metres across. Fontana’s self-portrait is less than a foot high. Use the linked museum view for Nelli. Which gestures at the supper table could still be read from the far side of a refectory?',['nelliHall','fontanaKeys']],
    ['a169','a42','family','documented','Pieter Bruegel the Elder married Mayken Verhulst’s daughter, also called Mayken. The comparison of landscape labour tests a visual affinity; it does not establish tuition.',['cat169_0','cat169_14']],
    ['a9','a10','documented-contact','documented','The payment record places Donatello there as a witness. The two works below are examples of each artist’s practice. Neither is the payment document.',['10.1']],
    ['a9','a16','possible-access','inferred','The Met describes Mantegna studying sculpture in Padua. The marble David shown here is a Florentine comparison. The opportunity in Padua concerns different sculptures.',['padua']],
    ['a2','a10','influence','inferred','The National Gallery traces the use of light to model bodies back to Giotto. The resemblance concerns a way of painting, across a gap of several generations.',['10.0']],
    ['a7','a10','influence','disputed','Santa Maria Novella presents a traditional attribution of the perspective. The Max Planck project offers a different construction. Reconstructing a method cannot by itself identify who supplied it.',['r7Trinity','perspective']],
    ['a13','a19','training','disputed','The National Gallery recognises Rogier’s influence. That judgement leaves the conditions in which Memling learnt the designs open. Compare where the saved and the damned separate.',['19.0','mem2']],
    ['a16','a18','family','documented','The National Gallery identifies the painters as brothers-in-law. Its discussion concerns two versions of the Agony. The landscapes paired here ask a separate question about prayer.',['70.2','r6Garden','francis']],
    ['a48','a12','visual-analogy','observed','Both collections describe figures in convex mirrors. The change from the rear wall to the counter is visible. It cannot prove that Christus saw the London painting.',['cat48_1','room']],
    ['a50','a48','teaching-comparison','observed','Use the hands around each balance to identify who controls the weighing. The comparison tests how the figures share a task. No encounter between the painters is implied.',['q7lou','cat48_1']],
    ['a63','a48','visual-analogy','observed','Look for the corner of a room behind the Carthusian. The darker ground behind Antonello’s sitter makes it harder to judge his distance from a wall.',['cat63_1','cat48_2']]
  ]
  const reviewed=new Map()
  for(const [from,to,kind,status,statement,sources,tieType] of reviews) {
    const matches=library.ties.filter(t=>t.ids.join('/')===from+'/'+to&&(!tieType||t.type===tieType))
    if(matches.length!==1||sources.some(k=>!(extra[k]||library.sources[k])))continue
    reviewed.set(matches[0],{id:'tie.'+from+'.'+to+(tieType?'.'+tieType.toLowerCase().replace(/[^a-z0-9]+/g,'-'):''),from,to,kind,status,statement,sources})
  }
  function note(tie) {
    const edge=reviewed.get(tie)
    if(!edge)return ''
    const citations=edge.sources.map(k=>{
      const [title,url]=extra[k]||library.sources[k]
      return sourceLink(url,title)
    })
    const onward=tie.ids.map(id=>link('connections/'+id,'Follow '+entry(id).title)).join(' · ')
    return `<div class="tieEvidence"><strong>${kinds[edge.kind]} · ${evidence[edge.status]}</strong><p>${edge.statement}</p>
      <p>${citations.join(' · ')}</p><p>${onward}</p></div>`
  }
  function select(id,label,choices,active) {
    return `<label>${label}<select id="${id}">${Object.entries(choices).map(([key,text])=>`<option value="${key}" ${key===active?'selected':''}>${text}</option>`).join('')}</select></label>`
  }
  function mount(requested) {
    const artists=[...new Set([...reviewed.keys()].flatMap(t=>t.ids))].sort((a,b)=>entry(a).title.localeCompare(entry(b).title))
    const focus=artists.includes(requested)?requested:''
    const names=Object.fromEntries(artists.map(id=>[id,entry(id).title]))
    const menu=select('tieFocus','Start with',{'':'All artists',...names},focus)+
      select('tieKind','Relationship',{'':'All relationships',...kinds})+
      select('tieEvidence','Evidence',{'':'All evidence',reviewed:'Reviewed links',...evidence})
    const heading=document.querySelector('main h1')
    heading.insertAdjacentHTML('afterend',`<div class="tieMenu">
      <p>Follow an artist from one connection to the next, or read the list below. The evidence filters cover ${reviewed.size} reviewed links. The full list also includes earlier entries without an evidence label.</p>
      <div class="row">${menu}<button type="button" id="tieReset">Clear filters</button></div>
      <div id="tieNeighbours"></div></div>`)
    const form=heading.parentElement
    const total=form.querySelector('#total')
    total.setAttribute('role','status')
    form.querySelector('#threads').setAttribute('role','list')
    for(const el of form.querySelectorAll('.tieMenu select'))el.onchange=()=>{
      if(el.id==='tieFocus')history.replaceState(history.state,'','#connections'+(el.value?'/'+el.value:''))
      filterTies()
    }
    form.querySelector('#tieReset').onclick=()=>{
      for(const el of form.querySelectorAll('select,input'))el.value=''
      form.querySelector('#tieType').selectedIndex=0
      history.replaceState(history.state,'','#connections')
      filterTies()
      form.querySelector('#tieFocus').focus()
    }
  }
  function filter(list) {
    const focus=$('#tieFocus').value,kind=$('#tieKind').value,status=$('#tieEvidence').value
    const found=list.filter(t=>{
      const e=reviewed.get(t)
      return (!focus||t.ids.includes(focus))&&(!kind||kind===e?.kind)&&
        (!status||(status==='reviewed'?!!e:status===e?.status))
    })
    const next=[...new Set(found.filter(t=>reviewed.has(t)).flatMap(t=>t.ids))].filter(id=>id!==focus)
    $('#tieNeighbours').innerHTML=next.length?`<p>${focus?'From '+entry(focus).title:'Explore reviewed links'} → ${next.map(id=>link('connections/'+id,entry(id).title)).join(' · ')}</p>`:''
    return found
  }
  return {mount,filter,note,reviewed}
})()
