// The order in each reading is title, paragraphs, then a related route.
// Both orientations of a pair share one reading.
const comparisonSources = {
  "19_8/20_4": [["Uffizi · Maria’s necklace, section 19 (Italian)","https://www.uffizi.it/mostre-virtuali/trittico-portinari"],["Uffizi · the loan and the voyage to Florence (English)","https://www.uffizi.it/en/online-exhibitions/portinari-triptych"],["Susanne Franke · the sale in Rome and the loan for transport, p. 31 (PDF)","https://archiv.ub.uni-heidelberg.de/artdok/445/1/Franke_Portinari2008.pdf#page=32"]],
  "19_1/20_4": [["Technè · examination of the head on the scales","https://doi.org/10.4000/techne.756"],["Web Gallery of Art · detail of the scales and proposed identification","https://www.wga.hu/html_m/m/memling/1early3/02last23.html"]]
}
Object.assign(pairReadings,{
 "219_1/219_2":["Lucia, twice",
 "The girl in the red sleeves has looked up from the game. One hand is still among the pieces. Across the board her opponent has raised a palm and the youngest girl is smiling broadly. Have we been let in on a joke?",
 "The painter, Sofonisba Anguissola, knew the players well. They were her sisters. The one looking straight out at us is Lucia, so the person who first enjoyed that look may have been sitting on our side of the board with a brush in her hand.",
 "Two years later Lucia painted herself. One hand spreads across the pages of a book open on her lap. The other rests against her chest. Again she looks up, apparently in the middle of something.",
 "This time there’s nobody beside her to suggest how we should take that look. How much of the amusement we saw in the chess player’s face came from the little girl alongside her?",
 "guide/self"],
 "204_2/204_3":["Which dish is wider?",
 "The blue star has a good claim to every inch of its plate. Follow any of the four straight stems out from the centre. Each ends in a spreading crown of leaves that comes right up to the rim. The broad bands between them run all the way out too.",
 "On the other dish a single palm grows inside a circle. There’s room above the tree for a band of blue lettering and beyond that for a whole ring of loops. Even the little round ornaments on either side of the trunk keep well inside the circle.",
 "If you had to stack the two dishes, which would you put underneath? The photographs can be wonderfully misleading here. The plate with the star is 44.9 centimetres across. The dish with the palm is 45.1. A difference of two millimetres would be hard to spot even if you had them on the table.",
 "The palm that fills the middle of one dish turns up four times round the edge of the other.",
 "guide/artifice"],
 "266_1/267_2":["How far is it to the ground?",
 "The man in yellow in Rosso Fiorentino’s Deposition has a precarious job. He’s reaching under Christ’s knees while one leg stretches out behind him. Below his foot the ladder gives us a measure of the drop. The body still has the height of another person to go.",
 "On the other side a man has braced himself against a second ladder. The upright of the cross runs straight down between them. We can see exactly what the men have to hold on to, which makes it all the more alarming to watch them let go with both hands.",
 "Pontormo brings the same burden almost to our feet. The young man in pink carrying Christ’s legs has sunk into a crouch. Look for his heels. Even this close to the ground he’s balancing on his toes.",
 "There’s no ladder here to help us measure the drop. Instead we have the distance between a bent knee and the earth. It might be only a few inches, but it’s hard to see how the young man can manage them without letting Christ slip.",
 "guide/weight"],
 "276_3/276_4":["Palladio’s four front doors",
 "The villa on the hill has a broad flight of steps leading to a group of columns under a triangular roof. Round the corner there’s another entrance with much the same claim on our attention. If you were arriving for the first time, which way would you go in?",
 "Palladio included a plan of the villa at the foot of the page. Start at any of the four staircases and go straight ahead through the columns. Each route takes you to the same circular room in the middle of the house.",
 "The drawing above the plan cuts through the building. Put a finger at the centre of the circle below and run it straight up the page. The room rises through the house into a dome.",
 "In the photograph the dome is low and broad. On paper it’s high and round. La Rotonda was completed after Palladio’s death. The drawing gives us a way into the building and a glimpse of a version we can never visit.",
 "guide/buildings"],
 "208_1/208_2":["Two sides of an assassination",
 "Above the little crowd on either face of this bronze medal the same row of columns runs round the same enclosure. Even the opening in the middle seems to be waiting for us to look through it.",
 "It’s the enclosure round the choir in Florence Cathedral. The medal commemorates the attack on the Medici brothers in the cathedral in 1478. Giuliano was killed. Lorenzo escaped. Bertoldo placed a portrait of each brother above a view of the attack, so that turning the medal over takes us back to the same place with a different man in mind.",
 "On Giuliano’s side the crowd closes across the front. Down among the legs on the right lies a body. On Lorenzo’s side a gap opens in the middle, wide enough to see straight through to the steps.",
 "The medal measures just over six centimetres across. It would be quite a feat to pick out two familiar faces in that scuffle. The words above it give us a much larger claim to think about. Giuliano’s death is described as a public loss. Lorenzo’s survival means safety for everyone.",
 "guide/death"],
 "198_1/198_2":["Is the stem on the page or through it?",
    "Follow the green stem at the top of the page with the pale gold lettering. About halfway along, a small strip of parchment appears to pass over it. It looks as though someone has cut two slits in a rather precious book to hold a sprig of hyssop in place.",
    "How far off the page does the tip of the sprig stand? At the right, by the little red number 124, there’s room for a whole flower between the last purple petals and their shadow. In the middle even the strip of parchment casts a tiny shadow of its own.",
    "The rose on the other leaf lies loose along the bottom. A dark sliver of shadow runs under the cut end of the stem. Further along, a bud on a stalk of its own seems to have fallen across it.",
    "Georg Bocskay finished the writing some thirty years before Joris Hoefnagel added the flowers. By then the page itself had given Hoefnagel a subject. How would you fasten a flower to it without spoiling the writing?",
 "guide/flowers"],
 "269_2/269_3":["What happens if you cover the baby?",
 "In Correggio’s Holy Night a woman has lifted a hand beside her face. The light that catches her cheek and leaves her eyes in shadow leads us down past the straw to the child in Mary’s arms.",
 "Now cover the baby. Mary’s face still glows from below. The underside of her chin catches the light and the top of her head is almost lost against the darkness. Even without seeing the child we could put a finger very close to the source of that light.",
 "In Correggio’s smaller scene Mary kneels alone. A gleam of daylight survives on the horizon, well above the patch of ground on which the child lies. The light on Mary’s face is much gentler.",
 "Here her hands are the best guide. She has raised them in prayer, still some way apart. Her fingertips hover in the space between the two faces. Even with the baby hidden you can tell from the angle of her head just where he lies.",
 "guide/light"],
 "137_2/138_2":["Has the fight already finished?",
 "In Hans Burgkmair’s print it’s hard work following the knight’s weapon through all that embroidered cloth and polished armour. Down at pavement level you can see at once that the dragon is lying underneath the horse.",
 "Saint George sits bolt upright. His mount has gathered its feet quite comfortably beneath it. Both look ready to take part in a procession celebrating the victory.",
 "Albrecht Altdorfer’s horse has tucked one front hoof up beneath its chest. Look for the dark curve of the dragon’s tail just below it. The animal runs almost the full length of the horse. George’s weapon cuts diagonally across the picture, its point right at the dragon’s gaping mouth. Where can the horse safely put its foot down?",
 "Even the places the two artists have chosen tell us something about the timing. Altdorfer leaves the town a long way off, perched among the rocks. Burgkmair has brought the hero and his extraordinary trophy right into the street where people can admire them.",
 "guide/horses"],
 "253_1/253_2":["A king takes off his crown",
 "Louis XII kneels on a blue cushion scattered with gold lilies. Just off its edge there’s a helmet with a crown on top. The king has taken off his headgear to pray, though he’s still wearing his armour.",
 "There are other crowns higher up the page. Two crowned saints stand behind Louis, their names written in gold against the sky. Without the inscription at the bottom, how would we know which of these splendidly dressed men the book belonged to?",
 "Jean Bourdichon gives Anne of Brittany a similar company of saints. Here too the person in front has brought her hands together and two of the women behind her still wear their crowns. What makes Anne particularly easy to find is the book lying open on the cloth in front of her.",
 "In both pictures the saints behind Anne and Louis lean in to see what’s happening. Anne gives us a glimpse of what they might be looking at. With Louis we have to follow his gaze right off the page.",
 "guide/kings"],
 "190_1/190_2":["What holds up the roof of Westminster Hall?",
 "In the brighter view of Westminster Hall the people on the floor have a clear path from one long wall to the other. How do you get that much timber across a room more than twenty metres wide without a single row of posts down the middle?",
 "Where the first great wooden arch comes down towards the wall, a short horizontal beam projects into the hall. From its inner end a timber rises towards the roof. The two horizontal beams on opposite walls stop well short of meeting in the middle.",
 "Those short projections are the hammer beams that give the roof its name. From further down the hall they seem to join up in two long lines running towards the window.",
 "The view taken during conservation in 2018 helps explain why. Look along the bare stretch of wall on the left. Each support starts well above head height. From the floor we see the undersides of a succession of beams, each sticking out just far enough to hide a little of the next.",
 "guide/buildings"],
 "213_1/213_3":["How did the fish get to market?",
 "A man has gone into the water fully dressed. You’ll find him between the boat with the high curling sail and a solitary figure waiting on the shore. Several people are fishing behind him. He seems prepared to leave them to it.",
 "This is Peter going to meet Christ after a miraculous catch. Joachim Beuckelaer has given us an excellent view of what happens to a catch once it comes ashore. Baskets have been brought down to the water, fish lie in a heap on the sand and horses stand ready beside a cart. It’s easy to spend several minutes here before noticing Peter.",
 "Move to the Fish Market and we’re close enough to see the cut surface of the flesh. The fishmonger has a cleaver poised over the table. He’s laid out a row of thick pink slices and kept one hand on the piece he’s cutting.",
 "A glimpse of water survives through the arch between the stalls. The further we get into the business of selling fish, the smaller the view of where they came from.",
 "guide/food"],
 "219_4/221_5":["Three little letters on a chair and a sword",
    "The two Fs on the arm of the physician’s chair have quite different jobs. The first belongs with AMILCARIS at the end of the line above. Read it as filia and you have Lucia Anguissola introducing herself as Amilcare’s daughter.",
    "Between that F and its companion there’s just room for ADOLESCENS. Lucia is young. The last F, for fecit, tells us what this young woman did. She made the picture.",
    "There’s a much smaller f on Judith’s sword. To find it, start at the hilt and follow the gold letters of Fede Galizia’s name until they begin to climb quite steeply up the blade. She’s found room for the same verb and, just below, for the year 1596.",
    "How much can a painter tell us about herself in a signature? On the chair we’ve met two generations of the family without finding out the year. On the sword we know the year and have to guess how old the painter was.",
 "guide/self"],
 "160_1/165_1":["How much room do the mourners need?",
 "In Juan de Juni’s burial group the man beside Christ’s feet has drawn up one knee. At the other end there’s room for a man to turn towards us and still reach back towards the body. Above him a woman raises an open hand. Between the two men the front of the bier is almost entirely clear.",
 "Move a few steps to either side of these painted wooden figures and the mourners would begin to get in one another’s way. From some places in the room you might miss the two heads coming tenderly together in the middle.",
 "Jean Goujon had seven centimetres of stone in which to accommodate his company of mourners. See how he finds room for a second row. Each time a figure in front bends down, a face appears in the space above the lowered shoulder.",
 "The kneeling woman by Christ’s feet crosses her hands just below her chin. Behind her the sculptor has even found room for the suggestion of a tree. A whole hillside fits into the thickness of a hand.",
 "guide/grief"],
 "157_2/205_1":["A hand across the chest",
 "In El Greco’s painting Mary has a wriggling child to look after. He twists across his mother’s lap, an arm stretched out towards the angel on the left. Mary’s hand cups his middle. The rest of him seems to be going in several directions at once.",
 "In the Lamentation by Luis de Morales a long grey sleeve crosses Christ’s chest. It belongs to the woman in the green hood. Mary has drawn her grown son so close that his head rests in the crook of her arm.",
 "The fingers spread down over his ribs. Against the pale skin you can see exactly how much of his chest that hand can cover. There’s a second hand at his shoulder and faces close on either side of Mary’s.",
 "If Mary loosened her hold on the baby in El Greco’s painting, where would he go next? In the other painting we know exactly where the head would fall if she took her arm away.",
 "guide/touch"],
 "194_1/198_2":["What’s moving in the margin?",
    "Enlarge the prayer book and look below the writing on the right. A little company has gathered in the narrow strip of parchment beneath Gabriel and Mary. One figure leans so far forward that the space under the last line suddenly looks quite roomy.",
    "The leaf is only a little over nine centimetres high. Those people at the bottom could have sheltered under the end of the reader’s thumb.",
    "At the top of Georg Bocskay’s page of calligraphy two winged insects have come so close together that their long legs cross. One fine line reaches down towards the elaborate first letter. For a moment it’s hard to decide whether the pen has made an extra flourish or an insect has put a foot on the writing.",
    "Where could you put a thumb to turn this page? Jean Pucelle makes room for a whole world inside a book. Joris Hoefnagel leaves us wondering whether something from our own world has just landed on it.",
 "guide/miniatures"],
 "203_1/203_2":["How much silk would complete the pattern?",
 "The two lions at the top left of the brighter silk share a plant. Their paws reach in towards the fruit and their tails curl away in opposite directions. A little further to the right a third lion has lost most of its companion at the cut edge.",
 "We can make a fair guess at what’s missing. There’s another pair lower down, shifted sideways by half the width of the design. Imagine sliding that pair up and across until one lion covers the solitary animal. Its partner would be just where we need it.",
 "Try the same exercise with the little piece of silk woven with metal thread. Four bands of plaited ribbon bend round a central flower. You can trace the turn at each corner and work out how to finish a damaged strand. But what would you put beside the square?",
 "Only nine centimetres of the width survive. The piece with the lions gives us almost three times as much. Those extra centimetres give us a chance of continuing the pattern as well as mending a damaged detail.",
 "guide/flowers"],
 "241_3/255_3":["Where can a bird land?",
    "There’s a fine stretch of empty air under the feet of the cock in Bertram’s Creation. He has room to show off his comb, the sweep of his tail and even the little gap between his legs. Where would you put a perch?",
    "Across the panel the animals have crowded so close to the Creator’s outstretched fingers that some of them can barely get their heads into the picture. Bertram and his workshop have been remarkably generous with the gold on the birds’ side.",
    "In the Hours of Louis de Laval a bird has come up under the Creator’s hand. We can follow the bank away from its feet, past a few more birds and up towards the trees. By the time we reach the treetops a whole flock is in the air.",
    "Which of those distant specks with outspread wings could you recognise if it came down to earth? On the gold panel even the smallest bird gets to show us its beak and tail.",
 "guide/animals"],
 "277_1/277_4":["Which bank would you choose?",
 "Halfway across the water a passenger has a decision to make. Charon, the ferryman of the dead, stands in the boat. You may need to enlarge the picture to see the little soul travelling with him. From up here we can see quite a bit further than either of them.",
 "On the left a steep spur of rock comes down almost to the water. Beyond it lie open meadows, trees and pools of clear blue. On the right there’s a much more inviting place to land. You could pull the boat straight up to the grass. Follow that bank inland and the sky turns black with smoke. It’s the entrance to hell.",
 "In the other landscape, where could St Anthony take refuge? In the distance light breaks through the clouds over another fine stretch of water. Down among the buildings on the left something is burning. On the right strange creatures are stirring in the gloom.",
 "The longer you look, the less likely it seems that Anthony could escape his tormentors simply by walking away.",
 "guide/journeys"],
 "127_1/127_2":["Finding a baby in a crowd of kings",
 "A king in a splendid yellow cloak has come down to the level of a very small child. Follow the long slope of his back up from the ground until you reach his bowed head. The pale shape just in front of his face, on the lap of the woman in blue, is Jesus.",
 "It’s quite possible to miss the baby on a first look at this tapestry. The visitors have brought so much finery with them that the light seems to catch everywhere at once. Even the border has a generous share of the gold.",
 "In the Crucifixion the spread of Christ’s arms is legible from much further away. The cross rises above the heads of the crowd, its upright running down into the middle of the group. We know where to look before we can distinguish a single face.",
 "Both hangings contain silk and silver thread, some of it gilded. Imagine coming into a room where they hung in changing daylight. One scene would keep its unmistakable outline. In the other you might have to ask a king for directions.",
 "guide/body"],
 "161_1/163_1":["What’s in a saint’s hand?",
 "One of the men in Viseu’s Adoration has brought a tall vessel with an elaborate lid. Another holds a rounder one close to the Virgin. The kneeling man at the front already has his hands together and the child’s bare foot is almost within reach.",
 "The gifts help us recognise the visitors as the Magi. For telling one man from another the painter gives us quite different clues. Compare the shiny armour on a pair of legs at the left with the feathered headdress and patterned clothing of the man beside them.",
 "Francisco Henriques sets two friars in much more modest clothes against an open sky. Here the things they carry are a good way of putting a name to each face. Bernardino of Siena holds up a little radiant disc. Anthony of Padua has a crucifix in one hand and a large open book resting on the other.",
 "The moment the visitors have finished presenting their gifts, those splendid containers can pass into other hands. Take the disc away from Bernardino and a visitor to the church might have real trouble recognising him again.",
 "guide/books"],
 "195_1/195_2":["The hole where the lock should be",
 "There’s a neat square hole in the front of one of these ivory boxes. A man and a woman meet just to one side of it. On the other side the story continues. It’s a particularly awkward place to lose a piece of a picture.",
 "The darker box offers a clue. There’s a metal fitting in much the same position, with long strips running over the lid and down the front. The figures on either side leave just enough room for the metalwork. On the paler box you can still see little holes in the narrow strips of bare ivory where fittings could be attached.",
 "Both sets of carvings tell the story of the Châtelaine de Vergy, whose love affair depends on the keeping of a secret. A box you could lock seems an especially apt place to put it.",
 "The paler carvings are now attached to a modern wooden core. We can follow the figures round a corner today while still having to ask whether a medieval owner would have met quite the same couple on turning the box.",
 "guide/secrets"],
 "206_1/207_1":["How big is a cross?",
 "The woman on the throne has a cup in one hand and a cross in the other. Her fingers close quite comfortably round the shaft. The little knobs at the ends of the arms stand out against the dark space behind her.",
 "Piero del Pollaiuolo painted Faith for a merchants’ tribunal in Florence. The panel stands nearly as tall as a person. That makes the woman’s hand a useful guide to the size of the cross she holds.",
 "On the silver cross made for the Florentine Baptistery the two figures just below the arms stand on platforms of their own, supported by curved branches from the central shaft. If you used one of those figures as your measure you’d have a cross several storeys high.",
 "Base included, the whole piece stands just under two metres tall. Put it beside the painted panel and it would overtop Faith’s throne. The two crosses look so much alike in outline that it takes a hand in one image and a whole person in the other to bring home the difference.",
 "guide/tools"],
 "242_2/244_2":["How close can a king get to the baby?",
 "The white-haired king in Master Francke’s painting has come so close to the child that the little hand reaching into the vessel is almost under his nose. Follow the slope of his red cloak down to the bottom corner. Almost the whole of that splendid expanse of red belongs to a man on his knees.",
 "Above him a second king is still on his feet, holding a covered vessel and raising a finger towards the stars. Behind Mary there’s just enough of a roof to suggest the family have found shelter. Everybody seems to have arrived at once.",
 "In Stefan Lochner’s painting there’s a kneeling king on either side of the Virgin. The two men have left a broad space between them. We can see the child’s feet, the gifts and the fall of blue cloth over Mary’s knees. Further back, banners rise above the heads of the visitors.",
 "Imagine joining each company at the back. Francke gives us the kind of view we might get by leaning round a shoulder. Lochner has kept the central place in front of the child free for us.",
 "guide/kings"],
 "282_2/286_2":["A place in the studio",
 "Where would you stand if you wanted to watch St Luke at work? Gossaert offers a particularly good spot. We can see over Luke’s arm to the sheet on his desk and across the floor to the Virgin and Child. We can even watch the angel helping him draw.",
 "There’s something rather touching about the shoes left on the tiles. Luke has taken them off to kneel in the presence of the Virgin. A little further along that same strip of flooring the clouds on which she sits come down almost to ground level.",
 "In the painting by Frans Floris we’ve come round to the other side of the easel. The wooden supports give us a good idea of how the whole thing stays upright. Of the picture itself we can see practically nothing.",
 "Luke has paused with his brush raised. Follow the direction of his eyes out past the easel. If he’s looking up to check a detail of the person he’s painting, we’ve managed to put ourselves in a most interesting position. We’re standing where his model ought to be.",
 "guide/drawing"],
 "128_1/128_2":["How much of a tapestry do we need?",
 "Look at the broad patterned border round the Last Supper. At the corners it turns quite neatly through a right angle. Within it a second rectangle, the table, has gathered a roomful of people around a much smaller patch of white cloth.",
 "Now look at the ragged edges of the other piece. A dark blue curve runs straight off the bottom. A red band survives on the right. There’s a tempting hint of a border on the left. Would you be confident enough to say which way up the piece ought to go?",
 "The two weavings are associated with different members of the Pannemaker family. We don’t know what surrounded the fragment. Where the blue line bends, you can follow the little steps the weaver took to make a curve out of straight threads. Among the disciples and dishes those steps are easy to miss.",
 "Imagine having to make those adjustments all the way round the halo behind Christ.",
 "guide/artifice"],
 "167_2/168_2":["A forest above the windowsill",
 "How high would you have to stand to see out of the top row of windows at Hardwick Hall? The little group of visitors outside the entrance gives us a useful measure. In some parts of the house the glass seems to rise to several times their height without a break.",
 "In the High Great Chamber a forest begins high on the wall, just where you might expect to see nothing more than a strip of plaster between the hangings and the ceiling. The tops of the trees brush against the white surface overhead. There’s barely room for a bird to fly above them.",
 "In the interior view, daylight from the high window on the left picks out individual trunks and branches. The forest is modelled in plaster, so even a small projection can throw a shadow across the wall.",
 "From the lawn you can guess what a view of the park those enormous windows give. Who would suspect a second forest indoors?",
 "guide/buildings"],
 "183_1/183_2":["Where has the blue gone?",
 "Of these two goblets by unknown makers, the clear Venetian one has a rim that makes a complete oval. Even the part furthest from us shows through the glass. A little further down, a faint spiral runs round the cup. It almost disappears against the grey background.",
 "In the other glass a row of buildings blocks the view. Below them a crowd has gathered, with faces and hands picked out in white against deep blue. To see what’s happening on the far side we’d have to turn the goblet round.",
 "The mouths of these two glasses are within three millimetres of each other in diameter. Yet the painted scene seems to give one of them a great deal more surface.",
 "The clear goblet has some dark blue glass too. The dark swelling halfway down the stem is called the knop. Imagine holding the glass there. You could cover much of its colour with the fingers of one hand and still have a clear view of your wine.",
 "guide/glass"],
 "206_2/206_3":["Why do the archers need so much space?",
 "Two men in the foreground of the Martyrdom of Saint Sebastian have bent almost double to load their crossbows. One presents us with his back. The other faces out of the painting, his head so low that we get a better view of his shoulders than his face.",
 "On either side of them an archer needs space behind his elbow to draw the string. Between the four men they’ve used up almost the entire width of a painting two metres across. Their target is a single figure tied high above them.",
 "In Antonio del Pollaiuolo’s engraving the two men nearest the middle have taken up much the same amount of space between them. One faces us and one has his back turned. Follow their lowered arms towards the chain they both grip, almost exactly halfway across the sheet.",
 "Each pulls away from the other to make room for a blow. The harder they pull, the more securely they hold one another in place. Down below Sebastian the archers have taken care to keep out of one another’s way. Here the two men can hardly move independently at all.",
 "guide/war"],
 "243_2/244_1":["Cheek to cheek",
 "Follow the white pillows in Conrad von Soest’s Nativity towards the great gold disc behind Mary’s head. The baby is tucked against his mother’s cheek, so close that the two faces share the little patch of white inside her veil.",
 "The great red coverlet stretches almost the full width of the painting. Joseph sits on the far side of it. Even the angels looking down from their cloud seem a long way from the two people sharing that pillow.",
 "In Stefan Lochner’s rose garden the folds of Mary’s blue cloak spread over the grass and make a seat for the child. He sits well out on her knee, facing the people who’ve come to see him. Several angels have brought musical instruments.",
 "In both pictures the distance between Mary’s nose and the baby’s is worth measuring. In the bedroom Mary has gathered the child as close as she can. In the garden she’s holding him just far enough away for everyone else to enjoy his company.",
 "guide/babies"],
 "287_1/287_3":["The view from the other chair",
 "Quite a lot of Mary’s chair has made it into her portrait. The patterned back rises beside her head and the padded arm ends in a fringe. Just beyond it, her elaborate cuff stands out against a dark sleeve.",
 "Under Thomas Gresham’s elbow there’s a plain curve of wood. It goes almost all the way round his arm. His sleeve bulges over the edge and the hand hanging just beyond the little carved scroll looks comfortably settled for the afternoon.",
 "With Mary on the left and Gresham on the right, the two sitters turn away from one another. Imagine swapping the pictures round and they seem almost ready to talk. Their eyes, though, are still on us.",
 "Mor also painted Gresham’s wife Anne. The two portraits were meant to hang together. With Gresham on the left, the sweep from his elbow to his outstretched hand would carry our eye across the gap between the frames, towards Anne.",
 "guide/dress"],
 "141_1/141_2":["Two boys at their windows",
    "Put the boys side by side with the pale ledges at the same height and you might think Ambrosius Holbein had caught them looking at one another. There’s even a little stretch of blue behind each of them.",
    "What would the building look like from the street? Above the brown hair there’s a heavy straight lintel. Two little arches meet over the fair head and a piece of carving hangs down almost to the boy’s crown.",
    "There’s a similar surprise in the clothes. The boys seem to be dressed alike until you try to find the broad square of cloth on the fair-haired boy’s chest in the other portrait. All we get of its top edge is a short red line. Most of the splendid expanse of gold on that side belongs to a sleeve.",
    "One boy has turned so far that his nose breaks the outline of his cheek. How much of a turn would the other have to make to look him in the eye?",
 "guide/faces"],
 "177_1/177_3":["How far is the village?",
 "An old man has stretched himself out on a bank. A solitary animal grazes at the other end of the print. Between the two of them a narrow path leads up the bank and promptly disappears. Behind him the roofs of a whole settlement rise from the curve of the hill.",
 "The shepherd’s outstretched body measures almost as much across the sheet as the whole group of buildings. Yet there’s scarcely a strip of ground between his shoulder and the first house. Giulio Campagnola has put the bank so close to us that it hides the intervening country.",
 "In the print of four shepherds making music, the players have gathered under a tree on the left. Follow the light strip of ground beside them. Where the ground falls away there’s a stream to cross. On the far side the ground rises again in a succession of little ledges, all the way up to the houses.",
 "The print of the musicians is nearly twice as wide as the one of the old man. Some of that extra room goes into showing us how to get across the valley. The old shepherd has his village almost to himself.",
 "guide/woods"],
 "192_2/194_1":["How much of the arrest fits on a page?",
 "In the little prayer book the arrest of Christ occupies only part of the left page. There’s a block of writing below it and room for more figures underneath the words. The entire page is barely nine centimetres high.",
 "Enlarge the scene until you can make out the weapons. They rise above the heads at different angles, like the sticks of a fan. Even before you’ve sorted out the faces, you know there are people at the back trying to get closer.",
 "The Nottingham carver had just over four times the height of that whole page for the arrest alone. Much of it has gone on legs. Two men have planted their feet wide apart on either side of Christ. Look at the difference between their stance and the way one of his bare feet crosses in front of the other.",
 "Cover the carving below the waist and you’ll have something closer to the crush of heads on the page. What goes missing is the difficulty Christ would have in taking another step.",
 "guide/crowds"],
 "210_2/210_3":["Where has Mercury’s arm gone?",
 "From behind, Mercury appears to have only one arm. It’s easy to follow on the left, from the rounded shoulder to the elbow sticking out a little way from his side. His fingers come to rest against his thigh. On the right there’s an uninterrupted curve from shoulder to waist.",
 "Turn to the front view. The missing arm comes straight across his chest. The elbow projects towards us so sharply that we see very little of the upper arm even here. The forearm makes a dark bar just below his collarbones.",
 "The little triangle of daylight between elbow and waist has changed sides. It gives away the twist of Mercury’s shoulders above his hips.",
 "One thing really is missing. Mercury’s staff, the caduceus, has been lost. We could walk all the way round this small bronze and still have to imagine the line it once drew across the space around him.",
 "guide/body"],
 "257_1/257_2":["Are they looking at one another?",
 "Put the man on the left and the woman on the right. The two panels attributed to Jean Perréal are exactly the same size, twenty-four centimetres high and eighteen across. If you line up the bottom edges, the two mouths come very close to the same level.",
 "The light offers another clue. It catches the bridges of the two noses and leaves a shadow under each chin. The man’s face is largely in shadow beneath his cap. The woman’s high forehead gives the light a much larger area to work on.",
 "His eyes turn almost to the edge of the panel. We can see more of the whites of hers on either side of the dark centres. Is she returning the look quite as directly as we might expect?",
 "The sitters have been tentatively identified as Pierre Marin de La Chesnaye and Jeanne Besse. It’s possible to feel quite sure these two belong together long before we can be sure of their names.",
 "guide/faces"],
 "31_28/32_10":["Two crosses waiting on the hill",
    "There are three crosses in Sebastiano’s painting. The one that Christ is carrying is so large that we lose both ends of the upright. The other two are easy to miss even when you know where to look.",
    "On the far right, above the little procession, there’s a tree leaning out over the road. Beyond its branches two very fine uprights catch the light on a patch of hillside. There’s room between them for a third.",
    "It’s a terrible piece of work to have to do in imagination, getting that great weight of timber up there. Sebastiano has let us feel the grain of the wood under Christ’s fingers before giving us a sight of the end of the journey.",
    "In Lotto’s portrait of Brother Gregorio the cross is already in place. The Met suggests that the little Crucifixion behind the friar is the subject of his meditation. I wonder how close he’s come to it. As close as the figure kneeling at its foot? As close as we are to Christ in Sebastiano’s painting?",
 "guide/grief"],
 "142_2/142_4":["Where is the mourner looking?",
 "The hands are a good place to begin with the little alabaster mourner. He has locked them together in front of his chest. Long folds drop from his wrists all the way to the ground, where just the end of a shoe peeps out. From the neck down he looks perfectly composed.",
 "Something has made him turn his head so sharply that his chin presses against the edge of his hood. Look at the great roll of cloth under his ear. You can almost feel it resisting the turn.",
 "The Virgin from Poligny, also associated with Claus de Werve, has turned towards the child on her lap. A small triangle of space separates their faces. Follow the direction of her eyes down to his, then back up to hers. Each gives us an excellent idea of what has caught the other’s attention.",
 "The mourner once belonged to a procession round the tomb of Philip the Bold. Seen alone, he leaves us wondering who or what, just out of sight, could have interrupted his prayers.",
 "guide/stone"],
 "181_1/182_1":["Getting a good view in Venice",
 "The people at the windows in Giovanni Mansueti’s painting have done rather well. Some have brought out patterned cloths to hang over the sills. Down on the bridge a procession is moving so slowly that we have time to pick out almost every face in the line.",
 "Imagine trying to join it from a boat. Even if somebody helped you ashore, you’d still have to squeeze past a row of spectators with their backs to the water.",
 "Paris Bordone has an entirely different problem. A fisherman has come to present a ring to the Doge, the head of the Venetian government. How do you make sure everybody in a crowded hall can see something that small?",
 "Look at the stretch of empty steps below the seated Doge. One man has been allowed up to make his presentation while most of the company waits below. The men in splendid robes on either side have turned to watch him.",
 "Very few of those witnesses could inspect the ring from where they stand. Bordone makes sure that even the people at the back can see who’s handing it over.",
 "guide/city"],
 "199_2/199_3":["How do you draw a letter with a compass?",
 "The capital M comes with its own set of instructions. At the top of the page Joris Hoefnagel has drawn a fine grid. Two sloping lines descend towards the middle and meet at the bottom. Count the squares on either side and you can put the point of the V exactly where you want it.",
 "Between the potted plants below, the M has acquired a good deal of black ink. Notice which of the two sloping strokes has grown fat. The letter has a much stronger lean in one direction than the delicate diagram above it might have led you to expect.",
 "Now look to the left of the finished g on the other page. Circles overlap the square grid and run well below its bottom edge. A compass could give you any one of those curves.",
 "Where the thin diagonal meets the thick curve of the lower loop you have to leave one circle and pick up another. A single sweep of black conceals the join.",
 "guide/drawing"],
 "212_1/214_3":["Where does the food come into the story?",
 "At the bottom left of the woodland print two travellers have stopped to talk. One leans forward with a hand out. His companion has stopped well short of a great tree with a twisted trunk. You could easily take them for walkers discussing which path to follow.",
 "This is the Devil tempting Christ to turn stones into bread. The words along the bottom give Christ’s answer, that people need more than bread to live. You can look a long way through those trees without finding anything resembling a meal.",
 "Pieter Aertsen gives us enough food to keep a household going for days. A great side of meat hangs on the left. Above the dish of fish a small gap opens onto a road. Look through it for a woman riding a donkey. Mary is giving something to a person in need.",
 "It takes a little effort to get past the butcher’s stock to that small act of generosity. After the bare path in the print, all this food raises a practical question. Who will get to eat it?",
 "guide/food"],
 "258_1/258_2":["A hand tucked into a coat",
    "Where is Pierre Aymeric’s elbow? Four fingers come into the light at the foot of his portrait. Follow them back towards the wrist and you run straight into a fold of dark cloth. His sleeve could be almost anywhere in that expanse of black.",
    "The man in the beret has left us a little triangle of green between his elbow and his waist. Across the picture a white cuff makes a narrow border between the dark sleeve and the hand holding the gloves. Even in a very small reproduction you could make a fair guess at the position of both his arms.",
    "Aymeric’s portrait is smaller still, just sixteen and a half centimetres high. His name has survived on the back, along with that of Corneille de Lyon, to whose workshop the Louvre gives the painting. On the front a long sliver of white shirt comes to an abrupt end at the thumb. Can you tell which way the coat fastens?",
 "guide/dress"],
 "54_1/54_2":["Why is the man in green in the picture twice?",
 "High above the wooden scaffolding a man is flying with his arms outstretched. His sleeves are red and his coat is green. The man lying face down at the ruler’s feet is wearing exactly the same clothes.",
 "In the legend of Simon Magus, the magician had some help with his flight. The little creatures carrying him aloft are demons. When St Peter prayed for their help to be withdrawn, Simon fell. Gozzoli lets us see the whole catastrophe at once.",
 "Where are the spectators looking? Several still have their heads tipped back. For them, at least, Simon is still in the air.",
 "In Gozzoli’s other picture a king has come to see St Benedict. One after another the men behind him turn their heads towards the meeting between the kneeling Totila and the seated saint. For once we can be fairly sure that everyone in the crowd is watching the same moment.",
 "guide/kings"],
 "151_1/152_1":["A portrait small enough to wear",
 "The little gold loop above Nicholas Hilliard’s portrait is big enough to take a chain. Inside the oval a painted chain runs down the woman’s neck to a pendant. Its tip almost disappears behind the gold rim.",
 "The whole painted oval is twenty-seven millimetres high. Imagine how close somebody would have to come to inspect that jewel if the portrait itself were hanging round a neck.",
 "Isaac Oliver had twice as much height for the Earl of Essex. There’s room for a fine account of the reddish beard and the way the hair curls back from the forehead. Come down to the collar and the painting seems to stop. The lines of the clothes are there, but very little colour fills them in.",
 "One suggestion is that Oliver’s portrait served as a pattern in the workshop. A painter could take a likeness from it and work out the costume separately. Try doing that with Hilliard’s sitter. How much of the woman we remember belongs to that intricate lace collar and the jewel suspended below it?",
 "guide/miniatures"],
 "185_1/185_2":["Two readers look up",
 "Bartolomeo Bonghi has a book projecting at an angle past the arm of his chair. The pale edges of the pages are just visible against his dark clothes. Follow the line of the wooden arm towards his hand. His fingers curl down over the end, close enough to the book to make you wonder what would happen if he got up.",
 "Lucrezia Agliardi Vertova holds a much smaller volume between both hands. We look straight into the shallow V of the open pages. Her eyes have moved away from the book, but her hands seem quite prepared to go on holding her place.",
 "We can read far more below her elbows than in the book. The inscription records her foundation of the convent of Sant’Anna at Albino.",
 "Giovanni Battista Moroni gives each sitter a convincing way to pause in the middle of reading. Then he offers us a little of their time. We can spend it meeting Bonghi’s unusually direct gaze or finding out what Lucrezia did with her life.",
 "guide/books"],
 "200_1/200_3":["A raised hand at the wedding",
 "At the bottom of the wedding scene a servant pours water into one of the jars. A thin stream runs from the tilted pot into the dark opening below. Behind the jars, at the end of the table, a man in blue raises a hand.",
 "That’s Christ. The wine has run out and the water in the jars is about to become the best wine served at the feast. The business of carrying the water takes up considerably more space than the gesture that will transform it.",
 "Juan de Flandes painted the wedding on a panel just twenty-one centimetres high. In his much larger picture of two saints you can see the palms of Francis’s hands from some way off. Come closer and you’ll find a dark mark in each. These are the wounds he was said to have received in the same places as Christ’s.",
 "His neighbour Michael has wings, a shield and a dragon underfoot. Two marks on open palms are enough to identify Francis.",
 "guide/touch"],
 "212_3/215_3":["Who gets the floor to himself?",
 "The most conspicuous foot in Pieter Aertsen’s Egg Dance belongs to a man sitting down. His leg stretches right across the top of a basket. To the right of his shoe lie an upturned bowl and a pale egg. A man is dancing beside them, hands at his waist.",
 "He’s lifted one foot clear of the tiles. There’s barely room to put it down again without breaking the egg. Even the man leaning forward on his chair has kept his feet well out of the way.",
 "In the wedding dance after Bruegel there’s barely room for the dancers to put a foot down. In the middle a man bends over his partner’s hand, his feet almost touching. Her skirt sweeps out behind her, and the next dancer’s knee is already coming round the edge of it.",
 "From where Aertsen puts us we can follow a single pair of feet. At the wedding it’s much easier to keep track of a couple by watching their hands.",
 "guide/crowds"],
 "269_1/270_1":["Why is the painter’s hand so big?",
 "Try laying the length of Parmigianino’s hand across his face. From the frill at his wrist to the ends of his fingers it would cover a good deal more than the width of his head. Yet his features look quite ordinary.",
 "The clue is in the strip of room behind him. Straight beams bend round the top of the picture. He’s painting the reflection in a mirror that bulges towards him. His hand has come very close to the glass. The painter even chose a curved wooden surface for the portrait.",
 "In Parma Cathedral the curve is big enough to stand under. Look round the lower edge of Correggio’s dome for a bare leg or the underside of a foot. Then let your eye travel up through the rings of people towards the little figure in the light.",
 "The portrait is less than twenty-five centimetres across. The dome spans more than ten metres. The limb that looks much too large in each gives us a good idea of where we’re standing, right up against the glass or a long way below the clouds.",
 "guide/artifice"],
 "62_1/63_1":["How close can you get to the sultan?",
 "Six crowns fit into the upper corners of Gentile Bellini’s portrait of Mehmet II. Try finding space for even one beside the young man in Antonello’s picture. You’d have to tuck it in among his curls.",
 "The sultan’s turban fills much of the width of the arch. Yet he seems to be some way back from us.",
 "Part of the explanation lies at the bottom of the picture. A richly decorated cloth comes over the ledge and hangs down on our side. We could almost reach out and run a finger over it. To get anywhere near the sultan we’d have to reach right across.",
 "Bellini’s painting has been extensively repainted, so the finer details of Mehmet’s face are difficult to judge. The effect of the setting is easier to appreciate. Return to Antonello and see how quickly you find yourself looking a complete stranger straight in the eye.",
 "guide/faces"],
 "153_1/258_1":["How broad are a king’s shoulders?",
 "Try measuring Francis I in heads. Start at his chin and go up to the top of his forehead. How many times could you fit that distance across the king’s chest, from one great puff of silk to the other?",
 "The man in a black beret also fills the width of his portrait. One elbow disappears beyond the frame. A hand planted on his hip leaves a patch of green between arm and waist. Try finding a similar patch of background between the king’s arms and his waist. There’s hardly a glimpse of wall below his shoulders.",
 "Now measure from the base of each man’s neck to the point where you think the shoulder joint must be. It’s a reasonable undertaking with the black coat. With Francis you can follow a stripe of embroidery almost to the edge of the picture before you realise you’re lost.",
 "Clouet painted the king on a panel nearly a metre high. Corneille gives his sitter just twenty-four centimetres. Give the men equal room on screen and the king still looks broader. A good deal of that extra width belongs to the tailor.",
 "guide/dress"],
 "192_2/192_3":["The hands around Christ",
 "In the carving of Christ’s arrest a man in a short tunic stands with his feet apart on the left. His elbows stick out. Look across the panel and you’ll find another man braced on the opposite side, a sword hanging down towards the bottom corner. Christ has very little room to move between them.",
 "Now look above his head. Even that narrow gap between the heads of the men in the back row has been filled. A hand reaches up almost to the top edge. In a piece of alabaster less than thirty centimetres wide the carver has managed to make us feel the pressure of a crowd.",
 "In the Entombment a similar number of heads gather over Christ. This time the men at either end have to keep some distance apart. They’re bearing the length of his body between them. The long diagonal of the tomb gives us a clear view of what their hands are doing.",
 "At the arrest it takes several men to stop one man walking away. Now two men have to carry him.",
 "guide/touch"],
 "201_1/201_2":["Where is the angel looking?",
 "In the close view Gabriel’s raised hand comes within a whisker of a wing. The two pale shapes rise side by side against a much darker wall. Look at the other arm. The angel has lowered it, extended his fingers and tipped his head a little in the same direction.",
 "There’s just enough of a white wing coming in from the right to suggest that somebody else has arrived. To find its owner we need the wider view of this same painting by Frei Carlos.",
 "It belongs to the dove hovering above Mary. She kneels with one hand beside the open book. Her head inclines at almost the same angle as Gabriel’s.",
 "Below Gabriel’s raised hand Mary has lifted hers to her chest. Cropped to the angel alone, the gesture looks quite formal. Across the narrow space between the two figures it has already drawn a reply.",
 "guide/angels"],
 "215_1/215_2":["How much room does a blade need?",
 "In Spring a man has bent over a spade at the bottom right of the print. The blade lies almost flat against the soil. Close beside him another worker can bend down quite safely. Both have their attention fixed on a narrow strip of ground.",
 "The garden is full of little boundaries. Beds curve round one another, paths separate them and a fence runs across the middle distance. You could give almost everybody a patch of their own.",
 "At the bottom of Summer the great curve of a scythe sweeps towards us. Its handle runs across the legs of the man tipping a jug to his lips. Imagine him standing up and beginning to swing that scythe. How far away would you want to be?",
 "On the left you can see another man at work, his back turned to us. There’s a generous stretch of cut stalks behind him. These engravings after Bruegel are almost exactly the same size. It’s the reach of a pair of arms with a tool in them that makes the summer field feel so much larger.",
 "guide/harvest"],
 "270_2/270_3":["How long is the child on Mary’s lap?",
 "In Parmigianino’s Madonna with the Long Neck the baby takes up so much room that one foot almost reaches the leg of an angel at the edge of the picture. The other end of him is slipping off Mary’s knee. One arm hangs straight down, its fingers brushing the folds of her dress.",
 "The same painter gives us a way to judge the child’s height. In The Vision of Saint Jerome Jesus stands with one foot beside his mother’s toes. His head comes well above her waist.",
 "Now imagine trying to lay that child across the space between Mary’s knees. There’s a good chance his legs would be sticking out too.",
 "The most unsettling difference lies in the arms. The standing child reaches out across his mother’s knee and looks towards us. In the unfinished Madonna the hand hanging loose below the sleeping child’s shoulder makes us feel how much of his weight Mary is taking.",
 "guide/babies"],
 "63_1/63_2":["The corners of the mouth",
 "Is the young man smiling? Start at the middle of his upper lip and follow the fine dark line out towards the cheek on our right. There’s the slightest rise at the end. Cover his eyes for a moment and see how confident you feel about calling it a smile.",
 "Antonello has given us very little else to go on. The young man’s clothes disappear into the darkness and we can’t see his hands. A tiny movement at the corner of his mouth has an extraordinary amount of work to do.",
 "In the picture of Christ the lips have parted. There’s a sliver of darkness between them, widest near the middle. Try the same experiment again. Taken on its own, the mouth could belong to someone drawing breath to speak.",
 "In the deep creases between the brows you can see the strain long before you reach the thorns. Back in the portrait of the young man, is there any trace of that possible smile in his eyes?",
 "guide/touch"],
 "155_1/158_2":["Which one is the prince?",
 "Jean Fouquet has drawn the curtains just wide enough to let us see Charles VII. A strip of green runs behind the king’s head. Even the little peaks of gold embroidery on his blue hat stand out against it. There’s a generous space on either side of his face where nobody else could possibly be mistaken for the subject.",
 "In the Portuguese panel nine heads press into a row near the top, with two more faces just visible behind. Drop down a row and it’s the red cap that catches the eye. The young man wearing it has an open book in his hands. A kneeling man looks up towards the pages, a woman in white looks on and another man peers out from under a broad black hat.",
 "Which of these people would you choose to name the painting after? The familiar title, Panel of the Infante, refers to a Portuguese prince. It comes from an attempt to identify a likeness, and some of the proposed names are still disputed.",
 "Fouquet clears a space for the king and, in case we’re still in doubt, puts his name in gold below the sill.",
 "guide/kings"],
 "194_1/195_3":["What happens when you close the book?",
 "A forest of weapons grows out of the crowd on the left page of Jeanne d’Évreux’s prayer book. Across the fold Gabriel has arrived to tell Mary that she will bear a child. There’s just enough bare parchment down the middle to keep the arrest of Christ apart from the announcement of his birth.",
 "Bring the covers together and the two scenes will lie face to face. The reader can put the whole extraordinary span of time between them back into the space of a single opening.",
 "The ivory box also has pictures on two surfaces that meet. The lid comes down along the narrow dark line just above the carved stories on the front. To see the scenes on top more clearly we’d have to raise ourselves a little or tip the box towards us.",
 "Close the box and the romances are still on display. Close the little book and almost everything we’ve been looking at disappears. It takes another reader opening it at just this place to bring the beginning and end of the story together again.",
 "guide/books"],
 "202_2/202_3":["How do you fit a page of writing inside a castle?",
 "In one opening of the Cervera Bible a pair of pointed arches rises over the Hebrew text. Start at the bottom of either page and follow the ends of the lines upwards. For a while the writing fills a rectangle. Then each line gives up a little more room to the walls until there’s space for only a few words beneath the point.",
 "The towers make it tempting to imagine that somebody built the castle first and asked a scribe to squeeze the words inside. Try the opposite exercise with the red and blue borders on the other opening.",
 "Start with the longest lines, near the middle. Moving up or down from there, the lines get shorter. Join their ends and a diamond begins to appear. What could an artist do with the four awkward corners left over?",
 "The scribe has left room in the upper corners of the red page for two animals with very long necks.",
 "guide/books"],
 "240_2/240_3":["Where does the column end?",
 "Follow one of the twisting ridges up the nearest column in the merchants’ hall in Palma. High up above the little electric light it straightens out, bends away from its neighbours and becomes part of an arch.",
 "It’s wonderfully difficult to put a finger on the place where the ceiling begins. Look across to the next support. A whole set of arches seems to grow from the top of it. In the spaces between them the stone looks almost thin enough to let daylight through.",
 "In the Hall of the Barons in Naples we’re looking straight up. The stone ribs radiating from the bright central circle offer a choice. Some run straight towards the wall. Others fork to form the edges of a great star.",
 "Both buildings are associated with Guillem Sagrera. The view from Palma gives a useful clue to what’s holding up that star. Every line we follow across the ceiling has to find its way back down to earth.",
 "guide/columns"],
 "272_2/282_2":["Can you see the picture Luke is making?",
 "In Vasari’s studio we have an excellent view over the painter’s shoulder. On the easel a pale outline of a woman and child has already acquired patches of colour. A little way to the left the same child sits on his mother’s arm, surrounded by angels.",
 "Saint Luke is working from a vision. Vasari has given us the rare opportunity to compare a heavenly visitor with her portrait while the paint is still wet. Look at the lower half of the canvas. How many of those small attendants is he going to include?",
 "In Jan Gossaert’s painting Luke has knelt at a sloping desk. His sheet is turned so far towards us that we can see individual dark lines on it. There’s the curve of Mary’s head and the small shape of the baby against her.",
 "A second hand reaches round from behind Luke to guide the fingers holding the drawing tool. The closer we get to seeing exactly how this likeness came into being, the harder it is to say whose drawing it is.",
 "guide/drawing"],
 "65_1/65_2":["Would you recognise Luther?",
 "Suppose you knew Martin Luther only from the painted portrait. What would give him away in the engraving? The black cap has gone, along with a good deal of the flesh on his cheeks. Even the direction in which he’s facing has changed.",
 "I’d start with the mouth. Follow the line where the lips meet out towards the cheek. It turns down abruptly at the corner. Just below the lower lip there’s a distinct hollow before the chin comes out again. In the print a little patch of close-set strokes makes a deep shadow there. In the painting it takes a faint change of colour.",
 "Cranach engraved the younger man in 1520, when Luther was still an Augustinian monk. The Latin lines underneath tell us how far we can trust the likeness. For Luther’s mortal features the image will do. To know his mind we’ll have to read him.",
 "Five centuries on, those features are still enough to pick him out in a much later portrait from Cranach’s workshop.",
 "guide/faces"],
 "42_1/42_25":["How steep is that hill?",
 "The man asleep under the tree in The Harvesters has chosen his spot well. There’s room to stretch his legs and a good solid trunk to lean against. Only when you spot the distant water just left of the trunk, above the standing grain, do you realise how high up the field is.",
 "Try to follow a route from the sleeper to the water. A gap in the standing grain leads towards the far edge of the field, then vanishes. Beyond it you can pick up stretches of road among the fields, but the lie of the land between them is anyone’s guess.",
 "In Hunters in the Snow you can feel the slope under your feet. Start with the dogs and follow the row of dark tree trunks down to the right. The gaps between the trunks narrow as you go. By the time you reach the last of them, you’re looking down on the roofs of houses. The people skating on the frozen ponds beyond are scarcely bigger than the birds perched in the branches overhead.",
 "Both paintings belong to Bruegel’s series of the seasons. In summer a single tree gives us somewhere to stop and enjoy the view. In winter a whole row of them takes us down the hill.",
 "guide/snow"],
 "1_1/1_9":["A fishing net and an open book",
 "The net is still in the water. You can see the threads crossing one another below the boat and the little fish caught among them. One fisherman still has his hands full. The other, in blue, has raised a hand to answer the man on the shore.",
 "Christ is calling Peter and Andrew to follow him. Duccio has chosen a particularly awkward moment to leave a job. Imagine how much easier it would be to walk away from an empty net.",
 "Mary has also been interrupted. The angel Gabriel has come to tell her she will bear a son. She brings a hand to her chest while the other rests against the pages of an open book. A reader might keep a place like that for the few seconds it takes to answer the door.",
 "These little scenes belonged to opposite faces of the same great altarpiece in Siena Cathedral. A visitor couldn’t have seen them together like this. Side by side they give away a lovely habit of Duccio’s. One hand acknowledges the visitor while the other still belongs to the morning that was planned.",
 "guide/water"],
 "150_2/153_1":["How much room do royal sleeves need?",
 "A dark stripe leads from the middle of Francis I’s chest up to a broad, almost horizontal neckline. Now go the other way, out across the puffed silk of a sleeve. You’ll run out of painting before you run out of sleeve.",
 "Jean Clouet has allowed the king’s clothes to spill beyond both edges of the panel. The relatively small head in its tilted hat makes the shoulders seem wider still. Try fitting a circle round the king that keeps his face, his hands and the full splendour of those elbows.",
 "The visible circle of Elizabeth I’s portrait is only four and a half centimetres across. Her sleeves follow the narrowing space towards the bottom, where the artist has just managed to fit in a pair of folded hands. The small arches at her shoulders echo the curve of the frame.",
 "The miniature was once attributed to Levina Teerlinc. Whoever painted it found a neat answer to a problem Clouet could cheerfully ignore. How do you give a monarch magnificent sleeves and still leave room for the fingers?",
 "guide/kings"],
 "33_3/33_4":["When Saint Mark needs rescuing",
 "At the top of Tintoretto’s Miracle of the Slave a bare foot almost disappears out of the picture. Follow the sweep of pink cloth down towards a dark head and an arm reaching into the crowd. Saint Mark has arrived upside down, at a speed that makes you fear for the man directly beneath him.",
 "The broken implements on the ground tell us that the miracle has already taken effect. The enslaved man lying there has been spared torture. Several spectators are still concentrating on the evidence at their feet while the saint hovers above their heads.",
 "In the storm sweeping through the great square it’s Mark’s own dead body that needs rescuing. His head falls back, his chest catches the light and one leg hangs across the body of the man carrying him. You can see the effort it takes to keep him clear of the ground.",
 "In the Miracle Tintoretto finds a way through an enormous crowd by bringing Mark in from above. In the Rescue a whole square has emptied out and moving the saint a few yards looks desperately difficult.",
 "guide/weight"],
 "21_1/43_9":["Where do the branches end?",
 "Find the bird with its wings spread in Bosch’s drawing. Just below it, a dark patch of bark has a rounded edge. Enlarge that patch and you’ll see a head poking out of a hole in the tree. There’s another owl high up on the left, almost touching the top of the sheet.",
 "Once you’ve found that last bird, try following the short curved strokes round its eyes. Where exactly do the feathers give way to the grain of the wood?",
 "In Dürer’s engraving a hunter has stopped in the middle of a chase and gone down on his knees. His horse is easy enough to find. Look above its back for the stag standing very still between two trees.",
 "Some of the twigs silhouetted against the sky belong to the stag. Follow the antlers down towards its forehead and you’ll find a tiny figure of Christ on the cross. The moment we manage to separate the animal from the trees we begin to understand why the hunter has stopped.",
 "guide/animals"],
 "25_5/25_6":["Do their eyes meet?",
 "Both boys have had to tip their heads back quite a long way to see the men beside them. Both have dressed for the occasion. Only one has ventured to put a small hand on a splendid red coat.",
 "Follow that hand up the old man’s chest towards his face. His chin dips and his eyes turn down to meet the boy’s. The distance between their noses is so small that you can imagine the child saying something very quietly and being heard.",
 "Teodoro Sassetti’s father is looking down too. Cover the boy for a moment and Francesco makes a perfectly self-contained portrait. His head is almost square to us and the strong vertical folds of his red garment run straight down towards his belt. Put Teodoro back and you may find yourself waiting for his father to turn.",
 "We know the names of Francesco and his son. We don’t know for certain how the other two sitters were related. A slight inclination of the head is enough to make many of us supply the little boy with a grandfather.",
 "guide/faces"],
 "30_7/30_9":["How does Titian get a figure off the ground?",
 "Bacchus has just caught sight of Ariadne on the shore. His head is already a good way ahead of his feet. The patch of blue sky between their faces gives us a measure of the distance still to go.",
 "His cloak is still streaming behind him. One end floats above the heads of his companions while the other has wrapped itself round his hip. Even without the chariot we could tell which direction he’d come from.",
 "In Titian’s painting of the Virgin rising into heaven it’s much harder to make out where her feet are. A crowd of small angels has gathered under the billowing edge of her dress. How can we tell she’s moving upwards?",
 "Look for the man in red with his back to us. He stretches one arm up so far that his fingertips almost touch the cloud. Mary takes up the gesture and opens her own arms wider still. In one painting we can follow the whole course of a leap in a length of fabric. In the other it takes two people to carry us from earth to heaven.",
 "guide/flight"],
 "11_2/53_1":["A place on the carpet",
 "At the foot of Fra Angelico’s altarpiece a small picture seems to stand on the carpet. In an enlargement we can make out a crucifixion. It occupies just the spot where someone approaching the Virgin might expect to put a foot.",
 "The two saints kneeling either side of it have left a generous gap. One turns to look out at us. Beyond them the pattern of the carpet grows smaller and smaller until it reaches the steps. We have a wonderfully clear route to Mary, provided we give that little painting a wide berth.",
 "Domenico Veneziano leaves the middle of his patterned pavement clear. John the Baptist, the bare-legged man on the left, even points us towards the throne. Yet the four standing saints form such a formidable line across the front that going between them would feel rather like interrupting a conversation.",
 "Look again at the kneeling men on the carpet. They offer a practical suggestion about what to do once we get this close. From down at their level that tiny picture would be very well placed indeed.",
 "guide/square"],
 "10_3/10_5":["The first step out of Eden",
 "Look at Adam’s back foot. The heel is already off the ground, but the toes are still quite close to the gate. Almost the whole of his weight has passed to the other leg. For all the effort he’s making to shut out the world with his hands, his body is carrying him forward into it.",
 "The two views of the Expulsion show the same fresco before and after restoration. In the restored view you can follow the shadow from Adam’s front foot back towards the gate. The angel above has left very little doubt about which way he must go.",
 "A few steps away in the same Florentine chapel, Masaccio gives Peter a much more complicated journey. He has to find the money for a tax in the mouth of a fish. In the centre he points towards the water while keeping his feet firmly in the company of his friends. Far off to the left he’s already fishing.",
 "Peter has time to ask a question with his whole body before he sets off. Adam’s foot tells us the time for questions has passed.",
 "guide/journeys"],
 "281_2/43_3":["Something for the baby to hold",
 "In Joos van Cleve’s painting the baby has managed to feed and keep hold of a piece of fruit at the same time. Look just below the arm reaching towards his mother’s breast. A small round orange shape fits snugly into his other hand. For the moment he has as much as he can manage.",
 "There’s plenty more within grabbing distance. A dish of fruit sits near the edge of the green table. A knife lies beside it. Anyone who has eaten with a baby on their lap may feel a strong urge to move several things a little further away.",
 "Dürer has put the distractions down on the ground. Three hares occupy the strip of grass below Mary’s skirts. Look at the different directions of their ears. Even when their bodies are still, those ears suggest something could send the animals racing off at any moment.",
 "Look back at the baby. He’s leaning right over his mother’s lap, both hands on the pages of a book. It’s just possible that a child and a grown-up looking at this print would have followed precisely the same trail.",
 "guide/babies"],
 "10_7/15_4":["The tidy aftermath of a charge",
 "A broken lance makes a surprisingly good ruler. Find one lying on the pink ground beneath the white horse. Several of its neighbours lie at much the same angle. Others cross them so neatly that you could almost mark out paving stones between the hooves.",
 "Overhead, the lances still in use cross at all sorts of heights and angles. It’s difficult even to work out which rider has hold of which shaft. Uccello saves his most orderly stretch of battlefield for the place where everything has fallen to bits.",
 "Masaccio has a much easier excuse for drawing a grid. The curved ceiling above the Trinity is divided into rows of recessed squares, known as coffers. Each successive row takes up a little less space as the roof recedes. Follow a single row back and you have a measure of the depth of the chapel.",
 "Both painters give us a way of judging distance. On the battlefield there’s a particular satisfaction in finding a patch of ground where, for a few inches at least, we know exactly where we are.",
 "guide/war"],
 "28_3/32_10":["Waiting for an audience",
    "It would be difficult to pull up a chair beside Julius II. The nearer arm of his own chair comes almost to the edge of the picture. His white sleeve rests along it and one finger points down into his lap. We’re close enough to see the little buttons at his wrist.",
    "Now try to find a piece of furniture in Lotto’s portrait of Brother Gregorio. A brown corner shows under a fold of his habit on the right. Just above it is a book, held open at an angle that denies us so much as a single word.",
    "All the same, we have a good idea of what’s occupying the friar. A little Crucifixion appears over his shoulder. The Pope has an expanse of green behind him and a crumpled handkerchief in his hand.",
    "Gregorio has looked up from his reading. Julius is still looking away. If we stood quite still for a little longer, which of these two men would be the first to speak?",
 "guide/books"],
 "10_5/21_3":["Where does paradise end?",
 "Masaccio gives Eden a doorway barely wide enough for two people to pass through. We see the Expulsion twice, on the left before restoration and on the right afterwards. Beyond that narrow opening there’s precious little to see of the garden Adam and Eve have lost. We have to judge how much it meant to them from Eve’s face and Adam’s hands.",
 "Bosch gives us a splendid view of his garden. Find the three large figures low down on the left wing, where Eve kneels beside Adam. Then follow the grass across the dark dividing strip into the middle panel. The country continues almost uninterrupted. There’s water in much the same places and the distant hills are still blue.",
 "Something has changed dramatically in the population. A whole cavalcade of naked riders circles a pool. People are climbing inside fruit. Where along that inviting stretch of grass did things start to go wrong?",
 "The wooden panels give us a clear division between scenes. Bosch makes it remarkably difficult to decide which side of that division we’d rather be on.",
 "guide/heaven"],
 "12_1/12_2":["A window and two recesses",
 "The window in the Arnolfini room appears a second time on the far wall. In the round mirror a strip of white light bends into a curve. The glass has caught the window as well as the couple standing beside it.",
 "In the open Ghent Altarpiece, made by Hubert and Jan van Eyck, look at the extreme ends of the upper row. Adam and Eve each stand alone in what looks like a narrow stone recess. Light picks out a knee, a shoulder, the curve of a stomach. Behind each body the space is almost black.",
 "Look particularly at Adam’s foot, poised at the lower edge of his compartment. The toes seem perilously close to coming out over the frame. Where would you expect a window to be if you saw a figure lit like that in a church?",
 "In the couple’s room we can find the source of the daylight twice over. At Ghent the window we instinctively look for might be in the building where we’re standing.",
 "guide/light"],
 "18_10/18_8":["What lies beyond the edge?",
 "In Bellini’s Holy Allegory look for the man leaning over the white railing just to the left of the little tree. You can see his elbow resting on the rail. Where are his feet?",
 "The coloured paving makes it easy to count the steps from the tree to the rail. Beyond it, the ground disappears from view. Through the gaps we catch glimpses of his robe. By the time we get down to his ankles the paving is in the way.",
 "Bellini plays a similar trick with the ground beneath Saint Francis. Start at his bare feet and work your way to the left across the broken shelves of rock. Right at the edge a little spout projects over a dark drop.",
 "A donkey stands in the field behind him. Try working out how Francis could get down there. The lip of the rock hides the slope as thoroughly as the edge of the paving hides the ground beyond the rail. In both pictures we have a wonderful view for miles and almost none of the next few yards.",
 "guide/water"],
 "20_1/20_4":["What do you bring a newborn king?",
 "A magnificent gold vessel has been set down on a stone in front of Mary. A dark headdress lies beside it. In the Adoration of the Kings the rich red cloth of the kneeling king’s robe spreads behind him in folds so ample that anyone coming up next will have to watch where they put their feet.",
 "The king now has both hands free to press together in prayer. Look past him to the men still waiting their turn. There’s a fine display of metalwork on its way towards the child.",
 "Some very different visitors approach from the right in the centre of the Portinari Altarpiece. The shepherds bend and peer over one another’s shoulders. One brings his hands together. Another spreads his fingers in sheer astonishment. Their faces are already close to the baby while their feet are still some way off.",
 "Hugo van der Goes gives both parties something precious to look at. Yet the shepherds, who have so little to put down, seem to have arrived at the most interesting part of the visit a good deal sooner.",
 "guide/birth"],
 "265_4/27_2":["A place to rest an arm",
 "In Michelangelo’s Pietà the hand nearest us hangs against a deep fold of cloth. From the fingertips the arm rises to a bend at the elbow over Mary’s knee and on towards the hand with which she supports her son.",
 "That drooping wrist is one of the clearest signs that Christ can do nothing to help her. Mary has to find a place for the whole length of his body on her lap. The knees on the far side are high enough for the lower legs to hang down almost vertically.",
 "Andrea del Sarto gives the mourners a sheet to spread beneath Christ and a low surface to lay him on. His legs can stretch out towards the woman in pink. Yet look how many people are still needed to keep his upper body raised. One supports him from behind while Mary gathers his outstretched arm into her hands.",
 "It takes a little time with the painting to appreciate the extraordinary task Michelangelo has given to one seated woman and a great deal of folded cloth.",
 "guide/weight"],
 "10_3/67_2":["Where does the story begin?",
 "In the foreground of Lucas van Leyden’s engraving a man is being helped along the road. He’s surrounded by armed men and horses. What’s happened to him?",
 "Look past the travellers to the hillside on the left. A streak of light comes down through the clouds. Just below it, among a much smaller group of riders, a man has fallen to the ground. This is Saul, the future Saint Paul, struck blind on the road to Damascus. We’ve met him twice, and in reverse order.",
 "Peter appears three times in Masaccio’s painting of a tax being collected. Start in the middle with the bearded man pointing towards the water. Christ has just told him where to find the money. At the far left Peter crouches to take a coin from a fish’s mouth. On the right he hands it over.",
 "Try reading both pictures from left to right. In the engraving you’ll see the cause followed by its consequence. In the fresco you’ll be halfway through the story before you find out why a man is fishing.",
 "guide/time"],
 "10_7/22_100":["How high is the ceiling?",
 "Imagine trying to count the panels in the ceiling above the Last Supper. The ones nearest us are easy. Towards the back of the room the rows become so shallow that it’s tempting to give up and look at the people instead. Follow the long dividing lines a little further and they lead towards Christ’s head.",
 "The squares in Masaccio’s painted chapel are harder to count for another reason. They curve over our heads. We can see right up into the roof, above the figure of God the Father holding the cross. To find the level of our own eyes we have to come a long way down, towards the ledge where the two patrons kneel.",
 "Both artists painted on the walls of religious buildings. One set a meal on the end wall of a dining hall in Milan. The other opened up a tall chapel in the aisle of a Florentine church.",
 "Even before we recognise anyone, the ceilings suggest how we might behave in each place. We face the diners across the table. In front of the cross we have to lift our heads.",
 "guide/rooms"],
 "12_10/20_5":["How to paint a piece of glass",
 "In the Arnolfini detail a dark ornamental frame marks out the circle of glass on the wall. Inside it the room bends, the window narrows to a streak of light and two people in the doorway have shrunk to the size of a few brushstrokes.",
 "Finding the top of the drinking glass in Hugo van der Goes’s flowers takes a little longer. Follow the dark stems to the right of the patterned jar down past the leaves. The rim of the glass is almost lost among them. A little further down you can see the colour of the ground coming through the sides.",
 "The bundle of grain behind the flowers helps enormously. Where the solid jar stands, the long horizontal stalks stop dead. Beside it we keep trying to follow them through the glass.",
 "Both details have been enlarged here. Try looking at them small enough for the individual stems and the people in the mirror to disappear. The circle on the wall stays put. The drinking glass comes very close to doing what clear glass does best and disappearing altogether.",
 "guide/flowers"],
 "18_11/18_2":["The reader and the lion",
 "In the picture with the broad gold frame, Jerome sits close to an open book propped against the rock. One hand rests on the bench while the other reaches up to the page. Beyond his shelter a band of sunlight crosses the ground. Someone could come along that path and get quite close before the reader noticed.",
 "The visitor in Bellini’s other painting has already arrived. A lion sits up like a large dog and offers a paw. Jerome has put his book down on a handy shelf of stone. One hand still touches the open pages while the other is raised, palm out, towards his unexpected visitor.",
 "In an old story Jerome takes a thorn out of a lion’s paw and acquires a devoted companion. The book beside him gives the story a particularly human touch. He seems to have been interrupted in the middle of a page.",
 "It would be easy to illustrate the life of a hermit by putting him miles from anywhere. Bellini finds something more interesting in that little stretch of ground just beyond reading distance, where the rest of the world can come and find him.",
 "guide/books"],
 "21_3/21_5":["A harp nobody could play",
 "Find the yellow shape near the lower left of the enlarged view of Hell. A long neck rises almost straight up from a rounded body. It’s a lute. Just to the right of the neck is a harp, with a tiny human figure caught among the strings.",
 "A harpist needs to be able to reach across the strings with both hands. Try imagining a musician large enough to play this one. The people crowded round its base would barely come up to the player’s knee. In this part of Bosch’s Hell the human body has become one of the things the instrument can stretch and hold in place.",
 "Now find the same patch of yellow in the full painting. The person in the harp is very nearly lost. What stands out is a cluster of pale, solid objects at the foot of a panel full of smoke and fire.",
 "From that distance they have much the same appeal as the enormous fruit in the garden next door. Getting closer is what turns the delightful idea of a world full of giant playthings into a rather precise account of how one of them could hurt.",
 "guide/oddities"],
 "29_1/32_5":["Drawing the curtain",
 "A small knot of pink fabric hangs beside the young man’s cheek. The curtain has been gathered up just far enough to let us see a strip of water and sky. A loose fold would be enough to shut out that view altogether.",
 "Closer to us, the young man’s black coat closes almost to his throat. A little white linen shows at the neck. The few fingers visible at the bottom of the picture seem a long way from the knot that controls our view of the landscape.",
 "In Giorgione’s Laura the hand is much more conspicuous. The fingers have taken hold of the fur lining of a red garment. It’s open across the chest, where a thin veil runs from one side to the other. Is she drawing the garment round her or pulling it aside?",
 "A still image can preserve that uncertainty indefinitely. Lotto lets us see the result of somebody drawing a curtain. Giorgione catches a hand in the act, leaving the woman in the picture with the power to decide how much longer we’ll be allowed to look.",
 "guide/dress"],
 "43_5/43_9":["How do you print a patch of light?",
 "Against the white tablecloth in the middle of Dürer’s Last Supper a plate, a cup and a scattering of smaller things stand out. Above the table the heads press so closely together that we have to hunt for the narrow strips of light separating a cheek from a neighbour’s beard.",
 "The woodcut is less than thirteen centimetres high. A woodcutter had to cut away the parts of the block that would leave the paper white. Every little gleam in that dark room needed some attention.",
 "In the much larger engraving of Saint Eustace, Dürer had the opposite task. Each line he cut into the metal could carry ink. Look for the stag among the trees on the right. Its branching antlers are almost lost in the branching wood. Between them, against a patch of pale sky, is a tiny crucifix.",
 "Imagine making that patch of sky with each tool. On the woodblock the cutter has to work round every tine of the antlers, clearing away the wood in between. On the metal plate the engraver can draw the antlers and leave the sky untouched. The white in both prints comes from the paper.",
 "guide/woods"],
 "10_7/26_3":["How much of a man fits in a picture?",
 "Bramante leaves just enough room beside Christ’s head for a view of the countryside. There’s water, a distant shore and even a little vessel on the sill. It’s an extraordinary amount of space to find in a picture where there’s barely room for a pair of elbows.",
 "On our right a cord digs into the upper arm just before the arm disappears behind the body. We can follow the strain across the chest and into the opposite shoulder without ever seeing the hands that have been secured behind him.",
 "Masaccio gives us the full length of Christ on the cross. Then, below the two kneeling figures, he gives us the length of a human body all over again. This time it’s a skeleton, stretched out from one end of the tomb almost to the other.",
 "The skeleton offers a disconcertingly easy way to measure that painted chapel. Most of us know roughly how much room we take up lying down. Bramante asks for a different kind of bodily knowledge. How far back could you draw your elbows before it hurt?",
 "guide/body"],
 "12_3/6_11":["Two ways to put a name to a face",
 "Look just below the feet of the man in the long blue robe. His name, David, is carved there in great dark letters. Higher up he carries a scroll covered in writing. Even if we couldn’t read a word of it, the crown would give us a good start on identifying a king.",
 "The portrait of Margaret van Eyck also comes with an inscription. It tells us that she was the painter’s wife and that she was thirty-three. You won’t find those words in this reproduction. They’re on the frame, just beyond the edges of the image.",
 "What would you remember about Margaret if you had to describe her to somebody tomorrow? I’d start with the two points of hair at her temples and the extraordinary number of little pleats in the white cloth above them.",
 "David has his own memorable arrangement of hair and headgear. But the sculptors at Dijon took the sensible precaution of putting his name down where even a visitor looking up at the underside of his crown could read it.",
 "guide/dress"],
 "18_3/43_1":["The space between finger and thumb",
 "For a moment the twigs of a bare tree seem to sprout from the fingers Christ raises in blessing. The dark branches against the evening sky make the soft, rounded tips of those fingers remarkably easy to pick out.",
 "His other hand, down on the right, closes firmly round a long staff. Try making both gestures at once. One hand has a perfectly ordinary job to do. The other has to be held in a particular position for someone else to recognise what it means.",
 "In Dürer’s engraving a serpent winds round the tree between Adam and Eve. Enlarge the little patch where its head meets Eve’s hand. For a moment the fruit seems to belong equally to the animal and the woman. Adam reaches across a little lower down, his fingers curling inwards.",
 "The whole story of the Fall depends on what happens in the next few seconds. Bellini’s gesture can last for as long as we care to look. Dürer has found the instant when a finger and thumb closing on a piece of fruit could change everything.",
 "guide/touch"],
 "19_1/21_3":["Which way to heaven?",
 "At the bottom of Memling’s Last Judgement people are clambering out of the ground. Above them an angel in armour weighs two people in a pair of scales. To the left a queue has already formed at the foot of a staircase.",
 "Some of those reaching the doorway at the head of the stairs have acquired clothes. You could work out which way to go simply by looking for the people handing out robes.",
 "The left wing of Bosch’s Garden of Earthly Delights looks equally inviting. There’s water to drink, grass to lie on and a remarkable collection of animals. But look for anyone coming across from the crowd in the middle and you’ll draw a blank.",
 "That’s because we’re looking at two different moments in the biblical story. Memling’s people are arriving in heaven at the end of time. Bosch shows Adam and Eve in Eden at the beginning. It’s easy to see the dark scenes of Hell on the right of both paintings and assume the panels on the left must match too.",
 "guide/heaven"],
 "29_11/33_2":["Two words on a scrap of paper",
 "The paper sticking out beside the old woman’s wrist carries the words Col tempo. In English, “with time”. The sentence seems to have been broken off almost as soon as it began. What happens with time?",
 "She supplies an answer by pointing to herself. Her mouth is open and her eyes are fixed on us. It takes very little imagination to hear those two words addressed quite personally to whoever happens to be standing in front of the painting.",
 "Tintoretto has turned his head to look at us too. A sliver of white collar marks where the head ends and the dark mass of the coat begins. Below that there’s no hand to follow, no paper, scarcely even a fold in the sleeve to distract us. We end up looking straight back into the young painter’s eyes.",
 "Put the portraits together and the scrap of paper acquires a second possible destination. It’s hard to look at the thick dark hair and the warm patch of colour on Tintoretto’s cheek without hearing the rest of the old woman’s sentence for ourselves.",
 "guide/time"],
 "45_1/52_1":["Who gets to hold the baby?",
 "The angel nearest us in Filippo Lippi’s painting has a secure grip under the baby’s knee and a very knowing smile. It’s easy to imagine him waiting for us to notice who’s doing the heavy lifting. Mary has brought her palms together in prayer while her son reaches for her.",
 "Look closely at the short distance between their hands. The boy is leaning forward quite confidently. For that to be possible someone has to keep him from tipping straight off his perch.",
 "In the painting by Masolino and Masaccio, the baby sits firmly on Mary’s lap. Both her hands cradle one of his bent legs. The great blue shape of her knees makes a generous seat. Behind them an even larger woman in red, Mary’s mother Anne, extends a hand above the child.",
 "Three generations fit together so closely that it takes a moment to sort out whose hands belong to whom. Lippi separates mother and child by a few inches. Into that little gap he’s managed to fit the pleasure of being wanted and the satisfaction of being useful.",
 "guide/babies"],
 "23_2/9_1":["Where is David looking?",
 "Put a finger over the bottom of each photograph, just high enough to hide the head of Goliath. You’re left with two boys standing with one hand on a hip and the point of a sword turned towards the ground.",
 "Verrocchio’s David holds his elbow well away from his waist. A triangle of daylight opens up between his arm and his tunic. Follow the line of that arm up to his face. His chin is lifted and he looks off to one side, almost as though somebody had called his name.",
 "Donatello’s David looks down. The brim of his hat puts his eyes in shadow. Even with the bottom of the picture covered there’s a strong temptation to follow his gaze.",
 "Now uncover the heads. Verrocchio’s Goliath faces out towards us, his great beard spread across the base. Donatello’s lies on his side beneath the boy’s foot. Once you’ve seen the two faces together it’s hard to look at the tilt of that hat again without thinking of the man below.",
 "guide/heroes"],
 "13_6/19_1":["A church door at the end of time",
 "At the far end of the church in the Seven Sacraments stands a small figure in blue. To get there from the front you’d pass the mourners at the foot of the cross and walk between the great stone columns. The arches get smaller so regularly that you can almost count out the distance in strides.",
 "The side panels show what’s happening in the aisles. People gather round a font on the left. On the far right a priest attends someone in bed. A whole lifetime of occasions for needing the Church fits under one roof.",
 "Hans Memling puts a great dividing line through another crowd. Look for the angel in armour holding a pair of scales. To our left, naked people are being welcomed up steps towards a magnificent church door. On the right, bodies tumble headlong into darkness.",
 "In Rogier van der Weyden’s painting we can imagine moving from one aisle to the other as our circumstances change. Memling has reached the moment of the Last Judgement. Once those scales have settled, there’s no crossing back through the middle.",
 "guide/heaven"],
 "18_8/28_1":["A patch of sky above two heads",
 "Plato and Aristotle have the best-lit entrance in the School of Athens. Just above their heads a patch of blue sky shows through the last arch. On either side of them pale stone rises so high and catches so much light that it takes a moment to decide quite where the building ends.",
 "Raphael repeats the arch at intervals all the way towards us. Each darker band of stone makes that last patch of daylight seem a little brighter. Two men walking out of it would be difficult to miss even in a hall full of people.",
 "Saint Francis has come out of the dark. His shelter is tucked under the rock on the right. The brightest light strikes the cliff above him, picking out every ledge and fracture. Follow the tilt of his face and you’ll find yourself looking towards the upper left, well away from the cave.",
 "Raphael puts the light exactly where he wants us to look. Bellini lets us see what happens when somebody else looks into it. What Francis can see from there remains tantalisingly out of reach.",
 "guide/light"],
 "22_10/22_100":["Where does a pointing finger take you?",
 "The angel in the red cloak looks out at us with the air of somebody sharing a confidence. A finger points across the Virgin’s dark blue dress towards the boy kneeling on the left. He’s John the Baptist. His hands are pressed together and his eyes are on the other child, who is busy blessing him.",
 "A glance from the angel and a pointing finger have brought us all the way round to Christ.",
 "In the Last Supper a finger sticks up just to the right of Christ’s head. It belongs to Thomas, almost hidden behind the man spreading his arms wide. If Thomas were giving directions we’d end up studying the ceiling.",
 "Thomas is questioning Christ, who has just announced that one of the company will betray him. The finger makes us want to know what he’s saying. Leonardo has made the same small movement do two quite different jobs. The angel tells us where to look. Thomas gives a silent painting the unmistakable rhythm of an interruption.",
 "guide/touch"],
 "29_3/30_7":["A gap in the clouds",
 "A thin streak of lightning opens up the sky in Giorgione’s Tempest. Follow the little bridge back towards the buildings and look just above the rooftops, where the cloud turns a particularly deep blue.",
 "Has anybody seen it? The woman feeding a baby looks out towards us. The man on the other bank has his head turned across the water. Neither gives much sign of having noticed what’s going on overhead. We may be the first people here to start worrying about the weather.",
 "In Titian’s Assumption we could find the Virgin with the top half of the painting covered. The men below reach up so emphatically that we know exactly where to look. A pair of raised arms almost bridges the gap between the crowd and the little angels supporting the cloud.",
 "Titian painted for a high altar in Venice. Even a visitor still some way down the church could follow that rush of movement upwards. Giorgione allows us to notice a change in the sky as quietly and privately as we might from our own window.",
 "guide/heaven"],
 "7_4/8_5":["The long way up",
    "How far have Abraham and Isaac walked? In Brunelleschi’s bronze the altar looks as though it might be strapped to the back of the donkey. The little rectangle on the animal’s flank fits so neatly under the carved panel that it takes a moment to separate the two.",
    "The donkey in Ghiberti’s Gates of Paradise has turned its back on us. Just beyond its rump the hillside rises in great broken slabs. I can see how the two men sitting on the right got as far as they did. I wouldn’t care to go any further.",
    "Look how tall those trees have had to grow to reach the altar. Down among the trunks three visitors bring Abraham the news that Sarah will have a son. Up above, the child is already on his knees awaiting the knife.",
    "Brunelleschi was competing for an earlier set of doors in Florence. His angel has to reach across little more than the length of a donkey to save Isaac. Ghiberti’s has a dizzying drop beneath him.",
 "guide/heroes"],
 "11_14/1_6":["How tall is the Queen of Heaven?",
 "Duccio’s angels have found useful places for their hands. Some steady the sides of the throne, others reach towards the upper part of its elaborate wooden frame. There are three angels on either side, one above another. Try finding a floor that could accommodate all six pairs of knees.",
 "In the little altarpiece by Fra Angelico and his workshop, the angels nearest us kneel quite comfortably around the base of Mary’s seat. The surprise comes when you look past them at the two men on the wings. Peter and Paul are enormous beside the figures attending the Virgin. Imagine either of them trying to squeeze under the arch above her head.",
 "On a screen the two pictures can look much the same size. Duccio’s panel is four and a half metres high. In the other work the wings can fold over the central scene like the covers of a book.",
 "The company Mary keeps gives us some idea of her grandeur. How tall must you be for an angel to reach barely as high as the arm of your chair?",
 "guide/thrones"],
 "146_2/49_2":["A landscape small enough to lose",
 "Simon Bening had seven centimetres of height to work with in his Resurrection. By the time he’d fitted in the risen Christ, the guards and the decorative arch there can’t have been much room left for a view. Yet between Christ’s staff and the soldier in blue you can look right across a stretch of country to distant hills.",
 "In the Virgin and Child a similar band of blue runs behind Mary’s head. A clump of trees rises beside the baby. Across the picture, beyond Mary’s dark mantle, there’s a patch of water with trees on the far bank. Cover that small opening and the mother and child seem to draw much closer to the trees in front.",
 "The Metropolitan Museum attributes the figures to Gerard David and suggests that Bening may have painted the landscape. How closely do the two patches of distant blue resemble each other?",
 "A painter used to fitting a whole world on a page only needs the space beside a shoulder to put in miles of country.",
 "guide/miniatures"],
 "18_8/61_1":["The size of a prince",
 "The little man in the splendid red and gold robe has come to pray. He kneels beside Mary in Jacopo Bellini’s painting and looks up at a child who, if he stepped down from his mother’s knee, would be quite a match for the prince in height.",
 "You can just make out a landscape on either side of the group. Buildings climb the slopes, but they offer little help in deciding how tall anybody ought to be. The prince has been given a size appropriate to his position in the presence of the Virgin.",
 "In a painting by Giovanni Bellini, Saint Francis stands beside the entrance to a shelter. Behind him is a fence, and next to the reading desk a wooden stool. We could make a fair estimate of his height from any one of them.",
 "Behind him towers a great wall of rock. Giovanni can give Francis perfectly ordinary human proportions and still convey something of the humility of the kneeling prince. The small plants growing in the cracks come up to Francis’s ankles. The great slabs of rock rise far above his head.",
 "guide/woods"],
 "22_10/22_7":["The light behind Ginevra",
 "A little patch of daylight has got caught in the darkness to the left of Ginevra’s head. Follow the bright curls down the side of her face. The glimmer beside them comes from much further back, through a tangle of juniper branches.",
 "Over on the right the view opens out. A tree stands beside the water and a sliver of its reflection runs down towards the edge of Ginevra’s shoulder. It takes very little blue to suggest a considerable distance beyond the dark bush.",
 "Leonardo does something similar with a much less accommodating material in the Virgin of the Rocks. Look above the angel’s head for a slit of daylight between two pillars of stone. On the opposite side whole mountain peaks are visible through a ragged opening. Mary’s head falls between the two, against the darkest part of the cave.",
 "Cover both openings. The faces still catch the light, but the shelter they seem to enjoy depends on our glimpse of daylight beyond.",
 "guide/woods"],
 "30_16/30_7":["The woman who breaks away",
 "At the foot of Titian’s Assumption a man in red stands with his back to us, one arm reaching up towards the cloud carrying Mary. Several of the men around him have raised their hands too, as if by stretching a little further they might still be able to touch her.",
 "In the late Pietà, completed by Palma Giovane, Mary has Christ close enough to touch. An arm goes behind his shoulders. A kneeling man bends towards the hand hanging down on the right. Most of the effort in this little group goes into keeping the body from slipping any lower.",
 "Then there’s the woman on the left. She steps out towards us, flinging an arm upwards past the great stone blocks of the arch. Her mouth is open. If the people gathered round Christ are speaking quietly, her voice would carry to the far end of a church.",
 "It’s the gesture that once helped a whole crowd follow Mary into the sky. Here it belongs to the one mourner who looks as though she can no longer bear to stay beside the body.",
 "guide/grief"],
 "213_2/42_7":["Getting through to the kitchen",
 "A great cut of meat has been laid across the vegetables. There’s a cauliflower beside it, grapes spilling out of a basket and a bird hanging down from above. Before you could do any cooking in Joachim Beuckelaer’s kitchen you’d have to find somewhere to put the chopping board.",
 "Through the little opening on the right we can just make out Christ standing between two disciples. At Emmaus they will recognise him when he breaks bread. Even when we know where to look, the gleam of a cabbage leaf can be quite a distraction.",
 "In the engraving after Bruegel there’s scarcely room to move between the hearth and the table. A child lifts a pot so high that its head all but disappears inside. Several adults have got their hands into the same dish. At the doorway a remarkably well-fed visitor seems anxious to get away.",
 "Coming from Beuckelaer’s picture, you catch a cruel joke in The Thin Kitchen. The one thing in plentiful supply is room on the shelves.",
 "guide/food"],
 "12_0/12_1":["Who’s at the door?",
 "The man in the black hat has raised his right hand. He’s looking in our direction, though the brim makes it difficult to tell exactly where his eyes have settled. Is he greeting someone?",
 "In the little round mirror at the back of the Arnolfini room you can just make out a doorway with two people in it. That would put them somewhere near us. The raised hand could equally be part of an exchange with the woman beside him. With his other hand he’s holding hers.",
 "Van Eyck gives the man in the red headdress no such distractions. There’s no companion, no window and precious little room for a gesture. The eyes look straight out of the panel. It’s hard to shake the feeling that we’ve been singled out.",
 "Ordinarily we might expect to understand a person better if we could see more of the circumstances in which we met them. Here every extra piece of information about that room gives us another possible explanation for a simple raised hand.",
 "guide/glass"],
 "16_2/2_6":["How far away is the arrest?",
 "On the right of Mantegna’s Agony in the Garden a party of men is making its way out of the city. Look for a band of colour at the foot of the walls. You can follow the road ahead of them round a bend to the place where three disciples are sleeping.",
 "There’s a little time left. Enough, perhaps, for somebody to wake up and warn Christ. High up on the rock, Christ has turned away from the road to face the angels.",
 "Giotto shows what happens when the men arrive. Look above their heads, where Mantegna had room for a whole hillside and a walled city. The air is thick with clubs and flaming torches. One man has even raised a horn to his lips.",
 "There’s barely space for two men to stand face to face. Judas has drawn his yellow cloak round Christ to identify him with a kiss. The distance we’re measuring now is the gap between their faces.",
 "guide/danger"],
 "19_1/20_4":["Who towers over the crowd?",
 "On the left wing of the Nativity, Tommaso Portinari kneels in black in front of his two sons. The hand of the saint above him is big enough to cover most of his head. On the opposite wing two enormous women stand guard over his wife and daughter.",
 "In Memling’s Last Judgement the naked men and women scrambling out of the earth look tiny beside the angel holding the scales. But compare them with one another. Which of them might have been rich enough to pay for an altarpiece?",
 "There is a candidate in one of the pans. Just to the left of Michael’s feet a naked man kneels with his hands together. In the enlarged detail linked below you can see why he has so often been taken for the banker. Conservators have found that somebody painted his head separately on a scrap of tin foil and stuck it over the paint already there.",
 "We know more about the metal than we do about the sitter. If the identification is right, Tommaso has lost his fine clothes and his entire household. He does, however, appear to have been saved.",
 "guide/patrons"],
 "22_100/26_3":["What happens when Christ can no longer reach out?",
 "Christ’s arms make a broad triangle in the middle of the Last Supper. One hand lies open, palm upwards. The other turns towards the food. Even with the table crowded with plates, glasses and other people’s hands, there’s room for him to do both things at once.",
 "The disciples are less fortunate. An elbow juts out, a head ducks under an arm, a hand has to reach past somebody’s shoulder to attract a friend’s attention. Nobody seems quite sure what to do with the news of the betrayal.",
 "Bramante takes away almost all the space on either side of Christ. Look for the band around the upper arm on our right. It presses into the flesh, and both forearms disappear behind his back. The small view through the window makes the confinement especially acute. There’s a whole landscape within sight of a man who can barely move.",
 "On Leonardo’s table Christ rests an open palm. Within hours of this meal he will have lost the freedom to put his hand where he pleases.",
 "guide/body"],
 "22_100/34_7":["Where is Christ at the wedding?",
 "Veronese has seated Christ directly beneath the men cutting up meat on the terrace. His is the first face below the rail, halfway across the enormous Wedding at Cana.",
 "Coming to the table from the other direction takes longer. First there are the dogs, then the musicians, then a great many people keen to know what’s in the jars on the right. The wedding party has run out of wine and Christ has turned water into more. Some of the guests are in a better position than we are to see the result.",
 "Leonardo puts Christ in exactly the same seat at the Last Supper, in the middle of the far side of a long table. This time there’s a clear stretch of white cloth in front of him and daylight beyond his head.",
 "Back at the wedding, the one person who could explain the sudden improvement in the wine supply is sitting quietly behind the band.",
 "guide/supper"],
 "65_4/65_8":["How much ink goes behind a face?",
 "The space between the heads of the two Saxon princes is almost blank. A few lines curve over them and a small shield sits in each upper corner. That’s quite enough to suggest that Frederick and John have come to stand together at an arched opening.",
 "The ledge at the bottom does most of the work. A string of beads spills out of a pair of hands and comes to rest on it. On the right a fist in a splendidly gathered cuff comes so far forward that the knuckles almost touch the little tablet bearing Cranach’s mark.",
 "For his portrait of Martin Luther, Cranach filled the space behind a single head with hundreds of close horizontal lines. Stop for a moment at the bridge of the nose. The lines end so precisely against the pale face that you could trace the profile by following their ends alone.",
 "The princes have a window to lean out of and plenty of room for their possessions. Luther’s nose almost touches the edge of the print. Yet it’s his face that would be easiest to recognise in silhouette.",
 "guide/drawing"],
 "12_0/33_2":["A glance over the shoulder",
 "Follow the thin white line of collar just below Tintoretto’s beard. It slopes down from behind his ear and vanishes into the dark coat. His shoulder is coming towards us, his face is turning round and his eyes seem to have got there a fraction ahead of the rest of him.",
 "Van Eyck’s man in red could probably hold his position for quite a while. The little triangle of white at his throat sits almost directly below his mouth. The face turns slightly to one side, just enough to give one cheek more room than the other. A tiny adjustment of the eyes brings him into direct contact with us.",
 "A painter making a self-portrait has to keep glancing away from the work to find his own face in a mirror.",
 "Tintoretto makes that interruption look wonderfully convincing. It’s tempting to see a painter checking his reflection in the other portrait too. We know who painted it. Whether the man in the red headdress is Jan van Eyck himself remains an open question.",
 "guide/self"],
 "16_7/17_14":["What can the children get into?",
 "A child has got halfway up the side of the wine vat. We see him from behind, one leg dangling and the other bent as he tries to get a purchase on the wood. Near his feet two more children are fast asleep on the ground.",
 "Look along the rim of the vat in Mantegna’s engraving. One of the men has tipped so far sideways that a companion is having to hold him up. For once the children on the floor seem to have found the most comfortable place at a party.",
 "Botticelli has given the best place to Mars. The god of war has stretched out beside Venus and fallen sound asleep. What could the little satyrs playing around him do with all that unattended armour?",
 "One has wriggled inside the breastplate. Another has pulled the helmet over his eyes and right down to his shoulders. Beside the boy stretching for the rim of the vat, he’s a lovely reminder of how big the possessions of adults can seem to a child.",
 "guide/sleep"],
 "19_8/20_4":["Finding Maria in a crowd",
 "In Memling’s portrait of Maria Portinari a broad band of white fur curves down from her shoulders and crosses on her chest. That collar makes her easy to pick out near the bottom left of the altarpiece’s right wing. There she is in black, with a little girl kneeling behind her.",
 "The necklace is another matter. Memling has left enough space between her chin and the collar for us to see how each little loop hangs against her skin. Hugo van der Goes has fitted the same piece of jewellery into a few bright strokes.",
 "The triptych arrived in Florence in May 1483. Tommaso Portinari, who had managed the Medici bank in Bruges, had to borrow the money to ship it. A few months earlier he had sold jewellery in Rome to help pay his debts.",
 "Did the necklace go too? The art historian Susanne Franke suggests that some of the jewels worn by Maria and her daughter may have been in that sale. The people who unpacked the picture in Florence could have seen the family wearing things they no longer owned.",
 "guide/dress"],
 "22_100/2_7":["What can you tell from someone’s back?",
 "The two people closest to us in Giotto’s Lamentation have turned their backs. One wears a pale yellow cloak. The other sits hunched inside a great mound of green cloth. All we get of the head above it is a patch of white.",
 "Yet it’s fairly easy to guess what each is doing. Follow the slope of the yellow shoulders towards Christ’s head and the steeper bend of the green back towards his legs. The body lying between them seems to have drawn both women down to the ground.",
 "Leonardo seats the entire company at the Last Supper on the far side or at the ends of a long table. We have the considerable advantage of seeing the men’s faces as they hear that one of them will betray Christ. Try looking only at the rise and fall of the shoulders.",
 "Some men recoil. Others lean eagerly across a neighbour. Giotto can afford to hide two faces because, for those two women at least, there’s only one direction left to turn.",
 "guide/grief"],
 "32_10/32_7":["What would a collector show you first?",
 "Andrea Odoni has a splendid assortment of things to show a visitor. There’s a stone head in the foreground looking off to our right, a torso with no head at all behind his shoulder and a scattering of small objects on the green cloth. Of all these treasures he’s picked something small enough to sit in the palm of his hand.",
 "He holds it out towards us. The other hand rests against his chest, close to a little cross on a chain. We have to decide how much importance to give that small object beside the fur collar when the collector is so generously offering us a closer look at another.",
 "Lorenzo Lotto gives Brother Gregorio almost exactly the same division of labour. One hand holds a book open, the other presses against his chest. The friar has closed his fingers into a fist. We couldn’t take that gesture for a casual adjustment of his clothes.",
 "In both portraits the object easiest to identify tells us how the man spends his time. What matters most to him may lie closer to the hand at his chest.",
 "guide/books"],
 "43_15/43_17":["A coat of arms anyone could claim",
 "Two little shields fit neatly into the top corners of Dürer’s portrait of Frederick the Wise. Between them the Elector of Saxony wears a broad hat at a jaunty angle. Below his fur collar a tablet gives his name and titles in Latin. Anyone still uncertain whose portrait they’ve been given has most of the bottom third of the print in which to find out.",
 "There’s only one shield in the other engraving and it’s enormous. A helmet sits above it, topped by a spectacular pair of wings. A young woman in a fine dress stands beside it with a shaggy companion leaning in close to her ear.",
 "On the shield the light catches the smooth dome of the skull. The sockets sink back into darkness and the teeth cast tiny shadows. The skull has almost as much presence as Frederick’s face.",
 "A coat of arms usually allows one family to distinguish itself from all the others. Dürer has gone to considerable trouble to invent a device to which every family in Europe has an equally good claim.",
 "guide/death"],
 "12_0/6_13":["The shadow under a hat",
 "Behind Daniel’s ear a thick fold of his headdress curls out and down, hollowing out a little cave of darkness. Higher up, a thin line of shadow separates the cloth from his forehead.",
 "Daniel is carved in limestone. A change in the direction of the light at Dijon could bring out a curl of hair that’s almost invisible in this view. From below, the strong line of the nose and the jut of the beard would still give away which way the prophet was looking.",
 "Van Eyck has built an even more elaborate arrangement of cloth around his sitter’s head. Some of the deepest folds are very nearly black. Look just above the eye on our right, where the roll of red turns the corner towards the ear. Even in that sheltered spot the painter has allowed a little light to reach the skin.",
 "A sculptor can give a shadow somewhere to fall. Van Eyck gets to decide exactly how dark it will be when it gets there.",
 "guide/stone"],
 "17_14/24_4":["Who’s in charge of the weapons?",
 "A helmet with a small pair of arms is making its way across Botticelli’s painting. The little creature underneath has pushed its head so far inside that it would be a wonder if it could see where it was going. Fortunately there’s help at hand with the long shaft of the lance.",
 "The equipment belongs to Mars, god of war. He’s asleep beside Venus, and for the time being a piece of armour is the best toy in the world.",
 "Perugino has scattered small children among a crowd of adults fighting over the rival claims of love and chastity. Look near the bottom left for a child with a bow. Further across, another small figure is mixed up in a struggle with a much larger opponent. Even the patch of sky between the trees has a flying combatant.",
 "Even the most powerful adult is vulnerable to a child with a bow if that child is Cupid. Perugino’s little fighters deserve to be taken seriously. Botticelli manages to show us how thoroughly love has disarmed the god of war without waking him up.",
 "guide/war"],
 "1_9/224_3":["Does the angel have to knock?",
 "In Guido da Siena’s picture Gabriel has come down so fast that the long feathers of his wings still trail behind him. A little tree stands in the space between him and Mary. His hand reaches towards its branches. A few more strides across the open ground would bring him to the pink tower.",
 "Mary is already looking towards him. Wrapped in her dark cloak, she stands so close to the wall that it almost seems to have been built around her.",
 "Duccio brings the two figures much closer together. Here Gabriel has already crossed the threshold. A row of little arches runs along the back wall, tying the two parts of the building together. Yet Gabriel’s fingers stop just short of a slender column. On the other side Mary has an arch all to herself and a dark doorway at her back.",
 "Try covering that column with a finger. The gesture suddenly seems much more intimate. Duccio has found a way for an angel to enter a house and still leave the person he’s come to see a little privacy.",
 "guide/angels"],
 "22_7/29_1":["Can a plant tell us a woman’s name?",
 "The Italian word for juniper is ginepro. Say it aloud beside Ginevra and you can hear why Leonardo might have chosen that particular bush to grow behind Ginevra de’ Benci. Its prickly sprays spread right round her head, dark enough to make the curls at her temples shine.",
 "The leaves behind Giorgione’s sitter are much broader. You can pick out the long central vein of a leaf and follow it almost to the tip. They’re laurel leaves, and the resemblance between lauro and Laura has helped give this portrait the name by which we know it today.",
 "In one case we have a name and recognise a possible play on it. In the other we’re tempted to work backwards from a plant to the identity of a woman whose name we don’t know.",
 "Look again at the laurel. Some of those leaves could almost be woven into the sitter’s hair. Giorgione has made the association wonderfully close. It’s still a considerable leap from there to an introduction.",
 "guide/flowers"],
 "33_3/34_4":["The people who missed the miracle",
 "High on the left of Tintoretto’s painting a man has clambered up for a better view, one bare foot planted on the base of the column. It’s an excellent position for seeing the man stretched out on the ground. It’s a surprisingly poor one for noticing Saint Mark hurtling down from above.",
 "Follow the faces round the crowd. Some people look down at the broken tools. Others turn towards the seated man on the right, who’s being shown what has happened to the instruments of torture. We have a considerable advantage over almost everyone here.",
 "In Veronese’s painting a woman has sunk to her knees before Christ. The people closest to her bend over to help. A little further back, heads still turn towards the edge of the picture. News of what’s happening has barely travelled a couple of feet.",
 "The National Gallery suggests that we’re seeing the conversion of Mary Magdalene, though the identification is debated. Even in the best position in the room we’re left with a difficulty the spectators share. We can see a woman collapse. How would we recognise a change of heart?",
 "guide/crowds"],
 "146_1/150_1":["A window and a circle of blue",
 "Simon Bening has turned away from his work with his spectacles still in his hand. Behind him the little diamonds of glass in the window make a grid against which it’s easy to measure his head. Count how many panes it takes to get from his cap to his chin.",
 "Follow the curve of his black cap. Behind it the little diamonds are full of green and gold. On the right, beside his forehead, the glass turns almost white. That change in the light takes place over a few millimetres. The whole portrait is only eight and a half centimetres high.",
 "The painter of Elizabeth I had a different difficulty. Her dress is so dark that the shoulders almost disappear into the blue. A fine edging of gold picks them out again. Higher up, against the same blue, you can see individual pearls beside her cheeks and a flower tucked into her hair.",
 "The miniature of Elizabeth was once attributed to Bening’s daughter Levina Teerlinc. The Royal Collection now lists it as British School. At this scale a whole window and a thread of gold can do much the same job.",
 "guide/miniatures"],
 "22_10/22_102":["The finger Leonardo left out",
 "There are two small boys in Leonardo’s grotto. The one on the left has put his hands together in prayer. The one on the right raises two fingers in blessing. Once you’ve spotted that exchange you can tell who’s who. The child giving the blessing is Jesus. The other is the young John the Baptist.",
 "In the Paris painting, look for the angel in the red cloak. The angel looks out at us and points straight at John. It’s an oddly emphatic gesture for such a quiet gathering. Follow the finger back towards the wrist and you’ll see how neatly Leonardo has fitted it between Mary’s hovering hand and the head of Jesus. Three hands, one above another, each doing something different.",
 "In the London picture that middle hand has gone. The slender cross beside the praying child helps identify John, and the angel looks across the group. Try following that glance. You’ll probably arrive at John again, but there’s a small pleasure you lose along the way. In Paris somebody inside the picture seems to have noticed our arrival and taken the trouble to tell us whom to look at.",
 "guide/touch"],
 "10_3/22_100":["How long does it take to hear the news?",
 "The man in the short orange tunic has a problem. He’s come to collect a tax, and the two men in front of him are pointing towards a lake. What sort of answer is that?",
 "Masaccio lets us see the explanation. Christ tells Peter to catch a fish and take a coin from its mouth. Peter, the grey-haired man pointing in the same direction, turns up again at the water’s edge on the far left. Over on the right he’s back in his cloak, handing over the money. The tax collector has had to wait. We can see the whole transaction at once.",
 "Leonardo gives us another long stretch of wall to travel across in the Last Supper. Christ has just said that one of his companions will betray him. Some of the men are already deep in conversation. Others still have their hands in the air. At the far right a man turns to his neighbour as if he needs to hear the words again.",
 "By the time we reach the end of Masaccio’s picture the bill is paid. At the end of Leonardo’s table the news is still sinking in.",
 "guide/time"],
 "10_3/2_6":["Finding Christ in a crowd",
 "Take away the haloes for a moment. In Giotto’s painting of the arrest it would still be easy to pick out Christ. A man in a great yellow cloak has wrapped him up almost to the chin and brought his face within inches of Christ’s. Everyone carrying a torch or a weapon now knows where to go. Judas has done exactly what he promised when he agreed to identify Christ with a kiss.",
 "Masaccio also puts someone between us and Christ. This time it’s a tax collector. He stands with his legs apart, one hand held out for payment. For all the room he takes up, he leaves us a remarkably clear view of Christ’s answer.",
 "Follow Christ’s extended arm to the left. Peter takes up the gesture and points further still, out past the last man in the group towards the water where he’ll find the money.",
 "Masaccio can send us halfway across a landscape with two pointing hands. Giotto makes it almost impossible to look away from the space between two mouths.",
 "guide/crowds"],
 "12_1/12_10":["Two more people in the room",
 "The easiest way to find the mirror in the full portrait is to look just above the couple’s joined hands. Van Eyck has hung it in the narrow strip of wall between their heads. At this distance the frame looks rather like a flower.",
 "In the enlarged detail the bright stripe curving down the left of the glass is the window. The red on the opposite side belongs to the bed. Between them you can make out the backs of the two people we’ve been looking at. And beyond those two, in a doorway, are two more figures, one in blue.",
 "Where would that door have to be? Go back to the whole painting. The window and bed extend towards us, the dog stands at our feet and the floor runs out at the bottom of the frame. The doorway must be somewhere on our side of the room.",
 "It’s tempting to give the visitors names, especially with van Eyck’s signature just above the glass. We can be more certain of where the visitors stand. We’ve been looking at this couple from much the same spot.",
 "guide/glass"],
 "12_0/28_3":["An audience with the Pope",
 "It’s surprisingly difficult to look at the folds of the red headdress in Jan van Eyck’s portrait. Every time you get as far as the man’s forehead you meet his eyes again. Even the dark line of his lower eyelids is sharply drawn. He seems to be taking at least as much interest in us as we are in him.",
 "Pope Julius II would be a much easier man to study at leisure. His eyes are lowered. We can look down at the top of his cap, inspect the rings on his fingers and see how one hand curls round the end of the chair arm. The white beard rests against a great expanse of red.",
 "Try covering the lower half of Raphael’s portrait. Some of the impression of weariness goes with it. The weight of those forearms on the chair and the loose fall of the handkerchief have been helping us read the face.",
 "Raphael has given us the sort of access to a pope that few people could have enjoyed. Van Eyck’s sitter, close enough for us to count his wrinkles, keeps us at a more formal distance simply by looking back.",
 "guide/kings"],
 "12_3/22_7":["What frames a face?",
 "Margaret van Eyck’s white headdress takes a wonderfully roundabout route from one shoulder to the other. It goes up in pleats, turns a sharp corner above her ear, dips across her forehead and flares out again. Against the black behind her, even the smallest ripple along its edge is easy to follow.",
 "In Leonardo’s portrait of Ginevra de’ Benci there’s a dark shape around the head too. At first it looks almost as solid as Margaret’s headdress. Then little patches of sky begin to show through the spiky leaves. The juniper bush grows behind her, and there’s a stretch of water and a line of trees further away still.",
 "The Italian word for juniper, ginepro, sounds rather like Ginevra. Her name is almost hidden in plain sight. See what else the bush does when you look at the curls beside her cheeks. Where the light catches them, it takes a moment to separate a lock of hair from a spray of foliage. Van Eyck gives Margaret an edge we can trace precisely. Leonardo lets the garden come so close that we occasionally lose Ginevra’s.",
 "guide/faces"],
 "15_2/15_7":["Can you see what the riders are chasing?",
 "Saint George could hardly miss. His lance runs from high on the right straight into the dragon’s head. Uccello has even given us a second way to find the creature. Start with the princess on the left and follow the thin line she holds, as though she were out for a walk with an exceptionally difficult dog.",
 "The riders in the forest have dogs enough. Pick one of the pale hounds near the front and try to work out which animal it’s after. A tree trunk interrupts the chase, another dog crosses its path and a little further on it becomes hard to tell one running animal from the next.",
 "Stand back and there’s very little doubt about the direction of the hunt. The gaps between the trees narrow towards the middle, and the riders on either side appear to be converging on the same stretch of dark woodland.",
 "Uccello lets us see exactly where the hunt is going while leaving us wonderfully uncertain of its chances. With Saint George we can see the outcome before we’ve even had time to worry about the princess.",
 "guide/horses"],
 "15_4/16_8":["Looking along a body",
 "Just below the tail of the white horse in Uccello’s battle there’s a pair of feet pointing towards us. Follow the armoured legs back into the picture. A whole soldier fits into a strip of ground so narrow that a horse might step across it.",
 "Painters call this effect foreshortening. You can see why it works by holding a pencil at arm’s length and turning one end towards you. Almost the entire length of the pencil disappears behind the end. A body is a trickier proposition. Make the feet too large and there’s a risk that very little of the person will be visible behind them.",
 "Mantegna gives us a chance to see how carefully a painter can judge that risk. Christ’s soles are near enough for us to see the wounds, yet we can follow the folds of the cloth over his knees, the rise of his chest and the tilt of his head on the pillow.",
 "In the battle, looking along the soldier’s body brings home how little room he has among the horses. Mantegna clears almost everything else away. We have all the time in the world to look, and nowhere else to stand.",
 "guide/war"],
 "16_8/27_2":["What holds the body up?",
 "The edge of the stone slab in Mantegna’s painting is easiest to find on the right. Follow it up past the folds of the sheet to the little jar near Christ’s head. It’s a long, straight edge. You could make a fair guess at the shape of the slab even if the whole of its other side were hidden.",
 "Try the same exercise with Mary’s knees in Michelangelo’s Pietà. One rises under the bend of Christ’s legs. The other disappears into a mass of drapery beneath his upper body. How wide apart would her knees have to be to make a resting place for a grown man?",
 "A clue to the effort involved lies just below his shoulder. Mary’s hand cups his side just under the armpit. A little ridge of flesh rises above her fingers. His own arm hangs loose beside her.",
 "Mantegna has a pillow to take the weight of Christ’s head and stone beneath the length of his back. Michelangelo gives much of that work to a mother. The small pressure of her fingers makes it possible to feel something of what she’s holding.",
 "guide/weight"],
 "16_8/2_7":["Where would you kneel?",
 "Two of the best places in Giotto’s Lamentation have already been taken. A woman with her back to us sits close to Christ’s head. Another, wrapped in green, sits further along his body. Between their shoulders we get a glimpse of Mary bringing her face down to her son’s.",
 "There’s a temptation to lean forward to see past them. Look up a little and you’ll find a man in pink doing almost exactly that. His arms fly out behind him as he bends. Even the angels seem to be trying to get a better view of what has happened on the ground.",
 "Mantegna leaves a place free at the foot of the slab. From here we can see Christ’s face quite clearly. The awkward thing is that we have to look past the wounds in both feet to get there. At the left edge Mary lifts a cloth to her eye. We’re close enough to see the creases in her skin.",
 "Giotto lets us share the impulse to draw nearer. Mantegna puts us so close to the body that we may find ourselves wanting to step back.",
 "guide/grief"],
 "17_12/17_14":["A blast in the ear",
 "In Venus and Mars one of the little satyrs, a boy with a goat’s legs, has got hold of a large shell. He’s blowing into it at point-blank range beside the sleeping god’s ear. If you’ve ever been woken by a child who has just discovered how to make a noise, you may have some sympathy for Mars.",
 "So far the experiment seems to have failed. Mars’s mouth hangs open, his head has tipped back and the other satyrs are getting away with his weapons. Venus, wide awake at the other end of the painting, has a splendid view of the proceedings.",
 "On the far right of Primavera another pair of cheeks is puffed out. This time it’s Zephyrus, the west wind, catching hold of Chloris. Flowers spill from her mouth. Immediately beside her walks a woman in a flowered dress, scattering more blooms from a fold of cloth.",
 "In the story Botticelli is telling, Chloris becomes Flora, goddess of flowers. We can see the beginning and end of that transformation in the space of a single breath. Back beside the sleeping Mars, we’re still waiting for an eyelid to twitch.",
 "guide/wind"],
 "19_7/19_8":["The missing picture between a married couple",
 "Tommaso Portinari looks towards the right edge of his portrait. Maria looks towards the left edge of hers. Put Tommaso’s portrait on the left of the pair and they seem to be looking at one another across a very narrow gap. It’s an appealing arrangement for two portraits associated with a marriage.",
 "Their hands make it rather less convincing. Both have pressed their palms together in prayer. Tommaso’s fingertips climb quite high against his dark coat. Maria’s hands are tucked down in the corner, half hidden by her sleeve. Each has turned enough for us to see the hands in profile, pointing towards the space between the panels.",
 "There used to be a third picture there. These portraits were the wings of a folding devotional painting. Its centre is missing, so we know more about the two people praying than we do about the image they prayed before.",
 "Imagine a panel as wide as one of the portraits between them. Memling could show the couple doing something together even though neither of them needed to catch the other’s eye.",
 "guide/patrons"],
 "22_100/28_1":["Can you walk into a painting?",
 "The long edges of the ceiling in Leonardo’s Last Supper lead straight towards Christ. So do the tops of the hangings along the walls. It takes surprisingly little effort to imagine walking down the length of that room towards the bright windows at the far end.",
 "There is, of course, a table in the way. It stretches almost from wall to wall. We can see the expression on nearly every face beyond it, but to join the company we’d have to squeeze round one end and find room among thirteen people.",
 "Raphael gives us a similarly persuasive view into the distance in the School of Athens. One arch opens into another and two men are walking towards us from the far end of the hall. Here we can actually see the floor we’d have to cross to meet them.",
 "Even the man sprawled on the steps has left us a way round. We could stop to look over a shoulder at a book or join the group bending over a diagram on the right. For a painting devoted to the life of the mind, it’s remarkable how many of the thinkers are on their feet.",
 "guide/square"],
 "22_100/5_2":["A place at the table for Judas",
 "Pietro Lorenzetti has gone to considerable trouble to give everybody a seat. Each short section of the bench has a decorated panel on the outside. Follow those panels round the near side and you can almost count the guests from the furniture alone.",
 "Which one is Judas? There are several men with their backs to us, and a column gets in the way of a particularly interesting exchange on the left. Look for the man leaning across the table just to the left of that column, below the bearded man in yellow. His mouth comes up to the food Christ offers him. In the Gospel of John, this is how Christ identifies the disciple who will betray him.",
 "Leonardo gives us a clear view across the table. Find the youngest, beardless face just to our left of Christ. In front of him a man with his face in shadow draws back, his elbow jutting towards us over the table. That’s Judas. His other arm reaches towards the food.",
 "Once you’ve picked him out, look how closely his head fits among the heads of his neighbours. The disturbing thing about Leonardo’s Judas is just how easily he could have passed for one of the others.",
 "guide/supper"],
 "25_2/25_5":["A small hand on a red coat",
 "On the shelf behind Giovanna the jewels and book are spaced well apart against the dark recess. Beside her neck someone has pinned up a scrap of writing. Its Latin verse wishes that art could capture the mind and character of the sitter as well as her appearance.",
 "Ghirlandaio has a different way of telling us about the old man in the red coat. A child has laid a hand on his chest. The fingers spread comfortably over the cloth and the boy has tipped his head right back to look up into the man’s face.",
 "Cover the child for a moment. The swelling on the old man’s nose is probably the first thing you notice. His lowered eyes give very little away. Bring the boy back and it’s possible to see the beginnings of a smile in the line of the man’s mouth.",
 "We can’t put a name to either of them with any confidence. Yet we have a glimpse of just the quality that the writer of Giovanna’s verse wished a painter could preserve.",
 "guide/faces"],
 "27_4/27_5":["A knee to lean on",
 "How long could you keep a book that close to your nose? Michelangelo’s Persian Sibyl has lifted hers almost to eye level and bent her head over the page. The bottom edge of the book comes so close to her chin that there’s barely room for a finger to turn the leaf.",
 "She could keep this up for some time. Follow the pale sleeve down to the elbow. It rests across her lap, well back from the knee under that great mound of pink fabric.",
 "Elsewhere on the Sistine Chapel ceiling Adam has drawn his knee up to meet his elbow. His wrist droops and the fingers fall away. God, coming towards him at speed, makes up nearly all the distance between their hands.",
 "Both figures have a support for the arm. What a difference a wrist makes. The old prophet strains to bring the words within reach of her eyes. Adam barely lifts a finger to receive the gift of life.",
 "guide/books"],
 "42_22/42_23":["Can you tell the season from the tools?",
 "On the near hillside in The Gloomy Day a man in red leggings and a blue-green jacket has raised a blade above his head. A little to his left someone else bends down among the trees and a tangle of cut branches lies on the ground.",
 "It takes a moment to spot the workers because the most dramatic thing in the landscape is happening behind them. Out on the water boats are in trouble. The sky has gone almost black above the trees. Down in the village a patch of light still catches the roofs.",
 "In Haymaking three women walk along the road. The teeth of a rake stand out against the pale field behind them. Further back, beyond the horses, you can see the little heaps into which the cut grass has been gathered.",
 "Both paintings belong to Bruegel’s series of the seasons. Try covering the sky in each. Even with the weather hidden, a blade raised to cut a bare branch puts us in the cold part of the year. By the time the women need their rakes, a whole field of grass has grown tall enough to cut.",
 "guide/harvest"],
 "42_23/42_24":["Who has the right of way?",
 "On the road in Haymaking three women carrying tools pass a line of people balancing baskets on their heads. There’s a rider too, and room to spare. You could step into the picture and set off in either direction without inconveniencing anybody very much.",
 "Now try walking against the traffic in The Return of the Herd. A white cow with a black patch on its back is crossing directly in front of us. Just beyond it the broad backs of several more cattle fit together so closely that it’s a puzzle to match the legs to their owners. The man behind the white cow has to lean well forward to reach across the herd with his stick.",
 "The road is still visible further up on the left. By the time the animals get there we see them almost entirely from behind, disappearing between the trees.",
 "Bruegel gives us a glorious view of the river valley beyond. Yet for anyone bringing those cattle home the most pressing question about the landscape is probably how to get the last animal round that bend before the first one wanders off.",
 "guide/journeys"],
 "43_21/43_22":["Two ways of signing a self-portrait",
 "In the portrait Dürer painted at twenty-six there’s a particularly fine view out of the window. Beyond a strip of water the hills rise towards blue mountains. Just below the window he’s found a convenient stretch of wall on which to write his name and age.",
 "The young man himself sits at an angle, one sleeve coming towards us. His hair falls in long, carefully separated curls over his shoulder. Down at the bottom of the picture his gloved hands are almost cropped out. There’s no brush or palette to give away his occupation.",
 "In the later portrait the window has gone. The writing hangs in the dark on either side of his head. His initials are easy to spot on the left, their gold lines standing out almost as clearly as the highlights in his hair.",
 "Where the bare fingertips part the hairs of his coat we can admire the delicacy of the brushwork and the fingers capable of it in the same small patch of paint.",
 "guide/self"],
 "181_1/183_1":["A crowd you can hold in one hand",
 "Some of the spectators in Giovanni Mansueti’s painting have secured excellent places at the windows. Others have come by boat. One man stands high in the stern with his back to us, his legs spread for balance. From there he can see over the heads of the people on the waterfront to the procession crossing the bridge.",
 "You could spend a long time finding individual faces in this Venetian square. The canvas is more than four and a half metres wide. The anonymous blue glass goblet beside it measures less than eight centimetres across the cup.",
 "Yet here too a crowd has gathered in front of a row of buildings. Near the middle we can still pick out the colours of their clothes and the gestures of their arms. Towards either edge the bodies narrow and begin to overlap as the glass curves away.",
 "Mansueti can keep adding spectators by opening another window in a distant house. The glass painter has another resource. In the hand of someone turning the goblet the people at the edge would come forward, one after another, to take their place in the middle.",
 "guide/city"],
 '42_23/42_25':['Two ways home',
 'The hunters have reached the top of the hill. We have a much better view than they do of the steepness of the descent, because Bruegel lets us see a succession of roofs below their feet. By the time the men reach the frozen ponds they will be as small as the people skating on them.',
 'In Haymaking the people with baskets on their heads are walking away from us too. The women with the rakes are coming the other way. We have a chance to see their faces. Beyond them lie fields, a village and a great distance of blue country. Almost any of it could be behind them by now.',
 'These two paintings belonged to the same series. Side by side they give us time to follow the hunters all the way down the hill, while another few steps will take the women with the rakes clean out of the picture.',
 'guide/snow'],
 '0_1/2_10':['The space beneath the throne',
 'Four men have found shelter under Mary’s seat. Two of them share the big arch in the middle. The others each have a small opening of their own. With their scrolls and beards, Cimabue’s prophets look quite at home in the foundations of an enormous piece of furniture.',
 'There would be nowhere for them to go in Giotto’s painting. That part of the picture is occupied by steps. Two kneeling angels have brought flowers to the foot of the throne and there is just room to pass between them. For the first time I find myself wondering how high I would have to lift my foot.',
 'In both paintings Mary towers over her attendants and the gold goes on for ever. The difference for anyone standing below lies in those few steps. Giotto has left the way up open.',
 'guide/thrones'],
 '3_1/11_1':['How to receive an angel',
 'In the Annunciation signed by Simone Martini and Lippo Memmi the words travel in a straight line from Gabriel’s mouth. Mary bends away from them. There is an awkward kink where her head meets her shoulder, and one hand draws the edge of her cloak towards her face. A moment ago she was reading.',
 'Fra Angelico gives the two figures a little more time to get used to one another. Gabriel inclines his head and folds his arms across his chest. Across the space between them Mary has made almost exactly the same gesture. Even the column dividing them seems to give each a place to bow.',
 'The words of the greeting would have been familiar to people who prayed to Mary. For Mary it was the first time. One painter lets us feel the interruption. The other gives us the beginnings of a reply.',
 'guide/angels'],
 '10_7/12_1':['Where would you stand?',
 'Somewhere below the feet of the man on the cross is an excellent place from which to admire Masaccio’s ceiling. The rows of square recesses narrow so sharply towards the back of the chapel that we can almost feel our heads tipping back to follow them.',
 'The ceiling in the Arnolfini Portrait is easy to overlook. A chandelier hangs from it, a bed crowds up against it and there is a much more tempting object a little further down the wall. The round mirror between the couple shows two more people at the entrance to the room.',
 'Imagine asking someone inside each painting to point to us. In the chapel the long edges of the vault would help them judge the height of our eyes. In Van Eyck’s room one of the couple could simply look in the glass. The rather unnerving thought is that they might already have done so.',
 'guide/rooms'],
 '9_8/9_1':['What became of the giant?',
 'Both young men have a hand at the hip. Both have a head at their feet. It is quite possible to spend some time with Donatello’s marble David before noticing the second of these facts. The folds of his robe run almost to the ground and the curls below them seem at first to belong to the same cascade of stone.',
 'The bronze David has very little between his hat and his boots to distract us from the long descent to Goliath. The sword takes us down there too. Sunlight or a lamp can pick out a patch of polished knee and leave the giant’s face almost entirely in shadow.',
 'A boy has beaten a giant. How do you give the boy all the height and still convey the size of his opponent? In the bronze a single head almost fills the space on which the victor stands.',
 'guide/heroes'],
 '43_11/43_13':['A very busy sort of idleness',
 'Saint Jerome is so far away that it takes a moment to make out the small figure working at the desk. Between us and him are two resting animals, a broad stretch of floor and a particularly inviting patch of sunshine. Getting across the room without waking anybody would be quite an achievement.',
 'In Dürer’s other engraving the winged figure is close enough for us to see the fingers curled against the cheek. The other hand holds a pair of compasses. Enough equipment lies about to keep several people occupied. The eyes are wide open. It is much harder here to say what will get done today.',
 'Dürer dated both prints 1514. Together they make a lovely puzzle about the appearance of concentration. We take it on trust that the distant scholar is absorbed in his work. The closer we get to the other face, the less certain we can be about what is occupying that extraordinary mind.',
 'guide/tools'],
 '43_20/43_22':['Seven years in the life of a hand',
 'In 1493 Albrecht Dürer gave himself a small problem. He had to find a way of holding a prickly plant for as long as it takes to be painted. The stem slips between the fingers, low down at the edge of the portrait. The plant has room to spread into the dark just above his hands.',
 'Seven years later the hand has moved up the picture. There is no plant. The fingertips part the fur of the coat almost directly beneath the beard. It is a very small disturbance in a portrait so carefully balanced that we could fold it down the nose and bring the two eyes together.',
 'We tend to date a face by the changes in it. The hand gives a rather different account of the intervening years. Once it had a little object to show us. Now Dürer has placed the fingers with which he earned his living almost as prominently as his face.',
 'guide/self'],
 "29_3/29_4":["What is the seated man looking at?",
 "In Giorgione’s Three Philosophers the seated man has a good view of a rather unpromising stretch of rock. Just above the sheet on his knee a distant group of buildings stands almost level with his eyes.",
 "It’s tempting to assume he’s enjoying the view. But follow the line of his nose. The dark rock goes on almost to the top of the picture. From where he’s sitting, how much of that distant village could he actually see?",
 "In The Tempest a man with a staff stands on a bank looking across the water. Beyond him a flash of lightning picks out the roofs of a town. He would have to turn his head to get the view we have.",
 "Try covering the buildings in each painting. Suddenly the man with the staff and the seated philosopher seem quite close to us. Those little glimpses of a town give us somewhere to look beyond them, even when neither man can show us the way.",
 "guide/woods"],
 '83_1/83_2':['A duke turns the page',
 'A book of hours was meant to be opened again and again. For Jean, Duke of Berry, that might mean returning to a page where an angel has just arrived, or consulting a calendar where he himself is already sitting down to dinner.',
 'In the Annunciation the words have their own little room below the figures. Around the outside of the page a much busier life goes on among the leaves and ornaments. A reader who knew the prayers by heart would have had plenty to occupy a wandering eye.',
 'January belongs to a different book made for the same duke. Here the business of keeping time curves over the heads of the guests in a great blue arch. Below it the painted crowd presses right out to the edges. For all the apparent noise of the occasion, the duke could have enjoyed this particular feast in complete silence, with the book open in front of him.',
 'guide/books'],
 '79_1/79_2':['A story above your head',
 'While we’re busy disentangling the figures in Nicola Pisano’s Nativity, it’s easy to forget the person who had to stand in this pulpit and speak.',
 'In the close view Mary seems enormous. Her reclining body takes up much of the width of the panel. Below her, smaller figures attend to the baby. The deeper hollows cast shadows that help to separate a head from a shoulder or a fold of cloth from the body beneath it.',
 'From the floor of the baptistery in Pisa a visitor had to look up past a succession of arches to reach the story. Some of those little incidents would be difficult to follow from below. The long sweep of Mary’s body would still be legible. And above the carved figures there might once have been a living face, looking down at the congregation.',
 'guide/columns'],
 '43_23/43_24':['What can a child do with his fingers?',
 'At the centre of the argument with the doctors, Christ has brought his hands together. One finger meets another as though he were counting off the points of a case. An older man’s fingers come so close to his that for a moment the argument seems likely to get physically tangled.',
 'Dürer painted another pair of very young hands in the same year. This time the child has brought a hand up to his shoulder. A bird has perched on his arm, almost against his cheek. How long can he keep that hand still?',
 'There are books among the doctors, substantial volumes whose owners have kept their places. It is an excellent joke at the expense of the learned company that the boy can apparently carry the whole argument on his fingertips. Beside the other picture it becomes easier to see quite how young those clever hands still are.',
 'guide/touch'],
 '5_9/81_1':['The woman in the bed',
 'Somebody has to bring the water. Somebody has to see to the baby. And at some point someone will have to tell the people waiting outside how things have gone. The birth of Mary gives a painter the chance to describe a household briefly reorganised around a very small person.',
 'In Pietro Cavallini’s mosaic the mother, Anne, sits up against a great expanse of patterned cloth. A group gathers near the foot of the bed. Down at the bottom, where there is scarcely room between the bed and the border, the baby sits on a woman’s lap beside the bath.',
 'Pietro Lorenzetti lets the household spread into the next room. The men waiting on the left are so close to Anne that we can see them without taking our eyes far from her face. They have a wall in the way. For once it is the people inside the house who are going to have to wait for news that we already possess.',
 'guide/birth']
})

