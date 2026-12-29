;(()=>{
// Keep the course, the chapters and the guided pictures on the same source records.
Object.assign(library.sources,{
  "fPippo": [
    "Treccani · Brunelleschi, guild dates, the Pistoia workshop and the Roman journey (Italian)",
    "https://www.treccani.it/enciclopedia/filippo-brunelleschi_%28Dizionario-Biografico%29/"
  ],
  "fPistoia": [
    "Italian national catalogue · San Giovanni Evangelista, attribution and the revision of the Pistoia agreement (Italian)",
    "https://catalogo.cultura.gov.it/detail/HistoricOrArtisticProperty/0900126097-1_23_1"
  ],
  "fMemoir": [
    "Lorenzo Ghiberti · Commentarii, II, section 19, pp. 45–46, Schlosser edition (Italian)",
    "https://resources.warburg.sas.ac.uk/pdf/cnh955b2403138.pdf#page=61"
  ],
  "fAccounts": [
    "Finestre sull’Arte · the biographer’s account of the two entries, with photographs",
    "https://www.finestresullarte.info/en/works-and-artists/the-1401-competition-that-changed-art-history-the-challenge-between-ghiberti-and-brunelleschi"
  ],
  "fNanni": [
    "Romano Nanni · Il Badalone, pp. 66–72, privilege, river transport and the disputed loss (Italian)",
    "https://oajournals.fupress.net/index.php/asf/article/download/8006/8004/7883#page=2"
  ],
  "fJune": [
    "Cathedral works · 12 June 1427, low water and two deadlines, II 2 1, f. 61r (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C114/T003/TBLOCK00.HTM"
  ],
  "fDec": [
    "Cathedral works · 4 December 1427, revised terms for the marble, f. 72v (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C136/T009/TBLOCK00.HTM"
  ],
  "fMay": [
    "Cathedral works · 12 May 1428, eight days to move the marble, f. 83v (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C156/T006/TBLOCK00.HTM"
  ],
  "fOct": [
    "Cathedral works · 1 October 1428, authority to hire carts, f. 92r (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C173/T007/TBLOCK00.HTM"
  ],
  "fClose": [
    "Cathedral works · 3 December 1432, the four destinations and settlement, f. 191v (Latin)",
    "https://duomo.mpiwg-berlin.mpg.de/ENG/HTML/S021/C353/T001/TBLOCK00.HTM"
  ],
  "fWright": [
    "Alison Wright · The Politics of the Gilded Body, pp. 9–10, especially note 16 on the trial for gilding",
    "https://discovery.ucl.ac.uk/id/eprint/10109060/3/Wright_Politics%20of%20the%20Gilded%20Body%20with%20figs.%20post%20AW.pdf#page=9"
  ],
  "fFlog": [
    "Opera di Santa Maria del Fiore · Flagellation, position on the door and the four attendants (Italian)",
    "https://catalogo.duomo.firenze.it/operedarte/4323"
  ],
  "fBack": [
    "Opera di Santa Maria del Fiore · North Doors seen from inside",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/galleria-delle-sculture/9253/lorenzo-ghiberti-retro-della-porta-nord-di-ghiberti"
  ],
  "fSize": [
    "Zanichelli · the two bronzes illustrated together, p. 17, figs 15.23–24 (Italian)",
    "https://staticmy.zanichelli.it/catalogo/assets/9788808840202_04_CAP.pdf#page=17"
  ],
  "fMatt": [
    "Opificio delle Pietre Dure · Saint Matthew, the failed pour, silver inlay and surviving gold (Italian)",
    "https://opificiodellepietredure.cultura.gov.it/attivita/lorenzo-ghiberti-san-matteo-1419-1422-chiesa-di-orsanmichele-firenze/"
  ],
  "fNiche": [
    "Web Gallery of Art · Saint Matthew and his tabernacle, photograph and commentary",
    "https://www.wga.hu/html_m/g/ghiberti/various/st_matt1.html"
  ],
  "fJohn": [
    "Web Gallery of Art · Saint John the Baptist at Orsanmichele",
    "https://www.wga.hu/html_m/g/ghiberti/various/st_john.html"
  ],
  "fOrs": [
    "Musei del Bargello · Orsanmichele, position of the original statues and guide to the collection",
    "https://bargellomusei.it/wp-content/uploads/2024/01/ORS-brochure-1.pdf"
  ],
  "fCossa": [
    "Palazzo Medici Riccardi · the executors, permission to build, payments and attributions (Italian)",
    "https://mediateca.palazzomediciriccardi.it/works_and_environment/monumento-funerario-dellantipapa-giovanni-xxiii-baldassarre-coscia-o-cossa/"
  ],
  "fOpera": [
    "Opera di Santa Maria del Fiore · the Cossa monument, height, location and heraldry",
    "https://duomo.firenze.it/en/discover/baptistry/9144/"
  ],
  "fImages": [
    "Web Gallery of Art · full views, inscription, effigy and canopy",
    "https://www.wga.hu/html/d/donatell/1_early/antipope/index.html"
  ],
  "fVigil": [
    "Alison Wright · The Politics of the Gilded Body, pp. 30–36 and 39–42, the funeral and the light on the effigy",
    "https://discovery.ucl.ac.uk/id/eprint/10109060/3/Wright_Politics%20of%20the%20Gilded%20Body%20with%20figs.%20post%20AW.pdf#page=30"
  ],
  "fAbraham": [
    "Opera di Santa Maria del Fiore · Stories of Abraham, the servants and the arrest of the knife (Italian)",
    "https://catalogo.duomo.firenze.it/operedarte/1324"
  ]
})
function passage(id,anchor,remove,body){
 const c=library.chapters[id],i=c.lines.indexOf(anchor)
 if(i<0||c.lines.lastIndexOf(anchor)!==i)throw Error('Check Florence insertion in '+id+' '+anchor)
 const rows=body.trim().split('\n')
 for(const line of rows)if(line.startsWith('^')){
  const key=line.slice(1)
  if(!library.sources[key])throw Error('Missing source '+key)
  if(!c.refs.includes(key))c.refs.push(key)
 }
 c.lines.splice(i,remove,...rows)
}

passage('a7','#How much of Rome did two friends measure?',0,`
#A trial before the famous trial
There is a small irony in the survival of Filippo’s name. His father could have given you the full legal description of a Florentine in a line or two. At Pistoia the person we are looking for is called Pippo from Florence. We can follow the goldsmith much further than we can follow the particular piece of silver he had under his hammer.
In 1398 Filippo applied for entry to the silk guild. His registration as a master came in 1404. Between those dates he helped furnish a cathedral and competed to furnish a baptistery. The men commissioning the Baptistery doors in Florence were willing to consider an entry from somebody who had yet to attain that standing. A guild date makes a particularly bad birthday for an artist.
^fPippo
The earlier job was at the cathedral in Pistoia. The altar of Saint James had been acquiring precious metalwork for generations. Two groups of goldsmiths were engaged to complete the sides of the great silver structure rising behind it. Leonardo di Mazzeo and Piero di Giovannino had Pippo on their side. The other group had Domenico da Imola. Both young men had to give a sample of their abilities. Here was a perfectly good reason for holding a trial even when there were jobs for both candidates.
On 7 February 1400 the terms changed. The revised arrangement was intended to economise on silver and the two groups exchanged sides. Imagine trying to locate Pippo’s work today on the strength of the first agreement. You could have identified his employers correctly, read the document in the original and gone straight to the wrong end of the altar.
^fPistoia
The biography attributed to Antonio Manetti remembers important silver figures at Pistoia. The workshop documents put a Florentine with the right familiar name on the job. The Italian national catalogue goes a step further in its entry for Saint John the Evangelist. Immediately after Brunelleschi’s name comes the word attribuito. This last step requires a judgement about the surviving object. Neither the memory of a commission nor a stipulation that a man must display his skill tells us which of the finished figures his colleagues left for him to make.
^fPippo
^fPistoia
`)

passage('a7','#An experiment you had to stand inside',0,`
#How to lose a commission
The most flattering story about Filippo’s failure gives him the last word. In the account associated with Manetti the judges find so little to choose between the entries, and so much work waiting to be done, that they propose a partnership. Filippo would rather forgo the whole undertaking than accept half of it. A spectator arriving at the Baptistery twenty years later could see that Lorenzo had got the job. It took a biographer to make the absence of Filippo’s name from the doors into evidence of his independence.
There is a subtler compliment in the account of the year the two men spent preparing their entries. Filippo finishes early. Lorenzo seeks the opinions of other craftsmen and tries to discover how his rival is getting on. To an admirer of Filippo the contrast might suggest that only one of them knew his own mind. To a merchant wondering which man to put in charge of a shop full of specialists, the habit of consulting other people might have looked distinctly attractive. We have the biographer’s distribution of virtues. We have no report from such a merchant.
^fAccounts
In the bronze itself the independence of the principal figure is a rather delicate business. At the far right Abraham’s trailing foot comes down so close to the bent back of a servant that it almost seems to rest on him. The two figures pitch forward towards the left. One has the length of a narrow ledge to brace himself for the blow. The other could almost have been asked to get down on all fours to give his master a leg up. The joke works across a boundary which is meant to separate the two men by a considerable distance up a mountain.
A sculptor could prepare figures separately and still make them depend on one another down to the last fraction of an inch. That distinction matters for Filippo. The freedom to move a figure about before fixing it to the ground gives the designer an opportunity to adjust a relationship like this one. We cannot see an earlier position for the servant. What we can see is how little room for manoeuvre the finished composition has left him.
^r8BrunBargello
^fSize
`)

passage('a7','#A hole held up in the air',0,`
#The architect’s boat
In June 1427 the cathedral authorities had a problem with the weather at Pisa. They needed a large quantity of white marble just when the Arno was running too low to bring it up to Florence in the usual way. One of the men responsible for getting stone up to the top of the cathedral offered to take responsibility for getting it to the bottom.
Six years earlier, on 19 June 1421, Florence had granted Brunelleschi a privilege for a new kind of vessel. The attraction was a promise of cheap transport at any season. For three years the city would restrict competing innovations on the waters within its territory. The privilege makes sense of the architect’s interest in a river in summer. It does rather less for anybody who wants to build a working model of his invention. The description of the benefits is so much better than the description of the boat that even the identification of the invention with the vessel later called the Badalone needs an argument.
^fNanni
On 12 June 1427 the wardens authorised their administrator to engage Filippo to move a hundred thousand local pounds of marble at his own expense. Half was due in July and half in August. In return he was to have four lire and fourteen soldi for every thousand pounds. There is a very human phrase near the beginning of the resolution. Along with the damage the shortage would do the works, the wardens anticipate the embarrassment it would cause them.
^fJune
The next time the figure of a hundred thousand appears it would be easy to give Filippo credit for another large order. On 4 December the wardens agreed a rate of four lire and ten soldi per thousand and a deadline in the middle of January. This time they took care to include in the quantity reckoned to his account marble already brought to the works and marble lying at points along the way. The historian Romano Nanni reads this as an attempt to get the summer business finished. Adding the two figures together would pay the architect twice for some of the same stone.
^fDec
By May 1428 the works had a name for the machine and two addresses for the problem. The Badalone had brought marble as far as Empoli and Castelfranco. Filippo was to arrange for boats to bring it on within eight days. Failing that, the administrator was to see to it himself before the month was out. On 1 October the works authorised the use of carts at Filippo’s expense. There is an entire history of an engineering experiment in the change from boats to carts. There is very little in it to tell us what went wrong aboard the vessel.
^fMay
^fOct
The most useful entry comes four years later. On 3 December 1432 the wardens gave permission to enter the account in the books on terms to be settled by two of their number. In a few lines the clerk takes the marble up the Arno in stages. Some had come to Castelfranco, some to Fucecchio, some to Empoli and some all the way to the works. The rate in this entry is once again fourteen soldi on top of the four lire. It would be rash to turn any one of these rates into a statement of Filippo’s profit. Even the cost of the carts would make a difference.
^fClose
There is an appealing version of the story in which the great inventor lost his cargo in the river. Nanni’s painstaking reconstruction leaves very little room for the disappearance of the entire consignment. It leaves plenty of room for uncertainty about the boat. Even the stone which arrived in Florence could have changed vehicles. The cathedral archive follows the marble because the cathedral had to pay for it. The point at which the history of an invention becomes most interesting to us may be exactly the point at which the customer ceased to care how it worked.
^fNanni
`)


passage('a8','#The education of a workshop',0,`
#Counting the men in the room
For a moment in the second of Ghiberti’s Commentaries it is possible to catch the author in the act of making history. The summons reaches him in Pesaro. He asks leave of both the ruler and the painter with whom he has been working. The ruler lets him go at once. It has just taken Lorenzo several lines to explain how attached he had become to painting and what hopes he had of further work. For his employer it was a moment’s decision. For Lorenzo it meant putting a promising career at risk.
On the next page, in Julius von Schlosser’s edition, the sculptor gives his readers the names of his competitors. Filippo comes first. Five names follow, ending with Niccolò Lamberti. The author immediately adds that there were six of us. If they all designate different men, the writer himself makes seven. Modern lists of seven entrants can look like a straightforward transcription of a statement which the winner took the trouble to put on record. They are already an interpretation of it.
^fMemoir
^ghi
Ghiberti has a much clearer memory of the form of the judgement. Thirty-four men from Florence and elsewhere, drawn from several trades, gave their verdict in writing. He wants us to know that the verdict carried the assent even of the men who had competed with him. Filippo thus comes into the story twice, first as a rival and then as a witness called in support of the winner.
There are two kinds of professional recognition here. Fellow craftsmen could be asked to approve the quality of a demonstration piece. A body of merchants had to agree to put the resources of their guild behind the man who made it. Ghiberti gathers both constituencies into his account of a single triumph. To check it we should like to read the individual opinions he describes. The document we can follow much more closely is the agreement about what should happen next.
^fMemoir
^fAccounts

#Three reliefs a year
On 23 November 1403 Lorenzo and Bartolo di Michele took on the commission together. The younger man, who had yet to enrol in a guild, had the benefit of the older man’s standing. The obligation to execute the reliefs fell specifically on Lorenzo. For assistance he might employ his father. In the space of a few lines the goldsmith who had taught him his trade became somebody whose services his pupil could call on.
Much of what we know of the commission has passed through the hands of a remarkably helpful late reader. In the seventeenth century Carlo Strozzi made extracts from the Calimala records. The originals on which those extracts depended were subsequently lost. It makes a difference to the sort of questions we can put to them. A reader interested in the terms of an agreement might take down a rate of production very carefully without copying the names of everybody who witnessed it.
^ghi
Three reliefs a year for twenty-eight compartments. Even if the shop had to finish the last one in a year of its own, it should have been possible to see the whole cycle in ten years. Over twenty elapsed before the doors went up. The figures look damning until one asks what was due at the end of a year and what else had to be ready before the first person could walk through the opening.
The guild did have a problem with the pace of work. On 1 June 1407 it tightened the terms. Lorenzo was now to account daily for the activity of the shop. He was also to seek permission before taking on other work. The provision extended a year beyond completion in case the merchants wanted him for another job. An employer anxious about delay was already concerned to retain the services of the man who had kept it waiting.
^ghi
^r7NorthDoor
Expenditure on materials suggests that a great deal of the casting of the individual reliefs may have been accomplished by 1415. A purchase can date the acquisition of metal in a workshop much more securely than it can date the emergence of a particular angel from a mould. The later stages of the enterprise included casting the great framework itself. Go round to the back of the doors in the cathedral museum. The division into twenty-eight compartments persists on the inside, where a congregation leaving the Baptistery faced a succession of lions’ heads. Every visitor admitted through the finished doors had reason to see the side which the competition had done so little to test.
^fBack
^ghi
On 30 March 1423 the consuls authorised the gilding of the reliefs. On 19 April 1424 the doors were hung on the east side, facing the cathedral. Both dates are worth carrying into the museum. They explain how a bronze might spend years in a shop before acquiring some of its most conspicuous features and how a man standing due east of the Baptistery in 1424 could be looking straight at what we call the North Doors.
^ghi
`)

passage('a8','#The man on the other side of the glass',0,`
#The price of a second pour
In the summer of 1419 Lorenzo acquired a client who had worked out a particularly effective way to specify the size of a statue. The bankers of the Cambio wanted Saint Matthew at Orsanmichele. They had a committee of four, including Cosimo de’ Medici, a sculptor with a record of achievement on the site and a measuring stick more than eight feet tall. Matthew must be at least as big as the bronze John the Baptist which Lorenzo had made for the merchants of the Calimala.
The merchants had supplied a formidable precedent. John has a garment of animal skin under his mantle. Find the small irregular shapes at the neck and follow the fabric down across the chest. A succession of great slung folds soon takes over from the little locks of hair. The change is wonderfully economical. A person close enough to see the skin can identify a man who has lived in the wilderness. A spectator coming along the street sees a figure dressed with almost ceremonial grandeur.
^fJohn
^ghi
The bankers had chosen a man whose earlier profession made a rather delicate advertisement for theirs. Matthew had collected taxes. The object in his left hand is an open Gospel. One edge of the book projects well beyond the fall of the mantle and the two pages turn at slightly different angles to the light. On the other side of his body the fingers of his right hand curl over an interval of air in front of his chest. The book offers something definite to read. The suspended hand gives the impression that somebody is about to explain it.
^fNiche
The conservators at the Opificio delle Pietre Dure found silver in the whites of the eyes, in the letters on the pages and in the inscription below. Small traces of gold leaf survived along the edges of the garment. Imagine what a glance up from the street might have collected on a bright morning. The writing could announce its presence to a person who could never have made out a line of it. From that distance the same metal did the work of making a face look back.
^fMatt
Getting the bronze to take the form of that upper body proved expensive. The intention had been to cast the figure in one piece. The first attempt in 1421 went wrong. The Web Gallery of Art suggests the projecting hand and book as possible casualties, while acknowledging the difficulty of telling. The Opificio’s account of the examination of the bronze carries particular weight here. The conservators report evidence in the metal itself that the upper part had to be made again. The guild’s book about its pillar supplies a fact which no scrutiny of the join could yield. Lorenzo bore the expense of the second attempt.
By 30 January 1422 the new casting was ready for the work of cleaning and chasing. Michelozzo appears among the collaborators. Five years later his tax return still listed money owing to him for Saint Matthew from the time he had been Lorenzo’s associate. An account for the commission could be drawn up in March 1423 while a craftsman who helped to execute it still had a claim worth declaring years afterwards. The goldsmith carried some of the risk of a failed casting. One of the people who helped to make good the order carried some of the cost of waiting to be paid.
^fMatt
^ghi
The original figures can now be compared indoors. The museum guide marks John with a K and Matthew with an F. There is an advantage in having the two guilds’ investments at the same level. There is a price too. To recover the oddity of that stipulation about size you have to go back outside, round the corner of the building, and see how much of the appearance of a tall man in a narrow street belongs to the architecture supplied to frame him.
^fOrs
`)


passage('a9','#A school without a register',0,`
#A tomb that must leave room to walk
The men who had to decide how much space to allow a dead pope were the merchants who had kept Ghiberti busy making the Baptistery doors. On 9 January 1422 the Calimala gave permission for a tomb inside the building. Their proviso is worth remembering when you see the result. The monument was to be modest enough to leave the way into the church clear.
The man in question had been elected as John XXIII while Christendom was divided over who had the right to be pope. The Council of Constance deposed him in 1415. By the time Baldassarre Cossa died in Florence in December 1419 he had made his peace with Martin V and become a cardinal again. He had a banker in Florence who had helped secure his release from captivity. Giovanni di Bicci de’ Medici was also one of the four men entrusted with the disposal of his estate.
^fVigil
Even the choice of a burial place has two histories. The cathedral museum describes burial in the Baptistery as Cossa’s wish. The Palazzo Medici Riccardi account distinguishes a wish for burial in a Florentine church from the decision of the executors to choose this particular one. On either account it took the consent of the Calimala to put him here. For a guild intent on maintaining access, a space between two existing columns offered a remarkable opportunity. There was very little room to spread sideways and a great deal of room above.
^fOpera
^fCossa
Begin with a photograph of the whole bay. The monument rises more than seven metres in a width of about two and a half. Near the floor there is room for three women to stand shoulder to shoulder in niches of their own. Hope, Charity and Faith are tall enough to make the storey above them difficult to inspect. From here upwards every change of level involves a new claim on our willingness to look up. A row of projecting supports brings the arms of a family and the insignia of an office out towards us. Two grieving angels hold a scroll open for some very large letters. Above the writing lies a man whose face has been turned towards the floor.
^fImages
The contentious word is quondam. John XXIII, once pope. The inscription records the loss of the office and in doing so grants him the distinction of having held it. The figure above wears a mitre. Read the arms below from left to right. Cossa’s family arms appear twice, first under the papal tiara and then under a cardinal’s hat. Between them are the crossed keys. The heraldry gives us two different answers to the question of his rank without having to fit two hats on one head. A reported objection from Martin V to the wording comes to us in an account of 1684, a very long way from the making of the tomb. The juxtaposition of the name and the headgear survives for us to examine.
^fCossa
^fOpera

#When did the partners start?
The first substantial payment in the Palazzo Medici Riccardi account falls on 14 February 1425. Bartolomeo Valori and Cosimo de’ Medici paid four hundred florins for work already well advanced. In 1427 Donatello and Michelozzo described a partnership of two years’ standing and a monument still in progress. They had received six hundred florins of the agreed eight hundred. Those four hundred and six hundred make a tempting sum for an incautious accountant. The second figure is the amount received so far.
A partnership just coming into existence at the time of the first recorded payment could have taken on a design on which one of its members had already done considerable work. That is one reason to consider Donatello as the initial designer. It requires us to suppose that work followed fairly soon after permission was granted. The interval between 1422 and 1425 is poorly lit. Pagno di Lapo also worked with Donatello. Dividing the marble between the two partners on the assumption that every chisel belonged to one of them would make him disappear.
^fCossa
The bronze figure is widely accepted as Donatello’s work. The suggestion that Michelozzo was responsible for the Virgin and Child above it is less secure. Notice what the two figures of adults do for each other. The Virgin appears against the spreading ribs of a shell, a device that gives a small relief a great deal of presence at a considerable height. Directly below, the dead man has a dark cloth behind the brightness of his body. The sculptors have reversed the usual distribution of splendour in a Florentine altarpiece. It is the mortal who shines.
^fImages
^fCossa
Alison Wright offers a way back from this strange effect to something a Florentine could have seen before there was a monument. On the evening Cossa died, his body was carried into the Baptistery and placed above the font. The mitre was white. So was the cloth covering the bier. Candles, prayers for mercy and the enormous figure of Christ in judgement in the mosaics overhead belonged to the circumstances in which that body was seen. Most Florentines could expect nothing like such a public display of their remains.
In the permanent memorial the gleam of the gilding continues beyond the outline of the figure in a narrow irregular margin. Much of the fabric beneath remains dark. A change in the available light can make the whole body seem to come forward at once. Wright asks whether a spectator could have understood that brightness as an anticipation of what would happen to the dead at the resurrection. A prayer for perpetual light and an advertisement of exceptional privilege could find expression in precisely the same costly surface. We have no means of making the congregation agree about which it saw.
^fVigil
`)


const history=library.chapters.t9
const oldVerdict=history.lines.find(s=>s.startsWith('The accounts of the competition differ'))
// In the published reader superseded sentences remain literal in their original source.
if(!oldVerdict)throw Error('Check the account of the Baptistery jury')
passage('t9',oldVerdict,1,`
There are two surviving entries. The number submitted is a separate question. Ghiberti lists six rivals and then gives a total of six in a phrase which appears to include himself. His modern biographers usually make seven of the names including his own. The life of Brunelleschi associated with Antonio Manetti concentrates on the two men whose reliefs we can still compare. The absence of the others from that account is a poor reason to exclude them from the competition.
^fMemoir
^fAccounts
#A competition for the surface
There was a second use for a trial panel. The men in charge of the Baptistery wanted the story of Abraham gilded so that they could test several masters and choose the best. The instruction survives in a few words of Italian quoted in note 16 of Alison Wright’s study of gilded statues. It has considerable consequences for anybody wishing to pronounce on the relative merits of the two goldsmiths.
Suppose the distinction that had settled the matter for you was the way the gold catches the light on Isaac’s chest. You might reasonably have credited the sculptor with turning the boy’s body towards the light. You would have had a much harder time establishing who decided how far down his flank the gilding should extend, who prepared the surface there and who made the metal shine. We are so used to thinking of gilding as the last stage of making a relief that it takes some effort to see the relief as the first piece of equipment needed to choose a gilder.
^fWright
How much of the test survives? Wright leaves two possibilities open. Several craftsmen might have been given different parts of one surface. More than one of the submitted bronzes might have been used. We know that both surviving entries carry gold. We do not have a map allocating the gilding of either of them to individual hands. Nor does an instruction to arrange a trial prove that the trial took place exactly as intended.
There is a second interval to consider. For the great doors the guild returned to the expense of gilding in 1423. The records as Wright reads them give civic reputation a place in the argument for spending the money. It is a useful correction to an imaginary meeting in which merchants always choose the cheapest object and craftsmen always demand the costliest. A merchant could have an excellent commercial reason for wanting the city in which he traded to have a reputation for magnificence.
^fWright
^ghi
`)
passage('t9','#The public already knew how to read a door',0,`
#An old subject in a new place
For a time the merchants had a practical use in mind for the winning trial. According to the documentary history summarised in the Dizionario Biografico, they kept the possibility of putting the relief into another door if that door were to have stories from the Old Testament. The bronze was displayed in the guild’s audience chamber. Someone doing business there could have seen a sample of an undertaking which had yet to be agreed.
^ghi
The opportunity came. The solution was so different that the old panel would scarcely have helped. In the square relief now on screen watch the angel at the very top right. On the early bronze by Ghiberti a hand approaches Abraham across an interval of air. Here the catalogue of the cathedral works identifies a grip on his wrist. Of the two solutions available for inspection in 1401 it was the one associated with Brunelleschi that Ghiberti eventually chose for his own second treatment.
^fAbraham
There is no need to imagine him conceding defeat after all those years. In the early design the space across which a command must travel belongs to two of the largest figures. In the later one it would be a scrap of sky in a corner, far above the men and the donkey. The connection of two arms makes a single continuous shape which it is still possible to pick out at a distance. A sculptor could change his mind about a gesture because he had changed the size of the story.
~8_8/8_5
`)

// Keep each chapter independently intelligible. The terms and settlement are read together in t9.
function opening(id,prefix){
 const lines=library.chapters[id].lines.filter(s=>s.startsWith(prefix))
 if(lines.length!==1)throw Error('Check Florence reading '+id+' '+prefix)
 return lines[0]
}
passage('a7',opening('a7','Find the donkey in each relief.'),1,`
The animal under Brunelleschi’s altar stretches almost the full width of the lower group. Ghiberti gets the donkey and both servants on to one side of a ridge. Filippo needs the far end of the animal to lead us to the servant immediately below Abraham.
`)
passage('a8',opening('a8','What has happened to Adam and Eve'),1,`
Adam and Eve have made the journey round the corner. On the east they are the subject of the first square. Eve comes out of Adam’s side. By the right edge of the field the two are leaving the garden. The Opera locates them on the south side low down on the jambs, bearing the vessels out of which the great garlands grow. They have acquired children. People who have lost the use of one garden are made to support a prodigious flowering on the outside of another door.
`)
passage('a8',opening('a8','There is an occupational advantage'),1,`
A visitor who approached from the south would know that the two people about to lose everything had a family ahead of them. We have no word from Vittorio on whether he counted on that walk. He had grown up in perhaps the best possible position to know what a stranger coming round the corner would have seen a minute earlier.
`)
passage('a8','#The man on the other side of the glass',0,`
#The letters Lorenzo wrote while the work was late
There is another Lorenzo besides the writer of the Commentaries. He survives in the letters which had to get an answer from a customer. In the spring of 1425 the cathedral administration at Siena had been waiting nearly eight years for two scenes from the life of John the Baptist. The officials had been sufficiently impressed by the Florentine goldsmith to give him a third of the narrative surface of their new font. Now one of them wanted the advances back.
^siTerms
^ghi
In March Lorenzo wrote to Bartolomeo di Giovanni, the official in charge. The work was nearly finished. The epidemic had driven him to Venice and scattered the men. He expected to have everything done by the end of June. A month later he wrote to a fellow goldsmith in Siena, Giovanni di Turino. Giovanni had offered to help finish one of the bronzes. Lorenzo thanked him warmly. The work was nearly finished. He had one of the reliefs himself and Giuliano di ser Andrea had the other. This time he had some bitter things to say about the ingratitude of former associates.
^siLetters
One can easily believe that bad relations in the shop and a general flight from Florence both played a part in the delay. The difference between the letters becomes more interesting towards the end of the second one. Lorenzo wanted some sheets with birds on them back. He had lent them to Goro. He had heard that a woodcarver called Domenico now had them, along with the rest of the things that had been in Goro’s possession. Would Giovanni ask him? The help one craftsman could offer another included the recovery of a few sheets of paper in another city. The letter leaves us tantalisingly little idea of what the birds were for.
^siLetters
!8_9
On 26 June Lorenzo wrote to Bartolomeo about a report that nobody was working on the commission. Giovanni had been to see him. Lorenzo was quite prepared to leave the reporting to Giovanni. One relief could go to Siena for examination, provided it came back quickly. For the gilding he would much prefer Florence, where he had everything to hand for work on this scale. By August he was being pressed by the customs authorities. He had undertaken to bring the Baptism back within three weeks. Failure to get it back might cost him duty on his own unfinished sculpture.
^siLetters
The Baptist has climbed onto a bank. Christ stands below him in the water. The difference in height allows the Baptist to bring his hand directly over the crown of Christ’s head with very little disturbance of the long upright of his body. A narrow bridge of cloth and arm keeps the eye travelling across the sky between them. Below, a succession of little broken ridges carries the stream in quite a different direction, out over the edge towards a real basin of water. The hems of the angels’ robes on the opposite bank almost trail into the current.
^siViews
!8_10
~8_9/8_10
The same man who needs such care over the placing of a hand in the Baptism is now almost lost in a crowd. Herod reaches out from the left. A soldier takes a stride across the front of the throne and reaches in from the other side of the divide. The arm of one man seems to continue in the other. In this commission Lorenzo had to show first what it meant to entrust your body to somebody else and then what it was to have all say in the matter taken away.
^siViews
By May 1427 the name of the impediment had changed again. It was gold. Siena had supplied enough for one scene. Lorenzo said he could not afford to supply the rest himself. The letter which makes this admission, written on the last day of May, still allows him the confidence to promise that the remaining gilding could be done in a day. In the autumn Siena finally took delivery. The author who tells us how completely he once satisfied a panel of judges could spend years trying to satisfy the customers of his maturity.
^siGold
^siTerms
`)
passage('a9','#A school without a register',0,`
#An empty place at dinner
!9_9
The two partners had a particularly revealing exchange with a customer in May 1427. They had already written to Siena about the payment for a relief. By agreement the money was all to go to Antonio d’Esaù, who had accommodated them. They were most surprised to find that fifty florins had yet to arrive. That business disposed of, they would be glad to know which figures were still wanted. They had time at the moment to get on with them.
^siPartners
There is a peculiar urgency to that last request. A delay in naming a saint or a virtue could waste an interval between jobs in a workshop a long way from the officials responsible for deciding the programme. Nothing in the letter assigns a figure to a particular pair of hands. The signatures of Donato and Michele hold good both for the request for money and for the offer of time.
The account for 8 October 1427 is quite specific about the maker to whom credit was due for the story. Donatello had delivered the scene in which John the Baptist’s head came to the king’s table. An earlier arrangement would have given Jacopo della Quercia two of the six reliefs round the basin. This was the one which passed to Donatello. The clerk credited him with 720 lire at four lire to the florin.
^siPartners
~9_9/8_10
In Ghiberti’s scene of the arrest, a man on a raised seat stretches out an arm and a group of men does his bidding. In Donatello’s sequel a kneeling man has come back with the result. At the left of the table Herod’s hands go up. The palms make a little wall between his face and what he has ordered. The bearer has gone down on one knee as carefully as if he were presenting an especially desirable dish. The ceremony proper to a good dinner continues for a moment after the appetite of the principal guest has gone.
^siViews
The middle of the floor has cleared. A strip of paving runs straight out from under the bright cloth into the unoccupied foreground. Beyond the table there is another interval, a wall above which a player is visible. Further into the building, through openings so shallow that the edges of their arches almost disappear, there are people going about the business of carrying a dish. Whether we see the same errand at an earlier stage or the ordinary traffic of the house, the room has a past. It takes time for news to travel through it.
The great architectural surprise is the amount of this palace that Donatello was prepared to let us see over the diners’ heads. The table, near enough to touch, occupies only a strip across the lower half. Above it is a considerable reserve of inhabited space in which the music might go on. A spectator looking down at the actual font would have to reckon with the real water and the small extent of a face of the basin. A spectator looking into the king’s dining room could lose all sense of the thickness of the metal between the two.
^siFont
^siViews
`)
passage('a9',opening('a9','Try the same discipline on the two Davids.'),1,`
In the photographs of the two Davids a dark background closes round the marble, while an arch behind the bronze gives the eye a way past the boy. The little opening between a bent arm and a waist admits the room in which a statue stands. It is a part of the sculpture which the owner of the building can change.
`)
passage('a171','#An agreement about missing books',0,`
#Two men called Antonio
On 9 May 1427 a letter went from Florence to the cathedral administration at Siena with the names of both partners at the foot. Twenty-two days later Ghiberti wrote to the same customer with a request for gold for the second of his reliefs. All three sculptors had been engaged on the same six-sided font. In the meantime they had acquired obligations to two different men called Antonio.
^siPartners
^siGold
The partners directed their payment to Antonio d’Esaù. Lorenzo named Antonio di Jacopo Pini as his banker. There is no reason to transfer the second man’s job to the first. The useful point of likeness is that the customer had to know about both men before the business could be settled. A history of the font compiled from the names of the sculptors alone would have a good deal of trouble explaining where the money went.
^siPartners
That summer Michelozzo had to translate arrangements of this sort into a picture of the assets of a Florentine household. A sum owed to the shop might have been promised away already. The partners’ declaration of the money advanced for marble and the fraction of a tomb still to be completed belongs to the same effort to distinguish what looked like wealth from what would eventually be theirs to spend.
^cat171_1
`)

passage('t9',opening('t9','Imagine that the judges have made'),1,`
The useful thing about a competition for a pair of bronze doors was that a guild could inspect a piece of the work before it chose the man. The awkward thing was that the most expensive parts of the undertaking had hardly begun. A panel the size of a serving dish gave very little indication of a young goldsmith’s ability to keep a foundry at work through a bad year.
`)
passage('t9',opening('t9','Begin with the donkey.'),1,`
A person buying twenty-eight scenes in the same shape had good reason to take an interest in the least important corner of a trial piece. The curved back of a servant absorbed in his foot fills out the lower left lobe of Brunelleschi’s bronze. The famous quotation of the ancient thorn puller earns its keep. With the donkey and the other servant it gives the lowest part of the design a completeness which would stand up to repetition along a row of panels.
`)
passage('t9',opening('t9','Follow Abraham’s arm instead.'),2,`
The knot of arms above has scarcely more room than the head of the donkey below. Ghiberti’s sloping rock frees the torso of Isaac from that pressure. The Italian national catalogue compares ancient sculptural types including the Gaddi Torso, now in the Uffizi, and tentatively suggests that Ghiberti may have owned it. Its availability to him in 1401 remains uncertain. What a patron could judge immediately was the variety of scale a sculptor could obtain within a field of fixed dimensions.
`)
passage('t9',opening('t9','The Italian heritage records for the two'),1,`
Ghiberti cast his scene substantially in one piece. Brunelleschi assembled separately cast elements on a ground. That distinction in the Italian catalogue records introduces a difficulty into any comparison of cost. A join could take hours to finish to the satisfaction of a goldsmith. A flaw in the casting of a figure could be cheaper to put right if the founder had only that figure to cast again. The bronze on the scales at the end of the job would give an imperfect account of the labour and metal which had gone into it.
`)
passage('t9',opening('t9','There are two surviving entries.'),1,`
Only two trials survive. Ghiberti’s list of names and his own count of the competitors are difficult to reconcile, as the discussion of his Commentaries in the Ghiberti chapter shows. Manetti’s much later concentration on the two protagonists leaves the field looking very like the display in the Bargello. We cannot assume that a merchant present at the judging had so few possibilities to consider.
`)
passage('t9',opening('t9','The contract of 1403 involved'),1,`
Lorenzo and Bartolo di Michele took on the job in November 1403. By August 1405 Lorenzo had gathered eleven collaborators, Donatello among them. Carlo La Bella puts the workforce at twenty-five after the guild tightened its supervision in 1407. Paolo Uccello appears as a shop boy. Numbers give us some idea of the cost of an interruption in such a business. If metal or fuel failed to arrive on time, the person at the furnace was unlikely to be the only one who had to find something else to do.
^ghi
The public got the use of the doors in 1424. The change of subject from the Old Testament to the life of Christ had made the sample redundant.
`)
passage('t9',opening('t9','There is a final trap here.'),1,`
The gilded square with Abraham belongs to the subsequent doors. A sacrifice which occupied almost all the available space in the competition has become an episode high up in a much longer life.
`)
passage('t9','#How to put four beginnings in a square',0,`
#Where the money went
On the side of the baptismal font in Siena the water in the Jordan comes down an uneven slope of metal and appears to run out over the edge. When a priest held a child over the basin there were two baptisms going on within inches of one another. The cathedral administration had commissioned a baptism for a place where baptisms would continue to take place. In June 1425 it paid a carrier forty-five soldi to bring a relief from Florence so that someone could look at the work in progress.
!8_9
^siViews
^siTerms
There was a reason to go to the expense of moving a bronze between cities before it was ready for use. The agreement made on 21 May 1417 reserved two opportunities to examine the first relief. The sculptor, Ghiberti, had to show it before gilding and again afterwards. The official responsible for the works and his advisers would have a chance to make enquiries. They were then to fix the price of both panels. Time for the second would run from the making, inspection and valuation of the first. The ten months allowed for each only begin to describe this bargain.
^siTerms
This was a most economical use of a sample. If the arrangement worked, the trial itself could be installed. But the test involved the making of an entire piece of sculpture before the sculptor knew what it would fetch. The contract required an advance of a hundred gold florins. It also allowed for further advances by agreement. A merchant could recognise the advantage of having money to buy materials at the beginning of an enterprise, even if he was unwilling to value the result until he could see it. To the sculptor, credit from a customer had one serious drawback. A customer kept waiting could demand the money back. In 1425 that is what Bartolomeo di Giovanni tried to do.
^siTerms
^ghi
#The value of a day
On 31 May 1427 Ghiberti told Bartolomeo that the remaining relief could be gilded in a day. In the same letter he explained why he could do nothing of the kind just then. Siena had sent enough gold for one. He had used it. Given the means he would gladly have supplied the rest. He had already borrowed close to two hundred florins from Antonio di Jacopo Pini, his banker, for his own needs and to get the work finished. The balance due from Siena had somewhere to go as soon as it arrived.
^siGold
This was an argument designed to move a customer to pay him. A set of accounts would need to distinguish several things Lorenzo had every reason to run together. There is no division of the borrowing between the needs of the man and those of the commission. An earlier request, tentatively dated by the editor to 1427, estimates the gold for the pair at about eighty florins or more and asks for a hundred. A later undated letter mentions an instruction to the banker to provide twenty-five for the second. An estimate, a request, an instruction to pay and an acknowledgement of a debt could all refer to the same operation. A historian who added them up could make the font very expensive indeed.
^siGold
That May Donatello and Michelozzo had also been writing to Bartolomeo. They were astonished at the failure of fifty florins to arrive. The money for their relief was to go to a third party. The men were prepared to take on fresh work. Across the six sides of a single font, the institution had acquired several creditors who had creditors of their own.
^siPartners
~8_10/9_9
#An entry in two currencies
The entry of 8 October credits Donatello with 720 lire for the Feast of Herod. The account gives the conversion, four lire to the florin. For Ghiberti’s two histories a later entry gives 1,680 lire, 210 florins apiece at the same rate. The difference between the work of two famous rivals comes to thirty florins a panel. There is no reason to think that the figures tell us how much more highly one artist was esteemed than the other. We would need comparable accounts of the provision of the metal, assistance, finishing, transport and any payments made outside those entries even to begin to compare their returns.
^siPartners
^siTerms
Ghiberti recalled an offer of 220 for a scene and his own demand for 240. The price actually recorded was lower than either figure. His appeal to the officials’ memory of a conversation and to a particular long account book belongs to a negotiation. The record of the settlement names the official who agreed it with him in Florence, Berto d’Antonio. It also records ratification on Berto’s return. Delivery took place in Florence on 30 October. La Bella dates the arrival of the reliefs at the Opera in Siena to 15 November. There was time for a fortnight of history between handing over an object and getting it to the building.
^siGold
^siTerms
^ghi
One reason we can detect so little of this trouble in the faces of the angels is the success with which the different shops made their work belong together. Another is the history of the surfaces. The recent conservation campaign found wear in the gold on the most prominent parts of the modelling and deposits including oils and waxes from past care. Cleaning recovered a contrast between gold and matt blue enamel in the inscribed bands. The gold for which Ghiberti was so anxiously waiting would have had an effect beyond his two squares. It gave people walking round the font a recurring glint to follow across the successive changes of hand.
^siCare
^siFont
`)
passage('t9','#A jury of your own',4,`
#What a competition could buy
It is easy to give the jury the benefit of a piece of information which cost the Florentines another generation to acquire. One of the two competitors would spend much of his working life making doors. The other would bring the cathedral dome to a close. In 1401 the merchants had no obligation to find the loser an interesting job. They had a means of getting several solutions to a problem in sculpture. They were about to discover how much more work it would take to turn even the most promising of them into a door.
`)

const lesson=foundations.lessons[9]
if(lesson[0]!=='The tender and the verdict')throw Error('Check week 11')
const place=lesson.indexOf('#File two reports')
if(place<0)throw Error('Check concluding exercise')
for(const key of ['fMemoir','fWright'])foundations.sources[key]=library.sources[key]
lesson.splice(place,0,
 '#Check the clerk’s arithmetic',
 'On printed page 46 of the first reading, put a mark beside each name from Filippo to Lamberti. Find the two words fumo sei immediately afterwards. They mean “we were six”. Write the number of competitors you would put on a museum label and underline the part of your answer that the reader could challenge.',
 '@fMemoir',
 '?What can I check without reading Italian?|You can check that there are six names before that phrase, that Lorenzo has yet to name himself in the list and that the number 34 further down the page refers to the judges. The vote is being reported by one of the competitors. This page is a printed edition of his account.',
 'Now return to your first vote. If you used the colour of either relief as evidence for its maker’s skill, read Alison Wright’s note 16 on page 9. Make a second version of your sentence which gives the designer credit only for what you can still defend. If you voted on other grounds, explain whether the decision to test gilders might have mattered to the guild’s timetable.',
 '@fWright')
for(const key of ['cat172_3','cat172_9','cat172_0','cat173_6'])foundations.sources[key]=library.sources[key]
lesson.splice(lesson.indexOf('#File two reports'),0,
 '#What could the judges keep?',
 'Optional archive visit · 10 minutes. The bronze door in this exercise is at the cathedral. Keep it separate from the doors at the Baptistery. Go straight to File two reports if you have made your decision.',
 'A generation later the cathedral officers had an unusually good way to check what they were buying. As a clerk, draw the face of the proposed sacristy door from the specification on printed page 197. Allow two leaves and five squares on each. Put a head at each corner. How can the answer come to twenty-four?',
 '@cat172_3',
 '?Where have the other sixteen heads gone?|Each pair of adjacent squares on a leaf shares two corners. There are four such boundaries per leaf. Check one finished square against the detail of Augustine. The contract also specifies a shrine for the seated figure. Is it there?',
 '@cat172_9',
 'The agreement requires the officers to keep a model and distinguishes some ornament visible on it from the work covered by the price. Write a single sentence explaining what a model could settle. Write another about what it left for negotiation. Would you change either sentence for the earlier Baptistery trial, where the work submitted was itself being judged?',
 '?Why does February 1445 follow July 1445 here?|The Florentine year began on 25 March. Look for the modern equivalent in the heading on page 196. Gentilini dates the invitation to July 1445 and the agreement to February 1446. This is one commission with three contractors.',
 '@cat172_0',
 'Optional follow-up. In the Opificio photographs find the infant numbered 6 with the pieces apart. As the person receiving the shipment, what information would you want written on the pieces themselves? Find out what the workshop actually did before firing.',
 '@cat173_6')
// A return to the same input must not depend on the back button restoring the scroll position.
lesson.splice(2,0,
 '#A short route through the evidence',
 'Allow 15 minutes of the laboratory for this route. The three links open beside your notes. Close each tab to come back to the vote above.',
 '1 · Four minutes. <a href="#compare/7_4/8_8" target="_blank" rel="noopener">Put the two trial bronzes together</a>. Brunelleschi comes first, Ghiberti second. On a small screen scroll past the controls to the two photographs. Decide which sculptor gives the angel the harder job. Keep one visible reason.',
 '2 · Six minutes. <a href="#a8" target="_blank" rel="noopener">Read Three reliefs a year in Ghiberti’s life</a>. Stop when the doors go up. Pick one term of the agreement which the sculptor of your choice could have found difficult to meet.',
 '3 · Three minutes. <a href="#connections/a8" target="_blank" rel="noopener">Find Michelozzo among Ghiberti’s connections</a>. What did a collaborator have to wait for? That later bronze was for another customer. Use it to frame a question for your bidder.',
 '4 · Two minutes. Return to your first vote and add the question you would ask before committing the guild’s money. Stop here for the short route. The longer investigation below tests the witnesses and ends with two reports.')

})()
