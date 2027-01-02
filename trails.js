// Each picture occurs in two consecutive pairs except the first and last.
const VisualTrails=(()=>{
  const trails=[
    {
      slug:"hair", title:"The shape of a head",
      teaser:"From a fold of white linen to a face growing out of a tree.",
      pictures:[
        ["47_1", [22, 14, 55, 45], "The turn of the sitter’s head"],
        ["191_1", [16, 10, 65, 51], "Marie’s hair beneath the circlet"],
        ["207_2", [25, 1, 68, 45], "Pearls along the hair"],
        ["50_1", [9, 9, 79, 52], "The headdress and the turn of the jaw"],
        ["355_2", [15, 12, 76, 58], "The profile in the gnarled trunk"]
      ],
      steps:[
        ["Two ways to frame a face", "Follow the white linen from the woman’s temple down to her chin. Marie’s sculptor gets much the same outline with two rolls of hair. How much of either woman’s ear can you see?"],
        ["Where the hair goes", "Marie’s hair hangs in matching bundles beside her cheeks. Turn to the profile and the whole weight has shifted behind the ear. A line of pearls takes the long way round to the knot."],
        ["A loop gets larger", "In profile the loop of hair carries the eye back from the face. The Duchess has a loop on either side. Her headdress spreads so far beyond her cheeks that the face we’ve come to see looks surprisingly small."],
        ["Where does the face end?", "The patterned headdress makes a sharp boundary with the forehead. In Winter, try to draw that boundary. A piece of bark that looks like hair above the eye becomes skin as you follow it down."]
      ]
    },
    {
      slug:"animals", title:"Let sleeping dogs lie",
      teaser:"A quiet patch of floor leads to an encounter with a dragon.",
      pictures:[
        ["280_2", [5, 61, 49, 39], "The dog asleep on the floor"],
        ["43_13", [19, 24, 80, 73], "The lion in Jerome’s study"],
        ["18_8", [0, 10, 48, 53], "The donkey and the distant town"],
        ["307_1", [54, 19, 46, 80], "The dog behind the soldier’s legs"],
        ["15_2", [0, 45, 61, 49], "The cord between the princess and the dragon"]
      ],
      steps:[
        ["Safe enough to sleep", "The little dog has curled up within inches of a trailing dress. Dürer gives his sleeping dog a more surprising neighbour. Find the second pair of paws stretched out in front of the desk."],
        ["Keeping a saint company", "Jerome would have to step past a lion to leave his study. Open the whole of Bellini’s picture and look for Francis’s donkey. A saint alone in the open air can seem much further from company than a man shut up in a little room."],
        ["Room for four feet", "There’s enough ground between the rocks and the town for the donkey to stand quite undisturbed. The dog has to find room for four feet among the soldiers’ boots. Suddenly a perfectly ordinary stride looks dangerous."],
        ["Out for a walk", "The dog weaves between the soldiers’ legs. A much more alarming animal seems perfectly willing to walk beside a princess. Follow the fine line from her hand to see what keeps them together."]
      ]
    },
    {
      slug:"hands", title:"Look over there",
      teaser:"Follow a pointing finger from a fishing boat to a crowded tavern.",
      pictures:[
        ["42_3", [34, 65, 40, 30], "The two pointing hands"],
        ["22_10", [32, 38, 64, 43], "Paris · the pointing hand"],
        ["35_4", [37, 22, 59, 64], "Window and raised hand"],
        ["336_2", [19, 21, 61, 50], "The blessing hand and the globe"],
        ["24_1", [35, 51, 26, 39], "The keys against the pavement"]
      ],
      steps:[
        ["Two instructions at once", "Bruegel’s fisherman and the child point in different directions. Leonardo’s angel gives us one clear direction with a finger and another with a glance. Which do you follow first?"],
        ["A hand in the light", "Leonardo sets the pointing finger against darkness. Caravaggio lets a whole shaft of light travel across the room in the same direction as the hand. See how far the light gets ahead of the fingers."],
        ["Who is being addressed?", "In the tavern, a man across the table can reasonably wonder whether Christ means him. Gallego turns Christ to face us. Try finding anyone else in the picture who could receive that blessing."],
        ["An empty hand fills up", "One hand blesses while the other supports a globe. Perugino gives Christ something he can pass on. The keys hang so clearly against the pavement that you can see the instant when both men have a hold."]
      ]
    },
    {
      slug:"distance", title:"Through the arch",
      teaser:"How far can you see through a hole in a building?",
      pictures:[
        ["217_1", [39, 3, 61, 78], "The converging rooflines"],
        ["24_2", [3, 0, 94, 54], "Perugino’s temple"],
        ["28_2", [5, 0, 90, 54], "Raphael’s temple"],
        ["214_1", [26, 17, 54, 72], "The opening between the arches"],
        ["263_1", [8, 7, 61, 72], "The gallery spanning the courtyard"]
      ],
      steps:[
        ["At the end of the street", "Run a finger along the cornices towards the far end of the street. Perugino gives your eye a much smaller target. There’s a patch of daylight inside the dark doorway of the temple."],
        ["Two weddings, two doors", "Open the whole pictures and follow the paving from each wedding party to the temple steps. The further back the steps begin, the more of the square the guests seem to have to themselves."],
        ["When the roof goes", "Raphael gives us a carefully framed glimpse of sky through the temple. In the Roman baths the sky has got in almost everywhere. It takes just the beginning of a curve to show how much roof has gone."],
        ["What can an arch carry?", "The broken masonry gives a good view of the thickness of a Roman wall. In Lyon, follow the curve up from the courtyard. It carries a passage where people could walk straight across the gap."]
      ]
    },
    {
      slug:"dinner", title:"Who gets a seat?",
      teaser:"A spoonful of beans, a duke’s feast and the work behind a clean tablecloth.",
      pictures:[
        ["359_1", [16, 9, 56, 58], "The spoon suspended above the bowl"],
        ["25_3", [33, 42, 36, 57], "Judas on the near side of the table"],
        ["83_2", [27, 29, 70, 70], "The duke at table"],
        ["5_2", [0, 43, 27, 55], "The kitchen beside the table"],
        ["213_2", [43, 31, 40, 46], "Folded linen among the provisions"]
      ],
      steps:[
        ["Unexpected company", "The bean eater has looked straight at whoever is across the table. Take that same seat at Ghirlandaio’s supper and you’ll find it occupied. Judas has his back to us."],
        ["How to pick out a guest", "Judas is easy to spot because of all the space on either side of him. The duke is surrounded by guests. Look for the great circular screen that singles out one head in the crush."],
        ["The other side of dinner", "At the duke’s table a stream of people brings the meal within reach. In Assisi you can follow the service all the way back to a separate room beside the supper."],
        ["Before the table is laid", "Lorenzetti tucks the kitchen away at the edge of the Last Supper. Open Beuckelaer’s whole painting. This time it’s Christ and his companions who have to make do with a corner of the kitchen."]
      ]
    },
    {
      slug:"glass", title:"Looking up from a book",
      teaser:"Two visitors in a mirror, a pair of spectacles and a page turned towards you.",
      pictures:[
        ["48_1", [62, 62, 37, 32], "The mirror on the counter"],
        ["221_1", [33, 56, 66, 43], "The pen and spectacles"],
        ["281_2", [0, 5, 47, 66], "Joseph looking up from his reading"],
        ["219_2", [41, 53, 56, 47], "The book held open"],
        ["314_2", [11, 13, 81, 40], "The open book in Francis’s hands"]
      ],
      steps:[
        ["A room in a circle", "Two men in the street fit inside the goldsmith’s mirror. The little rectangles of light in Morigia’s spectacles give us a window. Even with our noses almost up against the glass we can see a little of the world behind us."],
        ["An interruption", "Morigia has lifted his spectacles but kept his pen in place. Joseph too has paused over a text. In the full pictures, follow each man’s gaze to see whether the interruption comes from inside the picture or outside it."],
        ["Keeping your place", "Joseph has a child close enough to distract him from the page. Lucia can keep her book open with one hand. In the full portrait we can see who has her attention."],
        ["A book for someone else", "Lucia’s fingers cover a good deal of the writing. Francis has turned his book squarely towards us. Even his thumb curls round the edge in a way that leaves the big red letters free."]
      ]
    },
    {
      slug:"feet", title:"Watch your step",
      teaser:"Begin with a thorn and end at the foot of a stone slab.",
      pictures:[
        ["211_1", [21, 23, 57, 47], "The boy bending over his foot"],
        ["7_4", [10, 48, 39, 43], "The servant bending over his foot"],
        ["64_2", [39, 58, 40, 37], "The second study of the foot and spur"],
        ["223_1", [12, 64, 76, 35], "The Virgin’s pointed shoes"],
        ["16_8", [12, 53, 77, 47], "The feet and the edge of the slab"]
      ],
      steps:[
        ["A private nuisance", "The boy can give a sore foot his undivided attention. Brunelleschi finds room for much the same pose in a scene where a child’s life is at stake. Open both works to see what the servant is missing."],
        ["An ankle worth a second look", "The servant has pulled his foot up to where he can examine it. Carpaccio brings a foot closer by drawing it again in the spare space on the sheet. Look for the short projection at the heel."],
        ["Where the toes point", "Carpaccio gives us a separate view of the heel, just where it would take the weight. Beneath Mary’s robe only the tips of two shoes emerge. Those few inches of leather have to tell us where her knees might be under all that cloth."],
        ["At the very edge", "Mary’s shoes just peep out below a great spread of cloth. Mantegna puts Christ’s bare feet right at the lip of the slab. Open the whole painting. We can look from the wounds in his feet to his face almost without lifting our eyes."]
      ]
    },
    {
      slug:"doors", title:"Who can come in?",
      teaser:"Stand at a series of doorways on the edge of a family gathering.",
      pictures:[
        ["47_2", [2, 4, 47, 91], "The donors and the open door"],
        ["5_9", [0, 39, 33, 57], "Joachim waits in the adjoining room"],
        ["356_2", [0, 0, 49, 69], "Joseph at the door"],
        ["281_1", [69, 2, 31, 64], "The curtains and pillow"],
        ["325_1", [4, 33, 54, 62], "The open room of the Annunciation"]
      ],
      steps:[
        ["Just outside", "An open door offers the kneeling couple a glimpse of Mary’s room. Joachim sits in the room next to his newborn daughter. We have the privilege of seeing through a wall that blocks his view."],
        ["News at the door", "A small visitor has reached the seated father. In Barocci’s Nativity it’s Joseph who goes to meet the visitors. Look for the narrow strip of light where the door opens."],
        ["How far inside?", "Joseph keeps the newcomers at the edge of a dark room. In the Annunciation an angel has come right into a bedchamber. The curtains are open far enough for us to see the pillow."],
        ["A house with a missing wall", "An open curtain lets us see as far as the pillow. Broederlam opens up the whole front of the room. We have the view of someone standing a few feet from Mary and the quite different pleasure of seeing the house from outside."]
      ]
    },
    {
      slug:"cloth", title:"A sleeve bends",
      teaser:"Track a line through a sleeve, a robe, a piece of silk and a ruff.",
      pictures:[
        ["216_1", [29, 36, 69, 64], "The striped sleeve on the arm of the chair"],
        ["27_5", [7, 12, 86, 64], "The Persian Sibyl’s sleeve"],
        ["333_2", [8, 46, 84, 53], "The hem of the vestment against the tiled floor"],
        ["203_1", [0, 1, 73, 51], "The lions flanking the fruit"],
        ["352_2", [15, 31, 52, 56], "The loops of the ruff behind the ear"]
      ],
      steps:[
        ["Finding the elbow", "On the striped sleeve, the lines bunch up as the arm bends. Michelangelo needs no stripes. Follow the changes from light to dark across the Sibyl’s sleeve to find the joint underneath."],
        ["When a pattern meets a fold", "The Sibyl’s cloth changes colour as it turns. Saint Baldiri’s robe carries a pattern through the folds as well. Look for the place where a piece of ornament slips out of sight."],
        ["Laid flat", "The hem of the robe comes down against a second pattern on the pavement. The surviving silk gives us a chance to see a repeat spread out flat. How much of a lion might vanish in a single pleat?"],
        ["Making a repeat", "In the silk, pairs of lions give the eye a way to measure the cloth. In the portrait, each loop of the ruff does much the same job. Follow one in from the edge until you lose it in the beard."]
      ]
    },
    {
      slug:"painters", title:"The artist’s side of the easel",
      teaser:"Find the light, prepare a surface and make the first mark.",
      pictures:[
        ["311_1", [2, 2, 66, 78], "The block cutter beside the window"],
        ["287_2", [42, 11, 58, 72], "The paper pinned to the canvas"],
        ["68_1", [0, 25, 52, 58], "The painter’s hand at the easel"],
        ["286_2", [22, 26, 52, 63], "The painter at his easel"],
        ["73_1", [50, 0, 49, 43], "The easel in the background"]
      ],
      steps:[
        ["The best light in the room", "The block cutter needs the window light to see what he’s doing. Mor turns his canvas towards us. The light falls on a piece of paper pinned to it, just where we might have hoped to see a painting in progress."],
        ["Before and after the first stroke", "Mor holds his brushes clear of the canvas. Catharina van Hemessen lets us catch the brush at the very point of contact. A second version of her face has begun to appear."],
        ["How far can you reach?", "Catharina sits close enough for her hand to cover much of the little portrait. Luke has a larger piece of work in front of him. Look at the distance from the back of his chair to the easel."],
        ["An empty easel", "Luke occupies the centre of his workshop. Lavinia Fontana has left the easel in shadow and taken a seat at a keyboard. Open the full portrait and see how quietly she has included a second accomplishment."]
      ]
    },
    {
      slug:"margins", title:"Things that land on a page",
      teaser:"Follow an insect across a painted ledge and into the lettering of a book.",
      pictures:[
        ["48_2", [32, 73, 32, 19], "The fly on the painted ledge"],
        ["198_2", [4, 0, 92, 30], "The two insects above the writing"],
        ["199_2", [5, 0, 89, 45], "The birds above the ruled letters"],
        ["202_2", [50, 14, 42, 70], "The widening lines of the right-hand page"],
        ["212_2", [31, 15, 69, 70], "The lettering on the board"]
      ],
      steps:[
        ["Whose side of the picture?", "The fly seems to have settled on the ledge in front of the monk. The two insects above the writing come close to stepping on the letters. Which would you be most tempted to brush away?"],
        ["Six legs or a pen stroke?", "Try tracing a single insect leg through the tangle. Then follow one of the faint lines beside the black letter f. Here the fine strokes are instructions for making a much heavier one."],
        ["A shape made of writing", "The letter f grows out of a network of straight lines and circles. In the Cervera Bible the lines of text themselves grow longer and shorter. Step back until you can see the shape of the whole page."],
        ["Words for the passer-by", "The page has a decorated border on every side. The notice has to make do with a wooden frame. Someone has put it up to advertise land for sale in the middle of a picture of a meat stall."]
      ]
    },
    {
      slug:"air", title:"How to stay aloft",
      teaser:"A hovering dove, a gust of wind and a very long fall.",
      pictures:[
        ["14_7", [22, 16, 64, 45], "The dove above Christ"],
        ["17_13", [46, 6, 17, 24], "The turn of Venus’s head"],
        ["354_2", [8, 11, 59, 73], "The upturned face and outstretched arm"],
        ["286_1", [28, 51, 71, 49], "The tangle of falling bodies"],
        ["288_1", [3, 44, 63, 56], "The crowded ledge"]
      ],
      steps:[
        ["A level flight", "Piero’s dove holds its wings almost parallel to the pale clouds. Botticelli gives us a much gustier day. Trace the longest strand of Venus’s hair to find the direction of the wind."],
        ["Which way is down?", "Even in a strong wind the ends of Venus’s hair fall back towards her shoulder. In Goltzius’s print we know Icarus is falling, yet there’s so little to tell us which way is down that the whole sheet seems to turn with him."],
        ["A fall becomes a crowd", "Icarus has room to throw out an arm. The falling angels keep getting in one another’s way. Find one hand and try to follow it all the way back to its owner."],
        ["Looking for a foothold", "In the crush of falling bodies there’s hardly a level surface to stand on. In the Flood everyone is trying to reach one. How much free space can you find on the rock?"]
      ]
    },
    {
      slug:"bed", title:"At the bedside",
      teaser:"Draw back the curtains on a birth, a death and a royal tomb.",
      pictures:[
        ["222_1", [0, 5, 97, 91], "Joseph pulling away from an outstretched arm"],
        ["243_2", [0, 28, 92, 68], "The red cover on Mary’s bed"],
        ["316_2", [4, 2, 65, 50], "A bed inside the initial"],
        ["229_2", [11, 36, 77, 43], "The curtains drawn back at the tomb"],
        ["261_2", [1, 26, 66, 73], "The two heads on their pillows"]
      ],
      steps:[
        ["In a hurry to leave", "Joseph has nearly made it across the room. A hand reaches out from the tangle of bedclothes after him. At the red bed a different Joseph has settled in beside Mary. His hands rest quietly on a stick."],
        ["How many visitors?", "There’s a great sweep of red blanket to spare in the Nativity. At the end of Mary’s life a whole company gathers round her. Even the letter enclosing the bed seems to lean in."],
        ["An opening just wide enough", "The curve of the letter lets us see the bed from the side. Two little figures at the tomb do us much the same kindness by drawing the curtains apart."],
        ["The next pillow", "From across the room Guillaume has the privacy of a curtained bed. Come close to the royal couple and you can see how little space separates the two pillows. The crowns have stayed on."]
      ]
    },
    {
      slug:"fish", title:"A very good catch",
      teaser:"Watch a boat fill up, then see what the sea has left on the beach.",
      pictures:[
        ["331_1", [0, 18, 96, 77], "Peter reaching up from the water"],
        ["245_1", [6, 36, 78, 53], "The boat approaching the figure in red"],
        ["28_4", [6, 18, 87, 56], "The men hauling in the net"],
        ["213_1", [0, 29, 92, 69], "The crowd around the catch"],
        ["352_1", [6, 23, 92, 73], "The runners beside the stranded whale"]
      ],
      steps:[
        ["Which way to shore?", "The little boat tilts steeply above Peter as he struggles in the water. In the green landscape it lies almost level. The man in red gives us somewhere to stand and watch it come in."],
        ["Getting your back into it", "Pick out the bent figures in the boat. On the tapestry they’re close enough for us to see just how far over the side they have to lean. The birds have arrived in excellent time."],
        ["Where the fish end up", "The birds have a clear view of the catch from the water’s edge. In the next picture we’d have to elbow our way through a crowd to get anywhere near the fish."],
        ["A change of scale", "On the busy shore people bend down to see what’s on the ground. Follow the two runners past the fence in the print. It takes quite a walk to get from one end of this creature to the other."]
      ]
    },
    {
      slug:"support", title:"Who takes the weight?",
      teaser:"A heavy urn, a limp arm and the effort of getting a man to his feet.",
      pictures:[
        ["261_1", [1, 0, 98, 100], "Three women supporting the urn"],
        ["209_2", [14, 18, 66, 63], "The hands supporting Christ"],
        ["288_2", [20, 23, 72, 60], "The hunter bending over Procris"],
        ["31_10", [40, 38, 57, 56], "The men helping Lazarus out of his wrappings"],
        ["247_2", [13, 13, 72, 51], "The body against the cross"]
      ],
      steps:[
        ["Three backs", "The three Graces stand back to back. Their shoulders make a single support for the vessel overhead. In the relief the men have to stand apart to take the weight of a body stretched out between them."],
        ["A hand under the shoulder", "Look for the point where Christ’s shoulder comes to rest against another body. Procris still has someone bending over her, but one arm has slipped away towards the ground."],
        ["A stirring in the limbs", "Procris’s arm hangs from the shoulder. Across the way Lazarus is beginning to bend his limbs again. The men leaning in have a new job to do as the wrappings come loose."],
        ["Left hanging", "There are hands everywhere around Lazarus. Step back from the crucifix and look at the space under each arm. The weight seems to hang from the two ends of the cross."]
      ]
    },
    {
      slug:"arms", title:"The gap under an arm",
      teaser:"Trace the little shapes of daylight made by elbows, wrists and fingers.",
      pictures:[
        ["23_2", [34, 18, 52, 32], "The triangle of air beneath David’s arm"],
        ["210_1", [34, 17, 49, 60], "The splayed limbs"],
        ["43_1", [23, 12, 56, 51], "The reaching arm in the engraving"],
        ["234_2", [7, 4, 91, 45], "The space between the two hands"],
        ["23_1", [22, 0, 61, 47], "The hands above Christ and the dove"]
      ],
      steps:[
        ["A bronze triangle", "David has planted his hand firmly on his hip. A neat triangle opens up beside his waist. Try finding a gap with three such tidy sides among the sea monster’s outspread limbs."],
        ["A branch with fingers", "The monster’s limbs divide into smaller and smaller points. Follow Adam’s arm down beside the tree in Dürer’s engraving. His fingers stand out against a patch of darkness."],
        ["Almost touching", "Look at the little gap between Mary’s hand and her child’s. The carver has a delicate problem here. How much stone can come away before a little finger loses its support?"],
        ["A canopy of hands", "Mary can reach her child without straightening her arm. Look high above the baptism for another pair of hands. There’s room beneath them for a bird, a shower of gold and a stretch of sky."]
      ]
    },
    {
      slug:"garden", title:"Where the flowers grow",
      teaser:"Start with a spade and end with a garden made of glass.",
      pictures:[
        ["215_1", [0, 32, 56, 68], "The gardeners at work"],
        ["51_2", [6, 44, 88, 54], "The plants around Mary’s seat"],
        ["17_12", [5, 61, 90, 37], "Bare feet and flowers in Primavera"],
        ["200_1", [0, 51, 45, 49], "The plant at the lower left"],
        ["188_1", [8, 7, 36, 47], "Yellow flowers in the lattice"]
      ],
      steps:[
        ["A bed prepared", "The gardeners have cut very straight edges into the ground. Below Mary’s blue robe the flowers grow in a strip so regular you could almost roll it up and carry it away."],
        ["Walking on flowers", "Mary’s hem comes down neatly at the edge of the flowers. In Botticelli’s garden bare feet come down among the blossoms. One step further and the flowers we can see so clearly would be under a heel."],
        ["A garden indoors", "There hardly seems an inch of bare earth in Primavera. At the wedding feast a whole patch of green has to make do with a corner beside a piece of furniture. Look low on the left."],
        ["A plant at the window", "The little plant spreads unevenly towards the light. The glazier had a much more orderly planting scheme. Follow a diagonal across the window and see where the next yellow flower comes up."]
      ]
    },
    {
      slug:"fruit", title:"What became of the pear?",
      teaser:"A piece of fruit acquires a face. A flower acquires a whole new geometry.",
      pictures:[
        ["199_1", [15, 54, 75, 45], "The pear and its bent stalk"],
        ["355_1", [12, 10, 73, 52], "The fruit that forms the emperor’s face"],
        ["188_2", [26, 20, 49, 56], "The leaves around the central medallion"],
        ["203_2", [11, 12, 75, 66], "The flower inside the interlace"],
        ["204_2", [22, 1, 56, 67], "One blue tree above the central star"]
      ],
      steps:[
        ["The shape of a nose", "Turn the pear stalk upwards and let the broad end hang down. Arcimboldo has found a very good use for that bulge between the emperor’s cheeks."],
        ["Round the middle", "Start at the emperor’s nose and work outwards through the fruit. The glazier starts with a little round centre too. A quarter turn would leave the leaves looking much as they do now."],
        ["Weaving a ring", "The leaves sit comfortably inside their circle of glass. On the red ground a band keeps escaping from the central flower. Follow a single strand until it dives under another."],
        ["Finding north", "It’s easy to lose your bearings in the interlace. On the plate a tree points straight out from the star. Turn the plate a little and another tree is ready to take its place."]
      ]
    },
    {
      slug:"mark", title:"Leave your mark",
      teaser:"From a name under a hand to a word in the middle of a fishing trip.",
      pictures:[
        ["354_1", [24, 45, 57, 49], "The signature below the hand"],
        ["348_1", [15, 19, 70, 53], "The printer’s device"],
        ["311_2", [2, 11, 62, 63], "The type cases by the windows"],
        ["198_1", [5, 54, 62, 41], "The black initial beside the insect"],
        ["42_4", [4, 55, 70, 43], "The lettering between the figures in the boat"]
      ],
      steps:[
        ["Who made this?", "The writing beneath the hand is fine enough to pass for another crease in the skin. The printer’s device has a shield and a pair of supporters. You could recognise it from across the room."],
        ["Behind the imprint", "A whole business fits inside that little device. Step inside the printing shop and see how much room the work takes up. The cases nearest the windows get the best of the daylight."],
        ["Making a letter", "A worker at the case can reach for a ready-made letter. The great black initial on the page has the freedom of a pen stroke. Look at the thin line curling away from the heavy ink."],
        ["A word goes boating", "The big initial tells us where to begin reading. Find the tiny word ECCE between the figures in the boat. It means ‘look’. The pointing hand tells us where."]
      ]
    },
    {
      slug:"ladder", title:"How to climb a picture",
      teaser:"A ladder against a cross leads all the way to the top of a cathedral window.",
      pictures:[
        ["314_1", [20, 5, 72, 83], "The men at the ladder"],
        ["225_1", [51, 7, 43, 44], "The ladder in the upper register"],
        ["331_2", [5, 38, 90, 42], "Two tiers of small scenes"],
        ["239_2", [27, 4, 48, 88], "The central division of the altarpiece"],
        ["189_2", [22, 0, 56, 61], "The narrowing spaces at the apex"]
      ],
      steps:[
        ["One rung at a time", "Look beneath the figure in yellow for a glimpse of the rungs against the blue cross. In the chapel painting the ladder leans into a corner. Open the whole view of the wall to see how high the foot of this ladder already is."],
        ["Another storey", "Below the ladder a horizontal border cuts off the scene. Step down across it and a new story begins. The painted panels next door give us several places to stop on each level."],
        ["A tall neighbour", "One row of little scenes sits neatly on another. Now follow the central strip of the carved altarpiece from bottom to top. The sculptor has made room for figures several times the height of their neighbours."],
        ["Running out of room", "The carver can keep the compartments square almost to the top. Watch what happens to the glazier’s little pictures as the two sides of the great window begin to close in."]
      ]
    },
    {
      slug:"crowd", title:"Above the crowd",
      teaser:"Follow the upward glance from a stone pedestal to a seat of honour.",
      pictures:[
        ["256_1", [8, 54, 47, 46], "The figures at the foot of the statue"],
        ["357_2", [0, 4, 94, 93], "The figures gathered below the Virgin"],
        ["333_1", [1, 33, 41, 64], "The councillors to the Virgin’s right"],
        ["3_7", [7, 14, 84, 64], "The canopy above the crowd"],
        ["229_1", [17, 4, 64, 56], "The king seated in judgement"]
      ],
      steps:[
        ["Who can see the trouble?", "The statue has a splendid view of the violence below. In the altarpiece a woman in a dark habit kneels in front of the musician. Follow her gaze up towards the child."],
        ["A place in the front row", "We can see clear through to the sky above the kneeling woman. The councillors gather so closely together that a face in the second row has to find a space between two heads in front."],
        ["Room for one more", "The councillors’ faces fit into the spaces between the uprights. Under the great canopy the company spreads out on either side of Mary. Follow the poles up from the crowd and you can see just how much room it takes to shelter all those heads."],
        ["An audience of one", "Look for the crowned figure at the centre of the company. Charles has a throne and a crown too. With all the attendants gone, the space immediately in front of him is ours."]
      ]
    },
    {
      slug:"vault", title:"What holds the roof up?",
      teaser:"Trace the curve of a dome and follow an arch until it gives way.",
      pictures:[
        ["263_2", [10, 2, 65, 63], "The chapel dome and its flanking towers"],
        ["7_1", [39, 0, 26, 46], "The white lantern above the dome"],
        ["200_2", [4, 1, 92, 94], "The two figures beneath the vault"],
        ["234_1", [21, 18, 56, 67], "The three arches above the altar"],
        ["214_2", [9, 7, 62, 80], "The columns beside the broken arcade"]
      ],
      steps:[
        ["A roof on a roof", "Between the pointed towers a little lantern rises above the chapel. In Florence the white ribs run all the way up the red tiles to meet the lantern. Trace one down to see where the dome begins."],
        ["Under the ribs", "The white strips on the skyline make the curve easy to follow from outside. Step into the painted room and look up. Here the lines of the ceiling seem to open like a fan above the two figures."],
        ["Looking through the supports", "Behind the figures you can look between the slender uprights into another space. The striped arches give a much stronger impression of thickness. Watch a dark stripe turn the corner into shadow."],
        ["Where an arch breaks", "The alternating stones carry your eye all the way over each opening. In the ruined building there’s a stretch you have to supply for yourself. Where would the curve have come down?"]
      ]
    },
    {
      slug:"battle", title:"In the thick of it",
      teaser:"Find a single body in a battle that shrinks to the size of a medal.",
      pictures:[
        ["206_2", [14, 5, 57, 80], "The raised weapons and interlocking arms"],
        ["197_1", [1, 12, 65, 62], "The press of fighting on the left"],
        ["33_3", [19, 42, 58, 56], "The crowd closing around the fallen man"],
        ["208_1", [25, 39, 50, 37], "The attack beneath Giuliano’s portrait"],
        ["208_2", [24, 39, 51, 37], "The defence beneath Lorenzo’s portrait"]
      ],
      steps:[
        ["An elbow in the way", "Choose a weapon and trace it back to the hand that holds it. The engraved outlines give you a sporting chance. Among the coloured threads a sleeve can disappear into a horse almost at once."],
        ["A clearing in the fight", "The fighters leave scarcely a scrap of ground showing. Tintoretto opens up a patch of light at their feet. Follow the ring of leaning shoulders to the man stretched out inside it."],
        ["A crowd in miniature", "The nearest backs leave us a good view of the man on the ground. The medal gives us a little more height. Look past the first row of heads to the attack inside the building."],
        ["Two sides of an attack", "Use the columns to get your bearings as you turn from Giuliano’s side of the medal to Lorenzo’s. The building stays remarkably still while the little knots of people shift across the floor."]
      ]
    },
    {
      slug:"fabric", title:"A line around a face",
      teaser:"Watch a hood draw back until there’s just a thread around a neck.",
      pictures:[
        ["239_1", [14, 2, 73, 60], "The mourner’s hood and folded drapery"],
        ["223_2", [22, 5, 52, 65], "The folds framing the Virgin’s face"],
        ["1_2", [32, 16, 33, 32], "The edge of the veil in Duccio"],
        ["56_1", [9, 2, 64, 67], "The ornament beside Mary’s face"],
        ["25_2", [20, 24, 56, 44], "The line from chin to collar"]
      ],
      steps:[
        ["A fold above the brow", "The mourner’s hood comes so far forward that the eyes are almost in darkness. A bright band arches over Mary’s forehead. You can follow it even where the cloth turns away from the light."],
        ["How close to the cheek?", "The broad band makes a firm corner beside the temple. Duccio brings a much finer edge down the side of the face. Try following it past the point where cheek and veil are nearly the same colour."],
        ["Moving the pattern", "A fine strip of decoration runs along the veil. In the next painting the pattern spreads over the gold behind Mary. Look for the first little curl that touches her hair."],
        ["The bare neck", "Follow the slope from the ear to the red dress. Giovanna’s profile gives us almost the whole length of the same slope. A slender dark cord crosses it on the way to the collar."]
      ]
    },
    {
      slug:"chess", title:"What the other hand is doing",
      teaser:"From playing a tune to cheating at cards, a lot depends on the fingers.",
      pictures:[
        ["177_3", [3, 21, 63, 62], "Shepherds making music beneath a tree"],
        ["228_2", [2, 19, 58, 72], "The angels playing one above another"],
        ["219_1", [24, 39, 58, 61], "Hands over the chessboard"],
        ["35_2", [64, 60, 36, 40], "The hand, belt and cards"],
        ["50_2", [23, 37, 55, 42], "The balance and the open book"]
      ],
      steps:[
        ["Getting a tune out of it", "The shepherds have settled themselves under a tree with plenty of room for their elbows. The angels have to fit one above another. Look at the angle each instrument makes across its player’s body."],
        ["Whose turn is it?", "A player needs both hands to get a tune out of those strings. At the chessboard one hand is enough to move a piece. Spare a glance for the other hands waiting round the edge."],
        ["Behind his back", "Every move on the chessboard takes place in full view. Caravaggio gives us a privileged seat at the card game. We can see the fingers picking out a card behind the player’s back."],
        ["A very delicate operation", "The card has to come out without disturbing its neighbours. The man weighing money has an equally good reason to keep his fingers steady. Look for the fine line hanging from them."]
      ]
    },
    {
      slug:"trade", title:"A day’s work",
      teaser:"Start at a shoemaker’s counter and work back from a shop to a field.",
      pictures:[
        ["226_2", [7, 46, 56, 39], "The shoes on the counter"],
        ["212_1", [0, 5, 96, 91], "A glimpse of the road through the stall"],
        ["359_2", [47, 37, 47, 61], "The kneeling butcher"],
        ["67_1", [0, 20, 99, 75], "The cow and the milkmaid"],
        ["42_1", [10, 55, 62, 45], "Reapers and a man at rest"]
      ],
      steps:[
        ["The goods out front", "Each shoe has a little space beside it so you can see the shape. The meat seller piles one cut on top of another. Find the narrow gap where you can still see the road outside."],
        ["Behind the counter", "An animal’s head looks out from the stall at just about our height. In the butcher’s shop we have to look down past a white apron to see what the kneeling man is doing."],
        ["Two views of a hide", "Long strips of meat hang beside the butcher. In the print the cow is still very much on her feet. Follow the changes in the direction of the little strokes over her ribs."],
        ["A chance to sit down", "The milkmaid stands beside the cow with a pail. Under Bruegel’s tree a man has already found his place in the shade. His legs stretch out as the cutting goes on behind him."]
      ]
    },
    {
      slug:"landscape", title:"A long way behind you",
      teaser:"Find a second story in the distance, then see how much can hide behind a column.",
      pictures:[
        ["49_1", [62, 25, 30, 29], "A distant glimpse of the travelling family"],
        ["64_1", [54, 35, 30, 28], "The chase beyond Christ’s hand"],
        ["29_3", [0, 24, 66, 74], "The man on the bank"],
        ["55_1", [0, 0, 37, 46], "The distant landscape through the arcade"],
        ["79_2", [15, 34, 74, 53], "The view between the columns"]
      ],
      steps:[
        ["Tiny travellers", "There’s a little travelling party almost lost in the brown and green of the wood. Now look beyond the dangling hand in Carpaccio. Something much less leisurely is happening among the trees."],
        ["From here to the bridge", "The chase is so far back that a hand in front could cover it. Giorgione gives us a man on the near bank. Use his height to judge the distance to the bridge."],
        ["A strip of blue", "Try covering the figure on the bank with a finger. What’s left of the view? In the palace a column does the covering for us, leaving a sliver of blue beside it."],
        ["One step sideways", "A column cuts off part of the painted town. However far we lean to one side, that’s all we’ll ever see of it. A step sideways in front of the pulpit really would let us see behind a column."]
      ]
    },
    {
      slug:"portrait", title:"Turn your head a little",
      teaser:"See how much of a face can disappear with the slightest turn.",
      pictures:[
        ["65_1", [0, 0, 100, 71], "Luther as a monk"],
        ["65_8", [0, 0, 100, 71], "Luther wearing a cap"],
        ["63_1", [14, 23, 60, 44], "The unequal widths of the cheeks"],
        ["63_2", [26, 22, 49, 27], "The bridge of the nose"],
        ["45_1", [19, 13, 40, 32], "Mary in profile"]
      ],
      steps:[
        ["Two views of Luther", "Put the two chins level in your mind. In the first portrait we can see round the nose to the far cheek. The second gives Luther a cap and takes almost half his face away."],
        ["The return of an eye", "Follow Luther’s forehead down over the bridge of his nose. On the young man there’s room for an eye beyond that line. Compare the patches of cheek beneath the two eyes."],
        ["Looking straight at us?", "The young man’s mouth sits a little to one side of the space between his eyes. On Christ’s face the nose comes much closer to dividing the picture down the middle. Look where the pupils point."],
        ["Where the gaze goes", "Christ’s eyes lift towards the upper edge. Mary lowers hers, and the line from her forehead to the tip of her nose leads us down too. Open the whole painting to meet the child."]
      ]
    },
    {
      slug:"kings", title:"Visitors for a baby",
      teaser:"Follow a flash of gold into a crowd of kings and out into a busy bedroom.",
      pictures:[
        ["211_2", [23, 14, 61, 54], "The gilded hair of Paris"],
        ["51_1", [23, 36, 48, 46], "The crowns among the visitors"],
        ["17_5", [12, 25, 72, 61], "The kings and their company"],
        ["22_4", [23, 25, 57, 58], "The gathering around the child"],
        ["25_1", [59, 49, 37, 50], "Water for the bath"]
      ],
      steps:[
        ["Bright heads", "The gilding picks Paris’s head out against the dark bronze of his body. Among the visitors to the child, gold appears on so many heads that it takes a moment to sort crowns from haloes."],
        ["Making way", "Look for the heads that have dropped below the level of the crowd. Botticelli lets us see the backs of the kneeling visitors. Their shoulders lead us up the steps to the child."],
        ["The gap in the middle", "Botticelli leaves an approach to the family between the two groups. Leonardo’s visitors press in from every angle. Find the little patch of light that still belongs to mother and child."],
        ["An everyday arrival", "The kings have travelled a long way to kneel beside a baby. In the bedroom the women nearest the baby have a bath to organise. Follow the stream from the jug to the basin."]
      ]
    },
    {
      slug:"balance", title:"Hands together",
      teaser:"Watch what happens to a donor’s hands as the portraits get larger.",
      pictures:[
        ["336_1", [1, 44, 49, 51], "The two kneeling donors"],
        ["61_1", [11, 37, 55, 51], "The kneeling donor and the child"],
        ["19_7", [30, 43, 70, 55], "Tommaso’s hands"],
        ["19_8", [0, 44, 70, 56], "Maria’s hands"],
        ["220_1", [3, 43, 65, 55], "Catherine’s hand at her breast"]
      ],
      steps:[
        ["How small can a person be?", "The kneeling pair scarcely reach the level of the great figures beside them. Look for the man in the patterned robe in the next painting. Open the whole picture to compare his head with the child’s."],
        ["A private audience", "The little donor’s joined hands point into a scene we can see. Memling comes so close to Tommaso that the hands nearly reach the edge. Whoever he’s addressing is outside the frame."],
        ["Meeting halfway", "Tommaso’s fingers slope up to the right, Maria’s to the left. Put the two portraits side by side and their prayers seem to meet in the empty space between the frames."],
        ["An open hand", "Maria’s fingers lie closely together below her necklace. Catherine spreads hers lightly across the edge of her dress. The little gaps let the colour of the dress show through."]
      ]
    },
    {
      slug:"floor", title:"A patch of pavement",
      teaser:"Trace a tiled floor out into the street and join a procession in Venice.",
      pictures:[
        ["53_1", [5, 61, 89, 39], "The feet and the lines in the paving"],
        ["222_2", [7, 50, 85, 48], "The pavement beneath the witnesses"],
        ["4_10", [20, 53, 48, 37], "The dancers in the street"],
        ["62_2", [31, 46, 46, 37], "The procession across the square"],
        ["81_2", [6, 3, 90, 82], "The converging rooflines"]
      ],
      steps:[
        ["A place to stand", "Start at a pair of feet and follow the nearest joint in the floor. The painted stripes lead us towards the throne. Among the wedding guests there’s hardly a scrap of floor to spare."],
        ["Room to dance", "At the betrothal everyone seems to have found a place and settled there. The dancers have persuaded a whole street to give them room. Try tracing the path of the chain across the ground."],
        ["Keeping in line", "The dancers can turn their line into a curve by joining hands. In Venice the long line of men stretches across the front of the square. The dancers leave room to pass. The procession makes a barrier of the people taking part."],
        ["A square in miniature", "Use the long lines of the square to carry your eye towards the buildings. In the mosaic a few steps and a handful of sloping roof edges have to do much of that work."]
      ]
    },
    {
      slug:"monster", title:"A mouth you could walk into",
      teaser:"A dragon grows large enough to swallow a crowd. Then a doorway opens.",
      pictures:[
        ["332_1", [4, 25, 92, 72], "The horse rearing above the dragon"],
        ["238_2", [19, 36, 68, 43], "The dragon beneath the horse"],
        ["227_1", [41, 5, 59, 71], "The jaws of Hell"],
        ["8_4", [44, 32, 29, 47], "The figures at the gate of Eden"],
        ["10_5", [40, 0, 60, 75], "Adam and Eve"]
      ],
      steps:[
        ["Under the horse", "Follow the white horse’s forelegs down to the creature on the ground. In the stone version the dragon has very little depth to retreat into. Its body curls back under the horse."],
        ["A dangerous opening", "Look for the gap between the dragon’s jaws. The painter of Hell has enlarged that opening until a whole group of people can stand inside. See where the teeth come down above their heads."],
        ["Getting out", "The people in the dark opening look towards the light. On the bronze door a figure overhead directs two people out of a gateway. This time leaving is the terrible part of the story."],
        ["The walk away", "On the bronze door the couple are pressed up against the edge of the gateway. Masaccio brings us close enough to see what each of them does with their hands."]
      ]
    },
    {
      slug:"red", title:"The weight of cloth",
      teaser:"Follow a loose end from a fleeing man’s robe to the foot of a throne.",
      pictures:[
        ["218_2", [6, 8, 69, 69], "The folds of Joseph’s robe at the left"],
        ["205_1", [0, 39, 68, 58], "The grey sleeve across Christ’s body"],
        ["52_1", [14, 16, 71, 51], "Anne’s red mantle behind Mary"],
        ["81_1", [13, 27, 69, 51], "The folds across Anna’s lap"],
        ["224_2", [3, 12, 90, 88], "The folds at the base of the throne"]
      ],
      steps:[
        ["In full flight", "On the left, the folds of Joseph’s robe swing out behind him. The grey sleeve has come to rest across Christ’s body. You can see where the folds flatten against him."],
        ["An arm around someone", "The grey arm runs diagonally across the man it supports. Step back from the three figures in the next painting. Anne’s red mantle wraps round the smaller blue shape almost as an arm would."],
        ["Unfolding the red", "Anne’s red rises behind Mary on both sides. In the bedroom it spreads sideways over the bed. Follow the narrow bright ridges to find the shape of the knees below."],
        ["Still falling", "The folds on the bed have room to run out gently. At the base of the throne a sharp change of level makes the cloth turn a corner. Look along the bottom for the letters."]
      ]
    },
    {
      slug:"frame", title:"Along the edge",
      teaser:"A lock, a doorway and the small decisions that give a story its shape.",
      pictures:[
        ["195_2", [32, 27, 56, 57], "The carving around the lock"],
        ["238_1", [19, 5, 66, 67], "The relief framed by stone tracery"],
        ["83_1", [8, 6, 80, 67], "The arch and the flowering border"],
        ["194_1", [18, 17, 33, 67], "The miniature on the left-hand page"],
        ["5_8", [15, 30, 69, 62], "The openings in the gilded frame"]
      ],
      steps:[
        ["An awkward hole", "The maker of the casket had to leave a space for the lock. Look at the figures pressed up against it. Above the doorway the carver has the opposite problem of filling the space left over by a curve."],
        ["A flowering arch", "Little points of stone run round the arch above the horse. On the page, finer tendrils curl round the painted arch. See how far you can follow them down the side of the writing."],
        ["When the edge runs out", "The first page has a garden’s worth of colour around its scene. On the open book look at the drawing above the red writing on the left. Where exactly does that crowd come to an end?"],
        ["Neighbours", "The gutter of the book keeps the two pictures apart when the pages lie open. The gilded uprights give the saints their own spaces too. Look up to see which figures get a second storey."]
      ]
    },
    {
      slug:"throne", title:"A seat of honour",
      teaser:"Start at a queen’s elbow and end beneath a suspended egg.",
      pictures:[
        ["287_1", [33, 21, 67, 60], "The expanse of upholstery beside Mary"],
        ["224_1", [6, 17, 86, 51], "The Child on the Virgin’s knee"],
        ["220_2", [1, 24, 98, 75], "The child resting a hand on a globe"],
        ["80_1", [18, 5, 55, 44], "The Nativity above the arch"],
        ["14_4", [12, 4, 77, 76], "The egg above Mary"]
      ],
      steps:[
        ["Room to spare", "The padded arm of Mary Tudor’s chair extends towards us beside her elbow. The Virgin has company on her seat. Look for the point where the child’s weight comes down on her knee."],
        ["A restless sitter", "The first child settles into the crook of an arm. Longhi’s child has one foot at the edge and a hand resting on a globe. That little foot makes it look as though the child with the world at his command might need catching."],
        ["Where to lay the baby", "Follow the pale cloth over the carved edge beneath the child. In the stone Nativity there are bodies and folds everywhere. Start at the reclining mother to find the much smaller bundle."],
        ["A quiet interval", "The carver has filled the space above the arch almost to the last corner. Piero leaves a great stretch of air above the sleeping child. In the middle of it hangs a single pale egg."]
      ]
    },
    {
      slug:"peril", title:"Who’s still standing?",
      teaser:"Watch a raised arm set off a chain of alarms.",
      pictures:[
        ["256_2", [21, 31, 58, 45], "The man in yellow on the fountain steps"],
        ["216_2", [26, 46, 63, 50], "The strongbox with a leg sticking out"],
        ["67_2", [39, 29, 60, 67], "The crowd around Saul"],
        ["54_1", [14, 24, 63, 72], "Peter and the fallen magician"],
        ["82_1", [3, 3, 93, 81], "A shepherd shielding his face"]
      ],
      steps:[
        ["A blow has landed", "The man in yellow on the fountain steps has lowered his sword. Look what he’s holding up in the other hand. In the print the struggle has reached the ground. Find the leg sticking out of the strongbox."],
        ["What’s down there?", "The fighters press in from either side of the box. In the crowd around Saul the horses make it particularly difficult to see what’s happened. Open the whole print and look along the road on the left."],
        ["Clearing the ground", "Saul nearly disappears among the onlookers. The painter gives us a splendid view of the fallen magician. Some of the people at the back must be struggling to see over the hats in front."],
        ["A warning from above", "The fallen magician lies face down at Peter’s feet. The shepherd is still on the ground too, but one hand has shot up to shield his eyes. Even in this small part of the fresco we can tell where the light has come from."]
      ]
    }
  ]
  const subjects={
  "Faces and gestures": [
    "hair",
    "hands",
    "feet",
    "portrait",
    "balance",
    "arms"
  ],
  "Daily life": [
    "dinner",
    "bed",
    "chess",
    "trade",
    "glass",
    "painters"
  ],
  "Nature": [
    "animals",
    "garden",
    "fish",
    "fruit",
    "landscape",
    "monster"
  ],
  "Buildings and spaces": [
    "distance",
    "doors",
    "vault",
    "floor",
    "ladder"
  ],
  "Storytelling": [
    "battle",
    "peril",
    "air",
    "kings",
    "crowd",
    "support",
    "throne"
  ],
  "Materials and patterns": [
    "margins",
    "mark",
    "cloth",
    "red",
    "frame",
    "fabric"
  ]
}
  const path=(t,i=0)=>'#trails/'+t.slug+'/'+(i+1)
  function fragment([id,box,alt]){
    const [width,height]=W[id].size||artworkSize[id]
    const ratio=width*box[2]/(height*box[3])
    return Explore.crop(id,box,alt).replace('style="','style="--ratio:'+ratio+';')
  }
  const endings={
  "hair": [
    "portrait",
    "The white linen at the start gave us a clean outline to follow. By the time we reach the bark of Winter we’re supplying much of that outline ourselves.",
    "Watch the outline change as a sitter turns."
  ],
  "animals": [
    "monster",
    "The most reassuring creature here may be the lion. A dog among soldiers’ feet makes us anxious, while a great cat dozing beside a desk makes the room feel safe.",
    "See what happens when a dragon fills the frame."
  ],
  "hands": [
    "chess",
    "A pointing finger can carry us across quite a distance. It can also keep us looking in one direction while something important happens in another.",
    "Catch a card player using that distraction."
  ],
  "distance": [
    "landscape",
    "A distant town can occupy less space than the width of a column. The thickness of the masonry close to us makes the journey beyond it feel longer.",
    "Look for a second story in the distance."
  ],
  "dinner": [
    "trade",
    "Of all the people it took to get a meal to the table, how many got a place at it?",
    "Meet some of the people who did the work."
  ],
  "glass": [
    "portrait",
    "At first a mirror lets us see the street behind us. At the end Francis turns a book outwards. We’ve moved from peering over a counter to being offered something to read.",
    "See how much a shift of viewpoint can do to a face."
  ],
  "feet": [
    "floor",
    "The boy bends over his foot and we bend with him, looking for the thorn. Mantegna brings us just as close to Christ’s wounds. This time we can see the face of a mourner looking down at the same body from the other end.",
    "Follow the ground out into the street."
  ],
  "doors": [
    "bed",
    "We’ve been invited to see a good deal more of these rooms than a stranger standing on the threshold could politely inspect.",
    "Step closer to the most private part of a room."
  ],
  "cloth": [
    "fabric",
    "The stripes that bent around an elbow at the start made the shape of the arm wonderfully clear. By the end, the loops of a ruff have almost disguised the shape of the neck.",
    "Try the same experiment with the edge of a veil."
  ],
  "painters": [
    "mark",
    "Catharina van Hemessen has to show us only the beginning of a face on a panel and we know her trade. Fontana gives us a finished performance at the keyboard. How long did it take you to notice the empty easel?",
    "Look beneath an artist’s hand for his name."
  ],
  "margins": [
    "frame",
    "An insect can persuade us that a page has a surface we could touch. A line of lettering can make that same surface seem to recede into a picture.",
    "Follow a book’s edge into carved stone."
  ],
  "air": [
    "peril",
    "The dove hangs in an interval of clear air. By the end every patch of empty space looks precious. We’ve come to measure it by the number of people trying to get there.",
    "See who’s managed to stay on their feet."
  ],
  "bed": [
    "red",
    "A bed gives the body a familiar scale. Even the stone curtains of a grand tomb can bring us back to the small, everyday business of making room for somebody beside us.",
    "Follow the folds across another bed."
  ],
  "fish": [
    "animals",
    "The easiest measure of the catch is the distance between people. A few arms can gather in the net. On the beach it takes a pair of runners to give us the length of a whale.",
    "Judge the size of a lion by the dog beside it."
  ],
  "support": [
    "arms",
    "We can often feel the weight of a body most keenly where it loses support. Think of the arm slipping towards the ground and the space beneath Christ’s outstretched arms.",
    "Look at the shapes left by an arm in the air."
  ],
  "arms": [
    "support",
    "David’s elbow opened a little triangle. By the baptism the gap beneath two hands has grown large enough to contain an entire descent from heaven.",
    "See what happens when the arms have a load to carry."
  ],
  "garden": [
    "fruit",
    "The gardener and the glazier share a taste for order. Between their two grids Botticelli gives us the pleasure of a meadow where every step lands on something different.",
    "Find a pear with a surprising second occupation."
  ],
  "fruit": [
    "hair",
    "Turn the plate and there’s always another tree standing upright. Try that with the emperor. A pear will do very nicely for a nose, but only if the stalk points the right way.",
    "Find another face hidden in a tree."
  ],
  "mark": [
    "margins",
    "A name under a drawing tells us who made it. The little word in the boat does something more mischievous. It addresses us as though we were sitting there too.",
    "Find more visitors among the letters."
  ],
  "ladder": [
    "vault",
    "A ladder gave us an easy route up the first picture. By the top of the window the intervals have narrowed and divided so often that our eyes have to choose a route of their own.",
    "Follow the ribs of a dome to the light."
  ],
  "crowd": [
    "throne",
    "The councillors, saints and kneeling visitors all showed us where to look. The king in the final picture has lost his audience and acquired us in its place.",
    "Compare the space given to a queen."
  ],
  "vault": [
    "distance",
    "In Florence a white rib lets us trace the whole curve of the dome. Among the ruins our eyes go on following the curve of an arch long after the stones run out.",
    "Look through five more openings."
  ],
  "battle": [
    "crowd",
    "A crowd that seemed to need every inch of a tapestry has shrunk to the size of a palm. The columns let us compare two accounts of an attack in the same building.",
    "Stand back and look above the crowd."
  ],
  "fabric": [
    "cloth",
    "As the cloth retreats from the face, the finest line begins to count. A cord against a bare neck can be as emphatic as a hood cut deep in stone.",
    "Find out how much an elbow can change a sleeve."
  ],
  "chess": [
    "hands",
    "Music, chess, cheating and weighing money all reward a steady hand. Our advantage as spectators is the freedom to look away from the hand everyone else is watching.",
    "Follow a deliberate attempt to direct our gaze."
  ],
  "trade": [
    "dinner",
    "At the shoemaker’s counter each finished object sits neatly beside the next. In the harvest field a single untidy, sprawling body tells us what it costs to keep working.",
    "Find out who gets to sit down to eat."
  ],
  "landscape": [
    "distance",
    "The tiny travellers and the distant chase reward a closer look. The town behind the painted column can be as large and clear as you please and still keep its secrets.",
    "Test the depth of a view through an arch."
  ],
  "portrait": [
    "hair",
    "A far cheek, a second eye and a glimpse of the other side of a nose are tiny pieces of information. Take them away and we have turned a whole head.",
    "Follow the line of a headdress."
  ],
  "kings": [
    "bed",
    "Gold made it easy to spot Paris and rather harder to pick out a king among so many haloes. In the last room the person worth watching is carrying a jug. The baby needs water.",
    "Join another gathering round a bed."
  ],
  "balance": [
    "hands",
    "The first donors were small enough to overlook. By the time we reach Tommaso and Maria we can see how tightly they hold their fingers together. The gesture has survived the change of scale.",
    "Watch a single finger take charge of a picture."
  ],
  "floor": [
    "landscape",
    "Shoes, dancers and processions have been drawing lines for us across the ground. By the last picture a roof edge is enough to suggest the direction of a street.",
    "See where a distant road leads."
  ],
  "monster": [
    "doors",
    "At first the danger lay in being swallowed up. The last two people have walked through an ordinary gateway and will never be allowed back in.",
    "Stand on the threshold of a family gathering."
  ],
  "red": [
    "cloth",
    "A fold can give away a man in flight, or betray a knee hidden under a blanket. At the throne the cloth even tells us where the furniture ends.",
    "Try reading the bend of a covered arm."
  ],
  "frame": [
    "margins",
    "The lock took a bite out of the first story. The last frame gives each figure a little room of its own.",
    "Look for a visitor who ignores the border."
  ],
  "throne": [
    "crowd",
    "Mary Tudor has a little room to spare at the elbow. The stretch of air below the egg gives a sleeping child a much larger domain, right up to the ceiling.",
    "See how an audience makes space for a ruler."
  ],
  "peril": [
    "air",
    "Saul is so hard to find among the horses that we can miss the moment his life changes. The shepherd’s raised hand gives us the other half of such an encounter, the first shock of seeing something overhead.",
    "Follow the next movement into the air."
  ]
}
  let subject='All'
  function index(){
    subject=history.state?.trailFilter||subject
    main.innerHTML=`<section class="visualTrails">
      <small>${trails.length} trails · Five works each</small><h1>Visual trails</h1>
      <p class="vtIntro">Choose a pair of pictures. At each turn one picture stays and a new one joins it. What catches your eye the second time?</p>
      <div class="vtFilters" role="group" aria-label="Filter trails by subject">
        ${['All',...Object.keys(subjects)].map(name=>`<button aria-pressed="${name===subject}">${name}</button>`).join('')}
      </div>
      <div class="vtGrid">${trails.map(t=>`<a href="${path(t,Journeys.info('trails/'+t.slug).done?0:Journeys.info('trails/'+t.slug).step||0)}">
        <div class="vtPreview">${t.pictures.slice(0,2).map(pic=>{
          const [id,[,,w,h]]=pic,[width,height]=W[id].size||artworkSize[id]
          return `<div><div style="width:${Math.max(100,100*width*w/(height*h))}%">${fragment(pic)}</div></div>`
        }).join('')}</div>
        <span class="jrMeta">${Journeys.status('trails/'+t.slug)}</span><h2>${t.title} →</h2><p>${t.teaser}</p>
      </a>`).join('')}</div>
    </section>`
    const buttons=main.querySelectorAll('.vtFilters button')
    const cards=main.querySelectorAll('.vtGrid a')
    function filter(name){
      subject=name
      history.replaceState({...history.state,trailFilter:name},'')
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===name)))
      cards.forEach((card,i)=>{card.hidden=name!=='All'&&!subjects[name].includes(trails[i].slug)})
    }
    buttons.forEach(b=>b.onclick=()=>filter(b.textContent))
    filter(subject)
  }
  function panel(pic){
    const [id,,alt]=pic,w=W[id]
    return `<figure>
      <button class="vtImage" aria-label="Enlarge ${htmlText(alt)}">${fragment(pic)}</button>
      <figcaption>${link(id,w.title+' →')}<span>${htmlText(label(w))}</span></figcaption>
    </figure>`
  }
  function render(slug,step){
    const t=trails.find(t=>t.slug===slug)
    if(!t)return index()
    const i=/^[1-4]$/.test(step)?Number(step)-1:0
    const [heading,prose]=t.steps[i],pair=t.pictures.slice(i,i+2)
    if(subject!=='All'&&!subjects[subject].includes(slug))subject='All'
    const key='trails/'+slug
    const [related,ending,reason]=endings[slug]
    if(step==='end'){
      Journeys.progress(key,3,true)
      const own=Object.values(subjects).find(group=>group.includes(slug))
      const fresh=trails.filter(item=>!Journeys.info('trails/'+item.slug).at)
      const next=fresh.find(item=>item.slug===related)||fresh.find(item=>own?.includes(item.slug))||fresh[0]
      const suggestion=next?`<a class="vtMore" href="${path(next)}">Next trail · ${next.title} →<br>${next.slug===related?reason:next.teaser}</a>`:''
      main.innerHTML=`<section class="visualTrails vtStory">
        <div class="vtTop"><a href="#trails">← Visual trails</a>${Journeys.saveButton(key)}</div>
        <h1>${t.title}</h1><div class="jrFive">${t.pictures.map(([id],n)=>`<button aria-label="Enlarge ${htmlText(W[id].title)}">${img(id,'')}</button>`).join('')}</div>
        <div class="vtCopy"><p>${ending}</p></div>
        <h2>Revisit a pair</h2><div class="jrPairs">${t.steps.map(([title],j)=>`<a href="${path(t,j)}">${j+1}. ${title} →</a>`).join('')}</div>
        ${suggestion}
        <details class="vtCredits"><summary>Image credits</summary>${t.pictures.map(([id])=>reproductionCredit(id)).join('')}</details></section>`
      main.querySelectorAll('.jrFive button').forEach((el,j)=>el.onclick=()=>PictureViewer.works([t.pictures[j][0]]))
      return
    }
    Journeys.progress(key,i)
    main.innerHTML=`<section class="visualTrails vtStory">
      <div class="vtTop"><a href="#trails">← Visual trails</a><small>Pair ${i+1} of 4</small></div>
      <h1>${t.title}</h1>
      <div class="vtTools">
        <button data-whole aria-pressed="false">Show whole works</button>
        <button data-both>View both full screen</button>
      </div>
      <div class="vtPair">${pair.map(panel).join('')}</div>
      <div class="vtCopy"><h2>${heading}</h2><p>${prose}</p></div>
      <div class="vtSteps">
        <a href="${i?path(t,i-1):'#trails'}">${i?'← Previous':'← All trails'}</a>
        <div>${t.steps.map(([name],j)=>`<a href="${path(t,j)}" aria-label="Pair ${j+1} · ${name}" ${i===j?'aria-current="step"':''}>${j+1}</a>`).join('')}</div>
        ${i<3?`<a class="vtNext" href="${path(t,i+1)}">Next pair →</a>`:`<a class="vtNext" href="#${key}/end">All five →</a>`}
      </div>
      <div class="jrTools">${Journeys.saveButton(key)}<a href="#collection">Your collection →</a></div>
      <details class="vtCredits"><summary>Image credits</summary>${pair.map(([id])=>`<p>${W[id].title} · Detail and full view · ${reproductionCredit(id)}</p>`).join('')}</details>
    </section>`
    const toggle=main.querySelector('[data-whole]')
    let whole=false
    const images=[...main.querySelectorAll('.vtImage')]
    images.forEach((button,n)=>{
      const [id,box]=pair[n]
      button.onclick=()=>PictureViewer.works([id],false,whole?undefined:box,!whole)
    })
    toggle.onclick=()=>{
      whole=!whole
      toggle.textContent=whole?'Show details':'Show whole works'
      toggle.setAttribute('aria-pressed',String(whole))
      images.forEach((button,n)=>{
        const pic=pair[n]
        button.innerHTML=whole?img(pic[0]):fragment(pic)
        button.setAttribute('aria-label','Enlarge '+(whole?W[pic[0]].title:pic[2]))
      })
    }
    main.querySelector('[data-both]').onclick=()=>PictureViewer.works(pair.map(pic=>pic[0]),false,whole?undefined:pair.map(pic=>pic[1]),!whole)
  }
  function forWork(id){
    const t=trails.find(t=>t.pictures.some(([k])=>k===id)&&!Journeys.info('trails/'+t.slug).at)
    if(!t)return null
    const i=Math.min(t.steps.length-1,t.pictures.findIndex(([k])=>k===id))
    return {href:path(t,i),title:t.title}
  }
  function after(page){
    if(page==='trails'){
      document.title=main.querySelector('h1').textContent+' · The History of Looking'
      return
    }
    if(!W[page])return
    const trail=forWork(page)
    if(!trail)return
    main.querySelector('.detailPage>.split>article')?.insertAdjacentHTML('beforeend',
      `<a class="vtMore" href="${trail.href}">Visual trail · ${trail.title} →</a>`)
  }
  return {render,after,forWork,trails}
})()