// Close looking across plates, panels, pages and garments.
Object.assign(pairReadings,{
  "307_1/307_2": [
    "The dog changes sides",
    "Find the dog on the iron. Its nose nearly touches the edge, its tail curls up behind a soldier’s knee and the next boot to come down looks horribly close. On paper it’s escaped to the other end of the picture. Unfortunately the boot has gone with it.",
    "Follow the soldier’s outstretched hand down to the little pine cone on the ground. There’s a letter on either side.",
    "The H reads perfectly well on either surface. The D on the plate is backwards. To give a customer a legible signature Hopfer had to write part of his name the wrong way round. Now look at the man in the middle, palm up, turning to speak. Which hand has he just held out?",
    "a307"
  ],
  "307_2/307_3": [
    "The sound of five soldiers",
    "In the group of three there’s so much sky between the men that each hat has room to grow in several directions at once. The soldier in the middle can stretch out a hand without touching his neighbour.",
    "Now two more men have arrived. A drum almost brushes a sleeve. The men at either end turn to look inwards, their feet planted wide apart as though the pressure in the middle were enough to propel them off the paper.",
    "Try finding the dog again. With three soldiers it was at least out at the edge. With five it’s down in the thicket of stockings and shoes. It seems a very poor place to be when somebody starts to beat that drum.",
    "a307"
  ],
  "311_1/311_2": [
    "Who gets the window?",
    "The press occupies the darkest corner of the room. Right at the back two men have secured the window. In the other picture a man has a similar window all to himself.",
    "The men at the back of the printing shop have to tell one tiny piece of type from another. The solitary worker has to leave a strip of wood fine enough to print the edge of a nose. A few feet further from the window and either job would be harder.",
    "Follow the dark lines that hold the little panes in place. Every white space between them represents a separate cut in the wood. The man who got the window has had to pay for it in labour.",
    "a311"
  ],
  "314_2/314_3": [
    "Sandals and bare feet",
    "The two arches seem close enough to join. At either side a little blue capital juts into the gold. Along the ground a dark green strip gives each saint just enough room to stand.",
    "John’s mantle comes down in great scoops of cloth. You can lose the course of an arm altogether in those folds. Beside him Francis has a friar’s habit with a length of cord to hold it in place.",
    "Down at their feet a few strokes are enough to finish dressing one man and identify the other. John has straps over his toes and round his ankles. Francis has a dark wound on each bare foot. The two men once belonged to the same altarpiece. How close they stood is another question.",
    "a314"
  ],
  "315_1/315_2": [
    "A throne or a cross?",
    "Imagine standing in the middle of the nave in each church. At Santa Maria Maggiore two people share the best seat in the building. At Saint John Lateran the figures have drawn apart to make room for a cross.",
    "At first the cross looks surprisingly slight. Look up from it and a great face appears in the dark blue of the sky. Look down and the deer are coming in to drink. Almost the entire height of the mosaic lies between them.",
    "The Lateran apse was remade in the nineteenth century. These photographs are most useful at a distance. We can compare the placing of the figures across the curve of each church long after we’ve lost track of which pieces of glass Torriti’s team put there.",
    "a315"
  ],
  "318_1/318_2": [
    "When a skeleton starts talking",
    "Six people have stopped to talk. On the left-hand page of the open book, three riders and their horses bunch up together. On the facing page, the three dead men stand well apart, each with a little blue space around the head.",
    "Enlarge the blue page. A hand lifts towards a shoulder. A jaw drops open. The neat row of bodies has become a group of people who seem to be in the middle of saying something.",
    "It’s worth going back to the riders at this point. In the margins birds come and go among the leaves. The men on horseback, for all the speed available to them, have come to a complete stop.",
    "a318"
  ],
  "319_2/314_3": [
    "Two ways to carry a message",
    "Daniel holds one end of a strip of writing. The words travel across his red cloak, turning only a little as they go. His other hand seems to have caught the rhythm of the sentence.",
    "John has something written down too. At least that’s what we infer from the roll he holds to his chest. We can see rather more of the cloth wrapped round his arm than we can of the thing he’s carrying.",
    "Look at the space on either side of their heads. Above Daniel’s shoulders the sides of the panel draw sharply in. John has a whole arch to himself. The man with less room has found space for two lines of writing.",
    "a319"
  ],
  "321_1/321_2": [
    "A roof over a picture",
    "The Strozzi Altarpiece has a little skyline of its own. Five peaks rise over the figures. Behind them we can see another painted gathering and, higher still, daylight coming through a real window.",
    "At Orsanmichele a triangular gable rises over a single image. Try tracing its silhouette. The little points on the sides keep catching the light and breaking up the outline. There’s enough stone here to make a small building.",
    "Two photographs on a screen can do a good deal to disguise a difference of scale. Look down at the rail in front of the shrine, then up through the openings around the picture. How far round it could a visitor walk before Mary disappeared from view?",
    "a321"
  ],
  "324_2/315_1": [
    "A crown at arm’s length",
    "In Rome the blue circle is big enough to take in two people on a throne. On Gaddi’s panel the sides of the picture draw in so sharply above the couple that there’s scarcely room to raise an elbow.",
    "See what happens to the space between the heads. In the mosaic a strip of dark blue separates the haloes. You can follow the movement of the crowning hand from well down the church.",
    "On the panel the heads tip together under a canopy. The angels below have to look up to see what’s happening. Come close and even the tiny gap between two foreheads begins to feel generous.",
    "a324"
  ],
  "326_1/326_2": [
    "Where the weight falls",
    "Cover the faces. In the round painting an arm hangs loose and the hand turns out towards the rim. In the taller picture the knees have slipped over to our left. Look for the arms that keep the body from sliding any further.",
    "Now uncover the faces. In the circle several heads incline towards Christ. In the narrower space John’s pale face comes very close to the crown of thorns.",
    "It’s easy to see why these pictures might be kept together in a catalogue. The Louvre once gave the narrower panel to Jean Malouel and now tentatively associates it with the Limbourg brothers. How much of the likeness would any two painters have arrived at simply by trying to hold up a body?",
    "a326"
  ],
  "327_1/327_2": [
    "The man in the blue turban",
    "In the crowd on the right of the altarpiece the man in the blue turban can see over a condemned man’s shoulder. It’s a good position for the execution. From a distance the cloth round his head almost disappears among the blue and gold robes.",
    "The enlargement gives him back his face. The eyes look out so directly that for a moment it seems we might have caught him watching us. A little lower down, inside the circle of gold, the condemned man’s eyes are almost shut.",
    "Find those two pairs of eyes again in the whole scene. In the time it took us to go looking for one spectator the executioner has been holding an axe above his head.",
    "a327"
  ],
  "330_2/330_1": [
    "When the Wilton Diptych was shut",
    "Shut the Wilton Diptych and the people go away. Depending on which side you hold uppermost, you have a shield with a helmet above it or a white hart lying in the grass. The animal wears a crown round its neck and a fine gold chain.",
    "Open the panels and the hart has multiplied. Look at the blue clothes of the angels. Each wears a tiny version of Richard’s badge. There’s the king himself, kneeling opposite them.",
    "One animal large enough to fill a panel makes a splendid mark of ownership. A whole gathering of angels wearing it makes a much bigger claim for the owner.",
    "a330"
  ],
  "336_1/336_2": [
    "What the hands can hold",
    "In the Pietà one hand drops towards the earth. The fingers bend a little just before they meet the cloth on the ground. Imagine trying to put something into that hand and keep it there.",
    "In Christ Blessing the fingers of one hand are lifted, two of them almost straight. On the other side a globe rests so lightly in the palm that we can follow the curve of the fingers beneath it.",
    "Gallego has given us two very different accounts of the weight of things. The woman on the ground struggles to support a single human body. On the throne Christ can hold the world in one hand.",
    "a336"
  ],
  "338_1/340_2": [
    "Where the party ends",
    "In Cossa’s April the musicians stand so close together that a carelessly placed elbow might run into a neighbour. In Costa’s clearing two women have found room to stretch their legs.",
    "In both pictures there’s water nearby. At the edge of April we catch part of the elaborate vehicle of Venus. The lovers and the little party making music belong to her season.",
    "Costa lets us follow the bank a good deal further. By the ship, bodies are pitched at quite different angles from those of the people under the trees. How far do you have to move across the grass before you stop feeling like a guest?",
    "a338"
  ],
  "342_1/342_2": [
    "A change of address for a monk",
    "Behind Mary and the child, in a narrow strip of open air beside the hanging, a tiny white habit gives away a monk. The church under construction is the Certosa di Pavia. At this distance we know his order more readily than we could ever know his face.",
    "In the other painting a Carthusian has come so close we can see the shape of his nose. His fingers press together level with the child’s bare legs.",
    "The picture with the monk in the foreground may once have hung in a cell at the Certosa. We don’t know the monk’s name. Try to imagine living with that face at eye level and seeing its owner across the church every day.",
    "a342"
  ],
  "355_2/355_3": [
    "How old is a season?",
    "The most convincing wrinkle in Winter may be the one that runs down the neck. You can feel the effort of turning the head. Look higher and the same stretches of rough bark start to break into little shoots.",
    "The other tree has had a very good year. There are grapes, apples, cherries and flowers enough to take us through several months. The straw is dry and the branches at the top are bare.",
    "Give each tree back its place in an orchard for a moment. You might come across Winter on a cold afternoon. For all four seasons you’d have to keep coming back to the same tree, and on every visit remember exactly where you’d stood.",
    "a355"
  ],
  "343_1/343_2": [
    "When the priest turned round",
    "The pot of flowers at the bottom of the back sits neatly between a standing woman and an angel. Look higher up. By the shoulders there’s room for a seat long enough to take two people with space between them.",
    "On the front it’s the uppermost pair who run into trouble. The opening at the neck cuts between them and both heads have gone. The Met identifies the casualties of the sixteenth-century alterations as John the Baptist and John the Evangelist.",
    "These are two views of one later English garment. The royal accounts describe a chasuble made by Mabel of Bury St Edmunds about a century earlier. They give us no comparable view of what happened to it when fashions changed.",
    "a343"
  ],
  "344_2/344_1": [
    "A signature with a face inside it",
    "The big initial on blue at the head of the right column invites us straight into the text. To find the person who copied it we have to go the other way, down past the last line and into the leaves.",
    "In the enlargement the little strip of white has become a sentence. It bends round the nun and names her father just above her head. The word filia, daughter, explains what the name beside it is doing there.",
    "Go back to the full page and see how little of it that word occupies. Read past it too quickly and an Albizzi daughter from Florence acquires the surname Ormani by which so many readers have known her.",
    "a344"
  ],
  "332_1/337_2": [
    "How far can a princess get?",
    "In Martorell’s painting the lamb is still grazing. The princess stands on a patch of rock surrounded by the folds of her skirt. The horse has reared right up in front of her, separating her from the dragon.",
    "Tura’s princess has picked up speed. An arm flies out and her clothes stream away behind her. Between the woman and the horse there’s a single, perfectly straight line.",
    "That line was the meeting place of two organ doors in Ferrara Cathedral. While the instrument stood closed the woman could run only so far. Open the doors to play and the two halves of the chase would swing apart.",
    "a337"
  ],
  "331_1/352_1": [
    "A line across the water",
    "The fishermen have got their nets out. Where the boats meet the surface, fine lines in the water stop against the hulls. Where Peter is going under, they carry straight on across his clothes.",
    "In Jan Wierix’s print the lines come in from the open sea in long, curling ridges. The great whale nearest us has got almost clear of them. Only the tail still seems caught in the pattern of the waves.",
    "There’s an anxious little interval in each picture. For Peter it’s the last stretch to the hand he’s just managed to catch. For the two men on the beach it’s the open sand between the fence and that enormous head.",
    "a331"
  ],
  "347_2/348_1": [
    "Lions, unicorns and two Paris printers",
    "Two lions put their paws up to support a shield. At another Paris shop a pair of unicorns perform much the same service. Both devices give a bookseller plenty of room to advertise a name.",
    "Beneath the smiling sun two Cs stand for Claude Chevallon. They take us to the years when Charlotte Guillard was married to him. In the other print Thielman Kerver’s name runs the whole width of the design. He’d been dead for seventeen years.",
    "Look at the third line of small type below the unicorns. The name picked out in red belongs to Yolande Bonhomme, who printed the book. A returning customer could find the old shop by the unicorns and ask for the right person when they got there.",
    "a348"
  ]
})

