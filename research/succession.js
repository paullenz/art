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
 const tomb=['Dijon Musées · Tomb of Philip the Bold, chronology and current interpretation','https://musees.dijon.fr/artworks/tombeau-de-philippe-le-hardi/']
 const poligny=['Metropolitan Museum Journal 21 · Claux de Werve, especially notes 35–39','https://resources.metmuseum.org/resources/metpublications/pdf/Fifteenth_Century_Virgin_and_Child_Claux_de_Werve_The_Metropolitan_Museum_Journal_v_21_1986.pdf#page=12']
 const mourners=[["Mourner with Hand on Chest", 1407, "1404–10", "Vizille alabaster · 41 × 12.7 × 15 cm", "Cleveland Museum of Art · 1958.66", "mourner1", [773, 900], null, "From the tomb of Philip the Bold, Champmol. Cleveland attributes this figure to Claus de Werve. The workshop records do not identify every hand.", "https://www.clevelandart.org/art/1958.66", "The Cleveland Museum of Art · Bequest of Leonard C. Hanna Jr. · 1958.66 · CC0"], ["Mourner Turning His Head", 1407, "1404–10", "Vizille alabaster · 41.1 × 17.6 × 11 cm", "Cleveland Museum of Art · 1958.67", "mourner2", [734, 900], null, "From the tomb of Philip the Bold, Champmol. Cleveland attributes this figure to Claus de Werve. The workshop records do not identify every hand.", "https://www.clevelandart.org/art/1958.67", "The Cleveland Museum of Art · Bequest of Leonard C. Hanna Jr. · 1958.67 · CC0"], ["Mourner with Prayer Beads", 1407, "1404–10", "Vizille alabaster · 41.7 × 16.6 × 11.7 cm", "Cleveland Museum of Art · 1940.128", "mourner3", [723, 900], null, "From the tomb of Philip the Bold, Champmol. Cleveland attributes this figure to Claus de Werve. The workshop records do not identify every hand.", "https://www.clevelandart.org/art/1940.128", "The Cleveland Museum of Art · Purchase from the J. H. Wade Fund · 1940.128 · CC0"]]
 const cm=mourners.map(w=>['Cleveland · '+w[0]+' and provenance',w[9]])
 registerArtist(142,'Claus de Werve','active by 1396–1439','Dijon and Burgundy','Northern Europe','Claus_de_Werve',
 [['1396','Working with his uncle Claus Sluter in Dijon by December.'],['1406','Succeeds Sluter as ducal sculptor under John the Fearless.'],['1410','The tomb of Philip the Bold is installed at Champmol.'],['1439','Dies in Dijon.']],
 mourners,[tomb,poligny,...cm],
 ['A sculptor takes over a monument already older than much of his working life. His task includes giving a dead man open eyes.','Walk with the little figures below the tomb before deciding which of them could see the duke.','Three alabasters in Cleveland allow us to put a procession back together, if only for a few yards.'],
 `#An inheritance with a deadline
By the time Claus de Werve appears at work with his uncle in Dijon in December 1396, a good fifteen years had elapsed since Philip the Bold commissioned his tomb. Another fourteen years would go by before the monument was in place. A young man could have learnt his trade, begun earning wages and succeeded his master in the interval. In this case we can follow much of that progression in the career of a single member of the family.
^cat142_1
Cleveland gives 1380 as the year of his birth. The museum in Dijon supplies a question mark. The difference is worth the trouble of a small calculation. Accept the first date and a boy of about sixteen is working alongside his uncle. Leave it open and an arrangement often pictured as a boy serving an apprenticeship could equally well involve the recruitment of an experienced relative. We have much better evidence for who taught him than for how much he knew when he arrived.
^cat142_0
^cat142_2
#A change on both sides of the bargain
In 1404 the intended occupant of the tomb died. The new duke, John the Fearless, could now see for himself how poorly provision for the dead might fare against the demands of the living. When he engaged Claus Sluter to finish his father’s monument there were still only two mourners finished according to the Dijon account. In 1406 the death of the sculptor put a second succession in train. John appointed de Werve to the post his uncle had held.
^cat142_0
What had actually passed from one man to the other? Consider a mason asked for a row of arches and a carver asked for a row of men. A change in the spacing of the arches could require an alteration to every man. A change in the tilt of a head might allow an unusually broad shoulder to pass behind a column. The person who could negotiate between the two trades was in a position to determine how the procession would move.
#How much of a tomb can a nephew inherit?
Dijon credits Jean de Marville, Sluter, de Werve and their workshops. Read those names as a sequence and it is easy to imagine a single design executed in instalments. Following Susie Nash, the museum raises a much more unsettling possibility. Sluter may have set aside Marville’s scheme and started the monument we know. In that case even an accurately dated payment for work on Philip’s tomb could concern a different object from the one in front of us.
^cat142_0
The museum assigns de Werve a formidable share of the final undertaking. Besides completing the procession he was responsible for the figure of Philip himself, the lion at his feet and the angels carrying the helmet. Jean Malouel’s colour and gilding helped bring the different pieces into relation. By the end of 1410 de Werve had been paid. He would remain in ducal service until his death in 1439.
^cat142_1
#The one person who cannot join in
!142_2
Try giving an account of Philip’s funeral from the position of the man who has turned his head. He can look along the arcade, across the church or at the back of a companion. However far he tips his head he cannot look through the slab above him. His lord lies there with his eyes open.
^cat142_0
A visitor has a privilege denied the mourners. A step backwards and a change in the height of the head bring the two levels of the monument together. The man represented as permanently present upstairs can be experienced as quite painfully absent downstairs. I find that a more affecting contrivance than anything one can infer about the sadness of an individual face.
#A choice of neighbours
!142_1
Set the man with a hand at his chest beside the one looking sharply to the side. A look that went out into the empty museum photograph now has a possible destination. Exchange their positions. One man seems to have made a conspicuous decision to look away. With a pair of photographs we can manufacture a quite convincing rebuff in a few seconds.
~142_2/142_1
The experiment explains the interest of a very small piece of information in the Cleveland record. A plaster substitute occupies the place of the bearded man on the tomb in Dijon. The cast gives the people on either side a neighbour again. A scholar wanting to know how the sculptor finished the inside of the hood would have good reason to go to Cleveland. Someone studying the timing of a glance would want to see the substitute too. Neither journey by itself would demonstrate the order of the procession in 1410.
^cat142_2
#The second journey to Cleveland
!142_3
The three museum histories have names in common. Clarence Mackay in New York owned all three figures. The dealer Jacques Seligmann appears in each subsequent history. In 1940 the Cleveland Museum bought the man with the beads with money from the Wade Fund. The other two went to the collector Leonard Hanna. They entered the same museum through his bequest in 1958.
^cat142_4
^cat142_3
There is a trap here for the historian of style. Three unusually sympathetic figures in a room might be evidence for the taste of somebody choosing things for a house in America. The physical demands of the arcade, the habits of a Burgundian workshop and the preferences of successive collectors have all had opportunities to produce a family resemblance. Ask which of those processes the evidence of a shared address actually documents.`.split('\n'),['t8'],['Uncle and nephew at Champmol','Claus de Werve succeeded Claus Sluter in 1406. Compare the two ways a sleeve can bring a hand to a halt.','6_14'])
 library.sources.q7tomb=tomb
 extend('a6',`#A tomb in the singular
In a museum catalogue the title of the monument usually contains one name, Philip’s. In a set of accounts a reference to the duke’s tomb sounds just as precise. But imagine the workshop emptying out after a decision to change the design. Blocks cut to an earlier specification could go into store. A length of marble might be cut down for another use. A wage already paid would remain in the account in either case.
Dijon now asks us to consider Susie Nash’s proposal that Sluter began another monument. That makes the distinction between inheriting Jean de Marville’s post and inheriting his design particularly important. A continuous succession of office holders could conceal a spectacular interruption in the work. What would settle the fate of a particular piece of stone? Look for a measurement precise enough to rule out a second use, a distinctive joint or a description of the piece going into place.
^q7tomb
~6_14/142_1
The succession can be followed in the opposite direction too. Start with the painted angel at Champmol, the hand almost lost above the sleeve. Then follow the pale cuff up to the beard of the mourner in Cleveland. The latter is catalogued under the name of Claus de Werve. If you see a family likeness, try describing a piece of advice which could have passed from uncle to nephew without either man having seen the other’s finished carving.`)
})()
