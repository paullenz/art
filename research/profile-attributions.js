;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...text.trim().split('\n').filter(Boolean),...ch.lines]
}
extend(129,{
  "r9LouvreDecember": ["Louvre · Brussels December, OA 7323, workshop mark and materials", "https://collections.louvre.fr/ark:/53355/cl010099561"],
  "r9LouvreApril": ["Louvre · Brussels April, OA 7315, weaver’s mark and landscape attribution", "https://collections.louvre.fr/ark:/53355/cl010116743"],
  "orleyLife": [
    "Museo Thyssen-Bornemisza · Bernaert van Orley",
    "https://www.museothyssen.org/en/collection/artists/orley-bernaert-van"
  ],
  "orleyOtto": [
    "The Met · Otto and Adelheid, recto and verso",
    "https://www.metmuseum.org/art/collection/search/337487"
  ],
  "orleyKings": [
    "The Met · Adoration of the Kings, 14.40.706",
    "https://www.metmuseum.org/art/collection/search/192746"
  ]
},`#Seven faces of one prince
A marriage supplies the first firm date in the account assembled by the Thyssen. In 1512 Bernaert married Agnes Seghers. His father Valentin was a painter, the obvious candidate to have taught him. We can give the bride’s name with considerably more assurance than we can name the master under whom he learned his trade. Even the year of his birth in Brussels shifts between about 1488 in Madrid and about 1492 in the Metropolitan Museum’s catalogue.
^orleyLife
By 1515 an independent painter in Brussels could secure a commission for a chapel a considerable journey away. At Veurne the Confraternity of the Holy Cross wanted an altarpiece for Saint Walburga’s. Its importance for his career lies partly in the second audience for a work made for a very particular body of worshippers. The Thyssen connects the notice taken of his church painting by Margaret of Austria with the stream of orders for likenesses that followed.
^orleyLife
A record of 1516 counts seven portraits of Charles, the future emperor. Imagine having to deliver the seventh. A difference that would pass unnoticed in two pictures hung in different households might seem disconcerting if the faces came together on a bench. Which of the shadows around an eye belong to one afternoon’s lighting and which must survive every change of costume or setting if the young man is to remain recognisable?
The number alone leaves the organisation of that work open. Seven sittings, seven versions produced from one study and a division of labour between heads and costumes would leave very different traces on the panels. All could satisfy the same numerical entry. Repetition was already a problem of political representation for Van Orley before he had the formal title of court painter.
^orleyLife
#What could arrive in Brussels?
In 1520 he met Albrecht Dürer in Brussels. The case of Raphael is quite different. No Italian journey by Van Orley is on record. Marcantonio Raimondi’s prints offered one means of studying how Raphael constructed a group. The arrival of full-scale designs for weaving offered another. Enlarge a small print until a foot approaches the size of your own. You have had to invent a great deal about the transition from ankle to ground that a full-scale cartoon could specify for you.
^orleyLife
Compare the glazed-off appearance of the wide stone floor in the drawing of the Adoration, 2014.100, with the crowded field of the woven Adoration, 14.40.706. The Met connects the central group in the weaving to Tommaso Vincidor’s design for a different tapestry cycle and allows the related drawing to be by Van Orley or a member of his workshop. The room to the left and right grows considerably on paper. A workshop could combine a motif available through the Raphael circle with a different framing plan for a large hanging. The two pictures offer evidence for that kind of recomposition even if their precise order and the individual maker of the drawing remain debated.
^orleyKings
#Giving a family a landscape
Henry III of Nassau, an adviser to Charles V, commissioned eight designs towards the end of the 1520s. His problem was the opposite of the young prince’s. He needed a series of distinct people, some long dead, whose kinship a visitor could grasp. In the surviving sheet of Count Otto and Adelheid, two fourteenth-century ancestors sit comfortably on horseback in front of an enormous tract of country. Above them the designer supplies names and arms. Cover the writing and look at how much authority the horses still confer.
^orleyOtto
The hunting designs can also be studied through surviving Brussels textiles. In the Louvre’s April, a path opens through the tall trees towards the distant residence. In December the movement of dogs and people brings the action back to the front edge, amid relatively bare trees. At the lower right of the latter textile a mark identifies Guillaume Dermoyen. The Louvre relates the landscape of April to Jan Tons and gives a more tentative credit in December. Here the emphases in distance and foreground are worth comparing even without assigning every tree to one designer. The marks, precious metal wefts and proportions of these sixteenth-century hangings belong to particular objects and cannot be inferred from a later instance of the same composition.
^r9LouvreApril
^r9LouvreDecember
Turn the sheet over digitally. Black chalk picks out the figures again on the reverse. The paper preserves evidence of someone isolating just the part of the design that could carry a genealogy from one setting into another. We have less certainty about the appearance of the finished borders. Willem de Moyen’s Brussels weavings probably perished in a fire. A drawing can be unusually informative about a working procedure and a poor witness to the completed furnishing.
^orleyOtto
#Reading the commission
Essential · Read the Thyssen biography for the interval between the Veurne order and the court appointment. Which event would you choose to open a life of Van Orley?
^orleyLife
Extended · Compare the arrival of the kings in wool and on paper. Identify one change in the space available for a spectator.
^orleyKings
Scholarly · Examine both faces of the Nassau sheet. Draft separate catalogue descriptions for the surviving drawing and the lost textile, marking every detail you have had to reconstruct.
^orleyOtto`)
extend(50,{
  "massLife": [
    "National Gallery of Art · Quentin Massys",
    "https://ngabiographies.org/biographies/quentinmassys"
  ],
  "massAmsterdam": [
    "Rijksmuseum · Virgin and Child, technical report and entry",
    "https://www.rijksmuseum.nl/en/collection/object/Virgin-and-Child--85c5d9eae173eced484edfdc0decbd9d"
  ],
  "massMore": [
    "Royal Collection · Erasmus, RCIN 405759",
    "https://www.rct.uk/collection/405759/desiderius-erasmus-1466-1536"
  ]
},`#The smith’s son before the magistrates
On 10 September 1494 Massys told the magistrates of Leuven that he was twenty-eight. For once the painter supplies part of his own biography. His statement allows a birthday anywhere in a twelve-month interval. The Rijksmuseum gives a narrower range in 1466. The precision of the day on which a man states his age can lend a misleading air of precision to the year printed beneath his portrait.
^massLife
His father Joost was a smith and his mother was Catherina van Kincken. Stories of an unlikely path into painting have attached themselves to that household. An early biographer could imagine a boy teaching himself or colouring woodcuts. A modern historian can see enough of Aelbert Bouts in the paintings to suggest an apprenticeship in Leuven. Each account has an attraction. One explains the emergence of a painter from a metalworker’s household, the other explains why certain faces look familiar. We still lack a record binding the boy to a particular teacher.
^massAmsterdam
^massLife
The move to Antwerp left family business in Leuven. In 1492, a year after his admission as a master in Antwerp, Massys married Alyt Tuylt in his native town. She died in 1507. He married Catherine Heyns in Antwerp the following year and the couple owned two houses there. His final recorded surroundings were different again. He was staying with the Carthusians at Kiel on the outskirts of Antwerp when he died in the summer of 1530.
^massAmsterdam
#A silence in the guild books
Guild records place Adriaen in Massys’s establishment in 1495, Willem Muelenbroec in 1501, Eduart Portugalois in 1504 and Hennen Boeckmakere in 1510. Catherine and Quinten’s sons Jan and Cornelis became guild masters in 1531. The Rijksmuseum proposes that they had received their training at home and taken over workshop assistance, a plausible explanation for the absence of further registered pupils. It also records a partnership with Joachim Patinir in the Madrid Temptation of Saint Anthony. Working alongside a landscape specialist was another way to deliver a richly populated landscape without assuming that every passage came from the same household.
^massAmsterdam
It is a persuasive way to account for a gap in a list. Now consider a much harder proposition. Could one point out a passage of painting by the young Jan in a work sold under his father’s name? The Washington biography leaves even the extent of collaboration open. The closer a son came to satisfying a father’s standards for an acceptable version of a popular design, the harder his contribution might be to recognise.
^massLife
#A portrait for someone who knew the handwriting
In 1517 Erasmus and the Antwerp town clerk Pieter Gillis shared the cost of a present for Thomas More in England. The two friends sat for separate portraits. Massys ran a bookcase across the break between the panels. Imagine the pleasure of bringing the pictures together for the first time and finding that the furniture fits. The men who had jointly paid the bill could now keep one another company in their absent friend’s house.
^massMore
For More there were other small shocks of recognition. Among the books was a reference to Lucian, whose dialogues he and Erasmus had translated. A scholar working in a study might call Saint Jerome to mind. Here the scholar had himself edited Jerome. Pass from the shelf to the paper beneath the reed pen and the scale of the compliment changes again. Massys has made the paraphrase of Paul’s letter to the Romans appear in a close imitation of Erasmus’s own writing.
A painter could have indicated scholarship with a few dark strokes across the white. Only a restricted audience could appreciate the extra labour of making those strokes resemble the writing of a correspondent. Consider which aspect of a friend you could identify more readily from a fragment, the contour of a cheek or the way he joins two letters.
^massMore
#A line that the camera missed
The Rijksmuseum now catalogues its Virgin and Child as a work of Massys’s workshop. That word matters for technical comparison with a securely attributed painting. The catalogue reports drawing visible to the naked eye near the child’s fingers and the Virgin’s eyes but not detected by the infrared examination. The instruments used, the nature of the drawing material and the intervening paint affect what can be detected. Lack of an infrared signal does not prove an image was painted without preparation.
^massAmsterdam
The Amsterdam throne is more elaborate than its counterpart in a group of related pictures. Another version agrees closely with Amsterdam in arrangement and colour. The catalogue entertains the possibility of two distinct inventions by Massys, each generating further versions. On that model a departure from the best-known design might take us closer to a fresh decision by the master. Ranking every surviving panel by fidelity to a single lost original would conceal the very decision we hoped to find.
^massAmsterdam
#Three kinds of likeness
Essential · Find the reference to More on the bookshelf. How could a portrait include its recipient without showing his face?
^massMore
Extended · Compare the authority given to writing in the portrait and to reading at the moneylender’s counter. What work does each book do?
^cat50_2
Scholarly · Read the technical account and the attribution discussion in Amsterdam separately. Write down which of your conclusions about the painter changes when you learn of the second variant.
^massAmsterdam`)
extend(127,{
  "r9Standen": ["Edith A. Standen · Some Sixteenth-Century Flemish Tapestries Related to Raphael’s Workshop, Metropolitan Museum Journal 4", "https://www.metmuseum.org/met-publications/some-sixteenth-century-flemish-tapestries-the-metropolitan-museum-journal-v-4-1971"],
  "aelFamily": [
    "Paul F. State · Historical Dictionary of Brussels, entries Aelst I–III (book record)",
    "https://books.google.com/books?id=ibgwls_TqlkC"
  ],
  "aelLoom": [
    "Thomas P. Campbell · How Medieval and Renaissance Tapestries Were Made",
    "https://www.metmuseum.org/essays/how-medieval-and-renaissance-tapestries-were-made"
  ]
},`#When the father went away
One of the most interesting things a young weaver in a successful family business might have to learn was how to run it in the absence of its most valuable member. The elder Pieter travelled in the service of the court. A journey to Spain could be good for the Brussels business while depriving it of the person who had negotiated its orders. Who would decide whether to buy more silk, accept a fresh undertaking or put an existing job ahead of it?
In the account given by Paul F. State in the Historical Dictionary of Brussels, the eldest son learned in his father’s workshop in Aalst, moved to Brussels and took charge during his father’s absences. The same account gives the son a part-year appointment in 1509 to look after the future Charles V’s tapestries. Repair is a particularly revealing responsibility. A damaged hanging exposes how a predecessor managed an awkward junction of colours. To make a repair unobtrusive one has to understand the decisions embodied in the old work.
^aelFamily
The names in the surviving records need to be tied to particular offices, payments and objects. State distinguishes three weavers called Pieter and gives the second a death date of 1532. Brosens uses Pieter van Edingen, also known as Van Aelst, for the debtor involved with the Fuggers and dates his life from about 1450 to 1533. The Met records activity from 1509 to 1555 for the Younger it associates with the two hangings here. The label Younger and a sequence of approximate dates are insufficient to show who was obliged to make a particular delivery. The documented Brussels workshop that received the Raphael cartoons is the secure point of continuity. The biographies and object credits can be read side by side without assuming that they number the people in the same way.
^q5bank
^q5rome
^aelFamily
^cat127_2
#The cost of a small face
Measure the Kings against a person. Its height of 1.27 metres would leave much of an adult standing behind it in view. Its width is 1.52 metres. The Crucifixion, almost square at roughly 2.50 by 2.56 metres, would conceal several people easily. A screen with two equal thumbnails has suppressed a difference of more than three to one in the amount of surface somebody had to weave.
^cat127_1
^cat127_2
Thomas Campbell suggests that a month of skilled labour might produce half a square yard of fine tapestry or less. At that illustrative rate the Kings, a little over two square yards, would absorb upwards of four months of one person’s time. Put several workers alongside one another and the calendar changes. The quantity of labour remains formidable. The estimate gives an order of magnitude only. Neither an attendance book for this particular loom nor a wage bill can be recovered from its dimensions.
^aelLoom
The Met records 20 warps per inch in the Adoration and 20 to 21 per inch in the Crucifixion. A quarter inch in the Adoration spans about five warp threads. This gives a useful sense of the small intervals over which a line must shift its direction, though the tightly packed weft is also part of what makes the edge legible. The nearly square Crucifixion looks smaller than expected in the plate here because the photograph includes a deep grey surround. Compare the width of the woven borders, not the width of the photograph, before using the published dimensions. The similar warp densities cannot identify a workshop on their own.
^cat127_1
#How to make a shadow out of separate colours
One solution developed in the Low Countries was to send a narrow triangle of one colour deep into another. Send a second triangle back in the opposite direction. Repeat the exchange, varying how far the points penetrate, and the spectator stepping away sees a transition whose intermediate tones need never have been supplied as separate yarns. The term for these interpenetrating shapes is hachures. A magnification that reveals the intelligence of the solution can entirely destroy the effect it was meant to achieve.
^aelLoom
In the Crucifixion the Magdalene advances with a mass of drapery across one shoulder. Bright and dark wefts have to turn with the volume of the fabric, while a long edge in the sky can stay comparatively stable over successive rows. The design requires both skills in different places. A comparison with the smaller Adoration can describe the very different distribution of these demands without converting an association with Van Aelst into a signature. Standen sets the Adoration and other Brussels hangings alongside works by or after people in Raphael’s circle and identifies the reuse of motifs at that level.
^r9Standen
^cat127_2
An employer promising to reproduce a painted model had a delicate calculation to make. Every extra passage of finely graded colour could add labour in a place the customer might barely notice. Conversely, the shadow under a chin might be what made an important figure’s head readable across a room. The director’s artistic responsibility comes into focus if we ask where an exceptionally skilled colleague would be most usefully employed on a crowded loom.
^aelLoom
#Reading a workshop account
Essential · Open the detailed maker fields for the Crucifixion. Preserve the little word separating the directors when you transcribe the credit.
^cat127_2
Extended · Consult State’s three consecutive entries on the family. Make a timeline for the business with a separate line for each disputed personal date.
^aelFamily
Scholarly · Recalculate the labour estimate for the larger hanging using Campbell’s contrasting coarse and fine rates. Which surviving physical evidence would make the cheaper estimate implausible?
^aelLoom`)
extend(47,{
  r7Franciscan:["National Gallery · The Franciscan portrait and a matching oak support","https://www.nationalgallery.org.uk/paintings/workshop-of-robert-campin-portrait-of-a-franciscan"],
  "campLife": [
    "Museo Thyssen-Bornemisza · Robert Campin",
    "https://www.museothyssen.org/en/collection/artists/campin-robert"
  ],
  "campDaret": [
    "National Gallery · The Virgin and Child in an Interior, NG6514",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-robert-campin-possibly-jacques-daret-the-virgin-and-child-in-an-interior"
  ],
  "campHouse": [
    "Museo Thyssen-Bornemisza · Jacques Daret",
    "https://www.museothyssen.org/en/collection/artists/daret-jacques"
  ]
},`#A master at home in Tournai
A sculptor’s son came to live with Robert Campin’s family in 1418. His name was Jacques Daret. Ten years separate that move from the entry recording him as an apprentice. It would be a pity to collapse those ten years into a single date for the beginning of instruction. How much could a boy learn about the conduct of a painter’s business simply by sharing the household in which it was run? How long might he have known how to prepare a surface before anybody thought it necessary to put his status in writing?
^campHouse
The man who took Daret in had acquired citizenship in Tournai in 1410. Around 1420 Campin was caught up in disputes within the painters’ guild. In 1432 he faced a judicial sentence and Margaret of Burgundy intervened on his behalf. That intervention gives us a rare glimpse of the reach of his connections beyond the town. It would take a different document to make Margaret the customer for any particular surviving panel. Campin continued to live in Tournai until his death in 1444.
^campLife
The year of his legal trouble was also the year that Daret became an independent master. Daret had spent part of his training alongside Rogier van der Weyden. He would go on learning a second branch of the trade, miniature painting, qualifying in 1436. By then he had already worked on an altarpiece for Saint-Vaast in Arras. A man could be competent to take responsibility for a major church furnishing while still learning how to paint for the page.
^campHouse
#What a carpenter can tell us
In London there is a particularly good place to look for this young colleague. The National Gallery gives its Virgin and Child in an Interior to the workshop and suggests Daret as a possibility. Start at the very edge. A narrow ridge of timber stands above the painted area. To produce this frame the carpenter lowered the surface inside it, leaving the rim of the original plank proud. Painting and framing already belonged together before the first fold of Mary’s gown went in.
The London catalogue says that the wood of this panel and of a portrait of a possible Franciscan came from the same oak. The frame and support of the portrait were carved from one block. Both paintings can be placed in Campin’s workshop, and the museum distinguishes their painters. The shared timber thus supplies remarkably close evidence of a supply relationship while leaving the account of the painters’ hands to other tests.
^r7Franciscan
^campDaret
Suppose a new panel appeared with exactly the same pattern of growth rings and a quite unfamiliar figure style. It could widen our understanding of the carpenter’s clientele. To widen the painted oeuvre of Daret on those grounds alone we would have to assume that a carpenter supplied only one painter. Conversely, a painter who changed his supplier need have altered nothing in his way of describing a face.
^campDaret
#A fire in broad daylight
Why light a candle when sunlight is pouring through the shutters and a good fire is going? In the London interior each source of light offers a different opportunity. Follow the paired shadows on the wall, then the glow along the masonry inside the hearth. A bright day can make us aware of a room beyond the window. A few airborne sparks can give us the duration of a moment inside it.
At floor level a brass bowl and a basket of clean cloths prepare us for the ordinary care of a baby. Raise your eyes to the costly fabric behind the mother and to the fine rays around the two heads. If you had to explain to a visitor why the child needs both a basket of linen and a halo, where in the picture would you stand them? Try the question first from the doorway and then from reading distance.
^campDaret
#When the sky was gold
In the Mérode Annunciation, apparently straightforward daylight has a history of its own. The windows behind the sacred encounter once presented areas of gold leaf. Blue sky was painted over them. The arms arrived later still. Try blocking out the blue with pieces of gold-coloured paper on a reproduction. A distant exterior closes up and the windows begin to compete with the precious objects inside the room for the light falling on the panel itself.
^cat47_2
That sequence complicates a familiar account of Campin as a pioneer in the truthful rendering of the visible world. A viewer looking for evidence of a painter’s interest in a continuous world outside and inside the house might seize on the sky. Now the historian has to ask which phase of the picture’s life that viewer is admiring. An apparently coherent room can preserve the successive preferences of several people.
^cat47_0
^cat47_2
#Following the evidence
Essential · Plot Daret’s changes of status against the dates of his work in Arras. Where would a biography based solely on guild admissions go astray?
^campHouse
Extended · Compare the Virgin’s room in London with the Annunciation. Which evidence of warmth or illumination would survive a monochrome photograph?
^campDaret
Scholarly · Reconstruct the changes in the central windows from the Met entry. Which alterations can be placed in relative order without accepting an identification of the donors?
^cat47_2`)
})()
