// Artwork key, question, prompt, paragraphs, onward route, link text, theme index.
const discoveryReadings = [
  ["12_1", "Who let the dog in?", "Begin at the bottom of the picture. How would you get from here to the couple without treading on anything?", [
    "The first person to meet your eye in this room may well be the dog. For a creature so often called upon to stand for fidelity, it does a very good job of getting underfoot.",
    "A pair of discarded pattens, the wooden overshoes on the left, narrows your route still further. Beyond them the boards of the floor run invitingly towards the wall. You can see where to go. You just have to pick your way in.",
    "There is a small historical joke here. Examination beneath the surface shows that both dog and footwear came late in the painting. For much of its making, the way in was clear.",
    "Look up at the round mirror. Somebody appears to have got as far as the doorway. How many visitors has Van Eyck allowed into this room?"
  ], "discover/48_1", "Find out who else is standing outside", 0],
  ["12_3", "How wide is a face?", "Compare Margaret’s face at eye level with the distance between the outer edges of the white linen.", [
    "The curious thing about the two great wings of linen is how little of them you would need to move to change Margaret’s expression.",
    "On the left, the white edge runs close to her cheek. On the other side there is room for a sweep of hair, an ear almost lost in shadow and a strip of darkness. Try following the two sides down together. They reach the red dress at quite different heights.",
    "The cloth has done some of the work we usually expect of a nose. It tells us which way the head has turned. The little folds across the top even give us a rough measure of the curve of her forehead.",
    "Cover the headdress with your hands. Does Margaret seem quite so directly engaged with you now?"
  ], "discover/47_1", "See how a pin holds another headdress together", 0],
  ["47_1", "What holds all that linen up?", "Enlarge the white cloth just above the woman’s forehead. Look for marks too small to be folds.", [
    "A portrait sitting might reasonably begin with a mirror. It would be interesting to know how many pins this one required.",
    "Start near the crown of the head and look for a short dark stroke with a tiny point of light. Nearby, the cloth changes direction. Once you have found one fastening, the extraordinary structure around the face begins to look like something you might be able to take apart.",
    "There is a complication. One length of white passes in front of another length of almost precisely the same white. The narrow shadow between them has to tell you which to lift first.",
    "Try tracing one continuous piece from the top of the head down to the shoulder. At what point would you need to ask the sitter to turn round?"
  ], "discover/12_3", "Try a much wider arrangement of linen", 0],
  ["48_2", "Is there a fly on your screen?", "Find the insect at the bottom of the portrait. Decide which side of the frame it occupies.", [
    "There is a perfectly good reason to leave a little space beneath a portrait. You might want to sign it. Petrus Christus has found a second use for the ledge.",
    "A fly has settled there. Its feet meet a strip of wood which seems to belong to the frame. The man, meanwhile, sits well behind that strip, in a little volume of warm red air. Follow the change in colour as you approach the corner behind his head.",
    "Now put a fingertip over the insect. The ledge still separates you from the sitter. What you lose is a wonderfully persuasive demonstration that something on your side of the picture could land on it.",
    "Would the trick work quite as well if the fly were sitting on the man’s nose?"
  ], "discover/44_1", "Find a much larger intrusion in Holbein’s portrait", 0],
  ["50_1", "Who is the flower for?", "Find the small red bud. How far would the woman have to reach to hand it to you?", [
    "It takes a surprisingly long time to get to the flower. The headdress alone could occupy most of a first visit. Two enormous patterned lobes rise on either side of a little ornament, with a veil trailing away behind.",
    "Far below this performance a hand has picked up a rosebud. The stem is so fine that the fingers almost meet. Follow them across to the other hand, where four fingertips curl over the bottom of the picture.",
    "The hands give the woman something to do besides submit to our scrutiny. She can lean forward. She can make an offer. There might even be somebody waiting for it.",
    "The familiar nickname, the Ugly Duchess, tells you rather firmly how to look at her. What title would you have given the painting if you had started with the rose?"
  ], "discover/32_7", "Decide what another sitter is offering", 0],
  ["25_2", "What can you learn from the back of a head?", "Follow the red cord behind Giovanna’s hair until it disappears against the dark shelf.", [
    "Giovanna can see very little of what we can see. She looks straight out of the left side of the painting. Behind her, conveniently placed for us, are a book, beads and a small square of writing.",
    "The painter has left a particularly useful patch of darkness between the back of her neck and the lettering. Against it you can follow the smallest irregularities in her hair. A few loose ends would have been enough to spoil the clean sweep of that neck.",
    "The writing wonders whether painting could capture character and spirit as well as appearance. It is a rather pointed question to put behind a woman whose eyes we can never quite catch.",
    "Which part of your account of Giovanna comes from her face, and which from the things arranged behind her?"
  ], "discover/44_3", "Look for a second portrait with a message on the wall", 0],
  ["32_7", "Is this man showing us his collection or putting it away?", "Begin with the small object in Andrea Odoni’s outstretched hand. Could you pick it up easily?", [
    "If you owned a small piece of sculpture and wanted a friend to admire it, you might put it on a table. Andrea Odoni has a table. There would be some difficulty finding a vacant spot.",
    "He holds the little figure towards us instead. A great dark sleeve conducts the eye all the way to his fingers. The other hand comes back to his chest. Try making both gestures at once. It is remarkably difficult to do without seeming to say something about yourself.",
    "Around him the stone bodies have come apart. A head here, a torso there, a pale back disappearing over his shoulder. Only the collector can gather the whole company into a single glance.",
    "Would you feel more welcome in this room if he put the figure down?"
  ], "discover/30_4", "Compare two elbows coming towards you", 0],
  ["44_3", "Can a label belong inside a portrait?", "Look at the small pale rectangle beside Erasmus. Does it sit on the green surface or float in front of it?", [
    "We are used to finding the name of a sitter somewhere beside a painting. Here a little piece of writing has managed to get inside.",
    "Consider the trouble this causes. Until you notice the paper, the green behind Erasmus could go back almost any distance. Once something appears to be attached to it, the green begins to behave like a wall. You can start estimating the space between it and his cap.",
    "His eyes point off towards the left. They come tantalisingly close to giving the impression that he might be reading his own label. Try working out how far he would have to turn his head to see it.",
    "For a scholar so closely associated with the written word, it seems rather unfair that the easiest piece of writing for us to inspect should be behind him."
  ], "discover/25_2", "Read over Giovanna’s shoulder", 0],
  ["43_22", "How straight is the parting in Dürer’s hair?", "Draw an imaginary line from the top of the hair through the nose to the fingers on the coat.", [
    "A ruler would make a good companion for the first few inches of this portrait. The hair parts in the middle, the eyes sit level and the bridge of the nose obligingly carries the line down the face.",
    "The beard makes things more difficult. Its curls begin to wander. By the time you reach the hand, the symmetry has gone altogether. A few long fingers press into a strip of fur on one side of the coat.",
    "Look back up at the two curtains of hair. You can now see how much variation there was even at the beginning. A lock catches the light, doubles back and disappears into its neighbour.",
    "Dürer has supplied two demonstrations of what his hand can do. One is down there on the coat. The other is every hair on his head."
  ], "discover/68_1", "Watch another painter decide where to put her hands", 0],
  ["68_1", "Which of these two portraits came first?", "Find the face taking shape on the little panel at the left. How much work remains to be done?", [
    "Catharina van Hemessen has painted herself at a rather awkward moment. There is enough of a face on the panel for us to recognise the beginnings of a portrait. There is nowhere near enough to occupy the painter for the last time.",
    "Look at the direction of her eyes. The panel stands to one side. She has turned away from it to inspect something directly in front of her. For the moment you have an excellent idea of what it feels like to sit for her.",
    "Now consider the hand holding the brush. To paint that hand in precisely this position she would have had to move it.",
    "The finished portrait gives us a wonderfully clear account of an instant that the painter could never have held still long enough to record."
  ], "discover/73_1", "Find the easel in a musician’s room", 0],
  ["73_1", "How many accomplishments fit into one room?", "Begin at the keyboard. Then look through the opening behind Lavinia Fontana for the tools of another trade.", [
    "There is a small delay between seeing this woman play and discovering that she paints. It lasts about as long as it takes to get from the keyboard to the far end of the room.",
    "Her fingers are poised over the keys. A second woman holds a book behind her. Between them there is enough information to imagine how the music might continue once the sitter turns back to the instrument.",
    "The easel has to make its case from much farther away. Look for the thin legs silhouetted against a lighter patch of wall. You could lose the whole thing under a thumb.",
    "Of course the most substantial evidence of Lavinia Fontana’s other accomplishment has been in front of us all along. She made the portrait."
  ], "discover/68_1", "Move the easel into the foreground", 0],
  ["5_9", "How many walls have gone missing?", "Start in the room with the bed. Can you get to the man on the left without going through a wall?", [
    "For anyone who has ever tried to get a double bed up a staircase, Pietro Lorenzetti has an attractive solution. Take the front of the house off.",
    "There is still a little building work in the way. Two slender uprights divide the painting into three. Follow the bed towards the one on the right. Part of the bed disappears and then, quite obligingly, the pattern on the cover continues on the other side.",
    "The upright on the left is a different matter. The floor changes, the light changes and an old man sits waiting for news of a birth we can already see.",
    "The shape of the frame promises three separate pictures. How many rooms has the painter actually given us?"
  ], "discover/25_1", "Visit a much busier bedroom", 1],
  ["10_7", "Where would you stand in this chapel?", "Follow two long edges of the squares in the ceiling. Extend them until they meet.", [
    "There is a position from which the ceiling of this chapel makes particularly good sense. It would be rather a shame if you had to climb a ladder to get there.",
    "Trace the edges of the coffers, the little recesses cut into the vault. As they go back they get smaller and their long lines approach one another. Carry the lines on down towards the foot of the cross.",
    "The meeting point is remarkably low. The painted architecture rises above the eye of a person standing in the church. It makes a considerable difference to the effort involved in looking up at the crucified figure.",
    "Now go below that level. There is a skeleton stretched out in its own narrow compartment. Which of the two spaces feels nearer to you?"
  ], "discover/28_1", "Try the same experiment in Raphael’s enormous hall", 1],
  ["11_1", "Can you hear two people speaking quietly?", "Compare the inclination of the angel’s head with Mary’s. Then look at the space left between them.", [
    "There is very little furniture to account for here. Mary has a seat. The angel has managed without one. Between them stands a column which, in a larger gathering, would be a nuisance.",
    "Look at the arms. Both figures have folded theirs across their bodies. Even the curves of their backs begin to answer one another as you move your eye from one arch to the next.",
    "Then a considerable difference begins to emerge. Behind the angel there is a garden, a fence and a wonderful commotion of coloured feathers. Behind Mary the wall is almost bare.",
    "Imagine interchanging the two backgrounds. How much of the quiet on Mary’s side belongs to her, and how much has Fra Angelico supplied with a wall?"
  ], "discover/3_1", "Meet an angel whose words are written in gold", 1],
  ["16_5", "Who has been given the best view?", "Find the attendant’s face among the horses and dogs. How much of him can you recover?", [
    "For a portrait of a man looking after a horse, this is a remarkably good portrait of a horse.",
    "Start with the saddlecloth. There is room for the fringe, for the strap round the chest and even for the little ornament hanging from it. By the time you reach the attendant you have seen enough of the equipment to give a saddler a useful account of it.",
    "Now try to explain what the man is doing with his nearer arm. The horse has got in the way. Lower down, a dog makes a further claim on the space available for his legs.",
    "This is a detail of a painted room in Mantua. How would your impression of the household change if you met the animals before you met their owners?"
  ], "discover/23_4", "See a rider take command of the skyline", 1],
  ["22_100", "Who is listening to whom at supper?", "Begin at the right of the table. Find a man whose hands point one way while his face turns the other.", [
    "News goes round a long table at a peculiar speed. The person beside you has heard exactly what you heard, yet the first thing you want to do is ask him what was said.",
    "Look at the three men at the far right. One reaches back towards the middle with both arms while looking at his companions. The gesture carries a question to the end of the table and directs our attention straight back to its source.",
    "Christ has announced that one of the company will betray him. Almost everybody seems to need more space than he had a moment ago.",
    "Now follow the lines of the hangings along the walls. While the guests are busy taking the group apart, the room keeps pointing to the one man who knows the answer."
  ], "discover/25_1", "See how news travels through a bedroom", 1],
  ["28_1", "Why put a staircase in a school?", "Count the people using the steps for anything other than going up or down.", [
    "A broad flight of steps is an expensive way of providing a seat for a man with a sheet of paper. Raphael has found several other uses for it.",
    "One man sprawls right across the route anybody coming down the middle might reasonably expect to take. A second has settled into the business of writing. Elsewhere the difference in height lets us see over one shoulder to the face beyond.",
    "Cover the lower half of the picture up to the top step. The pair of men walking towards us now enjoy a remarkably clear approach. There is even an arch to frame them.",
    "Restore the staircase. The two men still have the middle of the building. How much of the life of the place takes place at their feet?"
  ], "discover/10_7", "Find the meeting point of another vaulted ceiling", 1],
  ["47_2", "How did a visitor get through that window?", "Enlarge the upper left of the middle panel. Follow the fine lines of light into the room.", [
    "An angel has arrived in the house. Given the amount of space occupied by the wings, it is quite easy to overlook the other arrival.",
    "Look high on the left for a tiny figure travelling towards Mary along a set of rays. It carries a cross. The story of the child’s death has found its way into the room at the very moment his birth is announced.",
    "Now consider the couple in the panel on the left. They have come by the more usual route and are still outside the door. The painter has made the passage of a body through glass seem considerably easier than gaining entry to an ordinary house.",
    "Which visitor, if any, has managed to interrupt Mary’s reading?"
  ], "discover/11_1", "Compare a room with almost nothing in it", 1],
  ["43_13", "How do you get past a sleeping lion?", "Work out a route from the front of the room to the writing desk. Mind the slippers.", [
    "Saint Jerome would be quite difficult to disturb. First you have to get past a lion. Then there is the smaller matter of a dog, also asleep. Even the footwear seems to have been left with a view to discouraging callers.",
    "The light gets in easily. Start at the windows on the left and follow the little patches of brightness along the bench and across the floor. You can travel a considerable way towards the desk without encountering a solid object.",
    "Here is a small technical pleasure. Every patch of light in this engraving is a piece of paper that has received very little ink. The sunshine was there before Dürer began.",
    "Look for the brightest patch near Jerome’s head. How would you distinguish daylight from a halo?"
  ], "discover/21_1", "Look for another animal in a tangle of lines", 1],
  ["50_2", "Can you trust a set of scales in a crooked photograph?", "Compare the edge of the table with the bottom of the dark frame around the painting.", [
    "There is a trap here for anybody anxious to establish whether the man with the money is giving good weight. Almost everything in the photograph appears to run uphill.",
    "The frame is a useful witness. Nobody trying to tell a story about dishonest dealing would need to tip the frame as well as the table. Some of the slope belongs to the position from which the photograph was taken.",
    "Consider the woman with the open book. A finger keeps her place while her eyes travel across towards the business of weighing. You can be fairly confident about the direction of her attention even from this angle.",
    "What would you need to see straight on before you were prepared to say which pan was lower?"
  ], "discover/48_1", "Test a second balance in a goldsmith’s shop", 1],
  ["25_1", "Where is the baby?", "Find the woman pouring water. Follow the stream down, then look a little to the left.", [
    "It is quite an achievement to paint the birth of a child on this scale and leave a visitor hunting for the baby.",
    "The staircase is much easier to find. So are the visitors in their splendid dresses, the carved decoration and the great expanse of bed. A row of small figures high up on the wall appears to be having a particularly good time.",
    "Now find the women who are actually doing the work. Their bodies bend towards a point quite low in the room. Follow the vessel, the hands and the fall of water. Between them they make a better signpost than any of the architecture.",
    "Imagine being the last of the visitors to arrive. How many people would have to move before you could congratulate the mother?"
  ], "discover/5_9", "See who waits outside an earlier birth scene", 1],
  ["14_4", "What is that egg hanging from?", "Follow the vertical line from the top of the great shell towards the sleeping child.", [
    "Of all the things you might reasonably suspend above a group of people in armour, an egg must be among the least reassuring.",
    "Look at the shape of the space behind it. A great fluted shell opens out above the figures. Beneath that, the pale oval hangs against a darker recess. There is just enough air around it for you to begin estimating the distance it might fall.",
    "The kneeling man on the right has come equipped with a considerable quantity of metal. His hands, brought together in prayer, are bare. Follow them towards the child stretched across Mary’s lap.",
    "There are several ways of interpreting the egg. Before choosing one, see how many different degrees of protection Piero has managed to fit into the same picture."
  ], "discover/9_1", "Look at another unexpectedly vulnerable body", 1],
  ["1_1", "How quickly can you leave a fishing boat?", "Find the net below the boat. Look for the small shapes that would make it heavy.", [
    "One of the difficulties with being told to follow somebody is that you may have your hands full at the time.",
    "On the shore Christ can spare a hand to make a gesture. He has a firm piece of rock to stand on. Peter and Andrew occupy a narrow boat which already has an impressive tendency to curl up at either end.",
    "Look below the waterline. Duccio has made the sea transparent enough for us to inspect the catch. The little fish give the fishermen something very particular to give up. It would be a pity to let go of that net just now.",
    "Imagine the next few seconds from the point of view of the man who has to bring the boat in on his own."
  ], "discover/28_4", "Join two boats with a single catch", 2],
  ["4_11", "Where does a city get its dinner?", "Begin at the gate on the left. Separate the traffic going out from the traffic coming in.", [
    "The city has come to a very abrupt end. A few inches of wall and a gateway are about all that Ambrogio Lorenzetti has allowed it on this stretch of plaster.",
    "The road, on the other hand, seems to go on for ever. Follow the riders away from the gate. Before long it becomes difficult to tell where the public highway ends and the tracks leading into individual fields begin.",
    "Now make the journey the other way. A load which could easily disappear into the great expanse of cultivated hillside becomes increasingly important as it approaches the narrow entrance.",
    "This countryside formed part of a statement about good government in Siena’s town hall. How much of the argument would survive if you rubbed out the road?"
  ], "discover/4_10", "Follow the road through the city gate", 2],
  ["15_7", "Where have all the animals gone?", "Choose the biggest dog you can find at the front. Look for another of the same colour in the darkness.", [
    "A great many people have turned out for this hunt. They have dressed for the occasion. Even some of the dogs appear to have been chosen for their visibility in poor light.",
    "The forest is about to swallow the lot. Pick a white dog and follow the succession of increasingly small white bodies into the middle of the painting. At some point you have to decide whether a mark is still an animal or a scrap of light.",
    "The trunks offer a more dependable means of measuring distance. Each begins at a slightly different point on the ground. You could almost count the intervals between them.",
    "Now try following a rider all the way in. How far would he get before a tree came between you?"
  ], "discover/42_25", "Follow a hunt on the way home", 2],
  ["16_2", "How long can the sleepers safely stay asleep?", "Find the road coming out of the city. Follow the armed party towards the three men on the ground.", [
    "We have an advantage over the sleeping men. From here we can see round a corner.",
    "High up in the picture a party has come out of the city. The figures are so small that at first you might allow them a considerable time to reach the foreground. Then the road doubles back and the leaders appear uncomfortably close.",
    "Christ, kneeling on the rock, has a different piece of advance information. The little figures in the sky carry objects associated with what is about to happen to him. His companions have missed both warnings.",
    "Mantegna has made the length of a winding road do the work of a clock. If you could wake just one of the sleepers, which would have the clearest view of the danger?"
  ], "discover/22_100", "Go back to the supper before the arrest", 2],
  ["17_13", "How is Venus going to get ashore?", "Ignore the wind for a moment. Find somewhere for Venus to put her next foot.", [
    "A scallop shell has a number of disadvantages as a means of transport. Quite apart from the question of steering, there is the business of getting out.",
    "Follow the ridges from Venus’s feet towards the rim. A little water still separates the shell from the shore. The woman with the flowered cloak is in a position to offer considerable assistance, except that she has both hands occupied.",
    "Now follow the wind. It blows the hair towards the land and gives the cloak a life of its own. The two bodies at the left barely need the sea at all.",
    "Botticelli has arranged a wonderfully sustained moment before somebody has to deal with gravity. Which foot is taking enough of Venus’s weight to let her move the other one?"
  ], "discover/17_14", "See what it takes to wake the god of war", 2],
  ["18_8", "How deserted is this desert?", "Start beside Saint Francis and look for evidence that somebody has made a home here.", [
    "Francis has stepped out of a place he has evidently taken some trouble to make comfortable. There is somewhere to read, a little shelter from the weather and a surprising amount of carpentry.",
    "Carry your eye over the rocks towards the left. The landscape opens out. There are paths, cultivated patches and, in the distance, a substantial settlement. You could walk back into company.",
    "The light makes the opposite journey. It reaches across the intervening ground, catches the edges of the rock and comes to rest on the front of the saint’s habit. Follow the direction in which he has lifted his face.",
    "Try covering the distant buildings. Does solitude seem a more interesting achievement when you can see how easily it could be brought to an end?"
  ], "discover/43_13", "Visit a saint who prefers to work indoors", 2],
  ["21_1", "How many owls can hide in a drawing?", "Find a pair of eyes. Follow the marks around them until you are sure you have the right body.", [
    "It would be useful if Bosch had used one kind of pen stroke for bark and another for feathers. The owls have good reason to be grateful that he didn’t.",
    "Start with a part of the branch you are certain is wood. Follow the little strokes as they gather around a hollow. They begin by telling you which way the surface curves. A little further on, very similar strokes describe the soft edge of a bird.",
    "An eye is a great help. Once you have located one you tend to supply the rest of the head, even where the drawing gets rather economical.",
    "Turn the image upside down for a moment. How much of the boundary between owl and tree was actually supplied by Bosch?"
  ], "discover/43_8", "See where another artist draws the boundary between skin and armour", 2],
  ["22_6", "How little ink does a distant field need?", "Compare the marks at the edge of the nearest rock with the long strokes on the plain.", [
    "Leonardo has an enormous amount of country to get across and a very small supply of paper on which to do it.",
    "Look at the steep bank on the right. The pen keeps having to change its mind. A ledge ends, a clump of vegetation intervenes, another piece of rock starts up at a different angle. Quite short distances take a great many strokes.",
    "Out on the plain a single movement of the hand can cover what looks like half a mile. Leave a little clean paper between two lines and there is room for water, air or a stretch of level ground.",
    "Try reading the picture from the distant fields back towards your feet. Where does the pen first have to slow down?"
  ], "discover/4_11", "Look across a landscape divided into working fields", 2],
  ["29_3", "Did you see the lightning before the people?", "Start with the brightest break in the clouds. Follow the strip of water down through the town.", [
    "There has just been a flash of lightning. A man stands on one bank of the water. A woman feeding a child sits on the other. Neither seems particularly anxious to get under cover.",
    "Look for a way of bringing the two adults together. There is a bridge, but it is a considerable distance behind them. The foreground offers an excellent view across the interval and very little help in negotiating it.",
    "Now cover the sky. You still have the problem of explaining the relationship between these people. What you lose is the expectation that something quite definite is about to happen.",
    "Of all the questions raised by Giorgione’s painting, the one with the shortest possible answer may be the most compelling. How long until the thunder?"
  ], "discover/16_2", "Find another danger on its way from a city", 2],
  ["42_25", "Would you walk home with these dogs?", "Start at the back of the pack. Compare the height of the tails with the angle of the hill.", [
    "The people on the ice seem to be having a splendid time. It is worth working out how much further the dogs have to go before they can join them.",
    "Follow the nearest dark tree down to its roots. Follow the next trunk, and the next. The ground falls away so quickly that the roofs begin to appear under your feet. What looked like a short distance across the picture has acquired a considerable drop.",
    "On the ice a few dark strokes are enough to set somebody sliding. Up here every leg has to be lifted out of the snow and put down again. Look at the space between the feet of the last few dogs.",
    "Which journey would you rather make, the one across the ice or the one to get there?"
  ], "discover/42_1", "Spend a summer lunchtime on the ground", 2],
  ["49_1", "Can the same family be in two places at once?", "Look past the resting mother and child towards the track between the trees.", [
    "Some distance behind the seated woman a small company is making its way through the trees. Find the donkey first. Its lowered head makes a useful landmark among all those branches.",
    "The travellers belong to the story of the flight into Egypt. So do the mother and child in front of us. One of the advantages of telling a story in a landscape is that you can use the same piece of ground to separate two moments in a journey.",
    "Notice the blue cloth spread out at the front. It takes up a good deal of space, as things tend to do when you have finally stopped travelling.",
    "If you started with the little figures on the road, would you read the rest as a memory or as something to look forward to?"
  ], "discover/19_4", "Find one person many times in the same town", 2],
  ["3_1", "How far can a voice travel in gold?", "Follow the lettering from the angel’s mouth. Which part of Mary is it aimed at?", [
    "There is something peculiar about being able to see a sound. Gabriel has barely got his mouth open and already the words of his greeting stretch halfway across the panel.",
    "Try reading them as a line drawn on the gold. The stem in the vase goes straight up. The branch in the angel’s hand leans a little. The words alone take the short cut across to Mary.",
    "She has a quite different piece of writing in her possession. A finger keeps her place in the book as she draws the cloth up about her face. You could pick up the interrupted reading again at precisely the right word.",
    "What would it take to get her reading again? The whole exchange has taken less time than it takes to lose your page."
  ], "discover/17_18", "See what happens when hands carry the message", 3],
  ["2_6", "Why give the traitor so much yellow?", "Cover the two central heads. See how much of the arrest you can still follow.", [
    "The largest unbroken patch of colour in the crowd belongs to Judas. It swells out behind him, hangs in a great curve and comes up again on the far side of Christ.",
    "An embrace usually gives us two arms to look at. Here the cloak does the work of both. For a moment it is quite hard to tell where the man inside it ends and the man he has caught begins.",
    "Up above them nearly every stick, flame and blade has a small allowance of night sky around it. There is plenty of room for a weapon.",
    "Uncover the faces. In that crush Giotto has managed to reserve a sliver of space for two men to look straight at one another. The kiss will close it."
  ], "discover/13_1", "Watch blue cloth describe a falling body", 3],
  ["2_7", "What can a mourner do with the sky?", "Compare the hands nearest the dead man with the wings above him.", [
    "Down on the ground there are practical things to do. Somebody must take the weight of the head. Somebody else has hold of the feet. Two figures with their backs to us have folded themselves into the space that remains.",
    "Now try to put one of the angels into that group. One hurtles head first, another flings out both arms, another has twisted almost round on itself. Where would you set it down?",
    "There is one human figure who comes close. Above the bent heads a man throws his arms back so far that the sleeves could almost lift him.",
    "The long bare ridge leads downhill towards Christ. Follow it back up again and you come to a tree with hardly a twig to spare. Even up here there is nowhere to land."
  ], "discover/2_6", "Return to the same faces on the night of the arrest", 3],
  ["10_5", "Why are Adam and Eve leaving twice?", "Pick one ankle and find its twin across the dividing line.", [
    "At first the four figures make quite a convincing procession. Then you notice the second doorway. The photograph puts two states of the same fresco side by side, either side of a restoration.",
    "The clumps of leaves are an unusually easy difference to spot. Added to cover the naked bodies, they have disappeared from the cleaned version. Spend a moment on the shadows as well.",
    "Look how firmly a foot meets its own patch of darkness on the ground. You could put a finger on the point where the toes will leave it. Now look at the angel overhead, suspended in a great rush of red.",
    "Of the punishments you might imagine for the loss of paradise, Masaccio has made a remarkably persuasive case for having to walk the whole way."
  ], "discover/27_4", "See Adam before he can stand", 3],
  ["13_1", "Who will catch the second body?", "Pair the pale hanging hand in the middle with the one just below it.", [
    "It takes a while to discover that the man in red at the left has a job as urgent as that of the men lowering Christ. Mary has fainted. Her head is already a long way below his shoulder.",
    "Follow the folds of blue along the bottom of the panel. They carry you out to the right beneath her son, almost as far as the shins of the man supporting his legs.",
    "Now make the return journey along the naked body. A bend at the knees, a hollow at the waist, the head fallen over to one side. You have just made much the same trip twice.",
    "Rogier gives the two bodies different weights. Look how many handfuls of heavy blue stuff have to come up with Mary."
  ], "discover/2_7", "See the work of mourning once everyone is on the ground", 3],
  ["17_14", "What could possibly wake the god of war?", "Find the opening of the shell and the nearest ear.", [
    "One small satyr has got inside a piece of armour. Another has acquired a helmet so big that seeing where he is going must be a problem. Between them the children have turned military equipment into an excellent afternoon’s entertainment.",
    "The long lance takes a little more organisation. Follow its progress over the sleepers’ territory and see how awkward it would be for Mars to sit up suddenly.",
    "Venus is wide awake. Even the little gold fittings on her dress are in good order. A loose fold of white cloth is about all that preserves her companion’s dignity.",
    "Now imagine the noise from that shell. Botticelli leaves us with a lovely uncertainty. Has the little creature still to blow, or has it been trying for quite some time?"
  ], "discover/27_5", "Meet another reader capable of ignoring a commotion", 3],
  ["17_18", "Will those two hands ever meet?", "Run a finger along a floor tile towards the gap between the fingertips.", [
    "The room has been laid out with the precision of a board game. You could count how many squares the visitor has crossed and make a fair guess at how many more would bring him level with Mary.",
    "Above the floor the rules seem to have changed. The angel’s sleeve billows backwards. Mary’s body bends so far over that her head has almost left the protection of the lectern.",
    "Try deciding which way her nearest hand is moving. Palm towards Gabriel, it could stop him in his tracks. Follow the line down from her shoulder and it seems to be reaching to help him up.",
    "Through the open doorway a single slender tree stands beautifully upright. It makes a useful measure of just how far the two figures have tipped."
  ], "discover/3_1", "Hear the same greeting written across gold", 3],
  ["27_4", "Which finger is doing the work?", "Try holding your own wrist in Adam’s position for ten seconds.", [
    "The famous interval between the fingertips is small enough to obscure with a crumb. Cover it and there is still quite a discrepancy between the two sides of the picture.",
    "On the left a knee props up an arm. The wrist gives way altogether. Even the fingers that curl back towards the palm look as though gravity has arranged them.",
    "Coming in from the right is an arm with a whole travelling company behind it. Heads, knees and feet press against the limits of the flying cloak. There is scarcely room for anyone else to get aboard.",
    "Uncover the gap and try making Adam’s gesture again. To complete the circuit he need only straighten a finger. How much of the business of being alive has Michelangelo already allowed him?"
  ], "discover/17_18", "Measure another gap between two hands", 3],
  ["27_5", "How close is too close to a book?", "Compare the distance from page to nose with the length of the reader’s forearm.", [
    "The Persian Sibyl has found a solution familiar to anyone who has ever left their spectacles in another room. She has brought the book up almost to the end of her nose.",
    "Consider the trouble involved. A very substantial body has swung sideways on the seat. A foot braces against the support below. Great quantities of green and pink cloth have had to follow the turn.",
    "From our station far below the ceiling we get a splendid view of the back of her head. The page that commands all this attention is angled almost entirely out of sight.",
    "There is writing provided for us too. Look down at the neat block capitals beneath the seat. We get to know who the reader is. She gets to know the future."
  ], "discover/12_3", "Examine another face at very close quarters", 3],
  ["28_4", "How deep is a woven lake?", "Look below the boats for the second set of legs, arms and clothes.", [
    "The birds have a considerable advantage over us. Standing in the shallows they have a clear view of the catch, and a very good chance of getting something out of it.",
    "Let your eye drift from their feet towards the boats. Long streaks of broken colour hang from the hulls. Here and there a scrap of clothing seems to have come loose and floated away.",
    "This is a tapestry. The shimmering bits of reflected light and the solid knees of the fishermen alike had to be worked out in coloured thread. Think of the decisions involved in making a perfectly good outline come apart.",
    "At the bottom a broad ornamental border gives the water a firm edge. Imagine the effect of a draught catching the hanging there."
  ], "discover/42_25", "Look for other lives along a water’s edge", 3],
  ["157_1", "How do you divide a cloak on horseback?", "Find the sword and work out who is keeping the cloth taut.", [
    "There is very little room underfoot here. Two bare feet and three hooves have to find places on a narrow strip of earth high above a distant town.",
    "Martin means to give the man half his cloak. It sounds simple enough until you consider the things a mounted man already has to do with his hands.",
    "Follow the green fabric from the rider down towards the naked figure. The man who will receive the gift is close enough to help with the cutting. His head comes almost level with the rider’s elbow.",
    "The horse has picked this moment to lift a foreleg. For all the lovely stillness of Martin’s face, I should be very glad to see that hoof safely down again."
  ], "discover/10_5", "Follow two other bare feet across difficult ground", 3],
  ["7_1", "How big is that roof, really?", "Borrow an ordinary house from the foreground and try putting it on the cathedral.", [
    "There is a trap in this view of Florence. The little red roofs nearest us look quite capable of supplying a few tiles for the great red roof on the skyline. But how far away is the cathedral?",
    "Find the round windows just below the dome. Even at this distance each looks comfortably large enough to swallow a window from a house across the street. Look for a house alongside the cathedral and try the comparison again.",
    "The white ribs make another useful ruler. Down at the springing of the vault they are streets apart. At the top they appear to meet.",
    "And what sits on that apparently minute point? An entire little building, with openings, a roof and a ball of its own."
  ], "discover/26_1", "Walk up to a dome you could almost embrace", 4],
  ["6_14", "What colour is a stone tear?", "Follow the trace of blue up the folded sleeve towards the angel’s face.", [
    "An angel with a perfectly serviceable pair of wings has run into a very human difficulty. To get a hand to an eye you have to bring the whole cumbersome sleeve along with it.",
    "Look inside the fold. A streak of blue survives there, surprisingly bright against the worn surface. Imagine that colour spread over a much larger area and see what happens to the face above it.",
    "The feathers are still individually legible. You could spend quite a while tracing their regular overlapping edges. Around the eye the distinction between cheek, fingers and cloth is much harder to make.",
    "We are very close in this photograph. From well below, that great diagonal of gathered fabric could have told you what was happening before you could see a single finger."
  ], "discover/142_2", "Find the grief hidden inside a hood", 4],
  ["8_8", "Can a shout stop a knife?", "Measure the air between the flying messenger and Abraham’s arm.", [
    "Start with the donkey. Its companions have been left on the wrong side of a great diagonal spur of rock. To find out what their master is doing they would have to clamber round the obstruction.",
    "We can see both sides at once. On the right Isaac kneels on a splendidly decorated altar, his chest turned out into the light. Above him his father has the knife ready.",
    "An angel has made it into the top corner of the bronze. Look closely at the end of the outstretched arm. There is still a journey to make if the angel intends to seize the weapon.",
    "Ghiberti and Brunelleschi had the same awkward outline to fill in the competition for the Florentine baptistery doors. Compare what each thought necessary to save a boy’s life."
  ], "discover/7_4", "Compare Brunelleschi’s entry in the same competition", 4],
  ["9_1", "What is David wearing on his feet?", "Begin with the hat. Travel down to the boots and count the garments in between.", [
    "A hat and a splendid pair of boots make a very odd outfit for combat. The more carefully you inspect the ornament on them the stranger the long stretch of bare skin between them becomes.",
    "The other combatant has come much better prepared. Look down at the helmet on the ground. There is still a head inside it.",
    "One of the pleasures of bronze here is the ease with which it changes allegiance. The same gleam runs along the enormous sword, over the soft swell of a hip and into the elaborate feathers at David’s feet.",
    "Try standing with your weight on one leg and the other knee bent like that. It is a pose you might comfortably hold for a conversation about the battle afterwards."
  ], "discover/23_4", "Compare the equipment of a professional soldier", 4],
  ["23_4", "Who turns first, horse or rider?", "Compare the direction of the horse’s nose with that of the man’s chin.", [
    "The easiest way to bring this horse to a halt is to look at the wall. Row after row of bricks goes steadily across behind it. Against those horizontals even a small change in the angle of a hoof becomes conspicuous.",
    "The raised leg has folded into a tight corner. The other front leg takes the strain. Imagine how much metal is up there above that narrow ankle.",
    "Now look at the rider’s legs. He has pushed hard into the stirrups and lifted his chest. His head turns with an independence that seems almost a challenge to the animal beneath him.",
    "The photograph gives the commander a wonderfully permanent reviewing stand. Anyone walking past below would have to do the moving for him."
  ], "discover/157_1", "Watch a rider bring his horse alongside a beggar", 4],
  ["26_1", "Where is the corner of a round temple?", "Choose a gap between two columns and compare it with the next one round.", [
    "The building offers you a front door, a short flight of steps and every encouragement to approach in a straight line. Then the columns begin to lead you round the side.",
    "Count the intervals you can actually see through. Towards the edges the shafts seem to crowd together until it would be hard to slip a hand between them.",
    "Upstairs the little posts of the balustrade repeat the trick in miniature. You can follow them much further round because the bright band of stone beneath them keeps the curve in view.",
    "Now look at the fragment of neighbouring building caught at the right of the photograph. Its straight edge brings you up short. How far back could you really step to take in the whole circle?"
  ], "discover/165_4", "See what happens when columns have knees", 4],
  ["142_2", "Which way is the funeral going?", "Look at the nose, then at the toes emerging from the hem.", [
    "The head has turned far enough to show us a fine profile. If the rest of the company were to follow that nose we should have a very good idea where the procession was heading.",
    "Lower down the evidence grows less reliable. A pair of hands meets in front of the body. Folds hang almost straight to the floor and gather in a small heap round the feet.",
    "Try to turn your own head that far inside a hood. Some of the cloth must come along for the ride. Look at the ridges drawn across the shoulders.",
    "In isolation this little figure has acquired quite a suspenseful life. Somebody ahead may have called out. Somebody behind may be having trouble keeping up."
  ], "discover/6_14", "Look for an angel reaching up to dry an eye", 4],
  ["165_4", "Can you carry a balcony on one hip?", "Look along the four women’s heads, then along the line of their knees.", [
    "A musician walking across the gallery above these women would reasonably expect a level floor. As far as the blocks on their heads are concerned the four supports agree to a fraction.",
    "Below the blocks each has her own ideas about standing still. A knee comes forward under the cloth. A hip moves sideways to take the weight. The folds fall into quite different channels.",
    "Cover the upper strip of architecture and you might be looking at four people who have been waiting rather a long time for a door to open.",
    "There is a useful scale tucked into the photograph. Find the people in the bright doorway behind them. Imagine stepping out beside one of those immense stone skirts just as the music starts overhead."
  ], "discover/9_1", "Try David’s way of standing at ease", 4],
  ["167_2", "How much wall does a window need?", "Choose one upright strip of stone and trace it from the grass to the roof.", [
    "Hardwick Hall makes an excellent counting exercise until you come to decide what counts as one window. Is it a single little pane, a rectangle between stone bars or the whole glittering expanse across a room?",
    "Start again on the ground floor. There is quite a bit of solid masonry down here. As you climb, the strips of glass get taller and the stone seems to have more and more work to do.",
    "At the very top even the silhouette has holes in it. Against the sky you can pick out the initials of Elizabeth Shrewsbury, the formidable Bess of Hardwick.",
    "Imagine arriving across that lawn after dark with a light moving behind the glass. How long could you follow somebody walking the length of an upstairs room?"
  ], "discover/7_1", "Measure Florence in windows and rooftops", 4],
  ["173_2", "Why give Prudence a mirror?", "Find the small round object inside the much larger circle of fruit.", [
    "An arm lifts a pale disc against the blue. Set inside a round frame of its own, it looks a little like a working model of the whole relief.",
    "The woman is Prudence. A mirror gives her the opportunity to examine herself before taking a decision. Her other companion, a green snake, might give most of us excellent reason to think twice.",
    "Follow its curves down across the white drapery. For a moment the green seems to have escaped from the wreath, where leaves and fruit jostle one another all the way round the rim.",
    "Glazed terracotta has a particular advantage in a picture about looking into a polished surface. Watch for the little points of light on the fruit. Almost everything here can give back a glint."
  ], "discover/50_2", "Look for a reflection on a money changer’s table", 4],
  ["27_2", "How large a lap would hold a grown man?", "Estimate where Mary’s knees must be under the folds of stone.", [
    "Begin with the two heads. The scale of the faces makes it quite easy to accept these people as a mother and her adult son. Keep those proportions in mind as you work your way down.",
    "By the time you reach the knees Mary seems to have acquired room for an extraordinary breadth of drapery. One great ridge of marble after another comes forward to meet us.",
    "All this extra room has a use. A grown body can lie across her almost as securely as a child. One arm is even free to turn an open palm towards us.",
    "Look back at the hand tucked under Christ’s arm. The fingers press into the flesh. In that one small patch of yielding stone the full weight comes back."
  ], "discover/13_1", "See how many people it takes to lower this body", 4],
  ["135_3", "How would you pick this up?", "Choose one chain on the floor and see whether you can follow it all the way back.", [
    "Incense goes inside. The smoke comes out through the elaborate openwork above. The long chains allow the person swinging the censer to keep a sensible distance from the heat.",
    "That is the theory. Looking at the heap of loops in the foreground I should want a quiet minute to sort things out before the service began.",
    "Try following just one link. At the point where it passes through its neighbour a fraction of the outline disappears. Schongauer has had to keep track of an extraordinary number of these little interruptions to give us such a convincing tangle.",
    "Go back to the top and imagine all the chains pulled tight. How much of the small Gothic building in the middle would you still be able to see?"
  ], "discover/43_8", "See another print turn ink into metal", 5],
  ["141_4", "Could you sail to a place that doesn’t exist?", "Pick a ship and choose a safe route into the island.", [
    "There is a good deal here to reassure a nervous passenger. Other ships have made the voyage. There are substantial settlements on the higher ground and people down by the shore who might be persuaded to give directions.",
    "Try drawing up a timetable. How long will the walk from the landing place to the first town take? The nearer sails are almost as tall as distant hills. Somewhere between the two the scale has slipped away.",
    "This woodcut offered readers of Thomas More’s Utopia a view of an invented island. It gives a surprisingly satisfying answer to the question of what the place looks like.",
    "The little conference in the foreground is worth a second glance. Which would convince you more, a map or somebody who said he’d been there?"
  ], "discover/4_11", "Trace the traffic into a city with real gates", 5],
  ["146_1", "Who needs the spectacles now?", "Find both lenses and decide which side of them you are on.", [
    "Simon Bening has caught himself at an awkward moment for a man who makes very small pictures. He has taken his spectacles off and is looking straight out at us.",
    "Beyond his shoulder a window lets in the light. Over to the right a page stands at an angle to catch it. You can almost work out where to put your chair to get on with the job.",
    "The two small rims in his hand give us a measure of the delicacy of the work. Imagine painting the edge of a lens fine enough to let the things behind it remain visible.",
    "On a screen it is easy to make this portrait comfortably large. Shrink it back down until the rims start to go. Who needs help seeing whom now?"
  ], "discover/27_5", "Watch a reader try another solution to small print", 5],
  ["147_1", "Why stop a prayer after two words?", "Read the little inscription at the bottom right and see where your eye goes next.", [
    "The meeting seems to have reached a very satisfactory conclusion. Two women have come from opposite directions. Their hands join, the red and blue cloaks come together, the path disappears beneath their feet.",
    "Now read the gold capitals below them. Deus in. Even with very little Latin you may feel a certain impatience to know what comes after that preposition.",
    "The picture belongs to a book of hours. Those few letters are enough to set a familiar prayer going in a reader’s head. For somebody coming upon the page in a museum they make a rather baffling caption.",
    "Try following the path back towards the buildings. A meeting that fills almost the entire width of the foreground has left a whole journey behind it."
  ], "discover/194_1", "Find another interruption at the foot of a page", 5],
  ["149_2", "Has the portrait disappeared?", "Give your eyes time to adjust to the pale disc. Can you make out a hood?", [
    "You have been given the back. For a moment the most conspicuous features of this portrait are a scattering of brown dots and the darkening round the edge.",
    "There is a face on the other side. Once you know that, the temptation to make every pale mark do duty for an eye or a cheek is almost irresistible. Look for the larger difference between the light of the face and the darkness of the headdress.",
    "Even the apparently uninteresting paper has a history. A conservator identified it as an early addition to the support. We are looking at somebody’s care for a picture as well as the picture itself.",
    "Turn the miniature over using the link below. Which of the marks you thought you recognised actually belonged to the sitter?"
  ], "discover/150_1", "Turn to a miniature with its colours facing you", 5],
  ["150_1", "How much room does a queen need?", "Cover the flower beside Elizabeth’s head and watch the outline change.", [
    "A tiny red interruption in the blue does quite a lot for this portrait. Without the flower the head sits tidily between two nearly matching shoulders. Put it back and the whole arrangement leans a little to one side.",
    "Follow the bright points down from the hair to the throat. By the time you reach the bodice there is scarcely a patch of darkness that somebody has failed to decorate.",
    "The face enjoys an extraordinary amount of peace in the middle of all this. A few touches for the eyes and mouth are enough to hold our attention.",
    "The miniature used to be attributed to Levina Teerlinc. There is a useful distinction here between recognising a queen by her appearance and recognising a painter by a few minute strokes."
  ], "discover/155_2", "See how a painter fills the same circular space", 5],
  ["155_2", "Where can a painter sign a circle?", "Read round the head from one shoulder to the other.", [
    "A rectangular portrait usually leaves a painter four corners in which to tuck a name. Jean Fouquet has managed to lose all four and still give his lettering a very good seat.",
    "The name comes in two instalments. On one side the letters climb away from a shoulder. On the other a great looping capital sets them going again. The face occupies the pause in the middle.",
    "Look at the little lights round the eyes. The gold that makes a stroke of handwriting so conspicuous against the dark can also suggest the slightest swelling of an eyelid.",
    "This small enamel once belonged to the frame of a much larger work. Imagine finding the maker looking out from the very place you would normally stop looking for pictures."
  ], "discover/146_1", "Look another miniature painter in the eye", 5],
  ["43_31", "How many ways can you draw an A?", "Compare the feet of the three finished letters with the one inside the square.", [
    "Try writing a capital A before you look closely. Two strokes to make a tent and a third to keep the sides apart will probably do the job.",
    "Now inspect the scaffold Dürer has erected round his version. A square settles the height and width. Curves work out how the strokes are to meet the ground. One leg carries considerably more ink than the other.",
    "The finished letters seem remarkably free to disagree with one another after all that preparation. Look at the little bit of white enclosed above each crossbar. Which looks most generous?",
    "At the top of the page hundreds of smaller letters are getting on with the business of explaining things. How many of their individual shapes did you notice on the way in?"
  ], "discover/43_11", "Find a pair of compasses taking the afternoon off", 5],
  ["43_11", "What is stopping work here?", "Choose a tool on the ground. Who could reach it without getting up?", [
    "There is enough equipment here to make a very promising start on a building. A ladder is already up. A great block has been cut to an exceedingly complicated shape. Somebody has even brought a bell.",
    "The largest figure has a pair of compasses to hand. Try extending the points down to the page. The hand seems to have lost interest halfway through the operation.",
    "A much smaller figure nearby is busy with a tablet. Below, a dog has made the sensible decision to curl up and wait. Each has found a different use for the same stretch of time.",
    "Look out across the water. Something astonishing is happening in the sky. How large an event would it take to get that chin off that hand?"
  ], "discover/135_3", "Follow a working engraver through a tangle of chain", 5],
  ["44_7", "Where is the weak spot in a suit of armour?", "Look on the ground between the two fighters for a very small piece of equipment.", [
    "The knight has dressed for an opponent much like himself. There is a separate piece of metal for practically every part of him that might bend, twist or get in the way of a weapon.",
    "His adversary has turned up in bones. Set a row of ribs against the ridges of the armour and the two figures start to look disconcertingly well matched.",
    "Down among their feet an hourglass has fallen on its side. Think what happens to the sand when the two little compartments are level. You could wait a very long time for the last grain to get through.",
    "Holbein has managed to put an ending into the woodcut even while the fighters are still vigorously disputing the outcome."
  ], "discover/137_1", "See Death catch two people in broad daylight", 5],
  ["137_1", "Why is nobody coming to help?", "Look down the street past the wing. Find the nearest potential witness.", [
    "A shout ought to carry very well in a street like this. Hard walls face one another across a narrow passage. There are openings at several levels and an excellent view down from above.",
    "Yet the terrible business at the foot of the print seems to have attracted no audience at all. A young man lies on the ground. A woman is trying to get away. Death has arrived with wings to spare.",
    "Look for the lightest patches on the masonry. Burgkmair can make a ledge catch the sun simply by leaving a shape of pale paper among the printed tones.",
    "The same daylight reaches the people below. There is something especially disagreeable about the idea that this could happen on such a fine day."
  ], "discover/44_7", "Watch a knight take on the same enemy", 5],
  ["4_10", "Who has time to dance in a working city?", "Start at street level and find somebody whose job requires a head for heights.", [
    "If you were trying to get a laden animal across town you might have strong views about people forming a dance in the middle of the street. There is precious little room to pass as it is.",
    "Look into the openings behind the dancers. The people working in the shops have the street for an audience. Above them the fronts of the houses climb in steps towards the skyline.",
    "There are people at work up there too. The builders have a view across the roofs that we can only guess at from below.",
    "Lorenzetti had to show what good government might look like when you went out in the morning. There is a nice extravagance in spending so much of the available street on a dance."
  ], "discover/4_11", "Follow the road out through the city gate", 6],
  ["15_4", "How short can a knight become?", "Find the fallen soldier whose feet are much easier to see than his face.", [
    "Somebody has been extraordinarily tidy about the wreckage of this battle. Broken shafts lie at carefully differing angles on the pink ground. Extend a few of them in your imagination and see where they would meet.",
    "Among the pieces is a whole man in armour. He lies along the direction in which we are looking. The considerable distance from his heels to his head has shrunk to a very modest patch of paint.",
    "Compare his allowance of space with that of the commander on the white horse. The magnificent headgear alone makes a respectable showing against the fallen man.",
    "We tend to speak of perspective as a way of making space. Here Uccello has used it to take almost all of somebody’s space away."
  ], "discover/43_6", "Try counting legs in another cavalry charge", 6],
  ["19_4", "How many times can one man enter a city?", "Find a familiar figure, then search the next courtyard for him again.", [
    "The difficulty with using this as a street map is the number of exceptionally interesting things happening just behind walls. Fortunately several of the buildings have opened up to give us a view inside.",
    "Begin at the upper left where a procession approaches the town. Follow Christ as far as you can. When the trail goes cold, try looking for him somewhere he could only have reached later.",
    "One visit to Jerusalem has supplied Memling with enough episodes to keep a whole city occupied simultaneously. A doorway can get you from one hour of the story into the next.",
    "Now find the two people kneeling near the lower corners. They have secured places outside the traffic. Which of them has the better view of what goes on inside?"
  ], "discover/49_1", "Follow a family through successive moments in a landscape", 6],
  ["20_4", "Who is small enough to come near the baby?", "Compare a child on a side panel with an angel in the middle.", [
    "Take attendance from the outside in. Adults kneel with their children. Behind them stand figures so tall that you might reasonably wonder whether the families are further away than they first appeared.",
    "At the joins between the panels the landscape encourages you to carry on looking across. The people make it quite difficult to keep a single reliable measure of height.",
    "In the middle, a party of very small angels has secured some of the best places around the newborn child. The shepherds crowding in behind look enormous by comparison.",
    "Now get down as near as possible to the ground in front. Two containers of flowers have been given a prominence most of the human visitors can only envy. How close does that put you to the child?"
  ], "discover/20_5", "Get down to the level of the flowers", 6],
  ["17_12", "Where does a breath become a flower?", "Begin at the blue cheeks on the right. Follow the air towards the nearest mouth.", [
    "The wind has come into the garden sideways. His cheeks are full, the trees give way and the woman he catches turns her head back towards him even as her feet take her away.",
    "Look very closely at her lips. A little trail of flowers comes out. Follow it towards the next woman and you run into what seems to be an entire meadow sewn into a dress.",
    "In the story of Chloris and Flora these two women can be read as successive appearances of one person. Botticelli lets the flowers make the crossing between them.",
    "Over on the left three women have linked hands to dance. After that uncomfortable grip on the right it is worth taking a moment to see how lightly their fingers touch."
  ], "discover/17_13", "Watch another gust blow Venus towards the shore", 6],
  ["21_3", "How do you get off this merry-go-round?", "Choose a rider beside the central pool and find a way out of the circuit.", [
    "From a distance the middle of the garden looks quite well organised. A ring of riders circles a pool. The water stays inside its banks. Traffic appears to be flowing freely.",
    "Move closer and try to allocate a sensible number of passengers to each animal. Even deciding which creatures ought to be saddled in the first place will keep you busy for a while.",
    "Below the procession the fruit has got out of hand. A berry that would normally disappear into a mouth can occupy several people. Birds have acquired a similar advantage over their human neighbours.",
    "Pull back until you can see all three panels again. How quickly the tidy pattern returns. At what distance did you first notice what was happening on the right?"
  ], "discover/42_1", "Find a place to lie down after the festivities", 6],
  ["24_1", "Why leave the best part of the square empty?", "Find the keys, then follow the paving straight back towards the door.", [
    "A great many distinguished guests have come to witness the handing over of the keys. Almost all of them have agreed to stand in a single strip along the front of the square.",
    "Behind them is enough good paving for a parade. Its lines lead so insistently towards the central building that it takes an effort to stop halfway and see what the smaller people are up to.",
    "Several are moving at speed. Arms are raised and legs are spread well apart. Something considerably less dignified than the ceremony in front appears to be going on.",
    "Return to the kneeling Peter. In that much space Perugino can give a small object suspended between two hands a wonderfully obvious destination. The door is waiting for it."
  ], "discover/28_1", "Watch a later crowd take possession of the steps", 6],
  ["42_26", "Where would you join the queue in Bethlehem?", "Find the crowd pressed against a building on the left. Who has yet to reach it?", [
    "There is snow on the roofs, a good deal of traffic on the ice and a queue at what looks like the busiest opening in the village. A newcomer could probably work out where to register by following everyone else.",
    "The title promises Bethlehem. Look for a woman in blue riding a donkey, accompanied by a man with a conspicuous saw. Bruegel gives them very little help in the way of a clear approach.",
    "Children have found much more entertaining uses for the weather. For them the frozen water opens up a whole extra stretch of village.",
    "Try finding the travellers again after a minute on the ice. How readily an event that supplies a painting with its name can disappear into the ordinary business of getting through winter."
  ], "discover/42_25", "Take the long way home through another snowy village", 6],
  ["42_6", "Can you squeeze one more person into dinner?", "Look at the doorway on the left. Which way is the thin man going?", [
    "The ceiling is doing its share of the catering. Strings of provisions hang down towards the people at the table, who have already made a very good start on what lies in front of them.",
    "See how often a curve repeats. A bulging sack, a cheek, a belly, a vessel and a piece of meat all seem to have been filled to much the same pressure.",
    "The one person who would take up very little room is having considerable trouble at the door. Look at the hands helping him on his way out.",
    "This print has a companion in which the problem of finding room at dinner takes a different turn. Carry the outline of the thin visitor with you when you go next door."
  ], "discover/42_7", "Visit the kitchen where the invitation goes the other way", 6],
  ["42_7", "Why is the guest hanging on to the door?", "Look for the one well-fed man in the room. Follow the hands reaching for him.", [
    "The shelf on the right is a magnificent piece of clear space. You can follow its edge with hardly a pot or a dish to interrupt the journey.",
    "Below it the company has gathered round a table. Elbows stick out at sharp angles. Even the furniture seems to have been pared down until there is very little left between one thin support and the next.",
    "Somebody with a very different outline has appeared at the door. The household would dearly like him to come in. His own enthusiasm for joining the meal looks distinctly limited.",
    "Put the two kitchen prints alongside one another. There is enough food between them for a splendid dinner. The difficulty seems to be getting anything through either door."
  ], "discover/42_6", "See who gets turned away from the other kitchen", 6],
  ["158_1", "Would you put these six panels in this order?", "Follow the row of eyes across the gaps. Then try the same journey at floor level.", [
    "At first the gathering has the reassuring order of a group photograph. Taller people have taken up positions at the back. Those prepared to kneel have come forward. Nearly everyone has a reasonable chance of being seen.",
    "There are six separate panels here. Imagine sliding one of the narrow ones out and putting it at the other end. The line of heads at the back would survive the move surprisingly well.",
    "Try the exercise again with the people on the floor. A turn of the shoulders or the angle of a knee can send your attention quite firmly towards a neighbour who has just gone missing.",
    "The pale gaps in this photograph make the experiment easy. Which pair of panels would you be most reluctant to separate?"
  ], "discover/20_4", "Watch another gathering cross the joins of an altarpiece", 6],
  ["0_1", "Who lives under the throne?", "Find the four men below Mary’s feet. How much room does each have to stand up?", [
    "There is a small building at the bottom of this picture. It has three arches, accommodation for four and a roof substantial enough to support a mother, a child and a considerable quantity of furniture.",
    "The two men in the middle share an opening. Their neighbours each get one to themselves. Follow the direction of the faces at the sides and you begin the long climb towards the child.",
    "On the way up you pass ranks of angels. Each face gets its own bright circle of gold. Try finding enough floor for all those feet.",
    "By the time you reach Mary the throne has done an extraordinary job. It has found places for an entire company while keeping the best seat in the house for somebody small enough to sit on a knee."
  ], "discover/1_2", "Exchange a throne for a window ledge", 7],
  ["1_2", "Which ledge could you put a finger on?", "Look for two narrow strips beneath the child, one above the other.", [
    "The lowest strip is part of the actual frame. Light in the room where the panel hangs can catch on its worn surface. A little way above it Duccio has painted another ledge.",
    "Try deciding which of the two would cast a shadow if you held a hand over the picture. On a screen the wood and the painted stone have become equally flat.",
    "Just behind this ingenious barrier a baby has reached for the edge of his mother’s veil. He seems to have no difficulty at all getting hold of the thing he wants.",
    "The whole object is roughly the size of a sheet of writing paper. Imagine holding it close enough for your thumb to rest on the frame, almost within reach of that other hand."
  ], "discover/0_1", "Move back far enough to see an entire throne", 7],
  ["3_6", "Who is going to speak first?", "Read the family argument from the hands alone.", [
    "Mary has finally found her son after losing him in Jerusalem. Anybody expecting a rush into one another’s arms is in for a considerable wait.",
    "Joseph occupies the difficult middle ground. His head turns towards the boy while a hand directs attention back towards Mary. You can almost supply the words a parent might use to get a conversation started.",
    "The boy has folded his arms. Try doing the same thing yourself and then accepting an outstretched hand. There is a small but quite definite piece of unravelling to be done first.",
    "Gold fills almost every spare inch of this scene from Christ’s childhood. For all the splendour of the setting, the distance across the bare patch between mother and son looks very familiar indeed."
  ], "discover/2_6", "Look at an embrace that leaves no room for argument", 7],
  ["9_8", "How do you recognise a hero from the pavement?", "Find the triangle of darkness beside David’s waist. How far away can you still see it?", [
    "A hand planted firmly on a hip is a useful way of announcing that the difficult part of the enterprise is over. It also lets a sculptor carve a very conspicuous hole.",
    "Back away from the screen. The fingers disappear quite quickly. The dark wedge between elbow and waist survives long after you have lost the expression on David’s face.",
    "This marble figure was intended for a position high on Florence Cathedral. Imagine trying to identify the thing under the young man’s feet from down in the street. It helps considerably to know the story of Goliath in advance.",
    "The gesture has a longer reach than the evidence of victory. Long before you can tell what he has done, you can see how he feels about it."
  ], "discover/9_1", "Compare Donatello’s other solution in bronze", 7],
  ["12_4", "Why does a conversation need such a high ceiling?", "Find the small white bird and trace its route back towards the window.", [
    "Crop the church just above the heads of Gabriel and Mary. You get a rather intimate interview in a decidedly cramped space. The angel’s wings are a tight fit and the blue dress has spread almost to the furniture.",
    "Restore the upper part. A whole second scale of building opens up, with arches, windows and quite a lot of unoccupied air.",
    "Something very small has the use of all that height. A white dove travels diagonally down towards Mary along fine shafts of gold. Follow them backwards to the opening that admits the light.",
    "The angel has come in at ground level dressed for a state occasion. It takes a little longer to notice that somebody else has managed to get in through a window."
  ], "discover/3_1", "Follow another message across a field of gold", 7],
  ["14_9", "Did the angels rehearse this?", "Compare the raised arms on either side of the tent. Then check the colours of the sleeves.", [
    "Two attendants have taken a curtain each. They draw the heavy fabric outwards at almost precisely the same angle. Even the distance from a small head to a raised wrist seems to have been agreed in advance.",
    "Now check the colours. The green tunic on one side has gone over to the wings on the other. Once you start exchanging the parts it is difficult to stop.",
    "Between the two stands a pregnant woman with one hand at her hip. Her other hand rests at the opening in her dress, where the fabric has had to give a little.",
    "The tent opens with magnificent ceremony. That second, much smaller opening tells us why there might be something worth coming to see."
  ], "discover/17_12", "See a row of dancers break the symmetry", 7],
  ["16_8", "Why don’t the feet hide the face?", "Imagine taking a photograph from the end of this slab.", [
    "Put a camera very close to somebody’s toes and the resulting portrait is likely to be largely about feet. Mantegna has taken much the same position and kept a remarkably clear view of a face.",
    "Travel up the body in stages. The shins are over almost before they begin. The cloth across the thighs piles into sharp ridges. Beyond it the chest rises like a hill.",
    "At the left a mourner presses a cloth to an eye. Turn from that face back to Christ’s and notice how little you have had to move across the surface of the picture.",
    "The distance from the foot of a bed to the pillow has contracted into a space so small that the wounds and the tears demand attention almost together."
  ], "discover/15_4", "See what happens to a fallen soldier seen feet first", 7],
  ["23_1", "Where does the river start?", "Find the ankles of Christ. Pick the exact point where air gives way to water.", [
    "A baptism requires water. This painting gives us a very generous view of the river winding away into the distance and a surprisingly difficult time locating its surface close at hand.",
    "Start on the bank with the kneeling angels. Move towards the feet of Christ. Stones remain visible under the shallows and little lines of light begin to cross the skin.",
    "Higher up there is another quantity of water to account for. John has raised a small vessel above Christ’s head. Follow the short fall from its rim and compare it with the long journey through the valley.",
    "Go back to the ankles. Which would you miss first if it were painted out, a ripple across a foot or a whole bend of the distant river?"
  ], "discover/28_4", "Look for a lake woven out of thread", 7],
  ["30_7", "How high can a red sleeve lift you?", "Stand behind the man with both arms in the air. Follow the next patch of red.", [
    "There is a useful place for a spectator at the foot of this altarpiece. A man has turned his back on us and thrown his arms up. We can look over his shoulder to see what has startled him.",
    "A second blaze of red waits above, in the dress of Mary. Her arms open out as well. Try carrying the movement higher until you meet the figure bending down from the top.",
    "The people at ground level have a much less satisfactory view than ours. A shelf of cloud and a crowd of small bodies hang directly over their heads.",
    "Reduce the picture until the faces are lost. The red still makes the journey remarkably easy to follow from the far end of a church."
  ], "discover/2_7", "Watch another pair of arms fly backwards in grief", 7],
  ["43_1", "How long has the mouse got?", "Look down between the two pairs of feet. Check whether the cat is awake.", [
    "There is a small emergency on the forest floor. A mouse has come within striking distance of a cat. For the moment both animals are keeping remarkably still.",
    "Up above, a hand is taking fruit from a serpent. Readers of Genesis know how much trouble is going to follow that exchange. The mouse has a more immediate interest in how long peace in the garden will last.",
    "Dürer gives the cat a beautifully legible coat. Follow the direction of the short strokes over its back, then look at the much longer lines that turn a human leg towards the light.",
    "The space between a paw and a mouse is very small. How does it compare with the distance the fruit still has to travel to a mouth?"
  ], "discover/43_8", "Inspect the skin of a much larger animal", 7],
  ["66_6", "Can a single picture contain three kinds of light?", "Compare the ceiling at the left, the distant hills and the great disc at the right.", [
    "On the left you could make a reasonable attempt at drawing a plan of the building. Light catches the ribs of the vault and leaves enough shadow under the arches to tell us where the next space begins.",
    "Further across, the view opens to hills and sky. You can judge distance by the gradual loss of colour and detail on the way towards the horizon.",
    "At the right all that patient assistance disappears. A body rises in a blaze of colour so intense that it becomes difficult to tell where the face ends and the surrounding light begins.",
    "These panels belong to an altarpiece that could itself change appearance as the wings opened. Imagine how long your eyes might linger on that disc as the panels swung shut again."
  ], "discover/30_7", "See Titian lift a figure into golden light", 7]
]