Object.assign(pairReadings,{
  "164_1/264_2": [
    "A doorway straight ahead",
    "Come up the path to Écouen keeping the great arched window exactly in front of you. At the end of the path you’ll have to make a slight adjustment. Straight ahead, between the two middle arches of the four at ground level, there’s a pier.",
    "In the courtyard of the Louvre the same method of finding your way in works beautifully. Each of the three rounded crowns against the roof sits directly over a doorway. Halfway down the wall a tall window marks the spot and a little further down a round one does it again.",
    "From well back in the court it’s the sweep of arches between the doors that catches the eye. Come closer and the distinction becomes clear. The openings with the grand, rounded tops are windows. The doors themselves are square across the top.",
    "a164"
  ],
  "164_2/167_2": [
    "The view from the landing",
    "From the lawn at Hardwick you can see grass almost up to the sills of the lowest windows. The glass goes on up the building in such prodigious quantities that it seems reasonable to expect a splendid view of the grounds from practically anywhere inside.",
    "There’s a small difficulty with this assumption. Imagine climbing the stair in the Louvre photograph. For much of the ascent a window more than tall enough to stand in gives you a view of the sky. With each step the bottom of the window sinks a little further below your eyes. By the time you reach the landing you might be able to see someone in the court.",
    "The camera has lost even the sky in the glare. What it does record beautifully is the light grazing the edges of the coffers overhead. A window can do quite a lot for a staircase before it gives anyone a view.",
    "a167"
  ],
  "166_1/166_2": [
    "A great many windows for one room",
    "A perfectly plausible way of dividing up the Louvre would be to give each of those grand windows a room of its own. A particularly fortunate occupant might get two. There’s even a strip of solid masonry between each pair to take the end of a partition.",
    "The surprise of the plans is how far you can travel along the inside of the window wall without meeting anything of the kind. On the plan at the left, beside the words LA COVRT, a whole procession of little black blocks bounds one long white space. Turn the corner and the divisions come thick and fast.",
    "The elevation gives the occupants of that long room an advantage we can easily miss on the plan. With so many sources of light along one side, they could walk quite a distance without ever getting very far from a window.",
    "a166"
  ],
  "166_1/167_1": [
    "The room above the roof",
    "From the lawn at Wollaton the most conspicuous windows in the house appear to belong to a second house someone has put on the roof. There’s a clear stretch of sky on either side of them. The towers at the corners have to compete with a building further away.",
    "Du Cerceau gives us the Louvre from an impossible position, equally well placed to see the ridge of the roof and the bottoms of the doors. Three rises along the roofline are enough to give an exceptionally long building a middle and two ends. Drop a line from the summit of any one of them and you arrive at a doorway.",
    "Try that with the high windows at Wollaton. The line crosses a succession of roofs before it gets down to the lawn. Some of the pleasure of that apparently symmetrical front comes from trying to work out how far back into the house we’re looking.",
    "a167"
  ],
  "166_1/263_1": [
    "What holds up the gallery?",
    "A remarkably small amount of the courtyard at Lyon is available for building on. There are windows to keep clear on both sides, people need to get through below and the two ends of the new gallery have to meet the old buildings where they happen to be.",
    "The big curve of stone sweeping down from the left does most of its travelling in the air. Above it three little arches sit side by side. They look as comfortably settled as any three openings along the Louvre.",
    "On du Cerceau’s sheet a ruler laid under the row of upper windows could stay there almost from end to end. The photograph at Lyon gives some idea of the ingenuity that can go into getting even a short stretch of level floor. The easiest line to draw on an elevation may be the one the builder had most trouble with.",
    "a263"
  ],
  "166_2/166_3": [
    "A few steps up",
    "On the sheet of plans take the drawing on the right. Near the left end of the long hall a handful of fine parallel lines run across the room. At this scale they look scarcely more consequential than the strokes the printer used to shade a wall. They are steps.",
    "The drawing of the tribunal puts us down on the floor facing them. Anyone standing by the fireplace has gained a few precious inches over the people who have stayed below. An arch curves over the place where you would stand, with a coat of arms suspended above it.",
    "It’s tempting to give all the credit for the grandeur of this end of the room to the architecture surrounding the fireplace. The plan suggests an experiment. Take away those few lines. The arms would still be visible from the back of a crowd. How much of the person beneath them would survive?",
    "a166"
  ],
  "178_1/179_2": [
    "A blue thread",
    "A narrow blue edging does a surprising amount of work in Palma’s painting. It dips under the woman’s breast, turns a corner and climbs towards her shoulder. All the way round, however much the white material gathers and creases, we know where it ends. On the other side of her neck blonde hair almost dissolves into warm skin.",
    "Diana’s engraving of the birth of John the Baptist has a whole household’s linen to keep in order. Over the bed a great weight of cloth has been hauled up and caught at one point. Further down, the edge of a much lighter covering hangs over the side. Both are made of the same paper.",
    "The distance a line travels without interruption gives a clue to the weight of the cloth. The great swoops of the bed hanging would take a generous movement of the arm to trace. Palma gets much of that sweep into a few inches of blue.",
    "a178"
  ],
  "179_1/179_2": [
    "The swimmer’s improbable luggage",
    "Horatius has gone into the river with his sword and shield. He has managed to keep both clear of the water. Quite how much swimming he can do in this position is a question Diana leaves to those of us on the bank.",
    "The current is running magnificently. Long black strokes rise over one another, divide and curl back, leaving ribbons of white paper between them. The pattern goes on almost undisturbed under the swimmer. Cover the bridge and a stretch of it might pass for a particularly sumptuous piece of cloth.",
    "There’s plenty of real cloth in the engraving of the birth of John. The bed curtains have much the same alternation of dark and light. Here, though, a whole series of folds runs back to a single fastening. We can tell where the pull comes from. In the river it seems to come from everywhere at once.",
    "a179"
  ],
  "186_1/186_2": [
    "An arm’s length",
    "Apollo’s fingers are still just within reach of Daphne. By the time our eyes have travelled the short distance up her arm to her hand, she is already beyond his reach. The fingers disappear among the leaves. A few inches lower down, the edge of her body is still quite distinct against the tree.",
    "Schiavone puts much the same difficulty in our way in the surviving right half of the Judgement of Paris. Several bodies crowd together and a patch of shade that begins on one seems to belong, a little further along, to somebody else. It takes a moment to sort out the limbs.",
    "Usually we can settle a doubt like that by going back to a shoulder and following the arm again. With Daphne we could go on looking indefinitely. Somewhere along that short journey we have to decide when to start calling it a branch.",
    "a186"
  ],
  "188_1/188_2": [
    "A lead line goes past a flower",
    "The periwinkles make it quite easy to get the hang of this window. Each little yellow flower has a compartment much to itself. A dark line swells out to let it in, narrows above it and swells again for the next one up. Half close your eyes and the flowers go, leaving a very serviceable pattern behind.",
    "Almost the same framework survives in the neighbouring panel from Saint-Ouen. It takes a little longer to see what has happened inside it. Pale leaves spread towards the edges of the glass. The eye can travel quite a distance along the black curves without picking up any of the fine drawing alongside them.",
    "The small coloured centres give the game away. Around one the dark lines close into a circle, around the other they make four little lobes. Even at a distance at which the plants are all but invisible, the two windows have different flowers.",
    "a188"
  ],
  "191_1/191_2": [
    "At the height of a face",
    "Marie looks straight ahead. It’s an easy thing to say of a head photographed at eye level against grey. Put her back on the double tomb from which this fragment comes and we have to reconsider where ‘ahead’ might have been, and what a visitor standing beside her could have seen of the other cheek.",
    "The Magdalene has kept her feet. The long fall of cloth from her head to the ground establishes an upright against which the slightest inclination of her face tells. Her hands and the vessel they hold give her downward glance somewhere to go.",
    "The photographer has done Marie the considerable kindness of coming face to face with her. Try tipping the screen until she lies back. The smooth underside of the chin and the two substantial rolls of hair beside the cheeks suddenly seem rather important to the likeness.",
    "a191"
  ],
  "196_1/197_3": [
    "Getting through the gate",
    "Two women have come to the window above the gates of paradise. They have a better view of the arrivals than we do. At ground level it takes a moment to distinguish the white gowns of the visitors from the white gowns of the angels there to greet them. A blue wing helps.",
    "An arch frames the family argument in the tapestry of Troy. Andromache and Priam want Hector to stay. Immediately below them the horses and armed men are packed so close that it’s difficult to imagine anyone getting through, still less turning a horse round.",
    "From a few feet away the pale dresses in the miniature form a loose chain leading to the gate. The weavers had a great expanse of wall at their disposal and contrived to leave Hector scarcely an inch of room. Everyone seems to have a claim on him.",
    "a196"
  ],
  "197_1/197_2": [
    "The missing tent",
    "Of all the things one might hope would survive a tapestry of the Trojan War, a few square inches of tent fabric would probably come fairly low down the list. Spend a minute with the fragment showing Achilles, Agamemnon and Hector and you may begin to miss it.",
    "The men are close enough to touch. In the gaps left by lost threads the white of the modern background cuts through a beard and into the space between faces. There’s very little to tell us how far we are from the fighting.",
    "In the larger tapestry the conference at Achilles’ tent has to share the field with a battle. Now the shelter earns its keep. An edge of fabric can separate an encounter in which men have come to talk from one in which they are trying to kill each other. A museum can supply the names on a label. It takes a rather larger piece of weaving to supply the pause.",
    "a197"
  ],
  "198_1/199_3": [
    "Two ways of growing an M",
    "The small birds have found a perch just above the letter M. It’s a useful place to sit if you want to compare the two versions of the letter, the fine construction overhead and the solid black character below. Even the narrowest stroke of the finished M has had space allowed for it in advance.",
    "On the page with the sprig of hyssop, the large loops of gold writing seem to have enjoyed the run of the parchment. The plant fits into the strip left at the top, its stem making a long shallow bow over the flourishes.",
    "There was a considerable interval between the penman and the gardener. Bocskay wrote in 1561–62. Hoefnagel came to the page about thirty years later. The empty space above that writing had been there for a generation before anyone decided it was just the right shape for a stem.",
    "a199"
  ],
  "202_2/203_1": [
    "Room for a pair of lions",
    "The lions on the silk come in pairs. Between their noses a slender plant rises from a fork in the pattern. A little way below, another pair is getting started. The cut across the bottom of the cloth is ours, as far as the pattern is concerned. It has every intention of going on.",
    "A page of the Cervera Bible comes with a very definite bottom. On the red page two long-necked animals have taken the upper corners. Their feet find room in the broad part of the border and their necks rise into the narrow space left beside the point of the writing. Further down, quite different creatures have to fit the spaces that remain.",
    "Both designs get a good deal of pleasure out of doubling an animal. The silk lets us anticipate the next pair. In the book we can see the facing page across the fold, and the rules have changed.",
    "a202"
  ],
  "208_4/211_3": [
    "The cut of an emperor’s shoulder",
    "There’s plenty of room between the end of Mehmed’s nose and the lettering. Follow the letters up past his forehead to the top of the turban and there’s hardly any room to spare. Somewhere in the course of reading round the medal we have traced most of the sitter’s profile.",
    "Antoninus Pius has the luxury of empty space on every side. His hair breaks into it in little tufts. Down at the shoulders a fold of the cloak sweeps across the chest and doubles back, giving the bust a handsome curved lower edge.",
    "It’s worth looking back at the bottom of Mehmed’s portrait. The long slope of the shoulder brings us down to a curve that fits neatly inside the circle of letters. For all the attention we give a likeness from the neck up, a good deal of the business of getting an emperor onto a medal goes on below the collar.",
    "a211"
  ],
  "209_1/209_3": [
    "The age of the world",
    "How long has Atlas been carrying that globe? According to the Met’s catalogue essay, the pieces were probably put together in the nineteenth century. It’s a useful piece of information to have before admiring the precise fit between the bent arm, the upturned face and the burden.",
    "Pan has his own awkward piece of luggage slung over a shoulder. The arm on that side goes up to steady it. Under the other arm he has tucked a great ribbed vessel, and his body swings out sideways to make room. You can almost feel the vessel slipping if he relaxes his grip.",
    "With Pan it’s easy to imagine that the sculptor began with a problem of balance and worked out what each limb would have to do. Atlas raises the reverse possibility. Given a body already bent under a weight, how big a world could a later owner persuade it to carry?",
    "a209"
  ],
  "210_3/210_4": [
    "A little more room for the feet",
    "Mercury has barely enough room on his pedestal. One foot points out over the edge. A small wing rises beside each ankle and at first sight it looks as though the wings are helping to prop him up.",
    "Cleopatra could take a very long stride. Her right leg already runs out at an angle and there is a soft patch of shadow under her feet. She seems to have the whole floor to herself.",
    "The floor belongs to the photographer. Try covering the bottom of each photograph with a finger, just up to the ankles. I find it quite easy now to imagine the two figures standing side by side on the same shelf. Uncover the feet and Cleopatra immediately looks big enough to walk across the room.",
    "a210"
  ],
  "211_1/211_2": [
    "The top of a boy’s head",
    "Antico has given the boy with the thorn a splendid head of golden hair and arranged matters so that we get a very good view of it. For a look at his face we’d have to get down somewhere near his foot. The boy himself has an excellent view of the sole.",
    "Paris sits up, one leg stretched a little ahead of the other. The light catches his curls in a narrow halo. A second, much smaller spot of gold has come to rest in his hand. It’s quite possible to see his face and the apple at the same time, and rather hard to resist looking from one to the other for some indication of what he’s going to decide.",
    "Set beside Paris, the boy’s concentration seems almost enviable. His difficulty is extremely local, and he knows precisely where to look.",
    "a211"
  ],
  "214_1/214_2": [
    "A little sky under an arch",
    "In the view of the baths a second curve appears inside the big arch on the left, and beyond that another patch of open sky. With very little encouragement we can supply a succession of vaulted spaces going back into the print. The broken right-hand pier is harder to complete. A tuft of growth has got in just where a firm edge would be useful.",
    "In the unidentified ruins the most complete opening stands well off to one side. It gives us a clear idea of the thickness of the wall and a splendidly unimpeded view through it. The much grander central remains offer a choice of possible continuations.",
    "Cock has given us just enough intact masonry to encourage a little amateur rebuilding. One difficulty becomes apparent quite soon. It’s considerably easier to finish the curve of an arch than to decide what, if anything, stood behind it.",
    "a214"
  ],
  "214_2/217_1": [
    "Premises to let",
    "The most promising premises among the Roman ruins have a wide opening at ground level, a handsome architectural surround and what looks like a considerable depth of shade within. It would be prudent to enquire about the roof.",
    "Across the imaginary street in the Four Winds print there’s a whole run of openings like that. The nearest is large enough to walk into. Further along they shrink so rapidly that a doorway becomes a dark upright stroke with just a sliver of light beside it. We go on reading these marks as entrances long after we’ve lost the means of checking.",
    "The wide arch on the right of the ruins has much the same outline. Through it we can see the road in broad daylight. A little patch of darkness, so easily supplied with a few strokes, turns out to have been doing a surprising amount of work in furnishing the street with interiors.",
    "a217"
  ],
  "214_3/215_2": [
    "The grain of the wood",
    "There’s a tree in Cock’s landscape that seems to be turning round to have a look behind it. A dark seam runs up the trunk, twists away and comes into view again higher up. The little strokes on either side keep changing direction as they follow it. Even with the crown hidden there would be plenty of movement left in the tree.",
    "The harvesters in Summer are working their way across a field of much straighter material. At the edge of the cut each stalk ends abruptly. A little further on, a whole armful bends together. Where the stalks are gathered tight it becomes nearly impossible to pick out a single one.",
    "Enlarge the bundle until it fills as much of the screen as the trunk. The same close-set strokes that gave the tree a solid, twisting body now describe something a pair of hands could pull apart.",
    "a215"
  ],
  "214_3/42_6": [
    "Two offers of food",
    "A line of Latin runs across the foot of the wooded landscape. The first few words, ‘Non in solo pane’, give us bread before most of us will have found either of the two small figures at the lower left. The Devil has found Christ in the wilderness. There is a great deal of wilderness.",
    "Nobody needs a caption to find the food in The Fat Kitchen. It’s hanging from the ceiling. There’s barely room at the table for another dish, let alone another diner. Over by the door a thin musician is being bundled out of the house.",
    "Once you’ve spotted him, the kitchen begins to look rather different. The people nearest us have so much to eat that it takes an effort to notice the one person who might be hungry. In the landscape it takes much the same effort to find the one person who could turn stones into bread.",
    "a214"
  ],
  "217_2/217_3": [
    "The other side of the tomb",
    "A small figure in a broad hat is coming down the steps under an arch beyond the freestanding tomb. The passage looks a little narrow but there ought to be room to get past him. On the way we’d get a view along the soles of the effigy’s feet and, round the next corner, a look at the far side of the monument.",
    "The wall tomb puts a stop to that excursion. Almost everything on offer has been brought round to the front. The little projecting supports below the figure throw such emphatic shadows that you could make a reasonable guess at how far they stick out.",
    "Both monuments are proposals on paper. One pleasure of the freestanding design is precisely what the draughtsman has allowed us to miss. We can work out a route to the other side as easily as if we were already in the building. The print is as far as we get.",
    "a217"
  ],
  "219_3/221_2": [
    "The doctor’s stick",
    "It takes a moment to notice what’s odd about the stick in the physician’s hand. A little below his fist a snake winds round it. Once you’ve seen the coils it becomes difficult to imagine that Lucia Anguissola’s sitter simply wanted something to lean on.",
    "There’s a temptation to give Morigia’s spectacles the same sort of authority. They seem good evidence for a life spent with books. Enlarge the lenses, though, and the clearest information they supply is about the room. A window has found its way into the glass, its bright panes tipped at an angle in his hand.",
    "The serpent gets us a considerable way towards a profession, even if the traditional identification of the doctor as Pietro Manna remains uncertain. From the spectacles alone we’d be hard put to distinguish a man who wrote books from one who had just put down a letter.",
    "a219"
  ],
  "221_3/221_5": [
    "Two ways to spell a name",
    "Up above Paolo Morigia’s head the first two words in gold are FIDES GALLICIA. On Judith’s sword, a little way along the blade, they’re FEDE GALITIA. It’s quite possible to know both pictures well and still be a little doubtful how to spell the painter’s name.",
    "The first version has plenty of room to spread. Two long lines go almost the whole width of the canvas. There’s space to tell us the ages of painter and sitter and to add a date underneath. On the sword the letters are already climbing away from Judith’s hand by the time we reach the surname. The date has to tuck in under the name before the curve of the blade carries it away.",
    "Both inscriptions give the year 1596. Which would you trust? Scholars have questioned whether the lettering over Morigia was there when the picture was painted. The little signature that turns with the blade is the one we can count on for the date of a painting by Fede Galizia.",
    "a221"
  ]
})

