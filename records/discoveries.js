// Artwork key, question, prompt, paragraphs, onward route, link text, theme index.
// Each miniature essay leads on to a related work or reading.
const discoveryReadings = [
  ["12_1", "A late arrival in the Arnolfini Portrait", "Before taking another step into this room it would be wise to look down.", [
    "The man and woman are both splendidly turned out to receive a visitor. One member of the household has come forward to do the honours.",
    "Between the dog’s nose and the hem of that green dress there’s scarcely an inch to spare. A turn to the right on the woman’s part and he could vanish altogether.",
    "There is a good deal of room on the other side of the dog. It would be quite easy to come in that way if somebody hadn’t left a pair of wooden overshoes lying about.",
    "Enlarge the picture until you can pick out individual hairs. Van Eyck softened the edge of the shadow by the dog’s hind leg. Where he smudged the paint, the National Gallery found a mark left by the painter himself.",
    "The print of a finger or thumb. We can put one visitor to this room very close to the dog indeed."
  ], "discover/48_1", "See how much of a street will fit in a shop mirror", 0],
  ["12_3", "Margaret van Eyck at thirty-three", "On 15 June 1439 Jan van Eyck finished painting his wife. We seem to have Margaret’s word for it.", [
    "She has a remarkably steady gaze. Cover her eyes for a moment and it becomes much easier to see how far she has turned her head.",
    "The white linen brushes her cheek on our left. On the other side there’s room for a sweep of hair and an ear almost lost in shadow. The two great wings of the headdress come down to meet the red dress at quite different heights.",
    "The inscription is on a part of the portrait that falls just outside this reproduction. The frame gives Margaret’s age and the date the picture was finished.",
    "The words are in the first person. For once the sitter seems to be introducing the painter. He’s her husband."
  ], "discover/47_1", "Find the two pins in another elaborate headdress", 0],
  ["47_1", "Two pins and a great deal of linen", "Suppose you had to take this headdress apart at bedtime. Where would you begin?", [
    "High above the woman’s forehead are two dark points, one on either side of the crown. Once the pins are out, which fold comes away first?",
    "Start at the pin on the right. A ridge runs down towards the temple. Alongside it is a sliver of shadow, just enough to tell us which of two almost identical whites lies on top.",
    "Beside the brow the edge of the linen makes a double line. Light catches the upper edge and the lower one casts a grey shadow. You could almost measure the thickness of the cloth.",
    "At the shoulder it all falls loose. A few inches separate the linen as it would like to behave from the linen as this woman wants it."
  ], "discover/12_3", "See how Margaret van Eyck wears her linen", 0],
  ["48_2", "An uninvited sitter", "A fly has settled beside Petrus Christus’s signature. Which room did it fly in from?", [
    "Its feet rest on what looks like part of the frame. Behind that strip of wood the sitter has a little room of his own. You can follow the red wall round the corner behind his head.",
    "The painted surface is only 18.7 centimetres wide, according to the Met. On a large screen the fly can grow to the size of a beetle. At the original scale it has a better chance of passing for a visitor to the room.",
    "There’s a name for this kind of invitation to make a mistake. Trompe-l’œil means ‘deceive the eye’.",
    "If the fly sat on the man’s nose, it would belong to his world. On the ledge it seems close enough for us to brush away."
  ], "discover/44_1", "Find a much larger intrusion in Holbein’s portrait", 0],
  ["50_1", "Is she offering us the rose?", "Four fingertips curl over the edge of the picture. The other hand has something for us.", [
    "It takes a surprisingly long time to get to the flower. The headdress alone could occupy most of a first visit. Two enormous patterned lobes rise on either side of a little ornament, with a veil trailing away behind.",
    "Below all that finery she holds a rosebud by a stem so fine that finger and thumb almost touch.",
    "A companion portrait shows an elderly man with one hand raised. Set the pictures side by side, with the woman on the left, and the gestures begin to look like an exchange.",
    "His palm could be raised in greeting or refusal. The little space between the panels leaves room for both versions of the story.",
    "The familiar nickname, the Ugly Duchess, directs our attention to her face. The rose lets us see her as someone who may be waiting for an answer."
  ], "discover/32_7", "Decide what another sitter is offering", 0],
  ["25_2", "The space behind Giovanna", "What would a necklace do to the line of Giovanna’s throat?", [
    "Giovanna looks out to the left. Behind her are a book, beads and a small square of writing, all placed where we can inspect them at leisure.",
    "Against the darkness between her neck and the lettering we can follow the finest irregularities in her hair. A few loose ends would be enough to break the clean sweep from hairline to collar.",
    "In the infrared image made at the Thyssen, a string of round beads encircles Giovanna’s neck. Somewhere between planning the portrait and finishing it, Ghirlandaio left them out.",
    "Giovanna died in childbirth in 1488. Each detail chosen for the portrait helped determine how people who outlived her would remember her.",
    "The writing wonders whether painting could capture character and spirit as well as appearance. A pointed question to put behind a woman whose eyes we can never quite catch."
  ], "discover/44_3", "Look for a second portrait with a message on the wall", 0],
  ["32_7", "The collector’s choice", "Of all the pieces Andrea Odoni could have picked up, why this one?", [
    "If you owned a small piece of sculpture and wanted a friend to admire it, you might put it on a table. Andrea Odoni has a table. There would be some difficulty finding a vacant spot.",
    "He holds the little figure towards us instead. A great dark sleeve leads straight to his fingers. The other hand comes back to his chest. Make both gestures at once.",
    "A stone head in front rivals Odoni’s own for size. Behind him a pale back disappears over his shoulder. The figure he’s picked out could travel home in a pocket.",
    "The small figure links the two gestures. By holding it out to us and touching his own chest, Odoni makes an introduction to his collection feel like an introduction to himself."
  ], "discover/30_4", "Compare two elbows coming towards you", 0],
  ["44_3", "The label beside Erasmus", "A museum label seems to have found its way inside the frame.", [
    "Without the paper, the green behind Erasmus could extend almost any distance. Give the rectangle something to stick to and the green becomes a wall. How far in front of it is his cap?",
    "There is a surprisingly large patch of green to the left of his shoulder. On the right his coat has already met the edge of the picture. If he moved over to give the label more room he would soon be out of it altogether.",
    "The gap between the slip of paper and the brim of the cap is tiny. The whole experiment depends on keeping those two things apart.",
    "Let the cap overlap the paper by a fraction and the man would be standing in front of his name. As it is, the words could almost be coming out of his head."
  ], "discover/25_2", "Read over Giovanna’s shoulder", 0],
  ["43_22", "Dürer’s parting", "Start at the parting in Dürer’s hair. How far down the portrait could you fold one half neatly over the other?", [
    "The eyes would meet almost exactly. The crease would run down the bridge of his nose.",
    "The beard makes things more difficult. Its curls begin to wander. By the time you reach the hand, the symmetry has gone altogether. A few long fingers press into a strip of fur on one side of the coat.",
    "Around 1500 a European portrait more often showed a face turned a little to one side. The full frontal pose, long hair and steady gaze could have reminded a viewer of familiar images of Christ.",
    "Dürer gives that solemn arrangement to a portrait of himself. Lower down he draws attention to the part of his body on which his living as a painter depended.",
    "Try the fold again at the level of his shoulders. A curl on one side would land in the middle of a quite different arrangement on the other."
  ], "discover/68_1", "Watch another painter decide where to put her hands", 0],
  ["68_1", "The hand that had to move", "Try holding a brush in front of a mirror and drawing the hand you see. There’s a snag.", [
    "Catharina van Hemessen has painted herself halfway through a portrait. The face on the panel has begun to emerge. Most of the space where the sitter’s clothes will go is still waiting for the brush.",
    "Her eyes turn away from the panel towards a point directly in front of her. For a moment we occupy the place a sitter would have taken in her studio.",
    "She could study her reflection, turn to the panel to paint what she remembered, then look back to check the likeness.",
    "For the eyes or the mouth that would work well enough.",
    "But the instant she began to paint the fingers round the brush, the hand she was studying would vanish from its pose.",
    "In the finished picture the tip of the brush is poised for a stroke. How many times did she have to put it back there?"
  ], "discover/73_1", "Meet a painter with both hands otherwise engaged", 0],
  ["73_1", "Playing from memory", "There’s an open book of music in the room. Can Lavinia Fontana see a note of it?", [
    "The woman holding the book has come round behind Fontana’s chair. We have a better view of the two pages than the player has. There’s even room to see where the fingers slip in under the spine.",
    "To consult the music Fontana would have to turn her head a good deal further. As it is she has stopped halfway round, just in time to catch our eye.",
    "At the keyboard her hands are doing quite different things. The nearer fingers lie almost flat across the keys. On the far hand each knuckle makes a little peak.",
    "Behind her, in the light of the window, stands an empty easel. Imagine Fontana turning round to work at it. We’d be in possession of a splendid portrait of the back of her head."
  ], "discover/68_1", "Move the easel into the foreground", 0],
  ["5_9", "Three arches, two rooms", "The pattern on a bedcover gives away one of Pietro Lorenzetti’s cleverest tricks.", [
    "The front of the house has come off. We can see right into the room where the women are tending the newborn Mary.",
    "Two slender uprights divide the painting into three. The one on the right hides a narrow strip of the bed. The pattern of the cover continues on the other side.",
    "An altarpiece in three parts is called a triptych. Often the divisions give a saint on either side a separate place beside a central scene. Here a visitor seems able to walk from one panel into the next.",
    "The upright serves two purposes at once. It marks a division in the object hanging in the church and looks like a support holding up the roof of the house.",
    "The upright on the left is a different matter. The floor changes, the light changes and an old man sits waiting for news of the birth.",
    "From where we stand we know more than he does."
  ], "discover/25_1", "Meet the visitors in another birth room", 1],
  ["10_7", "The woman who looks out", "There are two people in red at the foot of the cross. Neither of them seems to have noticed us.", [
    "The man kneeling on the left looks up. Across from him, a little higher up the step, John has turned towards Christ. His hands have come together against his chest.",
    "Mary stands opposite John. Her dark clothes almost disappear against the shadow at the back of the chapel.",
    "One pale hand stands out. Follow it towards the cross and then come back to her face.",
    "She has turned to look out of the picture. For a moment it feels as though she has been waiting for us to notice her.",
    "It’s a gesture you might make to introduce two people. How long would you be able to go on looking at Mary before turning to her son?"
  ], "discover/28_1", "Step into Raphael’s enormous hall", 1],
  ["11_1", "Speaking quietly", "How loudly would Gabriel need to speak for Mary to hear him?", [
    "The two have drawn close enough to talk across a single column. Mary has a seat. Gabriel has managed without one.",
    "Both figures have folded their arms across their bodies. Even the curves of their backs begin to answer one another as you move your eye from one arch to the next.",
    "This Annunciation is painted on a wall in the convent of San Marco in Florence. A visitor reaching the upper floor today comes upon a painted corridor remarkably like the spaces through which they have just walked.",
    "A brother passing it on his way to his cell could carry on in much the same light and silence that surround the two figures.",
    "Behind the angel there is a garden, a fence and a flurry of coloured feathers.",
    "Against the bare plaster behind Mary you can trace the bow of her head down to the smallest inclination. It feels like the beginning of a reply."
  ], "discover/3_1", "Meet an angel whose words are written in gold", 1],
  ["16_5", "The man behind the horse", "A red cap is just visible beside the horse’s cheek. How much of its owner can you find?", [
    "The horse turns towards us. Its attendant looks away, leaving us a slender profile in the space the animal has spared him.",
    "Against the grey coat, the dark strap across the chest stands out clearly. Even the gold ornament hanging from it has a patch of light to itself.",
    "The man has less space. One arm bends out against the leaves. On the other side his shoulder disappears behind the horse, and a dog stands across his legs.",
    "What would it cost to keep a horse like this? Someone had to feed and exercise it, take care of the leather and keep the metal fittings bright. The sheen of the harness is one way the attendant’s work enters the picture.",
    "The red cap gives him a small advantage of his own. Against all that green foliage we can still pick it out when we’ve lost sight of most of his body.",
    "Across the room in Mantua you could pick out the pale face and fine harness at once. To meet the man who kept the horse looking like that you’d have to cross the floor."
  ], "discover/23_4", "See a rider take command of the skyline", 1],
  ["22_100", "A seat at the Last Supper", "Where would you sit if you arrived late?", [
    "The whole of the near side of the table appears to be free. Pull up a bench, seat half the company on it and you would solve the problem of those men at the ends having to lean round one another to get a word in.",
    "Of course we’d have to put up with a row of backs. Quite possibly somebody’s head would come between us and Christ.",
    "There was a time when the people on our side had tables of their own. Leonardo painted this supper across one end of the dining hall of Santa Maria delle Grazie in Milan.",
    "At mealtimes the room supplied a company of real men sitting down to eat in front of the painted ones."
  ], "discover/25_1", "See who gets closest to the baby in a crowded bedroom", 1],
  ["28_1", "What are the steps for?", "Count the people using the steps for anything other than going up or down.", [
    "A broad flight of steps is an expensive way of providing a seat for a man with a sheet of paper. Raphael has found several other uses for it.",
    "One man sprawls right across the route anybody coming down the middle might reasonably expect to take. A second has settled into the business of writing. Elsewhere the difference in height lets us see over one shoulder to the face beyond.",
    "The Vatican identifies the two men walking towards us as Plato and Aristotle. They carry books, the Timaeus and the Ethics. Plato points upwards. Aristotle extends his hand with the palm facing down.",
    "The steps lift both gestures clear of the heads in front. Even at the far end of this enormous hall you could follow something of the argument.",
    "Cover the picture up to the top step. Framed by an arch, the two philosophers seem to have a clear run ahead of them.",
    "Now give them back the staircase."
  ], "discover/10_7", "Meet the gaze of a woman under the vault", 1],
  ["47_2", "The second arrival", "The angel takes up so much room that it’s easy to miss the visitor coming through the window.", [
    "Enlarge the middle panel. Start above the spread of feathers, where there’s still a little clear wall.",
    "Look high on the left for a tiny figure travelling towards Mary along a set of rays. It carries a cross. The story of the child’s death has found its way into the room at the very moment his birth is announced.",
    "The small figure is the Christ child. His journey along the light gives visible form to an idea central to the Annunciation, that at the moment Mary accepts the angel’s message, God takes human form.",
    "Light could pass through a pane without breaking it. For a painter trying to suggest a miraculous conception in an ordinary house, a glazed window offered a ready analogy.",
    "The couple in the panel on the left have taken the more usual route. They’re still outside. The painter has made the passage of a body through glass seem easier than getting in by the door.",
    "Mary has yet to look up from her book. We’ve had time to count an angel, a child and a couple waiting at the door."
  ], "discover/11_1", "Compare a room with almost nothing in it", 1],
  ["43_13", "Calling on Saint Jerome", "The lion is asleep. So is the dog. If you can get past both of them, mind the slippers.", [
    "Jerome, deep in his work at the far end of the room, seems unlikely to come to the door.",
    "He translated much of the Bible into Latin. In the story of the lion, Jerome tended an injured paw and gained a companion. Here the scholar can go on writing with a wild animal stretched out across the entrance.",
    "Sunlight has an easier passage. From the windows on the left it falls in little patches along the bench and across the floor.",
    "The patches of sunlight in the engraving are places where the paper has received little ink. To let a shaft of light cross the floor, Dürer breaks off the lines of shading and picks them up again on the far side.",
    "Near Jerome’s head the same pale paper serves a second purpose. The light from the windows falls in angular patches. The light of his halo follows the curve of his head."
  ], "discover/21_1", "Look for another animal in a tangle of lines", 1],
  ["50_2", "A question of fair weight", "There’s something on the shelf that would be quite a handful for a man used to weighing gold.", [
    "An elaborate round plate stands on the shelf above the man’s head. Something round and orange sits in front of it, just about a third of the size.",
    "I’d like to see him try to weigh it. Would it stay put in that little pan? And what on earth would he find to put in the other one?",
    "There are more circles down on the counter. A coin on a dark patch at the front makes a little echo of the arrangement on the shelf.",
    "The woman has stopped turning a page. Follow her gaze down past the man’s fingers. Of all the circles in the picture she seems to have picked out one of the smallest."
  ], "discover/48_1", "Check the scales in a goldsmith’s shop", 1],
  ["25_1", "The visitors arrive", "The grandest clothes in this bedroom belong to the people with least to do.", [
    "A visitor coming up the stairs has a good view of the bed. From our side of the room the press of visitors makes it much easier to find the mother than the newborn child.",
    "On the right, a woman in a yellow dress leans forward with a jug. The stream falls towards a basin on the floor. Beside the jug a second woman sits in green.",
    "Follow the arms of the woman kneeling in front of her. They lead straight to the baby in the seated woman’s lap.",
    "Ghirlandaio painted this bedroom on the wall of the Tornabuoni Chapel in Santa Maria Novella, Florence. Mary’s life unfolds there in a series of scenes. Across the chapel another sequence tells the story of John the Baptist.",
    "Both stories include a birth. Furnishings, clothes and the arrangements for visitors let a Florentine congregation recognise the demands of the occasion before identifying the family.",
    "There’s a little circle around the baby that none of the grand visitors has penetrated. Entry seems to require a pair of useful hands."
  ], "discover/5_9", "See who waits outside an earlier birth scene", 1],
  ["14_4", "A line of sunshine", "How much of this church is in the sun?", [
    "Across the white stone at the back a sharp division falls between two panels of coloured marble. To the left the marble is almost black. To the right it’s a pale cloudy blue.",
    "Follow the division upwards. It goes straight across the mouldings and into the grooves of the great shell. The hanging egg has just missed the light on the stone. Against the dark it shines beautifully.",
    "Come down to the people. By rights the little company on the left should be in considerable difficulty. Yet a little gleam of light catches the very tips of the fingers pressed to the old man’s bare chest.",
    "The best evidence of a window somewhere out of sight turns up on the far right. Federico da Montefeltro has brought it into the picture with him, reflected in the polished steel of his shoulder."
  ], "discover/9_1", "Compare David’s bare skin with Goliath’s helmet", 1],
  ["1_1", "A bad moment to leave the boat", "Peter and Andrew are about to abandon a very good catch.", [
    "The man in red has got an oar over the side. The blade shows up as a long pale shape against the dark wood of the boat.",
    "At the other end of the boat there is just a sliver of gold between the prow and the rock. A single good stroke ought to settle the business of bringing the fishermen ashore.",
    "There is the small matter of the catch. The net hangs over the side in a great swelling curve. Try to lift it straight up and most of the weight will come down on the side of the boat nearest us.",
    "With that sort of a load I should be quite glad to have somebody on shore ready to take a rope.",
    "Matthew says they left their nets immediately. Duccio lets us linger over what it cost them."
  ], "discover/28_4", "See a catch that takes two boats to bring in", 2],
  ["4_11", "The road into Siena", "For anyone responsible for feeding Siena, the most important feature of this landscape might be the small gap in the wall.", [
    "Lorenzetti gives us just enough city to show where the road goes in.",
    "The road, on the other hand, seems to go on for ever. Follow the riders away from the gate. Before long it becomes difficult to tell where the public highway ends and the tracks leading into individual fields begin.",
    "On the way back towards Siena, watch how the tracks converge. There’s very little room at the gate for everything bound for the city market.",
    "The high viewpoint lets us see over one field into the next. A traveller down on the road would lose sight of the city behind a bend and have little idea what was growing beyond the nearest ridge.",
    "Siena’s governors could inspect this countryside without leaving their meeting room in the town hall. Much of the city’s food supply lay beyond the protection of its walls.",
    "What did a safe road mean to someone at that meeting? Imagine the view from the same seat with the road empty."
  ], "discover/4_10", "Follow the road through the city gate", 2],
  ["15_7", "Hunting in red", "How do you keep a party together in failing light?", [
    "Put the riders in red. Even at a distance you can see the men on either side of the clearing. Between them a company on foot is trying to keep up with the dogs.",
    "Now pick out the red on the horses. A strap runs across a rump, a broad band goes round a chest. Here and there in the depths of the wood a spot of scarlet might belong to either horse or man.",
    "From across a room those little patches of colour could pass for the uniform of a well-drilled company. Come close enough to follow the hounds round the legs of the horses and you begin to appreciate what it would take to keep the party together."
  ], "discover/42_25", "Follow a hunt on the way home", 2],
  ["16_2", "How long have they got?", "The disciples are asleep. A bend in the road hides what’s coming.", [
    "From our side of the hillside we can see both stretches of road at once.",
    "High up in the picture a party has come out of the city. Judging by their size alone you might think it would take them ages to reach us. Then the road doubles back and the leaders appear uncomfortably close.",
    "Christ, kneeling on the rock, has a different piece of advance information. The little figures in the sky carry objects associated with what is about to happen to him. His companions have missed both warnings.",
    "The men below are the disciples whom Christ has asked to stay awake with him. Beyond them comes the party that will arrest him.",
    "Even the height of the rock matters. From the ground beside it, a waking disciple would have a much shorter view of the approach than we have.",
    "Run a finger along the last stretch of road at a walking pace. How much of that time could the disciples have spent watching with Christ?"
  ], "discover/22_100", "Go back to the supper before the arrest", 2],
  ["17_13", "The last few inches to shore", "Botticelli has brought Venus across the sea. How is he going to get her out of the shell?", [
    "A scallop shell offers very little in the way of a gangplank.",
    "Follow the ridges from Venus’s feet towards the rim. A little water still separates the shell from the shore. The woman on shore could lend a hand if she had one free. She needs both for the flowered cloak.",
    "The familiar title, The Birth of Venus, can leave us looking for an event that has already happened. As the Uffizi points out, what we see is the next episode, the goddess arriving on land.",
    "The open cloak gives us some idea how different Venus will look a moment later.",
    "Follow the wind. It blows the hair towards the land and gives the cloak a life of its own. The two bodies at the left barely need the sea at all.",
    "Somewhere between the rim and the beach Venus is going to have to shift her weight to the other foot."
  ], "discover/17_14", "See what it takes to wake the god of war", 2],
  ["18_8", "How deserted is this desert?", "From Saint Francis’s retreat among the rocks we can still see the town.", [
    "Bellini has given him somewhere to read, a little shelter from the weather and a surprising amount of carpentry.",
    "Beyond the rocks to the left are paths and patches of cultivated land. You could pick your way back to company without much difficulty.",
    "The word ‘desert’ in the title can mislead a modern ear. In the lives of Christian hermits a wilderness could be any lonely place where someone withdrew from ordinary company to pray.",
    "The light travels in from the left, grazing the edges of the rock and falling across the front of Francis’s habit. He lifts his face to meet it.",
    "Tomorrow the town will still be within walking distance. He’ll have to choose solitude all over again."
  ], "discover/43_13", "Visit a saint who prefers to work indoors", 2],
  ["21_1", "Where does the owl end and the tree begin?", "The eyes are the easy part. It’s the rest of the owl that takes some finding.", [
    "Bosch has used much the same little strokes of the pen for bark and feathers. A happy arrangement for an owl.",
    "Start with a part of the branch you are certain is wood. Follow the little strokes as they gather around a hollow. They begin by telling you which way the surface curves. A little further on, similar strokes describe the soft edge of a bird.",
    "An eye is a great help. Find one and you’ll probably supply the rest of the head, even where the pen has barely touched the paper.",
    "There’s an even better disguise in the patches of untouched paper. One moment a gap between strokes is sunlight on a branch. The next it’s a pale breast.",
    "Cover the eyes. How much of the bird can you still hold together?"
  ], "discover/43_8", "Watch ink turn an animal’s hide into armour", 2],
  ["22_6", "The cost of a line", "How far can Leonardo get on a single dip of the pen?", [
    "That depends very much on which side of this valley he’s drawing.",
    "On the steep bank to the right the pen keeps having to change its mind. A ledge ends, a clump of vegetation intervenes, another piece of rock starts up at a different angle. Quite short distances take a great many strokes.",
    "An inscription dates the sheet to 5 August 1473.",
    "The date gives us a firmer answer to when than to where. A drawing can bring together a bank seen close at hand and a prospect studied from a different stretch of the path.",
    "Out on the plain a single movement of the hand can cover what looks like half a mile. Leave a little clean paper between two lines and there is room for water, air or a stretch of level ground.",
    "The pen has bounded across an entire field in the time it took to negotiate a crack in the rock."
  ], "discover/4_11", "Look across a landscape divided into working fields", 2],
  ["29_3", "Before the thunder", "A man leans on a staff. Across the water a woman feeds a child. Which of them has noticed the lightning?", [
    "There’s no obvious move towards shelter on either bank. The man could lean on his staff for another hour. The baby certainly seems in no hurry.",
    "The white cloth behind the woman has a much livelier outline. One end trails off towards the bushes in a series of sharp little folds.",
    "Has the wind just caught it? The trees would be a good place to look for confirmation. The water under the bridge looks remarkably still.",
    "Cover the sky for a moment. How much warning would you have of the storm?",
    "There’s one advantage to being where we are. We can see the flash behind the two people well before either of them has heard the thunder."
  ], "discover/16_2", "Find another danger on its way from a city", 2],
  ["42_25", "The hunters’ way home", "How far is it to the first house down the hill? The hunters look almost close enough to step onto the roof.", [
    "There’s a whole hillside missing from that calculation. The giveaway is how much roof we can see. We’re up level with the tops of trees growing further down the slope.",
    "The trees on the left make a rough staircase. Start at the foot of the nearest trunk and drop from one patch of snow to the next. By the last trunk the ground has fallen away beneath us.",
    "Down on the ponds a skater can go a long way on a single push. Watch one for a moment, then come back to the dogs. Every paw has to be lifted clear of the snow.",
    "Our eyes have already made the trip down to the ponds and back. The last dog has barely started."
  ], "discover/42_1", "Join the harvesters on their midday break", 2],
  ["49_1", "Two patches of blue", "Just beyond Mary’s shoulder a speck of blue is travelling through the trees.", [
    "Enlarge the pale track between the trunks. The blue belongs to a woman riding a donkey. You’ve already met her.",
    "Here in the foreground Mary has stopped with her child. Further back the family are still on the road. Both scenes belong to the flight into Egypt.",
    "This way of telling a story is sometimes called continuous narrative. A figure can appear several times in a single landscape, with distance standing in for elapsed time.",
    "In the foreground the blue cloak spreads out on the ground. There is room for its folds to fall in every direction. Behind Mary, the trunks squeeze the travelling party into a narrow strip of road.",
    "I saw the mother at rest first. Start with that patch of blue among the trees and you get to watch her arrive."
  ], "discover/19_4", "Follow one figure through several streets", 2],
  ["3_1", "How far does a greeting travel?", "In the Annunciation by Simone Martini and Lippo Memmi you could work it out with a ruler.", [
    "Gabriel has barely opened his mouth and the words are halfway across the panel.",
    "Read them as a line drawn on the gold. The stem in the vase goes straight up. The branch in the angel’s hand leans a little. The words alone take the short cut across to Mary.",
    "The words come from Gabriel’s greeting in Luke’s Gospel. The Latin begins Ave, the opening familiar from the prayer Ave Maria. A worshipper could have supplied the next words from memory.",
    "The lettering stands out in relief. A change in the light falling across the panel can pick out one part of the greeting while another almost disappears into the gold.",
    "Mary has a finger in her book. Even as she draws the cloth up about her face, she’s keeping her place.",
    "One sentence hangs in the air. I wonder how many times she’ll have to read the other one before she takes it in."
  ], "discover/17_18", "See how Mary answers with her hands", 3],
  ["2_6", "Caught in a yellow cloak", "Put a thumb over the faces of Christ and Judas. Has the arrest already begun?", [
    "The largest unbroken patch of colour in the crowd belongs to Judas. It swells out behind him, hangs in a great curve and comes up again on the far side of Christ.",
    "An embrace usually gives us two arms to look at. Here the cloak does the work of both. For a moment it is hard to tell where the man inside it ends and the man he has caught begins.",
    "Judas has arranged to identify Jesus to the arresting party with a kiss. For the soldiers the gesture is meant to remove any uncertainty about which man to seize.",
    "Almost any soldier in this crowd would have a worse view of the signal than we do. Giotto has found us a place at eye level, exactly side on.",
    "There’s room against the sky to pick out individual sticks, blades and flames. Down here the gap that matters is scarcely wider than a finger.",
    "Uncover the faces. In that crush Giotto has managed to reserve a sliver of space for two men to look straight at one another. Is the kiss still to come?"
  ], "discover/19_4", "Find the arrest in Memling’s crowded Jerusalem", 3],
  ["2_7", "Which mourner moves like an angel?", "Most of the mourners have their hands full. One man has flung his arms behind him.", [
    "Mary supports Christ’s head. Another mourner holds his feet.",
    "The angels have the whole sky to move in. One hurtles head first towards the ground, another flings out both arms, and a third twists round in flight.",
    "Two of the people closest to us are almost as hard to read as they would be in a real crowd. We have the slope of a shoulder and the bend of a back to go on.",
    "Above them a man leans so far forward that it seems only the backward sweep of his arms keeps him on his feet. His sleeves spread out like wings.",
    "Cover the sky and he looks in danger of falling. Give him back the company of the angels and he might almost take off.",
    "The ridge slopes from the tips of his outstretched arms towards Christ’s head. Even at the height of that great gesture Giotto leads us back to the stillest face in the picture."
  ], "discover/2_6", "Go back to the night of the arrest", 3],
  ["10_5", "Leaving Eden twice", "Look at Adam’s hands in both photographs. How can their meaning change when they haven’t moved?", [
    "Follow the walkers back to the two doorways. We’ve seen the same couple twice. The photograph on the left shows Masaccio’s fresco before restoration, the one on the right afterwards.",
    "In the earlier photograph clumps of leaves cover the naked figures. They were added after Masaccio’s time and removed during restoration.",
    "Adam covers his face, leaving his body exposed. Eve tries to cover her body and leaves her face in full view, her mouth open in distress.",
    "The added foliage gave both figures much the same modesty. With the leaves gone, the terrible choice between covering a face and covering a body is visible again."
  ], "discover/27_4", "See Adam before he can stand", 3],
  ["13_1", "Who will catch the second body?", "The men lowering Christ have had time to prepare. The man in red on the left has had no warning.", [
    "Mary has fainted. Her head is already well below his shoulder and he has an armful of heavy blue cloth to contend with as he catches her.",
    "Follow the folds of blue along the bottom of the panel. They carry you out to the right beneath her son, almost as far as the shins of the man supporting Christ’s legs.",
    "The picture is scarcely deep enough for the people at the back to stand clear of the bodies in front. Against the gold, they look almost like painted figures carved for a shallow wooden shrine.",
    "Now look at the two pale hands hanging almost together in the middle of the panel. One belongs to Christ. The other is Mary’s.",
    "Trace either body from the slack wrist back to the shoulder and on down to the bent knees. You could use almost the same line for both."
  ], "discover/2_7", "See the work of mourning once everyone is on the ground", 3],
  ["17_14", "What could possibly wake the god of war?", "One end of a shell is at a satyr’s lips. The other is aimed straight at Mars’s ear.", [
    "One satyr has climbed inside a piece of armour. Another has acquired a helmet so big he can hardly see where he’s going.",
    "A lance passes over the sleeping god. What if he sat up now?",
    "Venus is wide awake. Even the little gold fittings on her dress are in good order. A loose fold of white cloth is about all that preserves her companion’s dignity.",
    "In an enlarged view a cluster of wasps appears near Mars’s head, on the right. A buzz close to an ear can be as effective as a blast from a shell.",
    "The god who ought to be most alert to an approaching enemy has slept through the removal of his weapons. Venus has been able to watch the whole operation.",
    "The satyr has put everything he has into that blast. Mars hasn’t even stirred."
  ], "discover/27_5", "See how close the Persian Sibyl needs to get to her book", 3],
  ["17_18", "The gap in the doorway", "It’s easy to reckon the distance between Mary and Gabriel at floor level. Try it again at the height of their hands.", [
    "The tiles make a handy set of measures. How many squares would bring the visitor level with Mary?",
    "Above the floor the rules seem to have changed. Thin fabric billows out behind the angel. Mary’s body bends so far over that her head has almost left the protection of the lectern.",
    "Botticelli painted this for a family chapel in Florence. The Annunciation is an exchange of words, and much depends on Mary’s answer to the angel. Her consent changes the course of the story.",
    "A painter has to decide how much of that answer to give away. A hand already clasped in prayer would place us a little later in the conversation.",
    "Mary’s open palm faces Gabriel. She could be drawing back in alarm or reaching out towards him. The gap between the two hands keeps both readings possible.",
    "The tree beyond the doorway stands bolt upright. Beside it we can see just how far both figures lean. A strip of dark door frame still fits between their fingertips."
  ], "discover/3_1", "Hear the same greeting written across gold", 3],
  ["27_4", "Which hand is making the greater effort?", "What would it take to close the gap between Adam’s finger and God’s?", [
    "Hold your wrist as Adam does. Let the weight of your fingers pull the hand down. Now try to point without moving your arm.",
    "On the left a knee props up an arm. The wrist gives way altogether. Even the fingers that curl back towards the palm look as though gravity has arranged them.",
    "God’s wrist stays almost level with his forearm. His finger continues the line of the arm, while Adam’s hangs just below it. Even before we put names to the figures there is a sense of which way the energy is travelling.",
    "Adam has the hillside beneath him. Across the gap, the other arm comes out of a whole company swept along in a billowing mantle. All that movement narrows to a single fingertip.",
    "So little effort would bring the fingertips together. Whether Adam can yet make that effort is another question."
  ], "discover/17_18", "Measure another gap between two hands", 3],
  ["27_5", "The Sibyl’s eyesight", "The lettering several metres above our heads is easy enough to read. The page under the Sibyl’s nose is another matter.", [
    "The Persian Sibyl has drawn her book up to her face. We can just make out the edge of a page.",
    "To bring her eyes and the book together she turns her whole body sideways on the seat. A foot braces against the support below. The green skirt pulls tight across one bent knee.",
    "For all that effort we get a magnificent view of the back of her head.",
    "A sibyl was a prophetess of the ancient world. Christian readers understood some of the sayings attributed to the sibyls as predictions of the coming of Christ.",
    "Michelangelo gave five sibyls seats on the Sistine Chapel ceiling alongside seven biblical prophets.",
    "We can read her name beneath the seat. What she may have learnt about the future she keeps to herself."
  ], "discover/12_3", "Look closely at the turn of Margaret van Eyck’s head", 3],
  ["28_4", "Reflections in a tapestry", "Below the boats, a second set of arms and legs is coming apart in the water.", [
    "Start with the birds standing in the shallows. They have an excellent view of the catch and a fair chance of getting something out of it.",
    "Let your eye drift from their feet towards the boats. Long streaks of broken colour hang from the hulls. Here and there a scrap of clothing seems to have come loose and floated away.",
    "A painter can drag a loaded brush through wet colour to soften a reflected edge. A weaver has to decide where a thread of one colour will end and another begin.",
    "Come close enough and the ripples resolve into short stretches of different colours. From the other side of a room those abrupt changes would give the water a shimmer.",
    "An ornamental border holds the lake firmly in place along the bottom. It would only take a draught to set the whole thing moving."
  ], "discover/42_25", "Find the figures on Bruegel’s frozen ponds", 3],
  ["157_1", "Dividing a cloak on horseback", "Try cutting a piece of cloth with one hand. Now imagine doing it on horseback.", [
    "Martin has a sword. What he could really use is somebody to keep the other end of the cloth taut.",
    "Martin is a soldier in a story from late antiquity. After sharing his cloak with a man in need, he dreams of Christ wearing the piece he gave away. The cut in the cloth is the turning point of the story.",
    "El Greco puts Toledo in the distance. Someone who knew the city could recognise the place beneath the feet of a saint who lived centuries earlier.",
    "Follow the green fabric from the rider down towards the naked figure. The man who will receive the gift is close enough to help with the cutting. His head comes almost level with the rider’s elbow.",
    "Between the horse’s raised hoof and the ground there’s a last glimpse of open country. Up here, two men and a horse have scarcely room for all their feet."
  ], "discover/10_5", "Follow two other bare feet across difficult ground", 3],
  ["7_1", "A row of round windows", "How many houses could you fit along the side of Florence Cathedral?", [
    "There’s a promising little row in the foreground, slightly to the left of the bell tower. Each house has its own height of roof, its own colour of plaster and quite distinct ideas about where the chimneys should go.",
    "It would be a job to agree on the width of an average house. The cathedral offers us a unit of measurement of its own.",
    "Start at the bell tower and work towards the dome. A procession of round windows keeps pace with you, one to each stretch of wall. Look at the gaps between them. There’s comfortably room for another circle in each.",
    "Now come back to the houses just below that wall. Only the top storeys are visible. How many bedroom windows would you expect to pass in the time it takes to get from one circle to the next?"
  ], "discover/26_1", "Walk up to a dome you could almost embrace", 4],
  ["6_14", "How do you carve the act of wiping an eye?", "From the ground, could you tell this angel was crying?", [
    "An angel with a perfectly serviceable pair of wings has run into a very human difficulty. To get a hand to an eye you have to bring the whole cumbersome sleeve along with it.",
    "A streak of blue survives inside the fold. How conspicuous that sleeve must have been when the colour was fresh.",
    "You can trace the edge of each feather where it overlaps the next. Around the eye the distinction between cheek, fingers and cloth is much harder to make.",
    "The angel belongs to the sculptural group known as the Well of Moses. In a wider view the angels occupy the space above the prophets, high enough for a spectator to be looking up towards them.",
    "Back away until the fingers disappear. The great diagonal of the sleeve still takes you straight to the eye."
  ], "discover/142_2", "Follow the folds round a mourner’s neck", 4],
  ["8_8", "Can a shout stop a knife?", "The angel is too far away to grab Abraham’s wrist. Is there still time?", [
    "The men with the donkey can offer little help. A spur of rock cuts them off from the scene on the other side of the bronze.",
    "On the right Isaac kneels on a decorated altar, his chest turned out into the light. Above him his father has the knife ready.",
    "An angel has made it into the top corner of the bronze. Look closely at the end of the outstretched arm. There is still a journey to make if the angel intends to seize the weapon.",
    "In Genesis the angel calls to Abraham from heaven. The command can reach him before a hand does. Ghiberti leaves enough air between the two figures for that reading of the story.",
    "Brunelleschi had the same story and the same awkward outline to fill for the Florentine baptistery competition. He took a different view of how much to leave to Abraham’s hearing."
  ], "discover/7_4", "Compare Brunelleschi’s entry in the same competition", 4],
  ["9_1", "Dressed for battle", "David has taken enormous trouble over his hat and boots. What happened to the rest of his outfit?", [
    "The other combatant has come much better prepared. Look down at the helmet on the ground. There is still a head inside it.",
    "In the biblical account David tries on Saul’s armour and finds he can barely walk in it. He goes out to meet Goliath with a weapon he knows how to use.",
    "Here the rim of the giant’s helmet comes perilously close to the boy’s bare leg. It takes a moment to remember which of them needed the protection.",
    "One of the pleasures of bronze here is the ease with which it changes allegiance. The same gleam runs along the enormous sword, over the soft swell of a hip and into the elaborate feathers at David’s feet."
  ], "discover/23_4", "Compare the equipment of a professional soldier", 4],
  ["23_4", "Who turns first, horse or rider?", "As you imagine walking past the statue, keep an eye on the horse’s nose and the rider’s chin.", [
    "The horse has already got as far as the edge of the pedestal. There is a loose end of bridle hanging down from his mouth.",
    "Behind him an impressive length of tail hangs down in front of the brick wall. For anybody looking up from the rear that tail would be quite a good place to lose sight of a leg.",
    "Come along the side and a foot comes into view, just in front of the great curve of the hindquarters. It belongs to the rider.",
    "From that foot a long diagonal takes us up across the thigh to the rider’s hand. From there the reins lead back towards that loose end of bridle.",
    "Now we’ve come round far enough to meet the rider’s face. From here his helmet and the horse’s ears make a very creditable pair of high points.",
    "A pedestrian supplies the movement the bronze lacks. With each step along the street the rider seems to gain a little on his horse or fall a little behind."
  ], "discover/157_1", "Watch a rider bring his horse alongside a beggar", 4],
  ["26_1", "A walk round a circle", "The front steps invite you to come straight ahead. The columns have other ideas.", [
    "Pick any two columns and look through the gap between them. How far could you move sideways before one blocked your view?",
    "Count the intervals you can actually see through. Towards the edges the shafts seem to crowd together until it would be hard to slip a hand between them.",
    "Upstairs the little posts of the balustrade repeat the trick in miniature. You can follow them much further round because the bright band of stone beneath them keeps the curve in view.",
    "Between the columns and the little posts above them runs a third pattern. Grooved blocks alternate with flat panels. The blocks are called triglyphs, a detail Bramante borrowed from ancient temples.",
    "On a straight front the end of such a row marks a corner. Here the pattern goes on turning away from us. Another visitor round the bend could be looking at a front just like ours.",
    "Then there’s the very straight wall of the building next door. The first few steps backwards are easy. How many more will the courtyard allow?"
  ], "discover/165_4", "See what happens when columns have knees", 4],
  ["142_2", "The mourner who turned his head", "The direction of a procession ought to be easy enough to establish. The trouble starts when you compare noses and toes.", [
    "In profile his nose gives a splendidly clear indication of where he’s looking. The question is whether he’s going that way.",
    "Lower down the evidence grows less reliable. A pair of hands meets in front of the body. Folds hang almost straight to the floor and gather in a small heap round the feet.",
    "This mourner measures only 17.6 centimetres across, according to the Cleveland Museum of Art. In a row of figures like him the broad folds of one cloak could almost run into the next.",
    "Try turning your head inside a high collar without taking any cloth with you. The pull registers as a series of ridges across this man’s shoulders.",
    "He may be walking dutifully along with everybody else. For a moment something outside the procession seems to have claimed his attention."
  ], "discover/6_14", "See what a raised arm does to an angel’s sleeve", 4],
  ["165_4", "Can you carry a balcony on one hip?", "The musicians upstairs need a level floor. Down below, four women have to agree on a height.", [
    "Lay a straight edge across the blocks on their heads. Now try to get the same agreement from four pairs of knees.",
    "Below the blocks each has her own ideas about standing still. A knee comes forward under the cloth. A hip moves sideways to take the weight. The folds fall into different channels.",
    "A supporting figure of this kind is called a caryatid. In place of a column with a shaft and capital we get a woman, with a block above her head to meet the horizontal surface.",
    "The photograph lets us judge the impression of strain. How much of the actual weight passes through each figure, and how much through the wall behind, is a question for a survey of the building.",
    "Cover the upper strip of architecture and you might be looking at four people who have been waiting rather a long time for a door to open.",
    "Can we judge the height of those skirts by the people in the bright doorway?"
  ], "discover/9_1", "Try David’s way of standing at ease", 4],
  ["167_2", "The view across the lawn", "Start at the grass and see if you can get to the roof of Hardwick Hall without crossing any glass.", [
    "From here the windows run together in broad bands. Pick one strip of stone between them. Does it go all the way up?",
    "Down on the ground floor there’s still some solid masonry. As you climb, the strips of glass get taller and the stone seems to have more and more work to do.",
    "On the inside, the same arrangement would affect who could see out. Light can reach a room through glass well above a person’s head. A view of someone crossing the lawn requires a window low enough to look down through.",
    "The entrance front is also a public display of how much daylight the owner could afford to bring indoors.",
    "At the very top even the silhouette has holes in it. Against the sky you can pick out the initials of Elizabeth Shrewsbury, the formidable Bess of Hardwick.",
    "After dark the best guide to the length of an upstairs room might have been somebody walking through it with a candle."
  ], "discover/7_1", "Measure Florence in windows and rooftops", 4],
  ["173_2", "Why give Prudence a mirror?", "Stand in front of the relief and you’re in much the same position as Prudence.", [
    "You’re looking into a circle with a face in it. So is she. The pale disc she holds against the blue is a mirror.",
    "Prudence has to weigh up the wisdom of a course of action. The mirror suggests where her scrutiny might usefully begin.",
    "A green snake winds down her white dress. For a moment the colour seems to have escaped from the wreath of leaves and fruit around the rim.",
    "It’s a lovely subject for glazed terracotta. The fruit will give you back a glint of light quite as readily as the mirror."
  ], "discover/50_2", "Look for a reflection on the table beside the scales", 4],
  ["27_2", "How large a lap would hold a grown man?", "Start with the two faces. On that evidence alone, how far apart would you put Mary’s knees?", [
    "Christ is a grown man and his mother seems much the size you’d expect beside him. Now try to account for the width of her lap.",
    "By the time you reach the knees Mary seems to have acquired room for an extraordinary breadth of drapery. One great ridge of marble after another comes forward to meet us.",
    "All this extra room has a use. A grown body can lie across her almost as securely as a child. Mary even has an arm free to turn an open palm towards us.",
    "Michelangelo signed the band that crosses Mary’s chest, adding that he was a Florentine. Stand far enough away for the letters to blur and the signature still has work to do.",
    "The band carries the eye down from Mary’s shoulder towards the long sweep of her son’s body.",
    "Look back at the hand tucked under Christ’s arm. The fingers press into the flesh. In that one small patch of yielding stone the full weight comes back."
  ], "discover/13_1", "See how many people it takes to lower this body", 4],
  ["135_3", "Picking up the censer", "Before anyone can swing this censer, there’s the small matter of sorting out the chains.", [
    "Incense goes inside. The smoke comes out through the elaborate openwork above. The long chains allow the person swinging the censer to keep a sensible distance from the heat.",
    "Lift one chain too soon and the whole thing will tip.",
    "An engraver could have drawn the censer hanging in use, its chains stretched into straight lines. Laying them down gives each length of metal a chance to twist, overlap and cast a shadow.",
    "At each crossing Schongauer has to decide which link goes underneath. He leaves a gap in its outline just wide enough for the next link to pass in front. A single line carried too far could solder two links together.",
    "Go back to the top and imagine all the chains pulled tight. How much of the small Gothic building in the middle would you still be able to see?"
  ], "discover/43_8", "See another print turn ink into metal", 5],
  ["141_4", "Sailing to Utopia", "Suppose you’ve booked passage to an island that doesn’t exist. What would you like to know before you sail?", [
    "The ships already in the harbour are reassuring. There are settlements on the higher ground and people down by the shore who might give you directions.",
    "How long will the walk from the landing place to the first town take? The nearer sails are almost as tall as distant hills. Somewhere between the two the scale has slipped away.",
    "This is the island of Utopia. Thomas More even provides a witness to vouch for it.",
    "Down in the foreground is Raphael Hythloday, the traveller whose account More gives us in his book.",
    "Which would convince you more, a map or someone who said he’d been there?"
  ], "discover/4_11", "Trace the traffic into a city with real gates", 5],
  ["146_1", "Who needs the spectacles now?", "Simon Bening has just taken off his spectacles to get a better look at us.", [
    "It’s easy to imagine settling down to work in his place. The light comes in over one shoulder. A page on the right is tilted to catch it.",
    "For a painter of miniatures, a self-portrait presents a particular nuisance.",
    "There’s the face in the mirror some way off, then the next minute brushstroke close at hand. Each glance from one to the other means a change of focus.",
    "Consider the work involved in painting the rim of a spectacle lens, including the tiny stretch where the world seen through the glass meets the world outside it.",
    "On a screen it is easy to make this portrait comfortably large. Shrink it back down until the rims start to go. Who needs help seeing whom now?"
  ], "discover/27_5", "See how close the Persian Sibyl holds her book", 5],
  ["147_1", "Two words of a prayer", "The gold lettering at the bottom right stops in a most unpromising place.", [
    "Deus in. In English, ‘God’ followed by a preposition. For some readers that would have been quite enough.",
    "The picture belongs to a book of hours, a collection of prayers for particular times of day. To its owner those few syllables would have been a cue to begin reading or reciting.",
    "The familiar opening asks God to come to the speaker’s assistance. The first words of a text are known as its incipit. Like the opening notes of a well-known song, they can call the rest to mind.",
    "Above the words, a path disappears under two pairs of feet. Red and blue cloaks meet and hands join. This meeting of Mary and Elizabeth, both pregnant, is known as the Visitation.",
    "A reader familiar with Luke’s Gospel could supply Elizabeth’s greeting as readily as the next words of the prayer."
  ], "discover/194_1", "Find another interruption at the foot of a page", 5],
  ["149_2", "A stain on the back", "A portrait miniature, face down. What can we learn about the painting without turning it over?", [
    "Try it with a coin. Choose a mark near the rim and put the coin down so that the mark is at the top left.",
    "Turn it over like a page in a book. The spot you chose is now at the top right. Turn it over from the bottom instead and the point to watch is at the bottom left.",
    "The distinction is worth a little trouble with this portrait. A brown tide mark comes in from the upper left edge of the paper. The conservator found traces of water on both sides.",
    "Now turn to the young woman on the other side. Her headdress is a wonderful help. At least we know which way up to hold her."
  ], "discover/149_1", "See the painted face of this miniature", 5],
  ["150_1", "A flower beside Elizabeth’s head", "How much blue can a single red flower displace?", [
    "Cover the flower and the head sits tidily between two nearly matching shoulders. Put it back and the whole arrangement leans a little to one side.",
    "A rectangular portrait has corners into which a painter can tuck an accessory. Here every addition around the head changes the crescent of blue between the sitter and the rim.",
    "On the flower side the blue pinches in at the temple. Across the way it runs clear past the face.",
    "Against this intricate border the smooth areas of the cheeks stand out. A few small touches of colour at the eyes and mouth hold our attention.",
    "The miniature used to be attributed to Levina Teerlinc. Recognising a queen by her appearance is one thing. Could you recognise the painter by a few minute strokes?"
  ], "discover/155_2", "See how Jean Fouquet fits his name round a face", 5],
  ["155_2", "Where can a painter sign a circle?", "Jean Fouquet has managed to sign a portrait with no corners.", [
    "Start at one shoulder and read round towards the other.",
    "The name comes in two instalments. On one side the letters climb away from a shoulder. On the other a great looping capital sets them going again. The face occupies the pause in the middle.",
    "The gold that makes a stroke of handwriting so conspicuous against the dark can also suggest the slightest swelling of an eyelid.",
    "The enamelled copper disc is just 72 millimetres across. It once sat in the frame of Fouquet’s Melun Diptych, a painting in two much larger panels.",
    "Step back far enough to take in both panels and the painter might dwindle to a glint of gold.",
    "To make his acquaintance you’d have to do something rather unusual in front of a painting. Walk right up to it and examine the frame."
  ], "discover/146_1", "Look another miniature painter in the eye", 5],
  ["43_31", "Three ways to write a capital A", "How many strokes does it take to write a capital A?", [
    "Two to make a tent and a third to keep the sides apart ought to do it. Dürer would like a word about the feet.",
    "Dürer has built a scaffold round his letter. A square settles the height and width. Curves work out how the strokes are to meet the ground. One leg carries much more ink than the other.",
    "The page comes from a book of instructions on measurement published in 1525. A reader could repeat the construction at a different size, keeping the relationships between the parts of the letter intact.",
    "Even with the square and the curves in place, Dürer offers a choice of finishes. See where the heavier leg flares out to meet the ground in each version.",
    "The change travels up the letter. Compare the little triangles of white trapped above the crossbars.",
    "At the top of the page the same letter appears among hundreds of others. In a line of print we read past distinctions that occupy most of the space in the diagrams below."
  ], "discover/43_11", "Find a pair of compasses taking the afternoon off", 5],
  ["43_11", "An idle workshop", "The only person getting on with the job appears to be the child.", [
    "Somebody has been hard at work. A great block of stone has been cut into facets. A ladder leans against the building. The ground is littered with tools.",
    "The large winged figure on the right holds a pair of compasses. One hand rests in her lap, the other supports her head. Her gaze passes over the tools in front of her.",
    "Beside her the winged child is bent over a tablet. Whatever the difficulty that has brought work to a halt, it seems to have passed the apprentice by.",
    "Dürer called the print Melencolia I. In his time melancholy could be associated with exceptional powers of thought as well as the distress of being unable to use them.",
    "The compasses make that predicament unusually precise. To draw a circle you first have to choose a centre and decide how far apart to set the points. No amount of fine equipment can make those choices.",
    "Over the water, rays spread from a bright point in the sky. There, at least, a centre has been found."
  ], "discover/135_3", "Follow a working engraver through a tangle of chain", 5],
  ["44_7", "The third piece of equipment", "The knight has brought armour and a weapon. What has somebody left between the fighters’ feet?", [
    "Whoever fitted this suit knew where a sword might get in. Almost every part of the knight that bends or twists has its own piece of metal.",
    "His adversary has turned up in bones. Set a row of ribs against the ridges of the armour and the two figures start to look disconcertingly well matched.",
    "The figure fighting the knight is Death. In Holbein’s series Death comes for people of different ranks in the middle of whatever usually occupies them. A knight gets the encounter for which he has spent his life training.",
    "Every movement that shows how well he knows his trade also brings him within reach of his opponent.",
    "Down among their feet an hourglass has fallen on its side. Think what happens to the sand when the two little compartments are level. You could wait a very long time for the last grain to get through.",
    "The knight and Death are still vigorously disputing the outcome. Holbein has already supplied the ending."
  ], "discover/137_1", "See Death catch two people in broad daylight", 5],
  ["137_1", "Within earshot", "If somebody shouted here, how many people might hear?", [
    "Two hard walls face one another across a narrow passage. Even from an upper window you could look almost straight down on the couple below.",
    "Yet the terrible business at the foot of the print seems to have attracted no audience at all. A young man lies on the ground. A woman is trying to get away. Death has arrived with wings to spare.",
    "A witness could lean out, run through a doorway or come round the bend at the far end of the street.",
    "The buildings let us measure how near another human being might be. Each empty opening makes the couple’s isolation more disturbing than it might have been in a stretch of open country.",
    "Look for the lightest patches on the masonry. Burgkmair can make a ledge catch the sun simply by leaving a shape of pale paper among the printed tones.",
    "The same sun reaches the couple below. There’s something especially disagreeable about this happening on such a fine day."
  ], "discover/44_7", "Watch a knight take on the same enemy", 5],
  ["4_10", "Dancing in the streets of Siena", "Who has the right of way in Siena?", [
    "Imagine coming through the gate with a laden animal just as the dancers join hands. Which way would you try to get past?",
    "Look into the openings behind the dancers. The people working in the shops have the street for an audience. Above them the fronts of the houses climb in steps towards the skyline.",
    "On the skyline the builders are still at work. Up there, too, a good deal depends on where you put your feet.",
    "The fresco belonged to a room where Siena’s governors met. For that audience the dancers could make a political claim. People can afford to leave work for a while, gather in public and move freely together.",
    "They can even hold up the traffic."
  ], "discover/4_11", "Follow the road out through the city gate", 6],
  ["15_4", "A knight seen from the soles of his feet", "How tall is a man lying down? Uccello has left us a battlefield full of broken measuring sticks.", [
    "Someone has been remarkably tidy about the wreckage. Broken shafts lie at carefully differing angles on the pink ground. Lay a ruler along a few and see where the lines would meet.",
    "Among the pieces is a whole man in armour. From where we stand his head looks barely a few inches from his heels.",
    "Painters call this shortening of a form seen end on foreshortening. It poses a particular difficulty with armour. The metal plates round an ankle must overlap the shin, the knee and eventually the thigh in a convincing order.",
    "A broken lance can point straight into the distance. A leg has to keep all its joints in the right places as it recedes.",
    "The commander on the white horse wears a headdress that rises high above the other riders. The length of a man’s body, seen from the feet, takes up scarcely more space.",
    "Turn the fallen man across the picture in your mind. How many of those broken lances would a man of his full height cover?"
  ], "discover/43_6", "Join another cavalry charge", 6],
  ["19_4", "A wrong turn in Jerusalem", "Take a wrong turn in one of Memling’s courtyards and you can arrive several hours early.", [
    "At the upper left a procession approaches the town. Pick out Christ and follow him as far as you can. When you lose sight of him, look inside the buildings.",
    "Memling has opened several of them to the street. A doorway takes us from one episode of the Passion to the next. A wall keeps two crowds apart.",
    "The journey from the entry into Jerusalem to the Crucifixion and the Resurrection takes days. Here a whole city is busy with the events of those days at once.",
    "There are two people with time to spare. They kneel near the lower corners, well clear of the traffic.",
    "Which way would you go through the city if you started where each of them is kneeling?"
  ], "discover/49_1", "Follow a family through successive moments in a landscape", 6],
  ["20_4", "Why are the people in this family so small?", "How far back would a family have to stand for the children to look this small?", [
    "Begin at the outer edges. Parents kneel with their children. Behind them stand figures so tall that the first temptation is to put the family some way off in the distance.",
    "At the joins between the panels the landscape encourages you to carry on looking across. The scale changes with status. The kneeling family who commissioned the painting appear much smaller than the saints beside them. A patron can pay for an altarpiece and still have to look up to the company he keeps.",
    "The man kneeling on the left is Tommaso Portinari, a Florentine banker working in Bruges. His wife and daughter face inwards from the other wing. The painting was destined for a church in Florence.",
    "A commission on this scale made a public statement about the family. Having themselves painted small was one way of making that statement in the language of humility expected in a place of worship.",
    "In the middle, a party of small angels has secured some of the best places around the newborn child. The shepherds crowding in behind look enormous by comparison.",
    "A jar and a glass of flowers stand at the front. We can get closer to the child than the family who paid for the picture."
  ], "discover/20_5", "Get down to the level of the flowers", 6],
  ["17_12", "The flowers between two women", "A few flowers have escaped from a woman’s mouth. By the next figure there are enough to cover a dress.", [
    "What a difficult dress to walk through long grass in. A fold hangs over Flora’s hand and comes back up to her waist. Inside it she has managed to carry a small garden.",
    "Down by her feet we have three places to look for flowers. Some grow out of the ground, some lie against the pale cloth and a few seem to be falling between the two.",
    "The ones I find hardest to place are coming from the lips of the woman beside her. For a moment the two figures share a single trailing stem.",
    "Across the garden three dancers have made quite a complicated chain of their own. At the very top, against a patch of dark foliage, it takes a moment to sort out which fingers belong to which dancer.",
    "Down below, where the next two hands meet, they have hardly got hold of one another at all."
  ], "discover/17_13", "Watch another gust blow Venus towards the shore", 6],
  ["21_3", "A precarious seat in the garden", "Pick a rider circling the pool. How secure is that seat?", [
    "From a distance one smoothly rounded back leads into the next. Together the animals make a remarkably neat ring.",
    "In a larger view, the riders come apart into small groups. More than one person balances on a single animal.",
    "Below the procession the fruit has got out of hand. A berry that would normally disappear into a mouth can occupy several people.",
    "On the left wing a few figures stand well apart in a green landscape. Our eyes can travel a long way between one body and the next. In the middle panel almost every such interval has filled up.",
    "Go back to your rider. At what distance does the danger of falling off disappear into the pleasure of a pattern?"
  ], "discover/42_1", "Find a place to lie down after the festivities", 6],
  ["24_1", "The square behind Saint Peter", "The square looks almost empty. Then you notice somebody running.", [
    "A great many distinguished guests have come to witness the handing over of the keys. Almost all of them have agreed to stand in a single strip along the front of the square.",
    "Behind them is enough good paving for a parade. Its lines lead so insistently towards the central building that it takes an effort to stop halfway and see what the smaller people are up to.",
    "Several people are moving at speed. Arms are raised. Just behind one of the most solemn ceremonies in Christian art a crowd appears to be getting out of hand.",
    "The Vatican identifies two other episodes on the paving behind the main group. One concerns the payment of tribute, the other an attempt to stone Christ.",
    "Perugino has found room for two other appearances of Christ in what looked at first like an expanse of spare paving.",
    "Come back to the keys passing from Christ to the kneeling Peter. Follow the lines of the pavement as far as they go and you arrive, very properly, at a door."
  ], "discover/28_1", "Watch a later crowd take possession of the steps", 6],
  ["42_26", "A queue in Bethlehem", "If you had just arrived in this village to register for the census, where would you go?", [
    "Over on the left a crowd has gathered at a window. At least the next arrivals know where to queue.",
    "Finding Mary and Joseph takes a little longer. She wears blue and rides a donkey. He has brought a saw large enough to advertise his trade from some distance away.",
    "Luke tells us why the couple had to travel to Bethlehem. Bruegel seems to have wondered what would happen if everybody else turned up at much the same time.",
    "He painted the panel in 1566. Anyone who had spent a winter in the Low Countries would have recognised one advantage of the weather he gave Bethlehem.",
    "While the grown-ups wait their turn, the children have the run of the ice."
  ], "discover/42_25", "Look down on the skaters from the hunters’ hillside", 6],
  ["42_6", "No room at the table", "There’s a fine view of the countryside through a gap between a visitor’s legs.", [
    "The visitor is on his way out, with a little assistance from a man who has planted both hands against him. The Fitzwilliam Museum identifies the departing musician as a bagpiper.",
    "There can hardly be a shortage of food. Dinner is on the table, more is cooking by the hearth and a diner who fancied a sausage could almost reach up and help himself from the beam.",
    "Everything seems to have been stuffed to much the same pressure. Follow the curve of a cheek, a sack, a belly, a cooking pot.",
    "The insult printed below the scene, in French and Flemish, concerns the piper’s appearance. He’s far too thin to eat here.",
    "One good dinner might have gone some way towards putting that right."
  ], "discover/42_7", "Try the door of the other kitchen", 6],
  ["42_7", "The reluctant guest", "For a man who has just been offered dinner, he’s putting up quite a fight.", [
    "He’s got a good grip on the door handle. Someone inside is trying to haul him in. You can see what he’s been offered by following the arms of the diners to the one dish they’re fighting over.",
    "The Fitzwilliam Museum gives us the menu. Mussels and root vegetables.",
    "Even the furniture looks hungry. The legs of the stools are much the same width as the legs of the people sitting on them. Under the table there’s a dog with little prospect of scraps.",
    "The verses beneath the engraving let the visitor speak for himself. He intends to eat in the fat kitchen for the rest of his life.",
    "Is anyone in this room really so keen to feed another mouth? Or might a man as well fed as this one be expected to bring something to supper?"
  ], "discover/42_6", "Find out who qualifies for dinner in the fat kitchen", 6],
  ["158_1", "Six panels and a missing neighbour", "Which would you trust to put these boards in order, the faces or the knees?", [
    "At head height the gathering has the reassuring order of a group photograph. Taller people at the back, kneeling figures in front, a fair chance of seeing nearly everybody.",
    "Imagine sliding out one of the narrow panels and putting it at the other end. The line of heads at the back would survive the move surprisingly well.",
    "The museum shows these boards in individual frames. In a reproduction the gaps look narrow enough to ignore. In the original setting an architectural surround could have put a much greater distance between two neighbours.",
    "A glance that seems directed straight at the next person might once have crossed a stretch of carved wood. The order of the panels and the spacing between them are separate questions.",
    "Try the exercise again with the people on the floor. A turn of the shoulders or the angle of a knee can send your attention firmly towards a neighbour who has just gone missing.",
    "Which two boards would you now insist on keeping together?"
  ], "discover/20_4", "Watch another gathering cross the joins of an altarpiece", 6],
  ["0_1", "Beneath Mary’s feet", "Three arches, four tenants. Who has to share?", [
    "At the base of the throne there’s a little lodging for four men. It’s fortunate they can stay seated.",
    "The two men in the middle share an opening. Their neighbours each get one to themselves. Follow the direction of the faces at the sides and you begin the long climb towards the child.",
    "The Uffizi identifies them from left to right as Jeremiah, Abraham, David and Isaiah. For a Christian reader the lives and writings of these men helped prepare the way for the birth of Christ.",
    "Cimabue has made that history carry some weight. The entire throne rests on it.",
    "Above them the angels are packed in so closely that it’s easier to count the golden haloes than to find somewhere for all the feet."
  ], "discover/1_2", "See how high the child can reach in a much smaller picture", 7],
  ["1_2", "A baby with a long reach", "The child has got hold of the cloth beside his mother’s face. How did he get up there?", [
    "Begin at the other end of the child. Two little bare feet sit just above Mary’s wrist. Her other hand, a few inches away, has taken most of his weight.",
    "His body tips back. Between his face and his mother’s there’s a little wedge of gold.",
    "Mary has only to move her head a fraction for the gap to close. Instead she inclines it towards his hand.",
    "From the painted ledge at the bottom it looks a very long way up to that hand.",
    "The whole picture, frame and all, would fit on a sheet of writing paper."
  ], "discover/0_1", "Move back far enough to see an entire throne", 7],
  ["3_6", "Three days looking for a twelve-year-old", "Mary has found her son in Jerusalem. He’s standing there with his arms folded.", [
    "There’s just room between them for Mary to put out a hand.",
    "Joseph occupies the difficult middle ground. He turns his head towards the boy while a hand directs attention back towards Mary.",
    "In Luke’s Gospel the boy is twelve. His parents have spent three days looking for him before finding him among the teachers in the Temple. Mary asks why he has caused them such distress. He answers with a question about his Father.",
    "Joseph’s position between them takes on a particular tenderness once we remember that the father Jesus means is God.",
    "The boy keeps each hand tucked close against the opposite arm. To take Mary’s hand he would first have to undo the tight knot he has made of his own."
  ], "discover/2_6", "Look at an embrace that leaves no room for argument", 7],
  ["9_8", "David from the pavement", "How far away can you get before David loses his air of satisfaction?", [
    "Try it in stages. Keep an eye on the hand he’s planted so firmly on his hip.",
    "Back away from the screen. The fingers disappear quickly. The dark wedge between elbow and waist survives long after you have lost the expression on David’s face.",
    "This marble David was intended to stand high on Florence Cathedral. From the street a spectator might have struggled to identify the object under his feet as Goliath’s head. The gap Donatello cut between arm and body would have been clear against the sky.",
    "The gesture has a longer reach than the evidence of victory. Long before you can tell what he has done, you can see how he feels about it."
  ], "discover/9_1", "Compare Donatello’s other solution in bronze", 7],
  ["12_4", "The window opposite", "There’s a little white bird on its way down from a high window. What would you see if you came in through the glass opposite?", [
    "You would need to be careful about the landing. Gabriel has arrived first and there’s a cushioned stool in the foreground, leaving a narrow strip of clear floor between them.",
    "From window height, though, the floor would be worth a good look. There are people down there. The little figures in the tiles live within borders of their own. Several are in danger of disappearing under a fold of blue cloth.",
    "The painted church contains pictures in the places we’d expect to find them, including high up in the glass. Van Eyck has gone to just as much trouble with the ones his visitors will tread on."
  ], "discover/3_1", "Follow a message across a field of gold", 7],
  ["14_9", "Did the angels rehearse this?", "The two angels seem to have settled everything in advance, right down to the height of their wrists.", [
    "Each has a curtain to draw back. The heavy folds rise at almost precisely the same angle.",
    "The green tunic on one side has gone over to the wings on the other. Once you start exchanging the parts it is difficult to stop.",
    "The matching figures encourage us to compare the two halves of Mary as well. Here the symmetry breaks. Her weight settles on one side and the line of one elbow projects beyond her waist.",
    "Mary props one hand at her hip. The other rests where the front of her dress has had to give a little to accommodate her pregnancy.",
    "The angels have opened the tent wide. That much smaller opening in the dress tells us why."
  ], "discover/17_12", "See how three dancers join hands", 7],
  ["16_8", "At the foot of the slab", "Why don’t Christ’s feet get in the way of his face?", [
    "Try taking a photograph from this position, close to the toes of someone lying down. You’ll probably get a magnificent pair of feet. Mantegna has kept the face in view.",
    "Travel up the body in stages. The shins are over almost before they begin. The cloth across the thighs piles into sharp ridges. Beyond it the chest rises like a hill.",
    "This is foreshortening, the apparent shortening of a body seen along its length. Mantegna has some freedom over how far to take the effect. Enlarge the nearest parts too much and a pair of feet would hide most of the torso.",
    "We’re close enough to inspect the wounds. From there we can look straight up the chest to the face.",
    "At the left a mourner presses a cloth to an eye. Turn from that face back to Christ’s and notice how little you have had to move across the surface of the picture.",
    "The length of a human body has contracted so far that we can take in the wounds at one end and the tears at the other almost together."
  ], "discover/15_4", "See what happens to a fallen soldier seen feet first", 7],
  ["23_1", "How deep is the water?", "The further away the river is, the easier it is to see.", [
    "We can follow its bends far back into the valley. Close to us, between the kneeling angels and Christ, it takes a moment to decide where the bank ends.",
    "The stones give little help. You can see them quite clearly under the water. The best clues are the short strokes of light crossing Christ’s skin.",
    "How do you paint clear water? Leave too much of the foot visible and it looks dry. Break up the outline too often and we lose the foot.",
    "John tips a little water from a vessel over Christ’s head. The last few inches of its journey are so much easier to follow than the stretch around Christ’s feet."
  ], "discover/28_4", "See how a weaver breaks up a reflection", 7],
  ["30_7", "A piece of sky in a church", "Where does the weather change?", [
    "There’s a strip of blue sky just clear of the men’s heads. A pale bank of cloud comes across from the left, the sort that might cast a passing shadow on a sunny afternoon in Venice.",
    "Look a little higher. The light behind Mary is the colour of honey. Right round the curve of the panel it deepens to a smoky orange. The gold pattern on the frame seems to have caught some of it.",
    "Try finding a place where blue shades into gold. Titian has been at considerable pains to prevent the two skies meeting. He has put a whole population of angels along the frontier."
  ], "discover/2_7", "Watch a mourner fling her arms back", 7],
  ["43_1", "A truce in the Garden of Eden", "Which will move first, Eve’s hand or the cat’s paw?", [
    "The cat is lying so low between Adam and Eve that you might take it for a creature at rest. Then you notice how close the mouse has come.",
    "Above them, Eve takes fruit from a serpent. The stillness of the cat and mouse belongs to the peace of Eden, a peace the story tells us is about to end.",
    "The short marks across the cat’s coat change direction at its shoulder. Just above them, much longer lines curve around Adam’s leg. A shift in the length of a stroke takes us from fur to skin.",
    "The large pale bodies stand out against the woods even in a small reproduction. The mouse is liable to disappear altogether.",
    "The consequences of the Fall will reach beyond the two human beings who make the choice. Here they extend to a patch of ground small enough to fit beneath a foot.",
    "From fruit to mouth, from paw to mouse. In each case Dürer has left just enough room for peace to last another second."
  ], "discover/43_8", "Inspect the skin of a much larger animal", 7],
  ["66_6", "When the wings opened", "How much brighter could a church get without anyone lighting a candle?", [
    "On the left the light is useful to a builder. It picks out the ribs of the vault and stops short beneath the arches. You could make a fair stab at a floor plan.",
    "Further across, the view opens to hills and sky. You can judge distance by the gradual loss of colour and detail on the way towards the horizon.",
    "In the great disc on the right the light makes it almost impossible to draw a line round Christ’s face.",
    "The Isenheim Altarpiece opened in stages. The museum at Colmar associates these panels with major feasts, particularly those of the Virgin.",
    "A moment earlier all three kinds of light had been hidden. It took someone in the church to swing the wings open."
  ], "discover/30_7", "See Titian lift a figure into golden light", 7],
  ["44_4", "Three words upside down", "Before you try to read the slip of paper in this man’s book, come round to his side of the table.", [
    "It helps to turn the picture upside down. The long flourish at the corner of the slip belongs to a capital V. There are three words in all.",
    "Veritas odium parit. Telling the truth breeds hatred.",
    "Even a reader with excellent Latin would be at a disadvantage sitting opposite this man. He has made it possible for us to read the words but distinctly uncomfortable to do so.",
    "Turn him the right way up again. Just above his shoulders there is more writing, in gold against the blue. It gives a date on one side and his age on the other. Those are the things we’ve been allowed to read from the comfort of our own seats."
  ], "discover/44_5", "Read the address on a merchant’s letter", 0],
  ["44_5", "Where to deliver the letter", "Derick Berck has his thumb on the letter. There’s just enough showing to tell the messenger where to go.", [
    "The Met makes out the Steelyard in London, where German merchants did business. Look how many lines it takes to get a letter to the right man.",
    "Now follow the red cloth along to his elbow. Holbein has found space just below the sleeve to tell us two things the messenger could perfectly well manage without.",
    "It was 1536 and Berck was thirty. The last number is much easier to read than anything on the letter."
  ], "discover/153_2", "Catch a scholar in the act of writing", 0],
  ["65_8", "Luther in outline", "How much of this print could wear away before you stopped recognising Luther?", [
    "A thin line descends from the cap towards the ear. The cowl rises to meet it, leaving just a sliver of darkness between the two.",
    "Trace the single outline from forehead to lip. A fraction to either side and we’d have a different nose.",
    "In a full-face portrait the painter can make a nose project by changing the light on either side. Here a single line against the dark background gives us the bridge, tip and angle of the nostril.",
    "A print intended to travel could afford to lose a little detail. The outline of Luther’s head could remain recognisable even when a faint impression lost some of the modelling inside it.",
    "Cover everything inside the outline except the ear. Can you still see the turn of the neck under the hood?"
  ], "discover/25_2", "Follow the outline of Giovanna’s profile", 0],
  ["43_20", "A prickly plant for a portrait", "There are two tangles in this picture. One is considerably more comfortable to wear.", [
    "Dürer has let the ties of his red cap come tumbling down over one side of his head.",
    "A few of the ends curl back on themselves. Others have fallen across the hair in such a way that you could start on a strand of red and come out with a lock of gold.",
    "The dark strip of cloth on his shoulder is edged in red too. There the two lines run quite neatly together until a fold takes them out of sight.",
    "Down at the bottom of the picture the leaves branch and twist in much the same unruly fashion as the ends of the cap.",
    "You could run a comb through one of these tangles with a reasonable hope of success."
  ], "discover/43_21", "Compare the needlework in a later self-portrait", 0],
  ["43_21", "The making of Dürer’s shirt", "How much work went into this self-portrait before Dürer picked up a brush?", [
    "How would you get those dark strips on the left to lie flat over the curve of a shoulder?",
    "At the neck someone has gathered a prodigious amount of cloth into a very small space. Even the cord above the opening of the shirt turns out to be made of light and dark strands twisted together.",
    "The open neckline gives us a cross-section through the work of getting dressed. A fine edge lies against the skin, a fuller layer gathers beneath it and heavier cloth frames the whole arrangement.",
    "Dürer had a professional interest in the distinction between those surfaces. In showing how much labour he could afford to wear, he also showed how skilfully he could reproduce the work of other hands.",
    "Through the window a whole landscape occupies about as much room as one sleeve."
  ], "discover/43_22", "See what happens when Dürer faces us squarely", 0],
  ["43_27", "How much can you tell from a sideways glance?", "Someone just outside the frame is about to be interrupted. Or so it seems if you put a lectern there.", [
    "Give the speaker a difficult argument to make and the sitter looks ready to object. Replace the lectern with a book and he could be turning over a passage he’s just read.",
    "Or perhaps there’s a window and something has gone by.",
    "Cover the eyes and try those three little stories again. With only the set of the mouth and the tilt of the chin to go on, I find it harder to choose between them.",
    "A sideways glance leaves a portrait with a peculiar imbalance. The further eye has less room between the bridge of the nose and the edge of the face. A small change in the position of its pupil can alter the direction of both eyes together.",
    "How readily we furnish the rest of the room on the evidence of two tiny marks."
  ], "discover/44_3", "Give another scholar a room to work in", 0],
  ["43_30", "The missing hands", "How much of this man could you identify from his silhouette?", [
    "Cover his face. There’s still the cap, lopsided and soft, with a little flourish at the side. Below it the outline of the gown widens steadily until it threatens to run off both edges of the panel.",
    "Somewhere in that acreage of brown there ought to be a pair of hands. The great bulges at the elbows give a fair idea of where the arms go. Look closely at the point where the sleeves meet. Three fingertips have just escaped.",
    "Uncover his face. A few fine hairs have escaped over the forehead. There’s a delicate seam between his lips and enough light on the rims of his eyes to make you wonder if they’re watering.",
    "The painter has spent so little on the rest of the man that we can afford to spend a long time on his face."
  ], "discover/149_2", "Find clues on the back of a miniature", 0],
  ["148_1", "A cap in the middle of a sentence", "Try reading round the rim of this miniature while keeping the young duke upright.", [
    "His rank is spelt out on the left. Follow the letters upwards and you run straight into Henry’s cap.",
    "On the far side the writing heads downhill again.",
    "A second inscription runs straight across the blue. The head interrupts it too, but the two ends sit on a horizontal line. It takes much less effort to connect them.",
    "The two arrangements give the miniature different characters. Read around the edge and it has something of the formality of a medal. Read across the centre and we are face to face with a boy.",
    "Give the miniature a quarter turn in your imagination. The letters come obligingly upright. The duke, unfortunately, goes over on his side."
  ], "discover/155_2", "Read a painter’s name round another circle", 0],
  ["149_1", "An age without a name", "Someone went to the trouble of recording this young woman’s age. A name would have been handy.", [
    "On the blue to the left of her head a little circle sits above the letters. How much room is there for the last stroke over on the right?",
    "She was eighteen. The omission that frustrates us now might have seemed perfectly sensible to the first owner.",
    "If someone handed you a photograph of a close friend, you might well write the year on the back. Would you bother to add your friend’s name?",
    "The age does let us test suggestions. A proposed sitter must have been eighteen at a date consistent with the clothes, the painting technique and the history of the miniature.",
    "The date needs to come from somewhere else. Start by assuming we know her name, use her eighteenth birthday to date the portrait and we’ve proved precisely nothing.",
    "Meanwhile, there she is at eighteen. Perhaps her name was just too obvious to write down."
  ], "discover/149_2", "See the back of this miniature", 0],
  ["152_1", "Which would you paint first?", "The beard or the collar?", [
    "Enlarge the pointed end of the beard on our left until you can see the lines of the collar.",
    "With a brushful of white you could steer round every last hair.",
    "Paint over the ends and you’d have to come back with a fine brush to put them in again. Who could tell afterwards which way you’d done it?",
    "Move outwards until the little ring above the frame comes back into view. The face that filled your screen has become something a person could carry.",
    "At that smaller scale the few lines beneath the chin already suggest the shape of a collar. The face is clear enough to recognise before the clothes have acquired much colour."
  ], "discover/150_2", "Inspect a collar in full splendour", 0],
  ["153_2", "An interruption", "Call Guillaume Budé’s name while he’s writing. How much of him turns towards you?", [
    "Against the blue, the dark hat has a sharp corner sticking out on either side of the head. There’s a glimpse of white collar under the chin.",
    "Cover the face. The shoulders slope away on either side of the collar, the long slope on the right running almost to the bottom of the picture.",
    "The hands are still a pair, arranged quite comfortably on either side of the open book.",
    "Now uncover the face. It takes a remarkably small movement to make the difference between watching somebody at work and finding yourself rather in the way.",
    "Whatever you wanted to ask the royal librarian, now would be a good time.",
    "He’s kept his place twice over, with a finger and a pen."
  ], "discover/27_5", "Look over the shoulder of a reader", 0],
  ["154_1", "Which leaf belongs to the book?", "Which of the two portraits would you be better qualified to judge?", [
    "A good excuse for approaching Pierre Quthe might be to offer to mark his place. The page with the picture of a plant on it looks about to turn. A slip of paper would do.",
    "An apothecary might have quite a lot to tell us about that plant. To find out anything about his acquaintance with the painter we’d need to be able to read Latin.",
    "The inscription gives us a relationship that would be much harder to establish from the furnishings. In the Latin dedication François Clouet calls Quthe a friend.",
    "Which of the two friends would be quicker to spot a small error? Clouet in a drawing of Quthe’s face, or Quthe in a drawing of the plant?"
  ], "discover/20_5", "Sort living flowers from painted ones", 0],
  ["150_2", "How to fit a queen into a circle", "Elizabeth has just enough room for the top of her head. What has happened to her elbows?", [
    "The golden sleeves run straight out of the portrait. The forearms reappear at the bottom and the hands meet just before the edge can cut them off again.",
    "Try drawing in the missing elbows. They would stick out on either side of the disc. All that’s left of the space between arm and waist is a narrow slit of blue on each side.",
    "There’s a second, much smaller circle inside the first. The gold of her high collar comes up to meet her ears and a narrow band of jewels takes the curve over the top of her hair. Even without a crown, that face looks magnificently framed."
  ], "discover/150_1", "Compare another portrait of Elizabeth", 0],
  ["4_5", "The last tile before the gold", "In 1344 Siena’s municipal tax office acquired an Annunciation in which you can measure almost half a room.", [
    "Start with a pale tile at the bottom of Ambrogio Lorenzetti’s panel. The next row is a little shallower, the one beyond shallower still. Then the pavement gives out.",
    "The floor recedes towards a gold background. There is no line of skirting or back wall to tell us where the room ends.",
    "Gold leaf responds to the light in the room where the panel hangs. From one angle a patch glows. From another the same patch can look almost brown. The painted tiles keep their pattern through both changes.",
    "In a photograph we all see the gold from the same angle. Someone walking past the panel might see the furthest part of the room change with every step.",
    "A line between two tiles runs up to the folds of Mary’s robe and vanishes. It’s easy enough to see where it ought to come out again.",
    "We can make a fair guess at the distance from Gabriel to Mary. How far is it from either of them to the gold?"
  ], "discover/17_18", "Enter a room with a view beyond the tiles", 1],
  ["11_2", "Two red caps", "There are two men kneeling on the carpet. Only one has taken his hat off.", [
    "The man on the left has a remarkably bright red cap. The gold ring of his halo fits round it so neatly that at first sight the two might be parts of the same piece of headgear.",
    "Across the way the other man is holding his hat in front of him. Now we can see just how short the hair is at the back of his head. A row of little curls comes down over the edge of the gold.",
    "Fra Angelico has given Cosmas and Damian excellent places from which to see the child. You’d have to come round to our side to see what each had done with his hat."
  ], "discover/27_2", "See the mother holding her grown son", 1],
  ["13_6", "Directions for a late arrival", "Where in this crowded church is Mass being said?", [
    "There’s a baptism in progress on the left and a deathbed on the right. Both are easier to find.",
    "Peer past the upright of the cross to find the priest at the altar, far back in the middle panel.",
    "At Mass the priest raises the consecrated bread. In the painting that small pale object and the body on the cross appear along much the same line of sight.",
    "For the worshippers the connection between them was central to the sacrament. The scale of the cross makes the connection visible even from a position far behind the people standing closest to the altar.",
    "Down below, the congregation seems to be getting on with a lifetime’s business from birth to death.",
    "Look how the church continues across the joins between panels. For much of our journey we’ve walked straight through the carpenter’s divisions."
  ], "discover/10_7", "Stand below another cross in a church", 1],
  ["26_2", "The length of a church", "How much of this Milanese church could you measure from the street?", [
    "The façade offers three possible ways in. Only the open door in the middle gives us a chance of seeing how far the church goes back.",
    "Above the door you can pick out the edges of individual blocks of stone. Just inside, the light fails. The shadows are so deep that it’s hard to tell even where the floor begins.",
    "The façade of Santa Maria presso San Satiro dates from the nineteenth century. The reason to make a special trip here lies behind the altar.",
    "In the fifteenth century Bramante had very little room there. He used perspective to make a shallow recess look like a long continuation of the church, with a vaulted ceiling stretching into the distance.",
    "It’s hard enough to judge the length of this church from the street. Walk in for a better view and you’re likely to overestimate it."
  ], "discover/26_1", "Walk round a very different church by Bramante", 1],
  ["27_3", "Which way up is the ceiling?", "Turn the photograph until everyone sitting along one wall is upright. What have you done to the people opposite?", [
    "At the two short ends there are still people sitting sideways. Even a quarter turn only transfers the difficulty to somebody else.",
    "The Vatican plan shows where the painted seats lie in relation to the walls.",
    "The scenes along the centre of the ceiling change direction too. The long sides of the room provide a steady guide to the arrangement, even as individual figures turn.",
    "The curved surface of the vault changes the experience again. The great seated prophets and sibyls occupy the transition between wall and ceiling. From below they seem to sit above us on the sides of a building.",
    "A photograph that spreads both sides out on a flat page trades that experience for something useful. We can compare figures facing each other across the chapel without moving our heads.",
    "In the chapel the seated figures have a floor in common. It’s the one under your feet."
  ], "discover/27_5", "Move close enough to see one reader’s book", 1],
  ["33_13", "Serving the Last Supper", "A meal for thirteen has kept half the room on its feet.", [
    "A man in dark clothes has his back to us. The strip of white tablecloth that runs away into the distance almost disappears behind his elbow.",
    "The floor on his side of the table has been laid out in neat squares. Try finding a whole one. The people serving supper have taken up most of them.",
    "Tintoretto painted the scene for the right side of the sanctuary at San Giorgio Maggiore in Venice. Someone looking towards the high altar would meet the canvas at an angle.",
    "Seen from the side, a procession of people carrying things is an excellent way to tell how far a room goes back. At the front a single helper takes up the whole height of the table and more.",
    "By the far end a head has dwindled to a few dabs of paint. One of the pleasures of looking at a picture this size must be the distance you can travel while supper is still hot."
  ], "discover/22_100", "Move round to the long side of Leonardo’s table", 1],
  ["81_1", "Is that a table or a tray?", "The meal has arrived. Has anyone put it down yet?", [
    "In the middle of the picture, follow a stripe on the cloth under the plates until it turns over the edge.",
    "A hand comes close to the plates. Just below, a woman’s head seems almost to support the meal.",
    "We can see the meal far more clearly than what’s supporting it.",
    "The scene is the birth of Mary. Food for the mother and water for the baby have to arrive in the room together. Several people have their hands occupied carrying or offering things.",
    "A tray would make this a moment in the delivery of a meal. A table would suggest that the room has already been arranged for it. The distinction changes how long we expect the women to stay.",
    "We can see exactly where the cloth bends. As for what’s underneath, a table could hide its legs very nicely in this crowd."
  ], "discover/5_9", "Look through to the visitors waiting outside", 1],
  ["154_2", "Getting the bath ready", "Start at the far wall. How many people would have to move to let a full vessel through?", [
    "Right up at the top of the picture a red curtain has been tucked out of the way. There is just room under it for a woman at the far end of the room to attend to a vessel.",
    "She may be getting hot water ready. Whether she can reach the bath before it cools is another matter.",
    "The curtain on our right hangs almost to the bather’s elbow. Let the other one fall to the same length and it would come down right in front of a woman nursing a child.",
    "In fact almost everybody whose help the bather might want would be left on the other side of the curtains. We’re on the inside with her. It seems a little late to think of drawing the curtains."
  ], "discover/25_1", "Follow the water into another busy household", 1],
  ["161_2", "The brightest thing in the room", "An angel has come to visit Mary. Why do we keep looking over their heads?", [
    "Make the picture small enough for the shadows to run together. A white sleeve and a red dress still stand out.",
    "That’s enough to see two people kneeling. Above them, one bright rectangle seems to demand just as much attention.",
    "Put a fingertip over that bright patch. How much more room do the figures below seem to have for their conversation?",
    "In a larger view the bright rectangle resolves into buildings beyond the room. Other small patches of light higher up belong to pictures hanging inside it.",
    "A window and a picture share much the same outline in a dark room. One opens the wall to the world outside. The other brings a separate scene into the story of the Annunciation.",
    "A little window can compete quite successfully with an angel."
  ], "discover/12_4", "Follow a visitor through a high window", 1],
  ["168_1", "The other half of the fireplace", "How much of this ruined fireplace could you draw from memory?", [
    "Give yourself a head start. Take the line down the middle of the plasterwork and fold the picture along it. On the left a loop of ornament curls out and comes back on itself. A narrow upright hangs alongside it. Much of the missing right side would fit quite comfortably into that pattern.",
    "There’s even a scrap of the right edge left to check your drawing against.",
    "At the top you run into trouble. The little stag has put its head to one side. A perfectly faithful copy of half the decoration could leave you with a very unusual animal."
  ], "discover/167_2", "Compare a house that kept its windows", 1],
  ["168_2", "Furnishing a forest", "How much furniture could you put in here before you began to lose the view?", [
    "Try a high-backed chair against the wall. Add somebody sitting in it, a table and a servant standing behind. You could crowd the chamber with people and still see the hunt.",
    "The National Trust places Diana and her court on the north wall. The figures share a stretch of woodland that runs well above the heads of the real company below.",
    "By the window at the left something rather delightful happens. The trees go round the corner. A painting of a wood on the wall would have given a visitor a view into it. With trees on several sides, the visitor gets the clearing."
  ], "discover/15_7", "Step onto the ground in a painted forest", 1],
  ["24_3", "Can you recognise a man by the way he stands?", "Cover the heads. Who looks most sure of himself now?", [
    "The second man from the left has his feet well over to one side. Follow the line of his body up from his ankles. By the time you reach his shoulder you’re nearly at the long upright staff of the next man along.",
    "Now go to the opposite end of the company. The last two men stand so close together that for a moment you might put the wrong feet under the wrong head.",
    "Notice how much elbow room each of these distinguished men has been allowed. A weapon or a sweep of cloak can claim as much space as a body.",
    "These figures look down on a room where Perugia’s money changers received the public. Benches and a tribunal occupied space below the paintings. The standing men belonged to the company a visitor met on official business.",
    "A posture that looks cautious in isolation might read as prudence in that setting. The purpose of a room can influence the character we give to a painted stranger.",
    "Give the men back their faces. Does the man with the firmest footing still look the most confident?"
  ], "discover/158_1", "Rearrange a gathering by following the knees", 1],
  ["48_3", "A place for wings", "Where do you put your wings when you kneel down indoors?", [
    "The two angels in the left corner have managed it beautifully. Their bodies take up very little room. Their wings fill almost the entire space between the wooden post and the edge of the opening.",
    "From the floor up, follow the change in colour. Dark patterned cloth gives way to white and pink, the feathers deepen towards their tips, and behind them the building is so dark that it’s hard to tell where the wings end.",
    "A tumble of dark red and almost black feathers fills the gap between Mary and Joseph. The two smaller angels on the far side of the baby have just as much trouble fitting their wings in as the larger ones."
  ], "discover/12_1", "Mind the shoes on the way into the Arnolfini Portrait", 1],
  ["70_2", "A building on stilts", "How far down the riverbank have the people of Heidelberg dared to build?", [
    "Come along the bank from the right. The first long roof has two tiny openings in it, each with a sharp slanting edge. Below them the wall is almost blank.",
    "It seems to stop a whole storey too soon. A few thin posts and sloping timbers take the weight of the building down to the water.",
    "Try following one of the uprights into the river. A few little dark strokes immediately underneath it could be more timber. Move along the bank to the arched doorway. Below it the pen has left two dashes and a tiny patch of shadow. Enough for a reflection."
  ], "discover/22_6", "Count the lines in a distant field", 2],
  ["42_12", "Measuring a ship with an oar", "For a sense of the size of the ships at anchor, start with the rowers at the bottom left.", [
    "Their oars cut diagonally across the horizontal marks on the water. Whatever the size of this print on your screen, an oar still has to be a length a person can handle.",
    "A little further right, a boat almost disappears against the ripples beside the nearest ship. Enlarge the stern until you can separate the two hulls.",
    "How many lengths of that little boat would it take to reach the deck? Even at the crest of a wave the crew would have a climb ahead of them.",
    "Try the same trick with a ship further out and the reckoning goes awry. We need the two vessels close alongside each other to judge their relative size."
  ], "discover/28_4", "See how little room a catch can leave in a boat", 2],
  ["42_11", "How high is the mountain?", "The little building on the ridge at the top right looks an excellent place from which to survey the valley.", [
    "The trouble is getting there. A road winds past the rocks on our side of the valley, only to disappear into the trees.",
    "We can see over the trees in the distance. The ones nearest us rise so high that the biggest of them could almost reach the ridge.",
    "Come down that tree to the bottom right corner. A woman has found a place to spend her days among the rocks.",
    "The title identifies her as the penitent Magdalene. What sort of view of this tremendous landscape could she possibly have from down there?"
  ], "discover/18_8", "See what Saint Francis has made of his retreat", 2],
  ["43_9", "Why has the hunt stopped?", "Ask a hound and a huntsman why they’ve stopped and you might get very different answers.", [
    "One dog stretches across the foreground, head still raised. Its companions face so many ways that the direction of the chase is anybody’s guess.",
    "Another sits upright with its back to us. Just above it, beyond the horse’s saddle, a stag stands among the trees. A small crucifix rises between its antlers.",
    "On the left Eustace kneels facing the stag, with both hands raised. The cross explains why he has stopped.",
    "The hunt has also reversed the direction of attention. A rider with a pack of dogs ought to be able to send the stag running. Here the stag stands high and still while the hunter has got down on his knees.",
    "The unoccupied saddle marks the change. We can see exactly where Eustace was a few moments before the encounter.",
    "Between the stag’s antlers Eustace has seen enough to change his life. Down in the grass the dogs are still waiting for the signal to start again."
  ], "discover/15_7", "Send the dogs back into the trees", 2],
  ["43_10", "A knight in a narrow lane", "What’s the turning circle of a lance?", [
    "The shaft runs out of the picture at the upper right. We have to allow for a length of weapon we can’t even see.",
    "Follow it back through the branches to the rider’s hand.",
    "A horse can bend its neck and adjust its footing from one step to the next. A long straight shaft has to turn all at once. A small movement at the rider’s hand describes a much wider arc at the tip.",
    "Down by the horse’s feet the dog can turn in an instant and get under almost anything.",
    "Which of the three has the easiest journey to the distant buildings? My money’s on the dog."
  ], "discover/44_7", "Find out what armour leaves exposed", 2],
  ["43_29", "What are the travellers missing behind them?", "Hide the sky. How much of a hurry would you say these people were in?", [
    "Lot looks down the road ahead. One daughter balances a great blue bundle on her head.",
    "The other carries a box and what look like provisions on a stick.",
    "Uncover the sky. At the foot of those great columns of smoke are a few small patches of colour. A city has become a narrow strip of land.",
    "In Genesis the family is warned to flee without looking back. Lot’s wife disobeys and becomes a pillar of salt. The direction in which these travellers look is a matter of survival.",
    "Dürer gives the spectator a freedom denied to the people on the road. We can keep returning to the burning city, looking for the very thing they have been told to put behind them.",
    "Now try keeping your own eyes on the road."
  ], "discover/29_3", "Wait for another sky to break open", 2],
  ["18_10", "How do you get onto this terrace?", "A man in brown appears to have joined the children on the terrace. Try finding his feet.", [
    "The white balustrade cuts across his body at just the height to make the question difficult.",
    "Now try his elbows. How much of him is actually on the terrace?",
    "The low rail lets us see the landscape right across the terrace. It also separates people who seem at first to belong to one gathering. An arm resting on the stone can put a body firmly on the far side.",
    "Suppose one of the children wanted to take him by the hand. Where would they have to go to get round that rail?"
  ], "discover/5_9", "Try entering a room through its missing wall", 2],
  ["1_3", "Twice in one night", "How many babies can you find in Duccio’s Nativity?", [
    "The easiest one to spot lies high up in the dark shelter, tucked up tightly in pale bands of cloth. The ox and the ass can get their noses quite close to him.",
    "Lower down there’s a second little head. Two women have taken charge of this baby. He sits upright in a red bath, with a hand under one arm to steady him.",
    "How did he get there? It helps to know that Duccio is quite happy to give the same person two appearances in one picture. We do something similar whenever we arrange photographs of a new arrival side by side.",
    "One small difference. Here you can take in everything that happened that night without ever leaving the hillside."
  ], "discover/3_1", "See how a line of gold joins two separated figures", 2],
  ["14_1", "The night watch", "Who would have seen the guards asleep?", [
    "The four men have made it through the night without anyone sounding the alarm. A white flag with a red cross now flies above their heads. There’s just one person in the picture who seems to be taking any interest in us.",
    "Piero painted this Resurrection for the civic palace at Sansepolcro. The name of the town means Holy Sepulchre. A visitor arriving on public business would have recognised in the picture the very tomb that gave the town its name.",
    "There’s a joke here at the expense of anybody charged with looking after the place. The men on duty have managed to sleep through the single most important event in its history.",
    "Christ, meanwhile, is looking straight at you."
  ], "discover/16_2", "Meet three more sleepers in dangerous country", 2],
  ["49_2", "An offer from the baby", "The baby has a spoon. Where is he going to put it?", [
    "The child has chosen a precarious position for someone about to offer us a spoonful. His bare feet have barely come to rest on a steep slope of dark cloth.",
    "Most of his weight must be coming down on the hand that reaches round his middle.",
    "His mother has opened her dress to feed him. He has stretched out his free hand until it comes to rest on her sleeve.",
    "We used to be at a very convenient distance for a portrait of a mother and son. Now there is the question of how far we are prepared to lean in.",
    "Usually it’s the child who sits waiting with an open mouth. Here, with his little spoon held out towards us, he has the advantage."
  ], "discover/47_1", "See what a pin does to fine linen", 2],
  ["67_2", "Losing sight of Paul", "Somewhere ahead of us a man’s life has just changed. It’s much easier to see the horse.", [
    "Beyond the horse there are still the armed men to see past, and behind them a wall of bare rock.",
    "The title promises a conversion. So far the experience is more like arriving late at the scene of an accident.",
    "In the story told in Acts, a light from heaven interrupts the journey of Saul, later known as Paul, to Damascus. His companions experience the interruption without understanding it in quite the way he does.",
    "Suppose the crowd parted and we had a perfect view. We might see a fallen rider and the light that brought him down. How would we know what he now believed?"
  ], "discover/19_4", "Look down into the streets of Memling’s Jerusalem", 2],
  ["82_1", "What woke the shepherd?", "The shepherd is awake from the waist up.", [
    "One hand comes up against a shaft of light. The other is still planted on the rock by his stick. His legs lie stretched out along the hillside.",
    "Behind him a second figure curls over, arms drawn up around the head. The two men give us a sense of how suddenly the light has broken in on them.",
    "The shepherds are hearing the news of Christ’s birth.",
    "The crop matters here. The scene belongs to the frescoes of the Baroncelli Chapel in Santa Croce, Florence. Our view cuts across the hillside and concentrates on the people receiving the message.",
    "A raised hand can mean several things on its own. With the brightest part of the light falling behind the fingers it becomes possible to feel the need to shield one’s eyes.",
    "Down at the left the dog has raised its nose. Some of the sheep are still waiting for the news."
  ], "discover/2_7", "Watch a whole sky fill with angels", 2],
  ["5_4", "Taking Christ down from the cross", "At what point can the man on the ladder let go?", [
    "Pietro Lorenzetti has caught the moment when the weight of Christ’s body is passing from the cross to the people below.",
    "A hand at the wrist can guide an arm. It takes shoulders and bent backs to support a chest.",
    "One man gets a shoulder under an arm. Someone further down must be ready to take the legs.",
    "And the man leaning out from the ladder has a second body to look after. How much of his own weight can he safely put on that narrow rung?"
  ], "discover/13_1", "Watch a second body begin to fall", 3],
  ["8_7", "Can bronze flinch?", "A row of straight columns makes the smallest movement of Christ’s back visible.", [
    "Start at his feet and run a line up parallel to the nearest column. How far have his hips shifted to the side by the time you reach his waist?",
    "It takes very little movement to make you wince.",
    "This small relief belongs to a door with twenty-eight panels. The lobed outline repeats from one scene to the next. A visitor can recognise the shape of the frame long before making out the people inside it.",
    "Against that regular outline even a slight bend in Christ’s body stands out.",
    "On either side a man has room to stand with his legs apart and to turn at the waist. Give the central figure the same easy breadth of stance.",
    "The two men swinging their arms can choose which way to move. The third has that choice made for him."
  ], "discover/165_4", "See four living columns shift their weight", 3],
  ["11_13", "Three pieces of sky", "Fra Angelico inherited a problem before he put a brush to this altarpiece.", [
    "The frame was already there. Three arches cut into the space above the cross. How high could he take a ladder before somebody hit an arch?",
    "The curve of the central arch encloses the top of the cross. On either side, blue sky and the tips of trees fill the spaces where another painter might have placed separate scenes.",
    "Fra Angelico has given the middle arch to the work of getting Christ down. In the outer two most of the space goes to people who can do little but stand and watch.",
    "The Strozzi family commissioned the altarpiece for the sacristy of Santa Trinita in Florence, where Palla Strozzi’s father was buried. The work of bringing a body down for burial had a particular place in that room.",
    "The spectators at the sides give us possible positions among the mourners. From either side we have a clear view of the hands supporting Christ.",
    "Down at the feet of the helpers and spectators a strip of green runs from one end to the other. Three pieces of sky, one stretch of earth."
  ], "discover/5_4", "Try lowering the same body in much less space", 3],
  ["20_2", "A place at Mary’s bedside", "For such a crowded room it must be a lonely business keeping watch here.", [
    "There is a face just clear of the bedclothes over on the right. I can make out the eyes and the black cap. The man has all but hidden his mouth behind a pair of hands.",
    "At the foot of the bed, a little way up the left edge of the picture, a face looks straight out. There’s a world of difference between being close enough to feel the bed move and standing where a stranger can catch your eye.",
    "Two more heads come together just behind Mary’s shoulder. One of the men has his hands full. His neighbour has barely been able to get his fingertips over the headboard.",
    "It is difficult to work out where all these individuals could possibly be standing. On our side of the bed the painter has had to find room for knees and feet as well.",
    "High above them there is a second gathering. Here the figures have managed to get their heads close together without the slightest danger of disturbing Mary.",
    "The one person who seems to have an uninterrupted view of the company overhead is the woman on her back."
  ], "discover/2_7", "Try finding a place among Giotto’s mourners", 3],
  ["24_4", "A battle planned on paper", "Isabella d’Este knew exactly who was supposed to be fighting whom. See how far you get without her instructions.", [
    "Start well above the heads of the combatants, in the open sky. A little figure has ventured out into the gap between two trees.",
    "On the hill to the right another skirmish seems to be in progress. The people up there have the advantage of a slope. You can see one company quite clearly above the heads of the next.",
    "Down here on the level everybody wants the same few feet of ground. For all the care Isabella d’Este took in specifying the contest between Love and Chastity, how would you know who was winning?",
    "Two tall trees stand at a civil distance from one another. Their branches scarcely interrupt the view of the hills beyond the battle.",
    "It’s a curiously peaceful place for Love and Chastity to have it out."
  ], "discover/17_12", "Follow a different pursuit across Botticelli’s garden", 3],
  ["26_3", "Two sorts of water", "There’s water on the far side of the window and a little on Christ’s cheek.", [
    "The long-stemmed vessel on the ledge seems perilously close to Christ’s shoulder.",
    "Close enough to knock it over?",
    "The Brera draws attention to the tears on Christ’s face. They are difficult to pick out in a small reproduction. A drop is most easily seen where it changes the way the light falls on the skin.",
    "It’s a short trip across the painted surface from a bead of moisture on a cheek to the far shore. Think how far your eye would have to refocus to make it in life.",
    "Cover the opening completely. The air seems to go out of the picture. Even the little stretch of skin between the neck and shoulder feels more tightly confined.",
    "Uncover the strip of sky first. How little of the view do you need to restore a sense of distance?"
  ], "discover/18_10", "Step out onto a terrace overlooking another stretch of water", 3],
  ["140_3", "An objection from Peter", "Peter’s hand is protesting. His foot seems to have agreed.", [
    "Two hands go up between the faces. Each man has extended a forefinger. Peter’s is almost touching his own forehead.",
    "It’s an odd place to point in an argument about feet. But for anyone who knew the story, that finger would have been a useful clue to how far the argument had got.",
    "In John’s Gospel Peter refuses to let his master do a servant’s job. When Jesus tells him what refusal would cost him, Peter goes to the opposite extreme. Wash my hands and head as well, he says.",
    "That finger might be raised in protest. It might equally well be showing Jesus where to wash next."
  ], "discover/3_6", "See another dispute conducted almost entirely with hands", 3],
  ["157_3", "Whose hand is that near the blind man’s face?", "Begin with the shoulders. Starting at the fingertips can land you on the wrong side of the street.", [
    "On the left Christ bends towards the kneeling man. From the right another arm reaches across the paving.",
    "The hand stops well short. For a moment it seems to be helping with the cure.",
    "Behind this little knot of hands a generous avenue opens between the buildings. How much easier it is to place the people at the far end.",
    "Try it again from the shoulders. The confusion lasts only a second or two, long enough to catch yourself in the act of making sense of what you see."
  ], "discover/43_23", "Untangle a dispute in a forest of fingers", 3],
  ["162_2", "An interruption in the reading", "Clare, Agnes and Colette have a visitor. Can you see where they’ve put their books?", [
    "There’s a little wedge of pale ground between the angel and the three women. Low down in the gap, almost lost among the folds of the dark habits, a page stands up on end.",
    "The book is open. The leaves on one side have settled flat and on the other they still stand apart. The woman nearest it has lifted both hands.",
    "There’s another volume, closed this time, among the flowers in the foreground. A thin pale line marks the edges of the pages. The upper cover disappears into a deep shadow.",
    "The angel has come down so close to it that the long white hem of the robe seems to have caught on the corner of the cover."
  ], "discover/3_1", "Follow a message towards a single listener", 3],
  ["43_23", "Keeping count in the Temple", "Who has the boy’s attention? There’s a very lively argument going on just beneath his chin.", [
    "The man on the left has the advantage of a little written reminder. It’s fastened high up on his head, where everybody but its owner can read it.",
    "Two men behind him have their heads together over a book. The one at the very back of the picture can barely get his nose over the page.",
    "At the opposite edge a man in a white cap has left his mouth open. Below his chin a long finger points across the boy’s dark gown towards the man with the writing on his head.",
    "The boy’s eyes are down. Whatever is being said just now, the business of keeping count on his fingers takes a considerable part of his attention.",
    "You can hear a question without looking up. It would be much harder, from where the boy is standing, to tell who had asked it."
  ], "discover/27_4", "Measure the distance between two much quieter fingers", 3],
  ["163_2", "Who has room to move at the tomb?", "There’s a sword in the way of the mourners.", [
    "At the foot of the tomb a man bends over the pale rim, his sleeve almost touching Christ’s legs. Watch what would happen behind him if he turned to take more of the weight.",
    "A sword hangs at his belt, the hilt projecting behind him.",
    "The Lisbon catalogue identifies the man at Christ’s head as Joseph of Arimathea. In the Gospel account he obtains permission to take the body away for burial.",
    "Notice the faces just above the heads of the bearers. Some of the people best placed to see what needs doing have almost no room to help.",
    "One woman has found room for an immense gesture. Both arms go straight up."
  ], "discover/27_2", "See the same weight resting on a single lap", 3],
  ["65_9", "Two coats of arms in a tree", "Above the heads of three goddesses, two little shields command a remarkably good patch of sky.", [
    "The shields hang side by side, very decently spaced, with a clear interval between them. Nobody trying to identify one of them is likely to pick up part of the other by mistake.",
    "Down in the wood the easiest way to find the horse is to begin with its tail. By the time you get to its ears you’re in the thick of the crowd.",
    "In the middle of the picture two men in armour have managed to get their faces within inches of each other. A little further over one of the women has leant in to join them.",
    "The woman at the far right has had to take her place almost up against the edge of the woodcut.",
    "A viewer at the Saxon court might have known at a glance whose shields these were. Down below, Paris still has to choose between three goddesses."
  ], "discover/43_17", "See how much of a story a coat of arms can carry", 3],
  ["137_2", "Too close for comfort", "The princess has survived the dragon. How far is she from the point of George’s sword?", [
    "It’s the direction of the blade that worries me.",
    "The joins in the paving give us a way of estimating how far back she is.",
    "The printer had another way to keep the two apart. One woodblock could supply the outlines and a second a field of colour. Cutting away part of the second block let the paper supply a highlight.",
    "A pale gap between two dark edges can therefore do two jobs. It catches the light and gives the princess a little breathing space.",
    "Ask the horse to take a single step. The paving that helped us judge the distance to the kneeling princess will also tell us where a hoof might come down."
  ], "discover/23_4", "Look up at another heavily armed horseman", 3],
  ["6_10", "Six prophets, one monument", "One prophet has something to read. Another has something for us to read.", [
    "The man on the left has a very comfortable arrangement. His book is open at about the height of his elbows and he has only to lower his eyes to consult it.",
    "A much longer piece of writing hangs down beside Zechariah’s left leg. The last line is somewhere in the neighbourhood of his ankles.",
    "Imagine trying to read it from where he stands. He’d have to lean right over the edge of his little platform to see the side with the writing on it.",
    "The best place to read it is down here with us. The lettering is the right way up and Zechariah has been good enough to hold it well clear of his robes."
  ], "discover/6_11", "Walk round to give King David his turn", 4],
  ["6_11", "A pair of angels for David", "The smaller his neighbours, the taller the king seems to grow.", [
    "Two little figures have turned up above David’s head. There is just space between them for a crown.",
    "Both have wings. The open feathers meet in the middle and make a remarkably good roof for the king.",
    "Follow the tall slender supports on either side of David. They go up past his arms and finish in a burst of foliage at the level of his shoulders. An angel balances on each.",
    "It’s the change of scale I like. At the height of David’s chin we have already reached the hems of two more garments.",
    "Seen from down here the king looks quite capable of carrying both angels on his shoulders. He can leave that job to the two little columns."
  ], "discover/6_12", "Move round the corner to overhear two neighbours", 4],
  ["6_12", "Can two statues talk round a corner?", "Stand directly in front of the little column. For a moment Daniel and Isaiah seem to be on speaking terms.", [
    "If Daniel wants to attract his neighbour’s attention he has an excellent means of doing it. His index finger has already come to rest on the very beginning of a passage of writing.",
    "You could read the first line from quite a distance. Two big letters have the whole width of the scroll to themselves.",
    "Isaiah has the means of replying. The writing on his side is so much smaller that it looks as if he has a good deal more to say.",
    "The end of one scroll rolls neatly back on itself. The other has put out a long point, almost level with the toes of the man who is holding it.",
    "I wonder how long you could keep two strips of paper in those positions on a windy day."
  ], "discover/6_14", "Look up above the prophets to an angel wiping an eye", 4],
  ["8_4", "Adam at both ends of the garden", "How long does it take to cross this garden?", [
    "On the left Adam is still on the ground, receiving life. On the right he’s already leaving with Eve. Between the two appearances there’s no border to mark the passage of time.",
    "The ground runs continuously from one episode to the next. A trunk interrupts the view, a body turns and a familiar figure appears again in a different pose.",
    "Look up at the leaves. Deep cuts produce dark patches that can separate two incidents as effectively as a line drawn between them.",
    "This is a replica of one of the ten main panels on Ghiberti’s later doors for the Baptistery in Florence. Each offered a broad field in which several events could share a setting.",
    "As the bronze projects further towards us, a figure catches more light and casts a deeper shadow. Changes in relief can bring one moment forward while another recedes into the garden.",
    "We’ve crossed a patch of ground and lived through the whole of Adam’s time in Eden. The trees have done the work that a row of separate frames might do elsewhere."
  ], "discover/10_5", "Discover a different reason for seeing Adam twice", 4],
  ["15_1", "Two views of John Hawkwood", "Stand beneath an equestrian statue and what do you get a good view of?", [
    "Uccello gives us the underside of a projecting base. We can judge how far it sticks out over our heads.",
    "Above the ledge something odd happens. We see horse and rider in profile, as though somebody had hoisted us up to their level.",
    "The captain is John Hawkwood, an English soldier who commanded troops for Florence. Uccello’s memorial in the cathedral has much of the authority of an equestrian statue, including the impossible amount of weight apparently resting on that ledge.",
    "A real bronze horse seen from underneath would present a spectator with a great deal of belly.",
    "The ledge is paint too. On a perfectly flat wall Uccello has given us the height of the monument and the view from a very tall ladder."
  ], "discover/23_4", "Compare a bronze horse with a little more room", 4],
  ["139_1", "A seat less than a hand deep", "How much wood would you need to get from the back of a bishop’s chair to the front of his knee?", [
    "Allow a little extra for the robe. It comes forward over the lap in heavy folds before dropping across the knee nearest us.",
    "From back to front the whole carving measures 14.9 centimetres. Many of us could cover that with one hand.",
    "A drawing can suggest a hollow with a stroke of charcoal. To make a dark line across a carved robe that will stay dark as the light changes, the carver can cut a narrow channel and leave one edge projecting over it.",
    "That small overhang is enough to keep a shadow in place. A succession of such cuts can suggest layers of thick material.",
    "Across his lap the ridges of cloth cast shadows on the folds below them. The nearest knee catches the light, while the back of the seat almost disappears into shadow.",
    "Take away the shadow under a single fold and the bishop loses a little of his lap."
  ], "discover/165_4", "Measure four enormous figures against a doorway", 4],
  ["142_1", "How old is the man inside the hood?", "Cover the two little points of beard with a fingertip. How many years have you taken off him?", [
    "At the bottom of the opening the beard spills over the edge of the hood.",
    "The figure measures only 12.7 centimetres across and is deeper than it is wide. From the side the projection of the hood becomes a large part of the shape of the head.",
    "Seen from the front, its edge acts like a frame round a miniature portrait. A slight change in our position can let the stone hide the very detail we were using to estimate his age.",
    "Only one other part of his body tells us much about the man under all that cloth.",
    "His hand rests against his chest. With that slight pressure the sculptor gives the robe a body to hang from."
  ], "discover/142_2", "See what a turn of the head does to a cloak", 4],
  ["164_1", "Can you count floors by counting windows?", "The Louvre offers several good places to stand and watch the company arrive. Some of them are occupied.", [
    "Take the row of tall windows above the arches. At this distance the spaces between them look remarkably generous.",
    "Beside the window over the middle door there’s even room for a person to stand in a little recess. Across the window there’s another. Both are made of stone.",
    "The windows of the Lescot wing have two sets of people to please. Someone indoors wants daylight at a useful height. Someone across the courtyard wants the whole front to make sense.",
    "The short openings high up can be read as part of the decoration crowning the larger windows below. A person using the room behind them would give a different account of where the floor begins.",
    "For a measure of the importance of the entrance, find a person in the courtyard. Now look at the height of the stonework devoted to getting them through the door."
  ], "discover/164_2", "Go inside and try counting the stairs", 4],
  ["164_2", "A stairway picked out in light", "Where will you go when you reach the top?", [
    "There are two sources of light at the landing. One is a great bright rectangle. The other, on the right, is scarcely bigger than a postage stamp.",
    "The small one is a good deal nearer the point at which somebody coming up the stairs will have to make a decision. Which way next?",
    "A straight flight asks for a long, uninterrupted piece of a building. In return it gives someone starting at the bottom a view of a destination. A turning stair can conceal even the next few steps.",
    "The arch at the end of the vault appears perfectly happy to let us carry straight on. The wall below it would bring us up short.",
    "With the little light on the right to guide us I’d be inclined to go that way."
  ], "discover/164_1", "Count the floors from the courtyard", 4],
  ["165_3", "A fountain on the corner", "The view through the arches was once quite impossible. The fountain stood on a street corner.", [
    "The photographer has taken up a position with the corner pointing straight at us. From here the fountain seems to have a flight of stairs built for a single foot.",
    "It runs down the middle, just where two sets of curved steps meet. At first sight it looks rather as though the stone has begun to drip.",
    "With the fountain dry we can pick out little projecting ledges, each one just wide enough to deliver the water to the next.",
    "At the very top two triangular gables come together. Each offers somebody in the square a perfectly good reason to think that they’re looking at the front of the fountain.",
    "To see the rest of the stonework a Parisian used to have to turn the corner. Today the corner itself is a good place to stand."
  ], "discover/26_1", "Take a circular route through a very tight courtyard", 4],
  ["167_1", "Is there another house on the roof?", "How many times can you reach the roof of Wollaton Hall and still have another storey to go?", [
    "Look up the middle of the building for the two figures on the balustrade.",
    "Stop there and you have a respectable skyline. Above the heads of the two figures rises what looks like another house.",
    "The great block in the middle contains a room with a view. Its height also solves a problem a long way below.",
    "How do you get daylight into a hall buried deep inside a house? Bring it in over the surrounding roofs.",
    "The corner towers each have a convincing roof of their own. It takes those long lines of windows across the front to persuade us we’re looking at a single house."
  ], "discover/167_2", "Compare the long glass front of Hardwick", 4],
  ["167_3", "A house made of windows", "How many floors would you allow the house on the skyline?", [
    "Set aside the little rooms up on the roof of Hardwick New Hall. On the main front of the house the highest row of windows is the tallest. Come down one level and the windows are shorter. At the bottom they look almost squat.",
    "Imagine carrying a load of furniture up to those great windows. The rooms that could accommodate the largest and most cumbersome pieces appear to be the very ones that would take the most effort to reach.",
    "There’s a handy way to check the scale. In the nearer wall of Hardwick Old Hall, where the photographer is standing, look for the stone bars dividing the window openings. Now count how many such divisions it took to fill a single expanse of glass across the way."
  ], "discover/168_1", "Examine the fireplace in the ruined house", 4],
  ["173_4", "The weight of a soul", "Before deciding which pan hangs lower, make sure you can see both of them.", [
    "One stands out against the blue. To find the other, start at Michael’s raised hand and follow the bar across the pale folds of his robe.",
    "The base of the relief gives us a level line for comparison. The bottom of the outer pan comes close to that line, while a wider strip of pale drapery shows beneath the inner pan.",
    "The small figures in the pans are souls. Michael’s balance belongs to the imagery of the Last Judgement, when the fate of each person is decided. A movement of a few centimetres has consequences out of all proportion to its size.",
    "The pan against blue hangs lower. I’d have picked it as the heavier one almost at once, simply because the little figure inside it is so much easier to see.",
    "The straight edge below gives us a way of checking that first impression. What could we use if the photographer had left it out?"
  ], "discover/50_2", "Try weighing something when the whole counter tilts", 4],
  ["138_3", "Where would you put your lips?", "Somebody has gone to a great deal of trouble to leave one part of this astonishing object quite plain.", [
    "There are plump ovals round the bowls, little scallops tucked in below them and two stems so busy with curls you might be glad to get your fingers round them at all.",
    "Across the middle runs a smooth band with just a small mark on it.",
    "The Met calls this a double goblet. Separate the two cups and each should have a smooth rim to drink from.",
    "I like to imagine the customer running a finger down the print, choosing which bits of the pattern would be worth paying for.",
    "A drinker testing the workmanship could begin with the bit where the decoration stops."
  ], "discover/135_3", "Untangle a second piece of elaborate metalwork", 5],
  ["136_3", "Teeth and hooves", "How close can two horses get before one of them has to move?", [
    "One great rump on the left has a magnificent tail flying out behind it. Follow the horse round to the right. It has its nose in the mane of a neighbour. A glint of white just above the hair looks ominously like teeth.",
    "Now come down to the ground. Another muzzle has appeared between the legs, the mouth wide open. I should be particularly anxious about the fetlock just in front of it.",
    "The seven horses are in a wood. It takes a while to notice how little chance there is of getting out. Wherever one might reasonably hope to find a gap, Baldung has put a tree."
  ], "discover/43_6", "Count the hooves of the four horsemen", 5],
  ["145_1", "The lion in the wind", "On a still day, from a distance, you could be forgiven for missing a lion.", [
    "At the wide end of the flag a white skirt stands out. Enlarge it until the dark spots are distinct. Draw back slowly and see how much of the lion you can keep in sight.",
    "The skirt is still there. Would it have been the first thing to catch your eye when this flag was new?",
    "The museum has found traces of silver leaf. Parts of the flag would once have shone when the sun caught them.",
    "Imagine seeing the flag carried across a square on a windy day. Each time the cloth changed direction, a flash of silver might have drawn your eye away from the white skirt.",
    "We can enlarge the photograph as much as we please. The two things I’d most like to see this flag in are a strong sun and a good breeze."
  ], "discover/173_4", "See how a pale wing holds its own against blue", 5],
  ["144_2", "An excellent view from the roof", "Where can you put a gathering of angels when the best places in the stable are taken?", [
    "There is a good deal of straw on this roof but very little of the roof is available for landing.",
    "A company of angels has taken possession of one end. At the other end a late arrival in white has come down on a slanting timber, just about over Joseph’s head.",
    "There’s more room on the ground. Even here, though, a couple of heads have had to peer in between the posts behind Mary.",
    "There’s an excellent reason for leaning out as far as the angel on the right has dared. Follow the line of the slope. It takes us down towards a large white headdress.",
    "How much further would the angel have to lean to see past it? We have the advantage of an open front to the stable. The baby is lying right in the middle of the gap."
  ], "discover/81_1", "Find out what the other helpers have brought", 5],
  ["146_2", "Who can bear to look at the risen Christ?", "If you hid the middle of the picture, could you tell where the light was coming from?", [
    "At the lower left a guard puts up a bare hand. Higher up another shields his eyes with a forearm. A third, in blue, has turned his back altogether.",
    "The fourth guard sits at the lower right. He tilts his face upwards, but his eyes are difficult to read. Even with his face uncovered we cannot be sure how much he sees.",
    "Christ stands upright between the guards, one hand raised in blessing. His red cloak makes a continuous band of colour from his shoulders to his feet.",
    "The flag and the upright shaft give Christ a steady vertical line. The guards lean away from it in several directions. Even the man who has turned his back helps mark the centre of the disturbance.",
    "A painter can show a brilliant light by making the surrounding colours darker. Here the people shielding their eyes tell us how bright it feels.",
    "Three men trying to avoid the sight have shown us exactly where to look."
  ], "discover/14_1", "Catch four guards still asleep", 5],
  ["169_3", "A street built for the stage", "An actor taking a stroll down this street would have to know exactly when to stop.", [
    "The giveaway is underneath the paving. There are openings in the structure holding the whole street up.",
    "Where do the lines of paving from the two front corners seem to meet?",
    "Serlio’s book on architecture includes a problem familiar to anyone who has built scenery. The audience must believe in a long street. The stage may be only a few paces deep.",
    "The buildings can shrink faster than they would along a real street. An actor walking too far up it would grow alarmingly tall beside the doors.",
    "The drawing has a good seat in mind for the spectator, too. Given the choice of the entire front row, where would you sit?"
  ], "discover/28_1", "Take a seat on Raphael’s steps", 5],
  ["43_17", "A wedding and a coat of arms", "Which two families are about to be joined?", [
    "A little to the right of the crown a second head emerges from a mass of curls. Try finding the second eye of the man behind the bride. We get a better idea of the shape of his nose than of the expression on his face.",
    "Drop your eye to the shield and there’s a third head, facing the other way. A short shadow gives the skull a splendidly rounded forehead. All that’s left of the nose is a hole.",
    "The woman wears what the Metropolitan Museum identifies as a bridal crown. A marriage would be a good occasion to display the arms of two families together. Dürer has given them an emblem that will do equally well for everybody.",
    "There is one perfectly good way to identify a name in this print. Down on the ground to the right of the shield lies a little tablet. The initials belong to the artist."
  ], "discover/65_9", "Inspect two shields hanging in a tree", 5],
  ["43_33", "Letters for a reader on the ground", "Imagine the cost of the stonemason’s first line. A handful of letters takes up an extraordinary amount of wall.", [
    "By the bottom of the inscription the mason can fit several words into the same width.",
    "Follow the longest diagonal to the bottom right. That’s where Dürer has put the reader’s eye.",
    "A reader looking straight ahead has a short, direct view of the lower letters. To see the top line the same person has to tip their head back and look along a much longer diagonal.",
    "Choose one of the lower letters. Imagine extending the lines from its top and bottom all the way to the eye. The angle between them tells us how tall the letter looks from the ground.",
    "Now try a pair of lines near the top. They meet the wall at such a slant that even a narrow angle at the eye opens out into a great height of stone.",
    "Cut all the letters the same height and the upper lines would appear to dwindle. Dürer lets the mason calculate the enlargement before he sets a chisel to the wall."
  ], "discover/43_31", "Construct a single letter at arm’s length", 5],
  ["43_38", "Why must the draughtsman keep his head still?", "Put a fingertip against a window so that it covers a distant chimney. Close one eye, then the other. The chimney jumps.", [
    "On the right, a thin rod rises from the table to the artist’s eye. It gives him a fixed point to look through each time he glances up at his sitter.",
    "Between them stands a transparent screen, seen almost edge on. From a fixed position the artist can trace the outline of the man he sees through it.",
    "From the sitter’s side of the table it must be rather odd to watch a pen travelling across the glass, apparently tracing the contours of your own face.",
    "Dürer puts us beside the table. We can see exactly how the apparatus works, at the cost of seeing almost nothing of the drawing.",
    "If the artist leans an inch to the left halfway through a nose, he’ll have the same trouble you had with the chimney."
  ], "discover/43_33", "Follow another set of lines back to a single eye", 5],
  ["43_43", "Two drawings for a standing figure", "If you had to carve one of these women, which view would you want pinned up in the workshop?", [
    "Their chins are almost level. One faces us squarely, the other turns sideways. There’s nothing behind them to help us judge how far forward a knee or a shoulder projects.",
    "In the front view one arm hangs clear of the waist. In profile the arm reaches back, leaving the curve of the belly easy to follow. The elbow appears well behind it.",
    "The two figures are part of Dürer’s investigation of human proportions. A measurement taken across the front of a body tells us remarkably little about its depth. Two people with shoulders of the same width can have quite different profiles.",
    "A sculptor turning a block to work on the next face would need exactly the information that the first drawing leaves out.",
    "The feet offer a simpler example. In the left drawing we can follow the distance from heel to toe. On the right we can see how far the feet are set apart.",
    "Try setting the feet firmly on a base with just one drawing to go on. Which measurement do you miss first?"
  ], "discover/27_4", "See a body stretched across a ceiling", 5],
  ["136_1", "Supper on the wing", "Who’s going to take that plate?", [
    "Somebody has got a laden dish well above the heads of the company. Look for the hand supporting it. An astonishing length of bare arm follows, right down to a woman with her hair streaming up in the air.",
    "A pair of hooves goes past just overhead. The goat is travelling at a fair speed. Its rider has both hands on a long fork and seems to be trying to look back over her shoulder. The plate is already some way behind her.",
    "Come down to the bottom right of the woodcut. There’s a second fork on the ground, long enough to trip over. Just beyond it, tucked up against the back of a seated woman, a cat has curled up."
  ], "discover/43_11", "Inspect a much quieter collection of equipment", 5],
  ["42_4", "A lesson for a small fish", "In the boat at the bottom a man in a hood points up at the bank. A tiny word hangs between his finger and the child’s. ECCE. Look.", [
    "The child beside him is pointing too, in quite another direction. Across the boat a man with a knife between his teeth has two fish in his hands. One is small enough to fit inside the other.",
    "On the bank the same demonstration is being conducted on a scale that requires a ladder. One man climbs onto the back of an enormous fish while another cuts its belly open. Out tumble the smaller fish.",
    "Big fish eat little fish, says the proverb underneath. The next line addresses a son.",
    "If I were the boy I’d have a question for my father. What good did being big do the fish on the bank?"
  ], "discover/42_6", "See who gets to eat in Bruegel’s fat kitchen", 5],
  ["11_9", "The height of a gift", "If Lawrence held his hand still, who could reach it?", [
    "A man in grey sits on the ground with his back to us. His neighbour stoops over a stick. A child has found room between the adults. Each offers a hand at a different height.",
    "Lawrence stands almost exactly in the middle of the group. His purse is on one side of his body and the hand that distributes the money is on the other.",
    "The bands of gold that run from his shoulders to his feet make his upright stance particularly clear. Around him nearly everyone is bending at the knee, the waist or the neck.",
    "Fra Angelico painted this scene for Pope Nicholas V. The Vatican records payments in 1448 for a painting in which money is itself changing hands.",
    "Follow the gold edging down Lawrence’s robe to the fingers of the man in grey. For all the wealth on display, the success of the transaction depends on the saint bending down a little further."
  ], "discover/157_1", "See how a mounted man can reach a pedestrian", 6],
  ["20_1", "A resting place for gold", "There’s a small practical difficulty with kneeling to pay homage. First you have to put everything down.", [
    "The jewelled headdress lies on the ground. The gold vessel has a stone all to itself.",
    "At court a gift like this might be carried in on a cushion or set out on a table.",
    "The stone has its advantages.",
    "Against that rough grey surface every glint of polished metal shows. The poorer the surroundings, the more conspicuous the value of the gift.",
    "Look at the sweep of the king’s red train, with its fine white edge. He’s brought a great deal of splendour down to ground level with him.",
    "The child, at least, has a lap to sit on."
  ], "discover/20_5", "Find two more vessels left near a newborn", 6],
  ["22_4", "A patch of bare ground", "Who gets to stand in front of the child?", [
    "In a crowd like this you’d expect somebody to have secured the best place. The men on either side have gone down on their knees. One has put his hand on the ground. Beyond them heads are stacked three deep.",
    "Yet directly in front of Mary, from her bare foot all the way to the bottom of the painting, there’s a patch of ground big enough to kneel on.",
    "Cover that patch with your thumb. The little gathering closes up into a private affair. Take your thumb away and there’s room for one more visitor.",
    "The Augustinians who ordered the painting wanted it for their high altar. They could have supplied a good many people accustomed to kneeling."
  ], "discover/152_1", "See a portrait with the collar still in outline", 6],
  ["25_4", "Three men and a fourth head", "Inside the triangle made by three faces there’s a fourth. It has by far the most conspicuous ear.", [
    "There’s a good deal of brown in this corner of the painting. The man at the top has a face the colour of warm terracotta.",
    "The sheep has come beautifully dressed for the occasion. The wool on its forehead picks up the colour of the fluted column behind it.",
    "It has also found a resting place for its chin. The grey hair of the man just below it comes up so neatly under the jaw that I want him to stay quite still.",
    "Of the company here it is the one creature I could recognise by touch. A finger going down from the top of its head would meet quite a change of texture at the bridge of the nose.",
    "Down by the muzzle the paint goes dark again. The nose all but disappears against the coat behind it.",
    "The end of one ear is almost lost against the folds of the column. I can imagine the little start the shepherd might get if it twitched."
  ], "discover/20_4", "See where the shepherds stand in another Nativity", 6],
  ["62_2", "Getting across Saint Mark’s Square", "Pick someone on the far side of the piazza. How would you get to them without disrupting the procession?", [
    "The open space in the middle is an invitation to make a dash for it. First you have to get through the company in the foreground. Even the gaps between the pale gowns seem to have somebody standing in them.",
    "There’s a possible way round at the right, where the procession turns the corner. Follow the edge of the building down from the top of the picture. Under the long row of arches the shade is almost black. As your eyes adjust, the little touches of red resolve into a further crowd.",
    "The Venetians have had plenty of practice at this. The procession in honour of Saint Mark came round every year. Anyone who knew the route could choose a good place to watch the relic of the Cross come past.",
    "My choice would be an upstairs window."
  ], "discover/24_1", "Cross a square with most of the paving free", 6],
  ["67_1", "An interested bystander", "The least convenient thing about trying to look across this field is the size of what’s standing in front of it.", [
    "The cow in front has quite an audience for so early a stage in the proceedings. The milkmaid has yet to put her bucket down.",
    "There’s somebody at the other end of the cow and one particularly interested spectator just in front of the fence.",
    "By lifting its chin a little the second cow can keep an eye on us right across its companion’s back.",
    "What an excellent fence for a spectator. It’s a few lengths of timber with the country beyond showing through the gaps. The cow we’re looking past is another matter.",
    "Try to find out how many cattle there are altogether. Behind the milkmaid on the right there’s a third animal. We’ve been allowed a length of back and little else."
  ], "discover/43_9", "Look for a hunter behind his dogs", 6],
  ["42_10", "The world upside down", "Try finding a face at ankle height.", [
    "There’s a splendid pair of legs in the air near the front of the crowd. Their owner has his nose about level with somebody else’s knee and his own knees level with the heads of his neighbours.",
    "Over on the left a man has bent double to take a good look at a ball between his legs. If he could see past his knees, he might be the one spectator with a view of the acrobat the right way up.",
    "Turn the print round to see what the bowler sees. It does rather make fools of everybody else."
  ], "discover/4_10", "Make way for dancers in a busy street", 6],
  ["42_14", "Keeping time at the wheel and in the dance", "On one side of the tree a wheel turns. On the other, women dance.", [
    "The spinner has found just enough room for the wheel beside the tree.",
    "There’s work enough here for five women. Look at the great fans of light spreading out from the little lamps.",
    "A wheel must keep turning in one place. The dancers have to carry their turning bodies across the ground without letting go of one another.",
    "The title takes us to the parable of the wise and foolish virgins. Ten women wait for a bridegroom. Only five have brought enough oil to keep their lamps burning when he is late.",
    "The print supplies two ways to pass the waiting hours. The workers and the dancers both know how to keep time. The difference lies in who has made provision for the night."
  ], "discover/17_12", "Follow three dancers through a garden", 6],
  ["42_15", "A spade in a flood", "What use is a spade when the street is under water?", [
    "The woman in the foreground has come equipped for a day’s work. She has tucked the handle of a spade under her arm. The blade hangs beside her ankle. In her other hand she holds a sickle.",
    "On her head she’s balanced a tall cone of wickerwork.",
    "The way to recognise Hope, one of the seven Virtues, is by her anchor. There’s a fine example at her feet. A man to her right, astride the keel of a capsized boat, could probably find a use for it.",
    "The gardening implements seem wildly optimistic until you try to imagine the same view in a week or a month. Just about everything you can see will want putting straight. The ground, when it reappears, will need digging."
  ], "discover/42_25", "Try reading a wintry valley from high ground", 6],
  ["42_17", "When to come in", "Find the singers to the left of centre. How many people have to share that book?", [
    "The singers lean towards an open book beneath a scalloped canopy. Behind them a row of organ pipes rises above the player’s hands.",
    "They can agree where a syllable begins by consulting the page. To finish it together they’ll have to listen.",
    "Elsewhere in the print, who needs an instrument to tell them whether a measurement is right?",
    "The woman in the centre represents Temperance. Among the objects associated with her are a clock and a bridle. One marks the passage of time, the other lets a rider check the pace of a horse.",
    "The bridle suggests restraint, the clock an ability to judge an interval. A choir needs both. A voice that comes in too soon can disturb a phrase as much as one that drowns out its neighbour."
  ], "discover/43_31", "Measure the intervals inside a printed letter", 6],
  ["43_16", "What business is going on just beyond the frame?", "If you were standing just to the left of this couple, what would you put in the open palm?", [
    "Before you answer, check whose hand it is. The sleeve runs across the woman’s clothes and all the way back to the man on the right.",
    "His other hand is down beside his belt. We have a clear view of his fingers on both sides of his body, yet the person he seems to be addressing has been left outside the picture.",
    "The basket, the birds and the folds of the woman’s head covering are all described in fine detail. The one thing Dürer leaves open is the nature of the exchange.",
    "The sheet measures only 11.7 by 7.4 centimetres. A buyer of the print could hold the whole encounter in one hand.",
    "A coin would make a sale of it. Your own hand might make it a greeting."
  ], "discover/48_1", "Stand on the customer’s side of a counter", 6],
  ["169_1", "A procession at walking pace", "How far would you have to walk to see the whole procession?", [
    "Begin with the horsemen who have almost reached the left edge of the print. It looks as though the last few have barely room to turn. A little farther back there’s space to pick out individual hooves against the pale road.",
    "Now bring the picture close enough to see a rider’s face. How much of the procession can you still see?",
    "This stretch of street alone is nearly ninety centimetres across. There are seven scenes in the long frieze. Spread it out at full size and, to see the company at the other end in the same detail, you would have to get up and walk.",
    "You can go either way. Start at the head and meet the rest coming towards you, or come up from behind and overtake the Sultan."
  ], "discover/62_2", "Watch a Venetian procession turn a corner", 6],
  ["3_2", "What the saw made possible", "Today you can see Gabriel and the Crucifixion side by side. Once you had to choose.", [
    "Gabriel and Mary occupied the fronts of two panels. Together they made up the Annunciation.",
    "The Crucifixion was on the back of Gabriel’s panel. Behind Mary was the Descent from the Cross.",
    "The museum can show all four pictures together because the panels were later sawn apart, separating each front from its back.",
    "The Annunciation begins the story of Christ’s life. The Crucifixion and the lowering of the body from the cross belong close to its end. A thickness of wood once separated those widely distant moments.",
    "The museum lets us compare the two faces down to the last brushstroke. Anyone turning a panel over had to remember what was there a second ago."
  ], "discover/66_6", "Watch a second altarpiece change as it opens", 7],
  ["10_1", "Reading over a bishop’s shoulder", "The bishop is reading Psalm 109. How much of it did the painter really need to write?", [
    "At the edge of a gathering around the Virgin and Child, the bishop is deep in his book. From the other end of a church a few rows of short strokes would have passed for writing.",
    "Look for the open book on the right. The museum identifies the psalm and suggests that the handwriting resembles Masaccio’s own.",
    "Two people copying the same psalm would produce the same words. The angle of a pen stroke or the way one letter runs into the next could still give the copyist away.",
    "It would be tempting to call such a resemblance a signature. First we’d need to know how many other painters learnt to form their letters in much the same way."
  ], "discover/153_2", "Follow a pen all the way to the page", 7],
  ["12_2", "Finding the lamb from a distance", "Shrink the Ghent Altarpiece until you can barely make out the faces. You should still be able to find the lamb.", [
    "Start at either end of the bottom row. Where the horizon crosses a join in the panels, notice which way the people beneath it are going.",
    "How far could a rider get before the crowd grew too thick for a horse?",
    "Use the converging groups as the sides of a funnel. Somewhere near its narrow end a small rectangle stands clear of the surrounding traffic.",
    "Christ appears here as the Lamb of God. A creature small enough to stand on an altar has to hold the attention of a multitude spread across several panels.",
    "The long approaches on either side let the crowd do much of that work. Each new group adds to the importance of a destination we can barely see.",
    "Now enlarge the place where you expected to find the animal. How close did you get to the altar?"
  ], "discover/19_4", "Trace a story through the streets of Jerusalem", 7],
  ["18_3", "The missing banner", "Which way is the wind blowing? The usual means of telling is just out of sight.", [
    "A wind strong enough to set a banner flying ought to do something to a sheet of white cloth.",
    "There’s a great length of it round Christ’s waist. The edge has turned over, catching enough light to make it one of the brightest things in the painting.",
    "Higher up, one corner has caught on a shoulder. There the linen has gone such a deep grey that it almost joins the dark mass of hair.",
    "Just above his head a few fine rays reach up into a broad stretch of blue. There’s a very small margin between the tips of those rays and the top of the picture.",
    "There would have been barely room to display a flag the size of a handkerchief.",
    "Whatever might be stirring at the top of the pole, down here I can’t detect so much as a draught."
  ], "discover/14_1", "See what the risen Christ carries above his head", 7],
  ["21_4", "Three sightings of Saint Anthony", "How can a man still be falling through the sky when his friends are already carrying him home?", [
    "On the left wing several men are struggling across a little bridge. One of them can barely use his legs. His companions are having to carry him.",
    "There are figures under the bridge too. High above them, against the pale sky, another dark-robed figure is caught up in a tangle of creatures in flight.",
    "A modern strip cartoon might repeat the saint in successive boxes. Bosch repeats him within a landscape where several episodes share a sky. The bridge supplies a stretch of time as well as a crossing.",
    "The figure carried over it has already suffered the attack we can still see happening in the air. The helpers below give us a reason to connect the two scenes.",
    "Look for the habit once more in the middle panel. After the violence in the sky and the effort of the crossing, the stillness of this third Anthony is extraordinary."
  ], "discover/135_1", "Get close to the creatures carrying Anthony away", 7],
  ["65_7", "The widest part of Saint Maurice", "How much narrower could the panel be before the painter had to leave something out?", [
    "Just enough ground for his feet. Precious little sky above the plumes.",
    "The standard takes up a strip down one side. There’s scarcely room to lift an elbow.",
    "Maurice was a soldier and a Christian martyr. The Met places this image of a Black military saint in a tradition stretching back centuries in German art. Cranach and his workshop dress him in the elaborate equipment of their own time.",
    "Run a finger down each side of the panel until you reach the shoulders. Which part of the costume did you touch first?",
    "The plumes spread further than the armoured shoulders. The part of Maurice’s costume that needs the most room is the one that weighs least."
  ], "discover/66_9", "Meet Maurice in company", 7],
  ["66_7", "A delivery at Isenheim", "What would a religious hospital do with an offering that arrived ready for the kitchen?", [
    "Start at the knees of the enormous seated Anthony and look outwards. There are two visitors here you could easily miss.",
    "Each has brought a gift. At this scale either man could walk right up to the saint without obscuring much more than a fold of his robe.",
    "The open painted wings frame a group of sculptures. The men and their gifts project into the space in front of the shrine, where real visitors would stand.",
    "The Antonites, the religious community at Isenheim, cared for people who were ill. Some of the support for their work came as payments in kind. A gift could arrive at the door as something to be cooked.",
    "The shrine lets the same visitor appear in two capacities, a worshipper approaching a saint and a supplier bringing provisions to a household."
  ], "discover/66_6", "See another face of this same altarpiece", 7],
  ["66_9", "Dressed for the occasion", "What does a bishop wear on his feet to meet a soldier in armour?", [
    "At the bottom left, a square of embroidery hangs so low that there is very little prospect of seeing the bishop’s shoes. His companion has put one metal foot well forward.",
    "Follow that leg up to the knee. A little cap of bright metal fits over the joint. A quite different arrangement of overlapping pieces lets him bend at the hip.",
    "Saint Maurice could probably kneel in all that armour. I wonder how many folds of cloth Saint Erasmus would have to gather up to do the same.",
    "Behind them a few men have squeezed into the available space. Judging by the faces we can see, the meeting has an interested audience."
  ], "discover/65_7", "See how much space Maurice takes up on his own", 7],
  ["135_1", "What would you put on the end of a monster’s leg?", "One of the monsters attacking Anthony seems to have run out of foot. Did the artist run out of ideas?", [
    "At the top right two legs kick up out of the mêlée. One foot is clear against the paper.",
    "The edge of the image cuts across the other foot.",
    "A claw would let the animal hold on. A hoof might let it land. There are enough scales, tufts and bristles scattered about to furnish a small natural history collection.",
    "Another impression of the print in Washington gives the foot more room. Paper extends beyond the toes. The difference is a useful reminder that two sheets printed from the same plate can have quite different edges by the time we see them.",
    "Before you decide how many toes to give the beast, it might be worth consulting the sheet in Washington."
  ], "discover/21_4", "See what happens when Anthony comes back to earth", 7],
  ["157_4", "Is Christ carrying the cross or embracing it?", "How would you get a good grip on a beam this thick?", [
    "El Greco turns the end of the crossbar towards us, just above Christ’s shoulder. You can judge the thickness of the wood against the span of a hand.",
    "The upper hand lies almost flat against the wood. The fingers spread out and the tips rest lightly on the surface. Lower down, the other hand hangs so loosely that we can see the gaps between the fingers.",
    "With a sweep of blue sleeve Christ draws the timber in towards his chest, much as you might draw someone close to you.",
    "That gesture helps explain why the Metropolitan Museum of Art describes Christ as willingly accepting the cross.",
    "The long beam takes us past his cheek to his eyes. They’re turned higher still."
  ], "discover/5_4", "See how many hands it takes to lower a body", 7],
  ["176_3", "A curl cut in stone", "Where on this face would a shadow survive a change in the weather?", [
    "Just above the bridge of the nose a curl turns down towards the forehead. A tiny pocket of darkness separates the tip from the skin.",
    "On the cheek the light has a much longer run, all the way down to the chin.",
    "A few centimetres below the curl the upper eyelid needs a much shallower line. A deep cut there would leave a permanent dark rim across the eye and change the expression of the whole face.",
    "Move the light to the other side and the shadow on the cheek would travel with it. I’d put my money on that pocket under the curl staying dark."
  ], "discover/43_22", "See what Dürer does with a parting and a few unruly curls", 7],
  ["43_24", "An excellent reason to keep still", "There’s a beak rather close to the child’s cheek.", [
    "A pale breast stands out against the dark blue just above his bent arm.",
    "The bird is a siskin. Its body fits into the gap between the child’s shoulder and his mother’s cloak. Even its tail follows the upward sweep of the blue fabric.",
    "How still he keeps that arm. A movement small enough to escape our notice could send the siskin away.",
    "The child holds a round pale object in his raised hand on the left. On the right he draws his other hand in close to his cheek, leaving the bird a perch just above the elbow.",
    "Two angels are holding a crown over Mary’s head. They haven’t a hope of competing with that bird."
  ], "discover/1_2", "Watch a baby reach for his mother’s veil", 7]
]
