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
})()
