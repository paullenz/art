// Store one note per unordered pair. Keep free selections quiet unless a writer has connected the works.
const comparisonNotes = {
  "22_10/22_102": "In the Paris painting a pointing finger crosses the dark patch below Mary’s hand. In London the finger has gone. Follow the angel’s gaze instead. Does it still take you across the group to the same child?",
  "65_4/65_8": "An arc spans the space above the two princes. Luther’s cap nearly touches the edge of the sheet. Which portrait gives the stronger sense of a ceiling overhead?",
  "160_1/165_1": "Start with the knees of the mourners nearest Christ’s head. In the relief, where could a carver find room for a second row of people without hiding the body?",
  "43_15/43_17": "Frederick’s name fills a tablet almost as wide as his shoulders. In the other engraving a skull fills the shield. Which would you recognise first from across a room, and how close must you come to identify the owner?",
  "146_1/150_1": "A rectangle of leaded glass frames Simon’s head. A circle of blue closes round Elizabeth. What happens to the outline of each face if you cover the background? The former attribution to Simon’s daughter makes family resemblance a particularly risky guide to authorship.",
  "150_2/153_1": "Elizabeth’s folded hands just clear the curve of the miniature. Follow Francis’s sleeve out to the edge of his portrait. How much of his costume would survive a circular crop? The miniature was once attributed to Teerlinc, and its authorship remains uncertain.",
  "181_1/183_1": "Follow the procession past the corner of a building in the Venetian square. Now follow the figures round the anonymous blue goblet. At what point would you have to turn the glass to discover who comes next?",
  "213_2/42_7": "The heap of food fills the foreground of the painted kitchen. In Bruegel’s print the stretch of bare floor gives us a much clearer view of how people move about the room.",

  "100_1/100_2": "A second sheet of paper hangs from the hand behind the standing woman’s back. The writer has lifted his eyes from the page. Can the reader see what the other woman is holding? Can the writer see us?",
  "100_2/98_2": "One hand rests on the pitcher while the other holds the window. Try joining the two hands with a line. How much of the room does it span compared with the writer’s two hands on the table?",
  "100_3/100_4": "The woman at the window holds up a piece of fruit. In the music room a woman in orange raises a hand near her face. Follow each woman’s gaze. Where would you have to stand to catch her attention?",
  "101_1/101_2": "How much of the city can be recognised by its skyline alone? Try hiding the gate and then the distant towers.",
  "101_1/103_1": "Haarlem fits into a thin strip below a great expanse of sky. In the other landscape a single tree reaches the top edge. Cover the sky in both views. Can you still tell how far away the buildings are?",
  "101_2/102_2": "Compare the opening beneath the gate with the gap between two boats. What tells you how wide each passage is?",
  "102_1/102_2": "Follow a wheel track or a wake until it disappears. Which journey can you continue furthest beyond the last visible traveller?",
  "103_1/103_2": "Look for the patch of land taking the most direct sunlight. How long might it take the nearest cloud to change the view?",
  "104_1/104_2": "Start with the boy in red and the black cow. Both stand clear against the sky. What has to happen to the horizon for a cow to acquire the stature of a mounted gentleman?",
  "105_1/105_2": "Find the first point at which the road goes out of sight. What clues tell you whether to expect a house or more trees beyond it?",
  "106_1/106_2": "Follow the row of windows round the bend in the canal. Then follow the chalk strokes down the woman’s skirt. Where does a change in the spacing of repeated marks turn a flat surface away from you?",
  "107_1/107_2": "The child faces towards his father. In the separate study his nose points the other way and the paper ends just beyond it. How much space does a glance need before you start looking for its destination?",
  "108_1/108_2": "Two sticks meet the ground at different angles beside the man carrying a basket and his companion. Cover them and look at the feet. How does the minister manage to stand so firmly on the same blank paper?",
  "109_1/109_2": "Keep the pipe smoker in view as you switch impressions. What has happened to the space between him and the distant street?",
  "109_2/109_3": "Locate the nearest drinker in each street. What happens to the support beneath a seated body as you move from beer to gin?",
  "10_3/10_5": "Peter has to leave the group to find the coin. Follow his feet, then those of Adam and Eve. Which figures seem to have a choice of direction?",
  "10_3/22_100": "Christ speaks and a group reacts. Follow the movement outwards from his hands. Where does it stop, and who takes it up again?",
  "10_3/2_6": "Peter and Judas both come close to Christ. Trace the hands around each encounter. Which gesture opens the crowd and which closes it?",
  "10_5/21_3": "Begin at the gate behind Adam and Eve. Can you find an equally decisive boundary between innocence and its loss in the garden?",
  "10_7/12_1": "The rows of squares in the chapel ceiling lead towards a vanishing point. The convex mirror behind the couple gives us a view back across the room. Where would that put us in each picture?",
  "10_7/15_4": "Follow the coffers towards the back of the chapel. Can you make the broken lances on the battlefield lead to a single point as convincingly?",
  "10_7/22_100": "Extend the lines between the panels of each ceiling. Where would they meet, and how high would that put your own eyes?",
  "10_7/26_3": "At the bottom of the painted chapel a skeleton lies stretched out at full length. Beside the column we lose sight of Christ even before we reach his wrists. What does each painter leave us to supply about the scale of the body?",
  "23_2/9_1": "Hide the head of Goliath in each bronze. Which boy still draws your attention down to his feet?",
  "110_2/110_3": "Trace the outline of the officer’s clothes and the macaroni’s. Which exaggeration could a tailor achieve without changing the wearer’s body?",
  "111_1/111_2": "The standing woman leans over the seated painter’s shoulder. In the drawing one face slips behind another. How much of the further face can disappear before it becomes difficult to tell where she is looking?",
  "112_1/112_2": "How would you distinguish a curved instrument from a curled petal using a single line? Look for the shadow that supplies the missing depth.",
  "113_1/113_2": "Follow the bare forearm across the white cloth and the white sleeve down towards the child. Where does the outline of an arm become hardest to distinguish from the folds beneath it?",
  "115_1/115_2": "Follow one fine branch of the alga to its tip. What does the cover tell you about how such delicate impressions were meant to be kept together?",
  "116_2/116_3": "Look at the back edge of a shelf through a glass and then behind a piece of china. Which object is best described by the light it blocks?",
  "117_1/117_2": "A photographic establishment has to hold its people still. Which details of the abbey would make it easier to notice a small movement of the camera?",
  "118_1/118_2": "Compare the sharpest strand of Herschel’s hair with the edge of Jackson’s eyelid. Which parts of each face come forward as the rest lose definition?",
  "11_1/3_1": "In the gold panel Mary turns her head away while keeping a finger in her book. Under the arcade her arms cross in much the same way as Gabriel’s. What difference does that echo make to the greeting?",
  "11_14/1_6": "The throne has to accommodate a mother, a child and a company of angels. Which architectural detail gives away how small one of these objects really is?",
  "11_2/53_1": "Trace the floor from the front edge to the Virgin. Which saint would you have to pass closest to on the way?",
  "123_1/123_2": "How far is the cottage from the nearest route? In the travellers’ landscape, find the first place someone might ask for shelter.",
  "123_1/126_2": "Follow the edge of the cottage roof into shadow. What does the schoolroom light reveal about edges that daylight makes easy to overlook?",
  "124_1/124_2": "Which marks tell you where it is safe to walk in winter? Compare the approach to the inn when the ground is easier to read.",
  "125_1/125_2": "Find the object most likely to give away what has been going on in the household. Would the physician recognise an equally useful clue?",
  "126_1/126_2": "How much of a face can you recover from the dark around it? Compare the painter’s own eyes with a pupil bending towards the lesson.",
  "127_1/127_2": "The gold and yellow threads make it easy to lose the child among the visitors. Try finding Christ in the much darker hanging. Which helps you more at a distance, the colour of a figure or the shape of the cross?",
  "128_1/128_2": "Look for a thread that catches the light at the supper table. How much can a glint of metal in the fragment tell you about the missing tapestry?",
  "129_1/129_2": "A tree divides the riders arriving at the lodge. Find its counterpart in the boar hunt. How much of the hunt could you still follow if you covered the ground beneath its branches?",
  "12_0/12_1": "One man looks straight out at us. In the room with the couple, where could a person making that same eye contact be standing?",
  "12_0/28_3": "Two men wear red headgear. How much of the pope’s apparent weariness comes from the angle at which we look down at him?",
  "12_0/33_2": "Compare the turn of each face with the direction of the eyes. Which sitter seems to have noticed you without moving his head?",
  "12_0/6_13": "Daniel’s head is high above us. How much light reaches his eyes? In Van Eyck’s portrait, how much gets past the folds of his red chaperon?",
  "12_1/12_10": "Find the two visitors in the mirror, then return to the room. Which objects would they have passed on their way to the place where they stand?",
  "12_1/12_2": "Follow the light across the room with the couple. Which painted shadows on the altarpiece seem to depend on light falling into the real chapel?",
  "12_10/20_5": "One detail opens a view behind us. The other puts fragile stems almost within reach. Which effect survives when you return to the whole picture?",
  "12_3/22_7": "Cover the backgrounds, then restore them. How much of the distance between you and each sitter depends on the space behind her?",
  "12_3/6_11": "Compare the attention given to Margaret’s headdress with the signs of David’s rank. What detail would be hardest to reproduce from memory?",
  "130_1/130_2": "Look beyond the horses for news of the stag and for the children of Niobe. How much of the story takes place on the smallest scale?",
  "131_1/131_2": "Start at the nearest shaded wall and travel by boat towards the furthest bend. Which landmark would disappear first as you rounded it?",
  "132_1/132_2": "Compare the dark opening beneath the Rialto with the shadow along the landing steps. How few tones of wash are needed to separate water from stone?",
  "133_1/133_2": "Follow the market stalls towards the bridge, then find the same approach across the water. What does the engraver give you time to inspect?",
  "134_2/134_3": "Trace the procession by its lights. In daylight, which part of the square disappears behind the campanile?",
  "137_2/138_2": "How much of the encounter can you reconstruct from the horse’s legs alone? Check your reading against the direction of George’s weapon.",
  "13_6/19_1": "Walk past the cross and down the church. Can you follow an equally continuous route from one side of the Judgement to the other?",
  "141_1/141_2": "Align the boys’ eyes. Does the difference in the fall of their hair still make one head seem to turn further than the other?",
  "142_2/142_4": "The mourner turns his head so far into the folds of his hood that we almost lose his face. The Virgin looks down at the child. Which way would you think each was looking if you saw only the shoulders?",
  "146_2/49_2": "Look at the horizon beside Christ and then beside the child. Does the distant country seem accessible to the people in front of it?",
  "151_1/152_1": "How much room has each sitter been given to display a token of allegiance or affection? Compare the pendant with the details of Essex’s dress.",
  "153_1/258_1": "Trace the outline of each shoulder against the background. How much of the extra breadth belongs to the clothes?",
  "155_1/158_2": "Charles occupies the opening between two curtains. Find a face in the crowded panel that commands an equally clear space.",
  "157_2/205_1": "Follow Mary’s hand to the child on her lap, then find the hand spread across the dead Christ’s chest. How does the distance between the two heads change when the son can no longer hold up his own?",
  "15_2/15_7": "The lance makes a short, direct route to its target. Do any of the hunters have such a clear path through the trees?",
  "15_4/16_8": "Compare the fallen soldier with the dead Christ. How much of each body can fit between the soles of the feet and the head?",
  "161_1/163_1": "How would you distinguish an individual visitor from a type of saint? Try using only what each man carries.",
  "167_2/168_2": "Choose a high window on the west front. What part of the forest inside could daylight from that height reach?",
  "16_2/2_6": "Follow the road behind the sleeping disciples. How much of the sky can you see between the torches when the crowd arrives?",
  "16_7/17_14": "Find the child clinging to the vat and the small figure inside the breastplate. How big do the objects look beside them?",
  "16_8/27_2": "Trace the support beneath Christ’s shoulders and knees. What work does Mary’s lap do that the stone slab has to do in the painting?",
  "16_8/2_7": "Mantegna leaves us a place at Christ’s feet. Where could we fit among the mourners as Giotto’s Mary bends towards her son’s face?",
  "177_1/177_3": "The reclining shepherd stretches almost the width of the buildings above him. In the other print the musicians sit under a tree. Use the nearest animal in each landscape as a measure. Which shepherds are closer to us?",
  "17_12/17_14": "The wind blows in from the right of the garden. In the other painting a satyr blows into a shell. Who feels the effects of each breath?",
  "17_14/24_4": "Look for a weapon that has changed hands. What can a smaller figure do with the equipment of a god of war?",
  "181_1/182_1": "Try moving the procession from the bridge to the staircase. Where could a spectator step aside, and where would the people behind have to stop?",
  "183_1/183_2": "Try turning each glass by a quarter turn. Which details would have to be remembered from the previous view to make sense of the new one?",
  "185_1/185_2": "Lucrezia’s hands meet around a little open book just above the inscription. Bonghi lets his book project past the arm of the chair. Which volume looks more likely to slip if the sitter turns towards us?",
  "18_10/18_8": "Compare the edge of the paving with the lip of the rock below Saint Francis. How much ground is hidden just beyond each edge?",
  "18_11/18_2": "Jerome has found a quiet place to read. How close is the nearest sign of human habitation, and what lies between him and it?",
  "18_3/43_1": "Compare the hand raised in blessing with the hands near the fruit. How much of the story can a change in the position of two fingers carry?",
  "18_8/28_1": "Follow the light back from Francis’s hands. In the school, which patch of brightness belongs to the sky and which to the building?",
  "18_8/61_1": "How much unoccupied ground surrounds each sacred figure? Look for the smallest living thing that shares it.",
  "190_1/190_2": "Locate a joint exposed during the repairs, then try to find it again in the whole roof. Which neighbouring timber hides it from below?",
  "192_2/192_3": "At the arrest, look for the fingers closing round the cord at Christ’s wrists. How does the grip change when the men have to carry him?",
  "192_2/194_1": "Judas has to get very close to Christ. How much room do the soldiers leave for a face in the carving? How much on the page?",
  "194_1/195_3": "A reader could close the book and the owner of the casket could shut the lid. Which figures come closest to crossing the join between two surfaces?",
  "194_1/198_2": "Follow a figure out into the margin of the Hours. Would the cranefly fit the scale of the people, the plants or the reader’s hand?",
  "195_1/195_2": "Use the silver fittings as landmarks. Which parts of the story become harder to connect when the original corners of the box are lost?",
  "198_1/198_2": "Compare the feet of the insects with the shadows below them. Which marks suggest that the page itself could support a living creature?",
  "199_2/199_3": "Try drawing the curves of the g with the equipment used for the M. Where would the pen need to depart from a ruled line?",
  "19_1/20_4": "Find the kneeling donors in the wings of the Portinari Altarpiece. Compare their height with the saints behind them, then try using the same measure for the people beneath Christ in the Last Judgement. Where does it break down?",
  "19_7/19_8": "Set the two portraits facing one another. Do the sitters’ eyes meet? Check the height of their hands before deciding how the panels might have belonged together.",
  "19_8/20_4": "Find Maria among the kneeling donors. What can you still recognise from Memling’s portrait when she has an entire Nativity to compete with?",
  "1_1/1_9": "A summons interrupts a day’s fishing and a greeting interrupts Mary. Which gesture first tells you someone has heard?",
  "1_9/224_3": "Follow Gabriel’s hand towards Mary. What stands between them in each picture?",
  "200_1/200_3": "Look at the vessels at the wedding and the objects identifying the two saints. Which details need to remain legible from across a room?",
  "201_1/201_2": "Give Gabriel room to finish his greeting. How much space would you need beyond the edge of the separate panel to accommodate Mary?",
  "202_2/202_3": "Trace a line around the writing. Where can a living creature interrupt the border, and where does the border become a building?",
  "203_1/203_2": "Choose a lion and a flower as starting points. How far must you move sideways before you reach a neighbour facing the same way?",
  "204_2/204_3": "Keep the two rims aligned. Does the star or the palm give the stronger impression of reaching up the sides of the dish?",
  "206_1/207_1": "Imagine the silver cross carried past the figure of Faith. Which edges would catch light in motion and which need a shadow behind them?",
  "206_2/206_3": "A weapon held overhead needs room to descend. Compare the space each fighter has left himself with the space an archer needs behind his elbow.",
  "208_1/208_2": "Keep the portrait upright as you move from one brother to the other. Where in the small crowd below can you first distinguish the two men’s fates?",
  "20_1/20_4": "Trace the route from the most distant visitor to the child. Where do the gifts give way to empty hands?",
  "210_2/210_3": "Pick a point on Mercury’s shoulder and follow it round the bronze. Which limb changes most dramatically from a clear silhouette into a concealed one?",
  "212_1/214_3": "Locate the people whose story gives each scene its longer title. What would you take the subject to be if you stopped at the foreground?",
  "212_3/215_3": "Follow the line of the raised leg from the bench towards the low round tub. Try fitting that same gesture into the crowd at the wedding. Whose feet would have to move first?",
  "213_1/213_3": "Look at how the fish lie against one another. Which would be easiest to pick up, and which still seem capable of escaping?",
  "215_1/215_2": "Pick out the tools that touch the soil. What changes in the angle of a worker’s back when the crop is ready to cut?",
  "219_1/219_2": "One hand hovers over the chessboard. In the portrait a hand rests on a little book. Cover those hands in turn. How much evidence remains that either young woman was doing something before she looked up?",
  "219_4/221_5": "Read the painter’s name along the chair and then along the sword. What angle would you have to hold each object at to write on it?",
  "21_1/43_9": "Look for the owl near the top of the page and the stag above the horse. Which lines could belong to either an animal or a tree?",
  "21_3/21_5": "Choose one musical instrument in Hell. When you reduce the panel to its place in the triptych, what survives of its new use?",
  "19_1/21_3": "Who can move from the centre into the left wing of each triptych? Look for the queue at the foot of the stairs.",
  "22_10/22_100": "A finger points across the grotto. At supper several hands offer competing directions. Which gesture can you follow all the way to an answer?",
  "22_10/22_7": "The juniper makes a dark, prickly outline around Ginevra. Where do the rocks allow daylight through behind the Virgin?",
  "22_100/26_3": "How much of Christ’s vulnerability depends on seeing his hands? Compare the broad reach across the table with the confinement of the column.",
  "22_100/28_1": "Stand at the centre of each floor in imagination. Which gathering could you join without climbing a step or crossing a barrier?",
  "22_100/2_7": "The apostles can answer one another across the table. In the Lamentation, whose response can you read entirely from the back?",
  "22_100/5_2": "Locate Judas without using the colour of his clothes. How much help does his position in relation to the table give you?",
  "22_7/29_1": "The juniper behind Ginevra and the laurel in Giorgione’s portrait come close to touching the women’s hair. Which leaves are easiest to distinguish from the silhouette?",
  "240_2/240_3": "Choose a single rib where it leaves its support. Can you follow it to the centre of the ceiling without changing direction at a crossing?",
  "241_3/255_3": "Birds fill the air in the manuscript. On the gold ground some are stacked one above another beside the Creator. Which arrangement makes it easier to tell a bird in flight from one at rest?",
  "242_2/244_2": "Locate the youngest king by looking for the people behind him. How much of his journey survives once the company has gathered around the child?",
  "243_2/244_1": "Look at the ground immediately beneath the child. What has each mother laid between him and the earth?",
  "253_1/253_2": "An open book lies on Anne’s table. Louis kneels with his hands together among standing figures. How do you know where his attention is directed when you cannot see the object of his prayers?",
  "257_1/257_2": "Bring the portraits together until their lower edges meet. Which details encourage you to read the two sitters as occupants of the same room?",
  "258_1/258_2": "What information would disappear if you cropped the portraits just below the chin? Compare the gloves with the means of identifying Aymeric.",
  "25_2/25_5": "Giovanna has objects behind her to help tell us who she is. What can the old man’s face tell us only because the boy is there?",
  "25_5/25_6": "The boy tips his head back to look at the old man. Teodoro also looks up, but where is his father looking? Try accounting for the difference between the two encounters using only the whites of the eyes.",
  "265_4/27_2": "Compare the height of Christ’s knees above his feet. Who or what must take the strain to keep the body in that position?",
  "266_1/267_2": "Look for a secure place to put down the body. How does the absence or presence of a ladder affect your estimate of the distance left to travel?",
  "269_1/270_1": "Follow the curve of the dome past the ascending figures, then the curve of the room behind the painter’s hand. What would straighten out if you could flatten each surface?",
  "269_2/269_3": "Hold a hand over the child in each scene. Which neighbouring faces still tell you exactly where the infant lies?",
  "270_2/270_3": "Follow the distance from the Virgin’s knee to the ground. Where could Jerome stand if he were brought forward to the same depth as the child?",
  "272_2/282_2": "Look at the distance from Luke’s eye to the working surface. How often would he need to lift his head to check the likeness?",
  "276_3/276_4": "Walk from a portico to the centre in plan. Where on the exterior can you tell how far the room rises above you?",
  "277_1/277_4": "Look beyond the boat and beyond Anthony’s immediate companions. Which small detail would give a traveller the best warning of danger?",
  "27_4/27_5": "Adam reaches with barely an effort. How many changes of direction does the Sibyl have to negotiate to turn to her book?",
  "281_2/43_3": "Find a detail that would interest a child more than an adult. Do the hares draw your attention away from the family or bring it back?",
  "282_2/286_2": "Where could you stand to see both Luke’s work and the person he is depicting? Test that position against the painter’s line of sight.",
  "287_1/287_3": "Look at the direction of each gaze. What difference does it make to know that Gresham had a companion in a separate frame?",
  "30_7/30_9": "Follow the cloak behind Bacchus and the arms of the man in red below Mary. How do we know which way each figure is moving?",
  "28_3/32_10": "Look at the pope’s fingers on the arms of his chair and the friar’s hand against his chest. Which man seems to have forgotten the presence of a visitor?",
  "29_1/32_5": "Begin at the opening of Laura’s fur and then at the young man’s collar. Which gesture or edge of fabric sets a limit on how close you can come?",
  "29_11/33_2": "The old woman points to herself. What does the young painter use to hold your attention once your eyes leave his face?",
  "29_3/29_4": "How much of the landscape can the people in each picture see? Can you find two of them looking at the same thing?",
  "29_3/30_7": "A flash in the sky divides the landscape. What carries your eye across the much larger gap between the apostles and the Virgin?",
  "30_16/30_7": "Follow the raised hands beneath the ascending Virgin. Which gestures remain possible when the weight of Christ has to be supported instead?",
  "22_100/34_7": "Find Christ at the centre of each table. How many people are sitting between you and him?",
  "31_28/32_10": "Compare the size of the cross beside Christ’s face with the distant scene behind the friar. How far away does the event feel to each man?",
  "32_10/32_7": "Compare the hand against the friar’s chest with Odoni’s handling of his collection. Which object would be hardest to remove without changing the sitter’s identity?",
  "33_3/33_4": "Follow Mark’s body in flight and then the effort needed to carry him. Where does the crowd make room for the saint in each case?",
  "33_3/34_4": "A saint arrives from above and a woman sinks towards the ground. Follow the eyes of the witnesses. Who has yet to notice the change?",
  "34_7/34_8": "Start at either end of the table. How often does someone else catch your eye on the way to Christ?",
  "36_1/36_2": "Catherine’s hand meets the wheel. In the Allegory, the painter reaches beyond the area we can see. How much of the occupation can you infer from the wrist?",
  "37_1/77_2": "Compare the scale of the two rulers in the embrace with that of the visitors waiting below the emperor. What diplomatic claim could a difference in height make?",
  "38_1/38_2": "Choose a man straining beneath the cross and a man easing the body down. Where would a hand have to change position if the movement were reversed?",
  "38_2/40_1": "The white cloth gathers the weight of Christ. Find the brightest patch of the Infanta’s dress. How do the surrounding hands direct attention towards it?",
  "39_1/39_2": "Follow the gaze of a member of the Cornaro family. How much of the vision above the altar could he see from his box?",
  "40_1/40_2": "Compare Pareja’s stance with that of the painter beside the enormous canvas. Which man seems able to hold your gaze for longer?",
  "42_1/42_25": "Follow the path through the standing grain, then the line of trees beside the hunters. Where can you see how steeply the ground falls away?",
  "10_3/67_2": "Find Peter at the water and Saul on the hillside. Which story starts at the left edge and which starts in the middle?",
  "42_22/42_23": "Cover the sky in both pictures. What can the raised blade and the rakes tell you about the time of year?",
  "42_23/42_24": "Follow the people with baskets on their heads and the cattle being driven home. How far can you see along each road?",
  "42_23/42_25": "Compare the walkers’ feet on the summer road with the hunters’ footprints. Which surface gives you the better record of a journey already made?",
  "43_11/43_13": "Both figures have the equipment for sustained work. Which objects look as though they were in use a moment ago?",
  "43_20/43_22": "Compare the grip on the sprig with the fingers gathering the coat. What changes when the hand moves towards the centre of the chest?",
  "43_21/43_22": "Follow the edge of the glove in the earlier portrait and the fingertips against the fur in the later one. Which gesture asks you to think about the painter’s trade?",
  "43_23/43_24": "Compare the child’s fingers beside the little bird with the tangle of hands among the doctors. Where can you see a thought taking shape?",
  "43_5/43_9": "Compare the narrow gaps between the apostles with those between the branches and antlers. Where does a sliver of white make a figure legible?",
  "45_1/52_1": "Look for the hands that keep the child upright. What changes when an angel takes some of the weight borne by the women?",
  "46_1/46_2": "How readily could you tell these women’s stories from their clothes alone? Find the smallest detail that changes a portrait into an image of a saint.",
  "54_1/54_2": "A deception has to be exposed in each story. Which bystander would you watch to discover whether the trick has worked?",
  "57_1/57_2": "Look for a person at the back of each crowd. What helps you distinguish a witness to a miracle from someone going about an errand?",
  "57_1/59_1": "Find the person furthest from the serpent and the last visitor to reach the child. Which crowd gives a newcomer the clearer route?",
  "59_1/59_2": "Visitors approach a child and a ruler receives a procession. Where does the shimmer of shell make it difficult to judge the distance between people?",
  "5_9/81_1": "Find the woman who has just given birth. Which household tasks take place between her bed and the spectator?",
  "60_1/60_2": "Follow the boundary of the central apparition. How does the Baptism connect the heavenly figures to the ground below?",
  "62_1/63_1": "Compare the ledge beneath each sitter. What would happen to the apparent distance between you if the ledge disappeared?",
  "63_1/63_2": "Compare the distance from the brow to the top edge. What happens to the encounter with the young man when you give the same scrutiny to the thorns?",
  "65_1/65_2": "What would allow you to recognise Luther if the habit and the lettering disappeared? Test the outline of his cheek against the second likeness.",
  "67_2/71_2": "What makes one person stand out among the riders on the road? Compare the way the reworked plate isolates Christ amid a crowd.",
  "69_1/71_3": "Who has come to be counted and who has come to watch? Look at the backs of the people nearest the spectator.",
  "70_1/70_2": "Measure the width of the road against one traveller. Can you establish the distance to Heidelberg with an equally small figure?",
  "71_1/71_2": "Start at the foot of the central cross. Which figures can you still distinguish after the new strokes of darkness have been added?",
  "73_1/76_1": "Cover the spinet and the player’s hands. How much can you still tell about her occupation? Van Dyck gives us little more than a head. What would persuade you that this was a self-portrait if the lettering were hidden?",
  "74_1/82_2": "Imagine sitting down to eat in the refectory. Which of the painted diners would be nearest you? Look at what continues above the apostles’ heads.",
  "77_1/78_2": "Follow the forktail’s black and white markings to the tips of its two long feathers. Then look at the two vultures. How much space does each bird have to turn without touching the frame or its neighbour?",
  "79_1/79_2": "Locate the carved scene on the pulpit. From the floor, which overlapping bodies would resolve into a single shape?",
  "7_4/8_5": "Find the angel in each relief. How much room is there round Abraham when the sculptor tells more of his story?",
  "83_1/83_2": "The Annunciation leaves room for a few lines of writing below the figures. January fits a feast under a great arc of calendar information. Which part of each page could a thumb safely cover?",
  "84_1/84_2": "The painter turns away from her easel to look at us. The seated woman keeps her eyes down as a man leans over her. Follow the light across their working hands. Which interruption have we helped to cause?",
  "88_1/92_2": "The drinking horn still remembers the shape of an animal. Which part of the gilt cup comes closest to imitating a living form?",
  "88_2/88_3": "Find a vessel you could imagine carrying from the kitchen to the still life. How much of its shape depends on the light at its rim?",
  "89_1/89_2": "Compare the rising stack of cheeses with the spread of the outermost flowers. Where does each arrangement come closest to losing its balance?",
  "90_1/92_2": "Look for a fresh opening in an oyster shell and the mouth of a drinking vessel. Which seems to have been left by a diner a moment ago?",
  "91_1/91_2": "A turkey’s head rises above the pie. The skull rests on a book. Cover the two heads and see what happens to the objects below them. Which picture still gives you a reason to think about death?",
  "91_1/92_1": "Choose a route for a knife approaching the pie or the oysters. Where would a guest risk upsetting another dish?",
  "92_1/92_2": "Trace the table edge behind the dishes. Which reflections make it hardest to decide where one piece of silver ends?",
  "93_1/93_2": "Three views make it possible to reconstruct Richelieu’s nose. What single angle has been chosen to make Colbert’s features memorable?",
  "94_1/94_2": "Count the people who acknowledge your presence in each household. How different is the group if you leave out the children?",
  "95_1/95_2": "Compare the shadow cast by one peach on another with the shadow at the edge of the basket. Which makes the fruit seem softer?",
  "97_2/97_3": "Find the distance between the closest pair of hands. What would have to move for a private exchange to become visible to everyone in the room?",
  "98_1/98_2": "Compare the white of the letter with the white of the linen over the other woman’s head. Which tells you more about the position of a window you cannot see in the room with the reader?",
  "99_1/99_2": "Which spectator inside the room has the best chance of learning what is being said or read? Compare that position with your own."
}
// These prompts can be tried before opening the accompanying essay.
const openingQuestions = {
  "54_1/8_8": "What would you miss in either story if you watched only the men on the ground?",
  "235_2/238_3": "How far back could you go before you lost sight of the figure in the middle of the retable?",
  "137_1/137_2": "The princess is within inches of a dragon. What has caught the woman who seems to be getting away?",
  "137_2/143_3": "On which print could a frame hide a craftsman’s name?",
  "140_1/140_3": "Without their hands, could you tell which of the two men is speaking? How about the boys?",
  "156_2/156_3": "Whose hand would have to move first for the king to rise, or for Isaac to stand up?",
  "156_2/159_1": "Where could a witness have stood to see the book escape the fire? How does Abraham learn that Isaac is safe?",
  "159_2/160_1": "From how far away could you follow the men under guard? How close would you need to come to read a mourner’s face?",
  "161_1/201_1": "How much further would the kneeling visitor have to go to touch the child? How close has Gabriel come to Mary?",
  "163_1/163_2": "Which hands have nothing to hold?",
  "222_2/43_4": "Both prints carry Dürer’s initials. Which one would you be more confident of attributing to him?",
  "223_1/223_3": "Which of Mary’s shoulders has the child got closest to, and what fills the space on the other side?",
  "225_1/225_2": "How easily can you pick out Mary’s dress on the central wall of the chapel? And at her coronation?",
  "226_1/226_3": "Where does a smaller figure at the foot of a saint belong in the story?",
  "228_1/228_4": "Can you tell where the music comes from? What would you hear at Pentecost?",
  "229_1/236_2": "With the crowns out of sight, what gives either man the air of a king?",
  "229_2/237_1": "If only a strip of the cardinal’s tomb survived, which strip would you keep?",
  "230_3/233_2": "Who gives us a clear view of the dead man and who gets in the way?",
  "231_1/235_1": "Could you follow the entire story from one place on the church floor?",
  "231_3/232_3": "Where could the carver have left out a tree without losing the thread of the story?",
  "233_3/234_2": "Is it easier to recognise what Faith is carrying or to find the rose?",
  "235_3/236_1": "How much room does a head need under one of those little gables? What can you tell from the broken edge of the Flagellation?",
  "237_1/238_1": "Which faces would you still be able to recognise from the street?",
  "238_2/238_4": "Where do the flames stop and where does the ornament begin?",
  "239_3/240_3": "What lies exactly in the middle of the vault? What falls just to one side of the centre at Vic?",
  "241_1/243_1": "How could you tell where the woodwork folds if the altarpiece never moved?",
  "241_1/252_2": "What fills the space between Gabriel and Mary?",
  "241_2/242_1": "Where does the earth end and the body begin?",
  "243_1/254_1": "Who has a good view of the action from the wings?",
  "243_2/243_3": "Who helps Mary hold the candle? In the Nativity, how far is her hand from the baby’s?",
  "244_1/244_3": "Who is holding on to whom in the rose garden and among the people rising from their graves?",
  "245_1/246_1": "What would a worshipper gain, as well as lose, when the wings of the altar closed?",
  "246_1/252_3": "Where on the altar at St Wolfgang can you find a figure as close to the ground as the baby in Bamberg?",
  "246_2/249_3": "Which of the figures has the least room to stand up under the canopy?",
  "247_1/251_3": "What would happen if either man tried to straighten his back?",
  "247_2/248_2": "How far could Christ stretch out his arms between the two doors at Ulm?",
  "247_2/260_2": "How far can you see into the dark spaces between the ribs?",
  "248_2/260_1": "How far up the arm must you look to discover what the figure is showing you?",
  "249_2/250_1": "The edge of a robe gives a saint at Blaubeuren an outline. What gives the Magdalene hers?",
  "249_4/250_3": "Who is helping Mary hold her cloak open?",
  "251_1/252_1": "Both carvings are in St Lorenz. Can you find them together in a single photograph?",
  "253_2/253_3": "Where could the kneeling French king fit into the scene at Bethlehem?",
  "255_1/256_1": "From the stance alone, could you tell what each man was about to strike?",
  "256_1/256_3": "How far across the square has the news travelled?",
  "257_3/258_2": "How much can you tell about the two Pierres from the way they wear their shirts?",
  "259_1/260_1": "What gives the decaying body at Bar-le-Duc such life?",
  "259_1/261_2": "How close do husband and wife come to touching on each tomb?",
  "259_4/259_6": "Can this photograph show both of Prudence’s faces? What would you need to do in the church?",
  "261_1/262_2": "Where does the weight of the urn fall, and what rises between the women on the other monument?",
  "261_2/262_1": "How does a sculptor make a pillow give under the weight of a head?",
  "263_1/264_2": "If you walked straight towards the middle window at Écouen, what would you meet at ground level?",
  "265_1/267_3": "Which foot could come off the ground without anyone losing their balance?",
  "266_4/267_1": "How much of the conversation at Emmaus can you follow without seeing everybody’s face?",
  "267_1/268_1": "Whose eyes are still on the page?",
  "267_2/267_3": "Which of the men could safely let go?",
  "267_4/274_3": "What would happen to the antlers if the arch over the nymph were a little lower?",
  "268_1/268_3": "Could you tell from their fingertips what the reader and Venus are each trying to keep hold of?",
  "271_1/272_3": "Which way would the buildings encourage you to walk?",
  "271_2/271_6": "Which of the shadows in the Hall of the Horses would move during the day?",
  "271_6/275_4": "Which hooves can you be sure are clear of the ground?",
  "273_1/274_2": "Where could you reach in for the pepper without getting in anyone’s way?",
  "274_1/274_4": "How much of the underside of a chin can a portrait in profile show?",
  "274_1/282_4": "How did Jupiter get into the room? What connects this quiet interior with the bronze hero in the square?",
  "274_1/288_3": "What keeps each man’s arm above his head?",
  "274_2/274_3": "What could you see by turning the salt cellar that you could never see from beneath the arch?",
  "275_1/276_5": "What would you gain by moving one place to the side in the theatre, or taking one step around the marble?",
  "276_1/276_2": "How much room is left between the round arch and the next pier?",
  "277_1/278_1": "How much of the road or the river can the travellers see ahead of them?",
  "277_2/283_2": "Who else can you see on the road beyond the Magdalene?",
  "278_2/278_4": "Where could somebody stand to watch without being seen?",
  "279_1/280_3": "How much could a badge or a signature tell us about a name?",
  "280_2/280_3": "In which painting would Christ have to step over a dog to get going?",
  "281_3/282_1": "Whose finger is keeping a place?",
  "282_1/285_3": "Who would be able to carry on working if Matthew left the table?",
  "282_2/284_3": "How close does each helper come to touching Luke’s hand?",
  "283_2/284_2": "What can you tell about the job in hand from the shape of a sleeve?",
  "283_3/288_2": "Who is close enough to help but keeps his hands to himself?",
  "284_3/286_2": "Which painter could stay in that chair all afternoon?",
  "285_1/286_2": "If you stood where Luke could paint you, what would the mirror show?",
  "284_2/287_1": "Which sitter could let her wrist go limp without spoiling the pose?",
  "51_1/51_2": "Why are the singers so small when they’re so near us?",
  "52_1/53_1": "How far forward can Anne reach from behind her daughter?",
  "53_1/55_1": "How high is the room above the water? What can the treetops tell you about the other building?",
  "55_1/56_1": "What keeps the baby from sliding off his mother’s lap?",
  "62_1/62_2": "How could you set a person apart in a moving crowd without raising them above everyone else?",
  "64_1/64_2": "How far could you bend a knee in that suit of armour?",
  "65_2/65_8": "Where did the engraver use the ink he saved on Luther’s cap?",
  "82_1/82_2": "Who has noticed the light? Where would you begin to read the tree?",
  "137_1/143_3": "Which details of the distant street disappear in the warmer impression?",
  "288_2/288_3": "What have the two men at Sebastian’s feet still to do before they pick up their weapons?",
  "164_1/264_2": "If you walked straight towards a window on the centre line of each building, where would you end up?",
  "164_2/167_2": "How many steps up the Louvre staircase might you climb before you could see the ground outside?",
  "166_1/166_2": "If each window lit a separate room, where would you expect to find the partitions on the plan?",
  "166_1/167_1": "Which windows would still stand out if you were too far away to see any of the ornament?",
  "166_1/263_1": "How would you fit a level floor between the two buildings in Lyon?",
  "166_2/166_3": "What difference would a few steps make to someone trying to see over the heads of a crowd?",
  "178_1/179_2": "What could a printmaker use in place of the blue line along the woman’s neckline?",
  "179_1/179_2": "When does a line that describes a wave start to look like a fold of cloth?",
  "186_1/186_2": "How far can you follow the outline of Daphne’s arm before it becomes a branch?",
  "188_1/188_2": "Do the dark lines of lead follow the plants or divide them?",
  "191_1/191_2": "What clues to the tilt of a head survive when the rest of the figure is gone?",
  "196_1/197_3": "Which crowd would you have more trouble getting through?",
  "197_1/197_2": "How do the weavers separate the fighting from the talking?",
  "198_1/199_3": "Would you start with a ruler to draw the stem of the hyssop, or the letter M?",
  "202_2/203_1": "Where do the animals go when a border has to turn a corner?",
  "208_4/211_3": "How much room does each emperor have for his shoulders?",
  "209_1/209_3": "What has Pan got under his other arm to balance the load on his shoulder?",
  "210_3/210_4": "Which arm would you need to walk round Mercury to see?",
  "211_1/211_2": "Can you see the boy’s face and the sole of his foot at the same time?",
  "214_1/214_2": "Which of these broken arches could you finish with a pencil?",
  "214_2/217_1": "How much shadow does it take to turn an opening into a doorway?",
  "214_3/215_2": "Could the strokes that describe a tree trunk serve just as well for a bundle of stalks?",
  "214_3/42_6": "Where is the one person in the kitchen who might still be hungry?",
  "217_2/217_3": "Which tomb could you walk all the way round?",
  "219_3/221_2": "Would the spectacles tell you as much about a profession as the doctor’s stick?",
  "221_3/221_5": "Where could Galizia fit her name on a sword without losing it in the glint of the blade?"
}
Object.assign(comparisonNotes,openingQuestions)

