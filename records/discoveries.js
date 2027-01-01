// Artwork key, question, prompt, paragraphs, onward route, link text, theme index.
// The second hundred adapt opening observations from the linked catalogue studies.
const discoveryReadings = [
  ["12_1", "A late arrival in the Arnolfini Portrait", "Getting close enough to shake hands with either of these people would involve some delicate footwork.", [
    "The dog is in the way. Step to the left to avoid it and you risk putting a foot in one of the wooden overshoes by the window.",
    "For much of the time Van Eyck was painting this room, the way in was clear. Both the dog and the overshoes were late additions.",
    "The dog has had a long career as a symbol of fidelity in accounts of this picture. Whether the couple are getting married here is still disputed. In the meantime there is the pleasure of seeing just how Van Eyck went about painting a small, shaggy dog.",
    "Enlarge the picture until you can pick out individual hairs. Now look in the shadow by its leg. The National Gallery has spotted something there that belongs to the painter himself.",
    "A thumbprint."
  ], "discover/48_1", "See how much of a street will fit in a shop mirror", 0],
  ["12_3", "Margaret van Eyck at thirty-three", "On 15 June 1439 Jan van Eyck finished painting his wife. We know the day because Margaret tells us.", [
    "She has a remarkably steady gaze. Cover her eyes for a moment and it becomes much easier to see how far she has turned her head.",
    "The white linen brushes her cheek on our left. On the other side there’s room for a sweep of hair and an ear almost lost in shadow. The two great wings of the headdress come down to meet the red dress at quite different heights.",
    "To hear from Margaret you need a part of the portrait that falls just outside this reproduction. On the frame an inscription gives her age and the date the picture was finished.",
    "The words are in the first person. For once we have a portrait in which the sitter gets to introduce the painter. He’s her husband."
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
    "In the infrared image made at the Thyssen, a string of round beads encircles Giovanna’s neck. Somewhere between planning the portrait and finishing it, Ghirlandaio decided to leave her throat bare.",
    "Giovanna died in childbirth in 1488. Each detail chosen for the portrait helped determine how people who outlived her would remember her.",
    "The writing wonders whether painting could capture character and spirit as well as appearance. A pointed question to put behind a woman whose eyes we can never quite catch."
  ], "discover/44_3", "Look for a second portrait with a message on the wall", 0],
  ["32_7", "The collector’s choice", "Of all the pieces Andrea Odoni could have picked up, why this one?", [
    "If you owned a small piece of sculpture and wanted a friend to admire it, you might put it on a table. Andrea Odoni has a table. There would be some difficulty finding a vacant spot.",
    "He holds the little figure towards us instead. A great dark sleeve leads straight to his fingers. The other hand comes back to his chest. Make both gestures at once. It is difficult to do without seeming to say something about yourself.",
    "A stone head in front rivals Odoni’s own for size. Behind him a pale back disappears over his shoulder. The figure he’s picked out could travel home in a pocket.",
    "The small figure links the two gestures. By holding it out to us and touching his own chest, Odoni makes an introduction to his collection feel like an introduction to himself."
  ], "discover/30_4", "Compare two elbows coming towards you", 0],
  ["44_3", "The label beside Erasmus", "A museum label seems to have found its way inside the frame.", [
    "Without the paper, the green behind Erasmus could extend almost any distance. Give the rectangle something to stick to and the green becomes a wall. How far in front of it is his cap?",
    "His eyes point towards the left, as if he were about to read the words beside him. To see a label on the wall at his back he would have to turn almost all the way round.",
    "In fact the first owners of this portrait saw no label at all. The Met dates it to the time of Lord Lumley, roughly half a century after Holbein died.",
    "Someone who wanted to keep a name attached to a face has also put a back wall in Holbein’s room."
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
  ["73_1", "The painter at the keyboard", "Lavinia Fontana is playing a keyboard instrument. Somewhere in the room she’s left a clue to how she earned her living.", [
    "The music has been interrupted. Fontana has turned towards us, both hands still on the keys. Behind her another woman holds a book open.",
    "In the lower right pane of the window, a dark upright forks into the legs of an easel.",
    "The National Academy gives the dimensions as 27 by 23.8 centimetres. On the original canvas that distant piece of equipment occupies a fraction of the length of a finger.",
    "Fontana married Giovan Paolo Zappi in 1577, the year she painted this. The art historian Vera Fortunati has suggested that the portrait may have been meant for his family. Imagine being introduced to your future daughter-in-law by way of a picture she had painted herself.",
    "The keyboard takes up almost the entire width of the picture. The easel could scarcely be smaller.",
    "Fontana could show us how she held her hands to play. To see what she could do with a brush we have the whole of this self-portrait."
  ], "discover/68_1", "Move the easel into the foreground", 0],
  ["5_9", "Three arches, two rooms", "The pattern on a bedcover gives away one of Pietro Lorenzetti’s cleverest tricks.", [
    "The front of the house has come off. We can see right into the room where the women are tending the newborn Mary.",
    "Two slender uprights divide the painting into three. The one on the right hides a narrow strip of the bed. The pattern of the cover continues on the other side.",
    "An altarpiece in three parts is called a triptych. Often the divisions give a saint on either side a separate place beside a central scene. Here a visitor seems able to walk from one panel into the next.",
    "The upright serves two purposes at once. It marks a division in the object hanging in the church and looks like a support holding up the roof of the house.",
    "The upright on the left is a different matter. The floor changes, the light changes and an old man sits waiting for news of a birth we can already see.",
    "From where we stand we know more than he does."
  ], "discover/25_1", "Visit another birth room with more visitors", 1],
  ["10_7", "A chapel on a flat wall", "Where would the horizon be in a chapel without a window?", [
    "Masaccio gives us a good view of the underside of the ceiling. Pick two rows of squares running away from you into the vault.",
    "Each square is a painted recess, or coffer. Follow the long edges of your two rows with a ruler, carrying the lines well beyond the ceiling towards the foot of the cross.",
    "Where the lines meet is the vanishing point. A horizontal line through it gives us the horizon, at the eye level Masaccio chose for someone standing in the church.",
    "A child standing beside an adult would see exactly the same painted ceiling. Only one of them could have their eyes level with the horizon Masaccio chose.",
    "Below that line a skeleton lies in a narrow compartment. Without moving an inch we can look up into a chapel and down into a tomb."
  ], "discover/28_1", "Try the same experiment in Raphael’s enormous hall", 1],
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
  ["22_100", "Who is listening to whom at supper?", "At the right of the table a man seems to be holding two conversations at once.", [
    "News goes round a long table at a peculiar speed. The person beside you has heard exactly what you heard, yet the first thing you want to do is ask him what was said.",
    "Of the three men at the far right, one reaches back towards the middle with both arms while looking at his companions. The gesture carries a question to the end of the table and directs our attention straight back to its source.",
    "Christ has announced that one of the company will betray him. Almost everybody seems to need more space than he had a moment ago.",
    "The room continues beyond the edges of the painting. Leonardo worked on the end wall of a refectory in Milan, where the friars ate their meals. They would have seen another community at table each time they sat down.",
    "A hand reaching for food, a neighbour leaning across to speak, a pause in the conversation. The first signs of alarm belong to the ordinary business of eating together.",
    "Follow the lines of the hangings along the walls. While the guests are busy taking the group apart, the room keeps pointing to the one man who knows the answer."
  ], "discover/25_1", "See how news travels through a bedroom", 1],
  ["28_1", "What are the steps for?", "Count the people using the steps for anything other than going up or down.", [
    "A broad flight of steps is an expensive way of providing a seat for a man with a sheet of paper. Raphael has found several other uses for it.",
    "One man sprawls right across the route anybody coming down the middle might reasonably expect to take. A second has settled into the business of writing. Elsewhere the difference in height lets us see over one shoulder to the face beyond.",
    "The Vatican identifies the two men walking towards us as Plato and Aristotle. They carry books, the Timaeus and the Ethics. Plato points upwards. Aristotle extends his hand with the palm facing down.",
    "The steps lift both gestures clear of the heads in front. Even at the far end of this enormous hall you could follow something of the argument.",
    "Cover the picture up to the top step. Framed by an arch, the two philosophers seem to have a clear run ahead of them.",
    "Now give them back the staircase. One of them is going to have to step round that man."
  ], "discover/10_7", "Find the meeting point of another vaulted ceiling", 1],
  ["47_2", "The second arrival", "The angel takes up so much room that it’s easy to miss the visitor coming through the window.", [
    "Enlarge the middle panel. Start above the spread of feathers, where there’s still a little clear wall.",
    "Look high on the left for a tiny figure travelling towards Mary along a set of rays. It carries a cross. The story of the child’s death has found its way into the room at the very moment his birth is announced.",
    "The small figure is the Christ child. His journey along the light gives visible form to an idea central to the Annunciation, that at the moment Mary accepts the angel’s message, God takes human form.",
    "Light could pass through a pane without breaking it. For a painter trying to suggest a miraculous conception in an ordinary house, a glazed window offered a ready analogy.",
    "Consider the couple in the panel on the left. They have come by the more usual route and are still outside the door. The painter has made the passage of a body through glass seem easier than gaining entry to an ordinary house.",
    "Mary has yet to look up from her book. We’ve had time to count an angel, a child and a couple waiting at the door."
  ], "discover/11_1", "Compare a room with almost nothing in it", 1],
  ["43_13", "Calling on Saint Jerome", "The lion is asleep. So is the dog. If you can get past both of them, mind the slippers.", [
    "Jerome, deep in his work at the far end of the room, seems unlikely to come to the door.",
    "Jerome translated much of the Bible into Latin. The lion belongs to a story told about him in which he tended an injured paw and gained a companion. Here the scholar can go on writing with a wild animal stretched out across the entrance.",
    "Sunlight has an easier passage. From the windows on the left it falls in little patches along the bench and across the floor.",
    "The patches of sunlight in the engraving are places where the paper has received little ink. To let a shaft of light cross the floor, Dürer breaks off the lines of shading and picks them up again on the far side.",
    "Near Jerome’s head the same pale paper serves a second purpose. The light from the windows falls in angular patches. The light of his halo follows the curve of his head."
  ], "discover/21_1", "Look for another animal in a tangle of lines", 1],
  ["50_2", "Can you trust a set of scales in a crooked photograph?", "Compare the edge of the table with the bottom of the dark frame around the painting.", [
    "Before we can tell whether the customer is getting fair weight, there’s a difficulty with the photograph itself. Almost everything in the photograph appears to run uphill.",
    "The frame is a useful witness. Nobody trying to tell a story about dishonest dealing would need to tip the frame as well as the table. Some of the slope belongs to the position from which the photograph was taken.",
    "The woman with the open book keeps her place with a finger. Even from this angle we can see that her attention has strayed to the weighing.",
    "There’s a difference between the direction of a gaze and the angle of a metal beam. Even from this awkward viewpoint we can tell that the woman’s attention has strayed from her book towards the weighing.",
    "We might suspect the painter of inviting a judgement about money and devotion. Accusing the man of giving short weight would require a much more precise kind of evidence.",
    "A straight view of the painting would let us compare the beam with the edge of the table. From this angle we’d be judging the position of the camera as much as the accuracy of the weighing."
  ], "discover/48_1", "Test a second balance in a goldsmith’s shop", 1],
  ["25_1", "The visitors arrive", "The grandest clothes in this bedroom belong to the people with least to do.", [
    "A visitor coming up the stairs has a good view of the bed. From our side of the room the press of visitors makes it much easier to find the mother than the newborn child.",
    "On the right, a woman in a yellow dress leans forward with a jug. The stream falls towards a basin on the floor. Beside the jug a second woman sits in green.",
    "The baby lies across the lap of the seated woman just to the left of the pouring water, low on the right of the picture. Follow the arms of the kneeling woman in front of her. They lead straight to the little body.",
    "Ghirlandaio painted this bedroom on the wall of the Tornabuoni Chapel in Santa Maria Novella, Florence. Mary’s life unfolds there in a series of scenes. Across the chapel another sequence tells the story of John the Baptist.",
    "Both stories include a birth. Furnishings, clothes and the arrangements for visitors let a Florentine congregation recognise the demands of the occasion before identifying the family.",
    "There’s a little circle around the baby that none of the grand visitors has penetrated. Entry seems to require a pair of useful hands."
  ], "discover/5_9", "See who waits outside an earlier birth scene", 1],
  ["14_4", "An egg above the altar", "Is the egg hanging over the sleeping child or several feet behind him?", [
    "On the flat surface it’s easy to line up the egg, the crown of Mary’s head and Christ. The trouble begins when we try to place them in the church.",
    "A fine cord leads up towards the great fluted shell. It almost disappears as it crosses the dark recess.",
    "On the right the kneeling man wears armour. His hands, brought together in prayer, are bare. The soft skin of his fingers stands out against the shining metal at his wrists.",
    "The kneeling man is Federico da Montefeltro. In 1472 his son Guidobaldo was born and his wife Battista Sforza died. The Brera dates the painting to the years immediately around those events.",
    "The Brera also connects the ostrich egg with two traditions. It could suggest a miraculous birth and it could serve as an emblem of the Montefeltro family.",
    "The family emblem has found a place on the very axis of the sacred scene. Its distance from the child is harder to settle."
  ], "discover/9_1", "Compare David’s bare skin with Goliath’s helmet", 1],
  ["1_1", "A bad moment to leave the boat", "Peter and Andrew are about to abandon a very good catch.", [
    "From a ledge on the shore Christ raises a hand. Both fishermen turn towards him, balancing in the narrow space between the high curving ends of the boat.",
    "Duccio lets us see into the water. Beneath the dark curve of the hull, the lines of the net cross the small bodies of the fish. We can see what the fishermen would lose if they let go.",
    "Matthew tells of two calls in quick succession. Peter and Andrew are casting a net. Further along the shore James and John are mending theirs with their father.",
    "Even without recognising a single face we can tell which brothers these are. You’d have a job mending a net with that many fish in it.",
    "Matthew says they left their nets immediately. Duccio lets us linger over what it cost them."
  ], "discover/28_4", "See a catch that takes two boats to bring in", 2],
  ["4_11", "The road into Siena", "For anyone responsible for feeding Siena, the most important feature of this landscape might be the small gap in the wall.", [
    "Lorenzetti gives us just enough city to show where the road goes in.",
    "The road, on the other hand, seems to go on for ever. Follow the riders away from the gate. Before long it becomes difficult to tell where the public highway ends and the tracks leading into individual fields begin.",
    "On the way back towards Siena, watch how the tracks converge. Whatever grew in those fields has to pass through the same narrow gate to reach the city market.",
    "The high viewpoint lets us see over one field into the next. A traveller down on the road would lose sight of the city behind a bend and have little idea what was growing beyond the nearest ridge.",
    "Siena’s governors could inspect this countryside without leaving their meeting room in the town hall. Much of the city’s food supply lay beyond the protection of its walls.",
    "What did a safe road mean to someone at that meeting? Imagine the view from the same seat with the road empty."
  ], "discover/4_10", "Follow the road through the city gate", 2],
  ["15_7", "The last white dog", "How far into the wood can you still tell a dog from a glint of light?", [
    "At the front of the hunt even in this poor light you could pick out individual hounds by their coats.",
    "Follow the white dogs towards the middle. At some point you’ll have to decide whether a pale streak is long enough for a running animal.",
    "Uccello laid out the forest with a central vanishing point. The broken lengths of wood on the ground help establish the direction of the retreat into depth. The trees diminish as they approach the middle of the picture.",
    "A hunt makes an unruly test of such a regular scheme. The animals dart across the paths that our eyes expect to follow straight ahead.",
    "The trunks offer a more dependable means of measuring distance. Each begins at a slightly different point on the ground. You could almost count the intervals between them.",
    "A trunk cuts off a rider and a flash of colour appears beyond it. For a moment you could swear you’d seen him move."
  ], "discover/42_25", "Follow a hunt on the way home", 2],
  ["16_2", "How long have they got?", "The disciples are asleep. A bend in the road hides what’s coming.", [
    "From our side of the hillside we can see both stretches of road at once.",
    "High up in the picture a party has come out of the city. Judging by their size alone you might think it would take them ages to reach us. Then the road doubles back and the leaders appear uncomfortably close.",
    "Christ, kneeling on the rock, has a different piece of advance information. The little figures in the sky carry objects associated with what is about to happen to him. His companions have missed both warnings.",
    "The men below are the disciples whom Christ has asked to stay awake with him. Beyond them comes the party that will arrest him. The landscape holds the request and the consequences of their sleep in the same view.",
    "Even the height of the rock matters. From the ground beside it, a waking disciple would have a much shorter view of the approach than we have.",
    "Run a finger along the last stretch of road at a walking pace. How much of that time could the disciples have spent watching with Christ?"
  ], "discover/22_100", "Go back to the supper before the arrest", 2],
  ["17_13", "The last few inches to shore", "Botticelli has brought Venus across the sea. How is he going to get her out of the shell?", [
    "A scallop shell offers very little in the way of a gangplank.",
    "Follow the ridges from Venus’s feet towards the rim. A little water still separates the shell from the shore. The woman on shore could lend a hand if she had one free. She needs both for the flowered cloak.",
    "The familiar title, The Birth of Venus, can leave us looking for an event that has already happened. As the Uffizi points out, what we see is the next episode, the goddess arriving on land.",
    "On the shore a woman holds out a cloak. At last we know where Venus is heading and have some idea how different she’ll look a moment later.",
    "Follow the wind. It blows the hair towards the land and gives the cloak a life of its own. The two bodies at the left barely need the sea at all.",
    "The cloak is open. The wind is still blowing. Somewhere between the rim and the beach Venus is going to have to put all her weight on one foot."
  ], "discover/17_14", "See what it takes to wake the god of war", 2],
  ["18_8", "How deserted is this desert?", "From his retreat among the rocks Saint Francis can still see the town.", [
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
    "An inscription dates the sheet to 5 August 1473. It is tempting to imagine Leonardo looking out over a valley on that summer day, recording the view in a single sitting.",
    "The date gives us a firmer answer to when than to where. A drawing can bring together a bank seen close at hand and a prospect studied from a different stretch of the path.",
    "Out on the plain a single movement of the hand can cover what looks like half a mile. Leave a little clean paper between two lines and there is room for water, air or a stretch of level ground.",
    "On the plain the pen has bounded across an entire field in the time it took to negotiate a crack in the rock."
  ], "discover/4_11", "Look across a landscape divided into working fields", 2],
  ["29_3", "Before the thunder", "A man leans on a staff. Across the water a woman feeds a child. Which of them has noticed the lightning?", [
    "There’s no obvious move towards shelter on either bank.",
    "Look for a way of bringing the two adults together. There is a bridge, but it is a long way behind them. The foreground offers a clear view across the interval and little help in negotiating it.",
    "Cover the sky. You still have the problem of explaining the relationship between these people. What you lose is the expectation that something quite definite is about to happen.",
    "In 1530 Marcantonio Michiel saw the painting in the collection of Gabriele Vendramin. His short account begins with a landscape and a storm. Even so early a witness leaves us without a story that explains what the two adults are doing together.",
    "We may never settle what connects the two people. We can be fairly sure what both are about to hear."
  ], "discover/16_2", "Find another danger on its way from a city", 2],
  ["42_25", "The hunters’ way home", "How far is it to the first house? The hunters look almost close enough to step onto the roof.", [
    "There’s a whole hillside missing from that calculation. The giveaway is how much roof we can see. We’re up level with the tops of trees growing further down the slope.",
    "The trees on the left make a rough staircase. Start at the foot of the nearest trunk and drop from one patch of snow to the next. By the last trunk the ground has fallen away beneath us.",
    "Down on the ponds a skater can go a long way on a single push. Watch one for a moment, then come back to the dogs. Every paw has to be lifted clear of the snow.",
    "Our eyes have already made the trip down to the ponds and back. The last dog has barely started."
  ], "discover/42_1", "Join the harvesters on their midday break", 2],
  ["49_1", "Can the same family be in two places at once?", "To the right of Mary’s shoulder, a small patch of blue appears between the dark trunks. Enlarge the picture to see who is travelling there.", [
    "A woman in blue rides a donkey along a pale track. At this scale the rider is little more than a few strokes of colour, but her blue stands out against the dark wood.",
    "The travellers belong to the story of the flight into Egypt. So do the mother and child in front of us. One of the advantages of telling a story in a landscape is that you can use the same piece of ground to separate two moments in a journey.",
    "This way of telling a story is sometimes called continuous narrative. A figure can appear several times in a single landscape, with distance standing in for elapsed time.",
    "By the time we recognise the tiny figure travelling through the trees we’ve probably already met her, seated and on a much larger scale.",
    "In the foreground the blue cloak spreads out on the ground. There is room for its folds to fall in every direction. Behind Mary, the trunks squeeze the travelling party into a narrow strip of road.",
    "The trees give us the family on the move and the open ground gives us their rest. We can read the two moments in either order, depending on where we first notice the blue."
  ], "discover/19_4", "Follow one figure through several streets", 2],
  ["3_1", "How far does a greeting travel?", "In Simone Martini’s Annunciation you could work it out with a ruler.", [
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
    "Uncover the faces. In that crush Giotto has managed to reserve a sliver of space for two men to look straight at one another. The kiss will close it."
  ], "discover/19_4", "Find the arrest in Memling’s crowded Jerusalem", 3],
  ["2_7", "Which mourner moves like an angel?", "Most of the mourners have their hands full. One man has flung his arms behind him.", [
    "Mary supports Christ’s head. Another mourner holds his feet. Two figures with their backs to us bend over the body, shutting off our view of much of the space between them.",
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
  ["13_1", "Who will catch the second body?", "The men lowering Christ have had time to prepare. The man in red has had no warning.", [
    "Mary has fainted. Her head is already well below his shoulder and he has an armful of heavy blue cloth to contend with as he catches her.",
    "Follow the folds of blue along the bottom of the panel. They carry you out to the right beneath her son, almost as far as the shins of the man supporting his legs.",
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
    "The tiles make a handy set of measures. Count how many squares the visitor has crossed and how many more would bring him level with Mary.",
    "Above the floor the rules seem to have changed. The angel’s sleeve billows backwards. Mary’s body bends so far over that her head has almost left the protection of the lectern.",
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
    "We can read her name beneath the seat. As for the words that might foretell the future, she has the page entirely to herself."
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
  ["7_1", "A house on the roof of Florence", "The little structure perched on top of the cathedral has windows and a roof of its own. How little is it?", [
    "Start with a house in the foreground. Before comparing its windows with the cathedral’s we need to make an allowance for distance.",
    "Find the round windows just below the dome. Even at this distance each looks comfortably large enough to swallow a window from a house across the street. Look for a house alongside the cathedral and try the comparison again.",
    "The white ribs divide the roof into eight curved sections, which the cathedral calls sails. They rise from the straight sides of an octagon. The dome measures about 55 metres across on the outside and 45.5 metres inside.",
    "That difference leaves nearly five metres on either side for the two shells of the dome and the space between them. Part of the climb to the top takes visitors through that space.",
    "At the very top sits the lantern. We’re looking up at a building on the roof of a building.",
    "The climb takes 463 steps. From here we can see where the staircase ends. Almost the entire journey is hidden from us."
  ], "discover/26_1", "Walk up to a dome you could almost embrace", 4],
  ["6_14", "How do you carve the act of wiping an eye?", "From the ground, could you tell this angel was crying?", [
    "An angel with a perfectly serviceable pair of wings has run into a very human difficulty. To get a hand to an eye you have to bring the whole cumbersome sleeve along with it.",
    "A streak of blue survives inside the fold. How conspicuous that sleeve must have been when the colour was fresh.",
    "You can trace the edge of each feather where it overlaps the next. Around the eye the distinction between cheek, fingers and cloth is much harder to make.",
    "The angel belongs to the sculptural group known as the Well of Moses. In a wider view the angels occupy the space above the prophets, high enough for a spectator to be looking up towards them.",
    "Back away until the fingers disappear. The great diagonal of the sleeve still takes you straight to the eye."
  ], "discover/142_2", "Find the grief hidden inside a hood", 4],
  ["8_8", "Can a shout stop a knife?", "The angel is too far away to grab Abraham’s wrist. Is there still time?", [
    "The men with the donkey can offer little help. A spur of rock cuts them off from the scene on the other side of the bronze.",
    "On the right Isaac kneels on a decorated altar, his chest turned out into the light. Above him his father has the knife ready.",
    "An angel has made it into the top corner of the bronze. Look closely at the end of the outstretched arm. There is still a journey to make if the angel intends to seize the weapon.",
    "In Genesis the angel calls to Abraham from heaven. The command can reach him before a hand does. Ghiberti leaves enough air between the two figures for that reading of the story.",
    "Brunelleschi had the same story and the same awkward outline to fill for the Florentine baptistery competition. He took a different view of how much to leave to Abraham’s hearing."
  ], "discover/7_4", "Compare Brunelleschi’s entry in the same competition", 4],
  ["9_1", "What is David wearing on his feet?", "The sculptor has taken particular care over David’s hat and boots.", [
    "A hat and a pair of boots make a very odd outfit for combat. The more carefully you inspect the ornament on them the stranger the long stretch of bare skin between them becomes.",
    "The other combatant has come much better prepared. Look down at the helmet on the ground. There is still a head inside it.",
    "David has refused the armour offered to him before the fight with Goliath. The story turns on a boy being able to move freely with a weapon he knows how to use.",
    "The boots leave his knees and thighs exposed. Beside the defeated giant’s elaborate helmet, the vulnerability of those bare legs makes the outcome seem all the more improbable.",
    "One of the pleasures of bronze here is the ease with which it changes allegiance. The same gleam runs along the enormous sword, over the soft swell of a hip and into the elaborate feathers at David’s feet.",
    "David lets his weight settle on one leg while the other knee bends. The boots might have carried him into battle. The ease of his stance tells us the fighting is over."
  ], "discover/23_4", "Compare the equipment of a professional soldier", 4],
  ["23_4", "Who turns first, horse or rider?", "Watch the horse’s nose and the rider’s chin as you move past them.", [
    "The brickwork behind the horse makes a useful measuring stick. Against those steady horizontal courses even the slightest tilt of a hoof stands out.",
    "The raised leg has folded into a tight corner. The other front leg takes the strain. Imagine how much metal is up there above that narrow ankle.",
    "The rider has pushed hard into the stirrups and lifted his chest. His head turns with an independence that seems almost a challenge to the animal beneath him.",
    "Venice commissioned the monument from Verrocchio in 1480. When he died eight years later the work was unfinished. Alessandro Leopardi cast the bronze and designed the pedestal.",
    "The height at which a passer-by meets that raised hoof owes something to both men. A change in the pedestal alone would alter how much of the rider we could see beyond the horse’s neck.",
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
    "Try turning your head inside a hood without taking any cloth with you. The pull registers as a series of ridges across this man’s shoulders.",
    "He may be walking dutifully along with everybody else. For a moment something outside the procession seems to have claimed his attention."
  ], "discover/6_14", "See what a raised arm does to an angel’s sleeve", 4],
  ["165_4", "Can you carry a balcony on one hip?", "The musicians upstairs need a level floor. Down below, four women have to agree on a height.", [
    "Lay a straight edge across the blocks on their heads. Now try to get the same agreement from four pairs of knees.",
    "Below the blocks each has her own ideas about standing still. A knee comes forward under the cloth. A hip moves sideways to take the weight. The folds fall into different channels.",
    "A supporting figure of this kind is called a caryatid. In place of a column with a shaft and capital we get a woman, with a block above her head to meet the horizontal surface.",
    "The photograph lets us judge the impression of strain. How much of the actual weight passes through each figure, and how much through the wall behind, is a question for a survey of the building.",
    "Cover the upper strip of architecture and you might be looking at four people who have been waiting rather a long time for a door to open.",
    "The people in the bright doorway give us a measure of those skirts. How far up one of them would you come?"
  ], "discover/9_1", "Try David’s way of standing at ease", 4],
  ["167_2", "The view across the lawn", "Start at the grass and see if you can get to the roof of Hardwick Hall without crossing any glass.", [
    "From here the windows run together in broad bands. Pick one strip of stone between them. Does it go all the way up?",
    "Down on the ground floor there’s still some solid masonry. As you climb, the strips of glass get taller and the stone seems to have more and more work to do.",
    "On the inside, the same arrangement would affect who could see out. Light can reach a room through glass well above a person’s head. A view of someone crossing the lawn requires a window low enough to look down through.",
    "The garden side of the house is also a public display of how much daylight the owner could afford to bring indoors.",
    "At the very top even the silhouette has holes in it. Against the sky you can pick out the initials of Elizabeth Shrewsbury, the formidable Bess of Hardwick.",
    "After dark the best guide to the length of an upstairs room might have been somebody walking through it with a candle."
  ], "discover/7_1", "Measure Florence in windows and rooftops", 4],
  ["173_2", "Why give Prudence a mirror?", "Among the fruit there’s a second, much smaller circle.", [
    "An arm lifts a pale disc against the blue. Set inside a round frame of its own, it looks a little like a working model of the whole relief.",
    "The woman represents Prudence. Her mirror suggests the need to examine herself before making a decision. A green snake coils across her white dress, its curves answering the sweep of her raised arm.",
    "Follow its curves down across the white drapery. For a moment the green seems to have escaped from the wreath, where leaves and fruit jostle one another all the way round the rim.",
    "The mirror tells us something about Prudence that a portrait of a thoughtful face alone might struggle to convey. She can turn the instrument of judgement back on herself.",
    "The shape of the relief puts us in a similar position. We face a circle containing a woman who faces a smaller circle. Her raised hand holds the mirror at much the height we might hold our own.",
    "Glazed terracotta has a particular advantage in a picture about looking into a polished surface. Watch for the little points of light on the fruit. Almost everything here can give back a glint."
  ], "discover/50_2", "Look for a reflection on a money changer’s table", 4],
  ["27_2", "How large a lap would hold a grown man?", "Start with the two faces. On that evidence alone, how far apart would you put Mary’s knees?", [
    "Christ is a grown man and his mother seems much the size you’d expect beside him. Now try to account for the width of her lap.",
    "By the time you reach the knees Mary seems to have acquired room for an extraordinary breadth of drapery. One great ridge of marble after another comes forward to meet us.",
    "All this extra room has a use. A grown body can lie across her almost as securely as a child. One arm is even free to turn an open palm towards us.",
    "Michelangelo signed the band that crosses Mary’s chest, adding that he was a Florentine. Stand far enough away for the letters to blur and the signature still has work to do.",
    "The band carries the eye down from Mary’s shoulder towards the long sweep of her son’s body.",
    "Look back at the hand tucked under Christ’s arm. The fingers press into the flesh. In that one small patch of yielding stone the full weight comes back."
  ], "discover/13_1", "See how many people it takes to lower this body", 4],
  ["135_3", "Picking up the censer", "Before anyone can swing this censer, there’s the small matter of sorting out the chains.", [
    "Incense goes inside. The smoke comes out through the elaborate openwork above. The long chains allow the person swinging the censer to keep a sensible distance from the heat.",
    "Lift one chain too soon and the whole thing will tip. Which loops on the floor would tighten first?",
    "An engraver could have drawn the censer hanging in use, its chains stretched into straight lines. Laying them down gives each length of metal a chance to twist, overlap and cast a shadow.",
    "At each crossing Schongauer has to decide which link goes underneath. He leaves a gap in its outline just wide enough for the next link to pass in front. A single line carried too far could solder two links together.",
    "Go back to the top and imagine all the chains pulled tight. How much of the small Gothic building in the middle would you still be able to see?"
  ], "discover/43_8", "See another print turn ink into metal", 5],
  ["141_4", "Sailing to Utopia", "Suppose you’ve booked passage to an island that doesn’t exist. What would you like to know before you sail?", [
    "The ships already in the harbour are reassuring. There are settlements on the higher ground and people down by the shore who might give you directions.",
    "Draw up a timetable. How long will the walk from the landing place to the first town take? The nearer sails are almost as tall as distant hills. Somewhere between the two the scale has slipped away.",
    "This is the island of Utopia. Thomas More even provides a witness to vouch for it.",
    "Down in the foreground is Raphael Hythloday, the traveller whose account More gives us in his book.",
    "The little conference in the foreground is worth a second glance. Which would convince you more, a map or someone who said he’d been there?"
  ], "discover/4_11", "Trace the traffic into a city with real gates", 5],
  ["146_1", "Who needs the spectacles now?", "Simon Bening has just taken off his spectacles to get a better look at us.", [
    "It’s easy to imagine settling down to work in his place. The light comes in over one shoulder. A page on the right is tilted to catch it.",
    "For a painter of miniatures, a self-portrait presents a particular nuisance.",
    "There’s the face in the mirror some way off, then the next minute brushstroke close at hand. Each glance from one to the other means a change of focus.",
    "Consider the work involved in painting the rim of a spectacle lens, including the tiny stretch where the world seen through the glass meets the world outside it.",
    "On a screen it is easy to make this portrait comfortably large. Shrink it back down until the rims start to go. Who needs help seeing whom now?"
  ], "discover/27_5", "See how close the Persian Sibyl holds her book", 5],
  ["147_1", "Why stop a prayer after two words?", "Read the little inscription at the bottom right and see where your eye goes next.", [
    "Mary and Elizabeth have come from opposite directions. Their hands join, their red and blue cloaks come together and the path disappears beneath their feet. This meeting of two expectant mothers is known as the Visitation.",
    "Below them, in gold capitals, are the words Deus in. In English that gives us ‘God’ followed by a preposition. The line stops just as the sentence is getting under way.",
    "The picture belongs to a book of hours, a collection of prayers for particular times of day. To its owner those few syllables would have been a cue to begin reading or reciting.",
    "The familiar opening asks God to come to the speaker’s assistance. The first words of a text are known as its incipit. Like the opening notes of a well-known song, they can call the rest to mind.",
    "The picture is doing something similar. A visitor who knew the story in Luke’s Gospel could supply Elizabeth’s greeting before turning the page.",
    "In the space of a single opening the reader has two beginnings to follow, the meeting of the women at the end of Mary’s journey and the first words of a prayer."
  ], "discover/194_1", "Find another interruption at the foot of a page", 5],
  ["149_2", "A stain on the back", "A portrait miniature, face down. What can we learn about the painting without turning it over?", [
    "The paper backing has been cut into a circle. A thin shadow runs round the edge and a scattering of brown marks gathers near the rim.",
    "A conservator identified the paper as an early addition. The backing is itself a record of someone taking care of the portrait.",
    "Near the top the colour darkens unevenly. The conservation notes record a water stain visible on both sides.",
    "Remember the position of that patch when you turn the miniature over. A variation in the blue that you might credit to the painter’s brush could be the work of water soaking through paper."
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
    "The men are still vigorously disputing the outcome. Down by their boots Holbein has already supplied the ending."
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
    "One broken lance can give us the direction of recession. A leg has to keep all its joints in the right places as it recedes.",
    "The commander on the white horse wears a headdress that rises high above the other riders. The length of a man’s body, seen from the feet, takes up scarcely more space.",
    "Turn him across the picture in your mind. How many of those broken lances would a man of his full height cover?"
  ], "discover/43_6", "Try counting legs in another cavalry charge", 6],
  ["19_4", "A wrong turn in Jerusalem", "Take a wrong turn in one of Memling’s courtyards and you can arrive several hours early.", [
    "At the upper left a procession approaches the town. Pick out Christ and follow him as far as you can. When you lose sight of him, look inside the buildings.",
    "Memling has opened several of them to the street. A doorway takes us from one episode of the Passion to the next, a wall keeps two crowds apart.",
    "The journey from the entry into Jerusalem to the Crucifixion and the Resurrection takes days. Here a whole city is busy with the events of those days at once.",
    "There are two people with time to spare. They kneel near the lower corners, well clear of the traffic.",
    "Which way would you go through the city if you started where each of them is kneeling?"
  ], "discover/49_1", "Follow a family through successive moments in a landscape", 6],
  ["20_4", "Why are the people in this family so small?", "How far back would a family have to stand for the children to look this small?", [
    "Begin at the outer edges. Parents kneel with their children. Behind them stand figures so tall that the first temptation is to put the families some way off in the distance.",
    "At the joins between the panels the landscape encourages you to carry on looking across. The scale changes with status. The kneeling family who commissioned the painting appear much smaller than the saints beside them. A patron can pay for an altarpiece and still have to look up to the company he keeps.",
    "The man kneeling on the left is Tommaso Portinari, a Florentine banker working in Bruges. His wife and daughter face inwards from the other wing. The painting was destined for a church in Florence.",
    "A commission on this scale made a public statement about the family. Having themselves painted small was one way of making that statement in the language of humility expected in a place of worship.",
    "In the middle, a party of small angels has secured some of the best places around the newborn child. The shepherds crowding in behind look enormous by comparison.",
    "Two jars of flowers stand near the newborn child. From our place in front of the picture we can get closer to him than the family who paid for it."
  ], "discover/20_5", "Get down to the level of the flowers", 6],
  ["17_12", "The flowers between two women", "A few flowers have escaped from a woman’s mouth. By the next figure there are enough to cover a dress.", [
    "Start on the right of Botticelli’s garden. The blue cheeks of the west wind bulge. The trees bend and the woman he catches turns her head back even as her feet carry her away.",
    "The little trail from her lips appears to lead straight into the flowered cloth beside her.",
    "In the story of Chloris and Flora these two women can be read as successive appearances of one person. Botticelli lets the flowers make the crossing between them.",
    "In Ovid’s Fasti, Flora looks back on the time when she was Chloris. She tells of the west wind’s pursuit of her and the garden that came into her possession. The woman telling the story knows what became of the frightened figure running away.",
    "Over on the left three women have linked hands to dance. How lightly their fingers touch after that uncomfortable grip on the right."
  ], "discover/17_13", "Watch another gust blow Venus towards the shore", 6],
  ["21_3", "What makes this garden look orderly from a distance?", "How long does the orderly ring around the pool survive when you enlarge the riders?", [
    "From a distance the middle of the garden looks orderly. A ring of riders circles a pool, and the curve of one animal’s back seems to lead straight into the next.",
    "In a larger view, the riders come apart into small groups. More than one person balances on a single animal. A back that looked like part of a neat curve becomes a precarious place to sit.",
    "Below the procession the fruit has got out of hand. A berry that would normally disappear into a mouth can occupy several people. Birds have acquired a similar advantage over their human neighbours.",
    "On the left wing a few figures stand well apart in a green landscape. Our eyes can travel a long way between one body and the next. In the middle panel almost every such interval has filled up.",
    "The ring gives us one place to recover our bearings. We can leave it to follow a smaller incident and find our way back by looking for the water.",
    "The circle is easiest to see when the individual riders are too small to distinguish. As they come into focus, the pattern breaks into a crowd of separate, improbable encounters."
  ], "discover/42_1", "Find a place to lie down after the festivities", 6],
  ["24_1", "The square behind Saint Peter", "The square looks almost empty. Then you notice somebody running.", [
    "A great many distinguished guests have come to witness the handing over of the keys. Almost all of them have agreed to stand in a single strip along the front of the square.",
    "Behind them is enough good paving for a parade. Its lines lead so insistently towards the central building that it takes an effort to stop halfway and see what the smaller people are up to.",
    "Several people are moving at speed. Arms are raised. Just behind one of the most solemn ceremonies in Christian art a crowd appears to be getting out of hand.",
    "The Vatican identifies two other episodes on the paving behind the main group. One concerns the payment of tribute, the other an attempt to stone Christ. Both take place at a much smaller scale than the ceremony in front.",
    "Perugino has found room for two other appearances of Christ in what looked at first like an expanse of spare paving.",
    "Come back to the keys passing from Christ to the kneeling Peter. Follow the lines of the pavement as far as they go and you arrive, very properly, at a door."
  ], "discover/28_1", "Watch a later crowd take possession of the steps", 6],
  ["42_26", "A queue in Bethlehem", "If you had just arrived in this village to register for the census, where would you go?", [
    "Over on the left a crowd has gathered at a window. At least the next arrivals know where to queue.",
    "Finding Mary and Joseph takes a little longer. She wears blue and rides a donkey. He has brought a saw large enough to advertise his trade from some distance away.",
    "Luke tells us why the couple had to travel to Bethlehem. Bruegel seems to have wondered what would happen if everybody else turned up at much the same time.",
    "He painted the panel in 1566. Anyone who had spent a winter in the Low Countries would have recognised one advantage of the weather he gave Bethlehem. The children have acquired a splendid stretch of extra ground to play on.",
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
    "He’s got a good grip on the door frame. Someone inside is trying to haul him in. You can see what he’s been offered by following the arms of the diners to the one pot they’re fighting over.",
    "The Fitzwilliam Museum gives us the menu. Mussels and root vegetables.",
    "Even the furniture looks hungry. The legs of the stools are much the same width as the legs of the people sitting on them. Under the table there’s a dog with little prospect of scraps.",
    "The verses beneath the engraving let the visitor speak for himself. He intends to eat in the fat kitchen for the rest of his life.",
    "It’s worth going back to the outstretched arm at the door. Is its owner really so keen to feed another mouth? Or might a man as well fed as this one be expected to bring something to supper?"
  ], "discover/42_6", "Find out who qualifies for dinner in the fat kitchen", 6],
  ["158_1", "Six panels and a missing neighbour", "Which would you trust to put these boards in order, the faces or the knees?", [
    "At head height the gathering has the reassuring order of a group photograph. Taller people at the back, kneeling figures in front, a fair chance of seeing nearly everybody.",
    "Imagine sliding out one of the narrower of the six panels and putting it at the other end. The line of heads at the back would survive the move surprisingly well.",
    "The museum shows these boards in individual frames. In a reproduction the gaps look narrow enough to ignore. In the original setting an architectural surround could have put a much greater distance between two neighbours.",
    "A glance that seems directed straight at the next person might once have crossed a stretch of carved wood. The order of the panels and the spacing between them are separate questions.",
    "Try the exercise again with the people on the floor. A turn of the shoulders or the angle of a knee can send your attention firmly towards a neighbour who has just gone missing.",
    "Which two boards would you now insist on keeping together?"
  ], "discover/20_4", "Watch another gathering cross the joins of an altarpiece", 6],
  ["0_1", "Who lives under the throne?", "Four men have found room beneath Mary’s feet. It’s fortunate they can stay seated.", [
    "The little building at the bottom of this picture has three arches, accommodation for four and a roof substantial enough to support a mother, a child and a great deal of furniture.",
    "The two men in the middle share an opening. Their neighbours each get one to themselves. Follow the direction of the faces at the sides and you begin the long climb towards the child.",
    "The Uffizi names them, from the left, as Jeremiah, Abraham, David and Isaiah. All four lived long before the birth of the child above them. Their presence brings the history Christians read as preparing for Christ into the building itself.",
    "The men occupy its foundations. The order in which the throne rises from the ground gives us an order in time as well.",
    "On the way up you pass ranks of angels. Each face gets its own bright circle of gold. Find enough floor for all those feet.",
    "The throne has found places for an entire company while keeping the best seat in the house for someone small enough to sit on a knee."
  ], "discover/1_2", "Exchange a throne for a window ledge", 7],
  ["1_2", "Which ledge could you put a finger on?", "The two ledges beneath the child look equally solid on a screen.", [
    "The lowest strip is part of the actual frame. Light in the room where the panel hangs can catch on its worn surface. A little way above it Duccio has painted another ledge.",
    "The wooden frame projects far enough to cast a shadow of its own. The shadows on the ledge above are made of paint.",
    "The Met records candle burns along the lower edge of the wooden frame. They are difficult to distinguish in this photograph. The damage is evidence of a real source of light close to the painted one.",
    "A flame placed near the panel could have picked up the gold around Mary’s head and thrown changing shadows along the projecting edges of the wood.",
    "Just behind the painted stone, the child reaches up to Mary’s veil. His fingers press the cloth against her face, giving us another, more intimate measure of distance.",
    "The whole object is roughly the size of a sheet of writing paper. Imagine holding it close enough for your thumb to rest on the frame, almost within reach of that other hand."
  ], "discover/0_1", "Move back far enough to see an entire throne", 7],
  ["3_6", "Three days looking for a twelve-year-old", "Mary has found her son in Jerusalem. He’s standing there with his arms folded.", [
    "There’s just room between them for Mary to put out a hand.",
    "Joseph occupies the difficult middle ground. His head turns towards the boy while a hand directs attention back towards Mary. You can almost supply the words a parent might use to get a conversation started.",
    "In Luke’s Gospel the boy is twelve. His parents have spent three days looking for him before finding him among the teachers in the Temple. Mary asks why he has caused them such distress. He answers with a question about his Father.",
    "Joseph’s position between them takes on a particular tenderness once we remember that the father Jesus means is God.",
    "The boy keeps each hand tucked close against the opposite arm. To take Mary’s hand he would first have to undo the tight knot he has made of his own."
  ], "discover/2_6", "Look at an embrace that leaves no room for argument", 7],
  ["9_8", "How do you recognise a hero from the pavement?", "Find the triangle of darkness beside David’s waist. How far away can you still see it?", [
    "A hand planted firmly on a hip is a useful way of announcing that the difficult part of the enterprise is over. It also lets a sculptor carve a very conspicuous hole.",
    "Back away from the screen. The fingers disappear quickly. The dark wedge between elbow and waist survives long after you have lost the expression on David’s face.",
    "A statue meant for a high position has to work at more than one distance. The carver standing beside it can see a change in the corners of a mouth. A spectator far below may see little more than a silhouette against the sky.",
    "The space enclosed by the bent arm survives that reduction. It gives the outline of David’s confidence a shape of its own.",
    "This marble figure was intended for a position high on Florence Cathedral. Imagine trying to identify the thing under the young man’s feet from down in the street. It helps considerably to know the story of Goliath in advance.",
    "The gesture has a longer reach than the evidence of victory. Long before you can tell what he has done, you can see how he feels about it."
  ], "discover/9_1", "Compare Donatello’s other solution in bronze", 7],
  ["12_4", "A message from the high windows", "Gabriel needs most of the width of the church. The other visitor slips in through a window.", [
    "At the bottom of this tall panel Gabriel’s wings spread across the columns. Mary’s blue gown almost touches the furniture opposite. Between them they’ve filled the church from side to side.",
    "Above their heads the church opens up. Rows of arches give way to narrow columns, then to high windows and a dark wooden ceiling.",
    "A white dove stands out against the shadow of an arch, above the leftmost of the three patterned windows behind Mary. Thin rays of gold lead back to a high window on the left.",
    "Lower down, fine gold letters carry Gabriel’s greeting towards Mary. The letters of her reply turn upside down, as though addressed to a reader above her.",
    "The dove comes down from the windows. The answer goes the other way. Between them they put the whole height of the church to use."
  ], "discover/3_1", "Follow another message across a field of gold", 7],
  ["14_9", "Did the angels rehearse this?", "The two angels seem to have settled everything in advance, right down to the height of their wrists.", [
    "Each has a curtain to draw back. The heavy folds rise at almost precisely the same angle.",
    "The green tunic on one side has gone over to the wings on the other. Once you start exchanging the parts it is difficult to stop.",
    "The matching figures encourage us to compare the two halves of Mary as well. Here the symmetry breaks. Her weight settles on one side and the line of one elbow projects beyond her waist.",
    "Mary props one hand at her hip. The other rests where the front of her dress has had to give a little to accommodate her pregnancy.",
    "The angels have opened the tent wide. That much smaller opening in the dress tells us why."
  ], "discover/17_12", "See a row of dancers break the symmetry", 7],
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
    "Above his head John tips a little water from a vessel. The last few inches of its journey are so much easier to follow than the stretch around Christ’s feet."
  ], "discover/28_4", "See how a weaver breaks up a reflection", 7],
  ["30_7", "Red above the high altar", "How small can you make this picture and still follow the movement of the man in red?", [
    "At the foot of the altarpiece a man has turned his back on us and thrown his arms up. We can look over his shoulder to see what has startled him.",
    "The red turns up again high above him in Mary’s dress. Her arms open out too. Carry the movement higher still and you meet the figure bending down from the top.",
    "The people at ground level have a much less satisfactory view than ours. A shelf of cloud and a crowd of small bodies hang directly over their heads.",
    "Titian painted the Assumption for the high altar of the Frari in Venice. Someone entering the church could see the great blocks of colour long before they could distinguish the expression on a single face.",
    "Across the length of the church the eye can travel up several metres of painted wood panel in an instant. Come closer and the rising diagonal of red becomes a man stretching after someone passing out of reach."
  ], "discover/2_7", "Watch another pair of arms fly backwards in grief", 7],
  ["43_1", "A truce in the Garden of Eden", "Which will move first, Eve’s hand or the cat’s paw?", [
    "The cat is lying so low between Adam and Eve that you might take it for a creature at rest. Then you notice how close the mouse has come.",
    "Above them, Eve takes fruit from a serpent. The stillness of the cat and mouse belongs to the peace of Eden, a peace the story tells us is about to end.",
    "The short marks across the cat’s coat change direction at its shoulder. Just above them, much longer lines curve around Adam’s leg. A shift in the length of a stroke takes us from fur to skin.",
    "The large pale bodies stand out against the woods even in a small reproduction. The mouse is liable to disappear altogether. Discovering it changes the scale at which the story matters.",
    "The consequences of the Fall will reach beyond the two human beings who make the choice. Here they extend to a patch of ground small enough to fit beneath a foot.",
    "From fruit to mouth, from paw to mouse. In each case Dürer has left just enough room for peace to last another second."
  ], "discover/43_8", "Inspect the skin of a much larger animal", 7],
  ["66_6", "Three kinds of light", "Compare the ceiling at the left, the distant hills and the great disc at the right.", [
    "On the left you could make a reasonable attempt at drawing a plan of the building. Light catches the ribs of the vault and leaves enough shadow under the arches to tell us where the next space begins.",
    "Further across, the view opens to hills and sky. You can judge distance by the gradual loss of colour and detail on the way towards the horizon.",
    "At the right all that patient assistance disappears. A body rises in a blaze of colour so intense that it becomes difficult to tell where the face ends and the surrounding light begins.",
    "The Isenheim Altarpiece could be opened in stages. The museum at Colmar associates this particular view with major feasts, especially those of the Virgin. The change in light would have arrived with a physical change in the object.",
    "An attendant moving the wings could bring the radiance of the Resurrection into view in a church where the actual daylight had scarcely altered.",
    "When the altarpiece opened to this view, all three effects appeared together. Light describes the shape of a building, opens up a distant landscape and, around the risen Christ, almost dissolves the outlines of a body."
  ], "discover/30_7", "See Titian lift a figure into golden light", 7],
  ["44_4", "A difficult customer for a portrait painter", "Hermann von Wedigh has closed his book on a thought that might have given Holbein pause.", [
    "A slip of paper sticks out between the pages at the corner of the table nearest us.",
    "Opposite it rest Wedigh’s folded hands. Between the nearest finger and the paper lies a stretch of empty green, just wide enough to make you feel you could reach in and take it.",
    "The Met connects the words on the slip with a line by the Roman playwright Terence. Flattery wins friends, while telling the truth makes enemies. A fragment of a sentence gives us an awkward question to put to the portrait itself.",
    "Imagine the conversation when the portrait was delivered. A man who advertises a preference for plain speaking can hardly complain if his painter takes him at his word."
  ], "discover/44_5", "Read the address on a merchant’s letter", 0],
  ["44_5", "An address in London", "At the far end of a gallery you could recognise this portrait by the cut of a coat. You’d have to come very close indeed to deliver the post.", [
    "The coat spreads almost the full width of the panel. Near the bottom, a little oblong of paper tilts across the dark cloth.",
    "The Met reads the address as Derick Berck at the Steelyard in London. The Steelyard was a base for German merchants. In a few strokes of paint we have a name, a city and a community to which he belonged.",
    "Follow the edge of the letter back into the black. A cuff and a few fingers slowly come into focus."
  ], "discover/153_2", "Catch a scholar in the act of writing", 0],
  ["65_8", "Luther in outline", "How much of this print could wear away before you stopped recognising Luther?", [
    "A thin line descends from the cap towards the ear. The cowl rises to meet it, leaving just a sliver of darkness between the two.",
    "Trace the single outline from forehead to lip. A fraction to either side and we’d have a different nose.",
    "In a full-face portrait the painter can make a nose project by changing the light on either side. In profile a single line against bare paper can give us the bridge, tip and angle of the nostril.",
    "A print intended to travel could afford to lose a little detail. The outline of Luther’s head could remain recognisable even when a faint impression lost some of the modelling inside it.",
    "Cover everything inside the outline except the ear. Can you still see the turn of the neck under the hood?"
  ], "discover/25_2", "Follow the outline of Giovanna’s profile", 0],
  ["43_20", "A prickly plant for a portrait", "Dürer has found a safe place to put his fingers.", [
    "There’s a short stretch of bare stem before the leaves begin. Above that, whichever way you approach the plant, a sharp point awaits you.",
    "He’s taking no chances. He’s using both hands.",
    "The Louvre suggests that the plant may be eryngium, sometimes called sea holly. One interpretation links it with a promise of fidelity and the possibility that Dürer painted the portrait for a betrothal.",
    "A good deal hangs on the identification of a plant in a young man’s hand. His cap offers a less contentious pleasure.",
    "The red ties branch off in much the same unruly fashion as the leaves."
  ], "discover/43_21", "Compare the needlework in a later self-portrait", 0],
  ["43_21", "The making of Dürer’s shirt", "How much work went into this self-portrait before Dürer picked up a brush?", [
    "On the sleeve at the left every narrow strip of dark cloth has had to be set at a slightly different angle as it comes over the shoulder.",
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
  ["43_30", "A crack in the king’s collection", "Four versions of a portrait survive. Which one did Charles I own?", [
    "In about 1639 Abraham van der Doort took stock of the king’s pictures. He noted an old man’s black cap, the colour of his gown and the disappearance of both hands inside his sleeves. An excellent description, with one drawback. A good copy would fit it too.",
    "Fortunately van der Doort carried on. The reddish background, he added, was ‘all crackt’.",
    "Today you could examine the picture quite closely and miss the crucial evidence. Someone has covered the cracks.",
    "The National Gallery describes the reddish paint as a single thick application that cracked while drying. Both the method and the colour raised doubts about the attribution. The Gallery considers this a likely copy of a lost portrait.",
    "So the closer we get to the king’s picture, the further we seem to get from Dürer.",
    "A copyist might match the fall of a sleeve. Who would think to reproduce an accident in the drying of the paint?"
  ], "discover/149_2", "Find clues on the back of a miniature", 0],
  ["148_1", "A cap in the middle of a sentence", "Try reading round the rim of this miniature while keeping the young duke upright.", [
    "His rank is spelt out on the left. Follow the letters upwards and you run straight into Henry’s cap.",
    "On the far side the writing heads downhill again. The cap does the work of a punctuation mark.",
    "A second inscription runs straight across the blue. The head interrupts it too, but the two ends sit on a horizontal line. It takes much less effort to connect them.",
    "The two arrangements give the miniature different characters. Read around the edge and it has something of the formality of a medal. Read across the centre and we are face to face with a boy.",
    "Give the miniature a quarter turn in your imagination. The letters come obligingly upright. The duke, unfortunately, goes over on his side."
  ], "discover/155_2", "Read a painter’s name round another circle", 0],
  ["149_1", "An age without a name", "Someone went to the trouble of recording this young woman’s age. A name would have been handy.", [
    "Read the marks on the blue in two groups. The little raised circle belongs with the letters on the left. On the right the row of upright strokes runs almost into the edge.",
    "She was eighteen. The omission that frustrates us now might have seemed perfectly sensible to the first owner.",
    "If someone handed you a photograph of a close friend, you might well write the year on the back. Would you bother to add your friend’s name?",
    "The age does let us test suggestions. A proposed sitter must have been eighteen at a date consistent with the clothes, the painting technique and the history of the miniature.",
    "The date needs to come from somewhere else. Start by assuming we know her name, use her eighteenth birthday to date the portrait and we’ve proved precisely nothing.",
    "Meanwhile, there she is at eighteen. Somewhere along the way we’ve lost the one piece of information too obvious to write down."
  ], "discover/149_2", "See the back of this miniature", 0],
  ["152_1", "Which would you paint first?", "There’s a difficulty waiting for whoever finishes this collar.", [
    "Enlarge until the lower end of the beard begins to dissolve. It comes down further on our left, to a long point with a few neighbouring threads. In the pale space immediately beyond, the collar is mapped in a couple of slanting lines.",
    "A brush loaded with white has two ways past the beard. Steer round every last hair or paint straight over the ends.",
    "The second option means coming back later with a fine brush to put the hairs back. Once the collar is finished we may never know which route the painter took.",
    "Move outwards until the little ring above the frame comes back into view. The face that filled your screen has become something a person could carry.",
    "At that smaller scale the few lines beneath the chin already suggest the shape of a collar. The face is clear enough to recognise before the clothes have acquired much colour."
  ], "discover/150_2", "Inspect a collar in full splendour", 0],
  ["153_2", "An interruption", "Call Guillaume Budé’s name. How much of him turns towards you?", [
    "A thin line crosses the blue at the left and almost disappears against a black sleeve. It emerges below his fingers as the point of a quill touching the page.",
    "The Met translates the thought in Budé’s book. Getting what you want is a pleasure. A greater achievement is to learn to want only what you need.",
    "A royal librarian could have surrounded himself with shelves of possessions. Budé has room for one open volume, a pen and a moment to consider what he has written.",
    "His face has turned towards us. One hand keeps the book open. The other has scarcely stirred.",
    "Whatever you wanted to ask him, now would be a good time.",
    "He’s kept his place twice over, with a finger and a pen."
  ], "discover/27_5", "Look over the shoulder of a reader", 0],
  ["154_1", "Which leaf belongs to the book?", "There are two portraits to inspect here. One of the sitters has a serrated edge.", [
    "At the lower right a leaf branches from a stem. Beside it another kind of leaf bends at the gutter of a book and catches just enough light to stand out against a dark sleeve.",
    "Pierre Quthe was an apothecary. He could afford a little flattery over the cut of his hair. He’d have good professional reasons to insist on the exact shape of a leaf.",
    "The inscription gives us a relationship that would be much harder to establish from the furnishings. In the Latin dedication François Clouet calls Quthe a friend.",
    "Which of the two friends would be quicker to spot a small error? Clouet in a drawing of Quthe’s face, or Quthe in a drawing of the plant?"
  ], "discover/20_5", "Sort living flowers from painted ones", 0],
  ["150_2", "Two queens in a drawer", "Suppose you had to send someone to fetch this miniature of Elizabeth from a drawer containing several more. What instructions would you give?", [
    "The gold bars get smaller as they climb the dark rolls of cloth at her shoulders. A useful clue, if your messenger has good eyesight.",
    "A pale line runs down from the ruff on our right. Would you risk calling it fur?",
    "When you reach the hands the long descent divides into a set of short, nearly horizontal fingers. All that glitter comes to rest on them.",
    "An early keeper of Charles I’s pictures, Abraham van der Doort, could record something we lose when we see the portrait as a disc against a plain background. He had a white ivory box to describe as well.",
    "For a person looking through a collection, the first clue to the sitter might have been the feel of the container before the lid was even opened.",
    "There’s a simpler way to rule out at least one of the other portraits. Ask for the one that includes her hands."
  ], "discover/150_1", "See where the other portrait ends", 0],
  ["4_5", "The last tile before the gold", "In 1344 Siena’s municipal tax office acquired an Annunciation in which you can measure almost half a room.", [
    "Start with a pale tile at the bottom of Ambrogio Lorenzetti’s panel. The next row is a little shallower, the one beyond shallower still. Then the pavement gives out.",
    "The floor recedes towards a gold background. There is no line of skirting or back wall to tell us where the room ends. Even the colour of the gold changes as it catches the light.",
    "Gold leaf responds to the light in the room where the panel hangs. From one angle a patch glows. From another the same patch can look almost brown. The painted tiles keep their pattern through both changes.",
    "In a photograph we all see the gold from the same angle. Someone walking past the panel might see the furthest part of the room change with every step.",
    "Some of the most useful clues to the size of the floor are hidden beneath the folds of Mary’s robe. A line between two tiles runs up to the cloth and vanishes. We can make a fair guess at where it continues underneath.",
    "We can make a fair guess at the distance from Gabriel to Mary. How far is it from either of them to the gold?"
  ], "discover/17_18", "Enter a room with a view beyond the tiles", 1],
  ["11_2", "A Crucifixion at the foot of the throne", "Between the two kneeling men there’s just enough room for another scene.", [
    "You may need to enlarge the foreground to find the tiny Crucifixion at the foot of this large picture.",
    "Start at the Virgin’s head, come straight down the throne and continue across the carpet to the edge. You arrive at a second image of her son, now grown up and dead.",
    "Look back up to the baby. Only a few inches of throne separate the two moments on your screen. In the story almost an entire lifetime comes between them.",
    "The kneeling men are Cosmas and Damian, saints with particular significance for the Medici patrons. Fra Angelico painted the panel for the high altar of San Marco in Florence.",
    "At Mass the people in front of it would have been remembering Christ’s sacrifice. The little Crucifixion comes down to the edge of the painted world, close to the altar where that act of remembrance took place.",
    "The two men in front have left a clear way in for us. Walking up that carpet towards Mary’s throne we would meet the end of Christ’s life before its beginning."
  ], "discover/27_2", "See the mother holding her grown son", 1],
  ["13_6", "Directions for a late arrival", "Where in this crowded church is Mass being said?", [
    "For a baptism I’d send you to the left, near the front. To visit a dying parishioner I’d take you across to the bed on the right. For Mass we’ll need to find a way past the crowd.",
    "The big cross is a useful landmark and an appalling obstruction. Through the narrow interval beside its upright, far back in the middle panel, you can just make out a priest at the altar.",
    "At Mass the priest raises the consecrated bread. In the painting that small pale object and the body on the cross appear along much the same line of sight.",
    "For the worshippers the connection between them was central to the sacrament. The scale of the cross makes the connection visible even from a position far behind the people standing closest to the altar.",
    "An immense cross rises through the middle of the building. Beside it the congregation seems to be getting on with a lifetime’s business from birth to death.",
    "An arch carries on across the join between panels. For much of our journey we’ve walked straight through the carpenter’s divisions."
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
    "If we printed the whole photograph in a book we could turn the volume in our hands. A visitor to the chapel has to turn instead. The Vatican plan helps recover the relation of these painted seats to the long walls below.",
    "The scenes along the centre of the ceiling change direction too. The long sides of the room provide a steady guide to the arrangement, even as individual figures turn.",
    "The curved surface of the vault changes the experience again. The great seated prophets and sibyls occupy the transition between wall and ceiling. From below they seem to sit above us on the sides of a building.",
    "A photograph that spreads both sides out on a flat page trades that experience for something useful. We can compare figures facing each other across the chapel without moving our heads.",
    "In the chapel the seated figures have a floor in common. It’s the one under your feet."
  ], "discover/27_5", "Move close enough to see one reader’s book", 1],
  ["33_13", "Work goes on at the Last Supper", "At the far end of the table the light grows faint. The work of serving a meal goes on.", [
    "A woman has gone down on one knee beside a basket. Above her a man seems about to cross behind her with a load held high. The space between the basket and the nearest corner of the table is dark.",
    "Look long enough for a passage to open up behind the kneeling figure and you will find a second company of people getting on with the work of the meal.",
    "Tintoretto painted the scene for the right side of the sanctuary at San Giorgio Maggiore in Venice. Someone looking towards the high altar would meet the canvas at an angle.",
    "The table runs away from us in much the way a real table might if we passed its end. It gives the people carrying dishes a route between our space and the meal in progress.",
    "Find the lamp. The brilliant disturbance above the meal gives the air almost as much activity as the floor.",
    "Try laying a cloth on this table in imagination. Someone at the far end will have to catch it. How many of the guests would notice you trying?"
  ], "discover/22_100", "Move round to the long side of Leonardo’s table", 1],
  ["81_1", "Is that a table or a tray?", "The meal has arrived. Has anyone put it down yet?", [
    "Below the great expanse of red bedcover there’s a much smaller piece of striped cloth. Follow a stripe to the point where it turns over the edge.",
    "There are plates on top, a hand close to the edge, a vessel held a little higher and a woman below whose head seems almost to support the whole arrangement. Is this a table or something that someone could carry?",
    "There is scarcely room to fit a table leg beneath the cloth without running into a woman. A tray would explain the position of the hands. We can see the meal far more clearly than the support.",
    "The scene is the birth of Mary. Food for the mother and water for the baby have to arrive in the room together. Several people have their hands occupied carrying or offering things.",
    "A tray would make this a moment in the delivery of a meal. A table would suggest that the room has already been arranged for it. The distinction changes how long we expect the women to stay.",
    "The painter has told us exactly where the cloth bends. As for what’s underneath, a table could hide its legs very nicely in this crowd."
  ], "discover/5_9", "Look through to the visitors waiting outside", 1],
  ["154_2", "Getting the bath ready", "Start at the far wall. How many people would have to move to let a full vessel through?", [
    "Look past the rim of the bath to the middle of the far wall. A woman leans over a vessel. One arm comes round its belly, the other rises towards the handle. Now compare the curve of her arm with the one round the infant.",
    "A rounded burden, an arm underneath and a head inclined to one side make the two women unexpectedly close in spite of the floor between them. The suggestion that one supplies hot water makes practical sense. The picture never shows her pouring it.",
    "Warm water won’t wait. Somebody has to heat it, carry it across the room and fill the bath before it cools.",
    "The woman with the child has both arms occupied. The woman at the back may have done just as much to make this bath possible."
  ], "discover/25_1", "Follow the water into another busy household", 1],
  ["161_2", "The brightest thing in the room", "An angel has come to visit Mary. Why do we keep looking over their heads?", [
    "Make the picture small enough for the shadows to run together. A white sleeve rises on the left. A red dress breaks at the knee and trails across the floor.",
    "That’s enough to see two people kneeling. Above them, one bright rectangle seems to demand just as much attention.",
    "Put a fingertip over that bright patch. How much more room do the figures below seem to have for their conversation?",
    "In a larger view the bright rectangle resolves into buildings beyond the room. Other small patches of light higher up belong to pictures hanging inside it.",
    "A window and a picture share much the same outline in a dark room. One opens the wall to the world outside. The other brings a separate scene into the story of the Annunciation.",
    "A little window can compete quite successfully with an angel."
  ], "discover/12_4", "Follow a visitor through a high window", 1],
  ["168_1", "The stag that survived", "At Hardwick Old Hall the most useful clue to the identity of a family is just above a ragged break in the plaster.", [
    "Begin at the great dark hearth. Run up the stone at the right until you meet the broken edge.",
    "Trace that edge up and back. The missing piece takes away much of the middle of an elaborate surround. At the very top a small animal has escaped the general loss.",
    "The stag has a family association, although the sources disagree over which family to name. Historic England identifies the Hardwick crest here. The photograph’s description connects the animal with the Cavendishes.",
    "Two questions that sound almost identical turn out to need quite different evidence. What animal is it? Whose animal is it?"
  ], "discover/167_2", "Compare a house that kept its windows", 1],
  ["168_2", "How did a wood get so close to the ceiling?", "What would you have to stand on to walk between those trees?", [
    "The wood begins high up the wall. The treetops almost brush the ceiling, leaving very little sky for anyone walking underneath.",
    "At the foot of the trees are people and animals. Beneath them a long straight moulding marks the point where the woodland ends and the wall hangings begin.",
    "The National Trust identifies the court of Diana, goddess of the hunt, on the north side of the chamber. A forest gives the company a setting that can extend almost indefinitely along a wall.",
    "The people gathered in the room below had a corresponding view outdoors through the windows. A turn of the head could exchange a real estate for a woodland populated by figures from myth.",
    "The height of this frieze matters in a furnished room. People standing against the wall could hide the lower decoration without interrupting the line of trees above their heads.",
    "By the window on the left the wood turns the corner. Stand in the middle and follow it round and the room begins to feel like a clearing."
  ], "discover/15_7", "Step onto the ground in a painted forest", 1],
  ["24_3", "Can you recognise a man by the way he stands?", "Cover the heads. Who looks most sure of himself now?", [
    "Start at shoe level. On the left two men plant their feet wide apart. Further along, long gowns hide most of the legs. Below the shoes runs another line, made up of names.",
    "The man with the enormous shield has a much smaller, verbal means of distinguishing himself from his neighbours. The tilt of the photograph makes it worth checking where each name begins against the feet above it.",
    "Notice how much elbow room each of these distinguished men has been allowed. A weapon or a sweep of cloak can claim as much space as a body.",
    "These figures look down on a room where Perugia’s money changers received the public. Benches and a tribunal occupied space below the paintings. The standing men belonged to the company a visitor met on official business.",
    "A posture that looks cautious in isolation might read as prudence in that setting. The purpose of a room can influence the character we give to a painted stranger.",
    "Give the men back their faces. Does the man with the firmest footing still look the most confident?"
  ], "discover/158_1", "Rearrange a gathering by following the knees", 1],
  ["48_3", "Which of these people is made of stone?", "One man needs a stick to stand upright. His smaller neighbour has the weight of a building on his back.", [
    "Start at the discarded shoes on the right. Look inwards for Joseph with his stick and outwards for the little man under the column.",
    "The long strip of reddish stone at the right leads down from the carvings above the arch to the small figure below. His shoulders come just where we might expect the column to meet a base.",
    "The National Gallery of Art in Washington identifies Adam and Eve on the columns and scenes of the Fall above them.",
    "The architecture brings an earlier story into the Nativity. A Christian viewer could see the reason for Christ’s coming in the carved figures around the opening, before looking through it to the baby on the ground.",
    "Joseph could step across the threshold. His neighbour is part of it."
  ], "discover/12_1", "Step round another abandoned pair of shoes", 1],
  ["70_2", "A boat on the river at Heidelberg", "How many strokes of the pen does it take to launch a boat?", [
    "There’s room for a small fleet on this stretch of pale paper. At first the one boat I can make out consists of a long line and an upright.",
    "Look along the hull for the small interruption made by the people on board. Without those few uneven marks it would be hard to guess how long the boat was. A person gives us a scale.",
    "The Met identifies the town as Heidelberg and dates the sheet to about 1588–89. The brown ink gives the buildings their edges. A wash, ink diluted so that it spreads in a transparent layer, can extend a shadow across a larger area.",
    "On the river the most economical resource is the paper itself. The pale intervals between strokes let light run under the boat.",
    "The castle has required much more labour. Pick a roof high on the bank and see how far you can follow its walls towards the water.",
    "Cover the boat and see how much harder it is to judge the height of the towers."
  ], "discover/22_6", "Count the lines in a distant field", 2],
  ["42_12", "Measuring a ship with an oar", "For a sense of the size of the ships at anchor, start with the rowers at the bottom left.", [
    "Their oars cut diagonally across the horizontal marks on the water. Whatever the size of this print on your screen, an oar still has to be a length a person can handle.",
    "A little further right, a boat almost disappears against the ripples beside the nearest ship. Enlarge the stern until you can separate the two hulls.",
    "How many lengths of that little boat would it take to reach the deck? Even at the crest of a wave the crew would have a climb ahead of them.",
    "Try the same trick with a ship further out and the reckoning goes awry. We need the two vessels close alongside each other to judge their relative size."
  ], "discover/28_4", "See how little room a catch can leave in a boat", 2],
  ["42_11", "A hermit’s house among the trees", "In this stretch of mountain country the surest sign of human habitation is a change in the angle of a few trees.", [
    "At the far right four or five tree trunks rise as straight as the pipes of an organ. Immediately below them another set of trunks lies at an angle. Someone has cut them, brought them together and contrived to make a roof.",
    "There’s just enough room underneath for somebody to live. Who would you expect to find there?",
    "The Latin title below the landscape names the penitent Magdalene. A patch of shelter that might have belonged to a woodcutter becomes the place where a woman has withdrawn to pray.",
    "Read the title first and the mountains are a place to search for her. Begin with the mountains and you might pass her by altogether."
  ], "discover/18_8", "See what Saint Francis has made of his retreat", 2],
  ["43_9", "Why has the hunt stopped?", "Ask a hound and a huntsman why they’ve stopped and you might get very different answers.", [
    "One dog stretches across the foreground, head still raised. Its companions face so many ways that the direction of the chase is anybody’s guess.",
    "One dog sits upright with its back to us. Just above it, beyond the horse’s saddle, a stag stands among the trees. A small crucifix rises between its antlers.",
    "On the left Eustace kneels facing the stag, with both hands raised. The cross explains why he has stopped. His horse stands beside him with an empty saddle.",
    "The hunt has also reversed the direction of attention. A rider with a pack of dogs ought to be able to send the stag running. Here the stag stands high and still while the hunter has got down on his knees.",
    "The unoccupied saddle marks the change. We can see exactly where Eustace was a few moments before the encounter.",
    "Between the stag’s antlers Eustace has seen enough to change his life. Down in the grass the dogs are still waiting for the signal to start again."
  ], "discover/15_7", "Send the dogs back into the trees", 2],
  ["43_10", "A knight in a narrow lane", "What’s the turning circle of a lance?", [
    "The shaft runs out of the picture at the upper right. We have to allow for a length of weapon we can’t even see.",
    "Follow it down over the foliage to the rider. The point of a weapon can command a great deal of country on an open field. In a narrow lane it can get caught in a tree.",
    "A horse can bend its neck and adjust its footing from one step to the next. A long straight shaft has to turn all at once. A small movement at the rider’s hand describes a much wider arc at the tip.",
    "Down by the horse’s feet the dog can turn in an instant and get under almost anything.",
    "Which of the three has the easiest journey to the distant buildings? My money’s on the dog."
  ], "discover/44_7", "Find out what armour leaves exposed", 2],
  ["43_29", "What are the travellers missing behind them?", "Hide the sky. How much of a hurry would you say these people were in?", [
    "Lot looks down the road ahead. One daughter has a great blue bundle balanced on her head and every reason to keep her neck steady.",
    "The other has a box to carry and what looks like a quantity of provisions hanging from a stick. None of the three has much opportunity to admire what the painter has done with the sky.",
    "Look for the small horizontal patches of colour at the foot of the great columns of smoke. A city has become a narrow strip of land.",
    "In Genesis the family is warned to flee without looking back. Lot’s wife disobeys and becomes a pillar of salt. The direction in which these travellers look is a matter of survival.",
    "Dürer gives the spectator a freedom denied to the people on the road. We can keep returning to the burning city, looking for the very thing they have been told to put behind them.",
    "When you put the sky back, try keeping your own eyes on the road."
  ], "discover/29_3", "Wait for another sky to break open", 2],
  ["18_10", "How do you get onto this terrace?", "A man in brown appears to have joined the children on the terrace. Try finding his feet.", [
    "The white balustrade cuts across his body at just the height to make the question difficult.",
    "Look again at his elbows. He is leaning into a space from which the rest of him is excluded.",
    "The low rail lets us see the landscape right across the terrace. It also separates people who seem at first to belong to one gathering. An arm resting on the stone can put a body firmly on the far side.",
    "Suppose one of the children wanted to take him by the hand. Where would they have to go to get round that rail?"
  ], "discover/5_9", "Try entering a room through its missing wall", 2],
  ["1_3", "Outside the stable", "The two men on either side have brought a great deal of reading matter to a birth.", [
    "One wears lilac, the other blue. Both can stand at their full height against the gold. Under the roof between them almost everybody has to bend or kneel.",
    "The scrolls identify them as speakers. The words they carry invite us to understand the birth as the fulfilment of something foretold.",
    "The National Gallery of Art catalogues the three fields as parts of a single poplar panel. What looks like a division into separate objects is a division the artist could plan across one continuous piece of wood.",
    "The prophets have enough room to unroll their words. The centre needs a much wider space for all the people and animals involved in the event those words anticipate.",
    "The shepherds and angels share the space of the stable and the hillside. The prophets stand apart from the event they announce, each within a narrow painted border.",
    "At the bottom edge the women bathing the baby are tiny beside the prophets. Line up their feet and see how far the women would have to grow to join them."
  ], "discover/3_1", "See how a line of gold joins two separated figures", 2],
  ["14_1", "A poor choice of pillow", "Which of the guards is going to wake up with the stiffest neck?", [
    "One has had the sense to cushion his head on his arms. His neighbour has let his head fall back against the edge of the tomb.",
    "The figure in blue nearest us has twisted away so far that the back of his head and the slope of his back almost form one continuous surface. Each time you find a possible point of rest, something seems likely to give way.",
    "Follow the upright staff into the sky. Against the muddle of bodies on the ground that straight line has almost the force of an order to stand up.",
    "Piero painted the Resurrection in the civic palace of Sansepolcro. The town’s name means Holy Sepulchre. A person entering on public business would encounter an image of the tomb that gave the town its name.",
    "The guards have been posted to keep watch. In a room where other men were charged with looking after a community, their collective failure might carry a particular sting.",
    "Beyond these heavy sleepers the landscape is stirring. Compare the trees to either side of Christ."
  ], "discover/16_2", "Meet three more sleepers in dangerous country", 2],
  ["49_2", "An offer from the baby", "Try identifying the object in the baby’s fist from the little glint that escapes between his fingers.", [
    "The transparent sleeve makes the course of his arm easy to follow. The trouble starts at the cuff.",
    "All we have to go on is a flash of light, a short dark bar and a curve against the brown of the mantle.",
    "The Met identifies a spoon. Turn a spoon sideways and the bowl and handle are easy to recognise. Offer it to someone sitting opposite and most of its length disappears.",
    "Painters call the apparent shortening of an object pointing towards us foreshortening. The spoon presents a harder test than the arm. Even seen end on, an arm has a cuff, a wrist and fingers to help us follow it.",
    "Usually it’s the child who sits waiting with an open mouth. Here we seem to be on the receiving end."
  ], "discover/47_1", "See what a pin does to fine linen", 2],
  ["67_2", "Losing sight of Paul", "Somewhere ahead of us a man’s life has just changed. We have an uninterrupted view of the back of a horse.", [
    "The riders have come to a halt. Armed men on either side of the horse make a second screen. Above their weapons a great wall of bare rock cuts off the sky.",
    "The title promises a conversion. So far the experience is more like arriving late at the scene of an accident.",
    "In the story told in Acts, a light from heaven interrupts the journey of Saul, later known as Paul, to Damascus. His companions experience the interruption without understanding it in quite the way he does.",
    "Suppose the crowd parted and we had a perfect view. We might see a fallen rider and the light that brought him down. How would we know what he now believed?"
  ], "discover/19_4", "Look down into the streets of Memling’s Jerusalem", 2],
  ["82_1", "What woke the shepherd?", "The shepherd is awake from the waist up.", [
    "One hand comes up against a shaft of light. The other is still planted on the rock by his stick. His legs lie stretched out along the hillside.",
    "Behind him a second figure curls over, arms drawn up around the head. The two men give us a sense of how suddenly the light has broken in on them.",
    "This is the announcement of Christ’s birth to the shepherds. In this detail we see the news arrive through its effect on the people who hear it.",
    "The crop matters here. The scene belongs to the frescoes of the Baroncelli Chapel in Santa Croce, Florence. Our view cuts across the hillside and concentrates on the people receiving the message.",
    "A raised hand can mean several things on its own. With the brightest part of the light falling behind the fingers it becomes possible to feel the need to shield one’s eyes.",
    "Down at the left the dog has raised its nose. The news has yet to reach the sheep."
  ], "discover/2_7", "Watch a whole sky fill with angels", 2],
  ["5_4", "Taking Christ down from the cross", "At what point can the man on the ladder let go?", [
    "Pietro Lorenzetti has caught the moment when the weight of Christ’s body is passing from the cross to the people below.",
    "A painter has to account for the point at which a body fixed upright becomes a weight that several people must share. A hand at the wrist can guide an arm. It takes shoulders and bent backs to support a chest.",
    "One man gets a shoulder under an arm. Someone further down must be ready to take the legs.",
    "And the man leaning out from the ladder has a second body to look after. How much of his own weight can he safely put on that narrow rung?"
  ], "discover/13_1", "Watch a second body begin to fall", 3],
  ["8_7", "Can stone flinch?", "A row of straight columns makes the smallest movement of Christ’s back visible.", [
    "Start at his feet and run a line up parallel to the nearest column. How far have his hips shifted to the side by the time you reach his waist?",
    "The deviation is small. It becomes painfully clear against a row of things that cannot bend.",
    "This small relief belongs to a door with twenty-eight panels. The lobed outline repeats from one scene to the next. A visitor can recognise the shape of the frame long before making out the people inside it.",
    "Against that regular boundary a slight bend in the central body stands out. The straight architecture gives us a measure of how far Christ has recoiled.",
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
  ["20_2", "A place at Mary’s bedside", "Two seated men have taken the places closest to us. Can we get past them?", [
    "The blue coverlet offers a clear route for the eye. Anyone trying to walk that way would run straight into the man in pink with his back to the bed.",
    "His knees make an awkward angle across the way in. Across from him another figure bends towards the mattress. There is just enough floor showing between the two for the idea of an entrance to persist.",
    "The panel has lost some of its edges. During conservation between 2018 and 2022, traces of a curtain came to light at the upper left and lower right.",
    "A curtain could have given the scene another boundary, between the people gathered inside and a visitor just arriving. The sense of being pressed up against the bed may owe something to what has happened to the painting since it was made.",
    "Above the bed Christ appears in a circle of angels. The opening is wide enough for the whole company to gather there without disturbing a single fold of the coverlet.",
    "The people closest to Mary have bent over her. From our place at the back we can see above their heads to what’s happening over the bed."
  ], "discover/2_7", "Try finding a place among Giotto’s mourners", 3],
  ["24_4", "Can you work out who is fighting whom?", "At close quarters even deciding whose arm belongs to whom becomes difficult.", [
    "A small red shield catches the light to the left of the middle of the fight. Move one figure further left and follow her outstretched arm down to the little winged figure on the ground. A large combatant has found a small adversary.",
    "Try to keep that pair together while following the long weapons across the bodies beside them. A convenient rule for looking at a battle, that the person nearest you must be the one you are fighting, keeps breaking down.",
    "Isabella d’Este, who commissioned the painting, left unusually detailed instructions for the contest between Love and Chastity. The contract even refers to a small drawing. At the planning stage it was possible to assign roles and opponents with some precision.",
    "The finished painting gives us the experience of trying to recognise those carefully assigned parts once the fighting has begun.",
    "Two tall trees stand at a civil distance from one another. Their branches scarcely interrupt the view of the hills beyond the battle.",
    "Imagine the landscape a few minutes after everybody has left. Would there be any way of telling where Love had been fighting Chastity?"
  ], "discover/17_12", "Find out what happens when the fighting turns into a dance", 3],
  ["26_3", "Two sorts of water", "There’s water on the far side of the window and a little on Christ’s cheek.", [
    "Beside the opening a long-stemmed vessel stands so close to the edge of its ledge that a movement of the elbow might send it over.",
    "You have to look a second time to work out whether the elbow could possibly reach it. The two things are neighbours on the painted surface. We have little evidence for the distance between them inside the room.",
    "The Brera draws attention to the tears on Christ’s face. They are difficult to pick out in a small reproduction. A drop is most easily seen where it changes the way the light falls on the skin.",
    "It’s a short trip across the painted surface from a bead of moisture on a cheek to the far shore. Think how far your eye would have to refocus to make it in life.",
    "Cover the opening completely. The air seems to go out of the picture. Even the little stretch of skin between the neck and shoulder feels more tightly confined.",
    "Uncover the strip of sky first. How little of the view do you need to restore a sense of distance?"
  ], "discover/18_10", "Step out onto a terrace overlooking another stretch of water", 3],
  ["140_3", "An objection from Peter", "Peter’s hands are protesting. His foot seems to have agreed.", [
    "A heel rests inside the shallow basin. Follow the blue up from the bent knee to the hand held close to the apostle’s face.",
    "Christ, on his knees with a length of white linen, has paused to raise a finger in reply.",
    "In John’s Gospel Peter objects to his master doing a servant’s work. When Jesus tells him what it would mean to refuse, Peter asks to have his hands and head washed too.",
    "The painter has to catch the argument somewhere between those two replies. A hand held up in protest is already close to the position it would take if Peter wanted to offer it for washing."
  ], "discover/3_6", "See another dispute conducted almost entirely with hands", 3],
  ["157_3", "Whose hand is that near the blind man’s face?", "Begin with the shoulders. Starting at the fingertips can land you on the wrong side of the street.", [
    "On the left Christ bends towards the kneeling man. From the right another arm reaches across the paving.",
    "It stops a long way short of the kneeling man. It is easy at a glance to recruit this extra arm to the business of curing him.",
    "Behind this little knot of hands a generous avenue opens between the buildings. How much easier it is to place the people at the far end.",
    "Try it again from the shoulders. The confusion lasts only a second or two, long enough to catch yourself in the act of making sense of what you see."
  ], "discover/43_23", "Untangle a dispute in a forest of fingers", 3],
  ["162_2", "How long does it take to open your hands?", "Start at the left. How many hands are free to answer the angel?", [
    "Three dark veils make a row of little arches. Beneath the furthest one a woman has both hands full looking after an elaborate object.",
    "Move one place to the right and the fingers meet in prayer. At the end of the row two hands open out towards the messenger. You could read the whole row as a single gesture gradually unfolding.",
    "The title names three saints, Clare, Agnes and Colette. Their similar habits tell us more readily what they have in common than which name belongs to each face.",
    "A distinctive object can help with an identification. Here the vessel also does something more immediate. It keeps one woman’s hands occupied at a moment when her companions are free to respond to the visitor.",
    "Above them the angel lifts a hand against a tall opening. The pale sleeve stands out against the dark wall, directly over the open hands of the woman nearest him.",
    "Read the hands from left to right and the scene seems to unfold in time. A firm grip loosens into prayer, then the palms open in surprise."
  ], "discover/3_1", "Follow a message towards a single listener", 3],
  ["43_23", "Keeping count in the Temple", "Six older men, a boy and a considerable surplus of hands. Can you find a pair for everyone?", [
    "Begin at the lower left, where two hands have come to rest one over the other on a solid book.",
    "Move across to the second book. The hand which keeps its pages apart is doing a different job. Someone has either just found his place or means to be able to get back to it in a hurry.",
    "Luke tells us that the twelve-year-old Jesus sat among the teachers in the Temple, listening and asking questions. Dürer brings the participants so close together that we have little sense of the building around them.",
    "A hand laid across a book can hold a place in a written argument. A finger set against another finger keeps a place in an argument being made aloud.",
    "For all the books the learned men have brought, the boy seems perfectly well equipped with ten fingers."
  ], "discover/27_4", "Measure the distance between two much quieter fingers", 3],
  ["163_2", "Who has room to move at the tomb?", "There’s a sword in the way of the mourners.", [
    "At the foot of the tomb a man bends over the pale rim, his sleeve almost touching Christ’s legs. Watch what would happen behind him if he turned to take more of the weight.",
    "A sword hangs at his belt, the hilt projecting behind him. Even a small turn of his body would carry it towards the people crowded at his back.",
    "The Lisbon catalogue identifies the man at Christ’s head as Joseph of Arimathea. In the Gospel account he obtains permission to take the body away for burial.",
    "Notice the faces just above the heads of the bearers. Some of the people best placed to see what needs doing have almost no room to help.",
    "One woman has found room for an immense gesture. Both arms go straight up."
  ], "discover/27_2", "See the same weight resting on a single lap", 3],
  ["65_9", "Two coats of arms in a tree", "Before tackling the judgement of Paris, try an easier exercise in recognition up in the branches.", [
    "A few birds cross a clearing in the leaves. Just above them two objects appear to hang in mid-air.",
    "Look for the pairs of fine lines running up from them to a branch. A tree has been pressed into service as a place to display heraldry. The left shield contains crossed swords. Its neighbour has stripes and a diagonal band.",
    "Coats of arms gave a viewer familiar with heraldry a way to recognise a family or a ruler without seeing a face. The crossed swords and the striped shield bring the world of Cranach’s Saxon patrons into an ancient Greek story.",
    "The two signs hang where a break in the leaves gives them a pale background. They are easier to read than most of the faces below.",
    "A viewer at the Saxon court might have known at a glance whose shields these were. Down below, Paris still has to choose between three goddesses."
  ], "discover/43_17", "See how much of a story a coat of arms can carry", 3],
  ["137_2", "Too close for comfort", "The princess has survived the dragon. How far is she from the point of George’s sword?", [
    "Trace the blade back from her clasped hands to George’s fist. On the surface of the print he seems perilously close to injuring the person he’s come to save.",
    "Before accepting that reading, try to plot her position on the pavement. Follow the joins between the slabs. The further into the picture we put her, the greater the interval between steel and flesh that the image can conceal.",
    "The blocks of tone help make the danger legible. A printer could use one woodblock for the outlines and another for a field of colour. Cutting away part of the second block let the paper supply a highlight.",
    "A pale gap between two dark edges can therefore do two jobs. It catches the light and gives the princess a little breathing space.",
    "Ask the horse to take a single step. The paving that helped us work out how far away the princess stands will also tell us where a hoof might come down."
  ], "discover/23_4", "Look up at another heavily armed horseman", 3],
  ["6_10", "Six prophets, one monument", "Which side is the front of the Well of Moses?", [
    "The photographer makes a persuasive case for Zechariah. He has the middle of the picture to himself and ample headroom for his tall hat.",
    "The reader on the left has turned away from us. A third man is already disappearing round the corner on the right.",
    "The prophets stand around a six-sided base. Move a sixth of the way round it and the figure who seemed about to disappear takes the central place. The one we started with turns into a profile.",
    "Go the other way and the reader takes centre stage. He hasn’t even looked up from his book."
  ], "discover/6_11", "Walk round to give King David his turn", 4],
  ["6_11", "The king under the cloak", "David’s scroll speaks of a man who can count his bones. Try finding even the king’s knees.", [
    "The cloak opens like a pair of curtains. A broad band of blue runs down the garment between them.",
    "A gathering of cloth almost hides the feet. At the height where we expect the knees to push the fabric forward, the long vertical folds seem undisturbed.",
    "The scroll carries words from the psalm numbered 21 in the Latin tradition and 22 in many English Bibles. They speak of pierced hands and feet and of bones that can be counted.",
    "The words were understood by Christians as anticipating the Crucifixion. For someone able to read them, the scroll evokes a figure whose limbs would be exposed to view.",
    "The king who gives voice to that suffering is so lavishly dressed that it takes a little detective work to establish how he stands."
  ], "discover/6_12", "Move round the corner to overhear two neighbours", 4],
  ["6_12", "Can two statues talk round a corner?", "Stand directly in front of the little column. For a moment Daniel and Isaiah seem to be on speaking terms.", [
    "Down by their feet the column marks the boundary between two separate platforms. Each prophet has his own patch of ground.",
    "Higher up, an elaborate capital fills much of the interval between the heads. Daniel has turned far enough for his face to approach this obstruction. Isaiah seems capable of continuing to look past him.",
    "Daniel’s costume makes a broad diagonal towards the dividing shaft. On the other side Isaiah’s beard points down towards his hand and the text he holds.",
    "Have we caught Daniel interrupting Isaiah as he reads? It’s tempting to think so from here.",
    "A step to either side and one speaker begins to disappear behind the masonry. The conversation lasts just as long as we stand in the right place."
  ], "discover/6_14", "Look up above the prophets to an angel wiping an eye", 4],
  ["8_4", "Adam at both ends of the garden", "How long does it take to cross this garden?", [
    "On the left Adam is still on the ground, receiving life. On the right he’s already leaving with Eve. Between the two appearances there’s no border to mark the passage of time.",
    "The ground runs continuously from one episode to the next. A trunk interrupts the view, a body turns and a familiar figure appears again in a different pose.",
    "Look up at the leaves. Deep cuts produce dark patches that can separate two incidents as effectively as a line drawn between them.",
    "This square is one of ten main panels on Ghiberti’s later doors for the Baptistery in Florence. Each offered a broad field in which several events could share a setting.",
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
  ["139_1", "A seat less than a hand deep", "How much stone would you need to get from the back of a bishop’s chair to the front of his knee?", [
    "Allow a little extra for the robe. It comes forward over the lap in heavy folds before dropping across the knee nearest us.",
    "The entire depth available to the sculptor here, from the back of the seat to the furthest projection in front, is 14.9 centimetres. For many of us that would disappear under one hand.",
    "A drawing can suggest a hollow with a stroke of charcoal. To make a dark line across a carved robe that will stay dark as the light changes, the carver can cut a narrow channel and leave one edge projecting over it.",
    "That small overhang is enough to keep a shadow in place. A succession of such cuts can suggest layers of thick material.",
    "Across his lap the ridges of cloth cast shadows on the folds below them. The nearest knee catches the light, while the back of the seat almost disappears into shadow.",
    "Take away the shadow under a single fold and the bishop loses a little of his lap."
  ], "discover/165_4", "Measure four enormous figures against a doorway", 4],
  ["142_1", "How old is the man inside the hood?", "Cover the two little points of beard with a fingertip. How many years have you taken off him?", [
    "The edge of the hood dips above the forehead and runs almost straight down each cheek. At the bottom the beard spills over it, like a sitter leaning out of a frame.",
    "The figure measures only 12.7 centimetres across and is deeper than it is wide. From the side the projection of the hood becomes a large part of the shape of the head.",
    "Seen from the front, its edge acts like a frame round a miniature portrait. A slight change in our position can let the stone hide the very detail we were using to estimate his age.",
    "Only one other part of his body tells us much about the man under all that cloth.",
    "His hand rests against his chest. With that slight pressure the sculptor gives the robe a body to hang from."
  ], "discover/142_2", "See a hood pulled sideways by a turning head", 4],
  ["164_1", "Can you count floors by counting windows?", "At the Louvre, counting the storeys is easy until you get to the front door.", [
    "Start with the round opening above the middle door. There’s a tall window above it and another opening below. Three floors?",
    "The dark arches immediately next to it climb almost to the height occupied by the circle. What looked like an extra storey at the entrance has been fitted inside the height of a neighbour’s window.",
    "The windows of the Lescot wing have two sets of people to please. Someone indoors wants daylight at a useful height. Someone across the courtyard wants the whole front to make sense.",
    "The short openings high up can be read as part of the decoration crowning the larger windows below. A person using the room behind them would give a different account of where the floor begins.",
    "For a measure of the importance of the entrance, find a person in the courtyard. Now look at the height of the stonework devoted to getting them through the door."
  ], "discover/164_2", "Go inside and try counting the stairs", 4],
  ["164_2", "A stairway picked out in light", "The easiest way to climb these stairs with your eyes is to use the handrails.", [
    "A dark upright and a crosspiece are almost all that survive of the window in the glare at the landing.",
    "A little of that light has caught the rails on either side. You can follow the two bright lines all the way up even where the steps merge into a single dark slope.",
    "A straight flight asks for a long, uninterrupted piece of a building. In return it gives someone starting at the bottom a view of a destination. A turning stair can conceal even the next few steps.",
    "Higher up you can pick out individual ornaments on the ceiling more easily than the edge of the next step.",
    "It’s a view best enjoyed standing still."
  ], "discover/164_1", "Count the floors from the courtyard", 4],
  ["165_3", "A fountain on the corner", "The view through the arches was once quite impossible. The fountain stood on a street corner.", [
    "The sky between the columns gives a misleading idea of the room a passer-by once had to manoeuvre.",
    "For someone coming along the rue Saint-Denis, the original fountain presented a single arch. Round the corner on the rue aux Fers there were two more. The Petit Palais describes a fountain built into a street corner beside a church and cemetery.",
    "The narrow reliefs between the arches give each figure a space of her own. The figures still fit their strips of stone in the new arrangement.",
    "A fountain on a busy corner offers a series of views to people arriving along different streets. Freestanding in a square, the same arches can frame a view of buildings on the far side.",
    "To see the rest of the stonework a Parisian used to have to turn the corner. Today the corner itself is a good place to stand."
  ], "discover/26_1", "Take a circular route through a very tight courtyard", 4],
  ["167_1", "Is there another house on the roof?", "How many times can you reach the roof of Wollaton Hall and still have another storey to go?", [
    "Use the post in the foreground to find the middle of the building. Above the lowest opening a succession of shorter horizontal lines ends in a balustrade with two figures.",
    "Stop there and you have a respectable skyline. Above the heads of the two figures rises what looks like another house.",
    "The great block in the middle contains a room with a view. Its height also solves a problem a long way below.",
    "How do you get daylight into a hall buried deep inside a house? Bring it in over the surrounding roofs. The same height that admits the light lets someone upstairs look out across the countryside.",
    "The corner towers each have a convincing roof of their own. It takes those long lines of windows across the front to persuade us we’re looking at a single house."
  ], "discover/167_2", "Compare the long glass front of Hardwick", 4],
  ["167_3", "Two Hardwicks", "The photographer is standing inside one house to take a picture of another.", [
    "The long rows of windows belong to Hardwick New Hall. The stone cutting into the view on the right is part of Hardwick Old Hall, where we’re standing.",
    "The dark strip just above the grass at the foot of the New Hall is a row of columns with a covered walkway behind them. That’s how we know we’re looking at the entrance side of the house.",
    "Both halls were being worked on in the early 1590s. The Old Hall continued in use after the New Hall could receive visitors. For a time a person looking across this stretch of land would have seen two inhabited houses.",
    "The contrast between a ruin and a complete building makes the interval between them look much longer than it was.",
    "Go back to the nearer stone. A wall with almost nothing left behind it can still make a very effective frame for someone else’s windows.",
    "Give the photographer back the missing floors and roof. How much of that splendid view would be left?"
  ], "discover/168_1", "Examine the fireplace in the ruined house", 4],
  ["173_4", "Which side of Michael’s scales hangs lower?", "On the right, one pan hangs against blue. The other is harder to see against the pale folds of Michael’s robe.", [
    "From the uplifted hand on the right of the photograph, follow the bar towards the load almost lost against the drapery.",
    "The base of the relief gives us a level line for comparison. The bottom of the outer pan comes close to that line, while a wider strip of pale drapery shows beneath the inner pan.",
    "The small figures in the pans are souls. Michael’s balance belongs to the imagery of the Last Judgement, when the fate of each person is decided. A movement of a few centimetres has consequences out of all proportion to its size.",
    "The eye goes straight to the pale figure set against blue before it has compared the levels.",
    "How evenly are the wings balanced? Follow the white curve of a wing on one side and compare the area of blue beneath its partner.",
    "The pan against blue hangs lower, though the other is harder to pick out. Compare each with the straight edge below it. The contrast that makes one little figure so conspicuous can also make it seem heavier."
  ], "discover/50_2", "Check a different balance on a shop counter", 4],
  ["138_3", "Which way up do you drink from this?", "Halfway up the vessel there’s a narrow band where the two halves meet.", [
    "A horizontal band carries a small mark almost exactly where two large rounded forms come together. Follow the line out towards either edge.",
    "The abrupt change in curvature makes a very convincing case for being able to take hold of one half and lift it clear of the other. The Met’s title gives us permission to try the operation in imagination. We are looking at a double goblet.",
    "Turn the picture upside down. With only a small adjustment what used to be the foot could serve as a second drinking vessel.",
    "The Met’s sheet is just over nine centimetres wide. The etching allows us to inspect the design of an elaborate piece of metalwork without telling us how large a finished cup would be.",
    "The broadest part of each bowl meets its partner at the join. Set the two halves side by side and each narrow end becomes a foot, with the ornament rising towards the rim.",
    "Joined together, the two cups make a single ornament for a table. Separated, they offer two people the chance to drink from a matching pair. The little seam halfway up is the clue to both uses."
  ], "discover/135_3", "Untangle a second piece of elaborate metalwork", 5],
  ["136_3", "Seven horses in a tangle", "One more step and a horse will come down on the artist’s signature.", [
    "The little rectangular tablet near the right edge lies almost directly below a suspended hoof.",
    "Several horses are already down. Before you try sorting out the legs, give each animal a head.",
    "The Met places the print in a group of three woodcuts of wild horses made in 1534. One explanation for the commotion is a contest between stallions over a mare.",
    "Whatever started it, the horses have no riders or harness to help separate them. A bridle would give us a line to follow from a mouth to a particular back. Here we have to rely on anatomy.",
    "Pick a pale curve high on the right and trace the back of the horse until you meet a second animal travelling across it. Whose leg continues the line?",
    "Seven heads are one thing. Seven complete sets of legs may take a little longer."
  ], "discover/43_6", "Count the hooves of the four horsemen", 5],
  ["145_1", "Why is the lion so hard to see?", "Find the woman in a white skirt at the wide end of the flag.", [
    "Enlarge the picture until you can see the dark spots on her skirt, then shrink it back until the whole flag comes into view. At this size I lose the spots first, then the distinction between the two hands, then much of the lion.",
    "The skirt still stands out against the dark fabric. If you drew just the shapes that are easy to see today, the woman would dominate the flag. Would she have caught your eye first when it was new?",
    "The museum has found traces of silver leaf. Parts of the flag would once have shone when the sun caught them.",
    "Imagine seeing the flag carried across a square on a windy day. Each time the cloth changed direction, a flash of silver might have drawn your eye away from the white skirt.",
    "A photograph fixes a single angle of light. It also records the surface after centuries of wear. The order in which we notice the figures today may be almost the reverse of the original one.",
    "It’s easy to see why the lion almost disappears today. How much of it would have flashed into view with each gust of wind is harder to tell."
  ], "discover/173_4", "See how a pale wing holds its own against blue", 5],
  ["144_2", "Why are the midwife’s hands hanging limp?", "The woman in the white headdress has almost reached the child. What’s stopping her?", [
    "Her hands dangle from her sleeves. Try picking up a baby with your fingers hanging like that.",
    "Behind her a second woman holds a hand firmly against her breast.",
    "Even the two angels coming in over the roof seem to have found it easier to get close than the women attending the birth.",
    "The episode comes from the Gospel of Pseudo-Matthew, one of the stories of Christ’s childhood outside the four biblical Gospels. Two midwives arrive after the birth. One accepts the miracle of Mary’s virginity. Salome insists on examining her.",
    "In the story Salome loses the use of her hands and must touch Christ to be cured. For once it’s the midwife who needs the baby’s help."
  ], "discover/81_1", "Find out what the other helpers have brought", 5],
  ["146_2", "Who can bear to look at the risen Christ?", "If you hid the middle of the picture, could you tell where the light was coming from?", [
    "At the lower left a guard puts up a bare hand. Higher up another shields his eyes with a forearm. A third, in blue, has turned his back altogether.",
    "The fourth guard sits at the lower right. He tilts his face upwards, but his eyes are difficult to read. Even with his face uncovered we cannot be sure how much he sees.",
    "Christ stands upright between the guards, one hand raised in blessing. His red cloak makes a continuous band of colour from his shoulders to their feet.",
    "The flag and the upright shaft give Christ a steady vertical line. The guards lean away from it in several directions. Even the man who has turned his back helps mark the centre of the disturbance.",
    "A painter can show a brilliant light by making the surrounding colours darker. Here the people shielding their eyes tell us how bright it feels.",
    "Three men trying to avoid the sight have shown us exactly where to look."
  ], "discover/14_1", "Catch four guards still asleep", 5],
  ["169_3", "A street built for the stage", "An actor taking a stroll down this street would have to know exactly when to stop.", [
    "The giveaway is underneath the paving. There are openings in the structure holding the whole street up.",
    "Lay a straight edge along one of the joints in the paving leading away from a front corner. Try another from the opposite side. Where do they meet in relation to the narrow building at the back?",
    "Serlio’s book on architecture includes a problem familiar to anyone who has built scenery. The audience must believe in a long street. The stage may be only a few paces deep.",
    "The buildings can shrink faster than they would along a real street. An actor walking too far up it would grow alarmingly tall beside the doors.",
    "The drawing has a good seat in mind for the spectator, too. Given the choice of the entire front row, where would you sit?"
  ], "discover/28_1", "Take a seat on Raphael’s steps", 5],
  ["43_17", "A wedding and a coat of arms", "Which two families are about to be joined?", [
    "The helmet and its extraordinary plumes draw attention to a shield near the bottom of the print. Before reading the shield, look at the couple beside it.",
    "Two wings sweep upwards from the helmet. The tallest feathers reach almost to the upper edge of the sheet. The helmet itself looks small beneath them.",
    "The Met reads the woman’s crown as a bridal one and identifies her companion as a wild man, a familiar figure in festivities. The occasion suggested by the couple is a celebration.",
    "A coat of arms might tell us which families a marriage would join. In the place reserved for such an emblem Dürer gives us something that belongs as much to one family as another.",
    "The skull is tilted towards us. Its smooth forehead catches the light, while short, dark strokes hollow out the eye sockets. The lower jaw is missing.",
    "Above it all rises a helmet elaborate enough to protect a very important head indeed."
  ], "discover/65_9", "Inspect two shields hanging in a tree", 5],
  ["43_33", "Letters for a reader on the ground", "Imagine the cost of the stonemason’s first line. A handful of letters takes up an extraordinary amount of wall.", [
    "By the bottom of the inscription the mason can fit several words into the same width.",
    "The diagonal lines on the right show where the reader stands. They meet at a point some distance from the wall, level with the lower part of the inscription.",
    "A reader looking straight ahead has a short, direct view of the lower letters. To see the top line the same person has to tip their head back and look along a much longer diagonal.",
    "Pick a letter and trace the two lines from its top and bottom back to the eye. The angle between them tells us how tall the letter looks from the ground.",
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
    "In the front view the arms hang clear of the waist. From the side, an arm reaching back leaves the curve of the belly easy to follow. The elbow appears well behind it.",
    "The two figures are part of Dürer’s investigation of human proportions. A measurement taken across the front of a body tells us remarkably little about its depth. Two people with shoulders of the same width can have quite different profiles.",
    "A sculptor turning a block to work on the next face would need exactly the information that the first drawing leaves out.",
    "The feet offer a simpler example. In the left drawing we can follow the distance from heel to toe. On the right we can see how far the feet are set apart.",
    "Try setting the feet firmly on a base with just one drawing to go on. Which measurement do you miss first?"
  ], "discover/27_4", "See a body stretched across a ceiling", 5],
  ["136_1", "What is coming out of the pot?", "Against the dark background a trail of little circles rises from the pot.", [
    "In the almost empty sky below the rider, follow the long diagonal plume down towards the pot and watch it divide. A crowd of little round forms is travelling just outside the main current.",
    "Some have a bright crescent, some a dark hook. From here it takes little effort to see a whole row of glistening globes.",
    "A reflected light has a direction. Put a pale crescent on the same side of several circles and they seem to occupy the same air, lit from somewhere beyond the edge of the sheet.",
    "A change in the size of those circles then suggests a change in distance. The space above the pot acquires depth from marks hardly bigger than the end of a pen.",
    "Cover a bright crescent with the end of a pencil. The ball seems to go flat before the rest of its outline has disappeared.",
    "The great feat of imagination here is getting a rider airborne. The little trick that makes a bubble round is something you could try with a scrap of white chalk."
  ], "discover/43_11", "Inspect a much quieter collection of equipment", 5],
  ["42_4", "A lesson for a small fish", "In the boat at the bottom a man in a broad hat points up at the bank. A tiny word floats just beyond his finger. ECCE. Look.", [
    "The child beside him is pointing too, in quite another direction. Across the boat a man with a knife between his teeth has two fish in his hands. One is small enough to fit inside the other.",
    "On the bank the same demonstration is being conducted on a scale that requires a ladder. One man climbs onto the back of an enormous fish while another cuts its belly open. Out tumble the smaller fish.",
    "Big fish eat little fish, says the proverb underneath. The next line addresses a son.",
    "If I were the boy I’d have a question for my father. What good did being big do the fish on the bank?"
  ], "discover/42_6", "See who gets to eat in Bruegel’s fat kitchen", 5],
  ["11_9", "How high should you hold a coin?", "The kneeling man in grey stretches a hand up towards the gold border of Lawrence’s robe.", [
    "One man kneels with his back to us. Another leans forward over a stick. A child stands in a gap between the adults. Their hands reach Lawrence at three different heights.",
    "Lawrence stands almost exactly in the middle of the group. His purse is on one side of his body and the hand that distributes the money is on the other.",
    "The bands of gold that run from his shoulders to his feet make his upright stance particularly clear. Around him nearly everyone is bending at the knee, the waist or the neck.",
    "Fra Angelico painted this scene for Pope Nicholas V. The Vatican records payments for the work in 1448.",
    "A pope paid a painter to show a saint giving away money. The bright gold of Lawrence’s clothing makes the wealth of the institution visible even as its treasure passes into other hands.",
    "Lawrence lowers his hand towards the man on the ground. The small interval between their fingers gives us the height of this particular gift. It changes with each person who comes forward."
  ], "discover/157_1", "See how a mounted man can reach a pedestrian", 6],
  ["20_1", "A resting place for gold", "There’s a small practical difficulty with kneeling to pay homage. First you have to put everything down.", [
    "A gold vessel rests on a stone at the bottom of the picture. A jewelled headdress lies beside it. Behind them a long red train leads back to a pair of pointed green shoes.",
    "The space in front of the Virgin has become a place where powerful visitors put things down. Compare the height of that precious gift with the height of the rough block doing duty as a table.",
    "A gift at court might be carried forward on a cushion or set out on a table. Here the king has to find a resting place for it while he kneels.",
    "The stone serves the purpose. Its rough surface gives the polished metal a background against which every glint shows. The poorer the surroundings, the more conspicuous the value of what has been brought into them.",
    "Trace the folds of the kneeling man’s clothes back towards his feet. He has brought a great deal of splendour down to ground level with him.",
    "The child has a lap to sit on. For the visitors’ most precious possessions there’s a patch of bare ground."
  ], "discover/20_5", "Find two more vessels left near a newborn", 6],
  ["22_4", "Halfway round Leonardo’s crowd", "At what point does the crowd dissolve into a handful of lines?", [
    "Men and animals form a ring round a patch of light. Start with the kneeling man on the left and work clockwise. The first few heads are easy to count.",
    "Further round it becomes much harder to tell where a shoulder ends or whose arm has appeared beside a face. By the time you reach the kneeling figure on the right the space is open again.",
    "An unfinished painting can be misleading if we treat it as a set of instructions to be followed in order. The painter may bring one face close to completion while still moving an entire group elsewhere.",
    "Here our eyes pass between several stages of work in the course of a few inches. We can see how little information Leonardo needed to suggest a person turning towards the child.",
    "Notice the distance between the palest patch and the darkest. Some faces have acquired rounded cheeks and deep sockets. Others are still little more than a direction in which a head might turn.",
    "In the distance a flight of steps has a certainty of direction that a good many of the people have yet to acquire."
  ], "discover/152_1", "Catch a portrait before the collar is finished", 6],
  ["25_4", "Three men and a fourth head", "Inside the triangle made by three faces there’s a fourth. It has by far the most conspicuous ear.", [
    "An older man leans over two younger ones. Search the dark patch between them.",
    "A pale muzzle interrupts the dark clothes and an ear overlaps a sleeve. On a first quick count it is possible to leave out the one creature that tells us what these people do for a living.",
    "Once you have found the animal it becomes hard to lose it again. The curve of its forehead fits very snugly into the space between the human faces.",
    "Vasari reported that Ghirlandaio included his own portrait in this painting. The leading shepherd has often been proposed as the painter. An alert face looking out of a crowd can make such a suggestion particularly appealing.",
    "The animal gives us firmer evidence for the role these men play in the story than any one expression gives us for the identity of a model.",
    "Put a fingertip over the muzzle and ear. What’s left to tell you these three men earn their living the same way?"
  ], "discover/20_4", "See where the shepherds stand in another Nativity", 6],
  ["62_2", "Getting across Saint Mark’s Square", "Pick someone on the far side of the piazza. How would you get to them without disrupting the procession?", [
    "The paving looks promising. Long pale strips cross the warm red ground. Unfortunately the people have arranged themselves in lines of their own.",
    "One extends almost the entire breadth of the painting, turns a corner, gets smaller and comes back on itself in front of the church. It would be possible to give a stranger directions to a particular place in the crowd.",
    "The occasion is the annual procession in honour of Saint Mark. Among those taking part were members of the Scuola Grande di San Giovanni Evangelista, a Venetian confraternity carrying its relic of the Cross.",
    "The route through the piazza allowed a crowd to see something usually kept inside a building. For a spectator the best position might be the one from which the least movement was necessary.",
    "The short way across might take all morning. I’d be tempted to join the procession for a few yards."
  ], "discover/24_1", "Cross a square with most of the paving free", 6],
  ["67_1", "Who is looking straight at us?", "A man stands on the left and a woman with a bucket on the right. Between them two cows face different ways.", [
    "The nearer cow stands broadside on. Its head almost touches the man’s hand, while its tail hangs close to the woman’s bucket. Its body fills most of the space between the two people.",
    "They seem to be looking at each other. The line between their faces runs just above the animal’s back, almost parallel to it.",
    "Halfway along that line another pair of eyes meets ours. A second cow has turned its head towards us. Its two horns stand out against the pale sky.",
    "The sheet in the Met measures only 15.5 centimetres across. At that size the animal in front takes up several fingers’ breadth, while the eyes of the one behind occupy a few strokes of the engraver’s tool.",
    "The two short horns above that face give us a way to locate it before we can distinguish the direction of the gaze.",
    "The tilt of the milkmaid’s head might suggest curiosity, or simply a pause on the way to work. Lucas van Leyden gives us room to wonder about the two people. The direct look of the animal behind them is much easier to read."
  ], "discover/43_9", "Look for a hunter behind his dogs", 6],
  ["42_10", "A poor place to sit down", "Of all the people in this Festival of Fools, I’m most worried about the man who’s decided to sit down.", [
    "On the left a player holds a bowl between his knees. Allow him a straight run and he has a little space to play in.",
    "His neighbour in the pointed hood appears to be bowling and dancing at the same time. Beyond him lie several bowls and a pair of shoes pointing in opposite directions.",
    "Everybody seems to have brought a private bowling green to the party. Unfortunately they overlap.",
    "The balls are small enough to lose among the feet. A bent back or an arm drawn back to throw lets us predict a route even before we find the ball itself.",
    "Try plotting two throws at once. How much notice do you suppose our seated friend will get?"
  ], "discover/4_10", "Make way for dancers in a busy street", 6],
  ["42_14", "Keeping time at the wheel and in the dance", "On one side of the tree a wheel turns. On the other, women dance.", [
    "The rim almost touches the tree trunk. A woman bends over the wheel, its spokes catching the light. Her neighbour has both hands full with a basket.",
    "Beyond them lie great sheaves. Here, at least, there’s work enough to keep five people busy until nightfall.",
    "A wheel must keep turning in one place. The dancers have to carry their turning bodies across the ground without letting go of one another.",
    "The title takes us to the parable of the wise and foolish virgins. Ten women wait for a bridegroom. Only five have brought enough oil to keep their lamps burning when he is late.",
    "The print supplies two ways to pass the waiting hours. The workers and the dancers both know how to keep time. The difference lies in who has made provision for the night."
  ], "discover/17_12", "Follow three dancers through a garden", 6],
  ["42_15", "A spade in a flood", "What use is a spade when the street is under water?", [
    "At the lower left two prisoners can see the flood coming. They have bars above them, irons at their feet and precious little distance between the lip of their cell and the water.",
    "The masonry that prevents them getting out may for the moment be the only thing keeping them alive.",
    "Move out into the weather. The people struggling to keep their heads above water have a different idea of a secure place.",
    "Hope is one of a series of seven Virtues. The anchor helps us recognise her. It holds a boat in place when the weather threatens to drive it away.",
    "The people in the surrounding scenes give that emblem a human scale. To hope, for someone behind bars, might mean being able to stand a few feet from where they are now, on the other side of a wall.",
    "At Hope’s feet there’s an anchor, a familiar enough sight in deep water. The spade she carries makes a more surprising promise. One day there’ll be dry ground to dig."
  ], "discover/42_25", "Try reading a wintry valley from high ground", 6],
  ["42_17", "When to come in", "Find the singers to the left of centre. How many people have to share that book?", [
    "The singers lean in towards a single page beneath a scalloped canopy. Behind them a row of organ pipes rises above the player’s hands.",
    "They can agree where a syllable begins by consulting the page. To finish it together they’ll have to listen.",
    "A singer can correct a note by listening to the others. Look for the figures elsewhere in the print who have to rely on an instrument to tell them whether a measurement is right.",
    "The woman in the centre represents Temperance. Among the objects associated with her are a clock and a bridle. One marks the passage of time, the other lets a rider check the pace of a horse.",
    "The bridle suggests restraint, the clock an ability to judge an interval. A choir needs both. A voice that comes in too soon can disturb a phrase as much as one that drowns out its neighbour."
  ], "discover/43_31", "Measure the intervals inside a printed letter", 6],
  ["43_16", "What business is going on just beyond the frame?", "If you were standing just to the left of this couple, what would you put in the open palm?", [
    "Before you answer, check whose hand it is. The sleeve runs across the woman’s clothes and all the way back to the man on the right.",
    "His other hand is down beside his belt. We have a clear view of his fingers on both sides of his body, yet the person he seems to be addressing has been left outside the picture.",
    "The basket, the birds and the folds of the woman’s head covering are all described in fine detail. The one thing Dürer leaves open is the nature of the exchange.",
    "The sheet measures only 11.7 by 7.4 centimetres. A buyer of the print could hold the whole encounter in one hand. The scale suits the subject, a transaction that may take no longer than the passing of a coin.",
    "A coin would make a sale of it. Your own hand might make it a greeting."
  ], "discover/48_1", "Stand on the customer’s side of a counter", 6],
  ["169_1", "Where the street joins", "The printer had to get a procession fifteen feet long out of a press a good deal smaller.", [
    "Enlarge the vertical line to the left of the obelisk until you can follow the join through the crowd.",
    "The break belongs to the making of the procession. Each printed section had to meet the next at just the right height.",
    "A horse can cross that line easily. A printer has to bring the two halves of a street together with care.",
    "The Met gives the width of this assembly of sheets as 87.3 centimetres. It is one of seven scenes in a frieze about fifteen feet long. At that scale a spectator could walk alongside the procession.",
    "On a screen the entire company can be reduced to a single line. In front of the full frieze, watching the next group arrive would involve leaving the last one behind.",
    "Which would give away a slip at the join first, a horse’s back or the line of a roof?"
  ], "discover/62_2", "Watch a Venetian procession turn a corner", 6],
  ["3_2", "What the saw made possible", "Today you can see Gabriel and the Crucifixion side by side. Once you had to choose.", [
    "Two scraps of paper will show you why. Write Gabriel on one and Mary on the other. Turn Gabriel over and write Crucifixion.",
    "On the back of Mary write Descent from the Cross. Put the Annunciation together again. Try to show someone the Crucifixion without disturbing the angel.",
    "Turn Gabriel over and the angel disappears. The Crucifixion is now visible in his place. The museum can show both faces of each panel together because the panels were later sawn apart.",
    "The Annunciation begins the story of Christ’s life. The Crucifixion and the lowering of the body from the cross belong close to its end. A thickness of wood once separated those widely distant moments.",
    "The museum lets us compare the two faces down to the last brushstroke. With the scraps of paper we have to remember what was there a second ago."
  ], "discover/66_6", "Watch a second altarpiece change as it opens", 7],
  ["10_1", "Could a bishop’s book identify the painter?", "A reader at the edge of the gathering has attracted an unusual amount of attention.", [
    "Find the bishop who is reading. In a room full of people gathered to see the Virgin and Child he has secured a book, found his place and apparently forgotten the rest of the company.",
    "His apparent inattention may bring us unusually close to the painter.",
    "Two people copying the same psalm would produce the same words. The angle of a pen stroke or the way one letter runs into the next could still give the copyist away.",
    "A bishop reading a book is a familiar sight in an altarpiece. The words on the page might easily have been suggested with rows of short strokes. At the distance of a congregation that would often have been enough.",
    "Making the letters legible creates a second audience for the book. Someone close to the painted surface can read over the bishop’s shoulder and examine the script.",
    "The museum identifies the text as Psalm 109. The words tell us what the bishop is reading. The handwriting offers a possible clue to who painted him, though a resemblance between two samples is only a starting point for an attribution."
  ], "discover/153_2", "Follow a pen all the way to the page", 7],
  ["12_2", "Finding the lamb from a distance", "Shrink the Ghent Altarpiece until you can barely make out the faces. You should still be able to find the lamb.", [
    "Start at either end of the bottom row. Where the horizon crosses a join in the panels, notice which way the people beneath it are going.",
    "A rider could make good progress there. Go on until the crowds get so thick that the traveller would have to dismount. By now you should be able to locate the destination even if you cannot make out the animal standing on it.",
    "Use the converging groups as the sides of a funnel. Somewhere near its narrow end a small rectangle stands clear of the surrounding traffic.",
    "The title comes from the image of Christ as the Lamb of God. A creature small enough to stand on an altar has to hold the attention of a multitude spread across several panels.",
    "The long approaches on either side let the crowd do much of that work. Each new group adds to the importance of a destination we can barely see.",
    "Now enlarge the place where you expected to find the animal. How close did you get to the altar?"
  ], "discover/19_4", "Trace a story through the streets of Jerusalem", 7],
  ["18_3", "The missing banner", "If you were asked to finish the flag above Christ’s head, which colours would you reach for?", [
    "Follow the pole up from his hand. The painter has left us with a perfectly straight shaft and no visible flag at all.",
    "So where does the white flag with a red cross in the Kimbell’s account come from? Piero’s Resurrection shows that very banner. We supply it from other pictures of the risen Christ.",
    "The panel is only 59 centimetres high. Including the whole staff and a flying banner at the same scale would have meant moving the upper edge a long way from Christ’s head.",
    "The crop gives us something in exchange. The eyes are close to our own level when we face the picture directly. The gesture of blessing seems to be addressed to a single person standing nearby.",
    "The thumb presses hard against one side of the shaft. The fingers close round the other.",
    "Now try the same grip with one hand while raising the other in blessing. Feel the difference in the effort each takes."
  ], "discover/14_1", "See what the risen Christ carries above his head", 7],
  ["21_4", "Three sightings of Saint Anthony", "How can a man still be falling through the sky when his friends are already carrying him home?", [
    "On the left wing several men are struggling across a little bridge. One of them can barely use his legs. His companions are having to carry him.",
    "There are figures under the bridge too. High above them, against the pale sky, another dark-robed figure is caught up in a tangle of creatures in flight.",
    "A modern strip cartoon might repeat the saint in successive boxes. Bosch repeats him within a landscape where several episodes share a sky. The bridge supplies a stretch of time as well as a crossing.",
    "The figure carried over it has already suffered the attack we can still see happening in the air. The helpers below give us a reason to connect the two scenes.",
    "Look for the habit once more in the middle panel. After the violence in the sky and the effort of the crossing, the stillness of this third Anthony is extraordinary."
  ], "discover/135_1", "Get close to the creatures carrying Anthony away", 7],
  ["65_7", "How much room does a suit of armour need?", "Find the widest part of Maurice’s silhouette.", [
    "On this narrow panel the two feet have only just enough ground to stand on. Above the plumes the sky is similarly rationed.",
    "Take away the strip occupied by the standard and there is hardly room left for an elbow to project. The effect is to give a standing man something of the frontal insistence of an object kept in a very expensive case.",
    "Maurice was a soldier and a Christian martyr. The Met places this image of a Black military saint in a tradition stretching back centuries in German art. Cranach and his workshop dress him in the elaborate equipment of their own time.",
    "The narrow panel lets us inspect that equipment almost from head to foot. A saint from late antiquity has the bearing of a contemporary court guard.",
    "The feathers above the helmet occupy a quite extravagant share of the little room left over by the armour.",
    "The plumes spread further than the armoured shoulders. The part of Maurice’s costume that needs the most room is the one that weighs least."
  ], "discover/66_9", "Meet Maurice in company", 7],
  ["66_7", "A delivery at Isenheim", "What would a religious hospital do with an offering that arrived ready for the kitchen?", [
    "Start at the knees of the enormous seated Anthony and look outwards. There are two visitors here you could easily miss.",
    "Each has brought a gift. At this scale either man could walk right up to the saint without obscuring much more than a fold of his robe.",
    "The open painted wings frame a group of sculptures. The men and their gifts project into the space in front of the shrine, where real visitors would stand.",
    "The Antonites, the religious community at Isenheim, cared for people who were ill. Some of the support for their work came as payments in kind. A gift could arrive at the door as something to be cooked.",
    "The shrine lets the same visitor appear in two capacities, a worshipper approaching a saint and a supplier bringing provisions to a household."
  ], "discover/66_6", "See another face of this same altarpiece", 7],
  ["66_9", "Which golden circle belongs to a head?", "Start in the gap between the two men and look upwards.", [
    "On the left, the bishop’s tall headdress rises above a gold robe. Opposite him Maurice wears armour. In the narrow gap above their shoulders two gold circles nearly touch.",
    "The curved top of the staff is open against the dark background. The halo makes a solid disc of gold behind Maurice’s profile. A narrow strip of darkness separates the two.",
    "A long shaft descends from the smaller circle. The larger one fits closely around Maurice’s head, picking up points of light from the edge of his armour.",
    "The bishop is Saint Erasmus. The picture was commissioned for Halle by Albrecht of Brandenburg, whose own features the Munich museum recognises in the saint’s face.",
    "A viewer could identify a bishop by the staff, a saint by the story of the encounter and a living patron by the particular face beneath the mitre.",
    "The staff belongs to the bishop’s office. The halo marks Maurice as a saint. The painter has brought the gold circles close enough together for us to compare two different signs of authority."
  ], "discover/65_7", "Find Maurice alone in his armour", 7],
  ["135_1", "What would you put on the end of a monster’s leg?", "One of the monsters attacking Anthony seems to have run out of foot. Did the artist run out of ideas?", [
    "At the top right two legs kick up out of the mêlée. One foot is clear against the paper.",
    "Follow the other leg to the edge of the sheet. If you wanted to make a small model of this creature, how much of the foot would you have to invent?",
    "A claw would let the animal hold on. A hoof might let it land. There are enough scales, tufts and bristles scattered about to furnish a small natural history collection.",
    "Another impression of the print in Washington gives the foot more room. Paper extends beyond the toes. The difference is a useful reminder that two sheets printed from the same plate can have quite different edges by the time we see them.",
    "You can give the beast as many toes as you like in your model. For a closer likeness it might be worth consulting the sheet in Washington first."
  ], "discover/21_4", "See what happens when Anthony comes back to earth", 7],
  ["157_4", "Is Christ carrying the cross or embracing it?", "How would you get a good grip on a beam this thick?", [
    "El Greco turns the end of the crossbar towards us, just above Christ’s shoulder. You can judge the thickness of the wood against the span of a hand.",
    "The upper hand lies almost flat against the wood. The fingers spread out and the tips rest lightly on the surface. Lower down, the other hand hangs so loosely that we can see the gaps between the fingers.",
    "With a sweep of blue sleeve Christ draws the timber in towards his chest, much as you might draw someone close to you.",
    "That gesture helps explain why the Metropolitan Museum of Art describes Christ as willingly accepting the cross.",
    "The long beam takes us past his cheek to his eyes. They’re turned higher still."
  ], "discover/5_4", "See how many hands it takes to lower a body", 7],
  ["176_3", "A curl cut in stone", "Look just above the bridge of the young saint’s nose.", [
    "A curl comes down over the middle of the forehead and casts a dark shadow at its tip. The next curl turns away from the light a little sooner.",
    "Where the tip comes down towards the skin it makes a small dark pocket. Put your thumb over that one curl and see how much smoother the forehead suddenly seems.",
    "The little hollow beneath the curl gives the light somewhere to stop. The much broader curve of the cheek lets it travel almost uninterrupted to the chin.",
    "A few centimetres below the curl the upper eyelid needs a much shallower line. A deep cut there would leave a permanent dark rim across the eye and change the expression of the whole face.",
    "The photograph records a single arrangement of light. The sculptor had to allow for the possibility that the head would be seen beside a window, in shadow or lit from the other side.",
    "As the light changes direction, the shadow on the cheek will move. The narrow hollow under the hair is likely to stay dark. That contrast is our best clue to how deeply the sculptor cut the curl."
  ], "discover/43_22", "Follow a painter’s curls down to his collar", 7],
  ["43_24", "An excellent reason to keep still", "There’s a beak rather close to the child’s cheek.", [
    "A pale breast stands out against the dark blue just above his bent arm.",
    "The bird is a siskin. Its body fits into the gap between the child’s shoulder and his mother’s cloak. Even its tail follows the upward sweep of the blue fabric.",
    "How still he keeps that arm. A movement small enough to escape our notice could send the siskin away.",
    "The child holds a round pale object in his raised hand on the left. On the right he draws his other hand in close to his cheek, leaving a perch along his forearm.",
    "Two angels are holding a crown over Mary’s head. They haven’t a hope of competing with that bird."
  ], "discover/1_2", "Watch a baby reach for his mother’s veil", 7]
]
