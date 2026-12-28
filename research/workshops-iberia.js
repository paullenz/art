// New readings use existing figures and leave chapter and notebook identifiers intact.
;(()=>{
 const extend=(id,text)=>{
   const chapter=library.chapters[id]
   const lines=text.trim().split('\n')
   const keys=lines.filter(s=>s.startsWith('^')).map(s=>s.slice(1))
   chapter.refs=[...new Set([...chapter.refs,...keys])]
   chapter.lines.push(...lines)
}
 function study(label,id,heading,pair,question,refs,text){
   const group=studyRoutes[label] ||= Object.create(null)
   group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
   guidedWorks[id]={...group[id],label,group}
   studyQuestions[id]=question
   W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const fire=['Prado and Museu Nacional d’Art de Catalunya · The Lost Mirror, no. 52 · ordeal','https://www.museunacional.cat/pdf/exposicions/lost_mirror/The_Lost_Mirror.pdf#page=70']
 const chair=['The Lost Mirror, no. 65 · people condemned at the auto','https://www.museunacional.cat/pdf/exposicions/lost_mirror/The_Lost_Mirror.pdf#page=84']
 const walls=['The Lost Mirror, section 5.2 · programme at Santo Tomás','https://www.museunacional.cat/pdf/exposicions/lost_mirror/The_Lost_Mirror.pdf#page=67']
 const pedBio=['Banco de España collection · Pedro Berruguete, career and Urbino attribution','https://coleccion.bde.es/wca/en/secciones/coleccion/artistas/pedro-berruguete-136.html']
 const pedIt=['Isabel Mateo Gómez · Boletín del Museo del Prado · the Italian journey as a research problem','https://boletin.museodelprado.es/index.php/bmp/en/article/download/1296/1296/1296#page=1']
 const pedRet=['The Lost Mirror, no. 50 · manuscript and retable','https://www.museunacional.cat/pdf/exposicions/lost_mirror/The_Lost_Mirror.pdf#page=68']
 registerArtist(159,'Pedro Berruguete','c. 1450–1503','Paredes de Nava and Ávila','Spain','Pedro_Berruguete',
 [['Around 1450','Born in Paredes de Nava. Estimates of the year vary.'],['1470s','Proposed work for Federico da Montefeltro in Urbino. The extent of his contribution remains a question.'],['1490s','Paints for the Dominican community of Santo Tomás in Ávila.'],['1503','Death. The place is uncertain.']],
 [['Saint Dominic and the Albigensians',1495,'c. 1491–99','Oil on panel','Museo Nacional del Prado, Madrid · P000609','pedFire',[500,775],'Berruguete_ordeal.jpg','One scene in the cycle of Saint Dominic at Santo Tomás. The miracle belongs to Dominican legend.',fire[1],'Museo Nacional del Prado via Wikimedia Commons · Public domain'],
 ['Saint Dominic Presiding over an Auto-da-fé',1495,'c. 1491–99','Oil on panel','Museo Nacional del Prado, Madrid · P000618','pedAuto',[500,821],'Pedro_Berruguete_Saint_Dominic_Presiding_over_an_Auto-da-fe_1495.jpg','A separate painting from the same friary. Includes an execution and the public humiliation of prisoners.',chair[1],'Museo Nacional del Prado via Wikimedia Commons · Public domain']],
 [pedBio,pedIt,walls,pedRet,fire,chair],
 ['A book hangs in the air. The men below have brought plenty of fuel. What could make us accept that anything so very like the other books should escape the fire?','Locate the nearest person who could catch the book.','From a family in Paredes de Nava to the walls of a house of the Inquisition.'],
 `#A name in two towns
The son is often the way into this family. Visitors to Valladolid meet Alonso Berruguete through sculpture, yet the trade he had available at home was painting. His father Pedro came from Paredes de Nava, in present-day Palencia. Pedro painted for Santa Eulalia there as well as for institutions with very different resources in Ávila. If the village enters the biography only as a place to leave, we lose one of the places to which his work returned.
^cat159_0
^cat156_0
A church in a small town can give us evidence of both the early and the mature painter, provided the works are securely his. That proviso matters in Paredes. In her discussion of the Italian journey, Isabel Mateo Gómez considers two ensembles in the town, at San Juan and Santa Eulalia, which have been placed on either side of the proposed trip. Think what happens if we date a panel late because it looks Italian and then offer it as evidence for what its maker learned abroad. We have taken a return ticket on the strength of a single observation.
^cat159_1
#Who worked in the duke’s study?
The Banco de España account puts Berruguete beside Justus of Ghent in Urbino in 1477. Federico da Montefeltro wanted a company of illustrious men for his study. A modern visitor can ask three distinct questions of those portraits. How many people worked on the series? Can one painter’s contribution be picked out within an individual portrait? What attaches a name to those particular strokes? Agreement about the existence of a substantial enterprise at court leaves ample room for disagreement on the last two.
^cat159_0
The Prado article is worth reading for its opening admission of how much documentary support was still wanted. It also reverses a familiar direction of travel. What might someone versed in the painting of northern Europe have contributed in Italy? The suggestion gives Pedro a skill to take with him. A commission, a journey and an apprenticeship would each require different evidence. Leave his precise training open.
^cat159_1
#A patron who supplied a book
!159_1
In Ávila we can get considerably closer to what a painter was asked to do. The inquisitor general Tomás de Torquemada made the Dominican friary of Santo Tomás a centre of the Inquisition. Three altarpieces gave the church a company of exemplary members of the order. Thomas Aquinas occupied the main altar. Dominic and Peter Martyr had cycles of their own. A visitor who knew only the pictures now in Madrid could easily miss the scale of the claim the order made for itself in this building.
^cat159_2
The curators of The Lost Mirror describe Torquemada supplying an illustrated account of Dominican saints and directing changes. An illustrated model limits certain decisions. It gives a painter people to include and actions to distinguish. Try using it to settle a much smaller question. Against which patch of wall should the escaping book appear? Turn it a little to the right and its edges would merge into the warm expanse behind it. Here the light block of pages clears the heads and catches against dark stone. The painter can make a miracle look exceptionally easy to verify.
^cat159_3
#The dangerous convenience of seeing
~159_1/159_2
Dominic’s victory over religious opponents of an earlier age offered a model for a different campaign in Castile. In the second picture the saint presides over the punishment of people whom the exhibition identifies as conversos, Christians of Jewish descent accused of observing Jewish practices. It would be a grave error to take the painting as evidence of what the accused believed. It shows the tremendous labour expended on making an accusation legible to strangers.
^cat159_5
That labour continued beyond the frames. Penitential garments called sanbenitos and records of sentences hung on the friary walls. Imagine looking from one of the figures wearing such a garment to an actual piece of cloth carrying the disgrace of somebody whose family might be known to you. The legendary past could acquire an address in the town. For one visitor the effect might have been reassurance about the authority of a court. For another the cost of recognising a name could have been fear. Neither response comes down to us in the paint.
^cat159_2`.split('\n'),['t58','t28'],['Two generations of the same family','Compare the open space under Pedro’s flying book with the narrow passage left for the kneeling king in his son Alonso’s relief. Who has to move aside to let us see?','156_3'])
 A[159].reference=pedBio[1]
 study('Ávila · Judgement on display','159_1','A book as thick as a brick','159_2','What replaces the miraculous vertical movement in the scene of public punishment?',[fire,pedRet,walls],`Begin at the lower right. A man on one knee holds a closed volume above his head. Look down his back to the belt, then follow his bent leg out to the edge. The effort seems considerable. Another book lies open below him. You can distinguish a flexible leaf from the hard structure that has to be lifted. The painter gives a book quite a weight before asking us to watch one rise. [1]
Try to follow a single book from the stack through the fire to safety. The eye can do it in a second. The story makes that little journey impossible. The writings of Dominic’s opponents are supposed to burn. His own text alone escapes. No passage on the open page is sufficiently legible here for a reader to compare the arguments. In place of a debate we get an experiment with an outcome guaranteed by the legend. [1] [2]
There is a tempting alternative explanation for the volume in the air. Somebody has thrown it. Test that account against the raised arms. One pair of hands is still occupied and the man at the other side has a long implement in the fire. Look next at the hands inside the white sleeves of the saint. The people with the means to move a book belong to the lower half of the panel. The figure who benefits most from its movement hardly needs to stir.
A viewer at Santo Tomás could see this sorting of books inside a much larger enterprise of sorting people. How much of that last sentence could you argue from this panel alone? Look up the use made of the walls before you answer. [3]`)
 study('Ávila · Judgement on display','159_2','A staircase with traffic in one direction','159_1','Compare the piles of wood in the two foregrounds. At what point do you realise what will burn?',[chair,walls,fire],`Across the lower edge lie lengths of wood. Above them a seated figure leans towards the steps. At the right two almost naked men stand bound upright. It takes a moment to separate their bodies from the vertical supports of the platform. Look back up. The people best protected from exposure have a great cloth of gold spread over them. [1]
Try drawing the route from the high seat down to the ground. It takes a detour to the left. The steps are big enough for the awkward descent of one person accompanied by another. By contrast, a glance travels straight down through the rails. The court has an excellent view of the people it condemns. Now check how many faces above actually turn that way.
The exhibition distinguishes five prisoners. It reads the pointed hats, lettering and painted flames in conjunction with the penalties represented here. A flame painted on clothing can anticipate a fire. Two stages of punishment coexist within a few inches. Reading the picture as a literal timetable of a single ceremony would overlook what the painter has done with time. [1]
The largest displacement in time occurs under the canopy. A saint from the age of the Albigensian controversy occupies a seat of authority over punishments familiar in late fifteenth-century Castile. Place him back in the other panel and the force of the arrangement becomes clearer. The same man who had divine confirmation of his book appears to lend that certainty to the decisions of a human tribunal. This is an argument on behalf of the judges. The people at the stakes have no corresponding means of appeal inside the image. [2] [3]`)
 extend('a156',`#A son’s difficult inheritance
~156_2/159_1
A raised arm in each generation. In Pedro’s painting the kneeling man needs both hands to lift a book. In Alonso’s group one hand can hold a boy still while the father turns towards the source of a command. Try covering the upper third of both works. One miraculous intervention disappears. In the other case the change of direction is still there in the old man’s neck. Family history gives us a good reason to put these two solutions together. To claim that Alonso remembered this very panel while carving would take us considerably further than the evidence.
^cat156_0
^cat159_4`)
})()