function comparisonNote(left,right){
 if(left===right)return ''
 const [a,b]=[left,right].sort()
 const note=essayComparisons[a+'/'+b]?.[0] || comparisonNotes[a+'/'+b] || studyPrompt(a,b)
 if(note)return note
 const tie=library.ties.find(t=>t.pics?.length===2&&t.pics.includes(a)&&t.pics.includes(b)&&t.text)
 return tie?.text || ''
}

// Short readings linked from the body of an essay. Keys are independent of
// display order. The first paragraph sits above the pictures. The essay
// links are derived from the ~ markers so that section numbers can change.
const essayComparisons = {
  "334_1/343_1": [
    "The two halves of Augustine’s cloak hang apart. A little figure near the hem has gone down almost to his shoe. Another, higher up, is in danger of disappearing under a hand.",
    "On the back of the English vestment the widest scene spreads across the shoulders. It has a better chance of staying in view than the little figures on the front of Augustine’s cloak, where even a pair of hands joined in prayer can interrupt the story."
  ],
  "343_2/345_1": [
    "How many people can you fit into the fork of a branch?",
    "On the red vestment the stems curl out from the middle to make room for two sitters at a time. Try following the same route up the page of Sibylla’s book. A large friar stands squarely in the way. The family has had to grow round him."
  ],
  "2_10/79_1": [
    "Nicola’s Mary has stretched her legs out along the marble. A ridge of cloth runs such a long way towards her feet that you might miss the bend at the knee. Giotto needs very little of that line. A patch of light in the dark blue brings a knee straight towards us."
  ],
  "0_1/223_1": [
    "Start with the little red platform under Coppo’s Virgin. One shoe points almost straight out of the picture. There is a good deal of throne still to go beneath the feet of Cimabue’s Mary. You could walk up to it and find yourself face to face with somebody else."
  ],
  "223_1/313_1": [
    "In Margarito’s painting the child sits so squarely in front of his mother that from a distance the two seem to share a single skirt. Coppo settles him on one knee. The other knee stands out under the cloth and suddenly we have a much clearer sense of the lap supporting him."
  ],
  "313_2/314_2": [
    "Hold a book against your chest as Margarito’s Francis does and show somebody the palm of your free hand. Now try to show them a page of the book as well. The second Francis has managed to give us a view of the writing and the wounds in both hands."
  ],
  "0_4/314_1": [
    "Where would a ladder fit? Cimabue has cut away nearly all the space either side of Christ’s body. To bring him down, the Master of Saint Francis needs room for a man above the crossbar and another kneeling at the feet. Even the little rise in the top of the panel comes in handy."
  ],
  "0_4/5_4": [
    "The long curve of Cimabue’s Christ starts at one outstretched hand and swings well clear of the upright. In the Assisi fresco the crossbar is bare. Follow the body down from the head again. At each change of direction there’s somebody there to take the weight."
  ],
  "0_1/0_9": [
    "What has happened to the front legs of the throne?",
    "At the Louvre you can follow a tall, narrow strip of wood beside Mary’s knee almost to the bottom of the picture. In the Santa Trinita painting the seat has acquired a whole ground floor. A little arch at either end just fits a man’s head. The two men in the middle have to share."
  ],
  "223_1/224_1": [
    "Put a strip of paper across the bottom of each painting. The shoes, the footstool and the lettering disappear together. How much of your judgement about the age of either picture depended on the part you’ve just covered?"
  ],
  "229_4/79_2": [
    "The pulpit at Pisa has a whole forest of supports. Pick out the column in the middle, well back from the rim. A similar arrangement in the canopy would have put a column through the altar. Follow the four slender shafts up to see where the builders begin to bridge the gap."
  ],
  "0_9/1_6": [
    "Duccio’s angels kneel at three different heights. Their hands touch solid furniture, yet under the knees of the upper four the gold goes on uninterrupted. Look down at the feet of Cimabue’s angels too. In both paintings the throne has weight and the angels seem to need no floor at all."
  ],
  "1_6/2_10": [
    "In Duccio’s picture you can count the angels by their knees. In Giotto’s you can lose sight of almost a whole person behind a neighbour. Up by Mary’s shoulders a sliver of gold halo may be all that tells us the crowd goes deeper still."
  ],
  "313_1/316_1": [
    "There are two good ways of getting from one picture to the next on the page of the book. Go across the top and you meet two women exemplifying opposite ways of behaving. Go down from Lust and you catch somebody tugging at a man’s clothes.",
    "Try the same two moves at a corner of Margarito’s panel. Which takes you nearer to the woman the whole picture is about?"
  ],
  "194_1/316_2": [
    "In the large round D the bed fits quite snugly against the curve of the letter. Pucelle gives the main business of his Annunciation a building of its own. Enlarge the first letter of the prayer beneath it and you’ll find somebody else taking part on a much smaller scale."
  ],
  "81_1/81_2": [
    "The women at the birth have brought all manner of things into the bedroom. Try finding somewhere for them to put the basin down. At the Presentation a handsome stretch of bare surface is available under the little roof. Even the child passes to one side of it."
  ],
  "79_1/81_1": [
    "Down near the bottom of each scene somebody has to give a baby a bath. In the mosaic there’s room for the women to gather round it. In the marble a bath, a bed and a flock of sheep are all competing for much the same patch of ground."
  ],
  "191_1/193_1": [
    "Eleanor’s fingers still close round something. Look at the space inside the curl. On Marie’s head the surviving clues come at regular intervals, in a line of small holes above the forehead. One missing object has left us the shape of a grip, the other a set of fastenings."
  ],
  "313_1/315_1": [
    "In Margarito’s picture all Christ needs by way of a throne is his mother’s lap. Torriti has given him a seat of his own beside her. He can reach the top of her head quite comfortably from there. Notice which of the two now has to incline the head."
  ],
  "315_1/81_1": [
    "At Mary’s birth her mother has a bed to herself and quite a stretch of wall behind it. Enlarge the little scene directly beneath Torriti’s great throne. By the time Mary comes to die, there’s scarcely space along the length of the bed for all the heads."
  ],
  "194_1/202_1": [
    "Begin where the blue of the Cervera Bible runs out. The olive trees have a firm footing inside the rectangle, yet most of their leaves are flourishing outside it. In Pucelle’s Annunciation a whole human being can kneel inside one of the letters below the picture."
  ],
  "79_1/80_1": [
    "Both sculptors had to find room for a woman in bed and a party of visitors. In Pisa there’s a long, almost unbroken slope from Mary’s shoulder towards her feet. On the Sant’Andrea pulpit, deep pockets of shadow divide one head from the next. Even from the floor of the church those dark intervals help the crowd stand out."
  ],
  "232_3/8_4": [
    "At Orvieto the tree between Adam and Eve makes the couple easy to find. In the square relief it takes a moment to pick out the same tree among so many. By then we may have met Adam and Eve several times. A walk round this garden takes us through successive episodes of their story."
  ],
  "3_1/4_5": [
    "A vase of lilies stands squarely between Gabriel and Mary in Simone and Lippo’s painting. The words pass safely over it. Ambrogio puts a slender column right in the path of the message. Follow it up from the chequered floor until the gold begins to swallow it."
  ],
  "229_2/230_3": [
    "In the Petroni tomb a great weight of cloth has been swept up into a peak. Follow it down to either side of the bed to find the attendants at work. The opening over Guillaume de Braye is scarcely high enough for a man to sit up in."
  ],
  "4_10/4_11": [
    "Join the photographs at the gate. The road that seemed to end in a jumble of houses suddenly has miles to go. Follow a laden animal towards town and the busy street begins to look dependent on the safety of a journey well beyond the walls."
  ],
  "3_1/5_9": [
    "Pietro Lorenzetti has put a very substantial upright across the front of the bed. Run your eye along the bedclothes and you can pick them up again on the far side. Try getting past the narrow shafts on either side of the Annunciation. Even the ground changes under the saints’ feet."
  ],
  "5_10/5_4": [
    "High above the helmets in the Crucifixion, Christ’s arms stretch out along the beam. In the Deposition one arm hangs down into the crowd and a hand comes up to meet it. The timber has carried his weight until now. The people at the foot of the cross must take it from here."
  ],
  "231_2/79_2": [
    "At Pisa you could stay in one place and hear the sermon to the end. Try following the carved story from the same spot. On Saint Cerbone’s shrine the turn comes quite abruptly. The last person in view might have a companion just a few inches away, round the corner."
  ],
  "1_2/319_1": [
    "Both children reach for the pale fabric beside their mother’s cheek. Ugolino brings the two faces so close together that the child barely has to move. Duccio leaves a much wider gap. The little arm stretched across it makes the pull on the veil unmistakable."
  ],
  "319_2/6_12": [
    "Can you make a piece of writing come towards you?",
    "Ugolino turns back the tip of Daniel’s scroll. For a moment the letters disappear and we see the pale back of the sheet. Down in Burgundy the curl has a proper thickness and casts a shadow. Take a step sideways there and the amount of writing you could see would change."
  ],
  "191_1/194_1": [
    "The little shadow along one side of Marie’s nose would move if we carried a lamp past her face. Try imagining the same experiment with Pucelle’s book. The shadow on the paper at the binding would move. Every little shadow under a chin would stay put."
  ],
  "319_1/320_1": [
    "No child to hold, and a book small enough for one hand. What does Daddi’s Mary do with the other? Follow the long fingers down across the ledge. They bring her closer to our side of the picture than anything in Ugolino’s tender little group."
  ],
  "314_1/320_2": [
    "Daddi’s mourners already have their hands full keeping the Virgin upright. At the other end of the cross a pair of arms reaches up towards Christ. In the Deposition somebody has managed to get high enough to put an arm behind his back."
  ],
  "226_1/235_1": [
    "A shoemaker visiting his new altarpiece could have spotted a scene from his own working life. Try finding a tailor at work in the view of the chapel. There’s a limit to how much of the history of a commission you can recover from its name."
  ],
  "316_1/317_1": [
    "How much furniture can you stand on a single ruled line?",
    "The woman with the sloping desk has found room for a chair as well. Follow her floor to the corner and it puts out leaves. Under Judith’s striped canopy the bed occupies almost the entire width of its little compartment. Only the narrowest upright separates a bedroom from the struggle going on next door."
  ],
  "194_1/317_2": [
    "The nun has found an extraordinary crop of penises growing on a tree. The little basket on her arm suggests that she came prepared. But what is she standing on?",
    "Follow the ground beneath her feet to the left. It turns a corner and runs straight up the side of the writing. On the facing pages of Jeanne’s prayer book the people below the text have much more parchment to themselves. Try finding a floor under them."
  ],
  "1_10/225_3": [
    "Just under the donkey’s head in the prayer book a second, much smaller procession keeps pace with the first. The eye keeps dropping down to see how far the little figures have got. Duccio gives us the pace of the journey in a single stride, with a clear stretch of road between the feet of the man walking beside the donkey."
  ],
  "225_1/226_1": [
    "Follow the narrow painted band between the upper and lower rows of scenes in St Michael’s Chapel. Take it as far as the corner and there’s still painting to go. In the shoemakers’ altarpiece a journey along the same line runs straight into a pair of standing saints."
  ],
  "194_1/318_1": [
    "Cover the blue around the three dead men, leaving only a sliver between their limbs. Even that little bit of colour separates one thin leg from the next. In Pucelle’s crowd at the Arrest it takes some unravelling to work out whose arm is whose."
  ],
  "317_1/318_1": [
    "The woman’s chair shares a strip of parchment with a plant. In Bonne’s prayer book the narrow border offers perches for birds. Enlarge one of the corners. Which way up would you have to hold the book to make a comfortable floor for everybody?"
  ],
  "236_1/8_7": [
    "In the damaged stone a man’s heel comes up and his weight goes forward. Enough survives to suggest the beginning of a blow. Look at the two men flanking Christ in Ghiberti’s panel. Which of them could supply the missing half of that action?"
  ],
  "230_3/234_3": [
    "Petroni lies behind curtains that could, in principle, be drawn. Now try drawing the archbishop’s curtains. The twisted columns in front of the bed would remain, dividing up our view of the sleeper however far apart the attendants pulled the cloth."
  ],
  "321_1/322_1": [
    "In Paradise your eye can move from face to face for quite a while before arriving at the throne. Start instead with the Christ on the altar. Follow his arms outwards to the two kneeling men. A very small audience has business with him today."
  ],
  "320_2/322_2": [
    "How close can Mary Magdalene get to Christ’s feet?",
    "In Daddi’s picture she has to reach a long way up the bare wood. The two groups on either side seem almost within touching distance of her. Nardo leaves Mary Magdalene a great deal more room. Tucked under the feet, she can get both arms round the cross and still have nobody else to hold."
  ],
  "320_1/321_1": [
    "The pale pages in Daddi’s painting stand out against a dark cloak. You can pick out the reader from across the room. Move close to the Strozzi altarpiece and look for the moment just before the book becomes his. Two people still have a hand in the transaction."
  ],
  "315_1/321_2": [
    "How far would you have to move to see the end of Mary’s story?",
    "The Florence photograph shows us a mother with a small child. The deathbed is round the back of that great marble structure. In Rome you can take in two scenes from one spot. Find the bed below the blue circle, then look up to see who is putting the crown on Mary’s head."
  ],
  "236_3/237_1": [
    "At Tarragona a slim shaft of stone separates one man from the next. At Poblet the shoulders come so close together that a single projecting elbow takes up a neighbour’s space. One arrangement invites us to pause at each figure, the other to follow the line of people."
  ],
  "241_1/246_1": [
    "Watch the seams. In the painted opening they fall between little compartments of much the same size. At St Wolfgang the two outer rows of pictures could swing across a whole company of carved figures. Imagine the sudden change of light on the faces inside."
  ],
  "241_3/43_1": [
    "Dürer’s mouse has a dangerous stretch of ground to cross under Adam’s foot. In Bertram’s crowded company there’s an easier way of keeping animals out of one another’s way. Follow the creatures up the gold beside the Creator, from the four-legged animals to the birds."
  ],
  "142_2/191_1": [
    "Marie looks almost straight out at us. We can stop in front of her and return her gaze. The mourner turns so far to one side that our attention strays past the edge of the photograph, towards the rest of a procession we can no longer see."
  ],
  "226_2/227_2": [
    "The man with the white beard is finding it hard to get out of Hell. Christ has reached in to help him. Behind him a second man’s hand has appeared beside his hip. At this rate he may be pushed out before he can be pulled clear.",
    "At the shoemaker’s bench in Bassa’s panel a hand extended for treatment has attracted quite a crowd. There’s a useful way of telling the two rescues apart even from a distance. Nobody in the shop is leaning far enough forward to fall over."
  ],
  "6_13/6_16": [
    "A curled lock at Jeremiah’s temple casts quite as sharp a shadow as a crease in Daniel’s cheek. Cover Daniel’s beard for a moment. How much of the age you’d give him depends on those few dark strokes beside the nose?"
  ],
  "142_1/6_14": [
    "The angel’s hand has gone right up to the eye. Follow the edge of the blue lining back to the elbow. The mourner has brought a hand only as far as the chest, drawing up a great swathe of cloth on the way."
  ],
  "328_1/6_11": [
    "In the gaps between the spokes of Catherine’s wheel the photograph goes quite dark. Now follow the bottom edge of David’s scroll. Which parts of these delicate pieces of carving could a sculptor safely leave standing clear of the body?"
  ],
  "318_1/328_2": [
    "Look for the palest knee on the two pages of Bonne’s prayer book. On one side a rider has to get his leg over a horse. On the other, the bones are remarkably close to the surface.",
    "Philip’s knee is buried in a generous quantity of cloth. A few grey strokes describe the bend of the leg through all that material."
  ],
  "324_1/82_2": [
    "In the refectory you can get from the supper table to the very top of the tree without losing sight of the diners. A visitor to the choir must keep part of the story in mind while turning round. The photograph leaves an entire wall behind us."
  ],
  "227_3/228_1": [
    "In the Virgin of the Angels the edge of the step is clear just below the hem of Mary’s skirt. At Tobed two little groups kneel against the patterned cloth. The space one painter leaves between Mary and us is large enough, in the other picture, to admit a royal family."
  ],
  "190_1/79_2": [
    "The woman beside the pulpit gives us a measure of the gaps between its supporting columns. Look down Westminster Hall and you can see a visitor at the far end without a single post in the way. The ingenuity of that enormous roof is easiest to appreciate at eye level."
  ],
  "323_1/82_2": [
    "The white cloth in the refectory runs almost from window to window. In the Migliorati Chapel a long band of roundels passes beneath the stories. Follow it as far as the corner. The best place to see what it does for the room is where the pictures run out."
  ],
  "322_2/323_2": [
    "It’s possible to lose sight of Nardo’s upright in the red of Mary Magdalene’s clothes. In Gerini’s narrow panel a length of wood continues below Christ’s feet. Follow it right down to the little patch of ground between the kneeling members of the family."
  ],
  "1_9/325_1": [
    "Has Gabriel come indoors yet?",
    "Duccio gives him an arch of much the same size as Mary’s and a column of his own to pass. Look down at the little pot of lilies between them. In Broederlam’s picture the pot has come outside. It stands on the same patch of ground as the kneeling visitor, just below the corner of a fine tiled floor."
  ],
  "1_10/325_2": [
    "In Duccio’s picture the man leading the donkey has nearly walked out of sight. Broederlam lets us follow the winding road up the steep ground behind the travellers. One picture draws us on towards the edge, the other shows us how easily a bend in the road could hide anyone in pursuit."
  ],
  "321_1/330_1": [
    "There’s an excellent view of Richard’s three sponsors. They’ve stood up in a line behind him. To find the people making introductions in the Strozzi altarpiece, look just behind the shoulders of the kneeling men. A hand can make a very discreet recommendation."
  ],
  "318_1/330_2": [
    "How large does a coat of arms have to be before you notice it?",
    "At the foot of Bonne’s pages the little shields are scarcely larger than some of the decorations growing out of the border. On the outside of the diptych the shield has a whole panel to itself. The king and the owner of the prayer book both have ways of putting in an appearance without showing their faces."
  ],
  "323_2/326_1": [
    "Gerini gives the Father a wooden crossbar to hold. In the round picture the wood has gone. Find the fingers coming round the side of Christ’s body. It’s quite a jolt to realise how little is keeping him upright."
  ],
  "326_1/6_16": [
    "Which of the two faces would change most if the sun came out?",
    "A ridge under Jeremiah’s eye can throw a shadow. A painter can strengthen it with a stroke of colour. The two trades met here. Malouel worked on the colour of the figures at Champmol. On the round panel attributed to him even the brightest ridge of a nose has to be made in paint."
  ],
  "8_5/8_8": [
    "The four lobes of the competition panel fit surprisingly snugly round a hilltop, an angel and the people waiting below. When Ghiberti returned to Abraham he had a square to fill. Find the raised arm again. Most of the space now belongs to quite a different day in Abraham’s life."
  ],
  "10_5/8_4": [
    "The illustration of Masaccio’s fresco shows Adam leaving Eden twice. The fingers cover his face in exactly the same way on both occasions. Even the gap between his feet is identical.",
    "These are two photographs of a single scene. The little cluster of leaves that appears in one and vanishes from the other is a clue to what has happened to the painting.",
    "In the replica of Ghiberti’s panel we have only one photograph and quite a number of Adams. One lies fast asleep while another is already on his way out of the garden."
  ],
  "1_3/243_2": [
    "Conrad’s child has a pillow and a large expanse of red bedclothes almost to himself. Duccio puts a long bolster of red under his mother. Look just below her bed. There’s room down there for a second baby, and a second look at the same child."
  ],
  "327_1/329_2": [
    "Find the cross in the street. Several long pieces of wood run past the heads of men who might be carrying it. Only when one comes down on the shoulder of the man in blue can we be sure.",
    "In the Saint Denis panel the crossbar stands clear against the gold. There’s another piece of wood just beyond it. Look at the man with both hands above his head."
  ],
  "329_2/83_2": [
    "From somewhere high up in the street you can see over the shoulders of the crowd almost to the foot of the ladder. At the New Year feast you can inspect the plates on the duke’s table. Look up a little further. How many of the people beyond the table are woven into the furnishings?"
  ],
  "15_4/15_6": [
    "Start with the raised hand of each commander and try to follow an order travelling through the ranks. A useful clue is the angle of the nearest lances. You can get a very good impression of what the riders are about to do without knowing which incident happened first."
  ],
  "142_1/142_2": [
    "One mourner has turned far enough to show us the shape of his skull. With the other even finding an ear is a struggle. The hood closes so tightly round his face that the smallest turn of the head would disturb the folds across his chest."
  ],
  "142_1/142_3": [
    "One mourner could pass bead after bead through his fingers with scarcely a change in his outline. The other has lifted a hand to his chest, gathering up a great fold of cloth with it. The sculptor has given a passing gesture of grief the same permanence as a prayer repeated many times."
  ],
  "188_3/189_2": [
    "A pattern can afford to lose half a flower. In the glass at Rouen an interruption at the edge gives us a fair idea of how the design might continue. Try making the same economy with the head of a saint as the stonework closes in at York."
  ],
  "51_1/83_2": [
    "There are plenty of people in blue at the feast and no shortage of gold in the procession. Watch who gets to stay seated while other people approach. For the eldest of the three kings even standing up would put him at a disadvantage. He has come to see a baby."
  ],
  "226_1/331_2": [
    "Who gets the tallest room in the house?",
    "At Vic a cross towers above the two wings. Look lower down and you can see the heads of standing figures almost knocking against the floors above them. In the shoemakers’ picture the two saints in the middle have gained an entire extra storey. Follow the lines of the neighbouring roofs to see how it was done."
  ],
  "1_1/331_1": [
    "The net hanging over the side of Duccio’s boat goes on well below the water. Follow the fine lines down to the fish. In Borrassà’s picture the water is transparent enough for a much more urgent purpose. We can see rather a lot of Peter beneath it."
  ],
  "323_2/327_1": [
    "It would be quite a climb from the little kneeling figures at the foot of Gerini’s picture to the outstretched hands of the Father. In the Saint Denis altarpiece the Father is further away still. Only his head and shoulders clear the cross.",
    "There’s a more promising way of getting close to Christ in the same picture. Look through the prison bars at the bishop’s face. The man in blue and gold bending down to give him communion is Christ again, close enough to put the wafer into his mouth."
  ],
  "326_1/327_1": [
    "In the round Pietà the fall of Christ’s head brings his face close to Mary’s. See how nearly the line of her nose continues the slope of his forehead. Face after face surrounds the cross in the Saint Denis panel. Which one comes anywhere near as close?"
  ],
  "239_1/6_14": [
    "The angel has managed to tuck an elbow in among the feathers. Oller’s mourner has a whole length of cloth hanging from his raised arm. Lower the hand from the cheek and imagine what would happen to that long straight edge."
  ],
  "237_1/239_1": [
    "The mourner’s hand pressed to his cheek looks like a private gesture in a photograph of him alone. Beside the crowded row from Poblet the projecting elbow takes on a purpose. Even from a distance, before we could make out a face, a break in the line of cloaks would draw our eye to one man’s grief."
  ],
  "233_2/238_2": [
    "In the Burial the stone edge of the tomb runs straight across the curves of the frame. The men have to bend over it to lower the body. On the Barcelona relief even the dragon’s long body has been made to accommodate the curve beneath the horse."
  ],
  "43_38/43_39": [
    "A lute makes an excellent sitter. It will keep the end of its neck in exactly the same place for as long as the draughtsman needs. Now look at the other apparatus. What would a single turn of the sitter’s head do to the position of his nose on the drawing?"
  ],
  "10_7/11_1": [
    "A visitor to San Marco might step over a low sill and come straight between Gabriel and Mary. Masaccio gives us two people already kneeling on the threshold. Peer past them and up into the vault. How far back would you have to go to stand directly beneath the cross?"
  ],
  "10_7/15_1": [
    "We have a remarkably good view of the underside of Hawkwood’s monument. Judging by the horse, we’ve then been allowed to climb to a much better seat. In the Trinity look at the kneeling donors and then up at the ceiling. Have we moved?"
  ],
  "12_3/13_5": [
    "Where can you still see the dark background through the women’s headdresses? Try following the edge of Rogier’s veil from its lowest point on the left up towards the sitter’s temple.",
    "A little way above her shoulder the cloth doubles back on itself. One thickness gives us a good view of the dark dress beneath. Two thicknesses leave a paler triangle. It would be quite possible to draw the fold without drawing a line.",
    "Van Eyck has packed a prodigious length of linen into the short journey across Margareta’s forehead. Above her eyebrows the tiny turns come so close together that the edge looks almost solid. Rogier lets us see through two layers of cloth. Van Eyck shows us how quickly the folds can shut out the light."
  ],
  "229_4/240_2": [
    "A little outbreak of carved foliage tells us exactly where a shaft ends and an arch begins in Arnolfo’s canopy. Try finding the equivalent point in the merchant hall. Follow a single ridge up the twisted column. How far into the ceiling have you got before you think of stopping?"
  ],
  "242_1/243_2": [
    "In Conrad’s painting the child and his mother have only to turn their heads to see each other. Francke puts a surprising distance between them. Follow the thin rays crossing the gap. The baby lying on the ground seems quite capable of lighting up a face."
  ],
  "242_4/248_1": [
    "One man has sat down on the edge of his open tomb. The other is in the awkward business of getting a leg over it. Consider the view of a guard waking up on the ground. How much of either event could he see past the great slab of stone?"
  ],
  "242_1/82_1": [
    "A single upturned hand in Taddeo’s hillside scene makes an excellent screen against the glare. The sheep below go on lying comfortably in the dark. In Francke’s Adoration the shepherds are a long climb away. Follow the smaller of the two scrolls to find them."
  ],
  "48_1/48_2": [
    "A length of fabric slips over the near edge of the goldsmith’s counter. The fly beneath the Carthusian has settled on a ledge just as close to us. For a moment it’s hard to decide whether the insect is in the man’s room or on the surface of his portrait."
  ],
  "144_1/47_2": [
    "The Mérode visitors have got as far as the open door. The abbot has made it right into the meadow. Follow the curve of his black cloak down to the grass and along towards Elizabeth. The tip of his staff marks a boundary almost as neatly as the doorpost."
  ],
  "203_2/204_2": [
    "Follow one of the long blue rectangles out towards the rim of the plate. It comes to a very definite stop. In the cloth try following a band of pale ornament past the central flower. Given another width of cloth, could you tell the weaver where the next flower should go?"
  ],
  "13_5/19_8": [
    "What keeps a face in place when the background all but disappears?",
    "Rogier spreads the two ends of a veil wide over dark shoulders. Bring the image down to the size of a postage stamp and that pale triangle is still there. With Maria Portinari it’s the light fur round the neck of her dress that survives. Try finding the outer edge of her headdress now."
  ],
  "47_1/50_1": [
    "Campin gives us a white ridge above a brow and a succession of deep folds beneath a chin. Massys gets the widest part of the headdress well clear of the woman’s shoulders. Cover both faces. Which folds could you reproduce with a single piece of linen?"
  ],
  "144_1/144_2": [
    "A hand almost fills the narrow gap between the two women in the Visitation. At the Nativity the fingers reaching down towards the baby hang loose, just short of a grasp. A strip of daylight between hand and skin can make all the difference between an eager greeting and a moment of hesitation."
  ],
  "144_1/147_1": [
    "Daret’s bright cloak trails across the grass almost to the abbot’s feet. In the little scene from the Sforza Hours the red train sweeps the other way, towards the edge of the page. The person whose hands could be closest to it is the reader."
  ],
  "331_1/332_1": [
    "Put a finger over the dragon. The pull on the reins and the turn of the white horse’s head will still tell you something has gone badly wrong. In the fishing scene the men in the boats are pulling too. How soon do you notice the man who’s gone over the side?"
  ],
  "327_1/332_2": [
    "A man has gone down on one knee beside Lucy’s feet. His bare back curves over a pair of bellows. On the other side of the saint a second man bends down into much the same position over a pot.",
    "Bellechose’s executioner has both hands above his head. It takes a moment to notice the dark blade against the gold. His elbows tell us quite enough about the weight of it.",
    "The man with the blade has to choose his moment. The men at the two little fires will have to keep them going for as long as it takes."
  ],
  "244_2/248_3": [
    "At Sterzing the oldest king lifts the child’s hand to his lips. In Lochner’s painting the kneeling king has pressed his own hands together and the baby raises a hand in blessing. One painter lets us see how small that hand is in a grown man’s grasp. The other shows us a king kneeling to receive its blessing."
  ],
  "14_1/248_1": [
    "In the Wurzach Resurrection the guards have folded themselves up in the grass, each man apparently asleep in a world of his own. In Piero’s painting one sleepy head seems perilously close to borrowing the leg of the one person who is wide awake."
  ],
  "14_4/14_7": [
    "What’s keeping that small white shape in the air?",
    "In the altarpiece a fine line comes down from the shell to the egg. In the Baptism a pair of wings holds the dove level. Now look lower, just above Christ’s hair. For an instant the Baptist’s shallow dish seems to be balancing there too. Follow the arm back from the wrist to break the spell."
  ],
  "51_1/61_1": [
    "The little prince has come as far as the edge of Mary’s cloak. How much further can he go? Gentile’s elderly king has been obliged to get down on his knees, but once there he can bring his head right up to the child’s foot."
  ],
  "244_2/51_1": [
    "Begin with the bald head of Gentile’s oldest king and follow the light along his back. Nearly every inch of his coat catches it. In Cologne, where the whole sky seems to have turned to gold, the red of a kneeling visitor’s gown makes an excellent foil for the pattern on it."
  ],
  "244_2/245_3": [
    "The Queen of Sheba supports the foot of the vessel on one palm and steadies the bowl with her other hand. Solomon reaches out. In another moment the gift could change hands. In Lochner’s painting the king still carries the weight of the offering. The child turns away from the glittering cup to bless the visitor who kneels empty-handed."
  ],
  "140_3/245_1": [
    "At the lake Peter’s head is so low beside the boat that it takes a moment to find him. At the washing of the feet it’s Christ who kneels, and Peter’s heel in a shallow basin occupies a place of honour at the table. The reversal makes Peter’s startled gesture easier to understand."
  ],
  "188_1/192_1": [
    "Enlarge a flower in one of the bottom corners of the alabaster. A point of gold marks the end of a dark stem. In the window at Rouen the pale glass around the little yellow flowers lets daylight through. Which blossoms would show up best by candlelight after dark?"
  ],
  "192_3/79_1": [
    "The woman seated below the tomb in the Nottingham carving has only to raise a hand to touch its rim. That long slope gives her a corner of the alabaster almost entirely to herself.",
    "Try finding as much room for the women bathing the baby on Nicola’s pulpit. One has tucked her feet under her skirts. A whole flock of sheep is pressing in behind her."
  ],
  "12_2/333_1": [
    "In the upper row at Ghent, to the left of Mary, an angel at the front of the choir has an excellent view of the music. The singer right at the back must know a good deal of it by heart.",
    "Dalmau has divided his choir between two windows. There’s a practical difficulty here. Even if everyone can see the notes, how can the two groups see one another past that enormous throne?"
  ],
  "227_3/333_1": [
    "A kneeling man in a crown has raised his hands towards the child in the Virgin of Tobed. Even the tips of his fingers fall some way short of the little boy’s toes.",
    "In Barcelona the child stretches an arm towards one of the men in red. The councillor seems almost within touching distance. A crown counts for surprisingly little beside the advantage of being painted on much the same scale as Mary."
  ],
  "13_1/16_8": [
    "Two hands hang within inches of one another in Rogier’s picture. Christ’s fingers point down towards his mother’s wrist. Both are being carried and neither can help the other.",
    "Mantegna has laid the hands out on the sheet. Follow the creases towards the mourners. The hand nearest the face of the weeping woman is her own, busy with a cloth."
  ],
  "153_1/155_1": [
    "Pale curtains part to give us a view of Charles. There’s a little room to spare on either side of his elbows, as though we were looking through a window at a man seated some way inside.",
    "The edges of Francis’s portrait cut through the great satin sleeves, leaving us to supply the rest of their width. Charles holds our attention from behind his curtains. Francis seems to need more room than the frame can give him."
  ],
  "48_1/48_3": [
    "Joseph has left his footwear just inside the entrance. We could step over the sill, skirt the shoes and find ourselves standing very close to the baby.",
    "A loop of red fabric hangs over the edge of the goldsmith’s counter. We could reach out and take it. To get any nearer to the man with the scales we’d have to find the way into his shop."
  ],
  "16_2/16_7": [
    "Someone has gone to sleep in a particularly dangerous place. A bare foot dangles over the little sleeper at the base of the wine vat. A few inches lower and the heel would land squarely on the child’s back.",
    "In the garden the three sleepers seem to have a comfortable patch of brown earth to themselves. Follow its edge round to the right. A whole party of men is coming down the path."
  ],
  "16_7/21_1": [
    "There’s a patch of almost untouched paper just above the bird spreading its wings in Bosch’s tree. Follow a wingtip into it. At what point does the last feather end?",
    "High on the left above Mantegna’s drinkers, a man’s curls stand out against an equally pale sky. Follow the edge of his hair down to his shoulder. It’s quite a surprise to get there and find the long smooth curve drawn with so little ink."
  ],
  "341_1/344_1": [
    "Bianchini’s letter has been folded twice across its width. Even at a distance you can see the change of light at each crease. It takes considerably more effort to make out the writing.",
    "The strip bearing Maria’s name has undergone some much more ambitious gymnastics. Yet along the stretch just above her head the letters stand up as neatly as if they’d been ruled into the page."
  ],
  "344_2/345_1": [
    "There’s more room for writing in Maria’s book than you might think. Having reached the foot of the second column, a reader can still follow a line of lettering down into the leaves.",
    "In Sibylla’s tree two people on the same branch share what looks like a single winding strip. Follow it to the left. A figure has slipped an arm over it, as casually as you might lean on a gate."
  ],
  "172_1/173_1": [
    "One of the baby’s feet in Luca’s relief is planted on the sill. Find the other one. His mother has slipped a hand under it, making up the difference in height between his straight leg and his bent one.",
    "Andrea has laid his baby down. With both hands free, Mary can put her palms together. Just above her head another pair of hands has opened wide."
  ],
  "234_2/247_3": [
    "In the little wooden group the child has managed to swing one leg across his mother’s wrist. She has spread the fingers of her other hand against his chest. He looks quite capable of wriggling free.",
    "The marble child in Pisa has his legs together. His mother can hold him with one hand round the knees and leave him to get on with investigating the rose."
  ],
  "13_4/19_1": [
    "Over on the far left at Beaune the entrance to heaven is easy to miss. A little patch of gold lights up the arch. The people going in are still naked.",
    "Memling gives the arrivals a flight of steps and angels who help them into clothes. We can follow the passage into heaven almost a step at a time, from the first bare foot on the stairs to the splendidly dressed figures at the door."
  ],
  "333_1/334_1": [
    "Take the mitres off Huguet’s bishops and it would still be possible to pick out Augustine. The two men on either side of him have obligingly raised their arms to make an arch over his head.",
    "In Dalmau’s picture the men in red have their hands at much the same height. Follow the line of their fingertips across the gap between the two groups. It takes you straight to the child."
  ],
  "332_1/334_2": [
    "It’s a long way from the tip of Saint George’s lance to the spectators leaning over the battlements. Martorell has given them the best seats in the house. Even the princess is some distance from the dragon’s teeth.",
    "At Huguet’s stable a little audience has secured a place directly behind the kings. Look under the roof between Mary and the crowned visitors. Two animals have got their noses over the barrier."
  ],
  "146_2/20_4": [
    "High on a ridge beside Christ’s head three people are coming round the bend. At the scale of Simon Bening’s page there’s barely room to give them legs.",
    "Hugo van der Goes can show us what happens when the shepherds actually arrive. A man still on his feet peers over the shoulders of those already down on their knees. Hugo stood surety for Simon’s father Alexander. Whether Simon ever saw this particular crowd is another matter."
  ],
  "194_1/196_1": [
    "There’s quite a queue to get into paradise. Marmion lets us look over the heads of the women at the gate, only to find Christ himself blocking our view. We get a much better idea of the building through its windows.",
    "On Pucelle’s right-hand page the wall facing us has conveniently gone missing. We can look straight into Mary’s room while Gabriel is still at the door."
  ],
  "335_2/337_1": [
    "What would be the least comfortable feature of either seat?",
    "The saint has some alarmingly sharp architecture close to his ears. Tura’s muse might manage quite well if she kept perfectly still. It’s the thought of leaning back that makes you look again at the mouths of the fish."
  ],
  "11_1/17_18": [
    "How long has Mary got before she has to take a step backwards?",
    "The white lines across Botticelli’s red floor make it tempting to measure the distance. Mary’s head is retreating in one direction while her hand is still reaching out in the other. At San Marco a little wooden seat takes her weight. Fra Angelico can let the conversation last as long as he likes."
  ],
  "48_2/63_1": [
    "There’s a small surprise in the dark behind Antonello’s young man. His black cap all but disappears. For a moment the only way to follow its lower edge is to trace the line of red hair across his forehead.",
    "Petrus Christus puts a patch of brilliant red behind the Carthusian’s head. You can follow the outline of his skull right round to the point where his raised hood takes over."
  ],
  "158_3/158_4": [
    "The kneeling knight has room to keep his back straight. His hands meet well above his belt. In the panel of the fishermen a great curve of brown cloth occupies much the same place.",
    "Follow it down to the old man’s head. He has bowed so low that to find his hands in prayer you have to look almost at floor level."
  ],
  "206_3/207_1": [
    "It looks as though Faith could tap her toes on the round step below her throne. One foot is already half over the edge.",
    "The two crossbowmen bending double at the foot of Sebastian’s tree need every inch of their foothold. Watch what happens to the angle of their legs as they haul upwards against the resistance of the bows."
  ],
  "337_1/338_1": [
    "Venus has some very lively company in April. Down among the long skirts and elaborate sleeves a pair of rabbits have found a patch of grass to themselves.",
    "Tura’s muse also has animals at her feet. Follow the sides of her throne upwards and the creatures get steadily more outlandish. It takes a moment to see that the two great fish above her head belong to the furniture."
  ],
  "332_2/338_2": [
    "Lucy is surrounded by sharp little sticks. Martorell has laid a bundle of them at her feet and a man has bent down to attend to the fire.",
    "Cossa gives her a single slender stalk with an eye at the tip of each branch. Lucy still has both her own eyes. The strange little sprig identifies her as surely as a whole scene of martyrdom."
  ],
  "17_5/22_4": [
    "One advantage of arriving late at Botticelli’s gathering is that the people in front have knelt down. Look over the broad back of the man in red. There’s a clear view all the way to the child.",
    "Leonardo’s late arrivals have a better idea. Some have climbed the stairs of the ruined building and can look down on the entire company."
  ],
  "135_1/66_7": [
    "Schongauer’s demons have carried Anthony high enough for a fall to finish him off. A strip of empty sky separates the whole snarling bundle from the rocks below.",
    "On the right wing at Isenheim he’s down among their feet. Look for the blue of his robe. There’s scarcely a scrap of it that something hasn’t landed on."
  ],
  "333_1/335_1": [
    "Five men have come to see the child in Dalmau’s painting. For a party of that size they’ve left a surprisingly clear path up the middle. You could walk straight in.",
    "Try taking a few steps forward in Bermejo’s picture. The donor has found a safe place to kneel beside Michael’s leg. The rest of the ground is largely occupied by the devil."
  ],
  "332_1/335_1": [
    "Imagine carrying a candle past the two monsters. Martorell built up the surface of the dragon’s skin. Its little projections could catch the light in turn as you walked by.",
    "Bermejo’s devil has a wonderfully uneven hide too. The gleams on it would stay put. The painter has already decided where the light will fall."
  ],
  "22_7/23_1": [
    "The angel on the far left of the Baptism has turned so far round that we see the back of his head and the tip of his nose at once. Try following his gaze. It leads straight to Christ.",
    "Leonardo’s Ginevra has turned her back on a landscape. Her eyes make a longer journey, past the front of the picture and out into the room."
  ],
  "202_1/203_1": [
    "Start at the foot of one of the olive trees in the Cervera Bible. Its roots are inside the blue rectangle, its upper branches well out into the parchment. Even the leaves have room to spread.",
    "The lions in the silk live in a more crowded garden. Follow a dark stem past the nearest pair and you’ll find it helps to enclose another little world exactly like theirs."
  ],
  "206_2/23_2": [
    "Verrocchio’s David has put his hand on his hip. There’s a neat triangle of daylight between his arm and his side. He can afford to leave himself exposed. The fight is over.",
    "Among Pollaiuolo’s fighters any such opening is an invitation. Follow the bent arms from shoulder to fist and see how often another man has already got a weapon or a limb into the gap."
  ],
  "207_2/208_3": [
    "There’s a long stretch of open country between the woman’s chin and the top of her dress. A fine necklace crosses it at an angle.",
    "The emperor’s beard almost reaches his collar. Build up the clothes a little further and his head would be nestled in them as snugly as it sits inside the ring of letters."
  ],
  "208_4/62_1": [
    "Mehmed’s turban fits beautifully under Bellini’s arch. At the bottom the embroidered hanging cuts across his chest so neatly that you could imagine him standing just behind it.",
    "The medal gives him something more precarious to stand on. A single curved edge runs from the front of his gown to the back of his shoulder, clear of the surrounding letters."
  ],
  "343_2/345_2": [
    "The animals at Francis’s feet have competition for his attention. Up among the fruit are small faces framed by coloured wings.",
    "On the embroidered vestment the larger figures have much of the gold to themselves. The best place to look for little wings is in the awkward spaces where the patterns enclosing two neighbours meet."
  ],
  "246_2/249_2": [
    "At Blaubeuren you could draw a fairly straight line down from the head of each saint to a little platform. Even the folds of gold cloth seem to come to rest on its edge.",
    "Try that with the kneeling Virgin at St Wolfgang. Her cloak spills well beyond the place where you’d expect to find her knees. Small figures have had to get underneath it."
  ],
  "246_3/43_13": [
    "Jerome and Augustine have both acquired some rather alarming company. Dürer’s lion has settled down for a snooze by the door. A visitor would have to step over him to disturb the scholar at his desk.",
    "Pacher’s devil is already close enough to turn the page. He’s even had the courtesy to hold the book at the right angle."
  ],
  "338_2/339_1": [
    "A narrow glimpse of daylight will tell you how high up you are. Look between the legs of the great platform in the Portuense Altarpiece. There’s a stretch of water in the distance, well below the hems of the women’s skirts.",
    "Cossa’s Lucy could be at almost any height. Her gold background comes right down to her lap. For a sense of scale we have to go by the familiar size of a hand, or an eye."
  ],
  "336_1/339_2": [
    "Ercole’s crosses are still visible high on the hill. Between them and the body on Mary’s knees lies a whole company of people, already small enough to lose their faces.",
    "Gallego’s cross is so close that its upright disappears behind Mary’s shoulder. You could almost reach up from where she sits and put a hand against the wood."
  ],
  "17_12/17_13": [
    "Look for a flower that’s still on its travels. Over Botticelli’s sea it’s easy to find one. The roses are well spaced out against the water and the wind is blowing straight towards the shore.",
    "In the orange grove flowers spill from the lips of Chloris and reappear on Flora’s dress. In Ovid’s telling Flora was once Chloris. The roses over the sea show us which way the wind blows. Here a trail of flowers lets us follow a woman’s transformation."
  ],
  "10_3/24_1": [
    "Peter takes directions remarkably well. In Masaccio’s fresco he points the way Christ points, and sure enough there he is again, down by the water with a fish.",
    "Perugino brings him to his knees to receive the keys. This time it’s our eyes that get sent off into the distance, along the joints of the paving to the open door of the great building."
  ],
  "24_2/28_2": [
    "The priest has a very good view of the ring. How much help does he give us?",
    "Perugino sets him squarely behind the couple’s hands, his beard hanging almost straight down between them. Raphael tips the old man’s head to one side. You can follow the slant of his nose straight to the finger Joseph is aiming for."
  ],
  "145_1/145_2": [
    "These are two faces of the same flag. Start with the easy match, the long curling tail that follows the taper of the cloth. Then try the Maiden’s outstretched hand.",
    "Even a small shift here would matter. A fingertip against dark cloth is easy to pick out. Against the gold of the lion’s head it could disappear."
  ],
  "45_1/55_1": [
    "In Filippo’s picture a smiling angel has insinuated himself between the child and the bottom of the window. The country beyond seems to begin just over his shoulder.",
    "Filippino makes us look past a stone sill and between columns for a glimpse of the neighbourhood. His child has something much nearer at hand to occupy him, an open book."
  ],
  "346_1/348_1": [
    "If you were in a hurry to find a name, the biggest letters on the Paris page might send you astray. Look below the man’s name at the foot of the illustration for the smaller red letters identifying Yolande Bonhomme.",
    "In the Augsburg book the printer’s name is tucked into the closing lines of a paragraph. In both books the people who put the words into print are surprisingly easy to overlook, even on the page where they take credit for the work."
  ],
  "344_1/346_1": [
    "How would you sign your work if you had to fit your name in after everything else was finished?",
    "Anna Rügerin’s name takes its turn in a line of closely packed print. In the manuscript the little face at the foot of the page gives the game away. Follow the pale strip that curls round it to find what Maria has to say for herself."
  ],
  "255_1/83_2": [
    "The year turns very smoothly at the top of these pages. The blue semicircle above November was already there when Jean Colombe came to fill the space below, long after the Limbourgs’ January.",
    "Now look just under the straight edge of each arch. In January it could be the top of a tapestry. In November it cuts the tops off trees."
  ],
  "254_2/255_2": [
    "Jean Hey has drawn back the curtains for just one spectator. Come up to the picture and you’re face to face with Christ, close enough to see the cord biting into his wrist. The patron’s name is on the back.",
    "The owners of the book have claimed places in plain sight. Find them kneeling on their separate little balconies, looking across the page at one another’s view of Christ."
  ],
  "253_1/255_2": [
    "Anne of Brittany’s dress takes up more floor than any of the three saints behind her. The gold cloth runs right back to the frame. There might be yards more of it out of sight.",
    "The couple flanking the Man of Sorrows have a stricter dress allowance. Every inch of red that trails behind them has to be gathered up before it slips off the shelf."
  ],
  "335_1/336_1": [
    "Even on his feet, Gallego’s kneeling donor would have to look up to meet the eyes of the seated Mary. The difference in scale tells us something about his place in her company.",
    "Bermejo brings his little donor within striking distance of the monster. Here the size of the saint has a very practical appeal. Michael towers over the man who needs his protection."
  ],
  "326_1/336_1": [
    "Follow the line of Christ’s shin in Gallego’s picture. It continues almost to the edge, where his feet rest on a last fold of blue cloth.",
    "The rim of the round panel cuts straight across his legs. The space saved at the bottom has an extraordinary effect higher up. We’re close enough to see Mary bring her mouth almost to her son’s cheek."
  ],
  "22_100/25_3": [
    "There’s a curious little triangle of wall above the supper at Ognissanti. It comes down between the two arches and stops just short of the heads at the table. Look past it in either direction and you’re out in the trees.",
    "In Milan the clearest way out of the room is straight through the middle. Christ’s head is framed by the brightest stretch of sky."
  ],
  "20_4/25_4": [
    "One shepherd can’t resist looking at his neighbour. You can see him in Ghirlandaio’s close-up glancing across at the man who’s still looking down. A sheep has the best view of both of them.",
    "In Hugo’s altarpiece the heads on the right of the stable crowd together just as eagerly. When the painting reached Florence in 1483, it brought a whole repertoire of ways of showing astonishment."
  ],
  "339_1/340_1": [
    "A throne on legs has one considerable advantage. You can see through it. Between the supports of Ercole’s platform a distant strip of water comes into view.",
    "Costa has a large family to accommodate. Look between the two ranks of children at the foot of the throne. The last stretch of open ground leads straight to a tablet covered with writing."
  ],
  "49_1/64_1": [
    "In David’s wood a tiny travelling party makes its way between the trees. It’s rather like seeing Mary and her child set off again while they’re still sitting in front of us.",
    "Carpaccio puts a road behind his seated figures too. Look at the ground beside it. The bare bones and broken masonry make it hard to imagine anybody choosing this spot for a rest."
  ],
  "320_1/342_1": [
    "The book lies open on Bergognone’s ledge, with the child’s toes close to one corner and a string of beads passing between two hands above it. There’s hardly room to turn a page.",
    "Daddi gives Thomas Aquinas a whole wing of the little altarpiece. The same open book that brings several people together on Bergognone’s ledge gives Thomas a space of his own for study."
  ],
  "333_1/342_2": [
    "Distance here could almost be measured in handshakes. In Barcelona five pairs of hands are raised in prayer, with a considerable stretch of blue skirt between the nearest fingers and the child.",
    "Bergognone’s monk has scarcely had time to bring his hands together. The child’s hand is already up beside his forehead. The small open book down below has lost its reader."
  ],
  "229_4/249_1": [
    "Look high above the figures at Blaubeuren. Between the last slender spikes of the altarpiece you can see daylight through the church windows. From a few steps further back the tracery of the two starts to run together.",
    "The canopy in Rome has a little skyline of its own. Behind its pinnacles the gold of the mosaic makes even the narrowest gap visible."
  ],
  "12_4/254_4": [
    "Count the storeys above Mary’s head. Van Eyck has room for another row of arches and then a series of tall windows. Only at the very top do we reach the ceiling.",
    "Jean Hey’s angel has barely cleared the arch behind him. His wing fills a fair part of the opening. A visitor that size can make quite a grand room feel cramped."
  ],
  "139_1/139_2": [
    "The seated bishop’s knees seem to come out a long way into the room. Follow the deep fold that hangs between them and see how much of that distance you can actually measure.",
    "The standing bishop’s gold makes a treacherous guide to depth. A tiny turn in the surface can put a brilliant ridge of cloth beside a pocket of almost complete darkness."
  ],
  "139_3/139_4": [
    "Hide the objects the deacons carry and look at the small patch of floor under each. A shoe peeps out on much the same side in both figures.",
    "Up at the neck the resemblance breaks down. Lawrence tips his head towards one shoulder, Stephen lifts his chin. Put them on either side of an altar and their attention could travel in quite different directions."
  ],
  "159_1/159_2": [
    "In the dispute over the books, a volume has flown clear of the fire. Look for it halfway up the dark arch. For a moment everyone on the ground has a reason to look up.",
    "In the scene of public punishment there’s a platform, a canopy and a flight of steps to direct attention towards the judges. Those accused are exposed to the crowd below."
  ],
  "181_1/62_2": [
    "Bellini’s procession can turn a corner and still keep its shape. Whole stretches of the piazza are left open between the lines of people.",
    "In Campo San Lio even the onlookers have to find a place to stand. Follow the white robes over the bridge. A single person coming the other way could hold up the lot. Both paintings belonged to the same Venetian fellowship."
  ],
  "257_2/259_1": [
    "The young woman’s eyes have gone a little further round than her head. It’s tempting to step sideways to find the person she’s watching.",
    "On the tomb two people lie side by side. Their heads are comfortably supported, their eyes open. For all their closeness neither can catch the other’s eye."
  ],
  "155_2/257_3": [
    "Pierre Sala’s cap fits just under the lintel. The pale shirt below seems almost to spill through the opening as he leans towards us.",
    "Fouquet has even less space. He can just get his shoulders inside the circle, yet there’s room on either side of his head for his name. Cover the letters and see how much further away the dark ground seems."
  ],
  "21_1/21_5": [
    "One of the occupants has spotted us. High in the fork of Bosch’s tree a round face looks out through the tangle of twigs. Find the owl and it becomes much easier to see the hollow below it.",
    "There’s another face halfway down the panel of Hell. Follow the pale trunk down past it. Through a hole in the side you can see quite a party sitting at a table."
  ],
  "21_3/22_100": [
    "Try losing sight of Christ at supper. Even if you look away to the far end of the table, the lines overhead bring you back to the window behind his head.",
    "The riders in Bosch’s garden lead us round and round the pool. Any one of them can take the place of the one ahead. Leonardo’s lines bring us back to a single face. Bosch gives us a centre too, yet no single rider can hold it."
  ],
  "12_1/44_1": [
    "Imagine taking away the furniture. Holbein’s two men would have a little trouble keeping their balance. Each has found a comfortable resting place for an elbow on the carpeted shelf.",
    "The patch of wall between the Arnolfini couple looks fairly crowded too. Follow it down past the writing and the mirror. Where you might expect a table there’s just room for one hand to rest in another."
  ],
  "43_1/67_2": [
    "How many strokes does it take to put a figure in the shade? Follow the darkening curve of Adam’s thigh, then look for a patch of sunlight on the back of one of the men accompanying Paul. Lucas can fit an entire coat into the space Dürer gives a knee.",
    "The two engravers later met and exchanged work. The record doesn’t tell us that these particular prints changed hands."
  ],
  "42_1/44_1": [
    "At the edge of Bruegel’s field a man has bent almost double to cut the corn. Follow the curve of his white back. How much of the work could you recognise if the blade disappeared?",
    "In Holbein’s painting the man in pink has let one hand hang loose over the patterned cloth. His companion has found a support at much the same height. It’s a very good shelf for displaying scientific instruments. It’s an even better height for an elbow.",
    "Try standing like either of the two men. For all the finery, much of what makes the pose convincing is the familiar relief of having something to lean on."
  ],
  "140_2/144_1": [
    "The abbot of Saint-Vaast is easy to find. His dark habit fills a corner of the meadow and the crook of his staff reaches up into the road behind the women.",
    "For the Dominicans on Holbein’s shutters the problem is finding anyone twice. Pick one white habit and follow the little branch supporting it back towards the trunk. It gives you an address to come back to."
  ],
  "147_2/148_1": [
    "An angel at either end can keep three lines of writing stretched out above the scene in the Sforza Hours. There’s even room for a little sag in the middle.",
    "The duke’s name goes round the edge of his portrait. Find the shorter inscription giving his age. It runs straight across the blue, interrupted for exactly the width of his neck."
  ],
  "42_25/42_9": [
    "Some of the skaters below Bruegel’s hunters are scarcely bigger than the birds in the air. You can still distinguish someone leaning into a turn from a couple travelling together.",
    "Outside Antwerp we’re close enough to see how much help it can take just to get onto the ice. We learn a good deal about skating from the two views. Dating a particular freeze from them is trickier."
  ],
  "181_1/187_3": [
    "Try picking out a bridge in de’ Barbari’s Venice. It’s easy to mistake a short stretch of pale stone for another roof until you see the water on either side.",
    "Mansueti’s bridge is almost as elusive. We can tell where it rises and falls by following the heads of the people making their way across it."
  ],
  "187_1/43_1": [
    "Apollo has pulled the bowstring almost level with his eye. Look down at his feet. One leg takes most of his weight while the other reaches out sideways to steady him.",
    "Adam has much the same freedom to move one foot. The odd thing is what happens above the waist. His arm reaches out in one direction and his head turns to look in quite another."
  ],
  "194_1/200_1": [
    "The jars at Cana have been lined up so close to the front of the picture that you could almost reach out and cover one of the open mouths with your palm. They’re also the first things you’d trip over on your way to the table.",
    "Pucelle leaves a whole strip of parchment below the writing for much smaller creatures to get underfoot. Look beneath the Annunciation."
  ],
  "155_1/253_2": [
    "Louis has taken off his crown to pray. Find it beside his knee and then see how many more clues to his identity you can pick out in the blue cloth under him.",
    "Charles sits between parted curtains in an extravagant red gown and a blue hat. If the frame went missing we’d lose the one thing that tells us quite unambiguously who he is."
  ],
  "12_0/341_1": [
    "One of these men has just looked up from a letter. Cover the paper in Bianchini’s hand and see whether you’d still have guessed he’d been interrupted.",
    "Van Eyck gives us no hands and no letter. Even the two eyes seem to look in slightly different directions. There’s a curious intimacy in having so little to go on. We find ourselves studying his gaze as closely as he seems to be studying ours."
  ],
  "340_1/341_2": [
    "Federico’s mother objected to the colour of his hair. It was too fair. Look at the long straight ends against the black of his coat and you can see why a slight change of shade might matter.",
    "Costa’s smallest Bentivoglio children have less room for a haircut than Federico has for an eyebrow. What the family group preserves beautifully is the distance each has left to grow."
  ],
  "211_1/9_1": [
    "To meet David’s eye you’d have to get below the brim of his hat. From there the first face you might see is Goliath’s, lying at his feet.",
    "Antico’s boy has bent so far forward over his foot that even sitting down opposite him might be little help. His bright hair is beautifully visible from almost everywhere. His expression is quite another matter."
  ],
  "27_5/27_7": [
    "Michelangelo has drawn a foot more than once at the bottom of the sheet. One heel is so far off the ground that a remarkably small area of the toes has to do all the work.",
    "Look under the Persian Sibyl’s skirts. A heel is lifted there too. The book has come up close to her eyes and the effort of leaning in to read reaches all the way down to her feet."
  ],
  "10_5/43_1": [
    "There’s a mouse between Adam’s feet in Dürer’s engraving. It has got past the toes of one foot and now there’s a cat’s paw just beyond the other.",
    "In either photograph of Masaccio’s fresco Adam has already lifted his back heel. Even if the angel were to relent at this instant, he’d have to take another step to steady himself. Dürer’s Adam could stand there for quite a while. The mouse has time to make up its mind."
  ],
  "43_1/43_2": [
    "These are two impressions of the same engraving. Down by Adam’s feet the cat has a paw remarkably close to a mouse. Try following the narrow strip of light between the animals on both sheets.",
    "Enlarge them until the mouse is the same size in each. A line which seemed to have vanished altogether may simply have been too fine to show up on the smaller image."
  ],
  "43_14/43_15": [
    "Erasmus has managed to get an impressive amount of writing into his portrait without giving up an inch of desk space. The inscription hangs on the wall behind him, clear of the books he’s using.",
    "Frederick’s inscription takes up the whole width of the sheet below his beard. If he has anything in his hands, we’ll never know."
  ],
  "43_20/43_21": [
    "Dürer has given us two excellent views of his hands, or rather one excellent view and a tantalising glimpse of a glove.",
    "In the earlier portrait the fingers are occupied with a prickly sprig. It’s easy to imagine him about to offer it to someone. Cover the plant and see how much evidence remains that the portrait itself was intended as a gift."
  ],
  "43_21/43_30": [
    "You could tell father and son apart from an inventory that described only the sleeves. A great deal of brown cloth gathers round the older man’s wrists. His son’s pale sleeve has been drawn in to make a succession of fine folds.",
    "Charles I could see the two men together. The portrait of the father shown here is a copy, possibly made long after both men died."
  ],
  "43_40/43_45": [
    "The taller figure on the page isn’t necessarily the taller woman. Start with the distance from crown to chin and count how many times it fits between the top of the head and the ground.",
    "Try again with the lower end of your measure just below the chin. A very small extra allowance for the jaw adds up by the time you get to the feet."
  ],
  "43_1/43_25": [
    "There’s a good deal of traffic around the tree in the engraving. The snake, Eve’s fingers and Adam’s outstretched hand all converge on the narrow space between the two bodies.",
    "In the paintings the fruit offered by the snake is at the far end of Eve’s panel. Adam already has a fruit of his own. To see how he came by it you’d have to supply the missing scene."
  ],
  "209_1/210_1": [
    "Would you trust either creature with an open vessel of ink? Pan already has a container tucked against his side, but take a look at those narrow, widely spaced feet.",
    "The monster is spread so comfortably over the ground that even its tail seems to be helping it stay put. A useful quality in a paperweight, though hardly proof of a career on somebody’s desk."
  ],
  "239_1/259_1": [
    "From this height the figures along the side of the Nantes tomb look almost like a row of upright folds. Their separate little arches make it possible to count them before you can tell one from another.",
    "Oller’s solitary mourner gives you a reason to get down to their level. Look how far the weight of the head has pushed the hand into the cheek."
  ],
  "156_2/7_4": [
    "Catch a man’s wrist with his arm raised and you can stop him bringing the knife down. Brunelleschi gives the angel just enough room to reach across and do it.",
    "Berruguete’s Abraham has both hands down by the boy. The first sign that somebody may have called a halt is the extraordinary angle of Abraham’s head."
  ],
  "42_1/67_2": [
    "There’s a very good place to lose a traveller in both these landscapes. Follow a road until it goes behind a rise and wait for somebody to reappear.",
    "In Bruegel’s field the tops of the corn are high enough to swallow a whole line of people. In Lucas’s engraving the road doubles back on itself. Beyond the crowd leading the blinded Saul away you can find the very event that stopped him in his tracks."
  ],
  "136_1/43_1": [
    "Dürer leaves a pale rim along the edge of a leg and lets the shadow deepen by degrees towards the middle. Get close and the grey resolves into fine lines crossing one another.",
    "Baldung has another way of making flesh shine in the dark. A few bright islands of bare paper stand out against the printed tone on the broad back of the seated woman."
  ],
  "136_1/136_4": [
    "Follow the spray rising from the pot. On the pale sheet you can pick out the individual bubbles by the little curved lines that enclose them.",
    "On the grey sheet the first thing to catch the eye may be a flash of white inside a bubble. The same trick gives a shine to a shoulder a few inches away."
  ],
  "135_1/137_1": [
    "The wings alone would make it difficult for Burgkmair’s Death to get through a narrow doorway. Out on the street there’s just enough room to spread them over the couple.",
    "Schongauer gives his demons the whole sky. The moment they get their claws into Anthony’s clothes they have to negotiate a thicket of other people’s wings."
  ],
  "307_2/43_10": [
    "Hopfer’s middle soldier has planted the end of his weapon firmly on the ground. Follow the shaft up past his head and the top of the sheet cuts it off.",
    "Dürer’s knight carries his lance at a much shallower angle. You can trace it across the trees behind his head. The man and horse only just fit. Their equipment needs a bigger sheet."
  ],
  "28_3/28_5": [
    "One of Julius’s hands closes round the end of his armrest. The other holds a crumpled handkerchief. There’s nobody else in sight and the chair brings us near enough to notice the grip of his fingers.",
    "Behind Leo’s shoulder a cardinal rests a hand on the back of the papal chair. It’s a small but telling privilege. Of all the people who might hope to get close to the pope, here is one who can lean on his furniture."
  ],
  "48_1/50_2": [
    "The goldsmith has left a little round mirror perilously close to the edge of his counter. In it we can see two people outside, close enough to take an interest in the transaction.",
    "Massys lets us look back into a room. The crossbars of a bright window curve round the glass. For a moment we know more about the light falling on the money than either of the people counting it."
  ],
  "218_1/222_1": [
    "Joseph is nearly out of reach. In the engraving his pursuer has had to get a foot down from the bed to keep hold of his cloak. His hands are already putting some distance between them.",
    "Properzia de’ Rossi turns him round. His head looks back over his shoulder and one knee is still caught between the woman’s legs. Escape looks a much more complicated business."
  ],
  "49_1/49_2": [
    "A family on the move is just visible along the track in the wood. Down in front David has left enough bare ground for Mary to spread out the skirts of her blue dress and feed the child.",
    "In the closer view Mary’s lap fills the width of the picture. There’s still a house by the water, but the hedge cuts us off from it. The pause to feed the child, one episode on a long journey in the first painting, could occupy us here for as long as the child takes."
  ],
  "178_2/30_16": [
    "Look for the patch of light directly above Mary’s head. In the Assumption the sky opens out around her, with a handful of clouds left beneath her feet. In the Pietà the gleam comes from the inside of an immense stone arch.",
    "There are two Palmas to keep track of here. Palma Vecchio painted the Assumption. It was the younger Palma who finished Titian’s Pietà."
  ],
  "66_3/66_4": [
    "Lawrence has an excellent prop for a standing portrait. One hand rests on the gridiron while his head turns away from it, as though somebody has called to him.",
    "Cyriacus has a book open at a very convenient height. Follow his eyes down past the pages. There’s a much smaller person there who needs his attention."
  ],
  "66_5/66_6": [
    "The most useful landmark at Isenheim is the long, low painting at the foot of the altar. The mourners and the body laid out in front of them are there in both views.",
    "Open the outer wings and you can see the dead Christ below and the risen Christ on the right at the same time. The one image you can no longer see is the immense Crucifixion."
  ],
  "66_6/66_7": [
    "A musician in pale clothes kneels almost on the threshold of the concert. From a distance it’s tempting to let the elaborate canopy overhead take all the credit for the spectacle. Follow the sweep of the bow and the performance begins.",
    "Open the inner wings and look down at much the same level. At the feet of the great seated Anthony, little figures are arriving with provisions."
  ],
  "65_7/66_9": [
    "Cranach’s Maurice has come dressed for the occasion. The tall plumes on his hat reach almost to the top of the picture and you can still see the ground under both his feet.",
    "Grünewald has to fit a bishop and quite a retinue in with him. The most economical change is a turn at the waist. Maurice can now address Erasmus face to face."
  ],
  "63_2/66_1": [
    "Grünewald has given us several places to stand. We can look up along the line of a raised arm or come very close to the foot of the cross with the kneeling woman.",
    "Antonello gives us just one place, directly in front of Christ. The water gathering under his eyes is close enough to see. For a reaction to it you have to supply your own."
  ],
  "209_2/27_2": [
    "The cloth in Riccio’s bronze is doing a job. Follow its edge as it sags under the weight of Christ’s body, then rises towards the hands on either side of the tomb.",
    "In the Vatican Pietà there’s a great deal more cloth below him. Try to locate Mary’s knees under the folds. They have to be surprisingly far apart to support her grown son."
  ],
  "250_1/252_1": [
    "Take a few steps back from the group in Nuremberg. The ring of roses gives Gabriel and Mary a clear boundary even against the busy pattern of the vault.",
    "Erhart’s Magdalene once hung overhead too. Seen from below, the outline of her legs and the long fall of hair would have to do much of the work of identifying her before you could make out her face."
  ],
  "250_1/42_11": [
    "Erhart’s Magdalene has come down to earth in the museum. Imagine the figure suspended overhead again and look at the way she tips her face towards somebody standing below.",
    "In the print we’re the ones high above the valley. There’s a stretch of shelter tucked against the rocks at the lower right. You can follow miles of river before you think of looking so close to home."
  ],
  "140_1/141_1": [
    "The elder Holbein’s boys have their heads turned towards one another. The gap between their noses is small enough to make a conversation seem inevitable. Now check whether their eyes actually meet.",
    "Ambrosius leaves a whole patch of empty wall in front of the brown-haired boy. It’s remarkable how easily an unseen companion can occupy it."
  ],
  "141_3/44_2": [
    "The young man in Ambrosius’s picture has an extraordinary roof over his head. The ribs of the vault come down towards his cap and disappear behind its dark brim.",
    "His brother Hans gives Hertenstein a strip of busy carving just above his hat. Below that a beautifully uneventful stretch of wall lets you follow the outline of his cheek and neck without interruption."
  ],
  "143_1/143_2": [
    "Hector has left the printer just enough room to get his name in above the plume on his helmet. The other two heroes’ names follow in a reasonably orderly line.",
    "Helena’s cross is a more serious obstruction. It cuts through the space for the heading as well. The shortest name on the sheet gets a compartment all to itself."
  ],
  "278_4/280_1": [
    "In the landscape the servants have stopped with their animal. Up above them Abraham has found a place to lay Isaac on the wood. A single hillside separates the people who know what’s about to happen from those who don’t.",
    "Find the same father and son on the left wing of the triptych. From there the eye hardly has to move to find another son raised on timber."
  ],
  "42_3/42_4": [
    "A man has taken a ladder to the top of a fish. Even at this distance you can see where the last few rungs rise above the great curve of its back. The engraving reverses his climb and preserves the joke.",
    "For the more surprising change look down at the lettering. The drawing is Bruegel’s. The name credited with the invention on the print is Bosch’s."
  ],
  "42_6/42_7": [
    "The guest at the door of the Fat Kitchen already has one leg outside. A hand on his shoulder is helping the rest of him on his way.",
    "In the Thin Kitchen a well-fed visitor has got a good grip on the door handle. Follow the arms of the man inside. He’s trying to pull a stranger in to share a meal that barely stretches to the present company."
  ],
  "42_4/42_5": [
    "There’s a tiny word between the men in the boat. It’s easy to miss because the much larger lettering below the water looks like the obvious place to start reading.",
    "Try using that small word to line up the two sheets. The gaps around the letters repeat as faithfully as the angle of the oar. These are two impressions from the same stage of the engraved plate."
  ],
  "178_2/180_2": [
    "There’s a strip of almost unmarked paper between the apostles and the angels in Campagnola’s engraving. You could run a finger along it without touching a head or a foot.",
    "Palma brings the two companies so close together that a man looking up from the crowd seems almost within reach of the little faces under Mary’s feet."
  ],
  "265_1/29_7": [
    "Giorgione’s Madonna has a magnificent view over the countryside. To get down to the tiled floor she’d have to negotiate a succession of ledges, the last one well above the heads of the men below.",
    "Andrea del Sarto gives Mary a much shorter descent. There’s a complication, though. Two small figures have taken up positions right where she’d need to put her feet."
  ],
  "29_1/30_4": [
    "Giorgione’s sitter has taken hold of the fur lining of her coat. The turn of her wrist lets us see the soft brown edge, the red outside and a remarkable expanse of bare skin.",
    "Titian’s man has turned away from us. Almost everything we might have learned about his chest has been sacrificed to an exceptionally good view of one blue sleeve."
  ],
  "252_2/3_1": [
    "On the gold panel Mary has kept a finger in her book. However startling Gabriel’s arrival, she’ll be able to find her place again. His words travel across the gold towards her.",
    "Imagine giving the carved angel in Nuremberg an equally visible greeting. Between his mouth and Mary there’s a stretch of air through which we can see the windows of the church."
  ],
  "31_27/31_28": [
    "How much of a face can Sebastiano afford to lose in the dark? Clement’s beard has almost disappeared into the slate. The narrow strip of light along his nose is enough to tell us which way he’s looking.",
    "Christ’s cheek comes up against a very different edge. Follow the bright grain of the cross down to his hands. You can feel the weight of the timber before you’ve quite made out his expression."
  ],
  "65_1/65_8": [
    "The bareheaded Luther has a great expanse of pale paper behind him. Follow the fine line round his ear. One slip here would make quite a difference to the shape of his head.",
    "With the cap on and his face in profile, the problem is reversed. Hundreds of closely spaced dark strokes stop at the bridge of his nose. Their ends draw the likeness."
  ],
  "65_3/65_9": [
    "Cranach’s horse has turned round. In the woodcut we have an excellent view of the saddle and a considerably better view of the animal’s hindquarters than we have of Paris.",
    "On the painted panel the tree hides almost the whole length of the horse. Its head comes round the trunk just far enough to suggest that it too would quite like to see which of the three women Paris will choose."
  ],
  "147_1/147_2": [
    "Two small boys have climbed on to the curved top of the picture to hold up a piece of writing. The one on the left has to put a foot on a ball and keep a grip on the end of the cloth.",
    "In the Visitation two words fit neatly into a corner of the path, just clear of Elizabeth’s trailing cloak. One artist makes a little performance of displaying the writing. The other lets us come across it underfoot."
  ],
  "19_4/277_3": [
    "John’s outstretched arm is a useful landmark in Patinir’s landscape. Once you’ve found it above Christ’s head you can pick it out again, on a much smaller scale, beside the tree at the far left. This time John has an audience.",
    "In Memling’s Jerusalem the crowd parts to show Christ being scourged. Beyond the walls we can already see the hill where he will be crucified. A journey from one place to another carries us forward in the story."
  ],
  "200_2/201_1": [
    "Gabriel has reached the edge of a little red carpet. There’s still time for Mary to turn towards him with a hand on her book.",
    "By the time her son returns from the dead in Juan de Flandes’s painting, Mary has put the book down on the bench. Her hands are free. Christ has come so close that one bare foot almost catches the hem of her gown."
  ],
  "162_1/201_1": [
    "How far does Mary’s dress extend beyond her knees? At Espinheiro a few sharp folds have escaped over the edge of the carpet. There’s a strip of bare floor between the cloth and the angel.",
    "The dark train in the Setúbal painting runs all the way back to Gabriel’s feet. You can trace the distance between the two faces just as well by looking down."
  ],
  "162_1/162_2": [
    "The woman nearest the angel in the group of three has her hands apart. The woman beside her has brought hers together. At the far end of the row a third pair of hands has something to hold.",
    "Which of those gestures does Mary make at the Annunciation? One hand has come up very close to her chest. The other is still out beside the open book, palm turned towards us."
  ],
  "279_1/282_1": [
    "Between the two bundles of papers hanging on the wall, Gossaert has left just enough space for a man’s head. You could spend quite a while trying to read your way to his identity.",
    "Mostaert’s sitter has a wonderfully clear space round his red cap. The little gold badge tells us something about him, too. Even if we knew the very day on which he acquired it, we’d still be short of a name."
  ],
  "279_2/42_2": [
    "The little Christ in Mostaert’s painting has leant so far out of his mother’s lap that he can get both hands to the first king’s gift.",
    "Bruegel’s king has bent practically double to bring his offering within reach. The child has other ideas. He’s drawing back into the white cloth, leaving Mary to extend a hand to the visitor."
  ],
  "281_1/47_2": [
    "A small painting with folding wings stands against the back wall of the bedroom in Joos van Cleve’s Annunciation. Close the wings in your mind. How much of the room would change?",
    "Now close the wings of the Mérode Altarpiece. A man at work and a couple waiting at the door disappear together. Gabriel and Mary have a whole room to themselves again."
  ],
  "269_1/30_7": [
    "Titian has left a patch of clear sky between the apostles and the cloud carrying Mary. The man in red stretches an arm so far into it that you might expect one of the children overhead to take his hand.",
    "At Parma the nearest people in the dome have windows between them. Light from outdoors gets into the very place where Titian had to paint the sky."
  ],
  "281_3/309_1": [
    "Jerome has laid a finger on the crown of a skull and a hand against his own forehead. It’s an easy enough movement to try. You can feel the bone through the skin.",
    "In Beham’s engraving a little hand curls up beside a cheek. You have to look beyond the row of enormous skulls to find it. The child’s head would fit quite comfortably inside the space occupied by any one of them."
  ],
  "287_3/309_2": [
    "The fur reaches almost to the ends of Beham’s panel. It makes a useful comparison with the beard. Someone has gone to considerable trouble to give the hair on this man’s chin a perfectly straight lower edge.",
    "Sir Thomas Gresham’s beard comes down to a point. Follow its outline up towards his ear and you’ll find where all the careful trimming has gone in this portrait. Every little pleat of the white ruff has its place."
  ],
  "266_4/273_2": [
    "One of Pontormo’s diners has a hand on a loaf. His companion is busy with a jug. Christ’s raised fingers are beautifully clear against the blue of his cloak.",
    "Bassano gives almost everybody at the table a hand in the air. The man in the white apron keeps his behind his back. With so many gestures to choose from, it takes us a moment to pick out the blessing by which the disciples recognise Christ."
  ],
  "283_1/302_1": [
    "The cross that Heraclius carries sticks up above the heads of almost everybody in the procession. Even if we lost sight of the emperor in the crush, we could follow his progress by watching the crossbar against the sky.",
    "Try finding Christ in the middle panel of the Lokhorst triptych. The man on the donkey travels so low among the crowd that the best place to start is with the people bending down in front of him."
  ],
  "163_2/302_2": [
    "The man in red stockings in the painting by Henriques has his back to us. Follow his arms down to the narrow end of the tomb. The feet of the man he is helping to bury have already disappeared.",
    "Figueiredo turns the grave broadside to us. We can see almost the whole length of Christ’s body at the expense of a good part of the man at his feet."
  ],
  "262_1/306_2": [
    "Afonso Henriques has his head on a cushion and a lion at his feet. From this distance the animal’s extravagant curls are rather easier to pick out than the features of the king.",
    "Prieur’s constable has gone to his rest in a helmet. In the close view we can see just how much room that hard shell takes up on a pillow. There’s a little puff of cloth left at the corner where the tassel hangs."
  ],
  "299_1/306_3": [
    "At Pena a garland hangs in a long curve just under the roof of the chapel. Follow it inwards from either end and it brings you to a little opening with a figure inside.",
    "At Astorga the two tall windows either side of the Crucifixion let in so much light that the upper figures look almost like silhouettes. Even from this distance the spread of Christ’s arms is unmistakable."
  ],
  "19_4/283_1": [
    "In the middle of Scorel’s triptych you can see Jerusalem over the heads of the people on the hillside. Hold a finger across the pale strip of wall in the distance. You’ve covered up most of the city.",
    "Memling takes us high enough to see over the walls and down into courtyards. Now it’s the hill that will fit under a fingertip. The three crosses stand just clear of the roofs."
  ],
  "269_1/271_3": [
    "High above the Giants a ring of columns stands perfectly straight. We seem to be looking up through the floor of a temple. It would be a good place to shelter if only we could get there.",
    "At Parma the further up we look the less there is to stand on. Beyond the last bank of cloud a solitary figure comes towards us out of the light."
  ],
  "44_4/44_5": [
    "The slip in Wedigh’s book lies almost under our noses. Yet to read its warning that telling the truth breeds hatred, we have to turn it round. It faces the sitter.",
    "Berck keeps hold of his letter but leaves the address in view. It gives us his name and his place of business, the Steelyard in London. Holbein lets us read the letter much as a messenger would. To read the warning we have to take Wedigh’s place at the table."
  ],
  "44_6/44_7": [
    "Death has found a job in the Countess’s household. Up on the chest, at just the right height to help her dress, the skeleton could almost pass for another attendant.",
    "The knight sees his opponent coming, yet there’s a way in under his arm. Death knows the weak spot in a suit of armour as intimately as the routine of a lady’s dressing room."
  ],
  "148_1/149_1": [
    "Henry’s name curves round his head. His age runs straight across the blue and disappears behind him, much as it does in the little portrait of the woman.",
    "XVIII gives her age as eighteen. To turn that into a year of birth we would need a date for the sitting. It is remarkably easy to supply one by deciding in advance who she is."
  ],
  "149_1/149_3": [
    "Use the necklace to get your bearings. In both views there is a small stretch of bare throat between the lowest point of the chin and the first row of beads.",
    "In the infrared photograph a second, fainter edge competes with the familiar outline of the jaw. The closer it comes to the shadow under the chin, the harder it is to say where the earlier drawing ends."
  ],
  "181_2/182_1": [
    "Venice’s confraternity of Saint Mark hung these two encounters in the same room. One of the people who needs an audience with a dignitary is a fisherman. The other is a cobbler whose injured hand needs attention.",
    "Bordone leaves the fisherman conspicuously alone on a flight of steps. In Mansueti’s crowd you could walk straight past a miracle on your way upstairs."
  ],
  "153_2/258_2": [
    "Pierre Aymeric has tucked his hand into his coat. The four fingers still in view are quite enough to tell us how generously the cloth overlaps.",
    "Budé needs both hands free. One holds the page while the other writes, and the long shaft of the pen lets us follow the movement of a very small group of fingers against a great expanse of black."
  ],
  "153_1/153_2": [
    "The king’s chain hangs in a long loop between the stripes of his doublet. Follow it down and the king’s hands seem remarkably small for a man who fills so much of the picture.",
    "Budé could almost have borrowed those hands. The finger laid along the edge of a page gives a better idea of their size than all the silk at court."
  ],
  "153_1/154_1": [
    "The king’s sleeves swell out on either side and then taper to two hands almost touching at his waist. Pierre Quthe could hardly bring his hands together without lifting an elbow from its support.",
    "Jean and François Clouet both answered to Janet. If we tried to sort out father and son by these gestures alone, how much would we really be discovering about the men who sat for them?"
  ],
  "288_3/301_1": [
    "In the Tomar picture a man has walked into the space between the archers. He bends so low that an arrow aimed at Sebastian’s chest might just pass over him.",
    "Wtewael crowds the men so close to the prisoner that there’s scarcely room to draw a bow. The weapons are still on the ground. The space the archers need to shoot tells us how much time Sebastian has left."
  ],
  "161_1/301_2": [
    "One small patch of daylight is enough to pick a face out of the doorway at Paraíso. We can see the new arrival remarkably well. His view of the baby must be dreadful.",
    "At Viseu the child sits well off to one side. The king on his knees can look straight at him, while the next visitor has a fine view over the king’s head."
  ],
  "302_1/310_1": [
    "The little patch of road beside the wheel in Pencz’s print is rapidly disappearing under a skirt. For a procession celebrating a triumph it seems perilously easy to bring the whole thing to a halt.",
    "Heraclius has already stopped. The white armour of a man seen from behind blocks our way, and the forest of spear points overhead suggests quite a queue."
  ],
  "268_1/310_2": [
    "Bronzino’s young man has a hand on either half of his open book. He could close it in an instant. For now he’s keeping his place while he looks at us.",
    "Pencz tucks one letter beside his sitter’s head and another beyond the red sleeve. Even with the young man turned away from his correspondence, the papers frame him. We get a sense of what fills his day."
  ],
  "344_2/348_1": [
    "Go straight to the bottom of the manuscript page. Between two curling lengths of ribbon there is just room for a little shield. Finding it takes a moment among all those flowers.",
    "The shield in the printed book has a tree to itself and a unicorn on either side. It must have been possible to recognise a book from Bonhomme’s shop from several paces away."
  ],
  "186_1/187_1": [
    "Apollo takes aim with one arm so straight that you could lay an arrow along it. The string of the bow touches his face.",
    "Schiavone’s Apollo has got quite as close to Daphne. His outstretched arm almost disappears in the flurry of lines around her shoulder. It takes longer to discover whether he has caught her than it would take him to close his hand."
  ],
  "266_4/278_1": [
    "On the road to Emmaus one of the three little figures lifts an arm. He has an entire landscape at his disposal if he wants to point something out.",
    "At supper Christ raises his hand. This time we can distinguish individual fingers and see exactly what the two men at the table have turned to watch."
  ],
  "158_1/303_1": [
    "At the wedding a guest peeps out at us over the bride’s shoulder. She has a better view of us than she has of the joining of hands.",
    "Stand back from the six panels of Saint Vincent. The extraordinary thing about so many people looking back is how few heads need to turn to make us feel we have interrupted them."
  ],
  "162_1/303_2": [
    "A slender column divides Gabriel from Mary at Setúbal. They could speak quite softly and still hear each other.",
    "In the open triptych a whole lifetime passes between them. The young woman on one wing has scarcely lifted her hands from her book. In the middle she is already meeting her grown son after his death."
  ],
  "346_1/347_1": [
    "Augsburg ends with a date. Paris gives the sign to look for in the street.",
    "The printer in Augsburg has a small advantage. Anyone reading to the end of the sentence will come across her name. In Paris the bookshop has an advertisement to itself, tucked so far down the page that it would be easy to lose in a tight binding."
  ],
  "156_2/160_1": [
    "Abraham tilts his head back while his hand still grips his son’s hair. The strain runs across his chest. For a moment the upward turn of his face gives us hope that the hand might let go.",
    "Above the dead Christ, Juni leaves several hands suspended in the air. Here the chance to intervene has already passed."
  ],
  "160_1/160_3": [
    "The stone ledge appears to run the whole length of Christ’s body. Under the child in Saint Anthony’s arms there are two much shorter horizontal lines. They belong to a book.",
    "One little foot presses on the book and the saint’s fingers curl under the cover. That short stretch of board carries some of the weight of a lively child. In the burial group the ledge must take the full weight of a grown man."
  ],
  "308_1/43_1": [
    "Start at ground level between Adam and Eve. Dürer gives us a cat and a mouse to worry about before we reach the serpent in the branches.",
    "In Beham’s print the tree has knees. By the time we reach the serpent the couple have acquired an extraordinarily intimate companion."
  ],
  "285_3/308_2": [
    "The Prodigal Son has spent his money. At Matthew’s table there is still plenty to go round.",
    "The man in red leans so far over it that he might be the only person in the room to have missed the summons. In the print the only creatures paying quite such close attention to what lies in front of them are the pigs."
  ],
  "165_2/165_3": [
    "The nymph needs room to stretch. Even her toes come close to touching her young companion’s mount.",
    "Look for a strip of wall nearly two metres wide on the fountain as it stands today. There are several plausible answers, and every one of them depends on how the fountain was rebuilt after it left its street corner."
  ],
  "165_1/165_2": [
    "Under Christ’s knees the folds of the shroud begin to run in long parallel ripples. They break up just where the feet come down.",
    "Goujon gives the nymph an easier passage. Her legs follow the swell of the water so closely that it takes a moment to find the lower ankle."
  ],
  "266_3/268_1": [
    "Bronzino’s young man has looked up from his book. The finger keeping his place suggests how long he is prepared to give us.",
    "At Carmignano there are two women looking our way. For as long as Mary and Elizabeth are occupied with each other, their companions have us to themselves."
  ],
  "290_1/44_4": [
    "How much of a portrait can you lose before you lose the sitter’s name? Start at the foot of Holbein’s painting and cover the green table. The book goes, and with it the writing that helps identify Hermann von Wedigh.",
    "There’s still a date on one side of his face and an age on the other. Follow the gold letters across the portrait by John Bettes. The date survives. The inscription that ought to give us the sitter’s age runs out of wood.",
    "Bettes has given us a very good idea of what his man looked like. To find out how much more of him we might once have seen, the most useful thing to examine is the back of the picture."
  ],
  "290_1/44_3": [
    "The brim of the black cap on the red-haired man makes one long sloping line from his ear across his forehead. Against the light skin even a small wobble would show.",
    "Erasmus’s cap dips almost to the eyebrow. Here the hard part is finding where the black cloth ends in the shadow at his temple."
  ],
  "241_2/305_1": [
    "Bertram’s Creator makes three appearances before we reach the end of the top row. Even from across a church the repeated splash of red would make him easy to follow.",
    "Holanda gives him a single page and spreads his arms almost to its edges. We have to come much closer to find the ends of his fingers in the light."
  ],
  "276_1/305_2": [
    "At Sacavém the roadway runs straight between two uneven banks. From the river the bridge looks quite different. The piers divide a broad stretch of water into narrow passages for boats.",
    "At Vicenza a broad arch and a narrow, flat-topped opening stand side by side. The spaces between the supports give a pedestrian a choice of routes, just as the spacing of the bridge piers sets a course for the boats."
  ],
  "22_100/273_1": [
    "Bassano has set a basin on the floor. From there we can look under the cloth at the feet of the diners and up between two pairs of sprawling legs to the table.",
    "Leonardo gives us an uninterrupted view of the tablecloth. Even Judas has gone round to the far side."
  ],
  "65_1/68_1": [
    "Cranach leaves a broad strip below Luther’s habit for the words that tell us what a portrait can do. The print gives us the man’s features. His writings will give us his mind.",
    "Catharina van Hemessen puts her claim to have painted herself in the narrow space between her head and her easel. We can check her progress against the little face taking shape there."
  ],
  "281_3/285_1": [
    "Jerome could drum his fingers on the skull. One fingertip has already come to rest on the crown.",
    "The winged figure points with equal assurance. If the finger moved a little further it would meet the smooth surface of a mirror."
  ],
  "285_1/68_1": [
    "Two faces apiece, with a curious difference. The angel could tilt the mirror and lose the skull in an instant.",
    "Catharina could turn her easel round, send us home and go on with her work. The little face she has painted would still be there tomorrow."
  ],
  "212_1/42_6": [
    "Bruegel’s kitchen has one guest with remarkably little flesh on his bones. Follow the hands at the door. One of the best-fed men in the room is putting him out.",
    "At Aertsen’s stall the generous gesture takes place some distance beyond the reach of a customer. Look through the gap in the hanging meat for an arm extended from the back of a donkey."
  ],
  "164_1/263_4": [
    "At Anet a tall window stands directly over the entrance, framed by two pairs of columns. Someone appearing there could command the attention of everyone arriving below.",
    "Along Lescot’s wing of the Louvre the eye travels from one window to the next. The repetition that gives the long façade its rhythm makes it much harder for a single figure at a window to hold our attention."
  ],
  "169_2/42_1": [
    "Near the front of the caravan the loads on the animals’ backs make a succession of little rectangles. Following them across the sheet is much like following the bundles of corn uphill in Bruegel’s harvest.",
    "The two pictures have a family connection. Mayken Verhulst published the print and Bruegel married her daughter. An apprenticeship is harder to establish."
  ],
  "214_1/284_1": [
    "Heemskerck can look down on the Colosseum or sit at its feet. The distance between those two estimates of his height is the distance between a portrait and a picture of a man drawing.",
    "In Cock’s print the nearer arches have lost so much masonry that we can see straight through them. It takes a very small human presence to put the mass of stone back into them."
  ],
  "164_1/164_2": [
    "At the top of the flight a tall window starts almost at floor level. From the courtyard there are several windows that might fit the bill.",
    "Climb the stairs and the window at the top lights a deep passage running back into the building. From the courtyard it takes up much the same space on the wall as its neighbours. The orderly rows outside give little away about the rooms and passages behind them."
  ],
  "165_1/260_3": [
    "At Saint-Mihiel a man at Christ’s feet has to get his arms well underneath the legs. His head comes so close to the knees that he can have little idea how the bearer at the other end is getting on.",
    "Goujon tips the body towards us. We get a view of the carrying that none of the helpers at Saint-Mihiel could hope for."
  ],
  "274_1/9_1": [
    "From the back of a crowd you might see David’s hat. For a sight of Goliath you would have to push your way to the front.",
    "Perseus holds Medusa high enough for everyone to get a good look at her. Considering what was supposed to happen to anyone who did, he has taken remarkably good care to look down."
  ],
  "21_5/286_1": [
    "Bosch supplies a very ordinary human face for a creature whose legs are tree trunks. There is room for a party inside its body.",
    "Floris brings the monsters so close together that a very odd head can borrow a perfectly plausible shoulder from the next body down. Try tracing one creature all the way to its feet."
  ],
  "287_2/68_1": [
    "Mor has quite a collection of brushes in one hand. The other rests on his thigh. There is a moment’s work to do just sorting out which brush he wants.",
    "Catharina van Hemessen has made her choice. The fingers curled round the spare brushes have a second job keeping the palette steady."
  ],
  "287_1/289_1": [
    "In Eworth’s portrait the queen’s hands meet exactly where the skirt begins to widen. Separate them and the splendid symmetry of gold sleeves and black fur would collapse.",
    "Mor has left room for a small red flower in one hand. Mary could lift it to her face without disturbing the other hand at all."
  ],
  "289_3/295_1": [
    "The Spanish sisters have taken opposite sides of a wreath. Cover it and their fingers still reach for each other across the gap between their skirts.",
    "Lady Dacre and her son stand close enough for their clothes to touch. Each keeps a hand quite firmly on their own finery. We have to look twice to see how closely the two gestures agree."
  ],
  "263_4/264_1": [
    "At Anet the columns start afresh at each level. Walking up the stairs inside, you could expect to come out at the foot of another pair.",
    "At Écouen a single column rises past two rows of windows. Halfway up the building you would be looking out at a perfectly plain stretch of stone."
  ],
  "262_2/264_3": [
    "The figures at the foot of the monument to Montmorency’s heart give us a convenient way of measuring the column above them. In Paris a passer-by would do as well.",
    "The Paris column is hollow, with a stair inside. What looks from the street like a single towering support can also be measured from within, a step at a time."
  ],
  "265_2/298_1": [
    "At the fireside the baby lies across a woman’s lap. The next pair of hands can reach down to help without anyone having to get up.",
    "Vargas brings a shepherd down on his knees beside the manger. Mary lifts the cloth so he can see the child. At one birth the women bend over a baby to tend to her. At the other a man bends just as low in worship."
  ],
  "298_2/299_2": [
    "The lowest edge of the cloud in Vargas’s painting is almost within reach of an upstretched hand. A little more light underneath and we could see what separates heaven from earth.",
    "At Astorga an entire company of children is busy keeping Mary aloft. Some seem to have been caught up in the folds of her clothes on the way."
  ],
  "31_10/33_3": [
    "Christ points to Lazarus. The remarkable thing about the man at the other end of that long straight arm is that he can already turn to look back.",
    "Tintoretto’s saint plunges head first into a crowd where practically everyone has found something else to look at. One man even holds the evidence of the miracle up for inspection."
  ],
  "219_3/72_1": [
    "The physician’s sleeves could scarcely be fuller. Yet we can follow the turn of each arm from shoulder to wrist, with the polished arm of a chair conveniently marking the elbow.",
    "Philip’s black cloak swallows up almost every clue to the position of one arm. Two white cuffs tell us just how far apart his hands are."
  ],
  "160_1/299_2": [
    "In Juni’s group the dead man lies safely on a broad ledge. It is his mother who looks in danger of falling. The man beside her has turned away from the body to catch her.",
    "At Astorga the mother is on her way up. Half a dozen little arms and legs stick out from under the hem of her dress."
  ],
  "160_1/205_1": [
    "Mary’s arm in Morales’s painting passes all the way round her son’s neck. Her fingers spread out flat over his ribs. There is scarcely a hand’s breadth between their faces.",
    "Juni leaves a strip of daylight above the outstretched body. A mourner wanting to get that close again would have to kneel."
  ],
  "154_1/154_2": [
    "Behind the apothecary a curtain has been drawn aside to reveal a wall and a remarkably good likeness of his shadow.",
    "Draw back the red curtains in the bathing room and we can see past one child to another, past the nurse to a woman going about her business in the distance. The only person with any privacy here is Pierre Quthe."
  ],
  "22_100/297_1": [
    "In Milan the bread is down among the hands and dishes. In Valencia Christ lifts a single white disc so high that it stands out against the dark edge of the arch.",
    "Judas has taken a seat on our side of the table. Even from immediately behind him we could see what the priest would raise at Mass."
  ],
  "291_1/297_2": [
    "On Alfonso’s shoulder the windows of a room seem to have been bent round a piece of metal. As we come down the arm each successive strip of armour catches a little of the same light.",
    "Peake’s gold borders follow every turn of an elbow. Even in the deepest shadow we can tell where one plate fits over another."
  ],
  "292_2/312_1": [
    "A funeral goes past a house. Someone looks down from an upper floor. Even without the verses we can work out that the woman has a better view of the dead man than the bearers have of her.",
    "At the peasant’s table we have a good view of both faces. What we lack is the conversation that has made one of the guests so cross."
  ],
  "305_1/312_2": [
    "A handful of stars fits neatly under the name of the muse of astronomy. Cut away the lettering and we still have a chance of recognising Urania.",
    "In Holanda’s sky the stars present a small difficulty for a reader of Genesis. This is the second day. The lights of the heavens are due on the fourth."
  ],
  "157_1/157_2": [
    "The tip of Saint Martina’s palm comes close to the edge of the picture. Follow the stem down and it takes you to the place where the two women’s hands nearly meet.",
    "Saint Martin’s blade has to pass uncomfortably close to the bare skin of the man he is helping. The little stretch of green cloth between them suddenly looks very precious."
  ],
  "43_46/43_47": [
    "John opens a book and Peter reads over his shoulder. In the other panel Paul clasps a volume shut and Mark peers out from behind him.",
    "The writing at their feet plays a trick on anyone expecting a row of labels. Peter speaks before John. Paul gets his say before Mark, the man who looks most eager to speak."
  ],
  "150_1/150_2": [
    "At the top of each gold sleeve a dark puff of fabric sticks up against the blue. The little striped ridges on the portrait with folded hands make it much easier to follow the turn of the shoulder.",
    "With the hands folded we can follow the arm all the way back from the fingers. Hide them and the puffed fabric makes it surprisingly hard to tell where the elbow bends. A very precise account of the dress can leave us guessing about the body inside it."
  ],
  "341_2/355_1": [
    "A pear makes a remarkably serviceable nose. Another pear, just a little longer or more crooked, would give Rudolf a different face.",
    "Francia has given Federico a length of hair so straight that it frames the whole cheek. Try shortening it to the level of the ear. We should have to invent quite a bit of the boy’s face."
  ],
  "354_3/355_3": [
    "Take the grapes away and the old man loses part of a season. He would still have a perfectly good profile, down to the last splinter of his chin.",
    "With Hercules the difficulty is deciding which bulge you could safely spare. There seems to be a whole second set of muscles between the knee and the hip."
  ],
  "21_3/42_1": [
    "The men with scythes have cut a path for us into the corn. Follow it round the bend and the figures shrink until they are scarcely more than flecks of white.",
    "In Bosch’s garden a distant figure can be riding something so much larger than himself that he competes quite successfully for our attention with the people at the front."
  ],
  "42_1/42_2": [
    "There is room to sit down under Bruegel’s tree, provided you step over a man stretched flat on his back.",
    "In the stable a small patch of bare ground has opened up in front of the child. The kneeling king has left his headgear there. For the moment we shall have to admire the baby from the doorway."
  ],
  "62_1/72_1": [
    "Bellini gives us an excellent place to wait for an audience. A carpet hangs over the sill and the sultan has yet to turn his head in our direction.",
    "Philip is already looking out into the room we occupy. The nearest thing to a barrier is the arm of the chair, and he has a hand over it."
  ],
  "295_1/304_1": [
    "The princesses can reach across the gap between their skirts and share a wreath. If they wanted to get any closer, they would have to do something about those skirts.",
    "Sebastião has plenty of room to put one foot forward. A pair of stockings gives us a much better idea of the age of the boy inside all that gold."
  ],
  "296_2/304_2": [
    "Follow the slope of Sebastião’s sword up to the hilt. His hand is so far from his hip that his forearm has to reach right across the dark background.",
    "Philip lets the hilt come to him. The narrow line of the sword against the black clothes is almost the only clue to what his fingers are doing."
  ],
  "154_1/256_1": [
    "Clouet has left a plant handy for anyone wanting to know what Pierre Quthe did for a living. Where would you begin to look for an apothecary in Caron’s Rome?",
    "The Louvre’s suggestion concerns a possible buyer of the Massacres. It is an agreeable reminder of how little a man’s occupation tells us about the pictures he might want on his wall."
  ],
  "165_4/261_1": [
    "Walk past the four women in the Louvre and the biggest gap between any two of them turns out to be a doorway. The musicians upstairs could play to a steady stream of people coming through.",
    "Walk round Pilon’s three women and each in turn comes into view. There is no getting between them."
  ],
  "260_1/261_3": [
    "Who looks capable of standing up? Valentine has only to shift her elbow and put down her book. The little dog might have to move.",
    "René is already on his feet. A glance at the state of his knees makes the achievement extraordinary."
  ],
  "292_3/42_1": [
    "A person stopping for a meal can count on company in Bruegel’s field. There are places under the tree for quite a party.",
    "Beside a hedge outside Bruges a woman has found a quiet spot to squat. Bruegel gives us time to linger over a meal in the fields. A mapmaker who could have shown us the road alone has caught an equally ordinary moment that usually goes unrecorded."
  ],
  "292_3/293_1": [
    "The woman by the hedge could get to the other side of the road in a few steps. In the Ditchley portrait a step of much the same length would take Elizabeth into another county.",
    "One map makes a little room for a passing stranger. The other has practically disappeared under the skirts of the queen."
  ],
  "349_1/350_1": [
    "A pot has rolled over on the alchemist’s floor. We can see right into its open mouth. The next person to come hurrying through the room may be less fortunate.",
    "At Zama a whole helmet has come loose and landed in the path of the elephants. There is still time to admire the curve of its rim."
  ],
  "349_2/354_1": [
    "At Cort’s white cuff we lose sight of the very fingers we might hope to catch at work. They disappear into the folds of his cloak.",
    "Goltzius shows us a hand all the way to the nails. The best evidence of what he could do with it lies in the little net of lines immediately above the cuff."
  ],
  "212_4/213_2": [
    "Aertsen’s cook needs both hands to manage the spit. We can judge the space she needs to turn by the distance between its lower end and the pot on the floor.",
    "In Beuckelaer’s kitchen even the nearest work surface seems to be occupied by a cauliflower. The food has taken the cook’s place. We see an astonishing abundance and almost nothing of the labour it will take to turn it into dinner."
  ],
  "272_1/311_2": [
    "Every capital letter in Vasari’s name had to be picked out of a box. At the back of Amman’s shop two men have the daylight they need to distinguish one little piece of metal from another.",
    "It would take very small type indeed to credit everyone who had a hand in making the book."
  ],
  "215_2/42_1": [
    "The edge of Bruegel’s cornfield tells us how far the men have got with their scythes. There is a long curve of stubble where the blades have passed.",
    "Van der Heyden brings a scythe right out over the lettering. A man has put it down for a drink and left us with the sharp end."
  ],
  "272_3/276_5": [
    "The little patch of blue through the central arch at Vicenza promises a very good walk. An actor taking it would soon find that the houses along the street were getting too small for him.",
    "At the Uffizi the windows also appear to get smaller with every step into the distance. Here we can walk down and check."
  ],
  "350_1/351_2": [
    "Look through the alchemist’s window. The family have put on their outdoor clothes and the little procession is heading for charity. We can guess what became of the contents of the purse.",
    "Wierix also lets us see into the future through an opening in the wall. If you lose track of the travellers, the letters below the picture will help you find them again."
  ],
  "346_1/350_2": [
    "Here is enough information to draw a plan of a sugar works, down to the place where the water turns the wheel. A map showing how to get there would be another matter.",
    "In six lines Anna Rügerin manages to put her printing shop in Augsburg without showing us a single brick."
  ],
  "288_3/300_2": [
    "The man behind James is so close that he can reach the saint’s neck without taking another step. The distance between the two men is just about the length of an arm.",
    "Sebastian’s archers will have to move away from him before they can begin."
  ],
  "298_1/300_3": [
    "Vargas’s visitor in yellow has managed to kneel down and take up more room than most of the people standing. To get to the child from our side we should have to step over his leg and mind the sheep.",
    "Navarrete leaves an inviting gap between two men. We can see the child quite plainly through it. We can barely see where to put our feet."
  ],
  "34_2/34_7": [
    "If you were late to the wedding at Cana you could pick out Christ from the far end of the room. Follow the gap between the two great banks of columns down to the table. There he is, directly above the musicians.",
    "Try arriving late for Alexander’s reception of the Persian royal family. The great block of stone in the middle brings us to a bearded man bending over the women. The two men we have to choose between are already some way off to one side. Veronese has let us share the queen mother’s predicament."
  ],
  "179_1/42_4": [
    "On Scultori’s bridge a man has lifted a weapon high over his head. Below him the swimmer has his shield up in good time. In the other print somebody’s had to fetch a ladder to make a similar assault on a fish.",
    "There’s another surprise down near the water. Among the small letters is the name of Bosch. Bruegel’s surviving drawing for the fish makes it worth asking just what a name on a print can guarantee."
  ],
  "288_3/295_2": [
    "A raised arm gives Sebastian a little shade across his face in Wtewael’s painting. Follow the curve of the arm and you come to the wrist held fast against the tree.",
    "Sánchez Coello has tied the saint up almost within reach of Bernard in his white habit. It feels quite extraordinary that a man should be able to kneel there so quietly when he could be undoing the knot."
  ],
  "43_19/43_23": [
    "Dürer gives himself a walk-on part in the Feast. Over on the right, under a tree, he holds up a notice announcing five months’ work.",
    "In Jesus among the Doctors a slip of paper sticking out of a book announces five days. Five months for a great crowd, five days for a handful of faces pressed together. Dürer gives us two reasons to admire him, his patience and his speed."
  ],
  "43_19/43_24": [
    "The two flying children have a wreath just about wide enough to slip over Mary’s head. In the Feast they’ve acquired a substantial piece of goldsmith’s work with a cross on top.",
    "There are still roses to be had. Follow the descending curve of Mary’s blue sleeve towards the kneeling emperor. Even the man with a crown of his own is getting a garland."
  ],
  "68_1/73_1": [
    "Neither woman is looking at her fingers. Fontana can leave hers resting on the keys for as long as she likes. The moment she starts playing, the woman holding the open music may have to turn a page.",
    "Van Hemessen has given herself a much more precarious occupation. Look for the long stick rising from the hand that holds the palette. It gives her painting hand somewhere to rest while she looks our way."
  ],
  "349_1/352_1": [
    "Two men run across a stretch of clear sand beside the stranded whale. We can use their height as a rough measure of its length. There’s room on the beach to stand back and take in the whole animal.",
    "In Cort’s battle a horse gets in the way before we reach the elephant’s shoulder. The crush makes measuring almost impossible, but it gives us a much better sense of what it might be like to have an elephant bearing down on us."
  ],
  "352_2/353_2": [
    "The little tubes of Beck’s ruff look large enough to put a finger through. On the far side of his face the same piece of linen opens out like a fan.",
    "With Lasso it takes a moment to find the edge of the white against his beard. You can get a much better idea of the thickness of the ruff down where it casts a shadow on his coat."
  ],
  "184_1/44_1": [
    "A singer wishing to join the woman at the keyboard would have a very good view of the music from where we’re standing. She’d have to turn it round to see it properly herself.",
    "Holbein’s men have left their book open on a shelf at about knee height. In both portraits the music is displayed to advantage for someone outside the picture. We can discover what these people might sing without a single one of them opening their mouth."
  ],
  "216_1/217_1": [
    "You could recognise Volcxken Diericx some way off by the stripes on those sleeves. Try looking for them at the Four Winds, down below the great hanging sign.",
    "The engravers of the street have taken the trouble to show us the mouldings round the windows. The people at the shop get rather less attention. How much of a likeness could we see if nobody had told us who ran the business?"
  ],
  "216_2/42_10": [
    "The fools have left a good patch of level ground for a ball to run across. A small group of letters down there is in some danger of being bowled over.",
    "In the battle the loose coins have rolled almost as far as the writing. There’s a useful address among them. Aux quatre Vents, the Four Winds, was the firm from which you could have bought either print."
  ],
  "350_1/356_1": [
    "Barocci brings an act of charity so close to us that we could almost reach over and stroke the little dog at the front of the crowd. To get to the family asking for help in the engraving we’d have to climb across half a workshop and out through a window.",
    "The woman with the empty purse is still indoors. Through the window we can already see what’s to become of her."
  ],
  "353_1/356_2": [
    "Joseph has opened the door a crack. Even if he let us in immediately we’d have to walk past Mary and right across Barocci’s picture to reach the baby.",
    "Sadeler has left most of the front of the building open. Half a dozen visitors could go in abreast. Down by the child there’s barely room for one man to get to his knees."
  ],
  "220_1/73_1": [
    "The dark line beside Catherine’s face is very easy to miss. Follow it downwards and it ends in the fingers that seem to be adjusting the neck of her dress. She’s holding a martyr’s palm.",
    "A tiny easel in the distance is almost as easy to overlook in Fontana’s portrait. Imagine trying to guess from the rest of the picture what the woman at the keyboard did for a living."
  ],
  "274_1/275_1": [
    "Medusa’s head is in full view. Perseus holds it obligingly to one side and keeps his own head quite clear of it. Even the hand holding the sword hangs well away from his body.",
    "Giambologna has put three people in scarcely more width than Cellini allows one standing man. To see what the man at the bottom can see we should have to leave this comfortable spot and walk round the group."
  ],
  "350_2/359_2": [
    "A man bending over his work is apt to get in the light. In the sugar refinery we can look over his shoulder, see what’s on the bench and quite easily make out what the men behind him are up to.",
    "Annibale Carracci brings us up against the counter. We’ve an excellent view of a butcher’s rolled sleeve and very little idea of what his hand is doing to the animal at his feet."
  ],
  "167_2/167_3": [
    "From the lawn at Hardwick it looks as though Bess had the whole hillside to herself when she chose where to put her house. The photographer in the Old Hall can scarcely get the New one in without including a considerable quantity of the other house.",
    "Those empty windows give a deceptive impression of the time between the two. For several years in the 1590s you could have watched the builders at work on both."
  ],
  "356_2/357_1": [
    "In Ludovico Carracci’s Annunciation, Mary’s dark hair against the pale wall gives us an excellent idea of the angle at which she’s holding her head. Her face is in half shadow.",
    "Turn to Barocci’s stable and it’s the tip of her nose, her cheek and her chin that catch the light. You could cover up the baby and still make a very good guess at where he was lying."
  ],
  "340_1/357_2": [
    "What a lot of the floor the Bentivoglio children leave clear for us. Lorenzo Costa has arranged the family in two parties with an uninterrupted view up the middle to the Virgin’s throne.",
    "Try walking up the middle of the Bargellini altarpiece. You’d tread on the habit of the kneeling woman. Ludovico Carracci’s one donor takes up a surprising amount of room for somebody dressed so very modestly."
  ],
  "343_1/353_1": [
    "There’s room on the back of the chasuble for three stories. In the middle one, two of the kings have arrived together and are waiting quite patiently for the third to finish presenting his gift.",
    "In Sadeler’s print the kneeling king has spread his cloak all over the floor. To judge by the angle at which one of his companions is leaning in, he’s having some difficulty in getting a good look at the baby."
  ],
  "351_1/352_2": [
    "Hieronymus Beck’s beard comes to a point just where it meets the linen of his ruff. There’s a little interval of bare skin between the beard and the drooping ends of the moustache. The whole drawing by Jan Wierix measures scarcely six centimetres from top to bottom.",
    "His brother Hieronymus has six heads to attend to in the engraving. The beard on the man in the cap seems to have caught a breeze that’s missed everybody else."
  ],
  "345_1/351_2": [
    "Sibylla von Bondorf’s tree has a curious crop of white ribbons. In places a ribbon winds so close to the little figure whose name it bears that he could quite easily take hold of the end.",
    "Hieronymus Wierix has found room for two whole columns of writing under the Visitation. It takes a surprisingly sharp eye to find the tiny letters that tell you which bit of the picture each line belongs to."
  ],
  "349_1/354_2": [
    "A man has fallen so close to the foot of Cort’s battle that there’s barely room to squeeze the inscription in underneath him. At least he’s reached the ground.",
    "The lettering round Icarus gives him no such assistance. With one foot at the top of the print and his hand nearly at the bottom he could be turning a somersault. It takes that little strip of sea to tell us how far he’s still got to fall."
  ],
  "354_1/354_3": [
    "Goltzius seems to have fitted Hercules out with several more muscles than the rest of us possess. Much the same thing has happened to the back of his own hand.",
    "Down at the cuff you can see how it’s done. A close mesh of lines gives way in places to the barest suggestion of a mark. The astonishing thing is how much like an engraving he could make a pen drawing look."
  ],
  "349_1/358_1": [
    "There’s an excellent lesson in engraving to be had from the hindquarters of Cort’s elephant. The lines come round in long curves, thinning as they come into the light. A very similar arrangement will do for a horse.",
    "Agostino Carracci knew Cort’s work well. Look at the horse on the extreme right of his Crucifixion. The curves of the engraved lines carry the light round its haunches. Once an engraver has learnt that turn of the line, he can give almost any animal the appearance of solid bulk."
  ],
  "351_1/358_2": [
    "Christ’s head has rolled so far to one side that the man who’s taken the weight of his shoulders can look straight over it.",
    "Jerome still has the use of his neck. Agostino Carracci has brought the priest’s hand almost level with the old man’s mouth. There’s just enough space left between them for Jerome to make a movement of his own."
  ],
  "150_1/151_1": [
    "There’s a narrow strip of blue between Elizabeth’s sleeve and the side of her bodice. It goes a long way towards explaining the cut of the dress. Hilliard’s sitter has scarcely room to get the tops of her sleeves into the picture.",
    "Her ruff spreads out on either side until the lace all but touches the frame. Leave out the jewellery for a moment and consider how much of each woman’s position in the world you can read from the linen at her neck."
  ],
  "151_1/151_2": [
    "The little ring above the plain oval would have taken a cord. Hilliard has given us a very fair idea of how the thing might have hung by painting a pendant on the woman inside it.",
    "Follow the line down the middle of the other miniature and you arrive at a jewel too. This one’s outside the picture, set in the goldsmith’s elaborate addition to the foot of the oval."
  ],
  "152_1/294_1": [
    "The Earl of Essex has grown a beard. It comes so far down over the collar in Isaac Oliver’s little portrait that it takes a moment to see how little of the collar has actually been painted.",
    "In William Segar’s portrait the young man’s embroidered clothes spread out below his face. In the miniature, most of that display has gone. The beard alone takes up much of the space once available to tell us how splendidly Essex dressed."
  ],
  "291_2/294_2": [
    "The woman traditionally called Anne Knollys has a ruff so beautifully pleated that you can reckon up the folds one by one. Begin just below her chin and count out towards the shoulder.",
    "On the woman holding the gloves the edge of the linen breaks up into hundreds of little loops against the brown. For anything like the regular intervals of Anne’s pleats you’d do better to count the jewels down the two dark bands of her dress."
  ],
  "168_2/168_3": [
    "Some of the deer in the High Great Chamber at Hardwick are remarkably well camouflaged. From the far side of the room it’s quite easy to mistake a pair of forelegs for the lower branches of a tree.",
    "Come closer and the legs sort themselves out. The branches present a fresh difficulty. Somewhere on the way up the wall a twig modelled in plaster can become a stroke of paint."
  ],
  "291_1/293_2": [
    "Peake’s officer has a great orange bow tied round his arm. There’s a fine sweep of orange behind Captain Lee’s shoulder too. Stop at the sword hilts and you could make quite a list of things the two men have in common.",
    "Peake lets us go a few inches further. Marcus Gheeraerts takes us all the way down to the toes of the captain’s bare feet, spread out to take his weight on the uneven ground."
  ],
  "153_1/291_1": [
    "Where are the King of France’s elbows? Clouet has allowed the satin to billow out on either side until even a generous estimate of the breadth of the man inside it seems inadequate.",
    "Robert Peake leaves a triangle of plain brown between the officer’s waist and his arm. We can follow the outline of the body through rigid armour more easily than we can through the king’s soft satin."
  ],
  "198_2/199_1": [
    "Bocskay’s writing comes down to a point above the pear. Hoefnagel has grown a flower on either side of it and there’s still a little air left for an insect to fly about in.",
    "On the page with the rose the writing takes up nearly all the space. The flower has had to lie down. The insects, on the other hand, have acquired legs long enough to get across half the page at a stride."
  ],
  "286_1/288_1": [
    "Up in the right hand corner of the Flood a man has got both hands round a branch. His elbows are already at full stretch. One more person hanging on to him might be the end of the lot of them.",
    "In Frans Floris’s picture it’s quite hard to find anything to hang on to except another falling angel. An outstretched arm takes you straight down into the next disaster."
  ],
  "151_3/152_1": [
    "Hilliard’s young man may be the Earl of Essex. There’s a good deal of gold writing round his head, none of it quite as helpful as a name would have been.",
    "Isaac Oliver’s Essex has a beard that strays over the faint outline of his collar. Imagine trying to paint the linen in behind those hairs. There’s a good case for thinking Oliver had gone as far as he meant to go, and kept the likeness for making further portraits."
  ],
  "157_3/157_4": [
    "Watch what happens to Christ’s fingers in the two pictures by El Greco. In the square a hand comes down from a pink sleeve to touch the blind man’s face. You have to pick it out from a considerable number of hands belonging to other people.",
    "On the cross the fingers are spread so wide that we can see the wood between them. The man whose eyes we’re interested in now is Christ himself."
  ],
  "356_1/35_3": [
    "There’s a small boy down at the front of Barocci’s crowd who’s found something much more interesting than the proceedings overhead. Follow the direction of his gaze across the picture to the musician.",
    "In Caravaggio’s room there’s a lute being held a few inches from the ear of the young man with the grapes. It might as well be at the other end of the street for all the attention he’s paying it."
  ],
  "357_1/35_4": [
    "A lily on a long stem marks the halfway point on the journey across Ludovico Carracci’s floor from the angel to Mary. There’s a clean run of tiles all the way back to the wall.",
    "In Caravaggio’s room the most direct route from the caller to the company at the table is several feet above the floor. Christ’s outstretched finger and the sloping edge of the light show us the way."
  ],
  "295_1/296_1": [
    "The elder of the two little girls is about to part with a wreath. Her sister’s fingers are so close to hers that it would take only the smallest movement to complete the exchange.",
    "Nearly a quarter of a century later Isabel Clara Eugenia has her hand in much the same position, with the fingers spread. The little gaps between them are filled with the gold and jewels of her own dress."
  ],
  "287_1/296_2": [
    "Philip stands beside an empty chair, one hand gripping the end of the arm. It gives him a point of support and lets us see him at his full height.",
    "Mary sits well back in hers, both hands occupied in her lap. The upholstered arm draws a line of bright red towards them. We can follow Philip’s stance right down to his shoes. With Mary our attention settles on her hands."
  ]
}
