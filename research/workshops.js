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
 Object.assign(library.sources,{
  q5mad:['National Gallery · The Ansidei Madonna, NG1171','https://www.nationalgallery.org.uk/paintings/raphael-the-ansidei-madonna'],
  q5john:['National Gallery · Saint John the Baptist Preaching, NG6480','https://www.nationalgallery.org.uk/paintings/raphael-saint-john-the-baptist-preaching'],
  q5manz:['National Gallery catalogue · NG6480, original construction, notes 10–17','https://www.nationalgallery.org.uk/paintings/catalogues/plazzotta-and-henry-2022/saint-john-the-baptist-preaching'],
  q5col:['Metropolitan Museum · Colonna Altarpiece, 437372, with reconstruction','https://www.metmuseum.org/art/collection/search/437372'],
  q5cal:['National Gallery · The Procession to Calvary, NG2919','https://www.nationalgallery.org.uk/paintings/raphael-the-procession-to-calvary'],
  q5blood:['National Gallery · The Blood of the Redeemer, NG1233','https://www.nationalgallery.org.uk/paintings/giovanni-bellini-the-blood-of-the-redeemer'],
  q5clean:['A. Braham, M. Wyld and J. Plesters · Technical Bulletin 2, especially pp. 19–22, figures 12–16','https://www.nationalgallery.org.uk/media/15877/braham_wyld_plesters1978.pdf#page=9'],
  q5abstract:['National Gallery · Technical Bulletin, abstract and publication details','https://www.nationalgallery.org.uk/research/publications/technical-bulletin/bellini-s-the-blood-of-the-redeemer']
 })
 extend('a28',`#Two sets of instructions for a young man in Perugia
In 1505 a painter of twenty-two could be expected to understand the internal geography of a church in some detail. The heirs of Filippo Ansidei had a chapel dedicated to Saint Nicholas in San Fiorenzo in Perugia. Raphael had to find a place in a single picture for an enthroned mother and child, a saint who wore a hair shirt and a bishop who needed room for a book and a crozier. He also had a second, much lower strip of wall to think about.
^q5mad
Look down the ranks of readers. Mary follows a line with a finger so that a second person can find it. The bishop on the right has brought his book up close and seems prepared to go on reading for as long as he wishes. On the left John has no book. Follow his forefinger and then his gaze. They lead to different places. A visitor arriving without a text of any kind has been given the means to move between the baby and the instrument of his death.
The National Gallery describes a grid incised into the surface. A young painter facing the journey from a small design to a large panel could use such a grid to preserve an interval with some accuracy. Try plotting the positions of the two pointing hands on a squared sheet. The problem of getting the infant to seem interested in the right place on the page is still entirely yours.
^q5mad
Down below, in a narrow painting from the base or predella, John has acquired an audience. Almost everybody has found a different way of listening. A man in red stockings turns his back to us. A child near the foot of the bank has the advantage of being able to look at another child. The preacher has one foot up and an arm raised against the trees. How do you make a figure who appeared to have all the time in the world upstairs seem in danger of losing the attention of the crowd downstairs?
^q5john
#Whose right hand?
An old description of the chapel places the preaching on the right and a shipwreck on the left. There is a good argument for putting John on our left. We have a picture of him standing there immediately above. The corresponding rescue of sailors would be appropriate to the bishop opposite him, Saint Nicholas. The National Gallery catalogue suggests that the writer supplied directions from Mary’s seat. It is possible to get a whole altarpiece backwards by failing to ask who is looking.
^q5manz
For years a marriage of the Virgin could find a home between those two stories in an account of Raphael’s work. A family with more than one commission in the same church had defeated the historian. A second altarpiece, by Sinibaldo Ibi, contained the marriage among stories of Saint Joseph. The shipwreck is lost. The case for a central scene in Raphael’s predella is weak. Try leaving the gap on the page of your notebook, even if you have just been looking at the very persuasive marriage Raphael painted for another town.
#A lower register for the sisters
At Sant’Antonio in Perugia the young artist had a different audience to consider. The Colonna Altarpiece occupied a part of the church reserved for the Franciscan nuns. The Metropolitan Museum raises the possibility that they specified the unusually complete clothing of the infant. A garment is visible evidence. The instructions one might infer from it remain a proposal about the women’s part in the design.
^q5col
This time we have a central episode for the base. Let your eye run ahead of Christ on the road to Calvary until it reaches the rider in yellow. The horse seems almost to be leaving the picture without him. Now come back to the eyes of the man under the cross. Time spent returning the look is time lost to the procession. In the space of two commissions Raphael had found remarkably different ways to make a spectator below an altar stop reading along a line.
^q5cal`)
 extend('a18',`#An angel’s red slippers
A young painter has a choice of reds to make. In the Blood of the Redeemer at the National Gallery an angel has come to collect the blood issuing from a wound in Christ’s side. The angel kneels on a pavement of alternating light and dark stones. Look at the little sliver of red emerging below the blue garment. A shoe may be the last thing you expect to find yourself studying in a picture of the Eucharist.
^q5blood
The laboratory report puts the two reds surprisingly close together. Joyce Plesters identifies vermilion in the slippers and in the blood. When a painter sat down to work with a particular red he had within reach the means of making an angel look very much at home on a cold floor and of representing a substance of quite exceptional importance to a Christian. A list of pigments will give neither a hierarchy of subjects nor a price for the attention we pay them.
^q5clean
There is a nice complication about the floor. Look along a row of squares towards the feet of Christ. Some are easy to continue behind the legs. Elsewhere there is a pale, irregular obstruction. If you had learnt to recognise a Renaissance painter by his skill at getting the tiles to go back in space, you might be inclined to tidy up these troublesome interruptions. At one stage in the life of this particular picture somebody effectively did.
#The curve beside the cup
Work through Martin Wyld’s account of cleaning with the photographs beside you. A line curving between the angel’s head and the chalice posed a problem. What represented object could have followed that path? Evidence emerged on the opposite side of the picture. Beneath a repair there was blue paint with the appearance of original material, damaged light paint and traces of drawing. An odd curve could be half of a much more extensive arrangement.
^q5clean
The remains are understood as clouds. The authors proposed that winged heads had occupied them. Read the cautious formulation in the technical summary against the more definite language of the short gallery account. They differ in how readily they allow a visitor to see a company of heavenly beings in the surviving marks. A student can accept the identification of a cloud while reserving judgement on the number, colours and expressions of its former occupants.
^q5abstract
^q5blood
Why give a painter so accomplished in the representation of distance a cloud to put in the way? The museum proposes a setting inside a tabernacle, the cupboard in which the consecrated bread was kept. Imagine the interval between the opening of a door and the moment when somebody reaches inside. The horizontal slabs offer a firm approach to the body. Across them something has begun to appear for which no amount of careful paving could provide support. It might have mattered very much to a spectator that both experiences were available in the same few seconds.
^q5blood
The hypothesis is testable up to a point. Make a paper door the proportions of the picture. Mark the level of the rim of the cup and open it slowly towards you. Which of the angel’s small actions would you see first with the hinge on the left? Reverse the hinge. Without evidence for the original fitting, keep both accounts of that first glimpse.`)

 Object.assign(library.sources,{
  q5scroll:['Getty Research Institute · Hogenberg, Procession of Pope Clement VII and the Emperor Charles V, P910002*','https://www.getty.edu/research/tools/digital_collections/notable/procession.html'],
  q5court:['Music and Ceremony at the Court of Charles V · Chapter 1, opening account of Bologna','https://www.cambridge.org/core/books/abs/music-and-ceremony-at-the-court-of-charles-v/charles-v-defender-of-the-faith-and-universal-monarch/73CAF903A0E3F315B1C67B930199DA44']
 })
 extend('t24',`#The pope reappears under a canopy
On 24 February 1530 a person in Bologna could have seen the pope who had fled across the passage to Castel Sant’Angelo less than three years earlier perform a service for the ruler whose army had made the flight necessary. Clement VII crowned Charles V as emperor. Compare the date with that of the defeat of Francis I at Pavia, 24 February 1525. The anniversary offers an irresistible way of arranging the history of the intervening five years. What would we leave out if we made the second ceremony the inevitable consequence of the first?
^q5court
^q5pavia
Try reversing the order in which information usually reaches us. Begin with the procession after the coronation. The Getty Research Institute has a version of Nicolaus Hogenberg’s printed record in which forty prints have been joined on canvas. Imagine unrolling it in a room just five metres long. You would be able to inspect about a third of the procession at once. Before the two principals came into view you might have formed quite a strong opinion about the distribution of power.
^q5scroll
In the detail on the Getty page a horse lifts a foreleg high enough to leave a patch of empty road beneath it. The next animal is already pressing forward. Above the helmets a banner with the letters SPQR has caught enough air to make them legible. It would be easy to mistake the place from a detail like this. An assertion of Roman authority can be carried through a street in Bologna.
The catalogue locates pope and emperor beneath a common canopy bearing the imperial eagle. Two propositions about the church emerge. The man who could confer the crown had a place beside the man who received it. The arms which sheltered them both belonged to one of the parties. Would it be fair to call this a picture of reconciliation?
^q5scroll
Before answering, give the objection all the force you can. A ceremonial order records the places that people could publicly be seen to occupy on a particular day. It can be extremely good evidence for a political accommodation without telling us what either man thought of the other. Return to the unpaid soldiers of 1527. Write a caption for the elegant mounted company in which you allow one fact about those soldiers to survive. Which aspect of the new order now looks most like an achievement?
#An interval in Brussels
There is another way of measuring the distance from the Sack. In March 1531 the States General offered Charles a set of tapestries of his victory at Pavia. Paredes tentatively identifies it with the series now in Naples. A design could therefore be concerned with the fortunes of the emperor in 1525, occupy a Brussels workshop in the years surrounding the disaster in Rome and become a gift after the coronation in Bologna. The date of the event, the date of the labour and the date of the compliment answer three different historical questions.
^q5pavia`)
 extend('t58',`#What size is a portable image?
The word portable has done a surprising amount of work in accounts of the Northern Renaissance. Test it against a practical difficulty. A printer has sold you forty sheets. You can carry them home in a parcel. You have them pasted in sequence on canvas to form a procession some fifteen metres long. Has the image become more or less portable?
^q5scroll
For a carrier with several customers the parcel has obvious advantages. For a person charged with producing a procession in the right order before a distinguished visitor, the roll might be a great improvement. Someone else has already done the work of putting the right neighbour beside each rider. The present mounting of the Getty example lets us try out this argument. It cannot tell us how the first purchaser received the prints.
Now turn to a Brussels weaving of the same generation. Cecilia Paredes had to recover a possible sequence for the seven scenes of the battle of Pavia from the evidence of the land itself. A stretch of park wall can serve a purpose remarkably like that of a line of type running on to another page. The question of which hanging comes next may be answered by looking well away from the principal actors.
^q5panorama
Why include these objects in the same movement? It is possible to tell a plausible story about the dissemination of images of imperial power with scarcely a reference to a style. A printer can multiply riders. A Brussels merchant can offer another customer a version of a celebrated battle. A ruler travelling between residences has a reason to value an image that travels too. None of these statements requires us to find a similar way of drawing a horse.
The limits of the argument become clear if you specify what has to travel a second time. A new impression requires access to a matrix and a press. A second weaving requires renewed expenditure on skilled hands and costly materials. Read the case of the Van Aelst debt before deciding how readily a producer could make the second version in the hope of finding a buyer. Mobility for the owner could involve considerable immobility for the maker’s money.
^q5bank
Try writing two descriptions for an exhibition catalogue. Allow the first to use the terms northern and Italian, the second only the places where the action represented, the making and the assembly occurred. Leave an empty space for a place you cannot establish. The first description will probably be easier to index. Which one would help you recognise that a street in Bologna and a hunting park outside Pavia belong in a history of production north of the Alps?`)
})()