Object.assign(pairReadings,{
  "54_1/8_8": [
    "The space above the knife",
    "Very little of Ghiberti’s angel has managed to get into the picture. There’s a head, a shoulder, an urgent arm. The hand has come quite a long way out of the little curve of bronze allotted to heaven, though it still falls short of Abraham’s knife.",
    "Gozzoli gives the sky scarcely more room. His magician Simon has got up above the heads of a crowd, above the scaffold, even above the wall at the back of the yard. With his arms spread wide he looks in some danger of hitting the frame.",
    "In Simon’s story Peter’s prayer deprives the magician of the little demons keeping him aloft. In Isaac’s it takes a voice from heaven to save him. Both interventions would be difficult to show. Gozzoli gives us the consequences on the paving stones. Ghiberti leaves a few inches of clear air in which Abraham can still change his mind.",
    "a54"
  ],
  "222_2/43_4": [
    "Two visiting cards",
    "On the bedroom floor, between a woman’s skirts and a wooden tub, lies a small tablet with a loop at the top. A similar one lies at the feet of the wedding party. Both bear Albrecht Dürer’s initials.",
    "Of these two sheets, the one with the bigger, more legible Dürer monogram is by Marcantonio Raimondi.",
    "The lettering in the Betrothal has the same delicate precision as the shading just behind the tablet. It’s particularly lovely where the lines come up to the toe of a shoe and break off, one after the other, leaving a little pool of light on the floor.",
    "In Dürer’s woodcut of the Birth the tablet itself throws a good black shadow. The engraver copying another scene in the series had a choice of just how much of Dürer’s world to carry over into copper. He took even the little loop you could hang the artist’s name by.",
    "a222"
  ],
  "245_1/246_1": [
    "A lake on the outside",
    "On a day when the high altar of Geneva Cathedral was closed, the congregation could see remarkably far. Beyond the men hauling in their net, past a small square tower on the shore, the mountains almost disappear into cloud. Konrad Witz painted the lake on the outside of the left wing.",
    "It’s hard to get a sense of a hinge from a picture hanging in a museum.",
    "The daylight coming in behind the paintings at St Wolfgang helps. Each of those tall rectangles, with two scenes one above the other, can come forward into the church. As the wings begin to turn, the daylight catches a different stretch of the gold inside. Eventually the two edges meet and the gold goes out.",
    "For the people at Geneva that was the moment the weather on the lake came into view.",
    "a245"
  ],
  "265_1/267_3": [
    "The edge of the step",
    "A strip of pale stone runs along the bottom of Andrea del Sarto’s altarpiece. It comes forward a little way beneath the Virgin and recedes again towards the saint in red. He has one foot on the step and the other on the ground below.",
    "It would be a comfort to have something of the kind in Rosso’s painting of Moses. A man has gone down at the front and a second has fallen across him. An arm laid flat along the ground is almost the only indication we have of where the ground is. Try working out how far above it Moses has got his knee.",
    "Up on her pedestal the Virgin is in quite a precarious position herself. She has a child on one hip and two more clinging to her skirts. That strip of stone steadies the whole group.",
    "a265"
  ],
  "281_3/282_1": [
    "A finger to keep the place",
    "Gossaert’s writer in red has only just begun a fresh page. His pen is still touching the paper and two fingers of his other hand mark a place on the opposite leaf. He can afford a brief look up at us. He knows exactly where to begin again.",
    "Jerome has had to leave his book propped open at an angle to make room on the desk for a skull. One hand is pressed to his temple. A finger of the other rests on the bare bone above an empty eye socket.",
    "Two fingers, one on a living head, the other on a dead one. We could follow the argument without knowing a word of any of the languages in which Jerome was at home. Back at the other desk, I find I’ve stopped wondering what the young man does for a living. I want to know how old he was.",
    "a281"
  ],
  "51_1/51_2": [
    "A tune at the foot of the picture",
    "Gentile da Fabriano sends the Magi and their retinue off on a winding road, now in sight, now lost behind a hill, until the horses are practically treading on the heels of the kings. The oldest visitor has just enough room to kneel.",
    "At the foot of the Madonna there’s room for a whole choir. Tiny angels kneel just below the hem of her blue skirt. They have a scroll of music so long that several of them have to help hold it up.",
    "One could explain the tiny horsemen at the top of the Adoration by the miles they still have to travel. The singers are nearer to us than anybody else in their picture. To get some idea of the scale of this Virgin and Child you have to imagine that the choir is our size.",
    "a51"
  ],
  "235_2/238_3": [
    "From the back of the cathedral",
    "From here the most conspicuous thing about the high altar at Tarragona is a white horizontal line. It runs the width of the gold work and carries on a little way at either end. It belongs to the altar table much nearer the camera.",
    "A trick of distance like that is easily forgotten when we see a retable photographed on its own. In the Tailors’ Chapel we’re close enough to make out quite small changes in the pattern of the gables. Each row of stories has a little roofline of its own. We can even see where the carvers had to make allowances for the tall figure in the middle.",
    "Back in the long view a single spire does much of the work of that standing figure. High above the most legible scenes, it gives someone coming up the church a point to aim for.",
    "a238"
  ],
  "223_1/223_3": [
    "A change of arms",
    "The child has changed arms on the journey from Siena to Orvieto. Much else has gone with him. His mother inclines her head the other way, a small bare foot finds a palm ready to receive it and the long diagonal across her lap runs in the opposite direction.",
    "In a mirror the two groups would make a closer match. It would take more than a mirror to move the angels. In the Madonna del Bordone they hang in the air well above the back of the seat. At Orvieto they come over the top of it like two visitors leaning in for a better view. Between them Mary’s crown rises almost to the edge of the panel.",
    "The faces of mother and child in both panels have been painted over. We have a better chance of seeing what Coppo changed between Siena and Orvieto by looking over Mary’s shoulder.",
    "a223"
  ],
  "246_1/252_3": [
    "Almost underfoot",
    "There’s a splendid view of the town from the stable at Bamberg. Towers and battlements stretch away into the upper reaches of the carving. The baby takes some finding.",
    "The little cross in front of the altar makes a useful pointer. Just above it, between the kneeling figures, the child lies low in the folds of cloth. A pair of open hands above him gives us a measure of his size. People at the back are peering over one another’s shoulders to see what’s on the floor.",
    "On the open altar at St Wolfgang the occupants of that strip along the bottom are small angels. Above their heads great swags of gold sweep up towards the Virgin at her coronation. Anyone used to finding Mary that way might be a long time coming down to the child beside her knee in Bamberg.",
    "a252"
  ],
  "266_4/267_1": [
    "Supper with the prior",
    "Leonardo Buonafede once took exception to the faces in Rosso’s altarpiece, according to a story told about the painter. Some years later, at the Carthusian monastery outside Florence where he was prior, Buonafede had the opportunity to see his own face in a painting by Pontormo.",
    "The monks have arrived at Emmaus rather late for supper. Two diners already have their backs to us. Between them we have an excellent view of Christ. Behind him the brothers peer round one another’s shoulders, some in such deep shadow that it takes a moment to count them.",
    "In Rosso’s altarpiece the elderly St Jerome has squeezed so close to his neighbour that his nose almost grazes the younger man’s cheek. A few inches of Pontormo’s darkness between the two heads and we might never have wondered what they were saying to each other.",
    "a266"
  ],
  "282_1/285_3": [
    "Business as usual",
    "Somebody is still writing. At the bottom right of The Calling of St Matthew a hand holds a pen against an open book. The page has almost disappeared under the elbow and red sleeve of the man bent over the table.",
    "Gossaert’s sitter has been interrupted too. A few strokes of ink are drying under his pen while he gives us a level, appraising look. Letters have accumulated on either side of his head in bundles thick enough to suggest that we’d better come to the point.",
    "The great gesture in Van Hemessen’s picture is Christ’s, high up against the sky, indicating the way out. But there’s a smaller one I like almost as much. An open palm has come up just short of the writer’s elbow. It’s the hand of a man suddenly able to walk away from a desk at which somebody else is going to have to stay.",
    "a285"
  ],
  "52_1/53_1": [
    "How tall is the throne?",
    "There’s a convenient measure of height in Domenico Veneziano’s altarpiece. John the Baptist is barefoot. Starting at his toes it’s possible to count the steps up to Mary’s seat and get a fair idea of how high she would stand if she put the child down and came to join him.",
    "In the picture by Masolino and Masaccio the painted step across the bottom looks equally promising. After that we’re in trouble. The blue folds go on for some time before we come to a pair of knees. Behind Mary’s shoulders an even larger expanse of red rises to the face of her mother, Anne.",
    "A hand curves out over the child’s head. It belongs to his grandmother. The best measure of her size may be the ease with which, from somewhere well behind Mary, she can reach the very front of the picture.",
    "a53"
  ],
  "137_1/137_2": [
    "The two women in the street",
    "The princess appears to be on her knees directly in the path of a horse. To judge by the little creature nosing at the hem of her dress, there’s very little to worry about. The only casualty so far is the dragon stretched out on the paving stones.",
    "In Burgkmair’s other street a young man lies flat on his back. Death has pinned him down. His companion looks as if she might just get away. Both arms are stretched out in front of her, the fingers of one hand almost at the edge of the print.",
    "It takes a moment to see what has happened to her hair. It streams out behind her and ends in Death’s teeth. Of the two women, it’s the one in full flight who’s been caught.",
    "a137"
  ],
  "225_1/225_2": [
    "A dress for the occasion",
    "Mary has a particularly fine new dress for her coronation. The pattern spreads right across her knees, and in places it takes a moment to distinguish it from the equally elaborate cloth behind her. Beside her the broad sweep of dark blue belongs to Christ.",
    "Across on the central wall of the same chapel at Pedralbes, it’s the blue that helps us pick Mary out. She has visitors twice over in the lower row, once with the Magi and again among the angels.",
    "Part of the pleasure of turning the corner into the Coronation is the exchange that has taken place. The child has grown up. Now it’s his mother who bows her head to receive something from his hands.",
    "a225"
  ],
  "246_2/249_3": [
    "A room apiece",
    "John the Baptist has enough room under his canopy at Blaubeuren to tuck a lamb into the crook of his arm. A bare foot comes almost to the edge of his platform. The saint beside him has a separate platform and the two little roofs are as neatly matched as the pair of red bases below.",
    "At St Wolfgang this neat division into separate apartments breaks down in the middle of the shrine. Christ raises his hand in blessing. Mary kneels, already crowned. Between them a small gold globe catches the light, quite clear against the dark of the shrine.",
    "There’s a whole strip of blue and gold partitioning the two saints at Blaubeuren. Just imagine the inconvenience of installing it here, between the hand giving the blessing and the woman receiving it.",
    "a249"
  ],
  "267_1/268_1": [
    "The interrupted reader",
    "Bronzino’s young man has a thumb inside his book. Several pages have come up with it and a finger of the other hand rests beside the blue ribbon.",
    "His face gives very little away about the interruption. His hands suggest we have a few minutes at most.",
    "The old saint at the far right of Rosso’s altarpiece could be putting his book aside for the evening. His wrist has gone limp over the end of the green cover. The fingers droop in the direction of a second hand reaching out over the Virgin’s knee. For the moment he seems wholly taken up with his neighbour.",
    "There are two readers here who have managed to carry on quite undisturbed. Down on the step, under the Virgin’s feet, a pair of small angels have got their heads together over the same page.",
    "a267"
  ],
  "282_2/284_3": [
    "A steady hand",
    "The angel has tucked in so close behind Saint Luke that at first sight the saint seems to have grown a pair of wings. Down on the sloping desk two sleeves, one red and one gold, converge on the hand doing the drawing. Gossaert has gone to some trouble to show just how much help Luke is getting.",
    "A young man wearing a wreath leans over the painter’s shoulder in Heemskerck’s studio. He’s full of suggestions. One hand sweeps out towards the model, the other points heavenwards. Neither comes anywhere near the brush.",
    "Luke has room to keep his brush on the panel and turn his head for another look at Mary. His painted Virgin is already so like the woman sitting opposite that we can check the likeness for ourselves.",
    "a282"
  ],
  "53_1/55_1": [
    "A room above the water",
    "Between the columns above the saints in Domenico Veneziano’s altarpiece there are treetops. It’s a little disconcerting to realise how close they must be. Their dark leaves come up immediately behind the brightly coloured masonry, as if the garden started on the other side of the wall.",
    "Filippino Lippi gives us an excellent view out through a pair of arches behind the Virgin. We can go down to the water and up the opposite bank to the walls of a town. All this in a patch of the painting scarcely wider than Mary’s head.",
    "A thin grey ledge cuts the entire view off at the bottom. Only when I follow that ledge across to Mary’s blue cloak do I feel how high above the water she and the baby are sitting.",
    "a55"
  ],
  "137_2/143_3": [
    "The man whose name you could cut off",
    "Trim the sheet of the lovers quite neatly along the black line at the bottom of the picture and you’ll have a print by Hans Burgkmair. It says so on the wall. You’ll also have lost the name of Jost de Negker, the man who cut the blocks.",
    "You’d have to be rather less scrupulous about the pavement to do the same thing to Saint George. Here the two names have got inside the picture together. Burgkmair has the space under the horse’s hind feet. De Negker signs in smaller letters near the hem of the princess’s dress.",
    "It’s a modest bit of ground to claim, considering the work involved. Across the horse’s neck two long straight lines pass through row after row of mail. The slightest slip with the knife would have let the two patterns run into one another.",
    "a143"
  ],
  "226_1/226_3": [
    "A question of precedence",
    "Near the foot of St James’s staff a tiny face looks up out of a white headdress. The kneeling figure has almost disappeared into the dark background. To reach the hand holding the staff we have to travel most of the way up the length of the saint’s body.",
    "Across in the central scene of the Barcelona shoemakers’ altarpiece a man in a magnificent patterned robe has gone down on his knees. Even allowing for his extravagant headgear he occupies a surprising amount of the panel. On his feet he’d be quite a match for the man standing over him. Anianus, the shoemaker of Alexandria, is being made a bishop. In the company of St James it’s easy to take kneeling as a permanent condition, the proper attitude of a tiny worshipper. For Anianus it marks the moment of his promotion.",
    "a226"
  ],
  "247_1/251_3": [
    "An occupied hand",
    "The sandstone man in Strasbourg has his fingers across his mouth. One comes so close to his nose that it looks as though he might be about to rub it. Take the hand away and he’ll have to do something about the weight of his head.",
    "At the foot of the sacrament house in Nuremberg a spare hand would be particularly welcome. The bearded man has got one shoulder wedged under the stonework, his other shoulder well down and a knee on the floor. And yet he’s kept hold of his tools. One little handle comes to rest across his raised knee. It’s easier to imagine this man getting on with a job than to think of anything that might disturb the man in Strasbourg.",
    "a247"
  ],
  "267_2/267_3": [
    "How to let go",
    "Halfway up the ladder a man in a yellow cloth has got his hand under Christ’s knee. It’s an awkward position in which to take much more weight. The foot below his hand dangles free and there’s a long way to go before it reaches the ground.",
    "In Rosso’s painting of Moses a hand closes round a forearm with such force that the fingers sink into the flesh. Above the grip two muscular arms almost merge. Only a slight difference in the way they catch the light separates one from the other.",
    "Much of that violence survives on the ladders, in the business of taking care of somebody. There’s a man stretching out an empty hand from the left. A moment will come when one of the others has to trust him with what he’s holding.",
    "a267"
  ],
  "283_2/284_2": [
    "White sleeves",
    "The spinner’s thread all but disappears against the green of her skirt. It’s easier to work out what her hands are doing by looking at the two enormous white sleeves. One has to accommodate a turn of the wheel, the other the much smaller movements of the fingers feeding out the thread.",
    "The Magdalene has drawn her arms in close. One hand covers the lid of the jar, the other rests flat on her lap. All the way from shoulder to wrist the dark sleeve nearest us is caught in a net of pearls.",
    "Against a landscape that stretches away for miles the Magdalene seems to have folded herself into the smallest space she can comfortably occupy. The spinner, installed in a corner of a room with a bit of wall to spare behind her, could do with a wider picture.",
    "a284"
  ],
  "55_1/56_1": [
    "A baby just within reach",
    "Filippino’s baby has found something to read. With one hand on the book and his legs out behind him, he’s well on the way to wriggling off his mother’s lap. One of her hands has slipped under his thigh just in time.",
    "Signorelli sits the child up against a flat expanse of gold. The little figures in roundels behind him are as securely enclosed as coins in a case. He’s free to move. One foot has already come out so far that we get an almost uninterrupted view of the sole.",
    "The room in Filippino’s picture has a window through which we can see for miles. Signorelli can dispense with the room altogether. Between the patterned gold behind the baby’s head and the toes turned towards us there’s all the depth he needs.",
    "a56"
  ],
  "140_1/140_3": [
    "A conversation without hands",
    "Ambrosius and Hans Holbein have a small piece of unoccupied paper between their noses. Hans, on the right, looks across it with considerable interest. I’m much less sure that his brother is looking back at him. There’s just enough of a difference in the height of their eyes to leave the matter open.",
    "Ten years earlier their father had painted two men deep in conversation. Peter has a foot in a basin and a hand to his head. Christ, kneeling in front of him with a towel, holds up a finger. Peter objects to his master washing his feet. We could probably have guessed which of them was doing the explaining.",
    "Cover everything except the two faces. Suddenly there’s room for doubt about who spoke last. It’s one of the pleasures of the drawing that we never find out.",
    "a140"
  ],
  "228_1/228_4": [
    "The missing instruments",
    "Six musicians surround the Virgin and Child. Take away their instruments and we could probably put quite a few of them back. The distance between the hands would help. So would the turn of a wrist and, in one case, the set of the lips.",
    "How far would the same method get us with the crowd at Pentecost? The air is full of hands. Pairs of them rise above the heads at the back. Some of the people nearest Mary have drawn theirs in close to their faces. Mary herself holds both palms outwards, her fingers extended, leaving a wide gap between them.",
    "Pere Serra had given that stretch of the Virgin’s lap to the child in the picture from Tortosa. At Manresa there’s a moment of expectancy about those open hands. The white dove above her head is already on its way down.",
    "a228"
  ],
  "247_2/248_2": [
    "Which door at Ulm?",
    "A visitor to Ulm Minster has a choice of doors. Either route takes you past Christ. He stands on the narrow pier in the middle, one foot well out to the side, with scarcely room for another step before the stone gives way to the dark of a doorway.",
    "Niclaus Gerhaert’s crucifix was made for a cemetery. The church interior in the photograph is a later setting, but even here the outstretched arms claim a broad patch of air. It would take several people standing shoulder to shoulder to fill the space beneath them.",
    "On the pier at Ulm, where a pair of outstretched arms would overlap the figures on either side, the gesture comes in close to the body. One hand directs attention to the wound in the side. The figure outside today is a copy of Hans Multscher’s original, now indoors.",
    "a248"
  ],
  "267_4/274_3": [
    "An elephant under a salamander",
    "A pale elephant with two fine tusks might reasonably expect to be the most conspicuous animal in the room. At Fontainebleau it has competition from a very much smaller creature directly overhead. The salamander, the emblem of Francis I, has a gilded ledge to itself and a winged attendant on either side. Rosso and his collaborators have left so little room under the salamander that the plume on the elephant’s forehead just brushes the gold moulding.",
    "Cellini’s stag has thrust its head through the crowd of animals behind the reclining nymph. Higher up, the antlers break clear of the bronze arch altogether. It’s a pleasing piece of extravagance in a design for a doorway. Somebody had to find room for the tips.",
    "a267"
  ],
  "283_3/288_2": [
    "The donor’s distance",
    "The man in white at the foot of the cross is quite close enough to help. He kneels on the bare ground, his long robe in great angular folds about him, so close to Christ that the fingers of the outstretched hand almost meet his. He’s the donor, admitted in paint to an event that took place some fifteen centuries before his birth.",
    "In the woods Cephalus has caught Procris up against his chest. He leans over her, trying to see her face and attend to the wound at the same time. He was out hunting when he struck his wife by mistake.",
    "Van Scorel’s donor has only to put out a hand to complete the chain of people supporting Christ. The few inches left between their fingers are enough to hold the centuries apart. Cephalus, for all his efforts, can’t undo the last few seconds.",
    "a283"
  ],
  "62_1/62_2": [
    "A roof on the move",
    "Six gold crowns, three on either side of the arch, leave little doubt about the rank of the man sitting under it. Gentile Bellini has even worked out how much headroom a sultan needs. A narrow band of darkness separates the red top of Mehmed’s headdress from the curve of the stone.",
    "There are arches enough to honour a dozen rulers in the façade of San Marco. At the scale of the procession below, a person standing in one of those doorways would be very difficult to pick out.",
    "About halfway across the square a long red canopy is making its way through the crowd. Like the sultan’s arch it keeps a little clear space overhead, just enough to set what passes beneath it apart from the neighbours. It has the considerable advantage, on a day like this, of being portable.",
    "a62"
  ],
  "156_2/156_3": [
    "A king on all fours",
    "The old king has nearly got down to the level of the child’s feet. To get any lower he’ll have to bend the arm that’s taking his weight. His hand lies flat against the uneven ground. Berruguete has picked out every finger against the gold.",
    "Elsewhere on the same altarpiece in Valladolid a boy’s face comes about level with a grown man’s knee. Isaac has both hands behind his back. His father’s fingers are buried in his hair.",
    "The two carvings have been photographed separately in the museum. The king has gone to considerable trouble to put himself in a position from which Isaac would dearly like to escape.",
    "a156"
  ],
  "229_1/236_2": [
    "The king’s buttons",
    "Charles of Anjou is sitting so squarely in his chair that the first suggestion of movement comes from his clothes. A long fold sets off from one shoulder, crosses the chest and runs into a gathering of cloth at the opposite hip. It makes the torso seem to turn a little even as the king looks straight ahead.",
    "Buttons make a surprisingly good guide to the bearing of the king in Girona. His dark cloak, drawn across the chest in a much shallower curve, falls away on either side to reveal a single row of them down the front of the tunic. Seen from below, they give us a plumb line against which to judge the tilt of that bearded face. The crown tells us his rank. We’re less sure of his name, though he’s traditionally known as Saint Charlemagne.",
    "a236"
  ],
  "247_2/260_2": [
    "Between the ribs",
    "Christ’s body is stretched lean on the cross, yet it’s hard to make out a single rib. The light has turned the broadest part of his chest almost white. Further down, the shadow cast by one foot on the upright is dark enough to give the toes a second outline.",
    "At Bar-le-Duc the sculptor has carried the darkness into the chest itself. There are places beside the breastbone where the ribs overhang an opening deep enough to swallow the light. Coming up from the corner of the photograph are several more slender bones, running across the others at an angle.",
    "They belong to the hand René de Chalon presses to his chest. Lay a hand flat on your own breastbone. You can feel the ribs well enough. On René the fingers look in danger of slipping between them.",
    "a260"
  ],
  "268_1/268_3": [
    "Bronzino’s fingertips",
    "Venus is holding an arrow. The shaft runs into a confusion of fingers high up on the left and there’s a much more absorbing encounter going on a little lower down.",
    "In the portrait Bronzino has put a pale hand against a black sleeve and laid a single finger next to a blue ribbon on a green table. You could almost take a measurement from the end of the nail to the edge of the book.",
    "In the tangle of fingers above the kiss, it’s the blue cloth the old man is reaching for.",
    "Cupid appears to be losing one of his weapons in the course of a kiss.",
    "a268"
  ],
  "284_3/286_2": [
    "A chair for Saint Luke",
    "Of all the things a painter might want in his studio I’d put a comfortable chair fairly high up the list. Heemskerck has given Saint Luke a block of carved stone with a projecting lion’s head just where a thigh might come to rest.",
    "He’s perched well forward, his back bent, the long muscles of his neck showing as he peers across at the Virgin. Even the end of his cap has tipped over towards her.",
    "Frans Floris has installed Luke in a splendid round chair with a high back. He can stretch his leg right out beneath the easel, to the mild inconvenience of the ox. It would take a long sitting to tire this painter out. Spare a thought for the man behind him, bent double over the grinding slab.",
    "a286"
  ],
  "64_1/64_2": [
    "A knee made to bend",
    "Carpaccio draws a strip of light down the armoured thigh. At the knee the strip breaks into a scatter of small crescents, running across the joints in the steel. Off to the left he’s given a complicated little piece of armour a study of its own.",
    "Christ’s knees in the Meditation are bare. One leg drops almost straight from the seat. The other turns inwards until the toes come to rest close to the first foot. An elbow has caught on the arm of the throne and a hand hangs over the edge.",
    "There’s no need to suppose the drawing had anything to do with the making of this painting. Think how many decisions Carpaccio had to make about the angle of a joint. In the painting they all have to add up to the impression that the sitter can no longer decide anything for himself.",
    "a64"
  ],
  "156_2/159_1": [
    "The evidence of a flying book",
    "Halfway up the arch in Pedro Berruguete’s painting a book hangs in mid-air, the covers slightly parted. The people best placed to see its flight have obligingly drawn back to give us a clear view as well. Several other volumes are having a much worse time in the fire below.",
    "In the Dominican account of the dispute with the Albigensians, the flames refused to consume Dominic’s text. Here, in a painting for a Dominican house, the verdict is on display in much the way a piece of evidence might be held up in court.",
    "The interruption to Abraham’s sacrifice comes in a voice. In Alonso Berruguete’s carving we have to take the old man’s word for it. His head has gone so far back that you can see up the length of his throat. Down by his knee Isaac is still held fast, facing in entirely the wrong direction to see the change in his father’s face.",
    "a159"
  ],
  "229_2/237_1": [
    "How much of a tomb?",
    "A single strip cut from the photograph of Cardinal de Braye’s monument, level with the bed, would make a tolerably complete tomb. A dead man lies between two attendants. We could even give a reasonable account of the curtains. We’d have lost the entire upper part in which the cardinal appears again, alive and kneeling.",
    "The piece of the royal tombs from Poblet now in Madrid has much the same deceptive air of completeness. The little figures have a ledge to stand on and a row of canopies overhead. At either end a narrower tower of figures brings the procession to a satisfactory close.",
    "Then there are those four sharp points of darkness along the bottom. They look for all the world like the tops of another row of arches. If there was room for somebody to stand under each one, we could be missing as much as we have.",
    "a237"
  ],
  "248_2/260_1": [
    "Something to show us",
    "From his place between the doors at Ulm the Man of Sorrows can point to the wound in his side and keep his face turned out towards the people coming in. His hand has very little distance to travel. Most of the movement in this encounter is ours.",
    "At Bar-le-Duc the dead prince holds his heart high above him. His head tips so far back that we can look up under the jaw. Our eyes follow his up to the raised hand.",
    "It’s an odd intimacy. Outside Ulm Minster we’re being addressed directly by a figure of Christ, a copy of Multscher’s original. In front of a monument erected expressly to keep René de Chalon in people’s minds, we might have arrived quite unnoticed.",
    "a248"
  ],
  "271_1/272_3": [
    "A strip of sky in Florence",
    "On the way down to the Arno a pigeon has the pavement almost to itself. Everyone else seems to have congregated towards the far end, in the shade or under a parasol. Even the bright patch of sun on the paving narrows to a point somewhere among those people.",
    "At the Uffizi the two long buildings seem to sweep us along with them. The tempting thing to do in the courtyard of Palazzo Te in Mantua is to turn off halfway across. From the crossing of the paths there’s a choice of doorways to either side, each with a little roof of its own.",
    "The sky helps. Spread out over the low roofs, it belongs equally to every side of the court. In Florence even the piece of sky left between the offices seems to be pointing us towards the river.",
    "a272"
  ],
  "285_1/286_2": [
    "Sitting for a portrait",
    "The winged figure has obligingly turned the glass out towards us. A finger points to the face in it. The angle looks about right, the scale seems reasonable and the empty sockets are more or less where our eyes ought to be.",
    "There’s an invitation to sit for a likeness in Frans Floris’s studio. Saint Luke has looked up from his work. We have a fine view of the painter, his chair and his assistant at the bench, but the easel is turned at such an angle that we have very little idea of what he’s making of his subject.",
    "Van Hemessen lets us see the result of our sitting at once. It’s remarkably like the portrait he would have made of the last visitor, or the next. Even the splendid butterfly wings belong to somebody else.",
    "a285"
  ],
  "65_2/65_8": [
    "The colour of a black cap",
    "If all we had of Luther were Cranach’s engraving of 1521, we might be reasonably confident that the friar wore a pale cap. There’s a little shading at the back, a few lines where the material has settled on the head and a considerable acreage of plain paper.",
    "In the painted portrait from the workshop the black of the cap comes down almost to the eyebrows. The great dark mass of the coat rises to the chin. Between the two the face has the warmth of someone who’s just come in from the cold.",
    "An engraver can make a perfectly good black. There’s a substantial sample of it in the corner behind Luther’s neck. Cranach has spent his ink there with such liberality that it’s worth wondering how much of a black cap we’d have been able to see against it.",
    "a65"
  ],
  "159_2/160_1": [
    "Below the platform",
    "A flight of steps runs down one side of Pedro Berruguete’s painting. Once your eye reaches the foot of it, the little procession of men under guard leads almost the whole way across the foreground. It’s possible to follow the course of a sentence from the tribunal to the place of execution.",
    "We seem to have a particularly good view of an actual event. Yet the painter put Saint Dominic in the seat of judgement centuries after the saint’s death.",
    "Juan de Juni brings us as close to Christ’s burial as the two men at the ends of the tomb. Between them, along the side left open to us, his body lies exposed. We can see the wounds at close quarters. What we lose in that position is the comfort of the long view. There’s no route to follow away from the body.",
    "a160"
  ],
  "230_3/233_2": [
    "Room at the head",
    "Two long robes trail across a very narrow shelf in front of John the Baptist’s tomb. The men bending over it have to reach so far in that their backs hide much of what they’re doing. John’s head is still just visible at the left, in the little space under the nearest man’s arm.",
    "Cardinal Petroni’s attendants stand at opposite ends of his bed in Siena. Between them the curtain lifts in a long shallow arch. There’s a place at the middle of the bedside, exactly where we’d need to stand for an uninterrupted view.",
    "In the bronze the two men have taken that place. There’s a moment when you want one of them to move over. Then you see how little room they have to do the job.",
    "a233"
  ],
  "249_2/250_1": [
    "Where the gold runs out",
    "Halfway down the shrine at Blaubeuren a bare leg comes into the light. The robe has fallen open as far as the knee. A foot reaches right to the lip of the ledge. Among all those straight falls of gold the one leg gives John the Baptist an engaging air of having stepped out ahead of his companions.",
    "Gregor Erhart’s Magdalene has two legs in full view and a much more uncertain footing. Long waves of hair fall from her shoulders past her hips. Some of the longest locks hang quite clear of her body. They would have been free to draw their dark, wavering lines against the light of a church.",
    "The saint once hung aloft with angels supporting her. The rock and the fronts of her feet were added in the nineteenth century.",
    "a250"
  ],
  "271_2/271_6": [
    "Shadows in the Hall of the Horses",
    "There’s no sign of a horse in the photograph of the ceiling of the Hall of the Horses.",
    "On the wall a fluted gold upright casts a shadow to one side. Morel Favorito has turned his head a little towards us, bringing his nose out in front of the gold. Somewhere beyond his belly there’s a tree so far away we can see all of it between his legs.",
    "Horse, tree and fluting are painted on plaster. Overhead, the ribs that cross and recross one another are made of timber.",
    "One way to catch the room out would be to come back at a different time of day. The light on the timber will have moved. The stripes of light and shade beside the horse’s nose will be exactly where we left them.",
    "a271"
  ],
  "284_2/287_1": [
    "What to do with your hands",
    "Mary Tudor has a flower to hold upright. The chair is deep, the armrest looks beautifully padded and there’s ample room to settle back. Yet that small red bloom stands well clear of her skirt. Set your own hand on your knee and let the wrist go slack. The flower would be pointing at the floor.",
    "Heemskerck’s sitter has the advantage of an occupation. To turn the wheel with one hand and feed the thread with the other she has to hold her arms apart. She can look straight at us while she does it.",
    "Even when the spinner sits perfectly still for her portrait we can reconstruct the movement, from the fingertips of one hand to the small spindle against her green skirt. I suspect Mary’s wrist would be the first to ache.",
    "a287"
  ],
  "82_1/82_2": [
    "The news reaches the flock",
    "One shepherd has put up an arm. The other has disappeared into the folds of his own cloak. Below them a dog points its nose towards the light. Several sheep seem quite prepared to sleep through the announcement of the birth of Christ.",
    "In this detail of Taddeo Gaddi’s fresco the messenger is out of sight. A broad shaft of light and the reactions of just a few of its recipients are enough to tell us which way the news has travelled.",
    "A short walk away, in the friars’ dining room at Santa Croce, Gaddi had a whole wall on which to tell Christ’s story. Above the long table of the Last Supper a tree spreads its branches out on either side of the cross. A pale scroll takes us out along a branch to a figure holding its end. We can go back to the trunk and set off again, or wander off to the stories on either side of the tree. It’s an agreeable arrangement for men who could expect to be back in the same room for supper tomorrow.",
    "a82"
  ],
  "161_1/201_1": [
    "The last few feet of a journey",
    "By the time the visitors reach the stable at Viseu there’s a good deal of traffic around the baby’s feet. The oldest king has come down on his knees. He’s prudently put his clasped hands between his chin and a small bare foot.",
    "Gabriel, announcing that there’s to be a baby in the first place, has stopped well short of Mary. Frei Carlos has left a patch of bright, patterned floor between the hem of the angel’s robe and the spreading blue of hers.",
    "By the angel’s feet a fold of gold cloth is still curling up off the ground. Gabriel seems to have brought some of the weather in with him. Across the room Mary still has a hand on her book.",
    "a201"
  ],
  "231_1/235_1": [
    "Four flights up",
    "From the patterned pavement in the Tailors’ Chapel at Tarragona it’s possible to make a respectable count of the storeys of the altarpiece. By the fourth we’re well on our way to the windows. Getting closer to the altar will improve our acquaintance with the figures at the bottom at some cost to our view of the neighbours upstairs.",
    "The stories on the shrine of St Cerbone run along a single level. The row above, on the slope of the lid, has been reserved for figures in roundels. Once you’ve found a comfortable height for reading the little scenes below you could keep it for quite a while. For all its height, the Tarragona altarpiece has one advantage. We can get the lot into a single photograph. A visitor to Massa Marittima still has to turn the corner of the shrine.",
    "a235"
  ],
  "249_4/250_3": [
    "An extra pair of hands",
    "The woman in the white hood has got a place right at the front. Above her, more heads are just visible under the blue lining of the Virgin’s cloak. Mary’s fingers curl over the edge of the cloak, a surprisingly delicate grip considering how many people are depending on her.",
    "At Frauenstein Mary has sat down and acquired a lively child. He’s leaning forward over her knee with something round in his hands. With a baby that size to keep an eye on, she could do with some help.",
    "It comes from two angels. Their wings rise behind the folds of gold and each has taken charge of an end of the cloak. On the right the cloth has sagged into a little hollow between the angel’s hands. In the Ravensburg carving it falls almost straight to the ground.",
    "a250"
  ],
  "271_6/275_4": [
    "A gap between the hooves",
    "At a trot a horse puts a front foot to the ground together with the hind foot on the opposite side. The little bronze catches the instant when that diagonal pair has the whole weight of the animal. There’s light under the other two hooves.",
    "The puzzle in this side view is getting the right legs together. At the back, the leg nearest us goes down to the base. At the front, the nearer leg bends and lifts. The clue in each case is a short stretch of uninterrupted outline where the legs cross.",
    "Morel Favorito is standing so still that one foreleg almost entirely conceals the other. A touch of darkness separates the two. Move a little way to one side of the bronze and the puzzle would resolve itself. The painter in Mantua had to get that strip of shadow just right.",
    "a275"
  ],
  "137_1/143_3": [
    "The weight of a wing",
    "Death has two quite different sorts of feathers. The ones trailing on the pavement behind the young man’s head have black edges. A good many of the ones higher up seem to have been put in with a few strokes of white.",
    "In the warmer impression of Lovers Surprised by Death the upper wing catches the light so well that I can follow it almost to the shoulder. In the greyer one I lose it in the folds of the fleeing woman’s dress. Down by the paving stones the feathers stand out clearly in both prints.",
    "How much of that difference would survive a visit to the Metropolitan Museum? Both sheets are catalogued there as impressions of the third state. The three blocks that Jost de Negker cut for the print could give quite different results according to the strength of the inks. And here we have two photographs to reckon with. What colour was the paper in each when it went under the lights?",
    "a143"
  ],
  "163_1/163_2": [
    "An empty pair of hands",
    "Hold a book to your chest with one hand and you still have a finger or two free to mark your place. An open book requires a steady hand, particularly if the person meant to read it happens to be standing in front of the picture. The two friars in Francisco Henriques’s panel at Évora manage both arrangements between them, with a hand to spare for a crucifix.",
    "In the Entombment from the same church the distribution of work is harder to make out. A man bends low at Christ’s feet. Behind the pale length of the body several people have crowded in to help, and in the gloom their hands are easily lost against one another’s clothes.",
    "One pair stands out against the darkness. High above the heads of the others a mourner has thrown both arms into the air. The hands we notice first are the ones reaching for nothing.",
    "a163"
  ],
  "231_3/232_3": [
    "The tree in the middle",
    "On the front of St Cerbone’s shrine there’s a particularly useful tree. It grows about halfway along the middle panel, in a crowd of men and animals. To one side a whole bank of heads rises above a creature walking to the right. Across the trunk the ground seems to have broken up into little rocky shelves. Above it all the neatly clipped crown of the tree presses up against the top of the frame.",
    "The serpent at Orvieto makes a long slow spiral round the trunk of a tree that stands almost exactly between Adam and Eve. Their hands converge in the shade of its branches.",
    "If you were asked to divide Cerbone’s story into two photographs the tree would be an obvious place to cut. Do that in the garden and we’d lose the point of the story.",
    "a232"
  ],
  "251_1/252_1": [
    "A meeting in St Lorenz",
    "On the extreme left of the photograph of the Annunciation a pale spire runs up beside a pillar. It’s part of Adam Kraft’s sacrament house.",
    "From close by, the stone tower seems to have room upon room piled up above the cupboard where the consecrated bread was kept. It takes a very tall photograph to get the base and the last curl of the spire into the same frame. In the wider view the church has absorbed almost the whole thing into the pattern of its masonry.",
    "Veit Stoss had the advantage of being able to hang his two figures in front of the windows. The ring of roses around them cuts right across the long uprights of the church. Even at the size of a thumbprint it’s possible to make out the circle.",
    "a251"
  ],
  "273_1/274_2": [
    "Leg room at supper",
    "Under the white cloth at the Last Supper a row of bare feet hangs in the dark. It takes a little time to match them up with the owners of the hands above. The dog has found a space of its own beside the great brass basin.",
    "The long white hem has allowed Bassano to paint two pictures almost independently of one another. Only at the ends, where a knee comes forward under a fold of drapery, do we have to reckon with how much space a seated man takes up.",
    "On the table of Francis I a similar muddle of legs was in full view of the diners. Land and Sea recline on Cellini’s salt cellar with their knees up, feet slipping past one another in the middle.",
    "Between them, on the side nearest us, stands a little golden building. It held the pepper. Anyone who wanted some had to reach in among the knees.",
    "a273"
  ],
  "288_2/288_3": [
    "Before the arrows fly",
    "The crossbow lies untouched beside the quiver. For now the men at Sebastian’s feet have their hands full with the ropes. One has twisted round to give us a grin.",
    "In the Death of Procris Wtewael gives us a second clearing, with the same broken light on bare shoulders. A quiver sticks out behind the man’s back. He’s bent over the woman, one arm reaching right across her, the fingers of the other hand spread helplessly beside her neck.",
    "Cephalus has mistaken his wife for game. By the time we come upon them the hunt is already over. In the picture of Sebastian the painter gives us time enough to see what’s coming and to study the faces of the men who mean to do it.",
    "a288"
  ],
  "233_3/234_2": [
    "A chalice and a doubtful rose",
    "Faith has a chalice in one hand and a cross in the other. She holds them so far apart that there’s a clear patch of bronze all round the bowl of the cup. From some way off we can identify what she’s carrying.",
    "Getting a clear view of a rose at Pisa is another matter. A small hand reaches across Mary’s chest. Her own hand comes up to meet it, the fingertips almost lost against the folds of her dress. In this photograph of the Madonna of the Rose it would be a brave botanist who ventured an identification.",
    "Her other hand is in full view, the fingers spread out against a little leg. It’s much easier to see what’s keeping the child up than to tell what he’s got hold of.",
    "a233"
  ],
  "253_2/253_3": [
    "The distance to Bethlehem",
    "Kneeling on a blue cushion, the King of France is almost nose to nose with an archangel’s shoulder. One enormous green wing rises above his head. Louis can see out past the edge of the page. We can only guess what he sees.",
    "In another miniature from Louis’s prayer book an elderly king has got within touching distance of Christ. A little gold lid tilts back. The child leans out over Mary’s knee and extends a hand. The tips of his fingers are almost level with the lip of the vessel.",
    "There’s an advantage to seeing the two paintings loose from the book, as they are today. Imagine the Adoration to the left of Louis and the king has something to look at. To take him all the way to Bethlehem we’d still have to persuade the archangel Michael to budge.",
    "a253"
  ],
  "274_1/274_4": [
    "The underside of a chin",
    "The waves in the beard of Clement VII get longer and narrower as they approach the fastening of his cope. It would be quite difficult to say exactly where the chin ends. Below the beard a round clasp carries a second, minute image.",
    "Medusa’s face appears almost square on to us. Her eyelids are lowered. For a moment, with the fingers of Perseus radiating above the forehead like an elaborate headdress, she too has the composure of a sitter for an official portrait.",
    "What breaks the spell is the long irregular strand hanging down past the bronze arm. We can follow it nearly to the level of the hero’s chest. Cellini has given us a distressingly long time to consider what ought to be there beneath a head.",
    "a274"
  ],
  "235_3/236_1": [
    "The corner that’s gone",
    "A small triangular roof fits over almost every group in the upper storeys of the Tailors’ altarpiece. Some of the people have the peak to themselves. In the more populous scenes a second row of heads goes up under the eaves. The angle of the roof is quite a good guide to where the last head will be.",
    "One of the men in the Flagellation from Cornellà has lost his head, most of his chest and the whole space in which he might have raised an arm to strike Christ. The broken edge of the alabaster slopes up towards the surviving head on the right.",
    "After a few minutes in the company of the reliefs at Tarragona it’s all too easy to carry that slope on up to a point.",
    "The two altarpieces come from different churches and workshops. We have an excellent idea of what might fill the missing space. The shape of the space itself is another matter.",
    "a236"
  ],
  "255_1/256_1": [
    "Before the blow",
    "One foot planted, the other heel coming off the ground, the man in pink has swung his arm well back. The pigs take no notice. In the November miniature of the Très Riches Heures the object of all this exertion is up in the branches. He’s getting down acorns for them to eat.",
    "The turn of the body is horribly familiar in Antoine Caron’s painting of the massacres in Rome. Near the lower right a man has drawn his sword arm back over his head. An old man in pink twists round on the ground just far enough to see the blade coming.",
    "What makes it so unsettling to pass from one man in pink to the other is the turn of the face, chin raised towards something overhead.",
    "a255"
  ],
  "274_1/282_4": [
    "Before Perseus",
    "The woman in blue is the mother of the man holding up Medusa’s head. She has yet to conceive him. Her father, warned that a grandson would kill him, has taken the precaution of shutting her away.",
    "The view from Danaë’s prison is excellent. There are towers and domes to look at through the columns and a generous allowance of sky.",
    "On the dark upright beside her head a few flecks of gold become visible. Jupiter has found a way in.",
    "A visitor to the Loggia dei Lanzi in Florence could once have found the next instalment of the story much closer to eye level. Cellini provided a small bronze of Danaë with the infant Perseus for a niche in the pedestal. From there to the hand grasping Medusa’s hair is quite a distance for a child to grow.",
    "a282"
  ],
  "237_1/238_1": [
    "A face for the street",
    "There’s a row of faces under the little arches below St George. Their chins hang down over the blank wall. From here, roughly where we’d stand to go in at the door, we have a far better view of several of them than we get of the saint.",
    "Whoever carved the small standing figures from Poblet had room for the whole person. Several of them have books. In the row across the middle we can even make out the two open pages of a volume held out in front of its reader. It helps that the museum photograph puts us on a level with the little company. Put one of those readers where the heads hang in Barcelona and from the street we’d be lucky to see more than the bottom of his book.",
    "a238"
  ],
  "256_1/256_3": [
    "A square full of witnesses",
    "Dionysius points into the sky. A little to the left a man has bent almost double to study something on the pavement. He’s in an excellent position to miss an eclipse.",
    "There are good reasons for looking down. A little astronomical instrument rests on the step. Between the man intent on his calculations and the one with his head tipped back we have the beginnings of an argument about what’s happening to the sun.",
    "Caron gives an equally prominent place to a raised arm in his Massacres. The man in the middle of the square holds up a severed head. Nearby, a row of men stand close together watching him, while another group has gathered opposite. The steps would make a fine place to give a public demonstration.",
    "What takes a moment to sink in is how many people have come to see it.",
    "a256"
  ],
  "274_1/288_3": [
    "Above Sebastian’s head",
    "A child flying head first through the branches is about to reach the crown of Sebastian’s head. The nearest obstacle is the saint’s own forearm. His elbow has gone up so high that the hand can curl back over his hair.",
    "Perseus has one arm raised too. A gap opens up between the hero’s helmet and Medusa’s cheek. We can see the outline of both faces at once. He can hold her out for inspection as long as he pleases. In Wtewael’s painting the men at the foot of the tree are still busy. How much of the saint’s extravagant pose have they arranged for him? A rope hangs loose from the broken bough beside his other hand. The first arrow has yet to fly.",
    "a288"
  ],
  "238_2/238_4": [
    "Where the fire starts",
    "One of the little faces peering out beneath Thecla has a tongue of fire curling over its head. Just above it the stone turns over in much the same way to make the hem of her skirt. Her dress looks perilously easy to set alight.",
    "Under the belly of St George’s horse something long and curved lies almost flat, following the sweep of the frame so obligingly that it might have been put there to finish off the roundel. Just above the curve a set of toes curls up towards the rider’s boot.",
    "In Barcelona it takes a second to pick the dragon out of the ornament. At Tarragona, once you’ve found the fire, it’s surprisingly difficult to decide where it stops.",
    "a238"
  ],
  "257_3/258_2": [
    "Two Pierres",
    "Pierre Sala’s shirt is open at the neck. Fine lines of gold and black drop across the white linen and meet just before the edge of the picture cuts them off. Only the top of a broad gold curve shows below the little fastening.",
    "We see rather more of Pierre Aymeric’s chest. Very little shirt shows through the dark cloth. There’s a hand where we might have expected to find a pendant, the four fingers lying so neatly together that they look almost as carefully arranged as Sala’s chains.",
    "The odd thing is that the more closely wrapped of the two men seems the easier to approach. Aymeric looks straight at us. Sala, whose portrait comes from a little book of love, looks past us, beyond the margin of the page.",
    "a257"
  ],
  "274_2/274_3": [
    "The elbow of the nymph",
    "At the right of Cellini’s bronze relief an elbow comes to rest just inside the curve of the arch. The nymph has propped herself up high enough to turn towards anyone approaching the gateway. Her other arm is much harder to account for among the animals.",
    "Cellini made the salt cellar for Francis I at much the same time. Here the woman leans back so far that we can trace the whole length of the arm which takes her weight. Her hand comes down beside a little blue ornament, just clear of the building. A guest sitting opposite would have had a different set of details to enjoy.",
    "Anyone going through the gateway at Anet passed directly under the nymph. The view at the back of the bronze was the one thing no amount of walking would secure.",
    "a274"
  ],
  "239_3/240_3": [
    "Slightly off centre",
    "The most conspicuous thing in the roof of the Hall of the Barons in Naples is a circle of daylight. Each of the long stone ribs ends at its rim. A mason could mark out the position of that opening with a straight edge and a pair of compasses.",
    "The stonework at Vic belongs to an altarpiece. Two slender columns support a pointed arch high above Christ, with a small face just under the peak. The centre line of this little building goes straight down through a cross to the space between two angels.",
    "It misses the face of Christ by the breadth of a cheek. His head has fallen to one side, towards the angel who has leant forward to receive him. The slight departure from the line gives the head its weight.",
    "a240"
  ],
  "259_1/260_1": [
    "The dead man on his feet",
    "At Nantes the lion has his eyes open. His great shaggy head rises just high enough above the edge of the tomb for him to get a good look at anyone coming along the aisle. Behind him the Duke and Duchess of Brittany lie with their heads on cushions, their long robes spread over the dark slab.",
    "There’s little of René de Chalon left to clothe. Of the three people commemorated here he seems the likeliest to move. Most of his weight has gone on to one leg. One knee crosses in front of the other and the whole upper part of the body turns towards the hand holding the heart. With his feet planted so close together it’s hard to believe he can hold that position for long.",
    "a260"
  ],
  "275_1/276_5": [
    "A seat in the middle",
    "The street under the central arch of the Teatro Olimpico seems to run all the way to the other end of town. It’s a short stretch of stage scenery by Vincenzo Scamozzi. From the middle of the auditorium we get just a glimpse of two more streets, setting off at angles through the doorways on either side.",
    "The photographer of Giambologna’s marble group has found an equally enviable position. In a single view we can see the direction in which all three heads are turned. The crouching man has raised an arm to protect his head and the woman high above him has flung hers out into the air. Between the two open hands is the tight grip of the man holding her up.",
    "In the theatre our neighbour gets the better view of a side street. Beside the marble a spectator on the other side gets a clearer view of the upturned face of the man in the middle, at the cost of losing sight of hers.",
    "a276"
  ],
  "241_1/243_1": [
    "Reading across the join",
    "The man in red at the top left of the Hamburg altarpiece appears to have found a way of passing through walls. At the first broad division he’s pointing up at the sky. On the other side he’s already on the ground beside a tree. By the time he gets to the next division he’s made a man.",
    "Following Mary across the open altarpiece at Bad Wildungen is a more complicated business. We’ve scarcely begun at the upper left with the Annunciation and the Nativity before we come to a table full of grown men at the Last Supper. For the visitors to the infant Christ we need to go back to the beginning and down a row.",
    "The band of red and black flowers round the outside of Conrad’s painting turns in twice, giving each wing a border of its own. Even the decoration knows where to turn the page.",
    "a241"
  ],
  "259_1/261_2": [
    "Room for two",
    "The Duke and Duchess of Brittany have quite a household attending them in their sleep. Angels look after the pillows. A dog and a lion have taken up positions at the foot of the bed. From above, the long diagonal of the duke’s cloak almost hides the interval between husband and wife.",
    "Come down to pillow height at Saint-Denis and a space opens up between Henri II and Catherine de’ Medici. A pair of hands rises sharply above the nearer figure. Beyond the fingertips we can just make out a second pair, a little blurred, at much the same angle.",
    "If you were to lean over the marble at Nantes until your cheek was level with the lion’s mane, some of that space might open up there too. As it is, the photographer has given us something close to an angel’s view.",
    "a259"
  ],
  "276_1/276_2": [
    "Vicenza in the shade",
    "The round holes above the arches of the Basilica Palladiana might almost have been painted on. From the square they look like neat black dots. From inside the upper gallery we can see slivers of daylight through them.",
    "The woman walking down the gallery gives us a measure of its depth. There’s room for several people abreast and, overhead, a succession of brick vaults. Between the big supports on the right of the photograph the daylight is almost too brilliant for the camera.",
    "Outside again, the holes look surprisingly large beside the little stretches of flat stone immediately below them. These short horizontal spans, one on either side of an arch, could be made longer or shorter to suit the irregularities of the older building. Palladio could keep the great curves much the same all the way along the square.",
    "a276"
  ],
  "241_1/252_2": [
    "The space Gabriel came through",
    "Just to the right of centre in the lower row of Bertram’s paintings Gabriel has just arrived. A pair of wings takes up most of his half of the compartment. Mary has a reading desk in front of her and there’s a little gold ground still visible between the two faces. Next door she’s already in bed with the baby.",
    "Veit Stoss gave this brief exchange a great circle of its own, suspended in St Lorenz in Nuremberg. The other episodes have shrunk to small round pictures dotted about the circumference like the hours on a clock.",
    "The two people whose conversation we almost missed in Hamburg now have a church for an audience.",
    "Between their faces, high in the photograph, there’s a glimpse of the vault of the church. A few steps to one side would send a whole building travelling through that small interval.",
    "a252"
  ],
  "259_4/259_6": [
    "The face we can’t see",
    "From the front, Temperance has the advantage. The little clock sits squarely on her palm with its dial facing out towards the aisle. In the glare of the photograph it takes a moment to make out the hand.",
    "Prudence has something circular to show us too. A piece of cloth hangs over her wrist and the rim of a mirror emerges above it. We’re on the wrong side of the glass to see what she sees. We’re also on the wrong side of her head to see the elderly man carved into the back of it.",
    "That second face, often taken to stand for the experience of age, is one of the rewards of walking round the tomb at Nantes. No amount of enlarging this photograph will produce it.",
    "a259"
  ],
  "277_1/278_1": [
    "Just beyond the bend",
    "One of the men on the way to Emmaus has an arm raised in the direction of the town. From where he stands it looks a short walk to the gate. From where we are there seems to be a good chance of taking the wrong road.",
    "The pale track comes round the hill in a generous sweep. The slender trunk of a tree cuts across the bend. By the time the white line reappears beside the castle it’s quite difficult to be sure which side of the water we’re on.",
    "Patinir gives Charon a clear stretch of river all the way to the horizon. It’s tempting to follow that blue into the distance.",
    "The ferryman’s job is to get his passenger across. All the information that matters to either of them lies off to the sides.",
    "a278"
  ],
  "241_2/242_1": [
    "Where does Adam end?",
    "In the top right corner of the group of six paintings, Adam has acquired a very respectable head of curly hair. Further down he’s still a work in progress. The pink of his belly shades into a brown mound continuous with the earth under his maker’s feet.",
    "The ground beneath the child in Master Francke’s Adoration is almost the same warm colour. Here it’s possible to account for every inch of the new arrival. One knee is drawn up towards the chest. Even the tips of the angel’s great red wings, which come very close to brushing the baby, leave his outline intact. Adam’s body is still taking shape out of the earth. Francke’s infant, lying quite naked on it, seems scarcely to touch it.",
    "a242"
  ],
  "261_1/262_2": [
    "Around a heart",
    "Below the urn commemorating Henri II three women stand back to back. A third face comes into view behind the nearest woman’s head, looking away towards the window. Their feet are so close together that it takes rather longer to sort them into pairs.",
    "There’s no prospect of the bronze women on Anne de Montmorency’s monument treading on one another’s toes. Each has her own stretch of pedestal. Between them a great column rises in a spiral, dwarfing the figures around its base.",
    "These are both monuments for a heart. The gold-coloured vessel above the Graces is a later replacement, yet it preserves something quite personal about the original arrangement. None of the women has to raise a hand. They carry the vessel on their heads.",
    "a262"
  ],
  "277_2/283_2": [
    "A traveller beside a jar",
    "Between the Magdalene’s shoulder and the trunk of the tree there’s a sliver of country we can hardly see at all. More of it opens out on the other side of her head. There’s even room for a very small figure on a path, low down to the left of the gilded jar.",
    "The Holy Family look almost as small in Patinir’s landscape. Close to the bottom of his panel a man with a stick leads a donkey uphill. A little patch of white against the dark trees distinguishes Mary’s head. Judging by the height of the rocks ahead, most of the climb is still to come.",
    "Van Scorel’s Magdalene can command our attention with the movement of an eyelid. But once you’ve found Mary almost by accident in Patinir’s landscape, it’s hard to resist peering past the jar to see who else might be there.",
    "a283"
  ],
  "243_1/254_1": [
    "An audience in the wings",
    "The little girl in the Moulins triptych could be copying the woman kneeling in front of her. Hands together, elbows out a little, eyes turned towards the middle of the painting. A splendid length of red velvet takes up most of the space between them.",
    "Imagine the diners at the Last Supper in Bad Wildungen turning to look across at the Crucifixion. From the end of the table it’s a very short journey to the foot of the cross. By the bottom right corner Christ is already sitting in judgement.",
    "At Moulins a glance across the frame takes no such liberties with time. The adults in the wings have been at their prayers for long enough, at any rate, for the little girl to have learnt what to do with her hands.",
    "a254"
  ],
  "261_2/262_1": [
    "Prayer in armour",
    "Anne de Montmorency’s pillow has a tassel on the corner. Beside it the marble bulges gently outwards, as though the stuffing had been pushed to one end by the weight of his head. His hands rise at a sharp angle above his chest. Every finger has a little suit of armour of its own.",
    "Henri II’s bare fingers are held in much the same position. A thumb stands out clear against the darkness behind it. The hands are so familiar as a sign of prayer that it’s easy to miss the effort involved in keeping them there.",
    "Try it lying down. Even with your elbows resting comfortably beside you, you have to do a little work to keep your hands from sinking back on to your chest. Montmorency has the further inconvenience of a pair of metal gauntlets.",
    "a262"
  ],
  "278_2/278_4": [
    "Over the garden wall",
    "Bathsheba has a pool with a wall round it, quite some distance from the palace. The men crossing the terrace in front of us are far too busy with one another to pay her much attention. To all appearances she has a good deal of privacy.",
    "A few steps separate the two servants minding the donkey from Abraham and Isaac in the other landscape. A bank of rock, high enough to cut off the view from the path, screens the kneeling boy from the men below. It’s a short climb back to Abraham’s side if only they knew there was a reason to hurry.",
    "The crucial measurement for Bathsheba is the height of the palace. Up by the clock tower, almost at the right edge of the panel, the man usually identified as David can see straight over her wall.",
    "a278"
  ],
  "243_2/243_3": [
    "A hand on the candle",
    "When Mary dies, somebody has to help her hold the candle. Her fingers lie almost flat against it. The young man in red reaches down to touch them. His other hand is just behind the shaft of the candle, a little higher up.",
    "In the Nativity on the same altarpiece there’s a much smaller hand at Mary’s throat. The baby has pulled himself up towards her face. Her own fingers spread over his back and the white cloth wrapped round him. It’s difficult to tell how much of the effort of sitting up is his.",
    "Both paintings were cut down to fit a later setting in Dortmund. The Death of Mary suffered particularly badly.",
    "We can only guess how many people came to the bedside. What happens in the space between two pairs of hands has survived both times.",
    "a243"
  ],
  "263_1/264_2": [
    "Three into four",
    "Of the three open arches high up in the courtyard in Lyon, the middle one seems the safest place to stop and admire the view. Either end of the gallery is about to disappear round a bend. To anyone looking up from below it’s a small miracle that the builders managed to fit a straight stretch in at all.",
    "At Écouen three round-headed windows fit neatly under a triangle of stone. Three more occupy the floor below. And at ground level? Four arches. The broad central window has two quite modest openings under it, with a pier planted squarely between them.",
    "In Lyon a single immense curve sweeps away beneath the gallery, leaving a door clear on the wall behind. De l’Orme had been asked to make a passage from one building to the other. There were people with business down in the yard who needed a passage too.",
    "a263"
  ],
  "279_1/280_3": [
    "A name taken off a painting",
    "At a sale in Cologne in 1877 somebody paid 360 marks for a Dürer. There was a date on it, 1505, and the familiar monogram of Albrecht Dürer.",
    "In 1950 a restorer removed both from the scene of Christ saying goodbye to his mother. The letters and the date were false.",
    "The mark on the red cap in Jan Mostaert’s portrait takes a good deal more work to decipher. There’s a little circle of raised points just above the sitter’s forehead. Even enlarged on screen it’s hard to see what’s inside. The Rijksmuseum identifies a pilgrim badge associated with the shrine of the Virgin at Halle, south of Brussels.",
    "The badge takes us to a place. We have no means of knowing from the portrait alone whether the man wearing it had been there himself or received it from somebody else. An object painted with such care is a considerable temptation to anyone who would like to give him a name.",
    "a279"
  ],
  "244_1/244_3": [
    "The child with the apple",
    "An apple fits quite comfortably in Christ’s hand in the rose bower. His mother has hold of the other wrist. He’s sitting a little sideways on her lap with both feet pointing the same way, and a good deal seems to depend on the support of that one hand.",
    "At the Last Judgement the two arms reach out in opposite directions. The red cloak falls open to show a broad expanse of bare chest. Far below him, people newly out of their graves are being separated and sent to opposite sides of the picture.",
    "In the foreground of the Judgement a white-robed angel has taken a naked man by the arm. The man is struggling up from the ground, towards safety. The angel has much the same firm, unceremonious grip as the young woman among the roses.",
    "a244"
  ],
  "280_2/280_3": [
    "A dog in the way",
    "The women in the house of Mary and Martha want to persuade Christ to stay away from Jerusalem. There’s time for an argument. Christ is sitting down. His mother, beside him under the window, has clasped her hands. Mary Magdalene has spread her skirts across the tiles and, in just the spot where anyone getting up would have to put a foot, the dog has gone to sleep.",
    "Outside, in the painting of the farewell, a dog stands watching the little party of men on the path. One of the men has turned to see how much longer they’ll have to wait.",
    "Christ bends so far over his mother that their foreheads touch. One bare foot has come out from under his robe. There’s nothing in the way of his next step now.",
    "a280"
  ]
})

