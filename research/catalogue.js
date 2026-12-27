let registerArtist
// Catalogue additions are independent of the syllabus. Keep numeric IDs stable.
;(()=>{
function artistPage(i,name,life,city,region,wiki,events,works,refs,opening,lines,topics,relation){
 const id='a'+i,keys=works.map(([title,year,date,medium,place,path,size,file,note,url,credit],j)=>{
 const key=i+'_'+(j+1)
 W[key]={id:key,a:i,title,year,path:'plates/'+path+'.jpg',size,file,credit:credit||'Public domain · Wikimedia Commons',rights:file?null:url}
 objectFiles[key]=[date,medium,place,note,['Museum record',url]]
 return key
 })
 const [p,q,r]=opening
 // Unpublished batches leave gaps. Keep later URLs and saved notes attached to their original IDs.
 A[i]={id,title:name,life,city,region,wiki,ev:events,keys,im:keys[0],link:refs[0][1],year:W[keys[0]].year,kind:'Artist',p,q,r,noArchive:true}
 library.chapters[id]={lines,refs:refs.map((ref,j)=>{const k='cat'+i+'_'+j;library.sources[k]=ref;return k})}
 for(const t of topics)library.subjects[t].push(i)
 const [type,text,pic]=relation
 library.ties.push({ids:[id,'a'+W[pic].a],type,text,group:4,pics:[keys[0],pic]})
}
const harvest='https://www.metmuseum.org/art/collection/search/435809',kings='https://www.nationalgallery.org.uk/paintings/pieter-bruegel-the-elder-the-adoration-of-the-kings'
artistPage(42,'Pieter Bruegel the Elder','c. 1525–1569','Antwerp and Brussels','Northern Europe','Pieter_Bruegel_the_Elder',
 [['1551–52','Master in the Antwerp Guild of Saint Luke'],['1556','Dates the drawing for Big Fish Eat Little Fish'],['1564','The Adoration of the Kings'],['1565','The Harvesters'],['1569','Dies in Brussels']],
 [['The Harvesters',1565,'1565','Oil on oak','Metropolitan Museum of Art, New York, 19.164','harvest',[1650,1216],null,'One panel from a six-part seasonal cycle. The annual pattern is difficult to recover from a single harvest.',harvest,'The Metropolitan Museum of Art · Open Access, public domain'],
 ['The Adoration of the Kings',1564,'1564','Oil on oak','National Gallery, London, NG3556','kings',[1159,1550],'Adoration_of_the_Kings_London_National_Gallery_Presse.jpg','An upright painting. A proposed use as an altarpiece remains uncertain.',kings]],
 [['Metropolitan Museum · Pieter Bruegel the Elder','https://www.metmuseum.org/essays/pieter-bruegel-the-elder-ca-1525-1569'],['Metropolitan Museum · The Harvesters',harvest],['Metropolitan Museum · Big Fish Eat Little Fish','https://www.metmuseum.org/art/collection/search/338694'],['National Gallery · The Adoration of the Kings',kings],['Lorne Campbell · Catalogue entry and later versions','https://www.nationalgallery.org.uk/paintings/catalogues/campbell-2014/the-adoration-of-the-kings-2']],
 ['Under a tree somebody has given up sitting upright. Start at the spread legs and follow the body back towards the trunk. It takes a surprising amount of room to sleep in this painting. The workers still cutting grain have been given far less space apiece.',
 'Bruegel became a master in Antwerp in 1551–52 and travelled to Italy. His subsequent work for the Antwerp print publisher Hieronymus Cock made his designs available to people who would never enter the house of a merchant with a roomful of his paintings. These two audiences had different opportunities to look.',
 'Try to find a continuous path from the cut stalks in the foreground to the ships on the horizon. Where does the scale change too quickly to follow a person? Here looking is extraordinarily easy. Travelling across the same land with a load is another matter.'],
 ['#Who is entitled to a rest?',
 'The Metropolitan Museum locates this picture in a cycle of six made for an Antwerp merchant’s country dining room. Consider what a diner would see at eye level in the near group. People breaking off work to eat provide a companion scene to a meal in progress outside the frame. The two meals need not be socially equivalent to make the comparison effective.',
 'Follow the short boundary between standing corn and stubble. A few bodies with tools explain a division visible from far away. Their work makes the landscape readable. Yet the painting grants the beholder a comprehensive view no individual bending over the grain possesses.',
 'The museum argues that the arrangement softens the hardship of work for a prosperous patron. Test that interpretation against the sleeper. His abandon may offer the pleasure of imagining a summer afternoon. It may equally register exhaustion. The difference turns on whether you read the adjacent meal as the day’s natural centre or as a brief interruption.',
 '!42_1','#A drawing by Bruegel, a print labelled Bosch',
 'In 1556 Bruegel signed a drawing of enormous fish disgorging smaller ones. The following year Pieter van der Heyden engraved the design. On the print, the name offered as inventor is Hieronymus Bosch, dead since 1516. Open the Met record below and locate the lettering before looking for monsters.',
 '^cat42_2',
 'The Met proposes that Cock preferred the commercial advantage of Bosch’s name. That explanation is an inference. The discrepancy between names on the two objects is firmer evidence. It lets us distinguish the person who drew a design, the engraver who translated it, the publisher who marketed it and the master invoked to sell it.',
 '#Looking in London',
 'At the National Gallery find the man in spectacles at the right of the Adoration. Identify the direction of his gaze, then look for a soldier whose attention is elsewhere. A painting about recognition has been crowded with people who have opportunities to miss the event.',
 'Compare the foreground king’s patterned clothes with the bare lower legs of the man resting beneath the tree. The exceptionally low position of a body can communicate reverence or release. What makes it possible to decide?',
 '!42_2','#The family business after 1569',
 'Pieter Brueghel the Younger and Jan Brueghel the Elder were small children when their father died. The family resemblance between later works cannot simply be explained by years of tuition at his easel. Campbell considers evidence that designs survived in the family. A sheet of paper could transmit a composition across a gap in living memory.',
 'Compare the later version by Pieter the Younger reproduced in Campbell’s entry with the London painting. Find a shape which could have been transferred in outline and an effect which would have required a new decision about colour. A copy can answer questions about both generations.',
 '~42_1/42_2'],['t16','t22','t15'],['Who owns a monster?','Compare the distribution of small incidents. Does the eye move through the harvest as freely as through Bosch’s inventions?','21_3'])
const adam='https://www.metmuseum.org/art/collection/search/336222'
artistPage(43,'Albrecht Dürer','1471–1528','Nuremberg','Northern Europe','Albrecht_Dürer',
 [['1504','Engraves Adam and Eve'],['1525','Publishes his manual of measurement'],['1528','Four Books on Human Proportion appears after his death']],
 [['Adam and Eve',1504,'1504','Engraving','Metropolitan Museum of Art, New York, impression 68.793.16','adam',[1180,1550],'Adam_and_Eve_MET_DP815431.jpg','The linked museum discussion concerns the design. Different impressions can vary in the strength of fine lines.',adam,'Metropolitan Museum of Art · CC0']],
 [['National Gallery · Albrecht Dürer','https://www.nationalgallery.org.uk/artists/albrecht-durer'],['Metropolitan Museum · Adam and Eve',adam],['The Print in the North · Met Bulletin 54, 1997','https://resources.metmuseum.org/resources/metpublications/pdf/The_Print_in_the_North_The_Age_of_Albrecht_Durer_and_Lucas_van_Leyden_The_Metropolitan_Museum_of_Art_Bulletin_v_54_no_4_Spring_1997.pdf#page=8']],
 ['Look at the ankle against the forest floor. The white of the paper has to stand for skin. Nearby the same paper, broken into smaller intervals by ink, becomes animal fur or wood. What appears to be a difference of substance begins as a decision about spacing.',
 'Dürer first learned metalworking in the world of his goldsmith father. He was then apprenticed to Michael Wolgemut in Nuremberg. An engraving brings the two trades into unusually close contact. A tool cuts the metal and the resulting groove carries the ink that will make a drawing on paper.',
 'Follow the contour from one hip to the bent knee, then make the same journey on the other figure. Where does an apparent symmetry break?'],
 ['#The body as a problem of measurement','The inscriptions insist on a maker, a city and a year. The figures belong to the beginning of human time. Putting the two claims on one sheet announces the ambition of a particular craftsman to describe a universal body.',
 'Dürer’s later books on measurement and proportion provide important evidence for the persistence of the problem. It would be hazardous to treat a book published in 1528 as a set of instructions followed exactly in 1504. Begin with the positions of knees, elbows and shoulders you can actually compare.',
 '!43_1','#The print in the hand','Imagine lifting the sheet towards your face. The forest dissolves into an accumulation of short decisions. Move it away and a pale figure detaches itself from the trees. A large public picture can require visitors to walk. Here a flex of the wrist makes an equivalent change of scale.',
 'Compare this with Bruegel’s work for a publisher. Which tasks did Dürer combine in the making of this engraving? Which further tasks would still be necessary to put an impression in a collector’s hands?'],['t16','t11'],['A printed forest and a painted field','Trace how the ground meets the feet in each work. Where does a body detach from a dark background?','42_1'])
const amb='https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors'
artistPage(44,'Hans Holbein the Younger','1497/8–1543','Basel and London','Northern Europe','Hans_Holbein_the_Younger',
 [['1519','Joins the Basel painters’ guild'],['1533','Dates The Ambassadors in England'],['1543','Dies in London']],
 [['The Ambassadors',1533,'1533','Oil on oak','National Gallery, London, NG1314','amb',[1546,1550],'Holbein_Ambassadors.jpg','The distorted skull becomes legible from a low oblique viewpoint at the right.',amb]],
 [['National Gallery · Hans Holbein the Younger','https://www.nationalgallery.org.uk/artists/hans-holbein-the-younger'],['National Gallery · The Ambassadors',amb],['National Gallery · Martin Wyld on the painting’s restoration','https://www.nationalgallery.org.uk/media/15654/wyld1998.pdf']],
 ['Start at the floor. Something long, pale and apparently weightless cuts across a carefully ordered pavement. Its edges are as purposeful as the edges of the books on the shelves. What if it is the only thing in the room you are looking at from the wrong place?',
 'Born in Augsburg, Holbein learned from his father Hans the Elder. In Basel he joined the guild in 1519. Designs for woodcuts and work on walls demanded quite different estimates of viewing distance. He brought to England experience of asking what a spectator could see at a particular scale.',
 'Jean de Dinteville and Georges de Selve offer two sumptuous surfaces for inspection. Compare the pale fur at the left with the patterned fabric at the right. How much of your impression of each man belongs to his clothes?'],
 ['#A portrait with two viewing positions','Anamorphosis is a distortion calculated for recovery from an unusual viewpoint. In London stand well back first. Then, where space allows, look up along the surface from near the lower right. Keep clear of the barrier. At home try the same movement with a flat screen.',
 'As the skull becomes legible, the rectangular shelves undergo a violent contraction. The discovery has a cost. There is no single comfortable place from which to enjoy the entire display with equal clarity.',
 '!44_1','#Instruments of judgement','Now find the partly concealed crucifix near the upper left. The skull asks you to change position. The crucifix asks you to search a corner. Both can qualify the apparent self-sufficiency of the two men, although the operations by which you discover them are quite different.',
 'Write an account that begins with a diplomatic friendship, then one that begins with mortality. Give the strongest piece of evidence for each to the rival account. Which argument can absorb the loan?'],['t11','t14'],['Company in a room','Compare the things these two men share with the objects between the couple in the Arnolfini Portrait. Which objects intervene in our own space?','12_1'])
const mad='https://www.uffizi.it/en/artworks/lippi-madonna-and-child-with-two-angels'
artistPage(45,'Fra Filippo Lippi','c. 1406–1469','Florence, Prato and Spoleto','Italy','Filippo_Lippi',
 [['c. 1406','Born in Florence'],['c. 1460–65','Madonna and Child with Two Angels'],['1469','Dies in Spoleto']],
 [['Madonna and Child with Two Angels',1463,'c. 1460–65','Tempera on wood','Uffizi, Florence','virgin',[1038,1550],'Fra_Filippo_Lippi_-_Madonna_and_Child_with_two_Angels_-_Uffizi.jpg','The proposed identification of Mary with Lucrezia Buti is unconfirmed.',mad]],
 [['National Gallery · Fra Filippo Lippi','https://www.nationalgallery.org.uk/artists/fra-filippo-lippi'],['Uffizi · Madonna and Child with Two Angels',mad],['National Gallery · The Annunciation','https://www.nationalgallery.org.uk/paintings/fra-filippo-lippi-the-annunciation']],
 ['Look at the angel who grins at us. His elbow and shoulder have to do real work. Without their support the child reaching towards Mary would fall. The least solemn face belongs to somebody on whom the stability of the group depends.',
 'Orphaned as a child, Filippo entered the Carmelite community in Florence. The Medici later commissioned paintings from him. The intimate distance of his sacred figures can obscure how much institutional and family support went into making a picture feel like a private encounter.',
 'Follow the white veil from the forehead down towards the shoulder. How does Lippi keep a transparent edge visible when both the ground and the cloth are pale?'],
 ['#The danger of a familiar face','The suggestion that Lucrezia Buti posed for Mary owes much of its appeal to the known relationship between painter and nun. The Uffizi points out the absence of confirmation. A persuasive likeness and a secure identification are different achievements.',
 'Cover the landscape. The faces now form an exceptionally tight group. Uncover it and the distance to the hills makes the nearness of the angel almost startling. This is an effect one can explain without a name for any model.',
 '!45_1','#Teaching a contour','Botticelli studied with Lippi. Put one of Botticelli’s faces beside Mary’s profile. Describe the line from forehead to nose without using the word delicate. Does the transition require a change in the pressure of a contour, a passage of shadow or both?',
 'In London compare the National Gallery’s Annunciation. Which architectural boundary keeps a messenger apart from Mary? In the Uffizi picture the angel has already crossed into our space.'],['t10','t19'],['Learning to draw an edge','Compare the boundary between hair and air. What could Botticelli learn from Lippi and still make distinctive?','17_12'])
registerArtist=artistPage
})()
