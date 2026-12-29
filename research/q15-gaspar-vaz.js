// Q15e. The three views are linked to their holding institution, not reproduced.
// The edition prints the witness clause on p. 66. The manuscript has not been collated.
;(()=>{
 const refs=[
  ['Museu Nacional Grão Vasco · Gaspar Vaz e a Escola de Viseu','https://www.museunacionalgraovasco.gov.pt/?p=246'],
  ['Museu Nacional Grão Vasco · Grão Vasco e Colaboradores','https://www.museunacionalgraovasco.gov.pt/?p=249'],
  ['Sousa Viterbo · Notícia de alguns pintores (1903), pp. 9–10, the 1515 transaction','https://resources.warburg.sas.ac.uk/pdf/clh1500b2915060.pdf#page=38'],
  ['Sousa Viterbo · Notícia de alguns pintores, pp. 155–156, Vaz and the petition of Figueiredo','https://resources.warburg.sas.ac.uk/pdf/clh1500b2915060.pdf#page=193'],
  ['Museu Nacional Grão Vasco · Christ in the House of Martha (Fontelo)','https://artsandculture.google.com/asset/christ-at-the-home-of-martha-and-mary-gaspar-vaz/_QGXvqHzZ7fSEg?hl=pt-pt'],
  ['RAIZ · São Pedro, Cassurrães, inventory 2171','https://raiz.museusemonumentos.pt/DetalhesObra/Index/207667?tipo=OBJ'],
  ['RAIZ · São Pedro, bust, inventory 2165','https://raiz.museusemonumentos.pt/DetalhesObra/Index/207658?tipo=OBJ'],
  ['RAIZ · Cassurrães ensemble, inventory 2.0_13603','https://raiz.museusemonumentos.pt/DetalhesConjunto/Index/13603'],
  ['RAIZ · São Tiago, inventory 2169','https://raiz.museusemonumentos.pt/DetalhesObra/Index/207665?tipo=OBJ'],
  ['RAIZ · São Bartolomeu, inventory 2170','https://raiz.museusemonumentos.pt/DetalhesObra/Index/207666?tipo=OBJ'],
  ['Dalila Rodrigues, Museu Nacional Grão Vasco · Saint Peter, 1529 (including predella)','https://artsandculture.google.com/asset/st-peter-vasco-fernandes-and-gaspar-vaz-collaboration-on-the-predella/bAGAFkQa7AH3eg'],
  ['Met · Albrecht Dürer, Melencolia I, 1514','https://www.metmuseum.org/art/collection/search/336228'],
  ['Met · Albrecht Dürer, The Prodigal Son, c. 1496, 19.73.35','https://www.metmuseum.org/art/collection/search/343129'],
  ['eViterbo, NOVA FCSH · João Dinis (1), godparent record','https://eviterbo.fcsh.unl.pt/wiki/Jo%C3%A3o_Dinis_%281%29'],
  ['Getty Research Institute · Gaspar Vaz, ULAN 500084038','https://www.getty.edu/vow/ULANFullDisplay?subjectid=500084038'],
  ['eViterbo · Vasco Fernandes, 1515 witness (compare the description of Vaz with the printed deed on p. 66)','https://eviterbo.fcsh.unl.pt/wiki/Vasco_Fernandes'],
  ['Sousa Viterbo · Notícia de alguns pintores (1903), pp. 65–66, deed of 3 March 1515, final witness clause and note 1 (PDF 100)','https://resources.warburg.sas.ac.uk/pdf/clh1500b2915060.pdf#page=100'],
  ['Sousa Viterbo · Notícia de alguns pintores (1903), Gregório Lopes, pp. 104–105, witnesses in Afonso’s house (PDF 139)','https://resources.warburg.sas.ac.uk/pdf/clh1500b2915060.pdf#page=139'],
  ['eViterbo · Jorge Afonso, Lisbon workshop and 1515 record','https://eviterbo.fcsh.unl.pt/wiki/Jorge_Afonso_%281%29'],
  ['eViterbo · Gaspar Vaz, 1514 service record','https://eviterbo.fcsh.unl.pt/wiki/Gaspar_Vaz']
 ]
 const place='Museu Nacional Grão Vasco, Viseu'
 const note='Reproduction not embedded: the holding institution’s page provides the image and record; independent permission for reuse has not been established.'
 registerArtist(170,'Gaspar Vaz','c. 1495–1569 (dates approximate)','Viseu and Lisbon','Portugal','Gaspar_Vaz',
 [['1514','Recorded in Lisbon as a witness to a lease for Gregório Lopes.'],['1515','Witnesses a property transaction alongside Vasco Fernandes; described as attached to Jorge Afonso.'],['c. 1529–40','Collaborates on the episcopal commissions at Viseu; later work includes Fontelo and the Cassurrães panels.'],['By c. 1540','Cristóvão de Figueiredo reports inspecting Vaz’s work at São João de Tarouca.'],['1569','Conventional date of death; the precise date and individual identity of some late records require caution.']],
 [
 ['Christ in the House of Martha',1538,'1535–40','Oil on chestnut · 228 × 235 cm (museum’s listed extent)',place+' · from the chapel of the episcopal palace at Fontelo','vaz-martha',null,null,'The museum identifies Miguel da Silva as donor and attributes the painting to Vaz. The catalogue links Mary with Dürer.',refs[4][1],'Museu Nacional Grão Vasco · view at source'],
 ['Saint Peter · Cassurrães',1538,'1535–40','Oil on chestnut · 138 × 56 cm',place+' · inv. 2171','vaz-peter',null,null,'From the parish church at Santiago de Cassurrães, Mangualde; one of three surviving apostle panels.',refs[5][1],'Museu Nacional Grão Vasco · view at source'],
 ['Saint Peter · bust',1535,'1530–40','Oil on chestnut · 30 × 27 cm',place+' · inv. 2165','vaz-bust',null,null,'Entered from the parish church of Barreiros, Tondela. The original provenance and possible ensemble are uncertain.',refs[6][1],'Museu Nacional Grão Vasco · view at source']
 ],
 refs,
 ['A painter who served in a Lisbon workshop can be identified through a property transaction, a royal inspection and paintings long attributed to another man. The different sorts of proof do not tell us the same things about his work.',
 'Gaspar Vaz emerged from the milieu of Jorge Afonso and went on to work closely with Vasco Fernandes. For a historian of painting the frontiers of a workshop are as important as its centre: which ideas survive the journey from a cathedral to a smaller church, and which decisions have to be made again?',
 'Open the three museum records in new tabs. Place the two representations of Saint Peter beside the monumental panel by Fernandes. Begin by distinguishing the depicted scale of a body from the actual extent of each piece of painted wood.'],
 `#A life recovered through other people’s records
A painter can disappear from the history of art without a single painting being lost. For years the most ambitious works associated with Gaspar Vaz passed for those of a more famous painter. His career is a particularly good route into the relationship between the authority of a master, the work done on an object and the name entered by a modern museum.
The national inventory uses approximate dates of 1495 to 1569. Viseu is the place of origin given by the museum; Lisbon is the location of his early professional activity. The Getty authority record supplies a less consistent early chronology, with an activity date around 1490, although it agrees on the year of death usually given. Neither is evidence for a precise birthday. We can establish neither the names of his parents nor the circumstances in which he left Viseu from the documents available here.
^cat170_0
^cat170_14
^cat170_5
We can follow Vaz over many years and rarely catch him painting. His name usually turns up in records of other business. A surviving property deed may therefore place a painter more securely in a workshop neighbourhood than a beautifully painted panel whose maker has been inferred by resemblance. Conversely, a panel with an uncertain attribution can give unusually detailed evidence of the work of a group of painters.
#Lisbon, the property of a painter and a witness
In 1514 Vaz witnessed a transaction involving Gregório Lopes. On 3 March 1515 Jorge Afonso gave up a plot held from the Lisbon monastery of São Domingos. There are two lists of witnesses on page 66 of Sousa Viterbo’s edition. If you stop at the first, you will miss both painters.
^cat170_17
^cat170_16
Later that day the notary read the deed to Maria Lopes in her husband’s house. She gave her assent. Among the witnesses the notary names Vasco Fernandes, a painter living in Viseu, and Gaspar Vaz. One line ends with the word describing Vaz’s service. The next begins with the name of the man he served, Jorge Afonso. The wording in eViterbo’s entry on Fernandes leaves the master ambiguous; its entries on Afonso and Vaz name Afonso. The printed deed is unusually explicit about this relationship and silent about any lessons that passed between the men.
^cat170_16
^cat170_15
^cat170_18
^cat170_19
In the earlier transaction, on 7 July 1514, the rent was 150 reais and a hen each year. The historian of painting might hurry past the hen to the names of the three witnesses. Pêro Vaz, Garcia Fernandes and Gaspar Vaz all worked in Jorge Afonso’s house, according to Viterbo’s account on page 105. The hen helps explain why we have their names at all. The monastery had an interest in keeping track of obligations as property changed hands.
^cat170_17
The Viseu museum places Vaz’s training in Afonso’s Lisbon workshop. The two property transactions give us a place of work and a relationship of service. A contract of apprenticeship might have told us how long Vaz was expected to stay and what Afonso undertook to teach him.
^cat170_1
^cat170_16
#Viseu and the multiplication of a design
At Viseu Cathedral Miguel da Silva asked painters to furnish several altars in the same church. Dalila Rodrigues associates the five ensembles with the same patron and broadly comparable forms. The large Saint Peter corresponds to the Baptism of Christ across the church; Pentecost and Calvary were associated with opposite ends of the transept, and Saint Sebastian with the cloister. The museum identifies Vaz’s participation particularly in the Baptism, Pentecost and lower panels. The cathedral thus offers both a geographical and a material framework through which we can think about collaboration.
^cat170_10
^cat170_1
!161_3
The celebrated representation of Peter in the cathedral ensemble has usually been discussed through the face, throne and gestures of the central figure. Our local view of it is a detail; it excludes the low register. The museum’s record of the complete work distinguishes a main panel measuring 213 by 231 centimetres from three pieces beneath it. Each is roughly 47 centimetres in one dimension and 68 or 70 in the other. These are not alternative dimensions for the same picture. They describe different tasks within a physical arrangement. A viewer experiencing it as an altar furnishing would have recognised the relationship between those parts in an instant, while a reader experiencing it via enlarged details may never have seen the relationship at all.
There is an economy of design implicit in the commission. If the five altars corresponded in size and form, the makers could plan more than one painted object with a common family of structural decisions. A pair of saints at the foot of one might be adjusted to match two figures below another without reproducing their faces or attributes. Such continuity would require co-ordination rather than the use of a single brush. It also means that a person working on a low panel was involved in the visual programme of the whole church, even if the part allocated to him attracted less attention afterwards.
^cat170_10
A danger when reading later criticism of the pictures is to treat differences in the relative success of anatomy as evidence of the contractual division of the labour. The museum’s account does make a connection between uneven execution and Vaz’s participation. The inference becomes much stronger when it has independent support from the history of the commission and from work assigned to Vaz elsewhere. It would become weaker if used to assign every awkward passage to the collaborator and every assured one to the master. In a workshop the same person could carry out a demanding design one day and be required to execute a routine passage very rapidly on another.
#The bishop at the table
!170_1
Christ in the House of Martha, now in the Viseu museum, came from the chapel of the bishop’s palace at Fontelo. The museum attributes it to Vaz and dates it between 1535 and 1540. At about two and a third metres each way, the panel gives even the furniture an imposing presence. The bishop appears here in company, a long way from the conventions of a private portrait.
^cat170_4
The catalogue identifies the patron, Miguel da Silva, beside Christ among the diners. His heraldic devices belong to the painted supports, where an emblem can be noticed even by somebody who does not immediately identify a face. The two forms of patronal presence have different durability when the identity of the individual human being begins to fade. The coat of arms provides an external route back to the patron. An identified likeness then returns the attention to the particular body participating in the event.
The subject raises an unusual problem about distributing importance. Accommodating Christ and an identifiable bishop at the table is one kind of hierarchy. The sisters, Martha and Mary, occupy places away from the diners in the foreground and represent the contrast between practical service and contemplation in the museum’s interpretation. The painting has to give a pair of figures outside the central gathering sufficient attention to explain the story. Their physical position nearer the spectator may make the contrast much harder to overlook than their relative rank at the meal would suggest.
On the right Martha overcomes a dragon. The opening in the architecture may take us into another time, into a later legend of the saint associated with southern France. Its relevance in the chapel lies partly in the dedication to Martha. The worshipper may consequently have been encouraged to move repeatedly between a narrative familiar from scripture, an image of a patron in that narrative and the much later saintly legend.
^cat170_4
#What could have reached Portugal on paper?
The museum recognises a relation between Mary’s figure and Albrecht Dürer’s Melencolia I. It also proposes the Prodigal Son as a possible source for distant architectural features. Neither requires a lesson from the German printmaker in person. The relevant objects could be held quite easily at arm’s length, whereas the result in Fontelo covered more than five square metres. Open a museum impression of each engraving alongside the Fontelo painting to test how much of the translated design still functions in its new setting.
^cat170_11
^cat170_12
^cat170_4
An engraving creates a useful distinction between two very different borrowings. The image of a large building can provide a painter with the disposition of several planes: the relative heights of roofs and windows, the direction of a wall and the suggestion that people inhabit a space beyond the foreground. A figure can provide something more intimate, such as the relationship of a supported head to the body beneath it. If a painter used both devices from the work of one designer, he could still assign to the resulting house and to the resulting figure independent meanings.
In Dürer’s engraving the seated personification is surrounded by apparatus associated with thought and making. A posture from that composition, applied to Mary listening to Christ, enters a new field of meanings. The selection of what to omit may reveal as much agency as the outlines that persist. There is no reason for a painted devotional figure to retain the tools that enabled a fifteenth- or sixteenth-century beholder to recognise an allegory of the intellectual life. Nor does the proposed quotation establish which particular impression of the engraving was at hand.
^cat170_11
^cat170_4
#Making Peter recognisable outside the cathedral
!170_2
The panel of Saint Peter from Cassurrães, inventory 2171, occupies a very different format. Its 138 by 56 centimetres make it less than half as wide as it is high. The national inventory identifies a saint seated on raised ground with the book and the key, and describes how the landscape differs on either side. The companion panel of Bartholomew is nearly the same narrow size; James occupies a somewhat wider board. The three belong to the retable for the parish church at Santiago de Cassurrães. We must not assume from the present dimensions alone that the surviving pictures were placed in any particular sequence.
^cat170_5
^cat170_7
^cat170_8
^cat170_9
Set this Peter against the bishop’s imposing cathedral panel. The characteristic object in his hand can remain intelligible in a setting into which the full apparatus of the monumental throne would hardly fit. The saints belong to the same tradition of types but the view of each body is fitted to the available width. The space left around a key or an open book is a decision about the recognisability of an attribute, not just a measurement of the painter’s skill. If we know the position of this object in the original retable, we can ask whether the attribute would have remained distinguishable to the parishioner at the furthest point from the altar.
~170_2/161_3
The national catalogue calls attention to irregularities in Peter’s leg and foot, and compares facial modelling and the handling of long fingers with the other Cassurrães panels. It treats these recurring features as part of the evidence for Vaz’s authorship. It is worth keeping a second question alongside connoisseurship: how much of the performance of a figure at a distance can be accomplished through the overall silhouette? A comparison of the appearance of the original panel at two distances would help disentangle its success as an image for a church from fidelity to the anatomy visible in a modern enlargement.
^cat170_5
!170_3
A very small Saint Peter, inventory 2165, offers a different check. Its original setting is not established, although the museum has entertained a place in a larger ensemble. The painted head on this thirty-by-twenty-seven-centimetre panel and the Peter seated beside Christ at Fontelo are compared in the official inventory as possibly depending on a common model. Recurrence here could reflect the transmission of a drawing, a type of head learnt through repeated execution or one painter’s stable practice. These explanations have much in common, but each would imply a different distribution of work in a workshop.
^cat170_6
#The work approved by somebody else
A surviving petition takes us beyond stylistic comparison. The painter Cristóvão de Figueiredo asked the king for a favour and described earlier services for which he had received no payment. Among these he named a journey at royal direction to inspect and receive paintings made by Gaspar Vaz at São João de Tarouca. The concern of the petitioner was his own unrewarded labour, not the reputation of Vaz. The document is therefore unusually independent evidence that a painter of this name had done identifiable work for the monastery. Its uncertain date and the incomplete identity evidence do not determine the authorship of every surviving panel.
^cat170_3
The petition also helps us distinguish the capacity to paint a work from the capacity to certify that another artist has performed satisfactorily. A patron could turn to a practitioner to judge both the execution and the obligations of a contract. The travel, observation and drawings mentioned by Figueiredo required time outside the workshop. The making of a judgement about painting was itself another form of skilled service, for which the petitioner wanted acknowledgement.
#A family and a regional profession
The documents published by Viterbo record that a Gaspar Vaz served as godfather to a child of the painter João Dinis. They also describe late property interests and a widow named Maria Lopes. Viterbo was uncertain whether some of the later references concerned the same man or a son who bore his name. It is particularly important not to confuse the widow with Afonso’s wife, who bears the same very common name in the earlier property deed. The museum independently identifies the painter António Vaz as Gaspar’s son, with an early record in 1537. A family link is not yet proof of who supervised António’s training.
^cat170_3
^cat170_13
^cat170_0
The Viseu museum regards António’s work as belonging to another moment of Portuguese painting, notably in its handling of elongated figures and more theatrical expression. A family workshop can therefore point beyond a master’s repertory. The son might occupy some of the same locations and serve similar devotional needs while creating a noticeably different body. Without specific evidence of the lessons given in the house it would be mistaken to interpret every difference as a deliberate departure from his father.
Vaz’s achievements emerge in a different light once he is treated as an artist whose professional activity can be tested independently of the name Grão Vasco. His participation in extensive cathedral projects, the recognition of a local group of related paintings and the documentary evidence for work at a monastery reveal a practice extending across institutions and formats. The museums’ current attributions permit that practice to be investigated while leaving open the division of particular commissions. The lesson for the history of looking is that a recognisable regional style may have been achieved by many hands without obliging us to erase any of them.
^cat170_0
^cat170_1`.split('\n'),
 ['t58','t28','t16'],
 ['A regional workshop in two churches','Vaz collaborated with Fernandes on the cathedral ensembles. The works paired here test how a saint remains recognisable when the format and commission change.','161_3','170_2'])
 for(const id of A[170].keys){
  Object.assign(W[id],{external:true,sourceType:'VIEW AT SOURCE',sourceNote:note,attribution:'Gaspar Vaz · museum attribution'})
  delete W[id].path
  delete W[id].size
 }
 A[170].reference=refs[0][1]
 library.ties.push(
  {ids:['a170','a162'],group:1,type:'Service, training and the 1515 deed',text:'The property record identifies two painter witnesses; the witness clause in Viterbo’s edition places Vaz in Afonso’s service. The museum locates his training in Lisbon. Neither record sets out the curriculum of a formal apprenticeship.',pics:['170_1','162_1']},
  {ids:['a170','a43'],group:4,type:'Prints used in Fontelo',text:'The Viseu museum relates Mary in the Fontelo picture to Melencolia I and proposes the Prodigal Son for the distant buildings. The particular engravings are linked in the study and the reviewed connection. No substitute image is used for either source print.',})
 // The original comparisons for these two links used unrelated views. Keep
 // their text and route identity, but correct the visual targets.
 const sacrifice=library.ties.find(t=>t.ids.join('/')==='a156/a7'&&t.type==='The moment of reprieve')
 if(sacrifice)sacrifice.pics=['156_2','7_4']
 const refectory=library.ties.find(t=>t.ids.join('/')==='a82/a74'&&t.type==='Refectory pictures')
 if(refectory){
  delete refectory.pics
  refectory.text='Compare two Florentine religious communities through the linked refectory images. Gaddi’s selected chapel detail is not his refectory fresco; Nelli’s painting remains source-only.'
 }
 // Preserve the original biographies and clarify the differing accounts at source.
 library.sources.q15vdeed=refs[16]
 library.sources.q15vaspet=refs[10]
 const append=(id,lines,keys)=>{
  const c=library.chapters[id]
  c.lines.push(...lines)
  c.refs=[...new Set([...c.refs,...keys])]
 }
 append('a162',[
  '#Three painters in a single transaction',
  'The deed moves from the chapter house of São Domingos to Jorge Afonso’s house. Only when the notary reads the terms to Maria Lopes do the painters Vasco Fernandes and Gaspar Vaz appear as witnesses. The document brings both men to the house on the same day and describes Vaz as serving Afonso. It does not describe Fernandes as Afonso’s apprentice. What the two Viseu painters might have done together in a workshop the day before remains a question for the paintings.',
  '^q15vdeed'
 ],['q15vdeed'])
 append('a161',[
  '#A record of the whole Saint Peter',
  'The witness clause of the 1515 deed places Vaz in Afonso’s service; the Viseu museum identifies his earlier Lisbon training and his participation in the later Viseu commissions. The deed does not describe the terms of that training.',
  '^q15vdeed',
  'The church sequence and Vaz’s role become more comprehensible if we distinguish the central panel from the three low pieces listed separately in the museum’s catalogue. Its full ensemble record also names Gaspar Vaz as a collaborator in those predella paintings. The dimensions of the central panel cannot be assigned to our cropped digital view; likewise, a detail alone gives insufficient evidence to assess the organisation of the lower group. Follow the linked complete museum record, then compare the saint in the parish panel from Cassurrães. What part of the design could survive an entirely different setting without requiring a new solution?',
  '^q15vaspet','~161_3/170_2'
 ],['q15vaspet','q15vdeed'])
})()
