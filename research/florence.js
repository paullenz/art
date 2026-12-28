// New readings use existing figures and leave chapter and notebook identifiers intact.
;(()=>{
 const extend=(id,text)=>{
   const chapter=library.chapters[id]
   const lines=text.trim().split('\n')
   const keys=lines.filter(s=>s.startsWith('^')).map(s=>s.slice(1))
   chapter.refs=[...new Set([...chapter.refs,...keys])]
   chapter.lines.push(...lines)
 }
 Object.assign(library.sources,{
  "q4david": [
    "Treccani · David Bigordi",
    "https://www.treccani.it/enciclopedia/bigordi-david-detto-ghirlandaio_%28Dizionario-Biografico%29/"
  ],
  "q4dun": [
    "Jill Dunkerton · Re-examining the technical evidence",
    "https://www.nationalgallery.org.uk/technical-bulletin/dunkerton2011"
  ],
  "q4fd": [
    "Perugino 2023 · The Adoration from Fontignano",
    "https://www.perugino2023.org/perugino_bio/adorazione-dei-pastori-londra/"
  ],
  "q4font": [
    "Perugino 2023 · Fontignano and the Annunziata",
    "https://www.perugino2023.org/perugino_bio/chiesa-dellannunziata-fontignano-perugia/"
  ],
  "q4gha": [
    "National Gallery · Portrait of a Girl, NG1230",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-domenico-ghirlandaio-portrait-of-a-girl"
  ],
  "q4mi": [
    "Vatican Museums · The Miraculous Draught of Fishes",
    "https://www.museivaticani.va/content/dam/museivaticani/pdf/eventi_novita/iniziative/mostre/2024/33_raffaello_pesca_miracolosa_en.pdf#page=1"
  ],
  "q4mir": [
    "V&A · The story of the Raphael Cartoons",
    "https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons"
  ],
  "q4tob": [
    "National Gallery · Tobias and the Angel, NG781",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-andrea-del-verrocchio-tobias-and-the-angel"
  ],
  "q4vamg": [
    "V&A · Raphael Court",
    "https://www.vam.ac.uk/collections/raphael-cartoons"
  ],
  "q4van": [
    "V&A · Colour, relief and infrared viewer",
    "https://www.vam.ac.uk/articles/explore-the-raphael-cartoons"
  ],
  "q4vatic": [
    "Vatican Museums · Saint Paul Preaching at Athens",
    "https://www.museivaticani.va/content/museivaticani-mobile/en/eventi-e-novita/iniziative/mostre/2026/predica-san-paolo-atene.html"
  ]
})
 extend("a23",`#Two left hands and a fish
Suppose we had to enter the workshop by a side door. Leave Leonardo’s name at the entrance and ask to see whatever the men have been using to draw fingers. A small painting in London makes one wonder how many models for a hand a successful Florentine firm actually needed.
In Tobias and the Angel two travellers are hurrying over stony ground. Tobias has gone to collect a debt on behalf of his blind father. Raphael, who knows considerably more about the journey than the boy does, has given him instructions for extracting the useful parts of a fish. The two figures between them carry most of the evidence required to understand the rest of the story. A dangling fish is very easy to see. A box of remedies could be almost anything.
Look at the boy’s left hand and then the angel’s. The National Gallery points out how nearly they repeat one another. Follow the fall of the fingers from the knuckle of the index finger. Imagine how little work it would take to adapt an existing drawing to make a second hand come convincingly out of a different sleeve. The pressure to distinguish the two characters has fallen elsewhere, on the relation of the profiles, the quantities of cloth, the quite extraordinary difference in what happens behind their shoulders.
^q4tob
Close to the ground another sort of economy comes into view. Bits of the landscape show through the little dog. The Gallery sees similar evidence at the fish and suggests that both animals went on late. An assistant starting them might have been presented with a landscape already carried further than necessary. Or a painter responsible for the whole passage might simply have found it easier to get a continuous stretch of country down first. Sequence alone cannot give us the number of people in the room.
#Where could a pupil learn oil painting?
Jill Dunkerton’s technical study offers an intriguing difficulty for the idea of an apprenticeship in a single shop. There is a good deal in Leonardo’s procedure that she can connect with Andrea, including the practice of establishing form in a restricted range of tones below the final colour. The handling of oil presents a harder case. On her reading Verrocchio worked predominantly in tempera. She raises the possibility of a spell with the Pollaiuolo brothers.
^q4dun
This is a proposal about the transmission of a skill. There is no need to turn it into an undocumented change of address. A young man could carry a perfectly serviceable method of building a head in light and dark across Florence and be a beginner all over again on the question of how soon he could safely brush a second colour over the first. It is a more demanding picture of Leonardo’s education than the familiar moment at which he surprised his teacher.
Return the famous name to the room. The little animals have both been proposed as Leonardo’s work. If you accept that a boy with a gift for observation got the fish, what task would you give the painter who made the same hand persuasive twice? An account of Andrea as a teacher needs to find employment for both of them.
^q4tob`)
 extend("a24",`#The work left on the wall
A man who had organised work on the walls of the pope’s chapel spent the last part of his life painting in a village church with a single nave. To get some idea of the place, find the photographs of the Annunziata at Fontignano in the Umbrian catalogue. The church took its name from an earlier image of the Annunciation associated with Benedetto Bonfigli. Even the length of the building is a historical problem. Widening the road cost the nave a little of its extent. One ought to hesitate before standing at the entrance and announcing what the congregation saw.
^q4font
The V&A dates the Nativity from this church to 1522–23. Here is a useful test of what Perugino gained from keeping a successful arrangement in circulation. Two posts stand on either side of the child. Behind them a fence draws a second, more distant line across the ground. Mary and Joseph can kneel in the open and still be understood as attending a baby under shelter. The view between the posts belongs almost entirely to the child. There is room beyond him for a very considerable tract of Umbria.
The museum reproduces a print after the related Nativity in the Cambio. Use it as an intermediary, allowing for the decisions a printmaker makes in translating colour into lines. Begin with the interval between those supports. You can change the number of witnesses at either end of the arrangement without compromising the privacy of the piece in the middle. A successful design could be valuable precisely because it allowed the shop to decide some things very late.
^renx1_2
#A death in the middle of a commission
Perugino died during an outbreak of plague. The V&A calls the Nativity unfinished. The catalogue produced for the fifth centenary of his death assigns completion on the right to pupils. It is worth keeping both statements in play. The death of the man who accepted a commission, the last day somebody went up the scaffold and the day a parish decided it could live with the result could all be different dates.
^q4fd
There is a particular danger in trying to distribute the hands by the apparent weakness of a passage today. A coat of whitewash once concealed the work. In 1843, after restoration, it was detached. It reached the London museum in 1862. A thin or interrupted stretch of colour could belong to the history of its removal. Before letting it settle a question about the last weeks of Pietro’s life we would need someone who knows the surface well enough to distinguish a stopping point from a loss.
^renx1_2
Go back to the money changers’ room and turn from the famous men towards the wall of religious scenes. A visitor impressed by the differences in prestige between Perugia and Fontignano might expect the painter to have reserved his best invention for one audience. His decision to take the older solution back to work makes a good case for asking the opposite question. How much of the great commission was still useful when almost everything about the employer had changed?`)
 extend("a25",`#Davide’s model
Domenico had a brother who could lose a competition more than a decade after Domenico himself had died. The dates in the Italian biographical dictionary make a small drama out of the organisation of a family business. In May 1491 the brothers were invited to compete for mosaic work in two compartments of the vault of the chapel of Saint Zenobius in Florence Cathedral. Davide made the model from Domenico’s drawing. The decision recorded in favour of Monte del Fora belongs to June 1505. Among the judges were Perugino and Lorenzo di Credi.
^q4david
We are used to seeing a name followed by two dates at the top of a chapter. Try entering this job under either brother. Domenico’s list would preserve responsibility for the design but would have to break off before the verdict. Davide’s would take us all the way to the result while leaving open a serious question about his part in the invention. What could a man making a model in mosaic learn about a design that the man supplying the drawing could afford to leave unsettled?
The brothers had good reason to think they could satisfy the cathedral. In 1489 they had been commissioned together to make the mosaic Annunciation over the Porta della Mandorla. The last payment to Davide came in January 1491. The man described as a helper in his father’s tax return of 1480 could now be the person to whom the institution settled its debt. In the early 1490s he also worked on the façade at Orvieto, where the tasks included repairing existing mosaics. A man competent to continue another artist’s work was a considerable asset to a church as well as to a family.
^q4david
#How far does a green sleeve get us?
In London a girl in a red dress turns just far enough for the far cheek to clear her nose. A white line crosses the hair above her ear. A red ornament gathers it behind the head and long crimped strands are allowed to hang free in front. Down at the edge of the picture a sleeve gives us a second strong colour. When the National Gallery bought the picture in 1887 that deep green lay beneath later paint.
^q4gha
The Gallery compares the costume and hair with a portrait identified as Selvaggia Sassetti and attributed to Davide. The likeness of the clothes is easier to establish than the identity of the hand. A fashionable hairdresser could send customers into several painters’ shops. A family could also employ a single firm and still have the work divided between relatives. Earlier opinion favoured Sebastiano Mainardi, Domenico’s brother-in-law. The Gallery now leaves the painter unnamed within the workshop.
^q4gha
!25_2
Giovanna’s profile in Madrid makes a useful control. Follow the narrow strip between the front of the throat and the far edge of the dress. Turn the head towards us by the small amount the London painter has allowed and the task of joining head to body changes considerably. A shop that could offer either view possessed a rather more interesting stock of alternatives than a wardrobe of fashionable sleeves.`)
 extend("t23",`#Seven places at a first performance
There is a trap in the date at the beginning of this chapter. We have returned several times to the day after Christmas in 1519. We have also looked at the Death of Ananias. Put the two together and you will have hung a picture in the Sistine Chapel before it arrived.
According to the V&A’s account only seven of the ten tapestries were ready for that first display. Ananias, Paul in Prison and the Sacrifice at Lystra had arrived by December 1521. We know enough to exclude three scenes from our reconstruction and considerably less about the order of the other seven. A history of composition usually asks what would happen if an artist moved a figure a little to the right. In a room furnished with hangings somebody with a quite different job could change a neighbour, a sequence of events and the amount of daylight falling on a face.
^q4mir
Try hanging the catch of fish beside Paul preaching in Athens. The fishermen bend almost to the water. The preacher raises both arms. A visitor who turned from one to the other could follow a tremendous change in altitude without looking any higher up the wall. One form of apostolic authority grows out of the experience of physical work. The other demands an audience able to stand quite still and follow an argument.
There is evidence for just such a neighbourhood. The print by Étienne Dupérac reproduced by the V&A places the two together in 1578, with Paul nearer the altar. By then the wall towards which he stood had acquired the Last Judgement. The date matters. The print gives an arrangement worth trying, with the considerable advantage that we can specify some of the other things in view. To move that arrangement back to 1519 one would have to carry it across a transformation of the room.
^q4mir
#What could go wrong between a drawing and a loom?
The word cartoon encourages the idea of a first thought, rapidly set down. At the scale of these sheets quite a lot of the business of invention consists of making a decision survive a journey. Choose a fold beside a knee in the London design. If you had to tell a stranger how to make that leg look bent, would you give the stranger its outline, the darkest patch behind it or the light running across its top?
The V&A and Factum Foundation recorded the seven surviving full-scale paper designs in 2019 using colour, surface relief and infrared imaging. Each can answer a different question. In the Miraculous Draught of Fishes the museum’s infrared detail identifies small alterations to Christ’s forehead and eye in the passage from the small design to the full-size cartoon. The visible painting was not simply enlarged without further thought. Conversely, a ridge running across a painted arm in the surface record may belong to the history of the paper rather than the drawing of the figure. A reconstruction of the Renaissance production sequence has to start by choosing which layer of evidence is capable of answering the question. Three kinds of scan provide three kinds of access to a single object; they need not represent three stages of its original manufacture.
^q4van
A weaver had to resolve this problem in the other direction. A darkening which a painter could bring about with a gradual change in the brushful of colour had to be achieved by the distribution of threads. Look for the distance at which the individual decisions disappear. It may take a walk across a room to turn an arrangement of local differences into a single broad shoulder. A standard of beauty apparently founded on the authority of the human body was in practice dependent on the reach of the workshop, the size of a room and the eyesight of its occupants.`)
 extend("t24",`#The man who returned a Raphael
One of the most useful witnesses to the Sack of Rome is a small winged figure holding up a piece of cloth. Find it near the foot of the narrow border on the left of Saint Paul Preaching at Athens in the Vatican photographs. The hands are spread just far enough apart to let us inspect a shield. Two swords stand beside it. The device is quite different from the one at the top of the same strip.
^q4vatic
Here heraldry can take us further than a detailed knowledge of the Acts of the Apostles. The Vatican Museums’ account of the textile displayed at Castel Gandolfo in 2026 states that Leo X’s hanging had reached the Vatican by the end of 1521, was lost in the sack of 1527 and was returned to the pope in 1554 by Anne de Montmorency, Constable of France. It identifies the arms and inscription low on the altered side border as evidence of the return. That alteration has a different status from the central design transmitted through Raphael’s workshop: it records a later act of ownership and restitution, not Leo’s original commission. The Vatican’s current exhibition account is evidence about the survival and identification of the work; it does not establish the textile’s itinerary through the years of absence.
^q4vatic
There is a temptation to fill the twenty-seven years between those events with a continuous account of possession. Consider what it would cost in evidence to do that. Someone had to get the hanging out of Rome. A sequence of sales, gifts or exchanges could have put it at the disposal of the constable. A record of the last transfer cannot tell us who performed the first one, how much money changed hands or when the textile crossed a frontier. The impressive public act at the end makes the silence in the middle particularly easy to miss.
#Which Athens came back?
The problem is harder than identifying the subject. The large designs had probably remained in Brussels, available for another round of weaving. The V&A records a set produced for the French king François I around 1533. By the time the constable made his gesture it was perfectly possible for two courts to possess a magnificent Paul preaching in Athens. A reference in a list to a Raphael of this subject would be a promising start and a dangerous place to finish.
^q4mir
The paper in London supplies another test. Find the standing preacher with his arms raised. In the design Paul stands to the left of the audience, while the Vatican textile reverses this arrangement; he appears on the right. Behind his listeners the gilded statue of Mars has the advantage of a pedestal. The figure of the living speaker and that of the god reach comparable levels in the composition. Reversal is a relationship between design and weaving, not a fingerprint of unique later ownership. Use the linked V&A image of the paper design and the Vatican’s photograph of the textile to check the reversal and the border; the fishing scene reproduced below is a different hanging. A claim about the route of a particular set of threads through Europe needs documentary and heraldic evidence beyond the arrangement of the figures.
^q4vamg
^q4vatic
!28_4
Return to the other border in this course, under the fishing boats. There an account of Leo’s rise to the papacy has been attached to the beginnings of Peter’s career. The altered border at Athens allows another man to make a claim on papal gratitude many years after Leo was dead. Try writing an inventory entry of sixty words that would enable somebody to recognise the returned hanging among several versions. How many of those words would you spend on Paul?
^q4mi`)
})()
