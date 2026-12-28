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
 objectFiles['48_3']=['c. 1450','Oil on panel · painted surface 127.6 × 94.9 cm','National Gallery of Art, Washington · Andrew W. Mellon Collection, 1937.1.40','The date is an estimate. The portal, figures in the roundels and scenes of Genesis are painted imitations of sculpture.',nativity,portal]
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
 Object.assign(library.sources,{
  q6cit:['Jennifer Meagher after Maryan W. Ainsworth · Petrus Christus, citizenship and international reputation','https://www.metmuseum.org/essays/petrus-christus-active-by-1444-died-147576'],
  q6snow:['National Gallery of Art · Hand and Wolff, 1986, p. 41, and addendum on the discovery by Maximiliaan Martens','https://ngabiographies.org/biographies/petruschristus'],
  q6nat:nativity,
  q6portal:portal,
  q6cim:['National Gallery · Cimabue, NG6583, especially the account of the edges','https://www.nationalgallery.org.uk/paintings/cimabue-the-virgin-and-child-with-two-angels'],
  q6paris:['C2RMF · Examination of the Mocking of Christ, support, surface and X-rays','https://c2rmf.fr/actualite/la-derision-du-christ-de-cimabue-etude-de-loeuvre']
 })
 extend('a48',`#A painter applies to become a painter
On 6 July 1444 a clerk in Bruges had occasion to write down the names of two generations of the Christus family. The man paying for citizenship was Pieter, son of Pieter. He came from Baerle. The civic business had a stated purpose. The younger Pieter wanted to be a painter.
^q6cit
Consider the absurdity of that last sentence if we take it to describe the beginning of his education. A little over two years at most separate the transaction from two of the most searching portraits painted in northern Europe. Bruges was selling him something that all his skill in the representation of a human face could never have supplied. The painters’ guild required citizenship for admission. To someone already able to paint, the right to operate in a major commercial centre might be worth a considerable outlay.
The record leaves a great deal to be desired as a biography of an immigrant. The dates of his departure from home and his arrival in Bruges could both be much earlier. His father’s name comes down to us because it helped to establish the identity of the applicant. A master who had invested years in teaching him might have had no occasion to appear in the entry at all. Try drawing a family tree with a second set of lines for professional descent. Which of the two Pieters could we confidently give a trade?
#A carpenter’s view of the Nativity
!48_3
A trained painter arriving in a new city had something at least as useful as recipes for making flesh look warm. He could offer a client different kinds of building. Give a customer the choice of a ruin, a barn and a church door and you might reasonably expect him to pick one. In the Washington Nativity there is a particular advantage to having all three.
^q6nat
Try following the action of the weather. The sky comes through the boards. Weeds have taken hold well above the figures. A brick wall has gone to pieces in just the place where we need to see across the fields. The entrance through which we look has survived with such sharp corners that one could almost cut a hand on a little projecting shelf. Imagine pricing the labour of the sculptors who would be needed to make its upper half.
The Washington commentary reads a Jerusalem in the distance and an enactment of the Mass close at hand. An important part of the case for the first identification rests on the shapes of distant roofs. The case for the second invites us to recognise a relation between the small body on the ground and the consecrated bread at the altar. The identifications require different sorts of expertise from an owner. You might have attended Mass every day without knowing what counted as a convincing view of Jerusalem.
^q6portal
~48_3/48_1
#A death entered twice
Read the short National Gallery biography all the way past the reference to the printed catalogue of 1986. In the earlier account a March day in 1472 marked the end of the trail of documents in Bruges. A discovery by Maximiliaan Martens allowed the editors to add a remarkably different ending.
^q6snow
The confraternity of Our Lady of the Snow received dues for the accounting year 1475–76 from the painter’s wife on his behalf. It also contributed to the expense of a funeral Mass for him. Together the entries narrow the interval for the death to between 2 September 1475 and 19 December 1476. The name of the association matters. A search confined to the Dry Tree, the institution most readily associated with a surviving picture, would have missed the evidence.
A woman settling an account could hardly be expected to know that she was extending her husband’s documented career. We still have to distinguish the years in which he was alive from those in which we can show him taking orders. Leave room between the last picture you can place with confidence and the expenditure on the Mass.`)
 extend('a0',`#The day two pieces of wood met again
Suppose the London Virgin were the only small picture by Cimabue to survive. How much of a lost object could you recover from it without drawing a single figure? Start with the four sides. The National Gallery describes damage at the top and to the left, which it associates with the removal of a frame. At the right and along the bottom a painted red boundary survives. A picture framed individually might have given us four similar edges. This one behaves like the upper left corner of something larger.
^q6cim
A plausible reconstruction has neighbours below and to the right. A less careful reconstruction already has hinges. The London account allows several possibilities, including a single panel with smaller scenes and a devotional object that folded. There is a difference between finding a corner and knowing what sort of thing once had that corner.
In France the people examining the Mocking of Christ were able to perform an exceptionally satisfying test. The wood is poplar, the grain running vertically. Compare the radiographs of the two pictures and the structure of the wood continues from London down into Paris. The French centre for museum research and restoration concludes that the Mocking lay immediately below the Virgin on the same board.
^q6paris
Consider what a remarkable piece of evidence this is for a man whose career is so often arranged by the apparent progress of a hand or the inclination of a head. Two paintings could have differed considerably in the pressure of the brush, the preparation of the flesh or the amount of help received from other painters. A tree had settled the question of their physical relationship before anybody applied a ground.
#A third neighbour and a blindfold
On the Paris fragment the preparation rises in a little lip at the bottom and along the left. A frame was already there when the surface was prepared. At the right, X-ray fluorescence helped the investigators identify vermilion beneath a later black covering. The red gives them a good reason for looking for another scene on that side. They propose a relationship with the Flagellation in New York. Notice how their language changes between the two joins. Along the grain they have a continuation of the support. Across it they have a painted boundary and a promising candidate.
^q6paris
The alterations have consequences even for someone quite indifferent to the shape of the lost object. The French team singles out the difficulty of reading the band that covered Christ’s eyes. Look at the detail on their page and follow the hands at his head. Try describing the scene once as an encounter between a man and people whose faces he can see, then again as the experience of a man who can hear them and feel them pulling at him but cannot see where the next blow will come from.
There is an instructive parallel with the infant in London. A child has caught hold of his mother’s hand. Quite a small audience, standing very near, could have taken in that touch and the men’s hands below it almost together. We can make a good argument for the physical proximity of the two gestures. We would have to find another kind of evidence to claim that someone in the workshop planned the pairing for precisely that effect.
^q6cim`)
 Object.assign(library.sources,{
 q6nic:['Uffizi · Ambrogio Lorenzetti, Stories of Saint Nicholas, 1890 no. 8349, with details','https://www.uffizi.it/en/artworks/lorenzetti-saint-nicholas-stories'],
 q6grain:['Judith Hook · Siena, A City and Its History, pp. 19–20, in the NJIT Siena reader','https://archlib.njit.edu/sites/archlib/files/lcms/docs/2004-summer-soa-siena-reader-partII.pdf#page=9']
 })
 const amb=library.chapters.a4.lines
 const story=amb.findIndex(l=>l.startsWith('In Florence Ambrogio painted stories of Saint Nicholas'))
 if(story>=0)amb.splice(story,1,'At San Procolo in Florence the hardest miracle to show was perhaps the one in which everything arrived exactly as it should. Sailors bound for Alexandria had given up grain to feed the starving people of Myra. At the end of their voyage their cargo was found to be complete. Imagine being given a rectangle of wood and asked to paint the difference between a full ship and a ship just as full as it was when it set out.','^q6nic')
 extend('a4',`#The distance from the shore
Open the Uffizi photograph of the second Saint Nicholas panel. Begin at the bottom. On the left the bishop stands where the pale shore curves round a piece of dark water. A man faces him across the gap from a rowing boat. Run your eye along the two oars. The water is so finely ruled with lines of its own that you can distinguish almost to an inch where a blade goes under.
^q6nic
A transfer between one vessel and another is quite easy to imagine here. There are men at the sides of the large ships and a small boat drawn up close. The hard part of the story is getting a man in charge of someone else’s property to part with it on the strength of an assurance. Ambrogio gives the distance over which a voice must carry a quite extraordinary importance. Move the boat a little closer until it grounds on the beach. The man could just step ashore. As things stand he could equally well have himself rowed back.
Now go upstairs. In the upper picture the stairs themselves offer the most conspicuous route through the story. A small figure goes out to a visitor while the meal is still in progress. Look for a second table lower down. What seems at first to be another party turns out to be a gathering around a bed. The child who gave alms to a stranger has been killed by the devil in disguise and is sitting up alive again.
There is a difficulty here for anyone leaving church with the idea that a generous act brings its own reward. The child did just what a Christian should and died for it. Put the two episodes together in the order the Uffizi suggests, from sea to house. First a stranger turns out to be worth trusting with a cargo. Then a stranger turns out to be worth fearing for your life. It takes two miracles to put the world to rights.
What could a worshipper see of the other stories at the same time? Fittings on the edges of the two surviving panels suggest that they could turn. A central image of the bishop flanked by shutters would explain them. We can follow the stairs with considerable confidence and be much less certain about which way the whole house faced.
^q6nic`)
 extend('t6',`#Five days to bring in the grain
In April 1329 people who had no bread came to Siena’s Palazzo Pubblico armed with poles and stones. They attacked the palace. Less than a decade later Ambrogio Lorenzetti was at work inside it on a picture in which one of the great achievements of government is the ability to travel along a road.
^q6grain
!4_11
Look at the pinch point just below the gate. A mounted party heading out of town must negotiate the same short stretch of road as people bringing things in. Outside the walls the road gets wider to the eye before disappearing into a succession of folds in the land. Try following just one journey all the way back to a particular farm. What looks like a complete account of the territory turns out to require a considerable act of faith about what happens out of sight.
Among the expedients the Sienese tried to keep themselves fed, Judith Hook records a particularly fine piece of bargaining. Even an outlaw could have five days of safe conduct if he came in with grain to sell. Consider the calculation from his end of the road. He must get his load to the gate, find a buyer, get paid and put a prudent distance between himself and the authorities before his protection expires. On some occasions the city’s interest in getting him there could outweigh its interest in arresting him.
^q6grain
Look up at the figure of Security over the travellers. The little hanged man she carries usually settles the question of how the government means to keep the roads safe. The grain concession opens it again. To make a journey possible the same government might have to undertake to suspend punishment. There is no way of picking out the beneficiary of such a bargain in the fresco. That is precisely the limitation of a picture of unimpeded movement as evidence for the workings of a state.
At San Procolo Ambrogio had painted a solution to a food shortage in which sailors could give away grain and still deliver every measure owed at their destination. In Siena the commune had to keep stores, control exports and find the money to make bread affordable. When you move from the seashore in the Florentine panel to the hills outside Siena, try asking the same question twice. Who bears the loss? The legend supplies a wonderfully definite answer. The council chamber leaves its occupants to work one out. The earlier riot gives us a measure of what was at stake without telling us who devised the programme for the room.
^q6nic
^q6grain`)
 const pier=['The Met · Pietro Lorenzetti, The Crucifixion, 2002.436','https://www.metmuseum.org/art/collection/search/438605']
 W['5_10']={id:'5_10',a:5,year:1345,title:'The Crucifixion',credit:'The Metropolitan Museum of Art, New York · Purchase, Lila Acheson Wallace Gift and Gwynne Andrews Fund, 2002 · 2002.436 · CC0',path:'plates/438605.jpg',size:[472,624],rights:pier[1]}
 A[5].keys.push('5_10')
 objectFiles['5_10']=['1340s','Tempera and gold leaf on wood · painted surface 35.9 × 25.7 cm','The Metropolitan Museum of Art, New York · 2002.436','The entire object measures 41.9 × 31.8 cm. The image includes the wide moulding. The dating is to a decade.',pier]
 study('Pietro Lorenzetti · the crowd at the cross','5_10','The arm nobody takes','5_4',
 'Locate a hand in each picture which has lost the power of gripping. How can you tell where the weight of the arm has gone?',[pier],
 `There are three men dying above the heads of the crowd. For the moment look for the person in most immediate danger of falling. She has disappeared so thoroughly into the little group on the left that the easiest way to find her is to look for a hand dangling down the front of a blue dress.
Follow that arm back to the shoulder. A woman in a warm yellow cloak has got herself under it. On the other side somebody has taken a much firmer hold across the front of the body. Look at the difference between the two hands against the blue. One has work to do. The other hangs like a tassel. The Met identifies the woman collapsing as the Virgin. [1]
Now cover the bottom half of the panel. Up here the intervals between wrists and shoulders are immense. A little trick of the painter makes them seem longer still. The two outer crossbars slope in towards the centre, leaving gold wedges on either side of Christ’s elbows. The men are so close to one another that the ends of the bars almost meet, yet no hand can reach another person.
Down below, the first impression is of a general crush. See how often you can isolate a couple. Two helmets nearly touch beneath the thief on our right. A little lower, two heads in profile confront one another above a white horse. The horses themselves have made a pair so convincing that their forelegs seem to belong to a single complicated animal. Look back from those legs to the hems opposite. How many feet under the women’s cloaks can you confidently give to an owner?
Give the gold inside the moulding a width of about 26 centimetres, if your screen allows it. [1] At this size it is quite possible for your thumb to take out most of the Virgin’s face and leave the evidence of her collapse intact. Try the opposite experiment. Leave her face clear and cover the arm. How much of what you had taken to be the expression in her eyes was supplied by the weight of a few fingers?`)
 library.sources.q6pier=pier
 library.sources.q6hum=['Uffizi · Saint Humility and scenes from her life, including the individual panels','https://www.uffizi.it/en/artworks/saint-humility-and-scenes-from-her-life']
 library.chapters.a5.lines=library.chapters.a5.lines.map(s=>s.replace('funeral conducted by a bishop','funeral service'))
 extend('a5',`#What a roomful of women could hear
Open the photographs of Saint Humility at the Uffizi. Find the meal. The tablecloth comes down so far in front of the diners that their upper bodies seem to ride on a broad white raft. It takes a moment to see the other woman, much higher up the wall, at a little projecting desk. She has a book. Between her and her audience is an expanse of bare plaster.
^q6hum
Imagine having to read aloud while people are eating. You might want to see when they were settling down and when they were ready to go. Try drawing a line from the reader’s eyes over the lip of her desk to the places immediately underneath. The very position which would allow her voice to carry to the far end of the room makes it difficult to see some of the people nearest to her. A convent could arrange for a whole community to hear a text together without requiring each of its members to have a book or even a direct view of the reader.
In another room the proportions are reversed. A standing woman quite fills the height available beneath the roof. Two seated women have their hands occupied with writing materials. Look at the gap between the book and the nearer upturned face. A person speaking here could stop, answer a question, wait for a pen to catch up. Whether those are the precise circumstances of the production of any particular text by Humility is a separate historical question. What Pietro has made wonderfully easy to distinguish is the difference between addressing a community and working at the pace of two other people.
^q6hum
!5_10
Consider the value of that distinction to a painter of crowds. At the foot of the cross there is scarcely room to turn round. Yet the man looking into his neighbour’s face above the white horse seems to have achieved as much privacy as if Pietro had built him a room. Try enclosing just those two heads between your fingers. Which figure would you have to move to open that conversation up to a third person?
^q6pier
~5_10/5_4`)
})()
