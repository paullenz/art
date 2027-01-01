const DetailRoom=(()=>{
  // Catalogue key, percentage crop, question, answer and observation.
  const details=[
    ["35_2", [69, 67, 31, 33], "Who at the table can’t see these cards?", "The unsuspecting player", "The young man opposite is studying his own hand. From our seat we can see both the cards tucked into the striped player’s belt and the accomplice signalling over his victim’s shoulder. Caravaggio has given us everything we need to warn him."],
    ["12_1", [32, 78, 32, 22], "Who might the dog be looking at?", "Two visitors in the mirror", "Look just above the joined hands. The round mirror on the back wall catches two figures in the doorway. We’ve been looking into the room from much the same spot. The dog seems to have noticed us already."],
    ["42_25", [0, 29, 29, 45], "What colour would you look for to find these people again?", "Orange in the snow", "The little fire is just to the left of the hunters, outside the inn. Against all that snow, a few strokes of orange are enough to bring us back to this particular group of people in a very large valley."],
    ["17_13", [0, 0, 43, 54], "Which way will the woman’s hair blow?", "Towards the shore", "The roses travel from left to right, towards Venus. Long strands of her hair are already streaming towards the waiting woman. Curiously, the sea beneath the shell looks calm enough for a much quieter day."],
    ["44_1", [18, 76, 62, 24], "What would this streak look like from the side?", "A skull", "Holbein has stretched a skull across the floor. Try looking at your screen from a very shallow angle on the right. The long smear contracts, the eye sockets draw together and the rest of the room goes out of shape."],
    ["2_6", [12, 0, 67, 37], "How can you tell there are people you can’t see?", "A forest of weapons", "There are poles and torches rising above the heads whose owners we can’t pick out. Cover the top third of the picture. The crowd round Christ and Judas suddenly feels much smaller."],
    ["44_4", [0, 78, 42, 22], "What breaks the straight edge of the book?", "A slip of paper", "A thin white strip projects from the closed pages. Holbein brings the book so close to the front of the table that we could almost pull the slip out. The man behind it keeps both hands firmly together."],
    ["42_1", [40, 68, 30, 32], "Where would you lie down in this field?", "In the pear tree’s shade", "A man has taken the best spot, flat on his back with his legs spread wide. Compare the space he occupies with the narrow paths the reapers have cut through the standing grain."],
    ["42_2", [22, 78, 36, 22], "What might you tread on if you stepped into the picture?", "A discarded hat", "A dark hat lies on the strip of bare ground in front of the kneeling figures. It’s an awkward place to leave anything. Try finding room to step forward between the hat, the long staff and the feet of the crowd."],
    ["30_4", [18, 44, 69, 56], "Which part of the sitter seems to reach past the ledge?", "The blue sleeve", "His elbow comes forward over the stone. Follow the seams of the quilted satin back towards his shoulder. The face that seemed so near a moment ago is a considerable distance behind the cloth."],
    ["42_3", [36, 66, 37, 27], "Do the two fingers point to the same fish?", "One fish inside another", "The man points towards the immense fish being cut open on land. The child points along the boat, where a much smaller fish has another in its mouth. The same thing is happening almost under their noses."],
    ["22_100", [34, 15, 32, 46], "If you extended the lines of the ceiling, where would they meet?", "At Christ’s head", "Follow the long edges of the ceiling panels towards the windows. The room draws our eyes to the one person sitting quite still while the men on either side turn, lean and reach across the table."],
    ["359_1", [16, 9, 56, 58], "What will happen to the spoonful if he keeps staring at us?", "A drop is already falling", "The spoon has stopped just short of his mouth. Look underneath it for a drop on its way back down. His other hand presses a finger hard into the bread, as if our arrival might put his lunch at risk."],
    ["48_2", [32, 73, 32, 19], "Has something landed on the painting?", "A painted fly", "The fly appears to have settled on the wooden ledge in front of the monk. The ledge itself belongs to the painting. Petrus Christus has given the insect a surface that seems to extend into our own room."],
    ["219_1", [24, 39, 58, 61], "Which player is looking away from the board?", "The girl on the left", "Her hand is still on a piece, but she’s looking straight at us. Across the board a hand goes up in response. The youngest sister is watching the players, and enjoying their exchange. We can follow the game without knowing a single move."],
    ["355_1", [12, 10, 73, 52], "Which fruit would leave a hole in the middle of this face?", "A pear for a nose", "Take away the pear and there’s a cleft between the cheeks. Arcimboldo made this portrait of Emperor Rudolf II in the guise of Vertumnus. Even the neck comes apart into a bundle of vegetables."],
    ["352_1", [71, 44, 29, 53], "What are these men running towards?", "Three stranded whales", "Round the end of the fence lies a whale. Now the running men give us a way to measure it. Imagine laying one of them down beside the nearest animal, then counting how many more it would take to reach the tail."],
    ["14_4", [16, 3, 72, 58], "Whose head is directly below the egg?", "Mary beneath the shell", "Trace the thread down through the egg and keep going. It leads straight to Mary’s head. The great scallop shell above her and the tiny oval below it share an axis that runs through the whole gathering."],
    ["316_2", [4, 2, 65, 50], "What piece of furniture fills the curve of this letter?", "A bed inside an initial", "Mary’s visitors gather round a bed fitted into the swelling side of a capital letter. The scribe has carried on writing alongside it. One letter does the work of an entire room."],
    ["280_2", [5, 61, 49, 39], "Who hasn’t bothered to get up for the visitor?", "A dog on the tiles", "The dog has curled up just clear of the trailing dress. The tiled floor lets us measure the few steps between this private patch of sleep and the gathering round Christ."],
    ["287_2", [42, 11, 58, 72], "What has the painter attached to the canvas?", "A sheet of paper", "One little edge lifts away from the surface. The sheet gives the eye a way to judge the angle of the canvas. Mor has painted a convincing picture of a canvas on which there’s hardly any painting."],
    ["238_2", [19, 36, 68, 43], "Can you find the creature lying belly upwards?", "The dragon under the horse", "Begin at the hoof and follow the second animal along the bottom of the relief. The dragon’s back fits the curve of the stone so neatly that it almost disappears into the border."],
    ["25_3", [9, 52, 35, 40], "Is anyone sitting on our side of the table?", "Judas on the near side", "The others sit almost shoulder to shoulder. Judas has the long near edge of the table to himself. From our side of the room he is also the one person who gets in the way of our view of Christ."],
    ["354_1", [24, 45, 57, 49], "Where has the artist found room to sign his name?", "Beneath the palm", "Goltzius has left a narrow strip of daylight between his hand and the surface below it. His name slips into that space. The little line of writing makes the palm seem to lift off the sheet."],
    ["198_2", [4, 0, 92, 30], "What do the insects’ legs almost touch?", "The writing below", "Try following one leg back through the tangle to its owner. Near the bottom the marks become so fine that they look as if the same pen might have made both insects and letters."],
    ["7_4", [10, 48, 39, 43], "What has this man noticed about his own foot?", "A servant stops to examine it", "He’s pulled the foot up across his knee as though something hurts. Above him an angel is catching Abraham’s arm to stop the sacrifice of Isaac. The servant seems quite unaware of the drama a few inches over his head."],
    ["213_2", [43, 31, 40, 46], "Which pile in this kitchen could you unfold?", "A stack of clean linen", "Look for the straight white edges among all those irregular shapes of meat and vegetables. The linen is ready to go on a table. Farther back, through the opening on the left, a meal is already under way."],
    ["355_2", [15, 12, 76, 58], "Can you find a mouth in the bark?", "Winter’s split lip", "Follow the jagged outline down from the projecting nose. A split in the wood opens just where a mouth should be. Farther up, broken branches do a good job of standing in for unruly hair."],
    ["281_1", [69, 2, 31, 64], "What lies behind the red curtains?", "Mary’s bed", "The white pillow tells us how far into the house Gabriel has come. Between him and the bed stand a piece of furniture, a stretch of tiled floor and Mary herself, turning away from her book."],
    ["43_13", [19, 24, 80, 73], "What has curled up beside the lion?", "A sleeping dog", "A small dog has settled down beside a very large companion. The lion belongs to Jerome’s story. The dog tells us something about this particular afternoon. Even here, within reach of those paws, it’s safe to fall asleep."],
    ["263_1", [8, 7, 61, 72], "How could you cross this courtyard without going downstairs?", "A passage over an arch", "The windows belong to a gallery connecting two parts of the house. Follow the underside of the stonework. The curve rises high enough to leave a second route open at ground level."],
    ["211_1", [21, 23, 57, 47], "What has made the boy sit down?", "A thorn in his foot", "One foot is planted on the ground. The other has been lifted onto his knee so that both hands are free to work on the sole. You can tell exactly where it hurts without seeing the thorn."],
    ["14_7", [22, 16, 64, 45], "Which of these white shapes is flying towards us?", "The dove above Christ", "The bird has its wings spread almost level with the long, pale clouds. Look down from its breast to the bowl of water and then to Christ’s head. All three are poised on the same vertical line."],
    ["226_2", [60, 26, 39, 62], "What does the shop beside this crowd sell?", "Shoes, laid out in rows", "Look just to the left of the crowd. The shoes are lined up in profile across the counter. In the legend, Anianus hurt his hand while repairing Mark’s shoe. The people have gathered to see a miracle. Mark is healing the shoemaker’s hand."],
    ["352_2", [15, 31, 52, 56], "Where would you lose count of the loops?", "Beneath the chin", "Behind Beck’s ear there’s room to see inside each fold of the ruff. As the linen turns the corner under his chin, the openings get narrower and the crisp loops begin to look like a single frill."],
    ["48_1", [62, 62, 37, 32], "How can we see the street without a window?", "A mirror on the counter", "Two men have stopped outside the shop. We can see them because the goldsmith’s little round mirror takes in a much wider view than a flat mirror of the same size. It even gives us a glimpse of the buildings opposite."],
    ["311_1", [2, 2, 66, 78], "What is the man cutting by the window?", "A woodblock for printing", "The daylight falls across the block beneath his hand. He cuts away the areas that will stay white when the block is inked. The fine dark lines around the window show just how little wood a cutter sometimes has to leave standing."],
    ["214_1", [26, 17, 54, 72], "What once filled this gap in the sky?", "A vaulted roof", "Look at the stubs of arches high on the Roman walls. Follow their curves across the opening and you can begin to put a roof back over part of the Baths of Diocletian."],
    ["331_1", [0, 17, 76, 53], "Who is in the water besides the fish?", "Peter slipping beneath the waves", "The fisherman on the left still has his net in the water. Beneath the boat Peter is sinking, his red robe trailing behind him. While the fisherman reaches down for his catch, Christ reaches for Peter."],
    ["15_2", [0, 45, 61, 49], "Which of these two people has the dragon on a lead?", "The princess", "A slender line runs from her hand to the dragon. On the other side Saint George has come charging in with a lance. Cover the horse and rider for a moment and see how much control the princess seems to have."],
    ["234_2", [7, 4, 91, 45], "What tiny object connects the two hands?", "A rose in stone", "Follow the child’s reaching arm to Mary’s fingers. The sculptor has tucked the little flower that gives the statue its name into the narrow space between them."],
    ["199_1", [15, 54, 75, 45], "What makes the pear look as though it’s resting on the paper?", "A shadow under the fruit", "There’s a faint patch of darkness where the pear rests on its side. Beside it the flower stems seem to grow straight out of the same sheet of paper. The page is doing duty as both tabletop and garden."],
    ["7_1", [39, 0, 26, 46], "What sits where all the white ribs meet?", "A lantern on the dome", "Follow the pale strips up the red tiles of Florence Cathedral. At their meeting point a small building begins, with openings and a roof of its own. Compare its height with the windows of the houses below."],
    ["247_1", [9, 3, 86, 63], "What stops the head tipping any further?", "A hand against the cheek", "Cover the fingers. The angle of the head suddenly looks uncomfortable. The sculptor has let the cheek settle into the hand so convincingly that the stone seems to yield under pressure."],
    ["307_1", [57, 7, 42, 60], "What might this soldier tread on?", "A dog underfoot", "There’s a small dog in the path of the soldier on the right. Look at the weapons above the three men and then at their feet. The most immediate danger is a boot."],
    ["47_2", [2, 4, 47, 91], "What would the couple have to cross to reach Mary?", "The hinge of a triptych", "The kneeling visitors have an open door in front of them. To get into Mary’s room they would also have to cross the wooden frame separating their wing from the central picture. Imagine closing that wing over the room."],
    ["216_1", [29, 36, 69, 64], "Where do the stripes bunch up most tightly?", "Inside the elbow", "Run your eye along a stripe from the shoulder. The fabric gathers on the inside of the bend, then opens out again on the forearm. At the wrist the regular bands give way to a wonderfully intricate cuff."],
    ["241_1", [0, 0, 26, 51], "Are these different men or the same man several times?", "One Creator, several days", "Begin at the upper left and read across the little compartments. The Creator appears again and again, with a change of gesture or a new feature of the world to tell us that time has passed."],
    ["212_1", [0, 5, 61, 76], "What’s at the far end of this gap in the stall?", "On the road beyond the stall", "A road runs past the stall. Look closely at the little group outside and you can see Mary giving alms. The most generous gesture in the painting takes up a tiny fraction of the space devoted to things for sale."],
    ["68_1", [0, 25, 52, 58], "Whose face is beginning to appear on the canvas?", "The painter’s own", "Catharina van Hemessen has painted herself making a second, smaller portrait of herself. Look at how little of the face has appeared so far. A few dark strokes are enough for us to recognise the turn of the head."],
    ["188_1", [8, 7, 36, 47], "What breaks the pattern of yellow flowers?", "A red flower in the middle", "Pick one small yellow flower and follow the diagonal row. The dark lines bend round a single, much larger bloom at the centre. The glass changes colour there, and the whole lattice has to make room for it."],
    ["288_1", [3, 44, 63, 56], "Why are so many people trying to stand on one rock?", "The rising water", "Look beyond the ledge. The flood has left precious little dry ground. The outstretched hands belong both to people trying to climb up and to people trying to pull others out."],
    ["24_1", [35, 51, 26, 39], "What is about to pass from one hand to another?", "The keys of heaven", "Peter kneels to receive the keys from Christ. The long shafts hang against an open stretch of paving. Even among so many hands and feet, there’s very little to interrupt their outlines."],
    ["205_1", [0, 39, 68, 58], "Where does the grey sleeve begin?", "Behind Christ’s head", "The woman supporting Christ has brought her arm all the way across his chest. Follow it back past his cheek and you can see how close she has drawn his head to her own."],
    ["200_2", [11, 29, 76, 60], "Which of the two has just arrived?", "The figure in red", "Christ is on his feet, one hand lifted in greeting. Mary is still on her knees. Behind the visitor a series of openings leads the eye back out of the room into daylight."],
    ["67_1", [14, 32, 53, 45], "How does the artist make a flat patch of paper bulge?", "The flank of a cow", "The marks get closer together as the animal’s side turns away from the light. Move the picture a little further away. The lines merge into a shadow and the belly swells out towards us."],
    ["221_1", [33, 56, 66, 43], "Where is the writer looking now that he’s taken his glasses off?", "Straight at us", "Morigia still has his pen on the page. The glasses have only got as far as his other hand. Look closely at the lenses and you can make out the bright divisions of a window somewhere on our side of the picture."],
    ["5_9", [0, 39, 33, 57], "What can we see that the seated man can’t?", "The birth of his daughter", "Joachim sits in the adjoining room, listening to a visitor. The upright between the two panels becomes part of the house. We can see straight into the room where the baby Mary is being bathed, while her father must wait for news."],
    ["359_2", [47, 37, 47, 61], "Are we looking at the front or the back of this apron?", "An apron tied behind a kneeling man", "Start at the knot and follow the white cloth down. We’re looking at the butcher’s back. His head almost disappears against the darker bodies and cuts of meat above him."],
    ["202_1", [5, 7, 63, 67], "Which branches would you light?", "The arms of a lamp", "The golden branches rise in a regular fan against the blue. Either side of the lamp, two olive trees take a much less orderly route up the page. They belong together in Zechariah’s vision."],
    ["286_2", [18, 12, 71, 47], "What animal has come into the painter’s studio?", "An ox beside the easel", "Look below the canvas for a large head with horns. The painter is Saint Luke. The ox is his traditional emblem, and Floris has found it a place at his feet, almost close enough to knock the easel over."],
    ["50_2", [23, 37, 55, 42], "What has drawn the reader’s eyes away from her book?", "The scales", "Her finger keeps her place while her eyes follow the weighing. Open the picture and look near the front edge of the table. There’s a little round mirror there, with yet another person to find."],
    ["191_1", [16, 10, 65, 51], "What has been tucked beneath the gold band?", "Marie’s hair", "Two rolls of hair frame the cheeks. There’s a small historical puzzle here. Marie died in 1341, but her hair is arranged in a fashion current around 1381. The sculptor could give a long-dead sitter a thoroughly up-to-date appearance."],
    ["213_1", [15, 35, 46, 64], "How are they going to get the catch home?", "A cart is waiting", "Look along the bank to the right. Horses and a cart stand ready beyond the men bending over the fish. Beuckelaer has thought through the practical consequences of a miraculous catch."],
    ["83_2", [27, 29, 70, 70], "How would you find the host among all these guests?", "Look for the round screen", "A golden circle behind the Duke of Berry’s head picks him out from the crowd. It looks rather like a halo. The calendar page gives us January, and the duke is receiving company at his New Year feast."],
    ["209_1", [24, 14, 54, 43], "Would you give him a broad stance or a narrow one?", "A surprisingly narrow stride", "The vessels spread Pan’s elbows far apart. Below the waist the bronze dwindles to two slender legs. Try tracing a vertical line down from either elbow and see how far out it falls from the nearest foot."],
    ["204_2", [22, 1, 56, 67], "How many more trees grow from the same star?", "Three more, one on each side", "The trunk starts beside the central star and the crown grows out towards the rim. Each quarter-turn brings a fresh tree to the top. Anyone sitting round the table could have a good view."],
    ["218_1", [4, 6, 67, 76], "What will he have to leave behind to get away?", "Joseph’s garment", "His legs are carrying him towards the edge of the relief. The cloth still stretches back to the seated woman. In the story, Potiphar’s wife will use the garment as evidence against him."],
    ["234_1", [21, 18, 56, 67], "What happens to the stripes above the columns?", "The bands turn into arches", "The dark and light courses run horizontally along the walls. Above each column the pieces spread out like the spokes of a wheel. Your eye can follow the change all the way round the little church."],
    ["16_8", [12, 53, 77, 47], "At which end of the body are we standing?", "At Christ’s feet", "The soles almost touch the lip of the slab. Mantegna has given us the place where someone might stand to lift the body. To reach the face, our eyes have to travel its entire length."],
    ["208_1", [19, 39, 61, 34], "What would you expect to see above this crowd?", "A single face, larger than the crowd", "The tiny scene below shows the attack in Florence Cathedral during Mass in 1478. Giuliano died there. On this side of the medal the victim appears twice, once in the confusion of the attack and once in the great still profile above it."],
    ["314_2", [11, 13, 81, 40], "Who has the better view of the writing, Francis or you?", "The page faces us", "The red letters are enormous beside the saint’s fingers. Francis holds the book almost vertically, his thumb curled under the edge. He has turned it into a sign that might be read from some distance away."],
    ["23_2", [34, 18, 52, 32], "What makes the triangle beside his waist?", "David’s arm akimbo", "His hand on his hip leaves an opening right through the bronze. If you walked round David, the background would slide through the gap until the arm and the body briefly closed it."],
    ["357_1", [38, 58, 35, 41], "Who has to get past the basket?", "An angel with a message", "The basket stands beside Mary’s reading desk, right in the space between her and Gabriel. The loose cloth makes the visit feel sudden. Someone seems to have put the work down only a moment ago."],
    ["287_1", [33, 21, 67, 60], "What fills the space beside the queen?", "An expanse of empty chair", "Mary Tudor sits so far to one side that a smaller person might almost squeeze in beside her. Mor gives the empty space considerable attention. You can see the pattern of the upholstery and the depth of the padding on the arm."],
    ["217_1", [39, 3, 61, 78], "Would you turn left or right to reach the end of this street?", "Follow the roofs to the left", "Start high up on the right and follow the projecting edges of the buildings down towards the left. The longer you look, the further away that last little opening in the street seems to get."],
    ["195_1", [29, 34, 56, 59], "What interrupts the story carved in ivory?", "The lock", "A square of metal occupies the space where you might expect another figure. Follow the carving along the front and you’ll have to read past the very fittings that make the casket useful."],
    ["4_10", [22, 45, 52, 46], "What are people doing in the open space along the street?", "Dancing in a chain", "Look for the linked hands. Lorenzetti gives the dancers a remarkable amount of open pavement in the heart of a trading city. The freedom to take up that space is part of his picture of good government."],
    ["281_2", [0, 5, 47, 66], "What has made Joseph look up from his reading?", "A child within arm’s reach", "His writing is still in front of him, his spectacles off. A slight turn of the head is all it takes to bring the child into view. See how neatly the three heads fit into the top half of the painting."],
    ["5_2", [0, 43, 27, 55], "Where will the dishes go when they leave this kitchen?", "The Last Supper", "Follow the dishes out of the little kitchen into the larger room. The apostles are already at table. Lorenzetti has given us a rare chance to see the work that goes into serving this particular meal."],
    ["243_2", [0, 41, 72, 58], "Where is the baby among all those bedclothes?", "Up by Mary’s cheek", "The red cover takes up most of the bed. Only a small patch of white near the pillow gives the baby away. Move closer and the two faces almost touch."],
    ["189_2", [22, 0, 56, 61], "What shape does this crowd have to fit into?", "The pointed top of a window", "There are fewer places for a figure in each successive row. At the top the stonework branches into tiny openings. Look for the last little patch of coloured glass at the very tip."],
    ["336_2", [19, 21, 61, 50], "Can you see the robe through the globe?", "A transparent world", "Look where the circle crosses the red cloth. The colour of the robe continues inside it. Gallego needs just enough of a bright edge to make the globe feel solid in Christ’s hand, yet clear enough to see through."],
    ["18_8", [0, 10, 48, 53], "How far is the donkey from the man in brown?", "A field away", "Find the donkey on the narrow strip of land below the town. It’s only a short distance across the painting to Francis, but getting from one to the other on foot would mean negotiating a great deal of rock."],
    ["200_1", [0, 51, 45, 49], "Where could a small dog hide in this corner?", "Behind the pot", "The dark opening beneath the seat looks just the right size. In the drawing underneath the paint, the art historian Maryan Ainsworth found a dog emerging from behind the plant. The pot survived the changes. The dog disappeared."],
    ["203_1", [0, 1, 73, 51], "What could be big enough to stand between two lions?", "A pomegranate", "The weaver has made the fruit a match for the two animals facing it. Follow the pattern sideways. A fragment of the next lion is enough to tell us how the design continued beyond the cut edge of the silk."],
    ["25_1", [59, 49, 37, 50], "Who is the water for?", "The newborn Mary", "The woman pouring has lifted her vessel high enough for us to follow the stream down into the basin. Look to the left of it for the small person who is about to have a bath."],
    ["220_1", [3, 43, 65, 55], "What is Catherine holding against her dress?", "A slender palm stem", "Two fingers trace the edge of the neckline. Beside them a dark stem continues up into the shadow. It belongs to the palm traditionally carried by a martyr. A remarkably slight line helps turn a portrait into a picture of a saint."],
    ["314_1", [34, 7, 47, 72], "Who is supporting Christ’s legs?", "The man high on the ladder", "He has gathered up the legs while another man takes the weight of the upper body. Down at the feet there’s still work to do. The whole group must hold its position until the last nail comes free."],
    ["73_1", [50, 0, 49, 43], "What else does this musician do?", "She paints", "Look beyond the keyboard, into the shadows behind Lavinia Fontana’s head. An easel stands by the window. Fontana has given herself a second way of telling us what she does, besides the evidence of the portrait itself."],
    ["356_2", [0, 0, 49, 69], "Who has gone to the door?", "Joseph in the shadows", "Mary bends towards the light around the child. At the other end of the room Joseph has turned away to admit the visitors. Give your eyes a moment to adjust to the darkness and you’ll see the doorway fill up."],
    ["210_1", [34, 17, 49, 60], "What has happened to the creature’s tail?", "It curls back on itself", "The forelimbs have spread flat against the ground and the head strains upwards. At the other end a much smaller curl holds the tail close to the body. Seen whole, the monster looks rather stranded."],
    ["64_2", [39, 58, 40, 37], "Does the extra foot belong to another person?", "A second study of the same foot", "There’s only one complete figure on the sheet. In the spare space Carpaccio can try the angle of the ankle and the fitting of the spur again without having to redraw the rest of the young man."],
    ["333_2", [8, 46, 84, 53], "Where does the robe finish and the floor begin?", "At the broken pattern of the tiles", "Both cloth and pavement carry complicated designs. Start at the bottom and follow a straight join between the tiles. It stops abruptly where the curved edge of the vestment falls across it."],
    ["199_2", [0, 0, 51, 43], "Can you work out which letter these circles help to draw?", "A lower-case f", "Look to the left of the heavy black letter. The faint ruled lines and circles show how to make another just like it. The birds have found a perch above a little lesson in geometry."],
    ["29_3", [0, 38, 44, 61], "Who is on the opposite bank?", "A woman nursing a child", "The man stands with his staff on one side of the water. Across the gap, the woman looks out at us. Giorgione has made their positions quite clear. Whether the two know one another remains an open question."],
    ["215_2", [14, 60, 65, 40], "What is the scythe about to cut besides the crop?", "The lettering at the foot of the print", "Follow the shaft down towards the lower border. The blade sweeps through the strip usually reserved for the words. Even the printed months seem to be within the reaper’s reach."],
    ["229_2", [11, 36, 77, 43], "Who drew the curtains back?", "Two attendants at a tomb", "A figure at either end holds the curtains apart. Between them lies Cardinal Guillaume de Braye. The stone attendants keep the curtains open for each new visitor to the church."],
    ["22_10", [32, 38, 64, 43], "Where does the finger point?", "To the kneeling child on the left", "Follow the angel’s finger across the gap to the young John the Baptist. Then look back at the angel’s eyes. They’re turned towards us, as though checking that we’ve followed the direction."],
    ["219_2", [14, 14, 71, 58], "What’s in her other hand?", "A small open book", "Lucia rests her other hand against her chest. The open book looks tiny even beside her fingers. The portrait itself is so small that a hand with the fingers spread could cover much of its width."]
  ]
  const furtherReading={
    '200_1':[1,'How the hidden dog came to light'],
    '226_2':[2,'The story of the shoemaker'],
    '219_1':[1,'The sisters at the chessboard'],
    '191_1':[1,'Dating a hairstyle'],
    '208_1':[3,'The murder in Florence'],
    '359_1':[1,'An interrupted lunch'],
    '359_2':[3,'Inside the butcher’s shop'],
    '352_1':[1,'News of the stranded whales']
  }
  const byId=new Map(details.map(d=>[d[0],d]))
  const ids=[...byId.keys()]
  const storage='looking.details.v1'
  let state={seen:[],saved:[],round:[]}
  function load(){
    try{
      const data=JSON.parse(localStorage.getItem(storage))
      if(!data)return
      for(const k of ['seen','saved','round']){
        state[k]=Array.isArray(data[k])?[...new Set(data[k].filter(id=>byId.has(id)))]:[]
      }
      state.next=byId.has(data.next)?data.next:null
    }catch{}
  }
  function save(){
    try{localStorage.setItem(storage,JSON.stringify(state))}catch{ReadingRoom.unavailable()}
  }
  load()
  addEventListener('storage',e=>{if(e.key===storage)load()})
  const daily=()=>ids[Math.floor(ReadingRoom.today()/86400000)%ids.length]
  function pick(current,random=false){
    const at=ids.indexOf(current)
    const others=ids.slice(at+1).concat(ids.slice(0,at))
    const fresh=others.filter(id=>!state.seen.includes(id))
    const pool=fresh.length?fresh:others.filter(id=>!state.round.includes(id))
    return pool[random?Math.floor(Math.random()*pool.length):0]
  }
  const url=id=>'#details/'+id
  function shelf(){
    if(!state.saved.length)return ''
    return `<div class="roomHead"><h2>Saved details</h2><a href="#details">Guess the detail →</a></div>
      <div class="dgSaved">${state.saved.map(id=>{
        const [,box,q,title]=byId.get(id)
        return `<a href="${url(id)}">${Explore.crop(id,box,title)}<span>${q}</span></a>`
      }).join('')}</div>`
  }
  function render(key){
    const id=byId.has(key)?key:state.next||ids[0]
    // A shared link always returns to the picture the reader had open.
    if(key!==id)history.replaceState(history.state,'',url(id))
    const [,box,q,title,why]=byId.get(id)
    const w=W[id],[width,height]=w.size||artworkSize[id]
    const [x,y,bw,bh]=box,ratio=width*bw/(height*bh)
    const today=daily()
    const saved=()=>state.saved.includes(id)
    state.next=id
    main.innerHTML=`<section class="detailGame dg">
      <div class="dgTop"><small>Guess the detail</small>
      <button type="button" class="dgRandom">Random</button></div>
      <h1>${q}</h1>
      <div class="dgQuestion">
        <div class="dgCrop" style="--aspect:${ratio}">${Explore.crop(id,box,'Close-up for the question above')}</div>
        <button class="solid dgReveal">Reveal the picture</button>
      </div>
      <div class="dgFoot">
        <span>${id===today?'Detail of the day':`<a href="${url(today)}">Detail of the day →</a>`}</span>
        <span class="dgCount"></span>
      </div></section>`
    save()
    const root=main.querySelector('.dg')
    const counter=()=>{root.querySelector('.dgCount').textContent=state.seen.length+' of '+ids.length+' seen'}
    counter()
    root.querySelector('.dgRandom').onclick=()=>{location.hash=url(pick(id,true))}
    const prompt=root.querySelector('.dgQuestion')
    const reveal=prompt.querySelector('button')
    const image=prompt.querySelector('img')
    image.loading='eager'
    reveal.onclick=()=>{
      const old=prompt.querySelector('.fragment').getBoundingClientRect()
      if(!state.seen.includes(id))state.seen.push(id)
      if(!state.round.includes(id))state.round.push(id)
      const complete=state.round.length>=5
      const total=state.seen.length===ids.length
      const next=pick(id)
      if(complete)state.round=[]
      state.next=next
      save()
      counter()
      ReadingRoom.seen(id)
      const trail=VisualTrails.forWork(id)
      const essay=furtherReading[id]
      const note=complete?'Five details explored.':state.round.length+' of 5'
      prompt.outerHTML=`<div class="dgAnswer">
        <button type="button" class="dgArt" aria-label="Enlarge ${htmlText(w.title)}" style="--aspect:${width/height}">
          <img alt="${htmlText(w.title)}" src="${w.path||id+'.webp'}">
          <span aria-hidden="true" style="left:${x}%;top:${y}%;width:${bw}%;height:${bh}%"></span>
        </button>
        <article>
          <h2 tabindex="-1">${title}</h2>
          <p>${why}</p>
          <div class="dgActions"><button class="dgReplay">Replay reveal</button>
            <a class="dgNext" href="${url(next)}">${complete?'Another five':'Next detail'} →</a>
          </div>
          <div class="dgProgress">${note}${complete?' <a href="#home">Finish here</a>':''}${total?' · All 100 seen':''}</div>
          <div class="dgWork">${link(id,w.title+' →')}<span>${htmlText(label(w))} · ${objectFiles[id]?.[0]||'c. '+w.year}</span></div>
          <div class="dgExtras"><button class="dgSave" aria-pressed="${saved()}"></button><a href="#collection">Your collection →</a></div>
          ${trail?`<a class="dgTrail" href="${trail.href}">Visual trail · ${trail.title} →</a>`:''}
          ${essay?`<a class="dgTrail" href="#a${id.split('_')[0]}/section/${essay[0]}">${essay[1]} →</a>`:''}
          <details class="dgSource"><summary>Image credit and source</summary>${reproductionCredit(id)}</details>
        </article>
      </div>`
      const art=root.querySelector('.dgArt'),full=art.querySelector('img'),mark=art.querySelector('span')
      const keep=root.querySelector('.dgSave')
      const sync=()=>{
        keep.textContent=saved()?'♥ Detail saved':'♡ Save detail'
        keep.setAttribute('aria-pressed',String(saved()))
      }
      sync()
      keep.onclick=()=>{
        state.saved=saved()?state.saved.filter(k=>k!==id):[id,...state.saved]
        save()
        sync()
      }
      art.onclick=()=>PictureViewer.works([id],false,box)
      const replay=root.querySelector('.dgReplay')
      function show(from){
        const r=art.getBoundingClientRect()
        const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
        const start=from||r
        const scale=Math.min(start.width/(r.width*bw/100),start.height/(r.height*bh/100))
        const dx=start.left+start.width/2-r.left-scale*r.width*(x+bw/2)/100
        const dy=start.top+start.height/2-r.top-scale*r.height*(y+bh/2)/100
        const duration=reduce?0:900
        for(const node of [full,mark])node.getAnimations().forEach(a=>a.cancel())
        if(!reduce)full.animate(Array.from({length:33},(_,i)=>{
          // Interpolate the visible edges in screen space as the image shrinks.
          const f=1-i/32,s=1+(scale-1)*f,k=f*scale/s
          return {transform:`translate(${dx*f}px,${dy*f}px) scale(${s})`,
            clipPath:`inset(${y*k}% ${(100-x-bw)*k}% ${(100-y-bh)*k}% ${x*k}%)`}
        }),{duration,easing:'cubic-bezier(.2,.75,.3,1)'})
        mark.animate([{opacity:1},{opacity:1,offset:.8},{opacity:0}],{duration:2000,delay:duration})
      }
      root.querySelector('h2').focus({preventScroll:true})
      window.scrollTo({top:0,behavior:'instant'})
      show(old)
      replay.onclick=()=>{
        if(art.getBoundingClientRect().top<0)art.scrollIntoView({block:'center',behavior:'instant'})
        show()
      }
    }
  }
  function toggle(id){
    if(!byId.has(id))return
    state.saved=state.saved.includes(id)?state.saved.filter(k=>k!==id):[id,...state.saved]
    save()
  }
  return {render,shelf,daily,details,toggle,saved:id=>state.saved.includes(id)}
})()
