;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(13,{
  "north9_ro9": [
    "NGA · Early Netherlandish Painting, Rogier van der Weyden, PDF p. 258",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/early-netherlandish-painting.pdf#page=258"
  ]
},`#The painter who gave pictures away
At Scheut, just outside Brussels, the trail of money runs in an unexpected direction. Here was a religious house to which Rogier gave both paintings and cash. The Carthusian foundation dated from 1454. By then the city painter was well established, and the decade of life remaining to him would have given him time to see what became of a gift. A biography compiled by following payments to the artist would miss this part of his dealings with religious communities entirely.
We owe a particularly suggestive piece of information to a later sale. When the charterhouse parted with a Crucifixion in 1555, the transaction preserved the memory of a gift from Master Roger. An inventory of works sent to the Escorial by Philip II in 1574 gives Scheut as the source of a Crucifixion. The Washington catalogue brings these two records together. Think about how differently a prior selling a precious possession and an official checking a royal delivery would describe the same panel. One had a reason to remember a benefactor. The other needed to keep track of where the consignment had come from.
^north9_ro9
The distinction between making and giving matters particularly here. If a painter gave a monastery an expensive image, what was the extent of his gift? He might have paid for materials, released an assistant from commercial work, devoted weeks of his own time to the panel or given away something already in his possession. Each would have cost him something. Only some of these possibilities would have left an identifiable trace of his brush. The gratitude of the monks could embrace all of them.
#Two candidates for a royal gift
A second Carthusian house supplies a revealing comparison. In 1445 John II of Castile gave an altarpiece by the celebrated Flemish master to Miraflores. The record survives through a transcription made by Antonio Ponz. For a historian hoping to attach a name and a date to a painting this sounds almost ideal, until two sets of pictures answer to the description. One is in Berlin. The other is divided between Granada and New York.
^north9_ro9
A way forward lay underneath the paint. Infrared examination of the Berlin panels showed the painter altering the composition extensively as he worked. Imagine two men setting out the same complex scene. One has yet to find a satisfactory place for an elbow. The other has before him a painting in which the problem has already been solved. The first man has more reason to draw the arm twice. Enough such changes make a cumulative case for priority.
There is a limit to the reach of that argument. A painter returning to an earlier invention can have second thoughts, while an assistant working on a first version can follow a model with absolute fidelity. Washington’s case for Berlin depends on bringing the material sequence into contact with the account of the royal gift. At Scheut it was Rogier’s own generosity that earned him a place in the record. At Miraflores his reputation was part of what made somebody else’s gift worth recording.
^north9_ro9`)
extend(19,{
  "north9_me9": [
    "Morgan Library · Anna Willemzoon and Willem de Winter",
    "https://www.themorgan.org/exhibitions/online/guide/stop-18-anna-willemzoon-st-anne-willem-de-winter-st-william-maleval"
  ],
  "north9_memTech": [
    "Musea Brugge · Annunciation, outer faces of the Crabbe wings",
    "https://www.museabrugge.be/en/collection/work/id/0000_GRO1254_I-1255_I"
  ],
  "north9_house9": [
    "Musea Brugge · Memling in Bruges",
    "https://closertomemling.be/en/memling-in-bruges"
  ]
},`#The abbot’s younger brother
An early patron of Memling in Bruges was Jan Crabbe, abbot of Ten Duinen. An adviser in political affairs as well as a collector, Crabbe had a peculiarly interesting family portrait to commission. His own place was to be close to the cross at Calvary. His mother Anna Willemzoon and his much younger half-brother Willem de Winter would occupy the moving wings of the altarpiece. The three relatives could be present together only when somebody opened it.
The two narrow panels in the Morgan Library measure roughly eighty-four centimetres high by twenty-seven across. That leaves very little lateral room for a second adult. Memling gives Anna the company of Saint Anne and Willem that of William of Maleval. The shared names do some of the work of introduction. The saints must perform the rest from behind the kneeling figures, where there is room to show a head and the upper part of a body without crowding either member of the family out of the foreground.
^north9_me9
Consider what the division into three hinged panels permits. A man might reasonably wish to acknowledge his mother’s precedence in a family gathering and his own office in a monastic one. Here Anna can command practically the whole of a panel while her son enjoys proximity to Christ. Each of them has a claim to the best position in the painting. That is one advantage of commissioning a portrait that can be opened.
#The faces on the other side
The wings were eventually sawn through their thickness. Their outer faces in Bruges show Gabriel and Mary. Where a painter might use a restricted range of greys to suggest statues in niches, Memling plays a subtler trick. He gives living figures white clothes and surrounds them with pale furnishings. Colour seems about to enter the scene even with the doors still closed. The woodworker who separated the pictures made it possible for us to see both faces at once and almost impossible to experience that transition as intended.
^north9_memTech
The dates attached to the surviving pieces deserve caution. The Morgan gives 1467–70. The Bruges record labels the Annunciation around 1467 yet connects the order with Crabbe’s fifteenth anniversary as abbot in 1472. An attractive occasion for a commission can lend a spurious exactness to the dating of every stage of a painter’s work. The discrepancy is worth leaving visible.
^north9_me9
^north9_memTech
A firmer date for the growth of the enterprise comes from a house purchase. In 1480 Memling bought premises in the Jorisstraat in Bruges. He subsequently enlarged them. By this time the hospital patrons had come forward and the shop had to accommodate orders for objects of quite different sizes. To appreciate the value of extra floor space, imagine the clearance needed to swing a pair of freshly painted shutters open for a customer while other panels stood nearby awaiting attention.
^north9_house9`)
extend(47,{
  "north9_r47": [
    "NGA · Early Netherlandish Painting, Robert Campin, PDF p. 51",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/early-netherlandish-painting.pdf#page=51"
  ],
  "north9_q47": [
    "National Gallery · The Virgin and Child before a Firescreen, NG2609",
    "https://www.nationalgallery.org.uk/paintings/follower-of-robert-campin-the-virgin-and-child-before-a-firescreen"
  ]
},`#A forty-seven-year-old man in the civic records
A document of 1422 gives Campin’s age as forty-seven. It is an unusually intimate measurement to possess for a painter whose place of birth remains uncertain. The purchase of citizenship in Tournai has encouraged the inference that he came from somewhere else. The Washington catalogue cautions against it. The moment a man acquires legal standing in a town may have more to do with the business he hopes to conduct there than with the place where his mother gave birth.
The civic authorities entrusted him with work. He had the means to take young men into his establishment and a sufficiently prominent place in the trade for disputes to leave a paper trail. Yet in the catalogue’s account none of the specific paintings documented as his can be matched to a surviving object. We can put a figure on his age with greater confidence than we can describe a picture he painted that year.
^north9_r47
The route back from the pictures to the man went through Jacques Daret. Works securely connected with Daret in the 1430s gave scholars a point of comparison for the anonymous group associated with Flémalle. The method depends upon a subtle judgement about education. Some of the habits Daret carried away from the shop must have been sufficiently distinctive to identify its products and sufficiently stable to survive the first years of independence. Yet Daret had already had ample opportunity to learn from his colleagues.
Think of a workshop in which the master has a particularly effective way of setting a head against a light interior. An assistant learns it and a fellow pupil learns it from him. The three men part company. Twenty years later, which one is most likely to have kept doing it exactly the same way? An ambitious teacher could be the first to abandon a successful formula. The comparison can recover a community of practice more readily than a chronology of its individual members.
^north9_r47
#A chalice with a short history
The National Gallery’s Virgin and Child before a Firescreen shows how easily that community can acquire an extra member. Behind Mary a disc of wicker intercepts the heat of a fire. The ordinary object does some of the visual work of a halo. At the right a chalice on a cupboard seems to offer another bridge between household life and worship. A reader might build a persuasive account of the painter’s religious imagination around the pair.
^north9_q47
The difficulty is in the timber. A strip added across the top has muddled the construction of the fireplace. On the right a more substantial addition supplies the cupboard, the chalice and even Mary’s left elbow. Whether the restorer followed something visible on a discarded piece or invented the missing furnishings remains open. A claim about the cup has to pass through that uncertainty before it reaches a painter in Campin’s circle.
London assigns the picture to a follower. That cautious term allows us to study the attraction of a Tournai manner without insisting on a place for this particular painter in the master’s house. It would be especially unfortunate to recruit him to the workshop on the strength of a detail for which a much later craftsman may have been responsible.
^north9_q47`)
extend(135,{
  "r9SchongauerNG": ["National Gallery · Schongauer, Colmar panel and Breisach wall painting", "https://www.nationalgallery.org.uk/artists/martin-schongauer"],
  "r9SchongauerLouvre": ["Louvre · Martin Schongauer, workshop, dated panel and exhibition documentation", "https://presse.louvre.fr/martin-schongauer-en/?lang=en"],
  "north9_s135": [
    "Metropolitan Museum of Art Bulletin · May 1971, Schongauer",
    "https://resources.metmuseum.org/resources/metpublications/pdf/The_Metropolitan_Museum_of_Art_Bulletin_v_29_no_9_May_1971.pdf#page=29"
  ],
  "north9_n135": [
    "The Met · The Crozier",
    "https://www.metmuseum.org/art/collection/search/367036"
  ],
  "north9_q135": [
    "National Gallery of Art · Israhel van Meckenem after Schongauer, The Death of the Virgin",
    "https://www.nga.gov/artworks/3322-death-virgin"
  ]
},`#A student in Leipzig
In 1465 the name of Martin Schongauer turns up in the records of Leipzig University. The entry is especially interesting in a family whose livelihoods were so closely tied to precious metal. Caspar had moved from Augsburg to Colmar, where he was already a citizen and a member of the council in 1445. One of Martin’s brothers followed their father into goldsmithing. Another dealt in silver. For Martin there was at least the possibility of a very different kind of education.
^north9_s135
The register establishes a place in 1465, while the Colmar tax rolls bring Schongauer back into view as an adult. Little securely dates what happened in between. The National Gallery connects his fully developed practice with the Rose Bower at Colmar, dated 1473 on the back. In 2026 the Louvre brought it together with other panels, drawings and engravings and described it as his only dated panel. The firm date belongs to an ambitious painted work, so it can anchor a discussion of his career without supplying a date for an engraving of related foliage. The two crafts demanded different choices about how to separate a pale figure from closely packed plants.
^r9SchongauerNG
^r9SchongauerLouvre
^north9_s135
#Who bought a paper bishop’s staff?
The Crozier offers a glimpse of what his brothers could have contributed to a conversation about a print. A dealer might ask how much of the elaborate head of the staff would have to be solid. A goldsmith would want to know how to approach its recesses with a tool. A painter about to put a crozier in the hand of a bishop had a different problem. How much detail could he afford to sacrifice before the openwork began to look like a shapeless lump?
The Metropolitan Museum records a close German copy of the design from the 1480s and a Netherlandish censer related to Schongauer’s other celebrated study of liturgical metalwork. The latter is an especially valuable piece of evidence. Here an idea circulating on paper has a counterpart that could actually be filled with incense. An object can tell us that a design was usable in a trade even when it leaves the identity of the engraver’s first customer entirely open.
^north9_n135
#The difficulty of getting older
Schongauer took care to sign his engravings with his initials. He supplied no dates. An influential account in the Metropolitan Museum Bulletin describes scholars placing the same sheet near the beginning, middle and end of his career. One proposed sequence runs from profusion towards simplicity as the engraver acquired greater control. A commission for a highly ornamented staff could make a mature man look remarkably young on that scale.
^north9_s135
A colleague making a copy can sometimes help. Washington dates Israhel van Meckenem’s version of the Death of the Virgin after Schongauer to about 1480–90. What we gain here is a limit, as elastic as the dating of the copy itself. A design had to exist before another engraver could repeat it. The particular impression of Schongauer’s plate that we happen to be looking at today could perfectly well have been pulled after Meckenem made his own. A chronology of inventions and a chronology of pieces of paper can run in opposite directions.
^north9_q135`)
extend(137,{
  "r9BurgkAIC": ["Art Institute of Chicago · Museum Studies, the three-block Lovers, state 1b", "https://www.artic.edu/files/3135a330-4071-4e25-807b-56f6cb682973/AIC_MuseumStudies_30-1_UPDF.pdf#page=74"],
  "r9BurgkCleveland": ["Cleveland Museum of Art · Lovers Surprised by Death, three blocks and Venetian setting", "https://www.clevelandart.org/art/1952.533"],
  "north9_s137": [
    "The Met · The Print in the North, Spring 1997",
    "https://resources.metmuseum.org/resources/metpublications/pdf/The_Print_in_the_North_The_Age_of_Albrecht_Durer_and_Lucas_van_Leyden_The_Metropolitan_Museum_of_Art_Bulletin_v_54_no_4_Spring_1997.pdf#page=49"
  ],
  "north9_q137": [
    "The Met · Cart with Horn Musicians, 18.17.2-64",
    "https://www.metmuseum.org/art/collection/search/431364"
  ],
  "north9_b9max": [
    "The Met · Triumph des Kaisers Maximilian I, later restrikes and history of the blocks",
    "https://www.metmuseum.org/art/collection/search/358138"
  ]
},`#An emperor dictates a procession
A revealing moment in Burgkmair’s professional life occurred before there was a line for him to draw. In 1512 Maximilian and Johannes Stabius worked out a programme for a triumphal procession. Marx Treitz-Sauerwein recorded the emperor’s instructions. The manuscripts survive in Vienna. A modern search under the name of the principal artist alone can thus miss an unusually rich source for the history of the work.
The drawings for the woodcuts came later. The Metropolitan Museum places the main period of design in 1516–18 and gives Burgkmair the lion’s share. His fellow contributors included Albrecht Altdorfer, Hans Springinklee, Hans Schäufelein, Leonhard Beck and Dürer. For a painter in Augsburg the value of such employment came with an unusual constraint. People who had no occasion to walk down the same street together had to make a procession that could do just that.
^north9_b9max
#Three kinds of author on a cart
Take the Cart with Horn Musicians out of the line for a moment. The Met gives the sheet three credits. Burgkmair is the artist, Jost de Negker the engraver and Treitz-Sauerwein the author. Where in the image would one go looking for the contribution of the man who wrote? The very decision that this group of performers deserved a vehicle and a place among the emperor’s achievements belongs to the sort of question a programme can settle in advance.
^north9_q137
A programme could require horns without determining how many overlapping curves a spectator might read together. The light opening at the end of each instrument needs to be distinguished both from the one next to it and from the hands of the players. Burgkmair and the cutters faced a related challenge in Lovers Surprised by Death, where lighter printed shapes help describe an edge even in the absence of an outline. Cleveland and Chicago both emphasise the three blocks in that print. Their records focus on the technical division of work and allow for a specific question about collaboration, since some of the forms needed the tone blocks and could not be recovered from the line design alone.
^r9BurgkCleveland
^r9BurgkAIC
A sheet measuring about thirty by forty-four centimetres had to hold its own at reading distance and keep its place in a much longer band. The height of an axle and the patch of unprinted paper in front of a moving figure become matters of common concern. Too much space at successive joins and the march breaks up into isolated demonstrations. Too little and one cart threatens to run down the people ahead.
^north9_q137
#Seven years without the patron
The emperor died in 1519 with the enterprise incomplete. The first edition appeared in 1526. In its study of northern prints the Met counts 139 blocks for the undertaking. A block could wait out a change of reign with the investment in design and skilled cutting still largely intact. A procession organised in an actual city would have dispersed by nightfall.
^north9_s137
The survival of the blocks creates a trap for the biographer. The Met also catalogues a much later set of restrikes. Such sheets can preserve the shape of an invention made during Burgkmair’s lifetime. Their paper and ink tell us about another occasion altogether. To reconstruct what the artist could have shown Maximilian, the crucial interval is the short one between the making of the designs and the death of the man who had dictated the spectacle.
^north9_b9max`)
extend(136,{
  "r9Freiburg": ["Virtual Museum of Nuremberg Art · Freiburg high altar and artist’s inscription", "https://www.nuremberg.museum/projects/show/2419-hochaltar"],
  "north9_r136": [
    "Mariela Bargueño · The Macabre in the Work of Hans Baldung Grien",
    "https://www.museothyssen.org/sites/default/files/document/2023-03/Ventanas6_eng_Bargue%C3%B1o_Grien.pdf#page=1"
  ],
  "north9_bald9": [
    "Museo Thyssen-Bornemisza · Portrait of a Lady",
    "https://www.museothyssen.org/en/collection/artists/baldung-grien-hans/portrait-lady"
  ]
},`#The other Hans
A workshop full of young men called Hans would have had a practical use for nicknames. This is one proposed explanation for the name Grien that attached itself to Baldung during his years with Dürer. Another connects it with the colour green. Mariela Bargueño collects the competing explanations and points to something we can date much more confidently. In 1510 a G took its place in the monogram HBG. Whatever the original joke or convenience, Baldung had made it part of the mark by which a customer could recognise his work.
^north9_r136
Bargueño also credits him with responsibility for the workshop during Dürer’s second Italian journey, begun in 1505. That is a considerable claim about a man barely out of his teens. If accepted, it changes the character of the education he received in Nuremberg. The person left in charge has to judge what can safely go out of the door in the master’s absence. A gifted assistant can learn a great deal from being asked to correct the work of somebody else.
The 1507 Saint Sebastian altarpiece in Halle offers a different witness to Baldung’s career from the little printed martyr of 1512. It precedes his Strasbourg marriage and early independent commissions. In Freiburg Baldung used Grien in the Latin inscription on the back of the predella. The form puts a nickname familiar from the monogram into a public statement of authorship, in proximity to the four named administrators. It establishes the name Baldung used by the time of the commission. The reason people in Dürer’s workshop first called him Grien remains uncertain.
^r9Freiburg
^north9_r136
#The problem of finding a customer for a face
In the upper left of a small mystery in Madrid, the Portrait of a Lady, the monogram survives beside a date of which only three numerals can be read. The museum tentatively places it around 1530. An older identification made the woman a princess of Baden-Durlach. That would give the mature painter an attractive entry in a list of court connections. There are good reasons to hesitate before making it.
^north9_bald9
Lübbeke compared the picture with a Judith by Lucas Cranach. Consider how many things can move from one woman to another. The feathered hat travels easily, so do the close necklace and the net of pearls. Carry over the slight turn towards the spectator as well. Leave behind Judith’s sword and the head she has just severed. What remains could pass almost without question for a woman who had dressed particularly well to have her likeness taken.
Baldung binds the finery together with remarkably few colours. Warm orange travels between brocade, ornaments and hairnet. The deep green of the velvet comes close to black. The effect gives the woman a compelling unity even if every element of her costume could have been assembled in the workshop. The museum now allows that she may be an ideal figure. A dependence on Cranach’s models still leaves room for a real sitter who wanted to look like one of them. It is the name of a patron that disappears first under scrutiny.
^north9_bald9`)
extend(140,{
  "r9Predella": ["Städel Museum · Frankfurt predella, five scenes and overall dimensions", "https://sammlung.staedelmuseum.de/en/work/predella-of-the-high-altarpiece-of-the-dominican-church-in-f"],
  "north9_n140": [
    "Städel Museum · Hans Holbein the Elder",
    "https://sammlung.staedelmuseum.de/en/person/holbein-the-elder-hans"
  ],
  "north9_s140": [
    "Alte Pinakothek · St Sebastian Altarpiece, 1516",
    "https://www.sammlung.pinakothek.de/en/artwork/ApL8B9M4N2"
  ],
  "north9_hol9": [
    "Bavarian State Painting Collections · San Paolo fuori le mura, 5333",
    "https://www.sammlung.pinakothek.de/en/artwork/XR4Mr1YxQ1"
  ]
},`#Two Augsburg businesses meet
In 1504 Hans Holbein the Elder and Hans Burgkmair were both at work on the series of Roman basilicas for Saint Catherine’s convent in Augsburg. A customer who commissioned a series could bring the products of neighbouring workshops into an unusually close relationship. The women of Saint Catherine’s would have the opportunity to see, day after day, how two prominent local painters handled comparable tasks. The artists had to live with the prospect of that comparison.
^north9_n140
The centre of Holbein’s San Paolo fuori le mura survives in Augsburg. It is a fir panel over two metres tall, appreciably taller than it is wide. The catalogue has to accommodate the crowning of Christ with thorns, Paul preaching, his beheading and further incidents in his legend beneath the name of a single Roman church. What sort of likeness of a building can contain so many things that happened before it was built?
^north9_hol9
One answer lies in what it takes to remember the identity of a church from a distance. A traveller could bring back a description of the approach, the number of columns or the arrangement of a roof. A preacher could tell a congregation why the place was worth the journey. The painter had the means to offer the two kinds of knowledge together. For the women in Augsburg the life of Paul supplied a way of finding their bearings in Rome.
#An altarpiece without an address
The foreground of the Saint Sebastian altarpiece of 1516 gives the standing saint an unusually open interval around his body. On either side the wings repeat the arrangement of standing figures and a continuing landscape. The Frankfurt predella also asks the spectator to follow across boundaries, though there each arch separates an episode. The Städel lists the Washing beside the Last Supper and other episodes across the complete support. In Munich the ensemble is substantially present and the original destination remains open. In Frankfurt the Dominican commission is documented and some of the evidence for its original states has to be reconstructed from separated parts.
^r9Predella
^north9_n140
^north9_s140
Sebastian survived the arrows. Anyone who remembers only the spectacular assault in the foreground will leave the painting with a quite mistaken idea of how he died. His continued opposition to persecution led to a second execution. Look into the distance for the disposal of his body in the Roman sewers. A viewer seeking the help of the saint against plague could dwell on the prospect of recovery in front and still be reminded of the need to prepare for death behind.
On the wings Barbara and Elizabeth occupy niches in a classical idiom. The painter has taken pains to join up the country behind them while giving each a little architecture of her own. The combination allows somebody standing before the open work to single out one intercessor for attention without losing sight of the others. We can say quite a lot about the choices available to such a worshipper even though we cannot name the church in which they were offered.
^north9_s140`)
extend(138,{
  "r9SynBerlin": ["Kupferstichkabinett, Berlin · Interior of the Regensburg synagogue, 1519", "https://search.smb.museum/en/object/obj-1058297"],
  "north9_r138": [
    "NGA · German Paintings, Albrecht Altdorfer, PDF p. 22",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/german-painting-fifteenth-through-seventeenth-centuries.pdf#page=22"
  ],
  "north9_q138": [
    "Alte Pinakothek · The Danube Valley with Wörth Castle, WAF 30",
    "https://www.sammlung.pinakothek.de/en/artwork/Qm45RnqxNo"
  ]
},`#A house on New Year’s Day
On 1 January 1513 Altdorfer bought a house in Regensburg. It is a welcome fixed point in a life whose beginnings are elusive. At about this time his work began to reach the imperial household. Within a few years he would contribute to Maximilian’s prayer book, to the enormous printed arch and to the procession for which Burgkmair supplied so many designs. Put the house purchase at the beginning of that sequence and an important question about a painter’s prosperity comes into focus. How comfortably established did he have to be before he could afford to participate in an imperial undertaking?
^north9_r138
The question is particularly acute for a contributor to a collective project. There is an interval between agreeing to supply a design and discovering how it will look cut, printed and joined to the next man’s work. A draughtsman could finish his contribution long before the whole enterprise came to fruition. To stay in business he needed other orders capable of running alongside it.
He already had one. Around 1509 the monastery of Saint Florian had commissioned painted wings for a sculpted centre. The paintings occupied him over a period extending to 1518, a date preserved on one of the panels. Christ’s Passion and the sufferings of Saint Sebastian gave him ample opportunity to study what a crowd does to a single exposed body. The carved centre has disappeared. The apparent independence of the surviving paintings owes something to that loss.
^north9_r138
#A view with an address
The little Danube Valley with Wörth Castle in Munich presents a different problem. The museum identifies a position above the left bank of the Wellerbach where the stream comes out of the hills onto the plain. The picture is barely thirty centimetres high. The support is parchment on beech. A spectator can hold the dimensions of the entire prospect in mind while looking closely enough to follow a watercourse.
^north9_q138
The view with Wörth Castle occupies an upright support of about 30.5 by 22.2 centimetres. The painter can make the Wellerbach turn the eye out of the nearer hills into a much wider plain without needing a long horizontal strip of river. In the Battle of Alexander the terrain sets the encounter within an immense territory. In this smaller work the repeated changes of direction of the watercourse can carry the eye almost without any human story. A recognisable viewpoint, proposed by the Munich catalogue, can be checked independently of the interpretation of the tiny painted buildings.
#The councillor sits for his pupil
By the 1530s Hans Mielich was working in Altdorfer’s shop. In a miniature of 1536 for Regensburg’s book of privileges he included his master among the councillors. It is a delightful reversal of the usual direction in which an artist’s image comes down to us. A younger painter found a reason in the business of the town to record the appearance of the man from whom he was learning.
Altdorfer’s brother Erhard also worked in a related manner. Yet the Washington catalogue can name remarkably few members of what it takes to have been a substantial establishment. The inventory of his estate associated with Altdorfer’s death in 1538 ran to twenty pages. Property was much easier to enumerate than the skills and obligations that had accumulated around its owner.
^north9_r138`)
extend(6,{
  "north9_r6": [
    "Susie Nash · The Two Tombs of Philip the Bold, fig. 34 and notes 203–207",
    "https://pure.courtauld.ac.uk/ws/portalfiles/portal/20897031/Susie_Nash_Two_Tombs_AA_Accepted_Version_.pdf#page=49"
  ]
},`#Nine weeks of black marble
At the end of January 1400 a sculptor from Brussels began a nine-week engagement on Philip the Bold’s tomb. His assignment was the dark marble facing behind the pale arcade. For two weeks a labourer helped with the roughing out. The distinction between those two spells of employment survives because someone had to pay for them separately. It offers a rare opportunity to reconstruct how Sluter used the time of people whose names mean little to us beside his own.
^north9_r6
Consider the place that dark facing occupies in the experience of the finished monument. Look through an opening behind one of the little mourners. A strip of black makes the silhouette of a sleeve immediately legible. Move sideways and the gap narrows until a white column meets the figure and the sleeve almost dissolves. The hired sculptor’s work goes in and out of sight as you walk. A photograph exposing for the pale alabaster can make his polished stone look like empty space.
#A crossed-out entry
For the next accounting year, 1400–01, Susie Nash draws attention to an entry that a conscientious reader of the accounts might pass over on purpose. The clerk had struck it through. It assigned Sluter’s own working time to the tomb and its figures, an unusually helpful statement after years in which his personal contribution to this undertaking is difficult to follow.
^north9_r6
Why trust a cancelled entry? Nash reconstructs a difficulty with the sum and the way it related to the preceding year’s accounts. The clerk corrected the figures without copying out the description of the work again. If the error was in the calculation, the cancellation need have no bearing on the question that interests an art historian. It would be worth inspecting figure 34 of her article twice, once as a reader checking the expenditure and again as somebody trying to locate the sculptor.
A delivery of steel supplies a second line of evidence. Tools were to be forged for the tomb. By then the specialists in architectural stonework had gone from the payroll. The three figure carvers still employed had work of their own on the angels of the Great Cross and on the church portal. That leaves Sluter and a working assistant as particularly plausible users of the tools. An invoice for a raw material has helped narrow the field of possible hands.
^north9_r6
#Waiting for the prophets
Stone for the next stage of the Great Cross appears to have been unavailable until at least 1402. Nash sees an opportunity in that delay for Sluter to begin the mourners. Only two of these figures had been carved when Philip died in 1404. A pause on one building site could make the difference between a second commission existing mainly as an architectural surround and its beginning to acquire a human population.
The argument gets us surprisingly close to the working week of a ducal sculptor. It stops short of identifying those first two figures by a particular way of cutting a hood. To go from the delivery of steel to the attribution of an individual mourner would require another kind of evidence altogether.
^north9_r6`)
extend(50,{
  "r8MassRestore": ["KMSKA · Restoration of the Joiners’ Guild altarpiece, structure and paint", "https://kmska.be/en/the-restoration-of-a-masterpiece-five-things-you-didnt-know-about-quinten-massijs-altarpiece-of-the"],
  "north9_q50": [
    "KMSKA · Altarpiece of the Joiners’ Guild, 245–249",
    "https://kmska.be/en/masterpiece/altarpiece-of-the-joiners-guild"
  ],
  "north9_massNL": [
    "Openbaar Kunstbezit Vlaanderen · De Bewening van Christus",
    "https://www.okv.be/sites/default/files/2020-07/Quinten%20Metsys%20-%20De%20Bewening%20van%20Christus.pdf#page=2"
  ],
  "north9_cod9": [
    "CODART · Antwerp altarpiece conservation report",
    "https://www.codart.nl/art-works/altarpiece-of-the-joiners-guild-by-quinten-massijs-returns-to-kmska-after-extensive-restoration/"
  ]
},`#Three hundred guilders for Quinten and Catharina
On 26 August 1511 a large debt owed to Quinten Massys changed its form. The Antwerp joiners had agreed to pay three hundred guilders for an altarpiece. The sum due was converted into an annuity in the names of two of the painter’s children, Quinten and Catharina. For these two members of the household we have an unusually direct answer to the question of what they received from their father’s profession.
^north9_massNL
The joiners had placed the order in 1508, the year Massys married Catherine Heyns. The account in Openbaar Kunstbezit Vlaanderen suggests that he may have waited until the following year to begin work, once the Saint Anne altarpiece for Leuven was finished. The distinction between the date of an order and the date at which a workshop could give it serious attention matters here. The most imposing job in the order book might initially have had to wait its turn.
^north9_massNL
The arrangement for the children also changes what we can do with the price. Divide three hundred by the years between order and delivery and you get a figure of very little use as an annual income. Somebody had to meet the costs of production in the meantime. The sum agreed for the finished work and the stream of payments to which the children acquired a right belong in different columns of a family account. We would need the terms of the annuity to put a yearly value on it.
#What the joiners chose
The triptych measures just over five metres across. It was going to a chapel in the church of Our Lady, where members of other trades could see how the joiners had honoured their patrons. They had two saints called John. The Baptist appears on the left wing in the most terrible form a banquet could take, his head being brought to the table. The Evangelist on the right is subjected to boiling oil. In the middle the same Evangelist has a different occupation. He helps support Christ’s mother.
^north9_q50
Follow the hands that carry things across the three panels. The horizontal bearing of a dish makes its contents available for inspection. Hands around a cauldron work on a body from which the executioners keep their distance. The group around Christ must come so close that the distinction between holding up the bereaved and tending the dead begins to break down. The two names specified by the guild gave Massys the means to ask how differently people could behave in the immediate presence of suffering.
#What the city bought
In 1577 both Philip II and Elizabeth I tried to acquire the painting. During Antwerp’s Calvinist republic the painter Maerten de Vos persuaded the municipal authorities to buy it. Enlarged under Michiel Coxcie’s supervision, it hung in the town hall from 1582 to 1589. An object paid for by one trade had become something a city could claim as its own.
^north9_cod9
The KMSKA’s account of the treatment begun in 2021 distinguishes the exterior grisaille saints from the much brighter open configuration. It identifies differences between the Rogier-like central mourning scene and the more animated episodes on the wings, and traces an alteration of the originally curved top associated with the move to the town hall. That altered silhouette belongs to the painting’s institutional history, not necessarily to Massys’s original design. Conservators also found candle damage beneath the central scene. The marks are evidence that the panel stood in a place of worship, not proof by themselves of the number of services at which its wings were opened. Earlier aggressive cleaning has affected the delicate faces, so a contrast between two passages on the present surface need not reflect the artist’s original handling.
^r8MassRestore
^north9_cod9`)
})()
