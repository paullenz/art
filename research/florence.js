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
  "q4tob": [
    "National Gallery · Tobias and the Angel, NG781",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-andrea-del-verrocchio-tobias-and-the-angel"
  ],
  "q4va": [
    "V&A · The Fontignano fresco and its reception",
    "https://www.vam.ac.uk/articles/perugino-and-his-rediscovery-by-the-pre-raphaelites"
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
^q4va
#A death in the middle of a commission
Perugino died during an outbreak of plague. The V&A calls the Nativity unfinished. The catalogue produced for the fifth centenary of his death assigns completion on the right to pupils. It is worth keeping both statements in play. The death of the man who accepted a commission, the last day somebody went up the scaffold and the day a parish decided it could live with the result could all be different dates.
^q4fd
There is a particular danger in trying to distribute the hands by the apparent weakness of a passage today. A coat of whitewash once concealed the work. In 1843, after restoration, it was detached. It reached the London museum in 1862. A thin or interrupted stretch of colour could belong to the history of its removal. Before letting it settle a question about the last weeks of Pietro’s life we would need someone who knows the surface well enough to distinguish a stopping point from a loss.
^q4va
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
})()
