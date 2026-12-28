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
 library.sources.pratoBuild=['Diocese of Prato · The commission, the journey from Rome and the casting of the capital','https://www.diocesiprato.it/donatello-a-prato-il-pulpito/']
 library.sources.pratoMove=['Diocese of Prato · The seven reliefs and Andrea Fedeli’s casts','https://www.diocesiprato.it/mezzo-secolo-di-donatello-al-museo-dellopera-del-duomo/']
 extend('a9',`#The five years between a model and a capital
If you had come to inspect the progress of the pulpit at Prato in 1433, you might reasonably have wondered where your sculptors were. The partners had supplied a model in 1428. Five years on, the architectural structure was ready. Both men had been away in Rome. According to the diocesan account it took the intervention of Cosimo de’ Medici to bring them back to Florence. That small detail gives us another way of thinking about the value of a patron. His ability to get two busy men back into the same city might matter to a community commissioning work from them quite as much as his capacity to pay for a sculpture himself.
^pratoBuild
Look underneath the pulpit. There is a richly ornamented bronze capital where one might expect a relatively plain bearing surface between the building and the platform. Here the conventional division of the partnership into an architect and a sculptor begins to come apart. The diocese credits Donatello with the design and Michelozzo and Maso di Bartolomeo with the casting in 1433. Give the component a catalogue entry under just one of those names and see what disappears. Under Donatello the foundry work risks becoming anonymous. Under Michelozzo we might imagine that the shape and ornament followed automatically from his general responsibility for the architecture. Maso disappears altogether in a double biography of the partners.
^pratoBuild
There is a particular pleasure in having an elaborate underside to an object. You can approach from a long way off and get a better and better view of the dancers until you come too close. As the angle steepens and the figures begin to shorten, a second field of ornament opens up above your head. Try the experiment with a book held flat on your palm, its spine facing a seated companion. Raise it slowly. Ask when the lower cover becomes more interesting than the title. The experiment suggests a reason to spend money on the capital. We have no report here of a spectator in the square making that choice.
#Which part went indoors?
A visitor can still do the experiment at Prato. A visitor interested in the cutting of a dancer’s ankle has to go elsewhere. Weathering prompted the removal of the seven original panels in 1969. Andrea Fedeli’s casts went up in 1972. The original reliefs took their places in the museum on 8 September 1976. The three events are sometimes compressed in the mind into a single moment when an original was exchanged for a copy. For several years the relationship between square and museum that a visitor encounters today did not exist.
^pratoMove
Imagine an undated photograph showing all seven scenes outdoors. The mere presence of the dancers cannot settle which set is in it. Look for independent evidence of the date before using a dark streak on one child’s leg to make a claim about the condition of the marble. Conversely, a carefully lit museum photograph of the original may be poor evidence for the visibility of a face at the back of the crowd. There are two different kinds of accuracy here. One belongs to the material that passed through the workshop, the other to the angle at which an inhabitant of Prato could see the dance.
~9_1/9_8
Try the same discipline on the two Davids. The arch behind the bronze lets us make a rough guess about the space beyond the figure. Behind the marble a plane of almost uniform darkness gives us very little purchase. Trace the outside of each bent arm. How much of the apparent clarity of that gap between elbow and waist would survive if the two backgrounds changed places?`)
})()
