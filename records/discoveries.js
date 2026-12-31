// Artwork key, question, prompt, paragraphs, onward route, link text, theme index.
// The second hundred adapt opening observations from the linked catalogue studies.
const discoveryReadings = [
  ["12_1", "Who let the dog in?", "Getting close enough to shake hands with either of these people would involve some delicate footwork.", [
    "The dog stands squarely between us and the couple. Its head is raised and its eyes meet ours. To walk into this room we would have to step round it.",
    "A pair of discarded pattens, the wooden overshoes on the left, narrows the route still further. Beyond them the floorboards run straight towards the far wall. We have to pick our way across the first few feet.",
    "Examination beneath the surface shows that Van Eyck added both the dog and the footwear late in the painting. For much of its making, the way in was clear.",
    "The dog is often read as a sign of fidelity. That association would have been familiar to many viewers, though it can’t settle the much disputed question of what occasion the picture records.",
    "There is a more immediate effect we can test for ourselves. The couple are occupied with each other. The dog has noticed someone arriving. Its attention gives us a part in the scene.",
    "In the round mirror on the back wall, two visitors stand in the doorway. They have the same obstacles ahead of them as we do."
  ], "discover/48_1", "Find out who else is standing outside", 0],
  ["12_3", "Margaret van Eyck at thirty-three", "Jan van Eyck finished this portrait of his wife on 15 June 1439. Margaret was thirty-three.", [
    "The curious thing about the two great wings of linen is how little of them you would need to move to change Margaret’s expression.",
    "On the left, the white edge runs close to her cheek. On the other side there is room for a sweep of hair, an ear almost lost in shadow and a strip of darkness. Follow the two sides down together. They reach the red dress at different heights.",
    "The linen gives us a second way of reading the turn of the head. The small folds across the top even give us a measure of the curve of her forehead.",
    "Margaret turns slightly towards our left. Her eyes still meet ours, which is why the turn is so easy to miss.",
    "We know Margaret’s age and the day her husband finished painting her because he recorded both on the frame. This reproduction stops just short of it, so we miss a rather lovely detail of the inscription.",
    "The wording lets Margaret speak in the first person and introduces Jan as her husband. After the long, direct exchange of looks, the first voice we hear belongs to the sitter."
  ], "discover/47_1", "See how a pin holds another headdress together", 0],
  ["47_1", "Two pins and a great deal of linen", "Two tiny marks in the linen above the woman’s forehead explain a great deal about the shape of her headdress.", [
    "Two small dark points sit high on the white linen, one on either side of the crown. They are the heads of pins holding the folds in place.",
    "The pin on the right lies just above a ridge in the cloth. A narrow band of shadow runs from there towards the temple, where the linen turns outwards to frame the face.",
    "There is a complication. One length of white passes in front of another length of almost precisely the same white. The narrow shadow between them has to tell you which to lift first.",
    "Where the linen turns back on itself beside the brow, two edges run almost parallel. The upper one catches the light, the lower one leaves a thin grey line. Between them is a measure of the thickness of the fabric.",
    "The painter faces much the same difficulty as the person arranging the headdress. A shift of a few millimetres could change the shape of the opening around the eyes.",
    "At the shoulder the linen falls loose. The difference between the crisp edge above her eyes and the soft folds below her chin gives some idea of the care that went into dressing her."
  ], "discover/12_3", "Try a much wider arrangement of linen", 0],
  ["48_2", "Is there a fly on your screen?", "There’s a fly on the lower edge of the portrait, almost close enough to brush away.", [
    "There is a perfectly good reason to leave a little space beneath a portrait. You might want to sign it. Petrus Christus has found a second use for the ledge.",
    "A fly has settled there. Its feet meet a strip of wood which seems to belong to the frame. The man, meanwhile, sits well behind that strip, in a little volume of warm red air. Follow the change in colour as you approach the corner behind his head.",
    "The painted surface is only 18.7 centimetres wide, according to the Met. On a large screen the fly can grow to the size of a beetle. At the original scale it has a better chance of passing for a visitor to the room.",
    "There’s a name for this kind of invitation to make a mistake. Trompe-l’œil means ‘deceive the eye’.",
    "Put a fingertip over the insect. The ledge still separates you from the sitter. What you lose is a persuasive demonstration that something on your side of the picture could land on it.",
    "If the fly sat on the man’s nose, it would belong to his world. On the ledge it seems close enough for us to brush away."
  ], "discover/44_1", "Find a much larger intrusion in Holbein’s portrait", 0],
  ["50_1", "Is she offering us the rose?", "The rosebud is small enough to pass from one hand to another without anyone else noticing.", [
    "It takes a surprisingly long time to get to the flower. The headdress alone could occupy most of a first visit. Two enormous patterned lobes rise on either side of a little ornament, with a veil trailing away behind.",
    "Far below this performance a hand has picked up a rosebud. The stem is so fine that the fingers almost meet. Follow them across to the other hand, where four fingertips curl over the bottom of the picture.",
    "The hands give the woman something to do besides submit to our scrutiny. She can lean forward. She can make an offer. There might even be someone waiting for it.",
    "There is a candidate for the recipient. A companion portrait shows an elderly man with one hand raised. Set the pictures side by side, with the woman on the left, and the gestures begin to look like an exchange.",
    "His palm could be raised in greeting or refusal. The little space between the panels leaves room for both versions of the story.",
    "The familiar nickname, the Ugly Duchess, directs our attention to her face. The rose lets us see her as someone who may be waiting for an answer."
  ], "discover/32_7", "Decide what another sitter is offering", 0],
  ["25_2", "What has the painter put behind Giovanna?", "A few loose hairs stand out against the darkness behind Giovanna’s neck. Further back are the things the painter chose to tell us about her.", [
    "Giovanna can see little of what we can see. She looks straight out of the left side of the painting. Behind her, conveniently placed for us, are a book, beads and a small square of writing.",
    "Against the darkness between her neck and the lettering we can follow the finest irregularities in her hair. A few loose ends would be enough to break the clean sweep from hairline to collar.",
    "The dark gap was once busier. Infrared examination at the Thyssen has revealed a necklace beneath the paint around Giovanna’s neck. In the finished painting the line of her throat is clear.",
    "That decision carries a particular poignancy. Giovanna died in childbirth in 1488. Each detail chosen for the portrait helped determine how people who outlived her would remember her.",
    "The writing wonders whether painting could capture character and spirit as well as appearance. It is a rather pointed question to put behind a woman whose eyes we can never quite catch.",
    "The book, the beads and the inscription offer clues to how Giovanna was remembered. The uncovered line of her neck is a more private record of the choices that went into making that memory."
  ], "discover/44_3", "Look for a second portrait with a message on the wall", 0],
  ["32_7", "Is this man showing us his collection or putting it away?", "Begin with the small object in Andrea Odoni’s outstretched hand. Could you pick it up easily?", [
    "If you owned a small piece of sculpture and wanted a friend to admire it, you might put it on a table. Andrea Odoni has a table. There would be some difficulty finding a vacant spot.",
    "He holds the little figure towards us instead. A great dark sleeve conducts the eye all the way to his fingers. The other hand comes back to his chest. Make both gestures at once. It is difficult to do without seeming to say something about yourself.",
    "Around him the stone bodies have come apart. A head here, a torso there, a pale back disappearing over his shoulder. Only the collector can gather the whole company into a single glance.",
    "The collection gives us several different experiences of scale. A stone head at the front comes close to the size of Odoni’s own. The figure in his hand could travel home in a pocket.",
    "He can move that one small object free of the crowd and bring it towards us. For a moment we have the privileged view of a guest being shown a favourite possession.",
    "The small figure links the two gestures. By holding it out to us and touching his own chest, Odoni makes an introduction to his collection feel like an introduction to himself."
  ], "discover/30_4", "Compare two elbows coming towards you", 0],
  ["44_3", "Can a label belong inside a portrait?", "Beside Erasmus a pale rectangle seems to hover just above the green.", [
    "A small pale rectangle of writing appears beside Erasmus’s face. It sits at about the height we might expect a museum label to occupy, except that it shares the painted space with him.",
    "Without the paper, the green behind Erasmus could extend almost any distance. Once something appears to be attached to it, the green begins to look like a wall. We can start estimating the space between it and his cap.",
    "His eyes point towards the left, as if he were about to read the words beside him. To see a label on the wall at his back he would have to turn almost all the way round.",
    "There’s a reason the two seem slightly at odds. The Met dates the painted label to the period when the portrait belonged to Lord Lumley, roughly half a century after Holbein died.",
    "An owner had a practical interest in keeping a name attached to a face. In doing so he changed the apparent depth of the room Holbein had painted.",
    "The writing faces us squarely. For a viewer who has never met Erasmus the label feels indispensable. The first people to see the painting managed without it."
  ], "discover/25_2", "Read over Giovanna’s shoulder", 0],
  ["43_22", "How straight is the parting in Dürer’s hair?", "Draw an imaginary line from the top of the hair through the nose to the fingers on the coat.", [
    "The parting runs almost straight down the middle of Dürer’s head. The eyes sit level and the bridge of the nose continues the line of the parting down his face.",
    "The beard makes things more difficult. Its curls begin to wander. By the time you reach the hand, the symmetry has gone altogether. A few long fingers press into a strip of fur on one side of the coat.",
    "Around 1500 a European portrait more often showed a face turned a little to one side. The full frontal pose, long hair and steady gaze could have reminded a viewer of familiar images of Christ.",
    "Dürer gives that solemn arrangement to a portrait of himself. Lower down he draws attention to the part of his body on which his living as a painter depended.",
    "Look back up at the two curtains of hair. You can now see how much variation there was even at the beginning. A lock catches the light, doubles back and disappears into its neighbour.",
    "The line down the middle makes each small departure from symmetry easier to notice, from a loose curl to the fingers parting the fur."
  ], "discover/68_1", "Watch another painter decide where to put her hands", 0],
  ["68_1", "How can you paint your own hand at work?", "Find the brush. What would happen to the pose if the painter made another mark?", [
    "Catharina van Hemessen has painted herself halfway through a portrait. The face on the panel has begun to emerge. Most of the space where the sitter’s clothes will go is still waiting for the brush.",
    "Her eyes turn away from the panel towards a point directly in front of her. For a moment we occupy the place a sitter would have taken in her studio.",
    "A painter working from a mirror has to keep changing the direction of her gaze. She looks at the reflection to gather information, then at the surface in front of her to put it down.",
    "Van Hemessen includes both stages in one view. Her eyes are still studying the subject while the tip of the brush is already in place for the next stroke.",
    "Consider the hand holding the brush. To paint that hand in precisely this position she would have had to move it.",
    "The brush could only reach the panel by moving away from the pose we see. Van Hemessen has pieced together a moment from observations made at different times."
  ], "discover/73_1", "Find the easel in a musician’s room", 0],
  ["73_1", "The painter at the keyboard", "The window above Fontana’s head is divided into four panes. Against the lower right pane there’s a thin dark shape.", [
    "At first glance this could be a portrait of a musician. Lavinia Fontana has turned towards us with both hands still at the keyboard. Behind her, another woman holds an open book.",
    "The clue to Fontana’s other occupation is so small that it helps to enlarge the picture. Just above and to the right of her head, the dark upright against the window widens into the legs of an easel.",
    "The National Academy gives the dimensions as 27 by 23.8 centimetres. On the original canvas that distant piece of equipment occupies a fraction of the length of a finger.",
    "Fontana married Giovan Paolo Zappi in 1577, the year she painted this. The art historian Vera Fortunati has suggested that the portrait may have been meant for his family. Imagine being introduced to your future daughter-in-law by way of a picture she had painted herself.",
    "The keyboard stretches all the way to the edge of the picture. The easel occupies a few strokes in the distance. Why give so little space to painting?",
    "Fontana could show us how she held her hands to play. To see what she could do with a brush we have the whole of this self-portrait."
  ], "discover/68_1", "Move the easel into the foreground", 0],
  ["5_9", "How can you see into two rooms at once?", "Start in the room with the bed. Can you get to the man on the left without going through a wall?", [
    "Pietro Lorenzetti opens up the front of a house. We can see the bed, the women looking after the newborn Mary and, on the far left, the men waiting for news.",
    "Two slender uprights divide the painting into three. The one on the right hides a narrow strip of the bed. The pattern of the cover continues on the other side.",
    "An altarpiece in three parts is called a triptych. Often the divisions give a saint on either side a separate place beside a central scene. Here a visitor seems able to walk from one panel into the next.",
    "The upright serves two purposes at once. It marks a division in the object hanging in the church and looks like a support holding up the roof of the house.",
    "The upright on the left is a different matter. The floor changes, the light changes and an old man sits waiting for news of a birth we can already see.",
    "The three arches suggest three separate pictures. The bed and the women attending the birth share a single room across two of them. Only the men are shut out."
  ], "discover/25_1", "Visit another birth room with more visitors", 1],
  ["10_7", "Where would you stand in this chapel?", "Follow two long edges of the squares in the ceiling. Extend them until they meet.", [
    "Masaccio painted this chapel on a flat church wall. The first clue to where he expected people to stand is high above their heads, in the pattern of squares on the ceiling.",
    "Trace the edges of the coffers, the little recesses cut into the vault. As they go back they get smaller and their long lines approach one another. Carry the lines on down towards the foot of the cross.",
    "The meeting point is low. The painted architecture rises above the eye of a person standing in the church. It makes a difference to the effort involved in looking up at the crucified figure.",
    "That point where the lines meet is called the vanishing point. It fixes the height of the horizon even in a room with no view outdoors. In this case it also tells us something about our own bodies.",
    "A child standing beside an adult would see exactly the same painted ceiling. Only one of them could have their eyes level with the horizon Masaccio chose.",
    "Below that level a skeleton lies in a narrow compartment. From the same spot in the church we seem to look up into a chapel and down into a tomb."
  ], "discover/28_1", "Try the same experiment in Raphael’s enormous hall", 1],
  ["11_1", "Can you hear two people speaking quietly?", "Compare the inclination of the angel’s head with Mary’s. Then look at the space left between them.", [
    "There is little furniture to account for here. Mary has a seat. The angel has managed without one. Between them stands a column which, in a larger gathering, would be a nuisance.",
    "Look at the arms. Both figures have folded theirs across their bodies. Even the curves of their backs begin to answer one another as you move your eye from one arch to the next.",
    "This Annunciation is painted on a wall in the convent of San Marco in Florence. A visitor reaching the upper floor today comes upon a painted corridor remarkably like the spaces through which they have just walked.",
    "A brother passing it on his way to his cell could carry on in much the same light and silence that surround the two figures.",
    "Then a difference begins to emerge. Behind the angel there is a garden, a fence and a flurry of coloured feathers. Behind Mary the wall is almost bare.",
    "The bare wall behind Mary leaves the curve of her bowed head almost alone against the plaster. Some of the quiet we sense in her reply comes from that stretch of empty wall."
  ], "discover/3_1", "Meet an angel whose words are written in gold", 1],
  ["16_5", "How did a horse upstage its attendant?", "Find the attendant’s face among the horses and dogs. How much of him can you recover?", [
    "The horse turns its head towards us. Its attendant looks away, his face in profile under a red cap, half hidden by the animal’s cheek.",
    "Against the grey coat, the dark strap across the chest stands out clearly. Even the gold ornament hanging from it has a patch of light to itself.",
    "The man has less space. One arm bends out against the leaves. On the other side his shoulder disappears behind the horse, and a dog stands across his legs.",
    "A horse like this could represent a considerable investment. Someone had to feed and exercise it, take care of the leather and keep the metal fittings bright. The sheen of the harness is one way the attendant’s work enters the picture.",
    "The red cap gives him a small advantage of his own. Against all that green foliage it catches the eye even when his body is almost lost.",
    "This is a detail of a painted room in Mantua. From across the room the horse’s pale face and decorated harness would be easy to recognise. You would have to come closer to see who was looking after it."
  ], "discover/23_4", "See a rider take command of the skyline", 1],
  ["22_100", "Who is listening to whom at supper?", "Begin at the right of the table. Find a man whose hands point one way while his face turns the other.", [
    "News goes round a long table at a peculiar speed. The person beside you has heard exactly what you heard, yet the first thing you want to do is ask him what was said.",
    "Look at the three men at the far right. One reaches back towards the middle with both arms while looking at his companions. The gesture carries a question to the end of the table and directs our attention straight back to its source.",
    "Christ has announced that one of the company will betray him. Almost everybody seems to need more space than he had a moment ago.",
    "The room continues beyond the edges of the painting. Leonardo worked on the end wall of a refectory in Milan, where the friars ate their meals. They would have seen another community at table each time they sat down.",
    "A hand reaching for food, a neighbour leaning across to speak, a pause in the conversation. The first signs of alarm belong to the ordinary business of eating together.",
    "Follow the lines of the hangings along the walls. While the guests are busy taking the group apart, the room keeps pointing to the one man who knows the answer."
  ], "discover/25_1", "See how news travels through a bedroom", 1],
  ["28_1", "Why put a staircase in a school?", "Count the people using the steps for anything other than going up or down.", [
    "A broad flight of steps is an expensive way of providing a seat for a man with a sheet of paper. Raphael has found several other uses for it.",
    "One man sprawls right across the route anybody coming down the middle might reasonably expect to take. A second has settled into the business of writing. Elsewhere the difference in height lets us see over one shoulder to the face beyond.",
    "The Vatican identifies the two men walking towards us as Plato and Aristotle. They carry books, the Timaeus and the Ethics. Plato points upwards. Aristotle extends his hand with the palm facing down.",
    "The steps bring those hands clear of the heads in front. From almost anywhere in the lower half of the picture there is a view of the two philosophers disagreeing.",
    "Cover the lower half of the picture up to the top step. The pair of men walking towards us now enjoy a clear approach. There is even an arch to frame them.",
    "The staircase gives the two men in the centre a clear approach. It also gives everyone else somewhere to sit, stretch out, read or carry on an argument."
  ], "discover/10_7", "Find the meeting point of another vaulted ceiling", 1],
  ["47_2", "How did a visitor get through that window?", "In the middle panel a visitor is arriving on a shaft of light. The detail is easiest to see enlarged.", [
    "An angel has arrived in the house. Given the amount of space occupied by the wings, it is easy to overlook the other arrival.",
    "Look high on the left for a tiny figure travelling towards Mary along a set of rays. It carries a cross. The story of the child’s death has found its way into the room at the very moment his birth is announced.",
    "The small figure is the Christ child. His journey along the light gives visible form to an idea central to the Annunciation, that at the moment Mary accepts the angel’s message, God takes human form.",
    "Light could pass through a pane without breaking it. For a painter trying to suggest a miraculous conception in an ordinary house, a glazed window offered a ready analogy.",
    "Consider the couple in the panel on the left. They have come by the more usual route and are still outside the door. The painter has made the passage of a body through glass seem easier than gaining entry to an ordinary house.",
    "Mary still has her eyes on her book. From our side of the room we can see the angel, the child and the couple at the door before she has acknowledged any of them."
  ], "discover/11_1", "Compare a room with almost nothing in it", 1],
  ["43_13", "How do you get past a sleeping lion?", "Work out a route from the front of the room to the writing desk. Mind the slippers.", [
    "Saint Jerome would be difficult to disturb. First you have to get past a lion. Then there is the smaller matter of a dog, also asleep. Even the footwear seems to have been left with a view to discouraging callers.",
    "Jerome translated much of the Bible into Latin. The lion belongs to a story told about him in which he tended an injured paw and gained a companion. Here the scholar can go on writing with a wild animal stretched out across the entrance.",
    "Its position has a practical consequence for us. A visitor would have to step carefully to leave the quiet of the study undisturbed.",
    "The light gets in easily. Start at the windows on the left and follow the little patches of brightness along the bench and across the floor. You can travel a long way towards the desk without encountering a solid object.",
    "The patches of sunlight in the engraving are places where the paper has received little ink. To let a shaft of light cross the floor, Dürer breaks off the lines of shading and picks them up again on the far side.",
    "Near Jerome’s head the same pale paper serves a second purpose. The light from the windows falls in angular patches. The light of his halo follows the curve of his head."
  ], "discover/21_1", "Look for another animal in a tangle of lines", 1],
  ["50_2", "Can you trust a set of scales in a crooked photograph?", "Compare the edge of the table with the bottom of the dark frame around the painting.", [
    "There is a trap here for anybody anxious to establish whether the man with the money is giving good weight. Almost everything in the photograph appears to run uphill.",
    "The frame is a useful witness. Nobody trying to tell a story about dishonest dealing would need to tip the frame as well as the table. Some of the slope belongs to the position from which the photograph was taken.",
    "Consider the woman with the open book. A finger keeps her place while her eyes travel across towards the business of weighing. You can be fairly confident about the direction of her attention even from this angle.",
    "There’s a difference between the direction of a gaze and the angle of a metal beam. Even from this awkward viewpoint we can tell that the woman’s attention has strayed from her book towards the weighing.",
    "We might suspect the painter of inviting a judgement about money and devotion. Accusing the man of giving short weight would require a much more precise kind of evidence.",
    "A straight view of the painting would let us compare the beam with the edge of the table. Here the angle of the camera makes a poor witness to the accuracy of the weighing."
  ], "discover/48_1", "Test a second balance in a goldsmith’s shop", 1],
  ["25_1", "Where is the baby?", "A thin stream of water gives us our bearings in a crowded room.", [
    "A visitor coming up the stairs would have a good view of the bed. From our side of the room the crowd of visitors makes it easier to find the mother than the newborn child.",
    "On the right, a woman in a yellow dress leans forward with a jug. The stream falls towards a basin on the floor. Beside the jug a second woman sits in green.",
    "The baby lies across the lap of the seated woman just to the left of the pouring water, low on the right of the picture. Follow the arms of the kneeling woman in front of her. They lead straight to the little body.",
    "Ghirlandaio painted this bedroom on the wall of the Tornabuoni Chapel in Santa Maria Novella, Florence. Mary’s life unfolds there in a series of scenes. Across the chapel another sequence tells the story of John the Baptist.",
    "Both stories include a birth. Furnishings, clothes and the arrangements for visitors let a Florentine congregation recognise the demands of the occasion before identifying the family.",
    "The visitors in their fine clothes are still some way from the bed. The people closest to the baby are the women with a job to do."
  ], "discover/5_9", "See who waits outside an earlier birth scene", 1],
  ["14_4", "What is that egg hanging from?", "Follow the vertical line from the top of the great shell towards the sleeping child.", [
    "A pale egg hangs on the centre line of the painting. Directly below it are the crown of Mary’s head and the sleeping Christ. The eye makes a connection between them before it has worked out what holds the egg up.",
    "Follow the fine cord up from the egg. It leads to the great fluted shell above Mary. Against the dark recess the cord almost disappears. That makes it surprisingly hard to tell whether the egg hangs directly over the child or several feet behind him.",
    "On the right the kneeling man wears armour. His hands, brought together in prayer, are bare. The soft skin of his fingers stands out against the shining metal at his wrists.",
    "The kneeling man is Federico da Montefeltro. In 1472 his son Guidobaldo was born and his wife Battista Sforza died. The Brera dates the painting to the years immediately around those events.",
    "The Brera also connects the ostrich egg with two traditions. It could suggest a miraculous birth and it could serve as an emblem of the Montefeltro family.",
    "The shell behind Mary tells us where the egg hangs. Its position on the centre line lets it belong at once to the sacred scene above the altar and to the story of the family that paid for it."
  ], "discover/9_1", "Compare David’s bare skin with Goliath’s helmet", 1],
  ["1_1", "A bad moment to leave the boat", "Peter and Andrew have been called away from work at a particularly awkward moment.", [
    "Christ calls to Peter and Andrew from the rocky shore. The two men are still at work. In the water beneath their boat the net is full of fish.",
    "Christ stands on a firm ledge and raises a hand towards the boat. The two men turn to him, balancing in a narrow space between the high curving ends of the hull.",
    "Duccio lets us see into the water. Beneath the dark curve of the hull, the lines of the net cross the small bodies of the fish. We can see what the fishermen would lose if they let go.",
    "Matthew tells of two calls in quick succession. Peter and Andrew are casting a net. Further along the shore James and John are mending theirs with their father.",
    "A few lines under the water distinguish an episode that might otherwise be hard to name. The condition of a piece of fishing gear tells us which pair of brothers we are looking at.",
    "The Gospel describes the men leaving their nets immediately. Duccio gives us the instant just before that decision, with the day’s catch still visible and almost within reach."
  ], "discover/28_4", "Join two boats with a single catch", 2],
  ["4_11", "The road into Siena", "All the traffic between Siena and this stretch of countryside has to pass through a remarkably small gap in the wall.", [
    "The city has come to a very abrupt end. A few inches of wall and a gateway are about all that Ambrogio Lorenzetti has allowed it on this stretch of plaster.",
    "The road, on the other hand, seems to go on for ever. Follow the riders away from the gate. Before long it becomes difficult to tell where the public highway ends and the tracks leading into individual fields begin.",
    "Now make the journey the other way. A load which could easily disappear into the great expanse of cultivated hillside becomes increasingly important as it approaches the narrow entrance.",
    "The high viewpoint lets us see over one field into the next. A traveller down on the road would lose sight of the city behind a bend and have little idea what was growing beyond the nearest ridge.",
    "For the people responsible for governing Siena this was an unusually useful view. It showed how much of their food supply lay outside the protection of the city walls.",
    "This was part of an argument about good government on the wall of Siena’s town hall. Its most persuasive evidence is a road busy with people going about their business in both directions."
  ], "discover/4_10", "Follow the road through the city gate", 2],
  ["15_7", "Where have all the animals gone?", "Choose the biggest dog you can find at the front. Look for another of the same colour in the darkness.", [
    "A great many people have turned out for this hunt. They have dressed for the occasion. Even some of the dogs appear to have been chosen for their visibility in poor light.",
    "The forest is about to swallow the lot. Pick a white dog and follow the succession of increasingly small white bodies into the middle of the painting. At some point you have to decide whether a mark is still an animal or a scrap of light.",
    "Uccello laid out the forest with a central vanishing point. The broken lengths of wood on the ground help establish the direction of the retreat into depth. The trees diminish as they approach the middle of the picture.",
    "A hunt makes an unruly test of such a regular scheme. The animals dart across the paths that our eyes expect to follow straight ahead.",
    "The trunks offer a more dependable means of measuring distance. Each begins at a slightly different point on the ground. You could almost count the intervals between them.",
    "The trunks hide a rider for a moment and leave a flash of colour visible further on. It feels as though the hunt is still moving, even where we lose sight of it."
  ], "discover/42_25", "Follow a hunt on the way home", 2],
  ["16_2", "While the three men sleep", "Coming out of the city is a party of armed men. On the hillside ahead of them, three people are asleep.", [
    "We have an advantage over the sleeping men. From here we can see round a corner.",
    "High up in the picture a party has come out of the city. The figures are so small that at first you might allow them a considerable time to reach the foreground. Then the road doubles back and the leaders appear uncomfortably close.",
    "Christ, kneeling on the rock, has a different piece of advance information. The little figures in the sky carry objects associated with what is about to happen to him. His companions have missed both warnings.",
    "The men below are the disciples whom Christ has asked to stay awake with him. Beyond them comes the party that will arrest him. The landscape holds the request and the consequences of their sleep in the same view.",
    "Even the height of the rock matters. From the ground beside it, a waking disciple would have a much shorter view of the approach than we have.",
    "The bends in the road give us a measure of time. We can see how far the armed party has come, and how little time remains for the men asleep in the foreground."
  ], "discover/22_100", "Go back to the supper before the arrest", 2],
  ["17_13", "How is Venus going to get ashore?", "The wind has brought Venus almost all the way to shore. The last few inches may be the trickiest.", [
    "A scallop shell has a number of disadvantages as a means of transport. Quite apart from the question of steering, there is the business of getting out.",
    "Follow the ridges from Venus’s feet towards the rim. A little water still separates the shell from the shore. The woman with the flowered cloak is in a position to offer considerable assistance, except that she has both hands occupied.",
    "The familiar title, The Birth of Venus, can leave us looking for an event that has already happened. As the Uffizi points out, what we see is the next episode, the goddess arriving on land.",
    "That makes the figure waiting on the shore essential to the story. Her outstretched cloak gives the journey a destination and hints at how different Venus will look a moment later.",
    "Follow the wind. It blows the hair towards the land and gives the cloak a life of its own. The two bodies at the left barely need the sea at all.",
    "The shell is still offshore, the cloak is open and Venus has yet to take a step. Botticelli lets us see all the movement that brings her here while she herself seems perfectly still."
  ], "discover/17_14", "See what it takes to wake the god of war", 2],
  ["18_8", "How deserted is this desert?", "Saint Francis seems to have made himself quite at home.", [
    "Francis has stepped out of a place he has evidently taken some trouble to make comfortable. There is somewhere to read, a little shelter from the weather and a surprising amount of carpentry.",
    "Carry your eye over the rocks towards the left. The landscape opens out. There are paths, cultivated patches and, in the distance, a substantial settlement. You could walk back into company.",
    "The word ‘desert’ in the title can mislead a modern ear. In the lives of Christian hermits a wilderness could be any lonely place where someone withdrew from ordinary company to pray.",
    "Bellini gives Francis a place to read and shelter in the rock. There is enough here for a person to stay for some time, and enough beyond it to remind him of what he has left.",
    "The light makes the opposite journey. It reaches across the intervening ground, catches the edges of the rock and comes to rest on the front of the saint’s habit. Follow the direction in which he has lifted his face.",
    "From here we can see the town Francis has withdrawn from. Its nearness makes his solitude feel like a choice he goes on making."
  ], "discover/43_13", "Visit a saint who prefers to work indoors", 2],
  ["21_1", "Where does the owl end and the tree begin?", "Find a pair of eyes. Follow the marks around them until you are sure you have the right body.", [
    "It would be useful if Bosch had used one kind of pen stroke for bark and another for feathers. The owls have good reason to be grateful that he didn’t.",
    "Start with a part of the branch you are certain is wood. Follow the little strokes as they gather around a hollow. They begin by telling you which way the surface curves. A little further on, similar strokes describe the soft edge of a bird.",
    "An eye is a great help. Once you have located one you tend to supply the rest of the head, even where the drawing gets rather economical.",
    "A pen gives Bosch a particular freedom here. He can leave the paper untouched between two groups of strokes and let the spectator decide what belongs in the gap.",
    "On a tree that interval might be a patch of light on a smooth branch. Beside a pair of eyes the same pale paper can become a breast of soft feathers. The drawing changes as recognition spreads outwards.",
    "Away from the eyes the marks could still be bark or feathers. Bosch can let the outline disappear because we have already begun to complete it for ourselves."
  ], "discover/43_8", "Watch ink turn an animal’s hide into armour", 2],
  ["22_6", "How little ink does a distant field need?", "Compare the marks at the edge of the nearest rock with the long strokes on the plain.", [
    "Leonardo has an enormous amount of country to get across and a small supply of paper on which to do it.",
    "Look at the steep bank on the right. The pen keeps having to change its mind. A ledge ends, a clump of vegetation intervenes, another piece of rock starts up at a different angle. Quite short distances take a great many strokes.",
    "An inscription dates the sheet to 5 August 1473. It is tempting to imagine Leonardo looking out over a valley on that summer day, recording the view in a single sitting.",
    "The date gives us a firmer answer to when than to where. A drawing can bring together a bank seen close at hand and a prospect studied from a different stretch of the path.",
    "Out on the plain a single movement of the hand can cover what looks like half a mile. Leave a little clean paper between two lines and there is room for water, air or a stretch of level ground.",
    "In the distance a few strokes can stand for a whole field. Close to us the pen spends as much ink on a single broken edge of rock."
  ], "discover/4_11", "Look across a landscape divided into working fields", 2],
  ["29_3", "The moment the sky breaks", "There’s a violent break in the clouds above a surprisingly quiet stretch of water.", [
    "There has just been a flash of lightning. A man stands on one bank of the water. A woman feeding a child sits on the other. Neither seems particularly anxious to get under cover.",
    "Look for a way of bringing the two adults together. There is a bridge, but it is a long way behind them. The foreground offers a clear view across the interval and little help in negotiating it.",
    "Cover the sky. You still have the problem of explaining the relationship between these people. What you lose is the expectation that something quite definite is about to happen.",
    "In 1530 Marcantonio Michiel saw the painting in the collection of Gabriele Vendramin. His short account begins with a landscape and a storm. Even so early a witness leaves us without a story that explains what the two adults are doing together.",
    "The weather supplies a connection we can see. However far apart the figures sit or stand, the same light reaches them both.",
    "The man still leans on his staff and the woman still feeds her child. The flash gives these unhurried acts a precise moment, in the interval before the thunder reaches them."
  ], "discover/16_2", "Find another danger on its way from a city", 2],
  ["42_25", "How steep is the walk home?", "The hunters are level with the treetops further down the hill. Below them, small dark figures skate on the ice.", [
    "A few steps separate the hunters from the roofs of the first houses, or so it seems until you notice how much of each roof we can see from above.",
    "The bare trees give us a way to judge the slope. Each trunk meets the snow a little lower than the one before it. By the time we reach the last tree, we are looking down into a valley.",
    "This winter panel is over a metre high. At that size the difference between a dog close to us and a skater in the distance is considerable. The skater can be small enough to disappear behind the tip of a finger.",
    "On a phone the whole valley fits into a hand. Enlarging the ice restores some of the separate journeys going on below the hunters.",
    "On the ice a few dark strokes are enough to set a skater sliding. Up here the dogs have to lift their feet clear of the snow with every step.",
    "Bruegel lets us see the whole journey at once. Our eyes can cross to the frozen ponds in a second. The hunters still have the descent ahead of them."
  ], "discover/42_1", "Spend a summer lunchtime on the ground", 2],
  ["49_1", "Can the same family be in two places at once?", "To the right of Mary’s shoulder, a small patch of blue appears between the dark trunks. Enlarge the picture to see who is travelling there.", [
    "A woman in blue rides a donkey along a pale track. At this scale the rider is little more than a few strokes of colour, but her blue stands out against the dark wood.",
    "The travellers belong to the story of the flight into Egypt. So do the mother and child in front of us. One of the advantages of telling a story in a landscape is that you can use the same piece of ground to separate two moments in a journey.",
    "This way of telling a story is sometimes called continuous narrative. A figure can appear several times in a single landscape, with distance standing in for elapsed time.",
    "Here the change of scale helps keep the two appearances apart. We notice a seated mother before we are likely to recognise her travelling through the trees. The repetition arrives as a small discovery of its own.",
    "In the foreground the blue cloak spreads out on the ground. There is room for its folds to fall in every direction. Behind Mary, the trunks squeeze the travelling party into a narrow strip of road.",
    "The trees give us the family on the move and the open ground gives us their rest. We can read the two moments in either order, depending on where we first notice the blue."
  ], "discover/19_4", "Follow one figure through several streets", 2],
  ["3_1", "How far can a voice travel in gold?", "In Simone Martini’s painting you could measure the distance travelled by a sentence.", [
    "There is something peculiar about being able to see a sound. Gabriel has barely got his mouth open and already the words of his greeting stretch halfway across the panel.",
    "Read them as a line drawn on the gold. The stem in the vase goes straight up. The branch in the angel’s hand leans a little. The words alone take the short cut across to Mary.",
    "The words come from Gabriel’s greeting in Luke’s Gospel. The Latin begins Ave, the opening familiar from the prayer Ave Maria. A worshipper could have supplied the next words from memory.",
    "The lettering stands out in relief. A change in the light falling across the panel can pick out one part of the greeting while another almost disappears into the gold.",
    "She has a different piece of writing in her possession. A finger keeps her place in the book as she draws the cloth up about her face. You could pick up the interrupted reading again at precisely the right word.",
    "Gabriel’s greeting is there in full, on the gold between them. Mary’s finger in the book lets us see how recently she was attending to another set of words."
  ], "discover/17_18", "See how Mary answers with her hands", 3],
  ["2_6", "How does a yellow cloak trap a man?", "Cover the two central heads. See how much of the arrest you can still follow.", [
    "The largest unbroken patch of colour in the crowd belongs to Judas. It swells out behind him, hangs in a great curve and comes up again on the far side of Christ.",
    "An embrace usually gives us two arms to look at. Here the cloak does the work of both. For a moment it is hard to tell where the man inside it ends and the man he has caught begins.",
    "Judas has arranged to identify Jesus to the arresting party with a kiss. For the soldiers the gesture is meant to remove any uncertainty about which man to seize.",
    "Giotto gives us a view few of them could have. We see both men in profile, almost exactly level with their eyes. We can watch Christ look back at the man who is betraying him.",
    "Up above them nearly every stick, flame and blade has a small allowance of night sky around it. There is plenty of room for a weapon.",
    "Uncover the faces. In that crush Giotto has managed to reserve a sliver of space for two men to look straight at one another. The kiss will close it."
  ], "discover/13_1", "Watch blue cloth describe a falling body", 3],
  ["2_7", "Which mourner moves like an angel?", "Compare the hands nearest the dead man with the wings above him.", [
    "Mary supports Christ’s head. Another mourner holds his feet. Two figures with their backs to us bend over the body, shutting off our view of much of the space between them.",
    "The angels have the whole sky to move in. One hurtles head first towards the ground, another flings out both arms, and a third twists round in flight.",
    "Down on the ground, the two backs nearest us hide faces we might expect to consult for signs of grief. We have to read the forward pitch of a shoulder, the weight of a body sitting low on the earth.",
    "The angels have no ground to sit on and no one to support. Their whole bodies are free to express what the mourners below are feeling.",
    "One mourner on the ground comes close to moving like them. Above the bowed heads a man leans forward and throws his arms back so far that his sleeves spread out like wings.",
    "His arms reach back towards the ridge that slopes down to Christ’s head. High above, the angels repeat his gesture in the open sky. Giotto gives grief the same shape on earth and in heaven."
  ], "discover/2_6", "Return to the same faces on the night of the arrest", 3],
  ["10_5", "Why are Adam and Eve leaving twice?", "Pick one ankle and find its twin across the dividing line.", [
    "At first the four figures make quite a convincing procession. Then you notice the second doorway. The photograph puts two states of the same fresco side by side, either side of a restoration.",
    "In the earlier photograph clumps of leaves cover the naked figures. They were added after Masaccio’s time and removed during restoration. Their disappearance has changed the way we see the couple’s distress.",
    "The hands tell us why the later additions made such a difference. Adam covers his face, leaving his body exposed. Eve tries to cover her body and leaves her face in full view, her mouth open in distress.",
    "The leaves covered both bodies in much the same way. Their removal restores the difference between two instinctive responses to shame.",
    "Look how firmly a foot meets its own patch of darkness on the ground. You could put a finger on the point where the toes will leave it. Look at the angel overhead, suspended in a great rush of red.",
    "The paired photographs let us separate two kinds of change. The leaves came and went in the history of the fresco. The sense of a foot lifting from the ground was there in Masaccio’s painting all along."
  ], "discover/27_4", "See Adam before he can stand", 3],
  ["13_1", "Who will catch the second body?", "Pair the pale hanging hand in the middle with the one just below it.", [
    "It takes a while to discover that the man in red at the left has a job as urgent as that of the men lowering Christ. Mary has fainted. Her head is already a long way below his shoulder.",
    "Follow the folds of blue along the bottom of the panel. They carry you out to the right beneath her son, almost as far as the shins of the man supporting his legs.",
    "The picture is scarcely deep enough for the people at the back to stand clear of the bodies in front. Against the gold, they look almost like painted figures carved for a shallow wooden shrine.",
    "That compression lets Rogier bring two separate moments of collapse into close alignment. The hands hang within inches of each other, even though one body is already being lowered and the other is still falling.",
    "Christ’s body repeats the fall of his mother’s. Both bend at the knees and the waist. Both heads fall to the same side. A pale hand hangs from each slack arm.",
    "The man in red has to lift the heavy folds of Mary’s blue dress along with her. The two limp hands make the resemblance between mother and son painfully clear."
  ], "discover/2_7", "See the work of mourning once everyone is on the ground", 3],
  ["17_14", "What could possibly wake the god of war?", "Find the opening of the shell and the nearest ear.", [
    "One small satyr has got inside a piece of armour. Another has acquired a helmet so big that seeing where he is going must be a problem. Between them the children have turned military equipment into an excellent afternoon’s entertainment.",
    "The long lance takes a little more organisation. Follow its progress over the sleepers’ territory and see how awkward it would be for Mars to sit up suddenly.",
    "Venus is wide awake. Even the little gold fittings on her dress are in good order. A loose fold of white cloth is about all that preserves her companion’s dignity.",
    "There is another possible source of noise. In an enlarged view a cluster of wasps appears near Mars’s head, on the right. A buzz close to an ear can be as effective as a blast from a shell.",
    "The god who ought to be most alert to an approaching enemy has slept through the removal of his weapons. Venus has been able to watch the whole operation.",
    "The shell points straight into Mars’s ear. The contrast between all that effort and the slackness of his sleeping face is where Botticelli’s joke lands."
  ], "discover/27_5", "Meet another reader capable of ignoring a commotion", 3],
  ["17_18", "Will those two hands ever meet?", "Run a finger along a floor tile towards the gap between the fingertips.", [
    "The room has been laid out with the precision of a board game. You could count how many squares the visitor has crossed and make a fair guess at how many more would bring him level with Mary.",
    "Above the floor the rules seem to have changed. The angel’s sleeve billows backwards. Mary’s body bends so far over that her head has almost left the protection of the lectern.",
    "Botticelli painted this for a family chapel in Florence. The Annunciation is an exchange of words, and much depends on Mary’s answer to the angel. Her consent changes the course of the story.",
    "A painter has to decide how much of that answer to give away. A hand already clasped in prayer would place us a little later in the conversation.",
    "Mary’s open palm faces Gabriel. She could be drawing back in alarm or reaching out towards him. The gap between the two hands keeps both readings possible.",
    "Through the doorway a slender tree stands upright. Against that steady vertical, we can see how far Mary and Gabriel lean towards each other. The dark door frame remains visible between their fingertips."
  ], "discover/3_1", "Hear the same greeting written across gold", 3],
  ["27_4", "Which hand is making the greater effort?", "Hold your own wrist in Adam’s position for ten seconds.", [
    "The famous interval between the fingertips is small enough to obscure with a crumb. Cover it and there is still quite a discrepancy between the two sides of the picture.",
    "On the left a knee props up an arm. The wrist gives way altogether. Even the fingers that curl back towards the palm look as though gravity has arranged them.",
    "God’s wrist stays almost level with his forearm. His finger continues the line of the arm, while Adam’s hangs just below it. Even before we put names to the figures there is a sense of which way the energy is travelling.",
    "Seen in isolation the hands might belong to two people meeting on level terms. The rest of the fresco tells us how differently they have arrived at this point.",
    "Adam has the hillside beneath him. Across the gap, the other arm comes out of a whole company swept along in a billowing mantle. All that movement narrows to a single fingertip.",
    "The last fraction of the distance could be crossed if Adam straightened a finger. Michelangelo leaves just enough space for us to wonder how much life is already in that hand."
  ], "discover/17_18", "Measure another gap between two hands", 3],
  ["27_5", "How close is too close to a book?", "Compare the distance from page to nose with the length of the reader’s forearm.", [
    "The Persian Sibyl has brought the open book so close to her face that the line of her nose almost meets the edge of the page.",
    "To bring her eyes and the book together she turns her whole body sideways on the seat. A foot braces against the support below. The green skirt pulls tight across one bent knee.",
    "From the floor of the chapel we see the back of her wrapped head. The page she is studying, though it must be large, is angled almost entirely out of sight.",
    "A sibyl was a prophetess of the ancient world. Christian readers understood some of the sayings attributed to the sibyls as predictions of the coming of Christ.",
    "On the Sistine Chapel ceiling Michelangelo seats five of them alongside seven biblical prophets. From below, the effort of an elderly woman trying to decipher a page becomes part of a much larger history of revelation.",
    "Michelangelo gives us a different piece of writing to read. The letters beneath the seat spell out the identity of the prophetess. The words that hold her attention remain hers alone."
  ], "discover/12_3", "Examine another face at very close quarters", 3],
  ["28_4", "How do you weave a reflection?", "Look below the boats for the second set of legs, arms and clothes.", [
    "The birds have an advantage over us. Standing in the shallows they have a clear view of the catch, and a good chance of getting something out of it.",
    "Let your eye drift from their feet towards the boats. Long streaks of broken colour hang from the hulls. Here and there a scrap of clothing seems to have come loose and floated away.",
    "This is a tapestry. The shimmering bits of reflected light and the solid knees of the fishermen alike had to be worked out in coloured thread. Think of the decisions involved in making a perfectly good outline come apart.",
    "A painter can drag a loaded brush through wet colour to soften a reflected edge. A weaver has to decide where a thread of one colour will end and another begin.",
    "In the water the broken lengths of colour work together at a distance. Viewed close enough to see the labour of weaving them, the apparently fluid surface begins to separate into its individual decisions.",
    "At the bottom a broad ornamental border gives the water a firm edge. Imagine the effect of a draught catching the hanging there."
  ], "discover/42_25", "Look for other lives along a water’s edge", 3],
  ["157_1", "How do you divide a cloak on horseback?", "A sword is only half the equipment you need. Somebody has to keep the cloth taut.", [
    "There is little room underfoot here. Two bare feet and three hooves have to find places on a narrow strip of earth high above a distant town.",
    "Martin means to give the man half his cloak. It sounds simple enough until you consider the things a mounted man already has to do with his hands.",
    "Martin is a soldier in a story from late antiquity. After sharing his cloak with a man in need, he dreams of Christ wearing the piece he gave away. The cut in the cloth is the turning point of the story.",
    "El Greco puts Toledo in the distance. Someone who knew the city could recognise the place beneath the feet of a saint who lived centuries earlier.",
    "Follow the green fabric from the rider down towards the naked figure. The man who will receive the gift is close enough to help with the cutting. His head comes almost level with the rider’s elbow.",
    "The horse holds one foreleg clear of the ground. Its raised hoof leaves a gap through which we can see the distant landscape, a reminder of how tightly the two men are pressed together in the foreground."
  ], "discover/10_5", "Follow two other bare feet across difficult ground", 3],
  ["7_1", "How big is that roof, really?", "Borrow an ordinary house from the foreground and try putting it on the cathedral.", [
    "There is a trap in this view of Florence. The little red roofs nearest us look capable of supplying a few tiles for the great red roof on the skyline. But how far away is the cathedral?",
    "Find the round windows just below the dome. Even at this distance each looks comfortably large enough to swallow a window from a house across the street. Look for a house alongside the cathedral and try the comparison again.",
    "The white ribs divide the roof into eight curved sections, which the cathedral calls sails. They rise from the straight sides of an octagon. The dome measures about 55 metres across on the outside and 45.5 metres inside.",
    "That difference leaves nearly five metres on either side for the two shells of the dome and the space between them. Part of the climb to the top takes visitors through that space.",
    "At the summit there is room for another building, the lantern, with windows and a roof of its own. In the photograph it looks small enough to pick up.",
    "From the street the climb takes 463 steps. The view from across Florence hides almost the entire route, including the stretch where the staircase curves between the inner and outer shells."
  ], "discover/26_1", "Walk up to a dome you could almost embrace", 4],
  ["6_14", "How do you carve the act of wiping an eye?", "A little blue survives in the folds of the sleeve beside the angel’s face.", [
    "An angel with a perfectly serviceable pair of wings has run into a very human difficulty. To get a hand to an eye you have to bring the whole cumbersome sleeve along with it.",
    "Look inside the fold. A streak of blue survives there, surprisingly bright against the worn surface. Imagine that colour spread over a much larger area and see what happens to the face above it.",
    "The feathers are still individually legible. You could spend quite a while tracing their regular overlapping edges. Around the eye the distinction between cheek, fingers and cloth is much harder to make.",
    "The angel belongs to the sculptural group known as the Well of Moses. In a wider view the angels occupy the space above the prophets, high enough for a spectator to be looking up towards them.",
    "From there the small changes around an eyelid are easily lost. A fold of cloth pulled across the face keeps the gesture of mourning legible from the ground.",
    "We are close in this photograph. From well below, that great diagonal of gathered fabric could have told you what was happening before you could see a single finger."
  ], "discover/142_2", "Find the grief hidden inside a hood", 4],
  ["8_8", "Can a shout stop a knife?", "A few inches of empty air separate the angel from Abraham’s arm.", [
    "Start with the donkey. Its companions have been left on the wrong side of a great diagonal spur of rock. To find out what their master is doing they would have to clamber round the obstruction.",
    "We can see both sides at once. On the right Isaac kneels on a decorated altar, his chest turned out into the light. Above him his father has the knife ready.",
    "An angel has made it into the top corner of the bronze. Look closely at the end of the outstretched arm. There is still a journey to make if the angel intends to seize the weapon.",
    "In Genesis the angel calls to Abraham from heaven. The command can reach him before a hand does. Ghiberti leaves enough air between the two figures for that reading of the story.",
    "The empty interval is especially effective in a relief. Real light falls on the projecting arm, while the shadow underneath makes it possible to judge how far the hand still has to go.",
    "Ghiberti and Brunelleschi had the same awkward outline to fill in the competition for the Florentine baptistery doors. Compare what each thought necessary to save a boy’s life."
  ], "discover/7_4", "Compare Brunelleschi’s entry in the same competition", 4],
  ["9_1", "What is David wearing on his feet?", "The sculptor has taken particular care over David’s hat and boots.", [
    "A hat and a pair of boots make a very odd outfit for combat. The more carefully you inspect the ornament on them the stranger the long stretch of bare skin between them becomes.",
    "The other combatant has come much better prepared. Look down at the helmet on the ground. There is still a head inside it.",
    "David has refused the armour offered to him before the fight with Goliath. The story turns on a boy being able to move freely with a weapon he knows how to use.",
    "The boots leave his knees and thighs exposed. Beside the defeated giant’s elaborate helmet, the vulnerability of those bare legs makes the outcome seem all the more improbable.",
    "One of the pleasures of bronze here is the ease with which it changes allegiance. The same gleam runs along the enormous sword, over the soft swell of a hip and into the elaborate feathers at David’s feet.",
    "David lets his weight settle on one leg while the other knee bends. The boots might have carried him into battle. The ease of his stance tells us the fighting is over."
  ], "discover/23_4", "Compare the equipment of a professional soldier", 4],
  ["23_4", "Who turns first, horse or rider?", "The horse’s nose and the rider’s chin give us two clues to their next move.", [
    "The easiest way to bring this horse to a halt is to look at the wall. Row after row of bricks goes steadily across behind it. Against those horizontals even a small change in the angle of a hoof becomes conspicuous.",
    "The raised leg has folded into a tight corner. The other front leg takes the strain. Imagine how much metal is up there above that narrow ankle.",
    "Look at the rider’s legs. He has pushed hard into the stirrups and lifted his chest. His head turns with an independence that seems almost a challenge to the animal beneath him.",
    "Venice commissioned the monument from Verrocchio in 1480. When he died eight years later the work was unfinished. Alessandro Leopardi cast the bronze and designed the pedestal.",
    "The height at which a passer-by meets that raised hoof owes something to both men. A change in the pedestal alone would alter how much of the rider we could see beyond the horse’s neck.",
    "From the street, the horse and rider would change their relation to each other as we walked past. The turn of the head makes a still bronze respond to a moving spectator."
  ], "discover/157_1", "Watch a rider bring his horse alongside a beggar", 4],
  ["26_1", "Where is the corner of a round temple?", "Choose a gap between two columns and compare it with the next one round.", [
    "The building offers you a front door, a short flight of steps and every encouragement to approach in a straight line. Then the columns begin to lead you round the side.",
    "Count the intervals you can actually see through. Towards the edges the shafts seem to crowd together until it would be hard to slip a hand between them.",
    "Upstairs the little posts of the balustrade repeat the trick in miniature. You can follow them much further round because the bright band of stone beneath them keeps the curve in view.",
    "Between the columns and the little posts above them runs a third pattern. Grooved blocks alternate with flat panels. The blocks are called triglyphs, a detail Bramante borrowed from ancient temples.",
    "On a straight front the end of such a row marks a corner. Here the pattern goes on turning away from us. Another visitor round the bend could be looking at a front just like ours.",
    "Look at the fragment of neighbouring building caught at the right of the photograph. Its straight edge brings you up short. How far back could you really step to take in the whole circle?"
  ], "discover/165_4", "See what happens when columns have knees", 4],
  ["142_2", "Can the turn of a head tell us which way a procession is going?", "The direction of a procession ought to be easy enough to establish. The trouble starts when you compare noses and toes.", [
    "The head has turned far enough to show us a fine profile. If the rest of the company were to follow that nose we should have a sense where the procession was heading.",
    "Lower down the evidence grows less reliable. A pair of hands meets in front of the body. Folds hang almost straight to the floor and gather in a small heap round the feet.",
    "This mourner measures only 17.6 centimetres across, according to the Cleveland Museum of Art. In a row of figures like him the broad folds of one cloak could almost run into the next.",
    "A small turn of the head can interrupt that rhythm. We begin to wonder whether he has heard a footstep behind him or turned to see who is missing from the line.",
    "Try to turn your own head that far inside a hood. Some of the cloth must come along for the ride. Look at the ridges drawn across the shoulders.",
    "In isolation this little figure has acquired quite a suspenseful life. Someone ahead may have called out. Someone behind may be having trouble keeping up."
  ], "discover/6_14", "Look for an angel reaching up to dry an eye", 4],
  ["165_4", "Can you carry a balcony on one hip?", "Look along the four women’s heads, then along the line of their knees.", [
    "A musician walking across the gallery above these women would reasonably expect a level floor. As far as the blocks on their heads are concerned the four supports agree to a fraction.",
    "Below the blocks each has her own ideas about standing still. A knee comes forward under the cloth. A hip moves sideways to take the weight. The folds fall into different channels.",
    "A supporting figure of this kind is called a caryatid. In place of a column with a shaft and capital we get a woman, with a block above her head to meet the horizontal surface.",
    "The photograph lets us judge the impression of strain. How much of the actual weight passes through each figure, and how much through the wall behind, is a question for a survey of the building.",
    "Cover the upper strip of architecture and you might be looking at four people who have been waiting rather a long time for a door to open.",
    "There is a useful scale tucked into the photograph. Find the people in the bright doorway behind them. Imagine stepping out beside one of those immense stone skirts just as the music starts overhead."
  ], "discover/9_1", "Try David’s way of standing at ease", 4],
  ["167_2", "How much wall does a window need?", "Choose one upright strip of stone and trace it from the grass to the roof.", [
    "Seen from across the lawn, the windows of Hardwick Hall run together into broad bands of glass. The stone uprights between them are so narrow that it’s hard to decide where one window ends and the next begins.",
    "Start again on the ground floor. There is some solid masonry down here. As you climb, the strips of glass get taller and the stone seems to have more and more work to do.",
    "On the inside, the same arrangement would affect who could see out. Light can reach a room through glass well above a person’s head. A view of someone crossing the lawn requires a window low enough to look down through.",
    "The garden side of the house is also a public display of how much daylight the owner could afford to bring indoors.",
    "At the very top even the silhouette has holes in it. Against the sky you can pick out the initials of Elizabeth Shrewsbury, the formidable Bess of Hardwick.",
    "Imagine arriving across that lawn after dark with a light moving behind the glass. How long could you follow someone walking the length of an upstairs room?"
  ], "discover/7_1", "Measure Florence in windows and rooftops", 4],
  ["173_2", "Why give Prudence a mirror?", "Among the fruit there’s a second, much smaller circle.", [
    "An arm lifts a pale disc against the blue. Set inside a round frame of its own, it looks a little like a working model of the whole relief.",
    "The woman represents Prudence. Her mirror suggests the need to examine herself before making a decision. A green snake coils across her white dress, its curves answering the sweep of her raised arm.",
    "Follow its curves down across the white drapery. For a moment the green seems to have escaped from the wreath, where leaves and fruit jostle one another all the way round the rim.",
    "The mirror tells us something about Prudence that a portrait of a thoughtful face alone might struggle to convey. She can turn the instrument of judgement back on herself.",
    "The shape of the relief puts us in a similar position. We face a circle containing a woman who faces a smaller circle. Her raised hand holds the mirror at much the height we might hold our own.",
    "Glazed terracotta has a particular advantage in a picture about looking into a polished surface. Watch for the little points of light on the fruit. Almost everything here can give back a glint."
  ], "discover/50_2", "Look for a reflection on a money changer’s table", 4],
  ["27_2", "How large a lap would hold a grown man?", "Estimate where Mary’s knees must be under the folds of stone.", [
    "Begin with the two heads. The scale of the faces makes it easy to accept these people as a mother and her adult son. Keep those proportions in mind as you work your way down.",
    "By the time you reach the knees Mary seems to have acquired room for an extraordinary breadth of drapery. One great ridge of marble after another comes forward to meet us.",
    "All this extra room has a use. A grown body can lie across her almost as securely as a child. One arm is even free to turn an open palm towards us.",
    "The band crossing Mary’s chest bears Michelangelo’s signature and identifies him as a Florentine. From a distance the band does something a line of lettering on the base could never do.",
    "It leads the eye diagonally across the upright body towards the long sweep of the figure on her lap. His name travels with one of the lines holding the group together.",
    "Look back at the hand tucked under Christ’s arm. The fingers press into the flesh. In that one small patch of yielding stone the full weight comes back."
  ], "discover/13_1", "See how many people it takes to lower this body", 4],
  ["135_3", "How would you pick this up?", "Choose one chain on the floor and see whether you can follow it all the way back.", [
    "Incense goes inside. The smoke comes out through the elaborate openwork above. The long chains allow the person swinging the censer to keep a sensible distance from the heat.",
    "The difficulty is knowing where to begin lifting. A heap of loops spreads out on either side of the vessel. Before the censer could swing freely, someone would have to take the slack out of each chain.",
    "An engraver could have drawn the censer hanging in use, its chains stretched into straight lines. Laying them down gives each length of metal a chance to twist, overlap and cast a shadow.",
    "The result tells us something a working diagram might leave out. The smallest parts of this elaborate vessel can move independently, while the pierced body has to travel as a single weight.",
    "Follow just one link. At the point where it passes through its neighbour a fraction of the outline disappears. Schongauer has had to keep track of an extraordinary number of these little interruptions to give us such a convincing tangle.",
    "Go back to the top and imagine all the chains pulled tight. How much of the small Gothic building in the middle would you still be able to see?"
  ], "discover/43_8", "See another print turn ink into metal", 5],
  ["141_4", "Could you sail to a place that doesn’t exist?", "An imaginary island still needs a harbour.", [
    "There is a good deal here to reassure a nervous passenger. Other ships have made the voyage. There are substantial settlements on the higher ground and people down by the shore who might be persuaded to give directions.",
    "Draw up a timetable. How long will the walk from the landing place to the first town take? The nearer sails are almost as tall as distant hills. Somewhere between the two the scale has slipped away.",
    "This woodcut offered readers of Thomas More’s Utopia a view of an invented island. It gives a surprisingly satisfying answer to the question of what the place looks like.",
    "The traveller is Raphael Hythloday, the man whose account of the island Thomas More offers his readers in Utopia. Giving the traveller a place on the map brings the act of telling the story into the evidence for it.",
    "The harbour makes the island seem accessible. The men talking on shore remind us that the route by which we actually reached it was a conversation.",
    "The little conference in the foreground is worth a second glance. Which would convince you more, a map or someone who said he’d been there?"
  ], "discover/4_11", "Trace the traffic into a city with real gates", 5],
  ["146_1", "Who needs the spectacles now?", "Find both lenses and decide which side of them you are on.", [
    "Simon Bening has caught himself at an awkward moment for a man who makes small pictures. He has taken his spectacles off and is looking straight out at us.",
    "Beyond his shoulder a window lets in the light. Over to the right a page stands at an angle to catch it. You can almost work out where to put your chair to get on with the job.",
    "The spectacles have come away from Bening’s eyes. Near work has been interrupted so that he can look out across a longer distance. The change of focus is one many readers will recognise.",
    "A self-portrait makes it more complicated. The face he needs to study is in a mirror some way off. The surface on which he must put the next mark is close to hand.",
    "The two small rims in his hand give us a measure of the delicacy of the work. Imagine painting the edge of a lens fine enough to let the things behind it remain visible.",
    "On a screen it is easy to make this portrait comfortably large. Shrink it back down until the rims start to go. Who needs help seeing whom now?"
  ], "discover/27_5", "Watch a reader try another solution to small print", 5],
  ["147_1", "Why stop a prayer after two words?", "Read the little inscription at the bottom right and see where your eye goes next.", [
    "Mary and Elizabeth have come from opposite directions. Their hands join, their red and blue cloaks come together and the path disappears beneath their feet. This meeting of two expectant mothers is known as the Visitation.",
    "Below them, in gold capitals, are the words Deus in. In English that gives us ‘God’ followed by a preposition. The line stops just as the sentence is getting under way.",
    "The picture belongs to a book of hours, a collection of prayers for particular times of day. To its owner those few syllables would have been a cue to begin reading or reciting.",
    "The familiar opening asks God to come to the speaker’s assistance. The first words of a text are known as its incipit. Like the opening notes of a well-known song, they can call the rest to mind.",
    "The picture is doing something similar. A visitor who knew the story in Luke’s Gospel could supply Elizabeth’s greeting before turning the page.",
    "In the space of a single opening the reader has two beginnings to follow, the meeting of the women at the end of Mary’s journey and the first words of a prayer."
  ], "discover/194_1", "Find another interruption at the foot of a page", 5],
  ["149_2", "Has the portrait disappeared?", "This is the back of a portrait miniature. The brown marks are clearest around the rim.", [
    "The first clue to the shape of the portrait is here on the back. The paper has been cut into a circle, and a narrow shadow follows its edge almost all the way round.",
    "Some patches are darker than others. It’s hard to tell from this photograph how much of the portrait shows through, if any. The scattered brown spots are much easier to see.",
    "A conservator identified the paper as an early addition. That changes what we can learn from it. It tells us something about how someone cared for the miniature after the artist had finished painting.",
    "Near the upper edge the paper darkens unevenly. The conservator records water staining visible on both sides. That observation has consequences for anyone trying to explain a patch of uneven colour on the front.",
    "A change that looked like a decision made with a brush might have happened much later, as moisture travelled through the material beneath the paint.",
    "On the front, the blue background comes right up to the edge. Seeing both sides makes it easier to understand how a stain in the paper could affect the appearance of a painted portrait."
  ], "discover/149_1", "See the painted face of this miniature", 5],
  ["150_1", "How can one flower unbalance a royal portrait?", "Cover the flower beside Elizabeth’s head and watch the outline change.", [
    "A tiny red interruption in the blue does quite a lot for this portrait. Without the flower the head sits tidily between two nearly matching shoulders. Put it back and the whole arrangement leans a little to one side.",
    "Follow the bright points down from the hair to the throat. By the time you reach the bodice there is scarcely a patch of darkness that someone has failed to decorate.",
    "A rectangular portrait has corners into which a painter can tuck an accessory. Here every addition around the head changes the crescent of blue between the sitter and the rim.",
    "On the side with the flower that blue narrows at about the height of the temple. Across from it the dark background runs uninterrupted past the face. A small patch of red has changed the shape of the blue.",
    "Against this intricate border the smooth areas of the cheeks stand out. A few small touches of colour at the eyes and mouth hold our attention.",
    "The miniature used to be attributed to Levina Teerlinc. There is a useful distinction here between recognising a queen by her appearance and recognising a painter by a few minute strokes."
  ], "discover/155_2", "See how a painter fills the same circular space", 5],
  ["155_2", "Where can a painter sign a circle?", "Read round the head from one shoulder to the other.", [
    "A rectangular portrait usually leaves a painter four corners in which to tuck a name. Jean Fouquet has managed to lose all four and still give his lettering a good seat.",
    "The name comes in two instalments. On one side the letters climb away from a shoulder. On the other a great looping capital sets them going again. The face occupies the pause in the middle.",
    "Look at the little lights round the eyes. The gold that makes a stroke of handwriting so conspicuous against the dark can also suggest the slightest swelling of an eyelid.",
    "The copper disc measures just 72 millimetres across. It was part of the frame of Jean Fouquet’s Melun diptych, a painting in two much larger panels.",
    "A visitor standing far enough back to take in both panels might see a bright spot in the surround. To read the name and recognise the painter’s features would mean leaving that broad view and moving in close.",
    "This small enamel once belonged to the frame of a much larger work. Imagine finding the maker looking out from the very place you would normally stop looking for pictures."
  ], "discover/146_1", "Look another miniature painter in the eye", 5],
  ["43_31", "What makes one capital A different from another?", "Compare the feet of the three finished letters with the one inside the square.", [
    "Try writing a capital A before you look closely. Two strokes to make a tent and a third to keep the sides apart will probably do the job.",
    "Now inspect the scaffold Dürer has erected round his version. A square settles the height and width. Curves work out how the strokes are to meet the ground. One leg carries much more ink than the other.",
    "The page comes from a book of instructions on measurement published in 1525. A reader could repeat the construction at a different size, keeping the relationships between the parts of the letter intact.",
    "There is still a choice to make about how a thick stroke should end or how far a foot should spread. The alternatives on the page show where judgement enters the geometry.",
    "The finished letters seem free to disagree with one another after all that preparation. Look at the little bit of white enclosed above each crossbar. Which looks most generous?",
    "At the top of the page the same letter appears among hundreds of others. In a line of print we read past distinctions that occupy most of the space in the diagrams below."
  ], "discover/43_11", "Find a pair of compasses taking the afternoon off", 5],
  ["43_11", "Who is still busy in this idle workshop?", "Some of the tools on the ground are within easy reach. Others would take a considerable effort to retrieve.", [
    "A ladder leans against the building. A great block of stone has already been cut into facets. On the ground, tools lie close enough together for a worker to reach several without standing up.",
    "The large winged figure on the right holds a pair of compasses. One hand rests in her lap, the other supports her head. Her gaze passes over the tools in front of her.",
    "Beside her a small winged child bends over a tablet, intent on making a mark. The difference between the two figures comes down to the angle of a head and the position of a hand.",
    "Dürer called the print Melencolia I. In his time melancholy could be associated with exceptional powers of thought as well as the distress of being unable to use them.",
    "The compasses make that predicament unusually precise. To draw a circle you first have to choose a centre and decide how far apart to set the points. No amount of fine equipment can make those choices.",
    "Even the sky is busy. Rays spread from a bright point over the water, behind the still silhouette of the seated figure."
  ], "discover/135_3", "Follow a working engraver through a tangle of chain", 5],
  ["44_7", "Where is the weak spot in a suit of armour?", "Look on the ground between the two fighters for a small piece of equipment.", [
    "The knight has dressed for an opponent much like himself. There is a separate piece of metal for practically every part of him that might bend, twist or get in the way of a weapon.",
    "His adversary has turned up in bones. Set a row of ribs against the ridges of the armour and the two figures start to look disconcertingly well matched.",
    "The figure fighting the knight is Death. In Holbein’s series Death comes for people of different ranks in the middle of whatever usually occupies them. A knight gets the encounter for which he has spent his life training.",
    "That gives the struggle a bitter edge. Every movement that shows how well he knows his trade also brings him within reach of his opponent.",
    "Down among their feet an hourglass has fallen on its side. Think what happens to the sand when the two little compartments are level. You could wait a very long time for the last grain to get through.",
    "Holbein has managed to put an ending into the woodcut even while the fighters are still vigorously disputing the outcome."
  ], "discover/137_1", "See Death catch two people in broad daylight", 5],
  ["137_1", "Where are the witnesses in this empty street?", "Look down the street past the wing. Find the nearest potential witness.", [
    "A shout ought to carry very well in a street like this. Hard walls face one another across a narrow passage. There are openings at several levels and a clear view down from above.",
    "Yet the terrible business at the foot of the print seems to have attracted no audience at all. A young man lies on the ground. A woman is trying to get away. Death has arrived with wings to spare.",
    "A street like this offers a painter several ways to bring help. A figure could lean from a window, hurry through a doorway or appear at the bend in the distance.",
    "The buildings let us measure how near another human being might be. Each empty opening makes the couple’s isolation more disturbing than it might have been in a stretch of open country.",
    "Look for the lightest patches on the masonry. Burgkmair can make a ledge catch the sun simply by leaving a shape of pale paper among the printed tones.",
    "The same daylight reaches the people below. There is something especially disagreeable about the idea that this could happen on such a fine day."
  ], "discover/44_7", "Watch a knight take on the same enemy", 5],
  ["4_10", "Who has time to dance in a working city?", "While some of Siena’s inhabitants dance in the street, others are working high above them.", [
    "If you were trying to get a laden animal across town you might have strong views about people forming a dance in the middle of the street. There is precious little room to pass as it is.",
    "Look into the openings behind the dancers. The people working in the shops have the street for an audience. Above them the fronts of the houses climb in steps towards the skyline.",
    "There are people at work up there too. The builders have a view across the roofs that we can only guess at from below.",
    "The fresco belonged to a room where Siena’s governors met. For that audience the dancers could make a political claim. People can afford to leave work for a while, gather in public and move freely together.",
    "The space needed for the dance matters as much as the leisure. A crowded street has made room for an activity that depends on everyone knowing how to move around everyone else.",
    "Lorenzetti had to show what good government might look like when you went out in the morning. There is a nice extravagance in spending so much of the available street on a dance."
  ], "discover/4_11", "Follow the road out through the city gate", 6],
  ["15_4", "A knight seen from the soles of his feet", "A pair of feet is much easier to spot on this battlefield than the face of the man they belong to.", [
    "Someone has been tidy about the wreckage of this battle. Broken shafts lie at carefully differing angles on the pink ground. Extend a few of them in your imagination and see where they would meet.",
    "Among the pieces is a whole man in armour. He lies along the direction in which we are looking. The considerable distance from his heels to his head has shrunk to a very modest patch of paint.",
    "Painters call this shortening of a form seen end on foreshortening. It poses a particular difficulty with armour. The metal plates round an ankle must overlap the shin, the knee and eventually the thigh in a convincing order.",
    "One broken lance can give us the direction of recession. A leg has to keep all its joints in the right places as it recedes.",
    "The commander on the white horse wears a headdress that rises high above the other riders. The length of a man’s body, seen from the feet, takes up scarcely more space.",
    "The broken lances lead the eye across a broad stretch of ground. The soldier lies along that same ground, yet the view from his feet compresses his whole body into a few inches."
  ], "discover/43_6", "Try counting legs in another cavalry charge", 6],
  ["19_4", "How can one man be in several streets at once?", "A walk through these courtyards brings us back into the company of someone we’ve already met.", [
    "The difficulty with using this as a street map is the number of exceptionally interesting things happening just behind walls. Fortunately several of the buildings have opened up to give us a view inside.",
    "Begin at the upper left where a procession approaches the town. Follow Christ as far as you can. When the trail goes cold, try looking for him somewhere he could only have reached later.",
    "One visit to Jerusalem has supplied Memling with enough episodes to keep a whole city occupied simultaneously. A doorway can get you from one hour of the story into the next.",
    "A journey through the episodes of the Passion takes us from Christ’s entry into Jerusalem towards his death and resurrection. The walls make useful pauses between events that would otherwise run together.",
    "There’s a pleasure in getting lost here. Enter a courtyard by the wrong gate and you may come upon an earlier episode, as though you had turned back several pages in a book.",
    "Two people kneel near the lower corners, clear of the traffic. From their places outside the story they can follow its successive episodes across the city, much as we do."
  ], "discover/49_1", "Follow a family through successive moments in a landscape", 6],
  ["20_4", "Why are the people in this family so small?", "A child in one of the wings looks tiny beside an angel in the middle.", [
    "Take attendance from the outside in. Adults kneel with their children. Behind them stand figures so tall that you might reasonably wonder whether the families are further away than they first appeared.",
    "At the joins between the panels the landscape encourages you to carry on looking across. The scale changes with status. The kneeling family who commissioned the painting appear much smaller than the saints beside them. A patron can pay for an altarpiece and still have to look up to the company he keeps.",
    "The man kneeling on the left is Tommaso Portinari, a Florentine banker working in Bruges. His wife and daughter face inwards from the other wing. The painting was destined for a church in Florence.",
    "A commission on this scale made a public statement about the family. Having themselves painted small was one way of making that statement in the language of humility expected in a place of worship.",
    "In the middle, a party of small angels has secured some of the best places around the newborn child. The shepherds crowding in behind look enormous by comparison.",
    "In the centre two jars of flowers stand close to the child on the ground. From our position in front of the painting we are nearer to him than the kneeling family on either wing."
  ], "discover/20_5", "Get down to the level of the flowers", 6],
  ["17_12", "Where does a breath become a flower?", "Begin at the blue cheeks on the right. Follow the air towards the nearest mouth.", [
    "The wind has come into the garden sideways. His cheeks are full, the trees give way and the woman he catches turns her head back towards him even as her feet take her away.",
    "Look closely at her lips. A little trail of flowers comes out. Follow it towards the next woman and you run into what seems to be an entire meadow sewn into a dress.",
    "In the story of Chloris and Flora these two women can be read as successive appearances of one person. Botticelli lets the flowers make the crossing between them.",
    "In Ovid’s Fasti, Flora looks back on the time when she was Chloris. She tells of the west wind’s pursuit of her and the garden that came into her possession. The woman telling the story knows what became of the frightened figure running away.",
    "Read this way, the hand gathering flowers into the dress belongs to the same person whose arms reach out in alarm a moment earlier.",
    "Over on the left three women have linked hands to dance. After that uncomfortable grip on the right it is worth taking a moment to see how lightly their fingers touch."
  ], "discover/17_13", "Watch another gust blow Venus towards the shore", 6],
  ["21_3", "What makes this garden look orderly from a distance?", "Start with the ring around the pool. Enlarge the riders and see how long the order lasts.", [
    "From a distance the middle of the garden looks orderly. A ring of riders circles a pool, and the curve of one animal’s back seems to lead straight into the next.",
    "In a larger view, the riders come apart into small groups. More than one person balances on a single animal. A back that looked like part of a neat curve becomes a precarious place to sit.",
    "Below the procession the fruit has got out of hand. A berry that would normally disappear into a mouth can occupy several people. Birds have acquired a similar advantage over their human neighbours.",
    "On the left wing a few figures stand well apart in a green landscape. Our eyes can travel a long way between one body and the next. In the middle panel almost every such interval has filled up.",
    "The ring gives us one place to recover our bearings. We can leave it to follow a smaller incident and find our way back by looking for the water.",
    "The circle is easiest to see when the individual riders are too small to distinguish. As they come into focus, the pattern breaks into a crowd of separate, improbable encounters."
  ], "discover/42_1", "Find a place to lie down after the festivities", 6],
  ["24_1", "Why leave the best part of the square empty?", "Find the keys, then follow the paving straight back towards the door.", [
    "A great many distinguished guests have come to witness the handing over of the keys. Almost all of them have agreed to stand in a single strip along the front of the square.",
    "Behind them is enough good paving for a parade. Its lines lead so insistently towards the central building that it takes an effort to stop halfway and see what the smaller people are up to.",
    "Several are moving at speed. Arms are raised and legs are spread well apart. Something much less dignified than the ceremony in front appears to be going on.",
    "The Vatican identifies two other episodes on the paving behind the main group. One concerns the payment of tribute, the other an attempt to stone Christ. Both take place at a much smaller scale than the ceremony in front.",
    "What first looks like a pause between the people and the buildings has given Perugino room to tell two more stories about authority.",
    "In the foreground a key passes between Christ and the kneeling Peter. Across the open paving the doorway of the temple gives that small gesture an architectural counterpart."
  ], "discover/28_1", "Watch a later crowd take possession of the steps", 6],
  ["42_26", "A queue in Bethlehem", "The busiest spot in this snowy village is against a building on the left.", [
    "There is snow on the roofs, a good deal of traffic on the ice and a queue at what looks like the busiest opening in the village. A newcomer could probably work out where to register by following everyone else.",
    "The title promises Bethlehem. Look for a woman in blue riding a donkey, accompanied by a man with a conspicuous saw. Bruegel gives them little help in the way of a clear approach.",
    "In Luke’s account an order to register sends Joseph and Mary to Bethlehem. An order on that scale would set many other people travelling too. Bruegel gives us the inconvenience of a whole population trying to get its business done.",
    "The date on the panel is 1566. Snow, houses and winter clothes bring the experience of obeying a distant ruler into the world of the first viewers.",
    "Children have found much more entertaining uses for the weather. For them the frozen water opens up a whole extra stretch of village.",
    "The queue on the left is where the travellers need to go. Bruegel lets us find the business of registering a whole village first. Only then do we begin to pick out the two new arrivals whose journey gives the painting its name."
  ], "discover/42_25", "Take the long way home through another snowy village", 6],
  ["42_6", "Who gets turned away from a well-stocked kitchen?", "Look at the doorway on the left. Which way is the thin man going?", [
    "There is food overhead as well as on the table. Sausages hang from a beam almost within reach of the diners, and more food is cooking beside the hearth on the right.",
    "See how often a curve repeats. A bulging sack, a cheek, a belly, a vessel and a piece of meat all seem to have been filled to much the same pressure.",
    "At the top left, a man plants both hands against a thin visitor. Through the open door, in the gap between the visitor’s legs, there is a glimpse of the countryside outside.",
    "The Fitzwilliam Museum identifies the visitor as a bagpiper. He might have offered music in return for a meal. His departure would leave the diners with all their provisions and one less reason to gather round a table.",
    "The words printed below the scene give the dismissal a voice. We can already tell from the angle of the man’s body how much opportunity he has to answer.",
    "The visitor is being pushed out. In the companion print a household with almost nothing to spare makes just as determined an effort to pull a stranger in."
  ], "discover/42_7", "Visit the kitchen where the invitation goes the other way", 6],
  ["42_7", "How keen is the guest to join this meal?", "Look for the one well-fed man in the room. Follow the hands reaching for him.", [
    "A few dishes stand far apart on the shelves at the right. Below them almost everyone at the table reaches towards the same bowl.",
    "Elbows stick out at sharp angles. The legs of the stools are as slender as the legs of the people sitting on them. Even the dog under the table looks thin.",
    "In the doorway a broad man braces himself against the frame. One of the people inside reaches out to draw him in. Judging by the way he leans back, the invitation has taken him by surprise.",
    "The Fitzwilliam Museum identifies mussels and root vegetables among the food on offer. The verses below the picture give the struggle at the doorway a voice, in both French and Flemish.",
    "The man’s broad outline is enough to tell us which kitchen he would fit into most comfortably. It leaves open whether the people reaching for him want his company or a share of his prosperity.",
    "In the companion print, well-fed diners turn a thin man away. Here the direction of the struggle is reversed. The poorest household is the one most eager to share its meal."
  ], "discover/42_6", "See who gets turned away from the other kitchen", 6],
  ["158_1", "Would you put these six panels in this order?", "The faces suggest one way of arranging these panels. The ground beneath them offers a second opinion.", [
    "At first the gathering has the reassuring order of a group photograph. Taller people have taken up positions at the back. Those prepared to kneel have come forward. Nearly everyone has a reasonable chance of being seen.",
    "There are six separate panels here. Imagine sliding one of the narrow ones out and putting it at the other end. The line of heads at the back would survive the move surprisingly well.",
    "The museum shows these boards in individual frames. In a reproduction the gaps look narrow enough to ignore. In the original setting an architectural surround could have put a much greater distance between two neighbours.",
    "A glance that seems directed straight at the next person might once have crossed a stretch of carved wood. The order of the panels and the spacing between them are separate questions.",
    "Try the exercise again with the people on the floor. A turn of the shoulders or the angle of a knee can send your attention firmly towards a neighbour who has just gone missing.",
    "The pale gaps in this photograph make the experiment easy. Which pair of panels would you be most reluctant to separate?"
  ], "discover/20_4", "Watch another gathering cross the joins of an altarpiece", 6],
  ["0_1", "Who lives under the throne?", "Four men have found room beneath Mary’s feet. It’s fortunate they can stay seated.", [
    "There is a small building at the bottom of this picture. It has three arches, accommodation for four and a roof substantial enough to support a mother, a child and a great deal of furniture.",
    "The two men in the middle share an opening. Their neighbours each get one to themselves. Follow the direction of the faces at the sides and you begin the long climb towards the child.",
    "The Uffizi names them, from the left, as Jeremiah, Abraham, David and Isaiah. All four lived long before the birth of the child above them. Their presence brings the history Christians read as preparing for Christ into the building itself.",
    "The men occupy its foundations. The order in which the throne rises from the ground gives us an order in time as well.",
    "On the way up you pass ranks of angels. Each face gets its own bright circle of gold. Find enough floor for all those feet.",
    "By the time you reach Mary the throne has done an extraordinary job. It has found places for an entire company while keeping the best seat in the house for someone small enough to sit on a knee."
  ], "discover/1_2", "Exchange a throne for a window ledge", 7],
  ["1_2", "Which ledge could you put a finger on?", "Look for two narrow strips beneath the child, one above the other.", [
    "The lowest strip is part of the actual frame. Light in the room where the panel hangs can catch on its worn surface. A little way above it Duccio has painted another ledge.",
    "The wooden frame projects far enough to cast a shadow of its own. The shadows on the ledge above are made of paint. On a screen the wood and the painted stone look equally flat.",
    "The Met records candle burns along the lower edge of the wooden frame. They are difficult to distinguish in this photograph. The damage is evidence of a real source of light close to the painted one.",
    "A flame placed near the panel could have picked up the gold around Mary’s head and thrown changing shadows along the projecting edges of the wood.",
    "Just behind the painted stone, the child reaches up to Mary’s veil. His fingers press the cloth against her face, giving us another, more intimate measure of distance.",
    "The whole object is roughly the size of a sheet of writing paper. Imagine holding it close enough for your thumb to rest on the frame, almost within reach of that other hand."
  ], "discover/0_1", "Move back far enough to see an entire throne", 7],
  ["3_6", "Why is this family reunion so awkward?", "Read the family argument from the hands alone.", [
    "Mary has found her son after losing him in Jerusalem. He stands opposite her with his arms folded across his chest. The gap between them is just wide enough for a gesture.",
    "Joseph occupies the difficult middle ground. His head turns towards the boy while a hand directs attention back towards Mary. You can almost supply the words a parent might use to get a conversation started.",
    "In Luke’s Gospel the boy is twelve. His parents have spent three days looking for him before finding him among the teachers in the Temple. Mary asks why he has caused them such distress. He answers with a question about his Father.",
    "Joseph’s position between them takes on a particular tenderness once we remember that the father Jesus means is God.",
    "The boy keeps each hand tucked close against the opposite arm. To take Mary’s hand he would first have to undo the tight knot he has made of his own.",
    "The gold background gives us few clues to where this reunion takes place. The distance between an outstretched hand and a pair of folded arms tells us how it feels."
  ], "discover/2_6", "Look at an embrace that leaves no room for argument", 7],
  ["9_8", "How do you recognise a hero from the pavement?", "Find the triangle of darkness beside David’s waist. How far away can you still see it?", [
    "A hand planted firmly on a hip is a useful way of announcing that the difficult part of the enterprise is over. It also lets a sculptor carve a very conspicuous hole.",
    "Back away from the screen. The fingers disappear quickly. The dark wedge between elbow and waist survives long after you have lost the expression on David’s face.",
    "A statue meant for a high position has to work at more than one distance. The carver standing beside it can see a change in the corners of a mouth. A spectator far below may see little more than a silhouette against the sky.",
    "The space enclosed by the bent arm survives that reduction. It gives the outline of David’s confidence a shape of its own.",
    "This marble figure was intended for a position high on Florence Cathedral. Imagine trying to identify the thing under the young man’s feet from down in the street. It helps considerably to know the story of Goliath in advance.",
    "The gesture has a longer reach than the evidence of victory. Long before you can tell what he has done, you can see how he feels about it."
  ], "discover/9_1", "Compare Donatello’s other solution in bronze", 7],
  ["12_4", "Why does a conversation need such a high ceiling?", "High on the left, fine rays of gold slant down towards Mary. It helps to enlarge this tall, narrow picture.", [
    "Gabriel’s wings spread across the columns on the left. Mary’s blue gown reaches almost to the furniture on the right. At floor level there is just enough space in this church for the two of them.",
    "Above their heads the church opens up. Rows of arches give way to narrow columns, then to high windows and a dark wooden ceiling.",
    "A white dove stands out against the shadow of an arch, above the leftmost of the three patterned windows behind Mary. Thin rays of gold lead back to a high window on the left.",
    "There is a second exchange going on much lower down. Fine gold letters carry Gabriel’s greeting towards Mary. The letters of her reply turn upside down, as though addressed to a reader above her.",
    "The dove comes down from the windows. The answer goes the other way. Between them they put the whole height of the church to use.",
    "Gabriel takes up much of the floor in his heavy robes. The dove, a sign of the Holy Spirit, needs only a sliver of light to enter the same room from above."
  ], "discover/3_1", "Follow another message across a field of gold", 7],
  ["14_9", "Did the angels rehearse this?", "Compare the raised arms on either side of the tent. Then check the colours of the sleeves.", [
    "Two attendants have taken a curtain each. They draw the heavy fabric outwards at almost precisely the same angle. Even the distance from a small head to a raised wrist seems to have been agreed in advance.",
    "Now check the colours. The green tunic on one side has gone over to the wings on the other. Once you start exchanging the parts it is difficult to stop.",
    "The matching figures encourage us to compare the two halves of Mary as well. Here the symmetry breaks. Her weight settles on one side and the line of one elbow projects beyond her waist.",
    "The angels make the opening of the curtains seem effortless. Between them Mary has the more difficult task of finding a comfortable way to stand while carrying the child.",
    "Between the two stands a pregnant woman with one hand at her hip. Her other hand rests at the opening in her dress, where the fabric has had to give a little.",
    "The angels open the tent to show us Mary. The smaller opening in the front of her dress draws attention to the shape of her pregnancy."
  ], "discover/17_12", "See a row of dancers break the symmetry", 7],
  ["16_8", "At the foot of the slab", "Mantegna has given us the view from the foot of the slab.", [
    "Put a camera close to someone’s toes and the resulting portrait is likely to be largely about feet. Mantegna has taken much the same position and kept a clear view of a face.",
    "Travel up the body in stages. The shins are over almost before they begin. The cloth across the thighs piles into sharp ridges. Beyond it the chest rises like a hill.",
    "This is foreshortening, the apparent shortening of a body seen along its length. Mantegna has some freedom over how far to take the effect. Enlarge the nearest parts too much and a pair of feet would hide most of the torso.",
    "He keeps the wounds close enough to inspect while leaving an unbroken route for the eye to travel up the chest to the face.",
    "At the left a mourner presses a cloth to an eye. Turn from that face back to Christ’s and notice how little you have had to move across the surface of the picture.",
    "The distance from the foot of a bed to the pillow has contracted into a space so small that the wounds and the tears demand attention almost together."
  ], "discover/15_4", "See what happens to a fallen soldier seen feet first", 7],
  ["23_1", "Where does the water meet the skin?", "Find the ankles of Christ. Pick the exact point where air gives way to water.", [
    "We can follow the winding river a long way into the distance. Down at Christ’s feet, where the water comes closest to us, the surface is much harder to locate.",
    "Start on the bank with the kneeling angels. Move towards the feet of Christ. Stones remain visible under the shallows and little lines of light begin to cross the skin.",
    "A line drawn straight across the ankles would mark the level clearly, but it would also suggest a hard edge. Instead the surface breaks into short strokes. Skin is visible both above and below them.",
    "That is one of the difficulties of painting clear water. The painter has to give us enough of the submerged foot to recognise it and enough interruption to make it look wet.",
    "Higher up there is another quantity of water to account for. John has raised a small vessel above Christ’s head. Follow the short fall from its rim and compare it with the long journey through the valley.",
    "A distant bend gives us the course of the river. The small change in the outline of a foot tells us how deep the water is where Christ stands."
  ], "discover/28_4", "Look for a lake woven out of thread", 7],
  ["30_7", "How high can a red sleeve lift you?", "Stand behind the man with both arms in the air. Follow the next patch of red.", [
    "There is a useful place for a spectator at the foot of this altarpiece. A man has turned his back on us and thrown his arms up. We can look over his shoulder to see what has startled him.",
    "A second blaze of red waits above, in the dress of Mary. Her arms open out as well. Try carrying the movement higher until you meet the figure bending down from the top.",
    "The people at ground level have a much less satisfactory view than ours. A shelf of cloud and a crowd of small bodies hang directly over their heads.",
    "Titian painted the Assumption for the high altar of the Frari in Venice. Someone entering the church could see the great blocks of colour long before they could distinguish the expression on a single face.",
    "The gesture works at both distances. From far away it is a rising diagonal of red. Close up it becomes a man stretching after someone passing out of reach.",
    "The red can carry the eye from the apostles up towards Mary even when the picture is small enough to fit in a hand. In the church it has to make that journey across several metres of canvas."
  ], "discover/2_7", "Watch another pair of arms fly backwards in grief", 7],
  ["43_1", "A truce in the Garden of Eden", "Between the feet of Adam and Eve a cat and a mouse have reached a temporary understanding.", [
    "A mouse has come within reach of a cat’s paw. The cat lies low on the ground between Adam and Eve, close enough to strike without getting up.",
    "Above them, Eve takes fruit from a serpent. The stillness of the cat and mouse belongs to the peace of Eden, a peace the story tells us is about to end.",
    "The short marks across the cat’s coat change direction at its shoulder. Just above them, much longer lines curve around Adam’s leg. A shift in the length of a stroke takes us from fur to skin.",
    "The large pale bodies stand out against the woods even in a small reproduction. The mouse is liable to disappear altogether. Discovering it changes the scale at which the story matters.",
    "The consequences of the Fall will reach beyond the two human beings who make the choice. Here they extend to a patch of ground small enough to fit beneath a foot.",
    "There are two short distances left to travel, from paw to mouse and from fruit to mouth. Dürer holds both actions in suspense at the last moment of peace in the garden."
  ], "discover/43_8", "Inspect the skin of a much larger animal", 7],
  ["66_6", "Can a single picture contain three kinds of light?", "Compare the ceiling at the left, the distant hills and the great disc at the right.", [
    "On the left you could make a reasonable attempt at drawing a plan of the building. Light catches the ribs of the vault and leaves enough shadow under the arches to tell us where the next space begins.",
    "Further across, the view opens to hills and sky. You can judge distance by the gradual loss of colour and detail on the way towards the horizon.",
    "At the right all that patient assistance disappears. A body rises in a blaze of colour so intense that it becomes difficult to tell where the face ends and the surrounding light begins.",
    "The Isenheim Altarpiece could be opened in stages. The museum at Colmar associates this particular view with major feasts, especially those of the Virgin. The change in light would have arrived with a physical change in the object.",
    "An attendant moving the wings could bring the radiance of the Resurrection into view in a church where the actual daylight had scarcely altered.",
    "When the altarpiece opened to this view, all three effects appeared together. Light describes the shape of a building, opens up a distant landscape and, around the risen Christ, almost dissolves the outlines of a body."
  ], "discover/30_7", "See Titian lift a figure into golden light", 7],
  ["44_4", "Can a closed book give away a secret?", "A small piece of paper sticks out of the book on Hermann von Wedigh’s table.", [
    "An unopened book is usually a fairly effective way of keeping a thought to oneself. Here a little slip escapes from the pages.",
    "It has been given the corner of the table nearest a potential reader. The man who owns the book has done almost everything short of passing it across to us.",
    "Holbein has given the other end of the table to a pair of folded hands. Draw a line between the paper and the nearest finger. It crosses an exceptionally inviting stretch of empty green.",
    "The Met connects the words on the slip with a line by the Roman playwright Terence. Flattery wins friends, while telling the truth makes enemies. A fragment of a sentence gives us an awkward question to put to the portrait itself.",
    "What kind of likeness would you ask for if you wanted to be remembered as a man who preferred the truth to flattery?",
    "The owner’s steady gaze now looks like a challenge. If we were to tell him what we thought of his portrait, would we risk the truth?"
  ], "discover/44_5", "Read the address on another scrap of paper", 0],
  ["44_5", "How much space does a name need?", "A name and a London address survive on a tiny scrap of paper.", [
    "The coat spreads almost the full width of the panel. The space this man needs to identify himself is tiny.",
    "Near the foot of it a little oblong of paper comes down at a slant. Your hand would have to be very steady to write the address at the scale Holbein has allowed.",
    "The Met reads the address as Derick Berck at the Steelyard in London. The Steelyard was a base for German merchants. A handful of words puts the sitter in a trading community and locates him in a particular city.",
    "Against the broad expanse of his coat the piece of paper looks almost incidental. It has done much of the work of keeping his identity attached to his face.",
    "Now use the edges of the paper as a pointer. One leads into the great mass of black cloth, where a cuff and a few fingers come slowly into focus.",
    "The coat makes the sitter easy to pick out at a distance. To learn his name from the address on the letter, we have to come close enough to read a few strokes of paint."
  ], "discover/153_2", "Catch a scholar in the act of writing", 0],
  ["65_8", "What do you lose when a man turns sideways?", "Start with the unbroken stretch of paper inside the cap.", [
    "Begin with the ear. A thin line drops towards it from the edge of the cap. On the other side the cowl rises to a point almost high enough to touch it.",
    "In between, a little patch of darkness insists on the depth of the opening. The ear has done the job that the second eye generally does in a portrait, giving us a reason to carry our attention round the side of the head.",
    "Trace the single outline from forehead to lip. A small deviation along that route would give us quite a different nose.",
    "In a full-face portrait the painter can make a nose project by changing the light on either side. In profile a single line against bare paper can give us the bridge, tip and angle of the nostril.",
    "That economy matters in a print intended to travel. The outline of Luther’s head could remain recognisable even when a faint impression lost some of the modelling inside it.",
    "Inside the hood there are few marks to help you. Cranach can leave a whole shoulder almost blank because the turn at the back of the neck has already told us where the fabric must fall."
  ], "discover/25_2", "Meet a woman who also gives us just one eye", 0],
  ["43_20", "How do you hold a prickly plant for a portrait?", "The fingers close around a short stretch of bare stem below the spiky leaves.", [
    "A short stretch of smooth stem separates the man’s fingers from the leaves. Just above his hand the plant branches out, each narrow leaf ending in a sharp point.",
    "The young man has taken the precaution of bringing both hands to the job. His fingers make a good deal more sense once you have followed the stem all the way down.",
    "The Louvre suggests that the plant may be eryngium, sometimes called sea holly. One interpretation links it with a promise of fidelity and the possibility that Dürer painted the portrait for a betrothal.",
    "That reading depends on what the picture was for. What the careful grip tells us directly is that Dürer wanted the distinctive outline of the plant to survive all the way down to his hands.",
    "Look up at the red ties on the cap. They have much the same unruly habit of branching off in unexpected directions.",
    "The sitter is also the painter. Dürer shows us the care it takes to handle a prickly plant, down to the space he leaves between his fingers and the first sharp leaf."
  ], "discover/43_21", "See what Dürer wore for a later sitting", 0],
  ["43_21", "How much work went into Dürer’s shirt?", "Inspect the seam on Dürer’s shoulder.", [
    "By the time you have worked out what the clothes cost in labour you may have forgotten to look at the face. There is the business of setting the narrow dark strips against the pale sleeve at the left, each at a slightly different angle as it comes over the shoulder.",
    "Then someone has had to make the fine gathers which release so much cloth below them. Above the opening of the shirt runs a cord made up of light and dark lengths twisted together. Turn that cord into a flat stripe in your mind. A little of the distance between the chest and the chin immediately goes.",
    "The open neckline gives us a cross-section through the work of getting dressed. A fine edge lies against the skin, a fuller layer gathers beneath it and heavier cloth frames the whole arrangement.",
    "Dürer had a professional interest in the distinction between those surfaces. In showing how much labour he could afford to wear, he also showed how skilfully he could reproduce the work of other hands.",
    "Beyond the window a whole landscape has been fitted into a space scarcely wider than that sleeve.",
    "Try describing the mountains to a tailor and the shoulder to a geographer. Which of the two specialists would come away with a more useful account of the terrain?"
  ], "discover/43_22", "Watch the clothes retreat behind the hair", 0],
  ["43_27", "How much can you tell from a sideways glance?", "Extend his line of sight beyond the frame.", [
    "Put a book just beyond the left edge of the picture. The man is considering a passage he has recently read. Move the book a little higher and replace it with someone standing at a lectern.",
    "He has spotted a difficulty in the argument and is waiting for a suitable moment to interrupt. Take away both and put him opposite a window. It is possible that something has just gone by.",
    "Cover the eyes and try those three little stories again. With only the set of the mouth and the tilt of the chin to go on, I find it harder to choose between them.",
    "A sideways glance leaves a portrait with a peculiar imbalance. The further eye has less room between the bridge of the nose and the edge of the face. A small change in the position of its pupil can alter the direction of both eyes together.",
    "We are remarkably sensitive to that adjustment. We use it every day to follow a look across a room.",
    "His gaze has a definite direction. The book, the speaker and the window are all guesses. A portrait can give us a precise impression of attention while leaving its object entirely open."
  ], "discover/44_3", "Give another scholar a room to work in", 0],
  ["43_30", "A crack in the king’s collection", "Someone inspecting Charles I’s collection took the trouble to record damage that we can no longer see.", [
    "In about 1639 a man taking stock of the pictures of Charles I went to the trouble of recording the state of the paint behind an old man's head. Abraham van der Doort had already done a perfectly serviceable job on the black cap, the colour of the gown and the disappearance of both hands inside the sleeves.",
    "He added that the reddish background was ‘all crackt’. A few hundred years later someone trying to establish which of four versions of this portrait had belonged to the King had good reason to be grateful to him.",
    "The cracks have since been covered. The old description preserves something we can no longer learn simply by looking at the background.",
    "The National Gallery describes the reddish paint as a single thick application that cracked while drying. Both the method and the colour raised doubts about the attribution. The Gallery considers this a likely copy of a lost portrait.",
    "The same cracks help answer two questions in different ways. They strengthen the link with the royal inventory while weakening the case for the hand of Dürer.",
    "A copyist might match the fall of a sleeve or the turn of a head. Reproducing an accident in the drying of a particular layer of paint would be a much stranger ambition."
  ], "discover/149_2", "Find clues on the back of a miniature", 0],
  ["148_1", "Where does a circle of writing begin?", "Find the point where the letters give way to the cap.", [
    "Find the word for Henry’s rank on the left. The break after it comes just where a reader following the letters round the circumference would run into the top of his cap.",
    "The letters resume on the other side of the cap and run down to about the same level as the first group. The head itself marks the break between the two parts of the inscription.",
    "There is a second inscription running straight across the blue. The head interrupts it too, but the two ends sit on a horizontal line. It takes much less effort to connect them.",
    "The two arrangements give the miniature different characters. Read around the edge and it has something of the formality of a medal. Read across the centre and we are face to face with a boy.",
    "The pattern on the cap offers a second sort of reading. Follow the little pale shapes from the forehead back towards the blue. They get harder to separate as the head turns away.",
    "Imagine the disc turning between finger and thumb. The lettering becomes easier to follow at precisely the moment the young duke begins to tip sideways."
  ], "discover/155_2", "Read a painter’s name round another circle", 0],
  ["149_1", "Why record an age and leave us guessing the name?", "Look for the short strokes beside the sitter’s head.", [
    "Read the marks on the blue in two groups. The little raised circle belongs with the letters on the left. On the right the row of upright strokes runs almost into the edge.",
    "The inscription gives her age as eighteen. Why provide a stranger with an age and leave out the much more useful name? The first owner might have had precisely the opposite need.",
    "If someone handed you a photograph of a close friend, you might well write the year on the back. You would be rather less likely to put down who it was.",
    "The age does let us test suggestions. A proposed sitter must have been eighteen at a date consistent with the clothes, the painting technique and the history of the miniature.",
    "There’s a danger of going round in circles here. If we date the portrait by assuming we know who she is, we can hardly use that date as independent evidence for her name.",
    "The letters have outlasted that easy familiarity. Look at the carefully counted beads. Which details would a friend have recognised instantly?"
  ], "discover/149_2", "See the back of this miniature", 0],
  ["152_1", "Where would you begin finishing this portrait?", "The further down the beard you go, the harder it becomes to see where the collar begins.", [
    "Enlarge until the lower end of the beard begins to dissolve. It comes down further on our left, to a long point with a few neighbouring threads. In the pale space immediately beyond, the collar is mapped in a couple of slanting lines.",
    "The pale area below the beard still carries fine lines. A brush loaded with white to fill in the collar would have to go round each hair or cover it. The unfinished passage lets us see how the two textures meet.",
    "Another sequence was possible. A painter could put in the light collar first and trail the darker ends of the beard across it afterwards. A finished edge often conceals the order in which its parts were made.",
    "What survives here is a pause in the work. There is enough detail to suggest a next step, and enough bare space to admit more than one.",
    "Move outwards until the little ring above the frame comes back into view. The face that filled your screen has become something a person could carry.",
    "At that smaller scale the few lines beneath the chin already suggest the shape of a collar. The face is clear enough to recognise before the clothes have acquired much colour."
  ], "discover/150_2", "Inspect a collar in full splendour", 0],
  ["153_2", "Has the writer stopped in the middle of a word?", "Follow the feather across the sleeve.", [
    "Halfway down the left edge a thin line enters the picture from the blue, crosses the almost black sleeve and arrives at a thumb.",
    "Only when it emerges below the fingers and touches the page can we be certain what sort of instrument we have been following. The quill describes a longer journey across the picture than any of the marks it can make.",
    "The Met translates the thought in Budé’s book. Getting what you want is a pleasure. A greater achievement is to learn to want only what you need.",
    "That gives the plain blue background a particular interest. A royal librarian could have surrounded himself with shelves of possessions. Budé has room for one open volume, a pen and a moment to consider what he has written.",
    "The face seems to have turned towards an interruption. One hand still holds the book open and the other has scarcely moved away from the surface.",
    "Imagine saying his name from where you stand. The portrait gives you the short interval in which a man can look up without losing the end of his sentence."
  ], "discover/27_5", "Look over the shoulder of a reader", 0],
  ["154_1", "Which leaf belongs to the book?", "Examine the pale shapes just beyond the sitter’s elbow.", [
    "There are two different sorts of leaf in the lower right corner. One has a serrated edge and branches from a stem. The other is rectangular, bends at the gutter of the book and catches enough light to stand out against a dark sleeve.",
    "The two are so nearly the same colour at their edges that it takes a moment to work out which surface carries which plant.",
    "Pierre Quthe was an apothecary. Give him a slightly different haircut and he could still carry on his business. Give the illustrated plant a slightly different leaf and the consequences might be considerable.",
    "The inscription gives us a relationship that would be much harder to establish from the furnishings. In the Latin dedication François Clouet calls Quthe a friend.",
    "The distinction between the two kinds of portrait now seems a little less secure. The painter knew this particular face well enough to spot a small error in it, much as the apothecary might spot a mistake in a drawing of a plant.",
    "Which portrait in this corner would you most want to check against a living specimen?"
  ], "discover/20_5", "Sort living flowers from painted ones", 0],
  ["150_2", "Could you identify a queen by her hands?", "Follow the bright points from Elizabeth’s neck to the bottom of the miniature.", [
    "Write a description in which you are forbidden to name either sitter or artist. Start with the shoulders. Note how the gold bars diminish as they mount the dark rolls of material.",
    "Follow the interrupted pale line that runs down from the ruff on our right. Does it read clearly enough as fur to go into your description?",
    "When you reach the hands the long descent divides into a set of short, nearly horizontal fingers. They make a surprisingly firm base for so much glitter.",
    "An early keeper of Charles I’s pictures, Abraham van der Doort, could record something we lose when we see the portrait as a disc against a plain background. He had a white ivory box to describe as well.",
    "For a person looking through a collection, the first clue to the sitter might have been the feel of the container before the lid was even opened.",
    "Another little portrait of Elizabeth stops well before the hands. If the two were mixed up in a drawer, which detail would you tell someone to look for first?"
  ], "discover/150_1", "Compare the queen with flowers", 0],
  ["4_5", "The last tile before the gold", "In 1344 Ambrogio Lorenzetti painted this encounter between Mary and an angel for a surprising customer, the municipal tax office in Siena.", [
    "Pick one pale tile near the bottom edge and follow its neighbours towards the back. The repeated units narrow, and long diagonal boundaries draw the eye towards the centre. Then the pavement gives out.",
    "The floor recedes towards a gold background. There is no line of skirting or back wall to tell us where the room ends. Even the colour of the gold changes as it catches the light.",
    "Gold leaf responds to the light in the room where the panel hangs. From one angle a patch glows. From another the same patch can look almost brown. The painted tiles keep their pattern through both changes.",
    "In a photograph we all see the gold from the same angle. Someone walking past the panel might see the furthest part of the room change with every step.",
    "Some of the most useful clues to the size of the floor are hidden beneath the folds of Mary’s robe. A line between two tiles runs up to the cloth and vanishes. We can make a fair guess at where it continues underneath.",
    "The tiles make it possible to judge the distance between the angel and Mary. Behind them, where the pattern disappears into gold, we lose our measure of depth."
  ], "discover/17_18", "Enter a room with a view beyond the tiles", 1],
  ["11_2", "How can a carpet take you from birth to death?", "Look in the narrow interval between the two kneeling men.", [
    "You may need to enlarge the foreground to find the tiny Crucifixion at the foot of this large picture.",
    "Start at the Virgin’s head, come straight down the throne and continue across the carpet to the edge. You arrive at a second image of her son, now grown up and dead.",
    "Look back up to the baby. Only a few inches of throne separate the two moments on your screen. In the story almost an entire lifetime comes between them.",
    "The kneeling men are Cosmas and Damian, saints with particular significance for the Medici patrons. Fra Angelico painted the panel for the high altar of San Marco in Florence.",
    "At Mass the people in front of it would have been remembering Christ’s sacrifice. The little Crucifixion comes down to the edge of the painted world, close to the altar where that act of remembrance took place.",
    "The two men in front have left a clear way in for us. Walking up that carpet towards Mary’s throne we would meet the end of Christ’s life before its beginning."
  ], "discover/27_2", "See the mother holding her grown son", 1],
  ["13_6", "Could all this happen in one church?", "A doorway offers an enticing way from one panel into the next.", [
    "Imagine giving directions to a late arrival at this church. For a baptism send them to the left, near the front. For a dying parishioner take them across to the bed on the right. Try the same thing for someone who wants to see the Mass.",
    "The big cross is a useful landmark and an appalling obstruction. Through the narrow interval beside its upright, far back in the middle panel, you can just make out a priest at the altar.",
    "At Mass the priest raises the consecrated bread. In the painting that small pale object and the body on the cross appear along much the same line of sight.",
    "For the worshippers the connection between them was central to the sacrament. The scale of the cross makes the connection visible even from a position far behind the people standing closest to the altar.",
    "An immense cross rises through the middle of the building. Beside it the congregation seems to be getting on with a lifetime’s business from birth to death.",
    "Follow the curve of an arch across a join. The carpenter has divided the church into three pieces. How successfully has the painter put it back together?"
  ], "discover/10_7", "Stand below another cross in a church", 1],
  ["26_2", "How much can a front door tell you?", "Work out how far into this church you can actually see.", [
    "Put yourself in the position of the person just short of the open door. There are three possible entrances, but only one offers anything like a view into the church.",
    "Try naming the first feature beyond the threshold that you can recognise with certainty. A photograph which can tell us the shape of an individual block under the pediment has almost nothing to say about the destination of the visitor.",
    "It is tempting to take that central arch as a promise about the space beyond it. Try estimating the length of the building with the street on either side covered up.",
    "There’s a further complication at San Satiro in Milan. The front in this photograph dates to the nineteenth century. Bramante’s famous solution to a shortage of space inside belongs to the fifteenth.",
    "Behind the high altar a shallow construction creates the appearance of a choir extending well back into the building. Even a visitor who gets through the door has another problem of depth to solve.",
    "The photograph gives us a precise record of the width and spacing of the entrances. The depth of the church is another matter. Even with the door open we have little sense of how far the nave extends."
  ], "discover/26_1", "Walk round a very different church by Bramante", 1],
  ["27_3", "Why do some people on the ceiling look upside down?", "Along the two long edges of this photograph, rows of seated figures face in opposite directions.", [
    "Along the bottom edge a row of people sit upright. Across from them, the figures on the opposite side hang head down. At the two short ends the seated figures turn sideways.",
    "If we printed the whole photograph in a book we could turn the volume in our hands. A visitor to the chapel has to turn instead. The Vatican plan helps recover the relation of these painted seats to the long walls below.",
    "The scenes along the centre of the ceiling change direction too. The long sides of the room provide a steady guide to the arrangement, even as individual figures turn.",
    "The curved surface of the vault changes the experience again. The great seated prophets and sibyls occupy the transition between wall and ceiling. From below they seem to sit above us on the sides of a building.",
    "A photograph that spreads both sides out on a flat page trades that experience for something useful. We can compare figures facing each other across the chapel without moving our heads.",
    "From the floor, a visitor can face first one wall and then the other. Each row of painted seats then has its own straightforward relation to the people standing below it."
  ], "discover/27_5", "Move close enough to see one reader’s book", 1],
  ["33_13", "Who is still working at the Last Supper?", "At the far end of the table the light grows faint. The work of serving a meal goes on.", [
    "A woman has gone down on one knee beside a basket. Above her a man seems about to cross behind her with a load held high. The space between the basket and the nearest corner of the table is dark.",
    "Look long enough for a passage to open up behind the kneeling figure and you will find a second company of people getting on with the work of the meal.",
    "Tintoretto painted the scene for the right side of the sanctuary at San Giorgio Maggiore in Venice. Someone looking towards the high altar would meet the canvas at an angle.",
    "The table runs away from us in much the way a real table might if we passed its end. It gives the people carrying dishes a route between our space and the meal in progress.",
    "Find the lamp. The brilliant disturbance above the meal gives the air almost as much activity as the floor.",
    "Try laying a cloth on this table in imagination. Someone at the far end will have to catch it. How many of the guests would notice you trying?"
  ], "discover/22_100", "Move round to the long side of Leonardo’s table", 1],
  ["81_1", "Is that a table or a tray?", "Find the striped cloth below the plates. Look for evidence of legs.", [
    "Leave the great red bedcover for a moment. A much smaller patch of striped cloth hangs down near the middle of the picture. Follow the stripes until they turn out of sight.",
    "There are plates on top, a hand close to the edge, a vessel held a little higher and a woman below whose head seems almost to support the whole arrangement. Is this a table or something that someone could carry?",
    "There is scarcely room to fit a table leg beneath the cloth without running into a woman. A tray would explain the position of the hands. We can see the meal far more clearly than the support.",
    "The scene is the birth of Mary. Food for the mother and water for the baby have to arrive in the room together. Several people have their hands occupied carrying or offering things.",
    "A tray would make this a moment in the delivery of a meal. A table would suggest that the room has already been arranged for it. The distinction changes how long we expect the women to stay.",
    "The stripes tell us exactly where the cloth turns over the edge. They stop short of settling the matter. A table stretching back into the room could hide its legs just as successfully."
  ], "discover/5_9", "Look through to the visitors waiting outside", 1],
  ["154_2", "Can we tell who brought the bathwater?", "Trace a route from the far wall to the rim in front.", [
    "Look past the rim of the bath to the middle of the far wall. A woman leans over a vessel. One arm comes round its belly, the other rises towards the handle. Take that shape with you when you return to the woman holding the infant.",
    "A rounded burden, an arm underneath and a head inclined to one side make the two women unexpectedly close in spite of the floor between them. The suggestion that one supplies hot water makes practical sense. The picture never shows her pouring it.",
    "The woman nearest us can spare the time to look out. Behind her several competing claims on a pair of hands are visible at once.",
    "Warm water has a short useful life. Someone had to heat it, bring it here and fill the bath before it cooled. The distance back through the room gives that work a duration.",
    "The foreground invites us to imagine how the water would feel on the skin. The smaller figures in the distance let us recover some of the effort it took to produce that sensation.",
    "Count the people who would have to move to let a full vessel through. A portrait of leisure has turned out to be a good place to study work."
  ], "discover/25_1", "Follow the water into another busy household", 1],
  ["161_2", "Where does your eye go in a dark room?", "Wait for the shapes behind the red dress to come clear.", [
    "Move the picture away until its dark interior becomes almost continuous. A white sleeve rises on the left. A long red shape runs down from Mary’s shoulder, breaks at the knee and trails all the way across the floor.",
    "Those two marks are quite adequate to sustain an exchange between the kneeling figures. The light rectangle above them seems at first to belong to a third participant.",
    "Put a fingertip over that bright patch. The figures immediately below acquire a little more room to conduct their interview.",
    "In a larger view the bright rectangle resolves into buildings beyond the room. Other small patches of light higher up belong to pictures hanging inside it.",
    "A window and a framed image have much the same outline when seen from across a dark room. One opens the wall onto a place beyond it. The other brings a separate scene into the story of the Annunciation.",
    "When you let the light back in, notice how quickly your attention jumps over their heads. A small opening in a dark room can compete successfully with an angel."
  ], "discover/12_4", "Follow a visitor through a high window", 1],
  ["168_1", "Can you still spot a stag above this ruined fireplace?", "Start in the grass and climb the surviving ornament.", [
    "The great dark opening at the bottom still draws the eye. Follow the stone above it to the right until it meets the ragged break in the plaster.",
    "Trace that edge up and back. The missing piece takes away much of the middle of an elaborate surround. At the very top a small animal has escaped the general loss.",
    "The little stag is high above the point where the surround breaks away. Had the damage continued a little further upwards, the best clue to the subject of this decoration would have gone with it.",
    "The stag has a family association, although the sources disagree over which family to name. Historic England identifies the Hardwick crest here. The photograph’s description connects the animal with the Cavendishes.",
    "That disagreement is a reason to keep two questions separate. The plaster gives us evidence for the animal’s shape. To decide whose authority it proclaimed in the hall we need the history of the house.",
    "Imagine a fire in the opening. Which details would catch its light and which would have been practically invisible from a seat close to the hearth?"
  ], "discover/167_2", "Compare a house that kept its windows", 1],
  ["168_2", "How did a wood get so close to the ceiling?", "Find a tree trunk and follow it down to the wall.", [
    "At the top of the wall a band of trees stretches almost the full width of the photograph. The crowns come so close to the ceiling that there is hardly room for sky.",
    "At the foot of the trees are people and animals. Beneath them a long straight moulding marks the point where the woodland ends and the wall hangings begin.",
    "The National Trust identifies the court of Diana, goddess of the hunt, on the north side of the chamber. A forest gives the company a setting that can extend almost indefinitely along a wall.",
    "The people gathered in the room below had a corresponding view outdoors through the windows. A turn of the head could exchange a real estate for a woodland populated by figures from myth.",
    "The height of this frieze matters in a furnished room. People standing against the wall could hide the lower decoration without interrupting the line of trees above their heads.",
    "Near the window on the left, the woodland continues onto the next wall. From the middle of the room a visitor could turn to follow it, as though standing in a clearing."
  ], "discover/15_7", "Step onto the ground in a painted forest", 1],
  ["24_3", "Can you recognise a man by the way he stands?", "Even if we lost the top half of this picture, we would still have the evidence of the feet.", [
    "Read along the shoes. From the left come a pair of wide stances, a spear almost exactly upright and eventually some legs largely lost under long gowns. Look just below them and another horizontal line comes into focus. It is made of names.",
    "The man with the enormous shield has a much smaller, verbal means of distinguishing himself from his neighbours. The tilt of the photograph makes it worth checking where each name begins against the feet above it.",
    "Notice how much elbow room each of these distinguished men has been allowed. A weapon or a sweep of cloak can claim as much space as a body.",
    "These figures look down on a room where Perugia’s money changers received the public. Benches and a tribunal occupied space below the paintings. The standing men belonged to the company a visitor met on official business.",
    "A posture that looks cautious in isolation might read as prudence in that setting. The purpose of a room can influence the character we give to a painted stranger.",
    "Uncover the heads. Did you match the oldest face to the most cautious stance, or has an elderly gentleman turned out to be steady on his feet?"
  ], "discover/158_1", "Rearrange a gathering by following the knees", 1],
  ["48_3", "Which of these people is made of stone?", "Examine the two sides of the arch before looking at the baby.", [
    "Two loose shoes lie on the ground in the bottom right corner. Further out a little man bends under a column. Further in, Joseph supports himself on a stick.",
    "The long strip of reddish stone at the right leads down from the carvings above the arch to the small figure below. His shoulders come just where we might expect the column to meet a base.",
    "The painter has given the supporting figure a bent back and a posture we recognise as effort. The stone looks almost as capable of moving as the people gathered around the child.",
    "There are other inhabitants of the stonework. The National Gallery of Art in Washington identifies Adam and Eve on the columns and scenes of the Fall above them.",
    "The architecture brings an earlier story into the Nativity. A Christian viewer could see the reason for Christ’s coming in the carved figures around the opening, before looking through it to the baby on the ground.",
    "The weight of the arch settles the question. It comes down through the column onto the small carved figure. Joseph could step across the threshold. His neighbour is part of it."
  ], "discover/12_1", "Step round another abandoned pair of shoes", 1],
  ["70_2", "How few marks will float a boat?", "The boat on the river at Heidelberg is easy to miss. There’s hardly any ink in it.", [
    "It would be possible to add another boat to this river with little trouble. There is a broad expanse of pale paper ready to receive one. The boat is so lightly drawn that at first sight it seems to consist of little more than a long line and an upright.",
    "Look along the hull for the small interruption made by the people on board. Without those few uneven marks it would be hard to guess how long the boat was. A person gives us a scale.",
    "The Met identifies the town as Heidelberg and dates the sheet to about 1588–89. The brown ink gives the buildings their edges. A wash, ink diluted so that it spreads in a transparent layer, can extend a shadow across a larger area.",
    "On the river the most economical resource is the paper itself. The pale intervals between strokes let light run under the boat.",
    "The castle has required much more labour. Pick a roof high on the bank and see how far you can follow its walls towards the water.",
    "Now check how much of the river has been left untouched. All those towers owe a good deal of their height to an expanse of almost empty paper."
  ], "discover/22_6", "Count the lines in a distant field", 2],
  ["42_12", "How big is the ship beside that rowing boat?", "A rowing boat sits low in the water at the bottom left. Further right, another small craft draws alongside a much larger ship.", [
    "The ship nearest us presents its stern almost squarely to the eye. A small boat floats close to its left side. In an enlarged view the boat is easier to separate from the dark ripples around it.",
    "The stern rises in tiers above it. Even allowing for the height of the waves, the people in the small craft would have a considerable climb to reach the deck.",
    "The rowers at the lower left give us another way to read the scale of the ships. The repeated diagonal strokes of their oars stand out against the horizontal marks on the water.",
    "An oar has to be a length a person can handle. From a rower to the length of a boat, and from a boat to the height of a stern, we can begin to imagine the size of the vessels at anchor.",
    "It is only a rough estimate. A ship further out in the anchorage can have a tall mast and still look small beside one that lies closer to us.",
    "The big ships lie at anchor. The smallest craft in the picture has the freedom to move between them, making the stretch of water we can see into a distance someone has to row."
  ], "discover/28_4", "Join a fishing expedition with very little room aboard", 2],
  ["42_11", "How well hidden is a hermit’s house?", "Look under the trees before you set out for the mountains.", [
    "At the far right four or five tree trunks rise as straight as the pipes of an organ. Immediately below them another set of trunks lies at an angle. Someone has cut them, brought them together and contrived to make a roof.",
    "There is a small living space underneath. If you started with the river and went exploring the mountains you might be away for quite a while before you discovered who lives here.",
    "The Latin title below the landscape names the penitent Magdalene. That small piece of information changes the search. A patch of shelter that might have belonged to a woodcutter becomes the place where a woman has withdrawn to pray.",
    "The engraver has made the solitude convincing at some cost to the importance of his subject. A spectator could spend a long time in these mountains before meeting her.",
    "The roof gives away a secret about the upright trees. Some at least are within reach of an axe. Imagine carrying one down to the valley.",
    "A retreat from the world has turned out to require a good working knowledge of the available building materials."
  ], "discover/18_8", "Find the household equipment in another wilderness", 2],
  ["43_9", "Why has the hunt stopped?", "Beyond the horse, high on the right, a stag stands between two trees. It helps to enlarge the space between its antlers.", [
    "One hound stretches out across the foreground, its head still raised. Beside it the dogs have turned in so many different directions that it’s hard to tell which way the hunt was going.",
    "One dog sits upright with its back to us. Just above it, beyond the horse’s saddle, a stag stands among the trees. A small crucifix rises between its antlers.",
    "On the left Eustace kneels facing the stag, with both hands raised. The cross explains why he has stopped. His horse stands beside him with an empty saddle.",
    "The hunt has also reversed the direction of attention. A rider with a pack of dogs ought to be able to send the stag running. Here the stag stands high and still while the hunter has got down on his knees.",
    "The unoccupied saddle marks the change. We can see exactly where Eustace was a few moments before the encounter.",
    "For Eustace this is the moment of his conversion. For the hounds it is a pause in the chase, long enough to settle down in the grass and wait for their master."
  ], "discover/15_7", "Send the dogs back into the trees", 2],
  ["43_10", "How do you get a lance round a bend?", "There’s very little clearance above the rider’s head.", [
    "Someone has to get that lance round the next corner. Start with the long straight line that leaves the picture at the upper right.",
    "Follow it down over the foliage to the rider. The point of a weapon can command a great deal of country on an open field. In a narrow lane it can get caught in a tree.",
    "A horse can bend its neck and adjust its footing from one step to the next. A long straight shaft has to turn all at once. A small movement at the rider’s hand describes a much wider arc at the tip.",
    "That is one reason the knight’s steady bearing is so striking. We can see how little freedom the path allows him to change direction.",
    "There is a much smaller traveller close to the horse’s feet. The dog can change direction in an instant and can get under almost anything.",
    "Try plotting a route for the two of them up to the buildings in the distance. At what point would you advise the knight to leave his equipment behind?"
  ], "discover/44_7", "Find out what armour leaves exposed", 2],
  ["43_29", "What are the travellers missing behind them?", "Cover the upper half and decide how quickly the party is moving.", [
    "The best view of the disaster is ours. Lot is already on his way out of the picture, looking down the road ahead. The girl with the great blue bundle on her head has immediate reasons for keeping her neck steady.",
    "The other has a box to carry and what looks like a quantity of provisions hanging from a stick. None of the three has much opportunity to admire what the painter has done with the sky.",
    "Look for the small horizontal patches of colour at the foot of the great columns of smoke. A city has become a narrow strip of land.",
    "In Genesis the family is warned to flee without looking back. Lot’s wife disobeys and becomes a pillar of salt. The direction in which these travellers look is a matter of survival.",
    "Dürer gives the spectator a freedom denied to the people on the road. We can keep returning to the burning city, looking for the very thing they have been told to put behind them.",
    "The calm green immediately under the travellers’ feet makes an exceptionally convincing argument for keeping your eyes on the road."
  ], "discover/29_3", "Wait for another sky to break open", 2],
  ["18_10", "How do you get onto this terrace?", "Find a gap in the white rail wide enough for an adult.", [
    "A man in a brown garment rests against the balustrade. Begin by finding his feet. The whiteness of the rail divides his body so neatly that for a moment he could be standing on the patterned pavement with the children.",
    "Look again at his elbows. He is leaning into a space from which the rest of him is excluded.",
    "The low rail lets us see the landscape right across the terrace. It also separates people who seem at first to belong to one gathering. An arm resting on the stone can put a body firmly on the far side.",
    "That makes the children’s freedom of movement on the paving more conspicuous. They have a space to themselves within a group of watchful adults.",
    "Down on the pavement children seem to have the run of the place. Further away a whole landscape is available for exploration.",
    "Try sending one of the children to call the man in. It is easy to see from one side to the other and surprisingly hard to work out a route between them."
  ], "discover/5_9", "Try entering a room through its missing wall", 2],
  ["1_3", "Why do the two men stand outside the stable?", "A man in lilac and a man in blue flank the Nativity. Each holds a long strip of writing.", [
    "Most of the people in the middle have to bend or kneel to fit beneath the roof. The two men on either side stand upright, with a tall strip of gold each to themselves.",
    "The scrolls identify them as speakers. The words they carry invite us to understand the birth as the fulfilment of something foretold.",
    "The National Gallery of Art catalogues the three fields as parts of a single poplar panel. What looks like a division into separate objects is a division the artist could plan across one continuous piece of wood.",
    "The prophets have enough room to unroll their words. The centre needs a much wider space for all the people and animals involved in the event those words anticipate.",
    "The shepherds and angels share the space of the stable and the hillside. The prophets stand apart from the event they announce, each within a narrow painted border.",
    "The difference in scale is easiest to see at the bottom. The women bathing the baby in the middle are tiny beside the standing prophets, though all three panels end on the same line."
  ], "discover/3_1", "See how a line of gold joins two separated figures", 2],
  ["14_1", "How do you sleep against a stone tomb?", "Find a shoulder with something soft to lean on.", [
    "Find a comfortable way to sleep at the bottom of this picture. One man has made a pillow of his arms. His companion has let his head fall back against the hard edge of the tomb.",
    "The figure in blue nearest us has twisted away so far that the back of his head and the slope of his back almost form one continuous surface. Each time you find a possible point of rest, something seems likely to give way.",
    "Follow the upright staff into the sky. Against the muddle of bodies on the ground that straight line has almost the force of an order to stand up.",
    "Piero painted the Resurrection in the civic palace of Sansepolcro. The town’s name means Holy Sepulchre. A person entering on public business would encounter an image of the tomb that gave the town its name.",
    "The guards have been posted to keep watch. In a room where other men were charged with looking after a community, their collective failure might carry a particular sting.",
    "Look behind Christ at the trees on either side. Which half of the landscape seems to have woken first?"
  ], "discover/16_2", "Meet three more sleepers in dangerous country", 2],
  ["49_2", "What is the baby offering you?", "Look at the small object almost hidden by the child’s fingers.", [
    "Under the transparent sleeve the child’s forearm advances almost straight towards us. At the cuff there is a sudden complication.",
    "A glint on the left, a short dark bar and a few small fingers occupy a disproportionately difficult patch of the picture. Look for the dark curve against the brown of the mantle beside the tiny hand.",
    "The Met identifies a spoon. Turn a spoon sideways and the bowl and handle are easy to recognise. Offer it to someone sitting opposite and most of its length disappears.",
    "Painters call the apparent shortening of an object pointing towards us foreshortening. The spoon presents a harder test than the arm. Even seen end on, an arm has a cuff, a wrist and fingers to help us follow it.",
    "The spoon has almost lost its handle from view. The way the fingers close around something so slender gives us a clue to what is missing.",
    "An adult usually guides a spoon towards a child’s mouth. Here the gesture runs the other way. The child on his mother’s lap holds the spoon out towards us."
  ], "discover/47_1", "See what a pin does to fine linen", 2],
  ["67_2", "Why is it so difficult to see Paul?", "The people at the back have a much better excuse than we do for missing Paul. Their view is blocked by horses.", [
    "The people most likely to tell us what has happened have brought their horses to a halt with their backs to us. A very substantial rump occupies the centre of the engraving. Either side of it stand men with weapons, making a second screen.",
    "Follow the shafts upwards and an extraordinary piece of bare rock rises between us and the sky. There is little reward for an attempt to look straight through the middle of this picture.",
    "The title tells us that Paul is undergoing a conversion. The arrangement gives us the much more ordinary experience of arriving late at the scene of an accident.",
    "In the story told in Acts, a light from heaven interrupts the journey of Saul, later known as Paul, to Damascus. His companions experience the interruption without understanding it in quite the way he does.",
    "The crowded view gives us something of their difficulty. A fallen rider is an event several people can witness. A change in what that rider believes has no obvious shape for an artist to draw.",
    "Try using the heads of the bystanders as signposts. Which of them would you ask to move first?"
  ], "discover/19_4", "Get a view over the heads of an entire city", 2],
  ["82_1", "What woke the shepherd?", "A bright shaft of light crosses the hillside. The shepherd raises one hand into it.", [
    "The shepherd has turned his face towards the light. His other hand is still down on the rock, close to the stick he has been resting beside. His legs stretch out along the slope.",
    "Behind him a second figure curls over, arms drawn up around the head. The two men give us a sense of how suddenly the light has broken in on them.",
    "This is the announcement of Christ’s birth to the shepherds. In this detail we see the news arrive through its effect on the people who hear it.",
    "The crop matters here. The scene belongs to the frescoes of the Baroncelli Chapel in Santa Croce, Florence. Our view cuts across the hillside and concentrates on the people receiving the message.",
    "A raised hand can mean several things on its own. With the brightest part of the light falling behind the fingers it becomes possible to feel the need to shield one’s eyes.",
    "Even the dog at the bottom left has lifted its nose. Beside it the sheep lie close together, their backs still in shadow below the edge of the rock."
  ], "discover/2_7", "Watch a whole sky fill with angels", 2],
  ["5_4", "Taking Christ down from the cross", "There comes a moment when the people at the foot of the ladder will have to bear the entire weight of Christ’s body.", [
    "Pietro Lorenzetti has chosen the difficult interval between releasing a body and lowering it to the ground.",
    "Until then the wood is doing some of the work. A moment later the people on the ground must be ready to take all of it.",
    "A painter has to account for the point at which a body fixed upright becomes a weight that several people must share. A hand at the wrist can guide an arm. It takes shoulders and bent backs to support a chest.",
    "The figures closest to the ground are already preparing for a weight that has yet to reach them. Their positions tell us what will happen next.",
    "Look at the different heights at which the helpers have placed their heads. One man can get a shoulder beneath an arm. Someone much lower down has to look after the legs.",
    "It is the man on the ladder I keep coming back to. He has to keep his own balance while helping to lower Christ. For all the care of the people below, the safety of everyone depends on a secure footing on a narrow rung."
  ], "discover/13_1", "Watch a second body begin to fall", 3],
  ["8_7", "Can stone flinch?", "The curve of a back is easier to see beside a straight column.", [
    "Count the narrow uprights behind Christ and use them to measure the tilt of his body. Look at the direction in which the hips have moved in relation to the head and feet.",
    "The deviation is small. It becomes painfully clear against a row of things that cannot bend.",
    "This small relief belongs to a door with twenty-eight panels. The lobed outline repeats from one scene to the next. A visitor can recognise the shape of the frame long before making out the people inside it.",
    "Against that regular boundary a slight bend in the central body stands out. The straight architecture gives us a measure of how far Christ has recoiled.",
    "On either side a man has room to stand with his legs apart and to turn at the waist. Give the central figure the same easy breadth of stance.",
    "The sculptor has made a painful distinction using little depth. Two men can choose the direction in which their bodies move. The third has it chosen for him. Even the frame offers the two assailants space for their elbows."
  ], "discover/165_4", "See four living columns shift their weight", 3],
  ["11_13", "What if the frame came first?", "The sky has to fit beneath three arches.", [
    "The three arches at the top of this altarpiece were already there when Fra Angelico took on the painting. Each sets a limit on how far the figures below can rise.",
    "The curve of the central arch encloses the top of the cross. On either side, blue sky and the tips of trees fill the spaces where another painter might have placed separate scenes.",
    "Fra Angelico has given the middle arch to the work of getting Christ down. A great deal of the outer two goes to people who can do little but stand and watch.",
    "The Strozzi family commissioned the altarpiece for the sacristy of Santa Trinita in Florence, where Palla Strozzi’s father was buried. The work of bringing a body down for burial had a particular place in that room.",
    "The spectators at the sides give us possible positions among the mourners. From either side we have a clear view of the hands supporting Christ.",
    "Across the bottom the green ground runs unbroken beneath the feet of helpers and spectators. The old frame has divided the sky into three parts without dividing the earth at all."
  ], "discover/5_4", "Try lowering the same body in much less space", 3],
  ["20_2", "Can you get close enough to say goodbye?", "Two seated men occupy much of the space we might have wanted for ourselves.", [
    "Try to get to Mary’s bedside. The obvious approach is along the blue expanse of the coverlet. At the near end a seated man in pink has his back to the bed.",
    "His knees make an awkward angle across the way in. Across from him another figure bends towards the mattress. There is just enough floor showing between the two for the idea of an entrance to persist.",
    "The panel has lost some of its edges. During conservation between 2018 and 2022, traces of a curtain came to light at the upper left and lower right.",
    "A curtain could have given the scene another boundary, between the people gathered inside and a visitor just arriving. The sense of being pressed up against the bed may owe something to what has happened to the painting since it was made.",
    "Above the bed Christ appears in a circle of angels. The opening is wide enough for the whole company to gather there without disturbing a single fold of the coverlet.",
    "The men closest to Mary lean towards the bed. We can see past their bowed heads to Christ and the angels above her. The crowd that keeps us at a distance leaves us a view few at the bedside seem to share."
  ], "discover/2_7", "Try finding a place among Giotto’s mourners", 3],
  ["24_4", "Can you work out who is fighting whom?", "At close quarters even deciding whose arm belongs to whom becomes difficult.", [
    "A small red shield catches the light to the left of the middle of the fight. Move one figure further left and follow her outstretched arm down to the little winged figure on the ground. A large combatant has found a small adversary.",
    "Try to keep that pair together while following the long weapons across the bodies beside them. A convenient rule for looking at a battle, that the person nearest you must be the one you are fighting, keeps breaking down.",
    "Isabella d’Este, who commissioned the painting, left unusually detailed instructions for the contest between Love and Chastity. The contract even refers to a small drawing. At the planning stage it was possible to assign roles and opponents with some precision.",
    "The finished painting gives us the experience of trying to recognise those carefully assigned parts once the fighting has begun.",
    "Two tall trees stand at a civil distance from one another. Their branches scarcely interrupt the view of the hills beyond the battle.",
    "Imagine the landscape a few minutes after everybody has left. Would there be any way of telling where Love had been fighting Chastity?"
  ], "discover/17_12", "Find out what happens when the fighting turns into a dance", 3],
  ["26_3", "How much landscape fits beside a shoulder?", "Beyond the column there’s a little rectangle of water.", [
    "There is a whole stretch of water available on the left and hardly space for a shoulder on the right. At the window a vessel with a long stem stands so close to the edge of its ledge that a movement of the elbow could send it over.",
    "You have to look a second time to work out whether the elbow could possibly reach it. The two things are neighbours on the painted surface. We have little evidence for the distance between them inside the room.",
    "The Brera draws attention to the tears on Christ’s face. They are difficult to pick out in a small reproduction. A drop is most easily seen where it changes the way the light falls on the skin.",
    "The landscape asks us to focus at the opposite extreme. A movement of the eye across a few centimetres takes us from the surface of a cheek to the far shore.",
    "Cover the opening completely. The air seems to go out of the picture. Even the little stretch of skin between the neck and shoulder feels more tightly confined.",
    "Uncover the strip of sky first. How little of the view do you need to restore a sense of distance?"
  ], "discover/18_10", "Step out onto a terrace overlooking another stretch of water", 3],
  ["140_3", "How do you argue with somebody washing your feet?", "The most eloquent protest in this picture comes from a pair of hands above a basin.", [
    "An apostle in blue has put a foot where we might expect to find the centre of a ceremonial table. His heel is inside a shallow basin. Follow the leg back to the knee and then up to the hand held close to his face.",
    "The other man, on his knees with a length of white linen, has interrupted his work long enough to raise a finger in reply. Without reading a word we can tell that the washing of a foot has become the subject of a serious dispute.",
    "In John’s Gospel Peter objects to his master doing a servant’s work. When Jesus tells him what it would mean to refuse, Peter asks to have his hands and head washed too.",
    "The painter has to catch the argument somewhere between those two replies. A hand held up in protest is already close to the position it would take if Peter wanted to offer it for washing.",
    "Look at the waiting company. A row of faces has acquired a remarkable interest in something happening at ankle height.",
    "The basin gives the argument a practical urgency. Peter can still raise his hands in protest, but Christ has already knelt down to wash his feet."
  ], "discover/3_6", "See another dispute conducted almost entirely with hands", 3],
  ["157_3", "Whose hand is that near the blind man’s face?", "Trace every sleeve back to a shoulder before you decide.", [
    "Mark the two places where a fingertip might touch an eye. First there is the actual encounter on the left. Then follow the line of the arm thrown out from the right across the open paving.",
    "It stops a long way short of the kneeling man. It is easy at a glance to recruit this extra arm to the business of curing him.",
    "It helps to follow the sleeves from the shoulders down. Christ bends over the kneeling man on the left. The arm reaching across from the other group belongs to someone standing well away from the point of contact.",
    "In a picture about the recovery of sight, El Greco gives us a small demonstration of how much sorting out goes on after light reaches the eye.",
    "Behind this little knot of hands a generous avenue opens between the buildings. It is comparatively easy to work out where the distant people are standing.",
    "The closer we get to the moment at which a man can see, the more trouble we have making sense of the evidence of our own eyes."
  ], "discover/43_23", "Untangle a dispute in a forest of fingers", 3],
  ["162_2", "How long does it take to open your hands?", "Three women kneel on the left. Their hands form a sequence that runs across the picture towards the angel.", [
    "Three dark veils make a series of little arches, each head bent towards the next. The woman furthest away has an elaborate object to look after. Start with her hands. Both are occupied.",
    "Move one place to the right and the fingers meet in prayer. At the end of the row two hands open out towards the messenger. You could read the whole row as a single gesture gradually unfolding.",
    "The title names three saints, Clare, Agnes and Colette. Their similar habits tell us more readily what they have in common than which name belongs to each face.",
    "A distinctive object can help with an identification. Here the vessel also does something more immediate. It keeps one woman’s hands occupied at a moment when her companions are free to respond to the visitor.",
    "Above them the angel lifts a hand against a tall opening. The pale sleeve stands out against the dark wall, directly over the open hands of the woman nearest him.",
    "The three women respond together, yet their hands let us read the encounter in stages, from the firm grip on a vessel through prayer to a gesture of surprise."
  ], "discover/3_1", "Follow a message towards a single listener", 3],
  ["43_23", "How do you keep count in an argument?", "The boy has a way of keeping track of a point that leaves both his eyes free.", [
    "There are six older men in this picture. Try allocating the hands to the owners without counting any man's hand twice. It helps to begin at the lower left, where two of them have come to rest, one over the other, on a solid book.",
    "Move across to the second book. The hand which keeps its pages apart is doing a different job. Someone has either just found his place or means to be able to get back to it in a hurry.",
    "Luke tells us that the twelve-year-old Jesus sat among the teachers in the Temple, listening and asking questions. Dürer brings the participants so close together that we have little sense of the building around them.",
    "A hand laid across a book can hold a place in a written argument. A finger set against another finger keeps a place in an argument being made aloud.",
    "In the middle the young Christ seems to be making a point with his fingers. Try repeating the gesture while someone else reaches across your hand.",
    "The learned men have brought a considerable weight of books. The boy can carry his entire argument on the ends of his fingers."
  ], "discover/27_4", "Measure the distance between two much quieter fingers", 3],
  ["163_2", "Who has room to move at the tomb?", "The man at the foot of the tomb bends over its pale rim. A sword hangs at his side.", [
    "The pale body of Christ slopes down from the left towards the man bending over the tomb. His sleeve comes close to Christ’s legs. Beyond him the dark opening leaves little room for anyone else to reach in.",
    "A sword hangs at his belt, the hilt projecting behind him. Even a small turn of his body would carry it towards the people crowded at his back.",
    "The Lisbon catalogue identifies the man at Christ’s head as Joseph of Arimathea. In the Gospel account he obtains permission to take the body away for burial.",
    "A story that begins with a request to a powerful official ends in a physical task. The bearers have to get close enough to take the weight and still leave each other room to lower it.",
    "Notice the faces just above the heads of the bearers. Some of the people best placed to see what needs doing have almost no room to help.",
    "Above the bowed heads, a woman flings both arms upwards. It is the one direction in which there is still space for a gesture that wide."
  ], "discover/27_2", "See the same weight resting on a single lap", 3],
  ["65_9", "What is a tree doing with two coats of arms?", "Search the branches before looking for the beauty contest below.", [
    "Halfway between the highest head and the top of the woodcut a small flight of birds crosses a patch of sky. Just above the birds two other objects hang in the air.",
    "Look for the pairs of fine lines running up from them to a branch. A tree has been pressed into service as a place to display heraldry. The left shield contains crossed swords. Its neighbour has stripes and a diagonal band.",
    "Coats of arms gave a viewer familiar with heraldry a way to recognise a family or a ruler without seeing a face. The crossed swords and the striped shield bring the world of Cranach’s Saxon patrons into an ancient Greek story.",
    "The two signs hang where a break in the leaves gives them a pale background. They are easier to read than most of the faces below.",
    "Paris has been given the unenviable job of choosing between three goddesses. In the lower part of the print there is a great deal to distract a judge.",
    "Paris has to compare three figures in the shade of the wood. Above him the two shields offer a much simpler exercise in recognition, each with a distinct outline and a patch of clear sky behind it."
  ], "discover/43_17", "See how much of a story a coat of arms can carry", 3],
  ["137_2", "Has the princess really escaped danger?", "The tip of George’s sword gives the princess some cause for concern.", [
    "From the princess’s clasped hands follow the blade back towards the fist that holds it. The edge passes so close to her that the hero who has just made her safe might seem to be the next threat to her safety.",
    "Before accepting that reading, try to plot her position on the pavement. Follow the joins between the slabs. The further into the picture we put her, the greater the interval between steel and flesh that the image can conceal.",
    "The blocks of tone help make the danger legible. A printer could use one woodblock for the outlines and another for a field of colour. Cutting away part of the second block let the paper supply a highlight.",
    "A pale gap between two dark edges can therefore do two jobs. It catches the light and gives the princess a little breathing space.",
    "Ask the horse to take a single step. The paving that helped us work out how far away the princess stands will also tell us where a hoof might come down.",
    "The princess is clear of the dragon. From this angle she still looks perilously close to the sword and the raised hoof of her rescuer’s horse."
  ], "discover/23_4", "Look up at another heavily armed horseman", 3],
  ["6_10", "Can a monument have six fronts?", "A photograph has to favour one of the prophets. A visitor could walk round and choose another.", [
    "There is a good deal of room in the middle of this photograph for a man in a tall hat. Zechariah has it almost entirely to himself. At the left a reader turns away carrying an open book.",
    "At the right a third man is disappearing round the corner. If you had to nominate a principal face for this monument on the strength of this view alone you might very well choose the one occupied by Zechariah.",
    "Compare the corners of the canopy with the edges of the stone beneath the feet. They give you a fairly good idea how far to move round to change your mind.",
    "The prophets stand around a six-sided base. Move a sixth of the way round it and the figure who seemed about to disappear takes the central place. The one we started with turns into a profile.",
    "A photograph has to choose a front. The monument can give each prophet a turn at addressing someone coming towards him, whichever side they approach first.",
    "From the next position the open book becomes easier to see. The reader has acquired a place at the front of the monument without moving his eyes from the page."
  ], "discover/6_11", "Walk round to give King David his turn", 4],
  ["6_11", "Where has David put his knees?", "Work down through the blue folds from the belt to the feet.", [
    "Stand as squarely as you can in front of David. From here the cloak opens like a pair of curtains. A great band of blue runs down the exposed garment between them.",
    "A gathering of cloth almost hides the feet. At the height where we expect the knees to push the fabric forward, the long vertical folds seem undisturbed.",
    "Count the ridges of fabric that reach the ground without encountering an obvious interruption. You could make quite a tall man out of those lengths of cloth.",
    "The scroll carries words from the psalm numbered 21 in the Latin tradition and 22 in many English Bibles. They speak of pierced hands and feet and of bones that can be counted.",
    "The words were understood by Christians as anticipating the Crucifixion. For someone able to read them, the scroll evokes a figure whose limbs would be exposed to view.",
    "David’s own knees remain difficult to locate. The scroll gives us a reason to dwell on that uncertainty. The sculptor has given words about a body in pain to a king almost completely wrapped in costly cloth."
  ], "discover/6_12", "Move round the corner to overhear two neighbours", 4],
  ["6_12", "Can two statues talk round a corner?", "Look at the narrow strip of stone between the prophets.", [
    "The thin column between the two men is in just the wrong place for a conversation. At the level of their feet it keeps their two little platforms apart.",
    "Higher up, an elaborate capital fills much of the interval between the heads. Daniel has turned far enough for his face to approach this obstruction. Isaiah seems capable of continuing to look past him.",
    "Follow the projecting edges of their garments towards the same corner. The stone has crossed a boundary that seems to keep the men apart.",
    "Daniel’s costume makes a broad diagonal towards the dividing shaft. On the other side the long line of Isaiah’s beard takes the eye down towards his hand and the text he holds.",
    "The prophets have their own words to deliver. The corner lets a visitor see both at once and read the turn of one head as a response to the other.",
    "A visitor in front of the column can see a face and a gesture on either side. Step to the left or right and one of the speakers starts to slip behind the corner. The conversation lasts as long as we hold that position."
  ], "discover/6_10", "Find out who commands the neighbouring face", 4],
  ["8_4", "How do you recognise Adam twice in one garden?", "Start low on the left and count the appearances of the same body.", [
    "Keep the man on the ground at the lower left in view while you look for the man leaving the garden on the right. A modern reader of a comic strip would expect a boundary between these two appearances of Adam.",
    "The ground runs continuously from one episode to the next. A trunk interrupts the view, a body turns and a familiar figure appears again in a different pose.",
    "Look up at the leaves. Deep cuts produce dark patches that can separate two incidents as effectively as a line drawn between them.",
    "This square is one of ten main panels on Ghiberti’s later doors for the Baptistery in Florence. Each offered a broad field in which several events could share a setting.",
    "As the bronze projects further towards us, a figure catches more light and casts a deeper shadow. Changes in relief can bring one moment forward while another recedes into the garden.",
    "We recognise Adam by his place in each part of the story. On the ground he is receiving life. At the edge of the garden he is leaving it with Eve. The interval between those moments is filled by trees."
  ], "discover/10_5", "Discover a different reason for seeing Adam twice", 4],
  ["15_1", "Could this horse turn round?", "Measure the length of the pedestal against the distance from nose to tail.", [
    "Imagine the sound if that lifted hoof came down. Where would it land? The horse has enough room to advance by a step at most.",
    "Whatever distance the English captain once covered on campaign, his mount is now required to perform a perfect movement almost on the spot.",
    "From below we can see the underside of the projecting base. The horse and rider, though they are higher still, appear in profile as if we were standing level with them.",
    "The captain is John Hawkwood, an English soldier who commanded troops for Florence. Uccello’s memorial in the cathedral has much of the authority of an equestrian statue, including the impossible amount of weight apparently resting on that ledge.",
    "A real bronze horse seen from underneath would present a spectator with a great deal of belly. Painting lets us see both the lofty position and the rider’s face.",
    "Uccello has allowed the spectator at the foot of the wall two different positions. Which view would you have had to sacrifice to make the monument entirely consistent? Remember that even the projecting base is painted on a flat wall."
  ], "discover/23_4", "Compare a bronze horse with a little more room", 4],
  ["139_1", "How deep is the bishop’s seat?", "Use your own palm as a ruler against the seat.", [
    "The bishop seems to sit well back. His robe falls in folds that travel from his waist across his lap and down over the knee that projects towards us.",
    "The entire depth available to the sculptor here, from the back of the seat to the furthest projection in front, is 14.9 centimetres. For many of us that would disappear under one hand.",
    "A drawing can suggest a hollow with a stroke of charcoal. To make a dark line across a carved robe that will stay dark as the light changes, the carver can cut a narrow channel and leave one edge projecting over it.",
    "That small overhang is enough to keep a shadow in place. A succession of such cuts can suggest layers of thick material.",
    "Across his lap the ridges of cloth cast shadows on the folds below them. The nearest knee catches the light, while the back of the seat almost disappears into shadow.",
    "The eye supplies much of the depth of the seat. A succession of ridges and shadows gives us the impression of a seated body in a space scarcely deeper than a hand."
  ], "discover/165_4", "Measure four enormous figures against a doorway", 4],
  ["142_1", "How old is the man inside the hood?", "Hide the lower half of the face before making an estimate.", [
    "Try to draw the opening of the hood without drawing the face. There is quite a straight run down either cheek, a shallow dip in the cloth above the forehead and a much sharper interruption at the bottom.",
    "Two little points of beard have come to rest on the lip of the opening. Put a thumb over that pale strip of stone. How much older does the man look when you give him back his beard?",
    "The figure measures only 12.7 centimetres across and is deeper than it is wide. From the side the projection of the hood becomes a large part of the shape of the head.",
    "Seen from the front, its edge acts like a frame round a miniature portrait. A slight change in our position can let the stone hide the very detail we were using to estimate his age.",
    "The hand has a different job. Placed against the chest, it gives us some idea of the body that has disappeared under the folds.",
    "The beard gives us a clue to his age. The slight pressure of the hand against the robe tells us where his chest is. Almost everything else we know about him comes from the fall of the cloth."
  ], "discover/142_2", "See a hood pulled sideways by a turning head", 4],
  ["164_1", "Can you count floors by counting windows?", "Start above the entrance and count again a few windows to the right.", [
    "Put a finger on the round opening over the middle door. Move straight up. A tall window intervenes before you reach the carved figures against the sky. Go back to the round opening and move sideways.",
    "The dark arches immediately next to it climb almost to the height occupied by the circle. What looked like an extra storey at the entrance has been fitted inside the height of a neighbour’s window.",
    "A row of windows is usually a reliable guide to the number of rooms stacked behind a wall. A grand entrance has other obligations.",
    "On the Lescot wing of the Louvre a window belongs to two arrangements. Inside, it has to admit light to a particular room. Outside, it takes its place in a pattern stretching across a courtyard.",
    "The short openings high up can be read as part of the decoration crowning the larger windows below. A person using the room behind them would give a different account of where the floor begins.",
    "Find a person crossing the courtyard. How much of the masonry above that small head is doing the work of announcing a door?"
  ], "discover/164_2", "Go inside and try counting the stairs", 4],
  ["164_2", "Can you climb a stair by looking at the ceiling?", "Beside the steps, a pale line climbs towards the landing.", [
    "Let the photograph fill the screen. The brightest area is almost entirely empty of information. A dark upright and a crosspiece survive in the glare.",
    "On either side the two handrails pick up thin lines of light. Use those lines to follow the ascent when the individual treads become difficult to distinguish.",
    "A straight flight asks for a long, uninterrupted piece of a building. In return it gives someone starting at the bottom a view of a destination. A turning stair can conceal even the next few steps.",
    "Here the strips of light along the sides let us anticipate the climb. The ceiling stays visible when the dark edges of individual treads have almost merged.",
    "The light from the window is strong enough to turn the lower flight into a single dark slope. Higher up, individual pieces of ornament stand out beautifully.",
    "A person climbing here would have to attend to the least visible part of the photograph. Where would you feel safe enough to stop and look up? A handrail can be just as useful to the eye as to the hand."
  ], "discover/164_1", "Look for a full storey hidden on the outside", 4],
  ["165_3", "Was it always possible to walk round this fountain?", "The broad steps turn a corner below two open arches. What would happen if the fountain stood against a wall?", [
    "The camera gives us a view of two sides at once. The steps continue round the corner, and the arches are open to the sky beyond. From here it looks as though we could walk all the way round.",
    "For someone coming along the rue Saint-Denis, the original fountain presented a single arch. Round the corner on the rue aux Fers there were two more. The Petit Palais describes a fountain built into a street corner beside a church and cemetery.",
    "The narrow reliefs between the arches give each figure a space of her own. The figures still fit their strips of stone in the new arrangement.",
    "A fountain on a busy corner offers a series of views to people arriving along different streets. Freestanding in a square, the same arches can frame a view of buildings on the far side.",
    "The photograph catches both effects at once. The nearest corner divides the two faces of the monument, while the light through the openings joins the space in front to the street beyond.",
    "What changed most was the view between them. Where we can look through one arch and out of another, a passer-by once had to turn a corner to see the rest of the fountain."
  ], "discover/26_1", "Take a circular route through a very tight courtyard", 4],
  ["167_1", "Is there another house on the roof?", "Line up the foreground post with the highest windows.", [
    "Use the post in the foreground to find the middle of the building. Above the lowest opening a succession of shorter horizontal lines ends in a balustrade with two figures.",
    "It makes a remarkably complete little building. Now include the great rectangle that rises behind it. The little building suddenly looks like a piece of furniture in front of a window.",
    "That high central structure at Wollaton Hall serves two purposes. It brings light down into the Great Hall and accommodates a room from which to enjoy the prospect.",
    "The arrangement works in opposite directions. Daylight reaches into the middle of a deep building. A person climbing to the top can see out over roofs that would block the view from a lower floor.",
    "Now work in from the two outer towers. Each has a perfectly convincing roof of its own. How many smaller houses could you detach from the front before the whole arrangement came apart?",
    "The repeated rooflines give the impression of several houses set one above another. The long rows of windows running across the front bring those separate blocks back together."
  ], "discover/167_2", "Compare the long glass front of Hardwick", 4],
  ["167_3", "Which house are we standing in?", "Ignore the distant windows for a moment and look at the edges of the photograph.", [
    "Use the two uprights nearest the camera as the edges of a second picture. The far house fits neatly between them only if you are willing to lose part of its right side.",
    "Beneath the roofline you can see a dark strip at the base. That strip is a better clue to the identity of the façade than the repeated initials high above it. The colonnade marks the entrance side.",
    "Both halls were being worked on in the early 1590s. The Old Hall continued in use after the New Hall could receive visitors. For a time a person looking across this stretch of land would have seen two inhabited houses.",
    "The contrast between a ruin and a complete building makes the interval between them look much longer than it was.",
    "Go back to the nearer stone. A wall with almost nothing left behind it can still make a very effective frame for someone else’s windows.",
    "Imagine the missing floors and roof restored around the camera. Would you still have quite such a good view of the newer house?"
  ], "discover/168_1", "Examine the fireplace in the ruined house", 4],
  ["173_4", "Which side of Michael’s scales hangs lower?", "On the right, one pan hangs against blue. The other is harder to see against the pale folds of Michael’s robe.", [
    "Start at the bottom of the uplifted hand on the right of the photograph. Follow the bar in each direction and look at the two loads, one against blue and one almost lost against the drapery.",
    "The base of the relief gives us a level line for comparison. The bottom of the outer pan comes close to that line, while a wider strip of pale drapery shows beneath the inner pan.",
    "The small figures in the pans are souls. Michael’s balance belongs to the imagery of the Last Judgement, when the fate of each person is decided. A movement of a few centimetres has consequences out of all proportion to its size.",
    "That makes the choice of background important. The eye goes straight to the pale figure set against blue before it has compared the levels.",
    "There is a much larger balance to consider. Follow the white curve of a wing on one side and compare the area of blue beneath its partner.",
    "The pan against blue hangs lower, though the other is harder to pick out. Compare each with the straight edge below it. The contrast that makes one little figure so conspicuous can also make it seem heavier."
  ], "discover/50_2", "Check a different balance on a shop counter", 4],
  ["138_3", "Which way up do you drink from this?", "Halfway up the vessel there’s a narrow band where the two halves meet.", [
    "A horizontal band carries a small mark almost exactly where two large rounded forms come together. Follow the line out towards either edge.",
    "The abrupt change in curvature makes a very convincing case for being able to take hold of one half and lift it clear of the other. The Met’s title gives us permission to try the operation in imagination. We are looking at a double goblet.",
    "Turn the picture upside down and compare the foot with what used to be the foot. A small adjustment gets you a second perfectly serviceable drinking vessel.",
    "The Met’s sheet is just over nine centimetres wide. The etching allows us to inspect the design of an elaborate piece of metalwork without telling us how large a finished cup would be.",
    "The broadest part of each bowl meets its partner at the join. Set the two halves side by side and each narrow end becomes a foot, with the ornament rising towards the rim.",
    "Joined together, the two cups make a single ornament for a table. Separated, they offer two people the chance to drink from a matching pair. The little seam halfway up is the clue to both uses."
  ], "discover/135_3", "Untangle a second piece of elaborate metalwork", 5],
  ["136_3", "How do you untangle seven horses?", "Give each animal a head before you start counting legs.", [
    "A little rectangular tablet lies at a dangerous angle near the right edge. A hoof is suspended almost directly above it.",
    "Of all the things likely to be trampled in the next few seconds the artist’s mark seems particularly vulnerable. A glance along the ground reveals a greater difficulty. Several animals are already down.",
    "The Met places the print in a group of three woodcuts of wild horses made in 1534. One explanation for the commotion is a contest between stallions over a mare.",
    "Whatever started it, the horses have no riders or harness to help separate them. A bridle would give us a line to follow from a mouth to a particular back. Here we have to rely on anatomy.",
    "Pick a pale curve high on the right and trace the back of the horse until you meet a second animal travelling across it. Whose leg continues the line?",
    "The title gives the number as seven. The difficulty of matching a head to a body, even when we know the answer, gives the group much of its restless energy."
  ], "discover/43_6", "Count the hooves of the four horsemen", 5],
  ["145_1", "Why is the lion so hard to see?", "Stand far enough back to lose the dots on the woman’s dress.", [
    "Move towards the photograph until you can see the little dark marks in the white part of the skirt. Move away again. At a distance I lose the dark marks first, then the distinction between the two hands, then much of the lion.",
    "The skirt persists as a brilliant vertical shape against the ground. A drawing made from the surviving contrasts alone might give the woman a quite disproportionate share of the original visual effect.",
    "The museum has found traces of silver leaf. Imagine the change in fortunes if the light caught a metallic surface as the standard moved.",
    "A standard is meant to move. A flash from a reflective surface could catch the eye each time the cloth changed direction, even if the surrounding colours were difficult to distinguish.",
    "A photograph fixes a single angle of light. It also records the surface after centuries of wear. The order in which we notice the figures today may be almost the reverse of the original one.",
    "A few steps backwards can tell us what we would see across a square today. Recreating the first audience’s view takes a little more work."
  ], "discover/173_4", "See how a pale wing holds its own against blue", 5],
  ["144_2", "Why are the midwife’s hands hanging limp?", "Compare the two women’s hands with the small body below.", [
    "Look for a pair of hands on the right of the child. They hang down from the sleeves of a woman wearing a great roll of white cloth on her head. The fingers are close to their destination.",
    "They also look oddly slack for someone about to pick up a baby. Behind her another woman has a hand high against her breast. Between the two gestures there is almost a diagram of the distance from adult chest to floor.",
    "Look at the two angels coming in over the roof. Even they seem to have found it easier to get close than the women attending the birth.",
    "The episode comes from the Gospel of Pseudo-Matthew, one of the stories of Christ’s childhood outside the four biblical Gospels. Two midwives arrive after the birth. One accepts the miracle of Mary’s virginity. Salome insists on examining her.",
    "The storyteller makes the very part of the body she would use to test the miracle carry the consequence of her doubt.",
    "In the story the midwife Salome has lost the use of her hands. Touching the child will restore it. She is reaching down because she needs the baby’s help."
  ], "discover/81_1", "Find out what the other helpers have brought", 5],
  ["146_2", "Who can bear to look at the risen Christ?", "At the lower left a guard raises an open hand between his eyes and the figure in red.", [
    "At bottom left a bare hand comes up between a face and the light. Farther up a man has managed to put his whole forearm across his eyes. On the right a man in blue has turned his back.",
    "The fourth guard sits at the lower right. He tilts his face upwards, but his eyes are difficult to read. Even with his face uncovered we cannot be sure how much he sees.",
    "Christ stands upright between the guards, one hand raised in blessing. His red cloak makes a continuous band of colour from his shoulders to their feet.",
    "The flag and the upright shaft give Christ a steady vertical line. The guards lean away from it in several directions. Even the man who has turned his back helps mark the centre of the disturbance.",
    "A painter can show a brilliant light by making the surrounding colours darker. Here the people shielding their eyes tell us how bright it feels.",
    "The guards give us several ways to locate Christ, even where their eyes are hidden. The angle of a forearm or the tilt of a head tells us where the light is coming from."
  ], "discover/14_1", "Catch four guards still asleep", 5],
  ["169_3", "How deep is a street on a stage?", "The buildings at either end of this stage are much better guides to its depth than the distant street.", [
    "Read the page from the first line of Dutch text to the lowest arc underneath the paved square. Even a reader unable to decipher the passage can see that the woodcut is subordinate to the explanation immediately above it.",
    "The unusually broad area of blank paving provides a test of the method. Extend a pair of the orthogonals leading back from the lower corners, and then another pair from nearer the centre. Check where your extensions meet in relation to the narrow building at the rear.",
    "Serlio included this street in a book on architecture. The paving sits on a visible support, with openings underneath. It is a view designed for a stage, where there may be only a short walk from the front to the back.",
    "The buildings can shrink faster than they would along a real street. An actor walking too far up it would grow alarmingly tall beside the doors.",
    "The lines underneath are a rare treat. Someone has left us the working that usually disappears beneath a finished street.",
    "Move your head towards one side of the page. If you were offered a ticket in the front row, where along it would you choose to sit?"
  ], "discover/28_1", "Take a seat on Raphael’s steps", 5],
  ["43_17", "Why put a skull on a shield?", "Follow the feathers down to the support beneath them.", [
    "A skull fills a shield near the bottom of the print. Above it a plumed helmet rises between the couple on the left and a flourish of leaves on the right.",
    "Two wings sweep upwards from the helmet. The tallest feathers reach almost to the upper edge of the sheet. The helmet itself looks small beneath them.",
    "The Met reads the woman’s crown as a bridal one and identifies her companion as a wild man, a familiar figure in festivities. The occasion suggested by the couple is a celebration.",
    "A coat of arms might tell us which families a marriage would join. In the place reserved for such an emblem Dürer gives us something that belongs as much to one family as another.",
    "The skull is tilted towards us. Its smooth forehead catches the light, while short, dark strokes hollow out the eye sockets. The lower jaw is missing.",
    "The helmet and shield belong to the equipment of a fighter. The bare skull on the shield gives a blunt answer to the question of how much protection all that elaborate armour can offer."
  ], "discover/65_9", "Inspect two shields hanging in a tree", 5],
  ["43_33", "Why make the top line so big?", "The sloping lines on the right all run towards a single point. That point represents an eye.", [
    "The inscription fits only a few tall letters into its upper lines. As the eye travels down, the letters become smaller and more words fit into the same width of wall.",
    "The diagonal lines on the right show where the reader stands. They meet at a point some distance from the wall, level with the lower part of the inscription.",
    "A reader looking straight ahead has a short, direct view of the lower letters. To see the top line the same person has to tip their head back and look along a much longer diagonal.",
    "The useful unit here is the angle a letter takes up at the eye. Two lines drawn from the eye to the top and bottom of a letter make a narrow wedge.",
    "Extend the sides of that wedge further and the gap between them grows. Dürer’s diagram lets a person laying out an inscription measure that growth before a single letter is cut into stone.",
    "A letter high on the wall is further from the viewer’s eye. Making it taller compensates for the distance, so that the lines of writing appear closer in size from the ground."
  ], "discover/43_31", "Construct a single letter at arm’s length", 5],
  ["43_38", "Why must the draughtsman keep his head still?", "Enlarge the woodcut above the text. The narrow upright on the table separates the sitter on the left from the artist on the right.", [
    "On the right, a thin rod rises from the table to the artist’s eye. It gives him a fixed point to look through each time he glances up at his sitter.",
    "Between them stands a transparent screen, seen almost edge on. From a fixed position the artist can trace the outline of the man he sees through it.",
    "Dürer has drawn the apparatus from the side so we can see the distance between the eye and the upright screen. The artist using it would see something much closer to a portrait framed by the edges of the screen.",
    "Those two views explain different things. One shows us how to set up the device. The other would show what it can draw.",
    "A small shift to one side would bring a different part of the sitter’s face into line with the tip of the pen. A drawing made from several positions could end up with features that no longer fit together.",
    "Try the experiment with a real window. Hold a finger against the glass over a distant chimney. Close one eye and then the other. How far did the chimney travel across the pane? The draughtsman needs a fixed point for his eye precisely because the view changes with his position."
  ], "discover/43_33", "Follow another set of lines back to a single eye", 5],
  ["43_43", "What does a side view tell you that a front view hides?", "Compare the height of the two chins above the line under the feet.", [
    "One woman faces us and the other turns sideways. Their heads reach almost the same height. With no furniture or landscape behind them, the shapes of the two bodies are easy to compare.",
    "In the front view the arms hang clear of the waist. From the side, an arm reaching back leaves the curve of the belly easy to follow. The elbow appears well behind it.",
    "The two figures are part of Dürer’s investigation of human proportions. A measurement taken across the front of a body tells us remarkably little about its depth. Two people with shoulders of the same width can have quite different profiles.",
    "A sculptor turning a block to work on the next face would need exactly the information that the first drawing leaves out.",
    "The feet offer a simpler example. In the left drawing we can follow the distance from heel to toe. On the right we can see how far the feet are set apart.",
    "Both sets of information are needed before the sculptor can set the figure firmly on a base. Even the apparently straightforward business of standing still takes two drawings to describe."
  ], "discover/27_4", "See a body stretched across a ceiling", 5],
  ["136_1", "What is coming out of the pot?", "Against the dark background a trail of little circles rises from the pot.", [
    "In the almost empty sky below the rider, follow the long diagonal plume down towards the pot and watch it divide. A crowd of little round forms is travelling just outside the main current.",
    "Some have a bright crescent, some a dark hook. From here it takes little effort to see a whole row of glistening globes.",
    "A reflected light has a direction. Put a pale crescent on the same side of several circles and they seem to occupy the same air, lit from somewhere beyond the edge of the sheet.",
    "A change in the size of those circles then suggests a change in distance. The space above the pot acquires depth from marks hardly bigger than the end of a pen.",
    "Cover a bright crescent with the end of a pencil. The ball seems to go flat before the rest of its outline has disappeared.",
    "The great feat of imagination here is getting a rider airborne. The little trick that makes a bubble round is something you could try with a scrap of white chalk."
  ], "discover/43_11", "Inspect a much quieter collection of equipment", 5],
  ["42_4", "How many dinners fit inside one fish?", "In the boat at the bottom, the man on the left points up towards the great fish on the bank.", [
    "The man in the broad hat is pointing something out to a child. Just beyond his fingertip floats a tiny word in capitals, ECCE, Latin for ‘look’.",
    "The child points too, across the boat towards the man with a knife between his teeth. In his hands are two fish, one much smaller than the other.",
    "On the bank a man cuts open a fish so large that a second man needs a ladder to climb on its back. Smaller fish spill from the cut and tumble out of its mouth.",
    "The large lettering below the image gives the proverb that big fish eat little fish. A second line addresses a son. Suddenly the pointing fingers in the boat belong to a lesson being passed from one generation to the next.",
    "The father can show his child what happens to a small fish. The one thing he cannot promise is that a bigger fish will stay safe.",
    "The pattern starts again at the water’s edge on the right. There is no final count of the dinners inside this fish. Each new mouthful has a meal of its own."
  ], "discover/42_6", "See how much food can fit inside one kitchen", 5],
  ["11_9", "How high should you hold a coin?", "The kneeling man in grey stretches a hand up towards the gold border of Lawrence’s robe.", [
    "One man kneels with his back to us. Another leans forward over a stick. A child stands in a gap between the adults. Their hands reach Lawrence at three different heights.",
    "Lawrence stands almost exactly in the middle of the group. His purse is on one side of his body and the hand that distributes the money is on the other.",
    "The bands of gold that run from his shoulders to his feet make his upright stance particularly clear. Around him nearly everyone is bending at the knee, the waist or the neck.",
    "Fra Angelico painted this scene for Pope Nicholas V. The Vatican records payments for the work in 1448. That gives us a second exchange to set beside the one in the picture.",
    "A pope paid a painter to show a saint giving away money. The bright gold of Lawrence’s clothing makes the wealth of the institution visible even as its treasure passes into other hands.",
    "Lawrence lowers his hand towards the man on the ground. The small interval between their fingers gives us the height of this particular gift. It changes with each person who comes forward."
  ], "discover/157_1", "See how a mounted man can reach a pedestrian", 6],
  ["20_1", "Where do you put a present for a baby?", "Compare the glittering vessel with its unlikely support.", [
    "Look almost straight down at the bottom edge. A gold object catches the light on a stone. Immediately beside it a dark furred headdress glitters with jewels. Behind these two objects the long red train spreads towards a pair of pointed green shoes.",
    "The space in front of the Virgin has become a place where powerful visitors put things down. Compare the height of that precious gift with the height of the rough block doing duty as a table.",
    "A gift at court might be carried forward on a cushion or set out on a table. Here the king has to find a resting place for it while he kneels.",
    "The stone serves the purpose. Its rough surface gives the polished metal a background against which every glint shows. The poorer the surroundings, the more conspicuous the value of what has been brought into them.",
    "Trace the folds of the kneeling man’s clothes back towards his feet. He has brought a great deal of splendour down to ground level with him.",
    "The baby has a perfectly good lap to sit on. The visitors and their possessions must make do with the furniture of a stable."
  ], "discover/20_5", "Find two more vessels left near a newborn", 6],
  ["22_4", "How far did Leonardo get before he stopped?", "Follow the changes from a pale sketch to a dark face.", [
    "A group of men and animals has formed a ring round a patch of light. Follow that ring clockwise from the kneeling man on the left. At first you can collect the heads one by one.",
    "Further round it becomes much harder to tell where a shoulder ends or whose arm has appeared beside a face. By the time you reach the kneeling figure on the right the space is open again.",
    "An unfinished painting can be misleading if we treat it as a set of instructions to be followed in order. The painter may bring one face close to completion while still moving an entire group elsewhere.",
    "Here our eyes pass between several stages of work in the course of a few inches. We can see how little information Leonardo needed to suggest a person turning towards the child.",
    "Notice the distance between the palest patch and the darkest. Some faces have acquired rounded cheeks and deep sockets. Others are still little more than a direction in which a head might turn.",
    "Look behind the company at the architecture. Some of the steps have a certainty of direction that a good many of the people have yet to acquire."
  ], "discover/152_1", "Catch a portrait before the collar is finished", 6],
  ["25_4", "Can you spot the fourth head?", "Look between the three shepherds for a pale muzzle.", [
    "Three men make a compact triangle, an older man above two younger ones. There is just enough space inside it for a fourth head.",
    "A pale muzzle interrupts the dark clothes and an ear overlaps a sleeve. On a first quick count it is possible to leave out the one creature that tells us what these people do for a living.",
    "Once you have found the animal it becomes hard to lose it again. The curve of its forehead fits very snugly into the space between the human faces.",
    "Vasari reported that Ghirlandaio included his own portrait in this painting. The leading shepherd has often been proposed as the painter. An alert face looking out of a crowd can make such a suggestion particularly appealing.",
    "The animal gives us firmer evidence for the role these men play in the story than any one expression gives us for the identity of a model.",
    "Cover the muzzle and ear. The little group becomes three men whose glances go in different directions. The sheep tells us what they have in common."
  ], "discover/20_4", "See where the shepherds stand in another Nativity", 6],
  ["62_2", "How do you get across a square during a procession?", "Pick someone on the far side of the paving and plot the shortest route.", [
    "The paving is a great convenience to anybody trying to organise a procession. Long light strips cross an expanse of warm red, dividing it into compartments. Companies of people have made a further set of lines across the ground.",
    "One extends almost the entire breadth of the painting, turns a corner, gets smaller and comes back on itself in front of the church. It would be possible to give a stranger directions to a particular place in the crowd.",
    "Look at the bands of onlookers around the edge. There is much more freedom of movement in some parts of the square than in others.",
    "The occasion is the annual procession in honour of Saint Mark. Among those taking part were members of the Scuola Grande di San Giovanni Evangelista, a Venetian confraternity carrying its relic of the Cross.",
    "The route through the piazza allowed a crowd to see something usually kept inside a building. For a spectator the best position might be the one from which the least movement was necessary.",
    "The procession makes a boundary across the square without the help of a wall. For someone wishing to cross, the easiest route might be to join the line for a few yards."
  ], "discover/24_1", "Cross a square with most of the paving free", 6],
  ["67_1", "Who is looking straight at us?", "A man stands on the left and a woman with a bucket on the right. Between them two cows face different ways.", [
    "The nearer cow stands broadside on. Its head almost touches the man’s hand, while its tail hangs close to the woman’s bucket. Its body fills most of the space between the two people.",
    "They seem to be looking at each other. The line between their faces runs just above the animal’s back, almost parallel to it.",
    "Halfway along that line another pair of eyes meets ours. A second cow has turned its head towards us. Its two horns stand out against the pale sky.",
    "The sheet in the Met measures only 15.5 centimetres across. At that size the animal in front takes up several fingers’ breadth, while the eyes of the one behind occupy a few strokes of the engraver’s tool.",
    "The two short horns above that face give us a way to locate it before we can distinguish the direction of the gaze.",
    "The tilt of the milkmaid’s head might suggest curiosity, or simply a pause on the way to work. Lucas van Leyden gives us room to wonder about the two people. The direct look of the animal behind them is much easier to read."
  ], "discover/43_9", "Look for a hunter behind his dogs", 6],
  ["42_10", "Is there a safe place to bowl here?", "The difficulty with a game of bowls here is finding a clear passage between all those legs.", [
    "The first thing a bowler might reasonably ask for is a clear stretch of ground. The man holding a bowl between his knees on the left has a small one.",
    "Right beside him a figure in a pointed hood is apparently trying to bowl while dancing. Further along there is a line of bowls, a pair of shoes pointing in opposite directions and a man sitting down. It seems only fair to warn him.",
    "The other players seem to have calculated their own chances quite independently. Follow a second line of play until the two intersect.",
    "A bowling green usually has a strip of ground everyone agrees to leave clear. In this Festival of Fools each player seems to have brought his own idea of where the game begins and ends.",
    "The balls are small enough to lose among the feet. A bent back or an arm drawn back to throw lets us predict a route even before we find the ball itself.",
    "The print has given us a privilege denied to anybody bending down to deliver a ball. We can see the collision coming from several directions at once."
  ], "discover/4_10", "Make way for dancers in a busy street", 6],
  ["42_14", "What do spinning and dancing have in common?", "Compare the turns on either side of the tree.", [
    "The wheel is dangerously close to the tree. Its rim rises beside the trunk, its spokes catch the light and a woman bends towards it. To her left another woman has her hands full with a basket.",
    "Behind them there is more work to be done with the great sheaves. The picture has hardly begun and already there is quite enough here to occupy five people for the rest of the day.",
    "A wheel must keep turning in one place. The dancers have to carry their turning bodies across the ground without letting go of one another.",
    "The title takes us to the parable of the wise and foolish virgins. Ten women wait for a bridegroom. Only five have brought enough oil to keep their lamps burning when he is late.",
    "The print supplies two ways to pass the waiting hours. The workers and the dancers both know how to keep time. The difference lies in who has made provision for the night.",
    "Spinners and dancers both depend on keeping a steady rhythm. The repeated turn of the wheel gives us a way of picturing the next movement in the dance."
  ], "discover/17_12", "Follow three dancers through a garden", 6],
  ["42_15", "Where would you stand to look for hope?", "Inspect the barred opening before venturing into the street.", [
    "At the lower left two prisoners have a box seat for the end of the world. There are bars above them, irons at their feet and a short distance between the lip of their cell and a tremendous rush of water.",
    "The masonry that prevents them getting out may for the moment be the only thing keeping them alive.",
    "Move out into the weather. The people struggling to keep their heads above water have a different idea of a secure place.",
    "Hope is one of a series of seven Virtues. The anchor helps us recognise her. It holds a boat in place when the weather threatens to drive it away.",
    "The people in the surrounding scenes give that emblem a human scale. To hope, for someone behind bars, might mean being able to stand a few feet from where they are now, on the other side of a wall.",
    "The title asks for a feeling that is difficult to draw. Follow the direction in which someone is reaching and you can often find its object. Look down at the anchor beneath Hope’s feet. The spade she carries suggests a future in which someone will have dry ground to dig."
  ], "discover/42_25", "Try reading a wintry valley from high ground", 6],
  ["42_17", "What does singing in tune have to do with temperance?", "The singers stand just left of centre, between the organ pipes and the open book beneath a scalloped canopy.", [
    "Under the scalloped canopy several singers lean towards the same open book. Behind them a row of organ pipes rises above the player’s hands.",
    "The singers can stretch a syllable over several beats or bring it to a close together. The open book lets us see what keeps them together even though we can’t hear the music.",
    "A singer can correct a note by listening to the others. Look for the figures elsewhere in the print who have to rely on an instrument to tell them whether a measurement is right.",
    "The woman in the centre represents Temperance. Among the objects associated with her are a clock and a bridle. One marks the passage of time, the other lets a rider check the pace of a horse.",
    "The bridle suggests restraint, the clock an ability to judge an interval. A choir needs both. A voice that comes in too soon can disturb a phrase as much as one that drowns out its neighbour.",
    "Temperance here means judging the right measure. The choir gives that abstract idea a sound we can imagine, a chord that holds together for as long as the singers keep listening to one another."
  ], "discover/43_31", "Measure the intervals inside a printed letter", 6],
  ["43_16", "What business is going on just beyond the frame?", "The man extends a hand across the woman’s body towards the left. His palm faces up.", [
    "The two figures stand so close together that the hand might belong to either of them. The long sleeve runs back to the man on the right, crossing in front of the woman’s clothes.",
    "His other hand is down beside his belt. We have a clear view of his fingers on both sides of his body, yet the person he seems to be addressing has been left outside the picture.",
    "The basket, the birds and the folds of the woman’s head covering are all described in fine detail. The one thing Dürer leaves open is the nature of the exchange.",
    "The sheet measures only 11.7 by 7.4 centimetres. A buyer of the print could hold the whole encounter in one hand. The scale suits the subject, a transaction that may take no longer than the passing of a coin.",
    "The edge of the paper falls just where the other party might appear. We occupy the space from which an answer could come.",
    "His open gesture would serve equally well for a bargain or a greeting. By leaving out the answer, Dürer lets the same outstretched hand belong to both possibilities."
  ], "discover/48_1", "Stand on the customer’s side of a counter", 6],
  ["169_1", "Where do the pieces of the procession join?", "Find the line where one printed sheet gives way to the next.", [
    "Start with the vertical break in the sheet just left of the obelisk. Enlarge the image until the join of the paper becomes as noticeable as the heads of the smaller foreground figures. The intended continuity across this boundary is evidence of planning.",
    "A figure cut by an accidental tear can be repaired by attaching another piece of paper. Here the joins between printed sections belong to the manufacture and assembly of something larger than a single block or sheet.",
    "A horse can cross that line easily. A printer has to bring the two halves of a street together with care.",
    "The Met gives the width of this assembly of sheets as 87.3 centimetres. It is one of seven scenes in a frieze about fifteen feet long. At that scale a spectator could walk alongside the procession.",
    "On a screen the entire company can be reduced to a single line. In front of the full frieze, watching the next group arrive would involve leaving the last one behind.",
    "Move from one end to the other at a steady walking pace. How often do the buildings give you a clearer indication of progress than the riders?"
  ], "discover/62_2", "Watch a Venetian procession turn a corner", 6],
  ["3_2", "The other side of Gabriel", "Gabriel and Mary once had other pictures painted on their backs.", [
    "You can reconstruct a lost property of these paintings in less than a minute. Take two pieces of paper. Write Gabriel on one and Mary on the other. Turn Gabriel over and write Crucifixion.",
    "On the back of Mary write Descent from the Cross. Put the Annunciation together again. Try to show someone the Crucifixion without disturbing the angel.",
    "Turn Gabriel over and the angel disappears. The Crucifixion is now visible in his place. The museum can show both faces of each panel together because the panels were later sawn apart.",
    "The Annunciation begins the story of Christ’s life. The Crucifixion and the lowering of the body from the cross belong close to its end. A thickness of wood once separated those widely distant moments.",
    "The person handling the panels could bring one episode into view only by putting another out of sight. Remembering what had just disappeared was part of seeing the new arrangement.",
    "A museum photograph gives us a generous view of a surface. A little paper model can tell us more about the order in which someone saw the story."
  ], "discover/66_6", "Watch a second altarpiece change as it opens", 7],
  ["10_1", "Could a bishop’s book identify the painter?", "A reader at the edge of the gathering has attracted an unusual amount of attention.", [
    "Find the bishop who is reading. In a room full of people gathered to see the Virgin and Child he has secured a book, found his place and apparently forgotten the rest of the company.",
    "His apparent inattention may bring us unusually close to the painter.",
    "Two people copying the same psalm would produce the same words. The angle of a pen stroke or the way one letter runs into the next could still give the copyist away.",
    "A bishop reading a book is a familiar sight in an altarpiece. The words on the page might easily have been suggested with rows of short strokes. At the distance of a congregation that would often have been enough.",
    "Making the letters legible creates a second audience for the book. Someone close to the painted surface can read over the bishop’s shoulder and examine the script.",
    "The museum identifies the text as Psalm 109. The words tell us what the bishop is reading. The handwriting offers a possible clue to who painted him, though a resemblance between two samples is only a starting point for an attribution."
  ], "discover/153_2", "Follow a pen all the way to the page", 7],
  ["12_2", "How do you find the lamb before you can see it?", "Shrink the picture until the individual faces disappear.", [
    "Start as far away as the photograph allows. The outer ends of the lower row are full of travellers. Find a stretch of horizon that continues across a division between two panels, then follow the figures below it.",
    "A rider could make good progress there. Go on until the crowds get so thick that the traveller would have to dismount. By now you should be able to locate the destination even if you cannot make out the animal standing on it.",
    "Use the converging groups as the sides of a funnel. Somewhere near its narrow end a small rectangle stands clear of the surrounding traffic.",
    "The title comes from the image of Christ as the Lamb of God. A creature small enough to stand on an altar has to hold the attention of a multitude spread across several panels.",
    "The long approaches on either side let the crowd do much of that work. Each new group adds to the importance of a destination we can barely see.",
    "The lamb stands on the altar where the lines of worshippers meet. The arrangement lets us find the centre of the ceremony long before we can distinguish the animal itself."
  ], "discover/19_4", "Trace a story through the streets of Jerusalem", 7],
  ["18_3", "What flag could be flying above the frame?", "The pole goes on beyond the edge of the picture. The flag is a matter of guesswork.", [
    "The staff continues above the edge of the panel. We can see where Christ holds it and how upright it stands. The rest, including the colour of any banner at the top, lies outside the picture.",
    "So where does the white flag with a red cross in the Kimbell’s account come from? Piero’s Resurrection shows that very banner. We supply it from other pictures of the risen Christ.",
    "The panel is only 59 centimetres high. Including the whole staff and a flying banner at the same scale would have meant moving the upper edge a long way from Christ’s head.",
    "The crop gives us something in exchange. The eyes are close to our own level when we face the picture directly. The gesture of blessing seems to be addressed to a single person standing nearby.",
    "The hand around the shaft gives us something firmer to go on. The thumb presses against one side of the staff and the fingers close around the other.",
    "The raised fingers of the other hand are free of that effort. One hand has a solid shaft to hold. The other, lifted in blessing, is the one that reaches towards us."
  ], "discover/14_1", "See what the risen Christ carries above his head", 7],
  ["21_4", "How many times is the same saint in trouble?", "Trace the dark robe from the sky down to the bridge.", [
    "On the left wing a party has almost reached the end of a little bridge. One man has lost the use of his legs and the others have had to contrive a way of carrying him.",
    "There are figures under the bridge too. High above them, against the pale sky, another dark-robed figure is caught up in a tangle of creatures in flight.",
    "The bridge offers a particularly useful way of recognising Anthony. Look at the number of people it takes to keep one exhausted body moving.",
    "A modern strip cartoon might repeat the saint in successive boxes. Bosch repeats him within a landscape where several episodes share a sky. The bridge supplies a stretch of time as well as a crossing.",
    "The figure carried over it has already suffered the attack we can still see happening in the air. The helpers below give us a reason to connect the two scenes.",
    "Now search the middle panel for a figure in the same habit. That makes at least three appearances. The airborne victim, the exhausted man on the bridge and the much calmer figure in the middle belong to different moments of Anthony’s ordeal."
  ], "discover/135_1", "Get close to the creatures carrying Anthony away", 7],
  ["65_7", "How much room does a suit of armour need?", "Find the widest part of Maurice’s silhouette.", [
    "On this narrow panel the two feet have only just enough ground to stand on. Above the plumes the sky is similarly rationed.",
    "Take away the strip occupied by the standard and there is hardly room left for an elbow to project. The effect is to give a standing man something of the frontal insistence of an object kept in a very expensive case.",
    "Maurice was a soldier and a Christian martyr. The Met places this image of a Black military saint in a tradition stretching back centuries in German art. Cranach and his workshop dress him in the elaborate equipment of their own time.",
    "The narrow panel lets us inspect that equipment almost from head to foot. A saint from late antiquity has the bearing of a contemporary court guard.",
    "Look at the feathers above the helmet. They occupy a quite extravagant share of the little room left over by the armour.",
    "The plumes spread further than the armoured shoulders. The part of Maurice’s costume that needs the most room is the one that weighs least."
  ], "discover/66_9", "Meet Maurice in company", 7],
  ["66_7", "Who brings supper to a saint?", "Look for the smallest visitors either side of Anthony’s knees.", [
    "The great seated man is capable of hiding two of the most interesting people in the shrine. Find Anthony’s knees and travel outwards at about that height.",
    "On either side a smaller man brings an offering. The change of scale allows the saint to remain monumental while visitors engaged in a recognisable transaction come right up beside him.",
    "There is a change of material to take in as well. The open painted wings frame a group of sculptures. The men and their gifts project into the space in front of the shrine, where real visitors would stand.",
    "The Antonites, the religious community at Isenheim, cared for people who were ill. Some of the support for their work came as payments in kind. A gift could arrive at the door as something to be cooked.",
    "The shrine lets the same visitor appear in two capacities, a worshipper approaching a saint and a supplier bringing provisions to a household.",
    "In the shrine the saint towers over the men by his knees. For the people in the hospital the most pressing question might have been what those men had brought to the door."
  ], "discover/66_6", "See another face of this same altarpiece", 7],
  ["66_9", "Which golden circle belongs to a head?", "Start in the gap between the two men and look upwards.", [
    "On the left, the bishop’s tall headdress rises above a gold robe. Opposite him Maurice wears armour. In the narrow gap above their shoulders two gold circles nearly touch.",
    "The curved top of the staff is open against the dark background. The halo makes a solid disc of gold behind Maurice’s profile. A narrow strip of darkness separates the two.",
    "A long shaft descends from the smaller circle. The larger one fits closely around Maurice’s head, picking up points of light from the edge of his armour.",
    "The bishop is Saint Erasmus. The picture was commissioned for Halle by Albrecht of Brandenburg, whose own features the Munich museum recognises in the saint’s face.",
    "That introduces a third kind of recognition. A viewer could identify a bishop by the staff, a saint by the story of the encounter and a living patron by the particular face beneath the mitre.",
    "The staff belongs to the bishop’s office. The halo marks Maurice as a saint. The painter has brought the gold circles close enough together for us to compare two different signs of authority."
  ], "discover/65_7", "Find Maurice alone in his armour", 7],
  ["135_1", "What would you put on the end of a monster’s leg?", "Find the highest foot in the whole airborne struggle.", [
    "At the very top right of the assault a pair of legs goes kicking up into the air. One foot is clear against the paper.",
    "Follow the other leg to the edge of the sheet. If you wanted to make a small model of this creature, how much of the foot would you have to invent?",
    "A claw would let the animal hold on. A hoof might let it land. There are enough scales, tufts and bristles scattered about to furnish a small natural history collection.",
    "Another impression of the print in Washington gives the foot more room. Paper extends beyond the toes. The difference is a useful reminder that two sheets printed from the same plate can have quite different edges by the time we see them.",
    "A detail that seems to test the limits of the artist’s imagination may simply have been lost from this piece of paper.",
    "Anthony is easier to recognise. A few folds of familiar cloth suggest an ordinary human body underneath. The creatures tormenting him keep changing the rules about what can be joined to what."
  ], "discover/21_4", "See what happens when Anthony comes back to earth", 7],
  ["157_4", "Could those hands carry that cross?", "Compare the end of the timber with the tips of the fingers.", [
    "The end of the short timber presents a blunt rectangle to the light. It is one of the few places where the painter insists on the thickness of the cross. Run down the length of the other timber.",
    "Halfway down, a hand closes over the wood with fingers so widely spread that most of the surface remains visible. The next hand trails towards the bottom of the canvas. Neither looks likely to splinter a nail.",
    "Try gripping the edge of a table hard enough to take some of your weight. Notice the change in colour round the nails.",
    "The Met reads the way Christ embraces the cross as a sign of his willingness to accept it. That interpretation rests on a distinction we make easily when watching another person move.",
    "To steady a heavy object we spread our fingers and press against it. To draw something close we bring the arms in towards the chest. El Greco lets us see something of both gestures.",
    "El Greco has allowed those long fingers to lie against the wood with something close to tenderness. The direction of the eyes offers a clue to where the effort has gone."
  ], "discover/5_4", "See how many hands it takes to lower a body", 7],
  ["176_3", "How deep is a curl cut in stone?", "Look just above the bridge of the young saint’s nose.", [
    "A curl comes down over the middle of the forehead and casts a dark shadow at its tip. The next curl turns away from the light a little sooner.",
    "Where the tip comes down towards the skin it makes a small dark pocket. Put your thumb over that one curl and see how much smoother the forehead suddenly seems.",
    "The little hollow beneath the curl gives the light somewhere to stop. The much broader curve of the cheek lets it travel almost uninterrupted to the chin.",
    "A few centimetres below the curl the upper eyelid needs a much shallower line. A deep cut there would leave a permanent dark rim across the eye and change the expression of the whole face.",
    "The photograph records a single arrangement of light. The sculptor had to allow for the possibility that the head would be seen beside a window, in shadow or lit from the other side.",
    "As the light changes direction, the shadow on the cheek will move. The narrow hollow under the hair is likely to stay dark. That contrast is our best clue to how deeply the sculptor cut the curl."
  ], "discover/43_22", "Follow a painter’s curls down to his collar", 7],
  ["43_24", "What has caught the baby’s attention?", "A little bird has got closer to the child’s face than anyone else.", [
    "The child tilts his head towards a bird. Its pale breast stands out against the dark blue cloth just above his bent arm, and its beak points towards his cheek.",
    "The bird is a siskin. Its body fits into the gap between the child’s shoulder and his mother’s cloak. Even its tail follows the upward sweep of the blue fabric.",
    "A bird at rest can take flight at any moment. That makes us unusually aware of how still the child is holding his arm. A movement small enough to escape our notice could send the siskin away.",
    "Dürer has given a familiar gesture of affection a duration. We can imagine how long the child might keep his cheek close before curiosity gets the better of him.",
    "The child holds a round pale object in his raised hand on the left. On the right he draws his other hand in close to his cheek, leaving a perch along his forearm.",
    "Above Mary’s head two angels hold a crown. Below it, the child seems absorbed in the little bird perched beside his cheek."
  ], "discover/1_2", "Watch a baby reach for his mother’s veil", 7]
]
