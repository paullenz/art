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
  q5pavia:['Cecilia Paredes · The Confusion of the Battlefield, RIHA Journal 0102, §§4–7 and notes 6–7','https://universityfoundation.be/sites/default/files/rihajournal_0102_paredes.pdf#page=2'],
  q5panorama:['Paredes · Figure 2 and §§11–13, with note 19 on the repairs','https://universityfoundation.be/sites/default/files/rihajournal_0102_paredes.pdf#page=5'],
  q5sheet:['Louvre · François Ier se rend, INV 20166, recto','https://collections.louvre.fr/ark%3A/53355/cl020110334'],
  q5bank:['Koenraad Brosens · Quality, Risk and Uncertainty and the Market for Brussels Tapestry, introduction and note 7','https://projectcornelia.be/uploads/2014%20Quality%20Risk%20MP.pdf#page=2'],
  q5hon:['Patrimonio Nacional · La Granja, Los Honores, p. 49','https://www.patrimonionacional.es/sites/default/files/documents/Gu%C3%ADa%20del%20Palacio%20Real%20de%20La%20Granja%20de%20San%20Ildefonso%20en%20lectura%20f%C3%A1cil.pdf#page=49'],
  q5power:['The Art of Power · Los Honores, catalogue discussion, p. 140 of PDF','https://www.accioncultural.es/media/Default%20Files/files/publicaciones/files/the_art_of_power.pdf#page=140'],
  q5rome:['Vatican Museums · Acts of the Apostles, account of production and first delivery','https://www.museivaticani.va/content/dam/museivaticani/pdf/eventi_novita/iniziative/mostre/2025/41_arazzi_raffaello_atti_apostoli_en.pdf#page=1']
 })
 extend('a129',`#A king surrenders on a sheet of paper
For a moment imagine that the most important item in the Louvre’s record for the surrender of Francis I is the space between two words. One entry gives the drawing to Bernard van Orley. A second assigns it to his workshop. The heading now places it among copies after him. Read down the catalogue and the words separating an artist from his work start to accumulate. These are different judgements made about the same piece of paper.
^q5sheet
The distinction matters if you are trying to put a working day into the life of the court painter. A drawing by Van Orley might show him devising the surrender of the French king at Pavia. A version by an assistant might show how a design was made intelligible to another specialist. A copy might even preserve information about a stage of the work that has disappeared. There is nothing in the word copy to tell us which way information travelled between this particular sheet and a loom.
We can be more specific about the people at the other end of the enterprise. Seven huge hangings of the battle survive in Naples. Cecilia Paredes reports that a weaver’s mark on one has been identified with Willem and Jan Dermoyen. A document of 1533 catches Willem agreeing to supply the merchants Jan van der Walle and Jacob Rehlinger with battle and hunting tapestries for an intended sale. The hunts in question are the Hunts of Maximilian. Two projects which occupy separate compartments in an art history book could make up one merchant’s offer.
^q5pavia
What sort of meeting with Van Orley can those facts support? The surviving mark gives a foothold in a Brussels weaving business. The agreement gives us a commercial relationship and an incentive to preserve expensive designs for further use. Neither tells us that the painter handed this sheet to Willem in person. Even the proposed sale would require another document before we could call it a purchase.
#A park almost sixty metres long
Open figure 2 in Paredes’s study and find the thin strip of colour. At the scale of the printed page it could be a decorative border. Each of its seven divisions represents a tapestry some eight or nine metres across. Count how many steps it takes to walk the width of one. Imagine trying to give somebody standing at the other end of the series directions for finding the king.
^q5panorama
There are two attractive solutions. A guide could tell the story of the capture in order and use the moment of surrender as a landmark in time. Or the guide could begin with the walls of the hunting park at Mirabello. An enclosure has to continue somewhere, even when a mass of horsemen has hidden a stretch of it. Paredes proposes rearranging the scenes so that stretches of wall, the city and the waters of the Ticino make geographical sense across the intervals. The reward is a spectator who can walk through different parts of the battle while the clock scarcely moves.
Her footnote on repairs is worth the price of admission. Part of the evidence for the line of the wall was once supplied by painted additions to the textiles. A restoration could remove a persuasive connection between two scenes. Before using the panorama to reconstruct the deliberations of Van Orley’s assistants, try drawing one line for the wall still woven into the cloth, another for an old repair and a dotted line across the gap that remains. How many decisions about the design survive all three tests?
^q5panorama
~129_1/129_2
Return to the two months of the hunt. A calendar offers an order that no rearrangement of the trees can overturn. Could a landscape give the spectator a second reason for wanting one month beside another? Try to find an edge worth testing before putting the seasons in order.`)
 extend('a127',`#What could a banker do with seven tapestries?
A business can be in most danger just when the people who work for it have reason to congratulate themselves. Consider two groups of seven. In December 1519 seven hangings woven for Leo X were available for display in Rome. A few years later seven pieces from a different series, Los Honores, stood as security for a debt to the Fugger bankers of Augsburg. The first seven have an audience in the history of art. To find the second seven it helps to read a history of credit.
^q5rome
^q5bank
Koenraad Brosens names the debtor as Pieter van Edingen, also called Van Aelst. His dates for the man are approximately 1450 to 1533. Keep that entry beside the family chronology at the beginning of this chapter. It would be tempting to make the younger Pieter on the museum label personally responsible for finding the money. The sources give us good reason to ask how the undertaking was financed and very little reason to attach the liability to every Pieter who appears in a catalogue.
Try writing a list of what the bankers would receive if the debt went unpaid. A tapestry could travel. Expensive thread remained expensive after it had been woven. Yet the great advantage of a finished set to the man who ordered it, the extraordinary precision with which it could speak to his ambitions, might be a distinct inconvenience to anyone obliged to find a second customer.
#A buyer who could recognise himself
The guide to La Granja counts nine pieces in Los Honores. It relates how the weaver encouraged the bankers to approach Charles V and how the emperor’s purchase released him from the debt. In the short account the whole series seems to pass before us in a single transaction. In Brosens’s example it is seven pieces that are pledged. Put both figures in the notebook. The size of a surviving set and the extent of a creditor’s security answer different questions.
^q5hon
^q5bank
A buyer could hardly have been offered a more flattering occupation than learning how a ruler deserved honour. The catalogue of The Art of Power describes the accumulation of examples from scripture, history and mythology, with literary authorities including Ovid and Petrarch woven into the central hanging itself. Think of the difference between receiving a book of advice and receiving a room in which your visitors could see you receiving advice. An expenditure on your own magnificence might pass for an undertaking to govern well.
^q5power
Now suppose you are asked to make a record of the firm’s achievement in the early 1520s. There are at least three different occasions for entering a success. The weavers have brought their last passage of coloured thread up to the edge. An intermediary has accepted the hanging as an asset of considerable value. A buyer has finally relieved the workshop of its debt. The season in which the workshop could most safely take on another job depends on which event you choose.
One causal link should remain blank. The proximity of the Roman delivery to the difficulty with the Fuggers is striking. It gives us no account of what the workshop did with a particular payment from Rome. To claim that Raphael’s fishermen paid for the next venture we would need to follow money between the two accounts.`)
})()
