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
  q6accounts:['Corpus Domini account books · SISR proceedings, Turin 2018, §5.3, especially folios 37v and 44v','https://iris.unipa.it/retrieve/e3ad891d-c306-da0e-e053-3705fe0a2b96/Atti%20SISR%20Torino%202018%20totale.pdf#page=168'],
  q6urbino:['Galleria Nazionale delle Marche · Predella, 6074, summary and historical notes','https://catalogo.gndm.it/en/sheet/oa/6074'],
  q6six:['Web Gallery of Art · Six individual photographs of the Urbino predella','https://www.wga.hu/html/u/uccello/5miracle/index.html'],
  q6katz:['Dana E. Katz · The Contours of Tolerance, The Art Bulletin, 2003, abstract','https://www.tandfonline.com/doi/full/10.1080/00043079.2003.10787095']
 })
 extend('a15',`#A bed for a visiting painter
Among the things the Confraternity of Corpus Domini had to arrange in Urbino in 1467 was a supply of straw for a bed. The painter who needed somewhere to sleep was seventy years old. Paolo had come a long way from Florence. Some of the materials with which he proposed to work had followed him over the mountains.
The confraternity’s accounts allow us to follow him considerably further into his lodgings than we can usually get into an artist’s home. The analysis published in the proceedings of the Turin meeting of historians of accounting picks out sixteen payments on one page alone, between August 1467 and January 1468. There was the cost of bringing gesso and colours from Florence, glue for the panel, a quantity of grapes, hoops for a small barrel and expenses for making the room habitable. Clothing for Paolo and his son Donato enters the reckoning too.
^q6accounts
It would be pleasant to give Donato a brush and have him fill in the dark squares on one of his father’s floors. A pair of stockings takes us a surprisingly long way towards a history of the family business. It places the cost of maintaining a second person among the expenses which somebody had to settle before the job was done. It gives us no means of identifying a second hand on the panel.
Take the trouble to look at the sides of the accounts on which these sums appear. Some goods supplied to the painter could be charged against what he was owed. The brotherhood also paid directly for work on the wooden support. Add the two kinds of expenditure together and you begin to get an idea of the cost to the patrons. Call the sum the painter’s earnings and you may have put the carpenter’s money into Paolo’s pocket.
^q6accounts
#Two sides of a closed door
The subject of the long strip of painting beneath the main altarpiece was an anti-Jewish accusation. The story, set in Paris in 1290, alleged that a Christian woman had supplied a Jewish man with a consecrated wafer and that an attack on it had caused it to bleed. A Christian legend about the presence of Christ in the Eucharist became a means of representing the punishment of an entire Jewish household as an act of justice. The pictures are evidence of the circulation of this accusation in Italy. They cannot substantiate it.
^q6urbino
Open the first two photographs side by side. In the first room the counter occupies remarkably little of the floor. A woman could turn from the transaction and walk a considerable distance towards a tall dark opening without passing another person. Count how many rows of paving you would have to cross to reach the foreground. Now find the wall on the right of the second room. A man already has a weapon raised on the other side of it.
^q6six
Who has the privilege of seeing both sides? The people outside have to force their way in. The spectator has been admitted to the household in advance and shown what the accusers say occurred there. A painter’s skill in making a room look open to inspection can give an invented charge the appearance of eyewitness evidence.
Follow the distribution of attention to the end. After the killing of the Jewish family the painter gives a whole compartment to the contest of angels and devils over the Christian woman’s soul. What room has the story allowed for any comparable interest in the fate of the children? Dana Katz asks how the limited protection extended to Jews in Federico da Montefeltro’s Urbino could coexist with such violence in representation. The contrast between those last two compartments makes the question especially difficult to evade.
^q6katz
#Who was to paint the upper panel?
Giusto di Gand eventually supplied the Communion of the Apostles. The Urbino museum suggests that Paolo probably declined the larger job. The study of the accounts leaves open whether the commission to Paolo originally included it. These are different accounts of the limits of an old man’s ambition. An expense charged to the making of a panel, even a very large one, need not tell us who had agreed to paint its surface. Until a more explicit agreement turns up, give Paolo his six scenes and leave the conversation about the rest unfinished.
^q6urbino
^q6accounts`)
 const nativity=['National Gallery of Art · The Nativity, 1937.1.40','https://www.nga.gov/artworks/47-nativity']
 const portal=['National Gallery of Art · Interpretation of the arch, town and Mass','https://artsandculture.google.com/asset/the-nativity-petrus-christus/vwETRGwLMlebrg']
 const carthusian=['The Met · Portrait of a Carthusian, 49.7.19','https://www.metmuseum.org/art/collection/search/435896']
 const shop=['The Met · A Goldsmith in his Shop, 1975.1.110','https://www.metmuseum.org/art/collection/search/459052']
 W['48_3']={id:'48_3',a:48,year:1450,title:'The Nativity',credit:'Courtesy National Gallery of Art, Washington · Andrew W. Mellon Collection, 1937.1.40 · Public domain',path:'plates/nga1937-1-40.jpg',size:[593,800],rights:nativity[1]}
 A[48].keys.push('48_3')
 function study(label,id,heading,pair,question,refs,text){
   const group=studyRoutes[label] ||= Object.create(null)
   group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
   guidedWorks[id]={...group[id],label,group}
   studyQuestions[id]=question
   W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const bruges='Petrus Christus · three thresholds'
 objectFiles['48_3']=['c. 1450','Oil on panel · painted surface 127.6 × 94.9 cm','National Gallery of Art, Washington · Andrew W. Mellon Collection, 1937.1.40','The half-century date is approximate. The portal, figures in the roundels and scenes of Genesis are painted imitations of sculpture.',nativity,portal]
 study(bruges,'48_1','A measurement in progress','48_2',
 'The goldsmith and the man in white both have a ledge in front of them. Put a pencil along its edge. What has crossed the line and what is still safely on the other side?',[shop],
 `Which of the two pans is lower? There is a temptation to answer by looking for the one nearest the bottom of the picture. A saucer sitting perfectly still on the counter would come nearer the bottom if somebody slid it towards us. We need a way of measuring height that allows for depth.
Look for the shadows. There is a small dark patch below the pan on our left. Its neighbour has a shadow too. Estimate the gap between each pan and the place where it intercepts the light. Then look up to where the hand in front of the red coat suspends the whole apparatus. One arm of the balance runs down across an exceptionally difficult stretch of red. Which test gives you greater confidence?
The customer has a hand poised above the counter. So has the man behind her. Find the fourth hand in this little group, the one whose fingers actually meet the wood. It belongs to the goldsmith. The assurance of a person who knows when it is safe to touch things seems to me one of the attractions of this picture.
The Metropolitan Museum offers a daring identification. A goldsmith named Willem van Vleuten supplied a wedding gift for Mary of Guelders in the year on the painting. The museum raises the possibility that the customers represent Mary and James II of Scotland. It also reports more extensive preparation beneath the goldsmith’s face than beneath either of theirs. [1] Give each piece of evidence a separate job. The difference in drawing might support the idea that a particular craftsman sat for his likeness. A commission recorded in the same year supplies a candidate. What evidence would it take to turn the painted couple into a record of a visit to his shop?`)
 study(bruges,'48_2','How much red makes a room?','48_3',
 'Trace the dark edge above each head. Where do you have enough information to calculate the depth of the space, and where do you rely on a change in the light?',[carthusian],
 `Cover the white habit, the ledge and the fly. For a moment the face might belong to a picture painted against a plain red ground. Now look into the dark area above the crown of the head. Follow the faint horizontal division until it changes direction. How many surfaces would you need to paint red if you were building this room?
The hood gives you a way of checking the light. A thin bright ridge starts behind the visible ear and runs down towards the shoulder. Just below it a much larger area of white folds away into shadow. Look back at the red immediately behind the hood. A part of the wall that you might have dismissed as a conventional glow round a head becomes an expanse of colour on which you can try out a position for a window.
Consider the time it would take to paint this beard. At the chin one could begin by laying in a single dark mass. A little further down, the white between two strands becomes almost as important as either strand. At what point would you abandon the attempt to describe the outline of the beard? Put that uncertainty beside the wonderfully economical line that gives the far shoulder its shape.
The Met gives the width of the painted surface as 18.7 centimetres. [1] Set two objects on your desk that far apart. Reduce the image to fit between them and try the room test again. The architecture that emerges so readily when we enlarge the panel depends on very little paint. There is just enough space to let the sitter withdraw into it, should he tire of our company.`)
 study(bruges,'48_3','A roof with two entrances','48_1',
 'Start at the discarded shoes and the loop of fabric. Where could a visitor stand without touching anything? Find the feature that makes you most certain of the distance to the nearest figure.',[nativity,portal],
 `Begin in the bottom right corner. Two loose shoes lie on the ground. Further out a little man bends under a column. Further in, Joseph supports himself on a stick. Try to make an inventory of the feet in this small area, distinguishing the ones you can see from the ones you can supply with reasonable confidence. At what point did you decide that one of the people was made of stone?
The edge of the carving gives us a splendid entrance. Look straight through and the pitched roof of a second structure appears to fit the curve of the first almost to perfection. The little triangles of daylight above the crossbeam will help separate them. Follow the timbers down to the ground. A person passing beneath the arch would still have to decide how to enter the building.
There is a much cheaper way in. Off to the right, two men look over a low wall. The one in black has found an excellent place to rest his arms. Look across to the other pair of observers. A remnant of masonry cuts their view into narrow strips. Draw the scene from one of these positions. How much of the carefully arranged group round the child could you retain?
The Washington interpretation identifies Adam and Eve on the columns and reads the little scenes overhead as a history of the Fall. [2] A spectator arriving from the front can put the birth into a story stretching back to the first human beings. The men at the wall can see something we cannot, the group from behind. The advantage of our position lies in being offered an explanation with our view.
The painted surface is nearly a metre wide. [1] Find the small figure in each of the top corners. Imagine how far you would have to stand back to take in both while keeping the baby in sight. A reproduction the size of a book page makes this feat remarkably easy and the identification of almost anything in the arch remarkably difficult.`)
})()