const Comparisons=(()=>{
 const readings=Object.keys(pairReadings)
 const canonical=k=>k.split('/').sort().join('/')
 const readingKey=new Map(readings.map(k=>[canonical(k),k]))
 const availablePrompts=()=>Object.keys(comparisonNotes).filter(k=>(openingQuestions[k]||!readingKey.has(canonical(k)))&&k.split('/').every(id=>inPeriod(W[id])&&!W[id].external))
 const names=ids=>{
   const credits=[...new Set(ids.map(id=>label(W[id])))]
   return credits.join(credits.some(s=>s.includes(' · '))?' / ':' · ')
 }
 const words=q=>cleanTitle(q).split(' ').filter(Boolean)
 const subject=id=>[artist(W[id]).title,label(W[id]),W[id].title,W[id].displayYear].join(' ')
 const fits=(text,terms)=>terms.every(w=>text.includes(w))
 function card(k,question=false){
   const ids=k.split('/'),title=(question&&openingQuestions[k])||pairReadings[k]?.[0]||ids.map(i=>W[i].title).join(' / ')
   return `<a class="comparisonCard" href="#compare/${k}${question?'/question':''}"><div>${ids.map(id=>img(id,'')).join('')}</div><small>${names(ids)}</small><h2>${title}</h2></a>`
 }
 function picker(root,initial=[]){
   const chosen=initial.slice()
   const rows=works.map(w=>[w.id,cleanTitle(subject(w.id))]).sort((a,b)=>a[1].localeCompare(b[1]))
   let active=0
   root.innerHTML=`<div class="picked"></div><label class="pickerLabel"></label><input type="search" placeholder="Artist, title or year" autocomplete="off"><div class="options" aria-label="Matching works"></div><button type="button" class="solid makePair">Compare these works →</button>`
   const [picked,label,input,options,submit]=root.children
   input.id='pickWork'
   label.htmlFor=input.id
   function refresh(){
     const terms=words(input.value)
     const matches=rows.filter(([id,s])=>id!==chosen[1-active]&&fits(s,terms))
     if(terms.length)matches.sort(([a],[b])=>Number(/detail|crop/i.test(W[a].title))-Number(/detail|crop/i.test(W[b].title)))
     let n=0
     options.replaceChildren()
     function more(){
       options.querySelector('.moreChoices')?.remove()
       for(const [id] of matches.slice(n,n+16)){
         const button=document.createElement('button')
         button.type='button'
         button.innerHTML=`${W[id].external?'<small>Source only</small>':img(id,'')}<span>${captionTitle(W[id])}<small>${W[id].attribution||artist(W[id]).title} · ${W[id].displayYear}</small></span>`
         button.onclick=()=>{
           chosen[active]=id
           if(!chosen[1-active])select(1-active)
           else{draw();options.hidden=input.hidden=label.hidden=true;submit.focus()}
         }
         options.append(button)
       }
       n+=16
       if(n<matches.length){
         const button=document.createElement('button')
         button.className='moreChoices'
         button.textContent='More works ↓'
         button.onclick=more
         options.append(button)
       }
     }
     more()
     if(!matches.length)options.textContent='No other matches. Try a surname or a shorter title.'
     options.scrollTop=0
   }
   function draw(){
     picked.innerHTML=[0,1].map(i=>`<button type="button" aria-pressed="${i===active}"><small>${chosen[i]?'Change':'Select'} work ${i+1}</small>${chosen[i]?W[chosen[i]].title:''}</button>`).join('')
     Array.from(picked.children).forEach((b,i)=>b.onclick=()=>select(i))
     submit.disabled=!chosen[0]||!chosen[1]||chosen.join('/')===initial.join('/')
   }
   function select(i){
     active=i
     draw()
     label.textContent='Select work '+(i+1)
     options.hidden=input.hidden=label.hidden=false
     input.value=''
     refresh()
     input.focus()
   }
   input.oninput=refresh
   submit.onclick=()=>location.hash='compare/'+chosen.join('/')
   select(initial.length===1?1:0)
 }
 function index(first){
   const prompts=availablePrompts()
   const state=history.state?.comparisons||{}
   main.innerHTML=`<section class="comparePage compareIndex"><h1>Compare two works</h1>
   <p>Read about a pair, start with a question or choose two works to compare.</p>
   <div class="pairModes"><button>Read a comparison</button><button>Start with a question</button><button>Choose my own</button></div>
   <div class="pairBrowser"><input type="search" aria-label="Search comparisons" placeholder="Find an artist or a work"><p class="hint" role="status"></p><div class="comparisonCards"></div><button class="morePairs">Show more ↓</button></div>
   <div class="workPicker" hidden></div></section>`
   const tabs=[...main.querySelectorAll('.pairModes button')]
   const browser=$('.pairBrowser'),custom=$('.workPicker'),search=browser.querySelector('input')
   search.value=state.q||''
   let mode=state.mode??(first?2:0),limit=state.limit||12
   const unread=ReaderNav.readingFilter(search,[...readings,...prompts].map(k=>'compare/'+k),()=>{limit=12;refresh()})
   function refresh(){
     history.replaceState({...history.state,comparisons:{mode,q:search.value,limit}},'')
     tabs.forEach((t,i)=>t.setAttribute('aria-pressed',i===mode))
     browser.hidden=mode===2
     custom.hidden=!browser.hidden
     if(mode===2)return picker(custom,first?[first]:[])
     custom.replaceChildren()
     const terms=words(search.value)
     const matches=(mode?prompts:readings).filter(k=>fits(cleanTitle([pairReadings[k]?.[0],...k.split('/').map(subject),comparisonNotes[k]].join(' ')),terms))
     const filtered=matches.filter(k=>unread.allows('compare/'+k))
     $('.comparisonCards').innerHTML=filtered.slice(0,limit).map(k=>card(k,mode===1)).join('')
     $('.morePairs').hidden=limit>=filtered.length
     $('.pairBrowser .hint').textContent=filtered.length?filtered.length+(filtered.length===1?' comparison':' comparisons')+(mode?' · Read the comparison when you’re ready':' · About two minutes each'):matches.length?'You’ve opened all the matches. Clear the tick to see them again.':'No matches here. Try another name or choose a different list.'
   }
   tabs.forEach((t,i)=>t.onclick=()=>{mode=i;limit=12;refresh()})
   search.oninput=()=>{limit=12;refresh()}
   $('.morePairs').onclick=()=>{limit+=12;refresh()}
   refresh()
 }
 // Short titles leave the full attributions beside the pictures.
 const shortHeadings={
   "167_2/167_3": "Two views of Hardwick New Hall",
   "167_2/168_1": "Hardwick Old Hall and New Hall",
   "168_1/168_3": "The stag above the fire and the deer among the trees",
   "196_1/197_1": "The gateway and the tent",
   "215_1/216_2": "Spring and The Battle about Money",
   "216_2/42_10": "The Battle about Money and The Festival of Fools",
   "229_4/249_1": "The high altars in Rome and Blaubeuren",
   "236_3/237_1": "Tarragona and Poblet",
   "246_2/249_2": "St Wolfgang and Blaubeuren",
   "272_3/276_5": "The Uffizi and the Teatro Olimpico",
   "317_1/318_1": "Evidence beyond the painted border",
   "343_1/344_1": "Evidence on cloth and parchment",
   "343_2/345_1": "A family in the branches",
   "343_2/345_2": "Wings between the branches",
   "334_1/343_1": "The embroidery when worn",
   "0_4/314_1": "Taking him down",
   "0_1/0_9": "A throne with a ground floor",
   "313_1/316_1": "Across the page or down it?",
   "191_1/193_1": "What the fingers held",
   "4_10/4_11": "Where the road goes",
   "319_2/6_12": "The back of a scroll",
   "316_1/317_1": "Furnishing a margin",
   "194_1/317_2": "A second story at the foot of the page",
   "320_2/322_2": "At the foot of the cross",
   "315_1/321_2": "Two views of Mary’s last days",
   "318_1/328_2": "A knee beneath the cloth",
   "1_9/325_1": "On the threshold",
   "318_1/330_2": "How to recognise an absent owner",
   "326_1/6_16": "The shadow under an eye",
   "10_5/8_4": "Why are there two Adams?",
   "327_1/329_2": "Picking out the cross",
   "226_1/331_2": "An extra storey for the saints",
   "323_2/327_1": "Within reach of Christ",
   "12_3/13_5": "One thickness of linen",
   "13_5/19_8": "The outline of a face",
   "327_1/332_2": "A task for two hands",
   "14_4/14_7": "Suspended above a head",
   "227_3/333_1": "At Mary’s feet",
   "16_2/16_7": "An unfortunate place to sleep",
   "16_7/21_1": "A feather and a curl",
   "332_1/334_2": "A place among the spectators",
   "11_1/17_18": "Time to step back",
   "337_1/338_1": "The animals round a throne",
   "333_1/335_1": "An empty space in the middle",
   "338_2/339_1": "How high is the seat?",
   "24_2/28_2": "The priest’s view of the ring",
   "333_1/342_2": "The child’s reach",
   "21_1/21_5": "Who lives inside the tree?",
   "21_3/22_100": "A very different centre",
   "42_1/44_1": "Somewhere to rest an elbow",
   "12_0/341_1": "Interrupted at a letter",
   "10_5/43_1": "The interval between steps",
   "42_1/67_2": "Where the traveller disappears",
   "31_27/31_28": "A face emerging from the dark",
   "44_4/44_5": "Which paper could you take?",
   "344_2/348_1": "Two ways to mark a book",
   "290_1/44_4": "What the saw took away",
   "34_2/34_7": "Picking out the guest of honour",
   "345_1/351_2": "How to find a name",
   "354_1/354_3": "The engraver’s hand",
   "1_10/325_2": "The road into Egypt",
   "142_1/142_2": "Turning in a hood",
   "142_1/142_3": "The weight of an elbow",
   "43_38/43_39": "A sitter who keeps still",
   "48_1/48_2": "Over the edge",
   "48_1/48_3": "How close can we get?",
   "13_4/19_1": "What to wear in heaven",
   "43_1/43_2": "One mouse on two sheets",
   "43_14/43_15": "Where to put the inscription",
   "43_20/43_21": "The gift in Dürer’s hand",
   "43_40/43_45": "How many heads tall?",
   "43_1/43_25": "Where did Adam get the fruit?",
   "66_3/66_4": "What the saints are holding",
   "66_5/66_6": "What stays put at Isenheim",
   "42_6/42_7": "The guest at the door",
   "42_4/42_5": "One plate, two impressions",
   "65_1/65_8": "Luther in profile and three-quarter view",
   "65_3/65_9": "The horse behind Paris",
   "290_1/44_3": "The edge of a black cap",
   "157_1/157_2": "The palm and the sword",
   "43_46/43_47": "Who speaks first?",
   "43_19/43_23": "Five months and five days",
   "43_19/43_24": "A crown for the emperor",
   "157_3/157_4": "The hands of Christ"
 }
 // Keep a bronze beside another bronze when the reader has already seen
 // every pair by the sculptor. Use catalogue descriptions for other media too.
 function medium(id){
   return objectFiles[id]?.[1]?.toLowerCase().match(/\b(?:bronze|marble|terracotta|woodcut|etching|engraving|oil|tempera|fresco|vellum|embroid\w+|tapestry|stained glass|chalk|ink)\b/)?.[0]
 }
 // Index recognisable details in the actual readings. An incidental word such
 // as "blue" or "hand" shouldn't be enough to send a reader across the site.
 const details=[
   ['mirrors','mirrors?'],['the direction of a glance','gaze|glance|eye contact'],
   ['receding lines','vanishing point|perspective|parallel lines'],
   ['an inscription','inscriptions?|lettering|signature|latin words'],
   ['the edges of a page','margins?|parchment|vellum'],
   ['a reflection','reflect(?:s|ed|ions?)'],['a window','windows?'],
   ['the source of the light','lit from|source of (?:the )?light|candle(?:light)?|glows?'],
   ['a doorway','doorways?|thresholds?|open door'],['a staircase','steps|stairs|staircase'],
   ['the shape of a ceiling','ceilings?|vaults?|coffers'],['a column','columns?|pillars?'],
   ['an arch','arch(?:es)?'],['a bridge','bridges?'],
   ['a sleeve','sleeves?|cuffs?'],['a glove','gloves?'],['a necklace','necklaces?|strings? of pearls'],
   ['an elbow','elbows?'],['a pointing finger','pointing finger|index finger|forefinger'],
   ['a horse','horses?|riders?|reins'],['a dog','dogs?|hounds?'],
   ['a bird','birds?|doves?|finch|parrot'],['a wing','wings?|feathers?'],
   ['snow','snow|ice|frozen'],['a boat','boats?|ships?'],['the horizon','horizon'],
   ['a river','rivers?|riverbank'],['a flower','flowers?|blossoms?|lilies|roses?'],
   ['a crown','crowns?'],['a sword','swords?|blades?'],['a skull','skulls?'],
   ['a halo','halos?|haloes'],['a musical instrument','lutes?|violins?|musical instrument'],
   ['a book','books?'],['a chair','chairs?|stools?'],['bread','bread|loaves|loaf'],
   ['a plate','plates?|dishes'],['a tablecloth','tablecloths?'],
   ['a child’s gesture','little hand|small hand|child’s hand|baby’s hand']
 ].map(([label,pattern])=>[label,new RegExp('\\b(?:'+pattern+')\\b','i')])
 let connections
 function connection(ids,key){
   const text=(pairReadings[key]?.slice(0,-1)||essayComparisons[canonical(ids.join('/'))]||ids.map(i=>W[i].title)).join(' ')
   return {ids,key,topic:pairReadings[key]?.at(-1),media:ids.map(medium).filter(Boolean),
     tags:details.filter(([,pattern])=>pattern.test(text)).map(([topic])=>topic)}
 }
 function recommendations(ids,key,skip=new Set()){
   if(!connections)connections=readings.map(k=>connection(k.split('/'),k))
   const from=connection(ids,key)
   let next,highest=-Infinity,nearest=Infinity
   for(const p of connections){
     if(p.key===key||skip.has(p.key)||ReadingRoom.visited('compare/'+p.key))continue
     const same=p.ids.find(id=>ids.includes(id))
     const artistId=p.ids.find(id=>ids.some(i=>W[i].a===W[id].a))
     const common=from.tags.filter(tag=>p.tags.includes(tag))
     const topic=from.topic&&from.topic===p.topic
     const material=p.media.find(m=>from.media.includes(m))
     const distance=Math.min(...ids.flatMap(i=>p.ids.map(j=>Math.abs(W[i].year-W[j].year))))
     const score=(same?12:artistId?5:0)+(topic?6:0)+Math.min(8,common.length*4)
       +(material?1:0)-(p.ids.every(i=>ReadingRoom.visited(i))?6:0)
     if(score>highest||score===highest&&distance<nearest){
       highest=score
       nearest=distance
       next={key:p.key,same,artistId,detail:common[0],topic:topic?p.topic:null,material}
     }
   }
   return next
 }

 function reason(next){
   const {same,artistId,detail,topic,material}=next
   if(same)return 'Another look at '+W[same].title
   if(detail)return 'Look again for '+detail
   if(topic?.startsWith('guide/'))return 'From the same picture guide · '+ReaderNav.articles[topic.slice(6)].name
   if(artistId)return 'From the same artist profile · '+artist(W[artistId]).title
   if(material)return 'A shared material or technique · '+material
   return 'A change of subject'
 }
 function continueWith(section,ids,key){
   const slot=document.createElement('div')
   slot.className='continuePair'
   slot.innerHTML='<div aria-live="polite"></div><button type="button" hidden>Suggest a different pair</button>'+link('compare','All comparisons →')
   const [panel,change]=slot.children,skipped=new Set()
   function show(next){
     if(!next)return
     panel.innerHTML='<small>'+htmlText(reason(next))+'</small>'+card(next.key)
     skipped.add(next.key)
     change.hidden=!connections.some(p=>p.key!==key&&!skipped.has(p.key)&&!ReadingRoom.visited('compare/'+p.key))
     if(change.hidden&&document.activeElement===change)panel.querySelector('a').focus({preventScroll:true})
     change.onclick=()=>show(recommendations(ids,key,skipped))
   }
   show(recommendations(ids,key))
   section.append(slot)
 }
 // Index the headings and pair markers once. They are present before the
 // chapter prose loads. Count sections in the same edition as chapters().
 let essayLinks
 function supportingPassages(pairKey){
   if(!essayLinks){
     essayLinks=new Map()
     for(const topic of topics){
       if(!essays[topic.id])continue
       let number=0,heading=''
       for(const line of periodEssay(topic.id).lines){
         if(line.startsWith('#')){
           heading=OptionalReading.title(line.slice(1))
           number++
         }
         if(!heading||!line.startsWith('~'))continue
         const key=canonical(line.slice(1))
         if(!essayComparisons[key])continue
         if(!essayLinks.has(key))essayLinks.set(key,new Map())
         essayLinks.get(key).set(topic.id+'/section/'+number,[topic.title,heading])
       }
     }
   }
   const links=[]
   for(const [url,[name,heading]] of essayLinks.get(pairKey)||[]){
     const label=name===heading?'In the essay':'In the essay · '+htmlText(name)
     links.push('<div class="picturePassage"><small>'+label+'</small>'+
       link(url,htmlText(heading)+' →')+'</div>')
   }
   return links.join('')
 }
 function detail(ids,section){
   const pairKey=canonical(ids.join('/'))
   const key=readingKey.get(pairKey)
   const brief=!key&&essayComparisons[pairKey]
   const pair=section.querySelector('.pair')
   const title=section.querySelector('h1')
   const question=location.hash.split('/')[3]==='question'&&openingQuestions[canonical(ids.join('/'))]
   title.textContent=question||(key?pairReadings[key][0]:shortHeadings[pairKey]||names(ids))
   title.insertAdjacentHTML('beforebegin','<a class="pairBack" href="#compare">← All comparisons</a>')
   const note=section.querySelector('.pairQuestion')
   if(key||brief){
     note.textContent=names(ids)
     note.hidden=note.textContent===title.textContent
   }
   const tools=section.querySelector('.compareTools')
   const actions=document.createElement('div')
   actions.className='pairActions'
   actions.innerHTML='<button type="button" class="layoutToggle" aria-pressed="false">Stack pictures</button><button type="button" class="changePair" aria-expanded="false">Change a work</button>'
   const box=document.createElement('div')
   box.className='workPicker'
   box.hidden=true
   pair.before(actions,box)
   actions.lastChild.onclick=()=>{
     box.hidden=!box.hidden
     actions.lastChild.setAttribute('aria-expanded',!box.hidden)
     if(!box.hidden)picker(box,ids)
   }
   actions.firstChild.onclick=()=>{
     const isStacked=pair.classList.toggle('stacked')
     actions.firstChild.textContent=isStacked?'Side by side':'Stack pictures'
     actions.firstChild.setAttribute('aria-pressed',isStacked)
   }
   const shared=section.querySelector('.sharedZoom')
   const noteBox=document.createElement('div')
   noteBox.className='pictureNotes'
   for(const [i,plate] of [...pair.querySelectorAll('figure')].entries()){
     const credit=document.createElement('div')
     credit.innerHTML='<h3>'+W[ids[i]].title+'</h3>'
     for(const node of plate.querySelectorAll(':scope > .credit,:scope > .objectFile,:scope > details'))credit.append(node)
     noteBox.append(credit)
   }
   pair.after(shared)
   if(tools)shared.after(tools)
   if(ids.every(id=>!W[id].external)){
     for(const [i,frame] of [...pair.querySelectorAll('.detailWindow')].entries()){
       const [w,h]=W[ids[i]].size||artworkSize[ids[i]]
       frame.style.setProperty('--aspect',w/h)
     }
     if(ids.every(id=>{const [w,h]=W[id].size||artworkSize[id];return w>=h}))pair.classList.add('landscapes')
   }
   const firstPhoto=pair.querySelector('figure img')
   if(firstPhoto)actions.insertAdjacentHTML('afterend','<small class="enlargeHint">Select a picture to enlarge it</small>')
   if(key){
     const [heading,...body]=pairReadings[key],dest=body.pop()
     const label=entry(dest)?.title||ReaderNav.articles[dest.slice(6)].name
     const text=body.map(s=>'<p>'+s+'</p>').join('')+`<a href="#${dest}">${label} →</a>`
     section.insertAdjacentHTML('beforeend',question
       ?`<details class="pairReading"><summary>Read the comparison</summary><h2>${heading}</h2>${text}</details>`
       :`<article class="pairReading">${text}</article>`)
   }else if(brief){
     const text=brief.map(p=>'<p>'+htmlText(p)+'</p>').join('')
     section.insertAdjacentHTML('beforeend','<article class="pairReading essayPair">'+
       text+supportingPassages(pairKey)+'</article>')
   }
   const source=document.createElement('details')
   source.className='pairSources'
   const evidence=comparisonSources[key]
   source.innerHTML=evidence
     ?'<summary>Sources, image credits and object records</summary><p>'+evidence.map(([title,url])=>outside(htmlText(url),htmlText(title))).join('<br>')+'</p>'
     :'<summary>Image credits and object records</summary>'
   source.append(noteBox)
   section.append(source)
   continueWith(section,ids,key)
   if(key||brief?.length>1){
     const back=document.createElement('button')
     back.className='returnPicture'
     back.textContent='View both pictures ↑'
     back.hidden=true
     back.onclick=()=>pair.scrollIntoView({block:'start'})
     section.append(back)
     const watch=new IntersectionObserver(()=>{back.hidden=pair.getBoundingClientRect().bottom>70||$('.pairReading')?.getBoundingClientRect().bottom<0},{rootMargin:'-70px 0px 0px'})
     watch.observe(pair);watch.observe(section.querySelector('.pairReading'))
     addEventListener('hashchange',()=>watch.disconnect(),{once:true})
   }
 }
 return {index,detail}
})()
