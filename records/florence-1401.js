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
There is a particularly good reason to look at Filippo’s relief after reading about his reported distaste for sharing the work. Start at the far right, where Abraham’s trailing foot comes down so close to the bent back of a servant that it almost seems to rest on him. The two figures pitch forward towards the left. One has the length of a narrow ledge to brace himself for the blow. The other could almost have been asked to get down on all fours to give his master a leg up. The joke works across a boundary which is meant to separate the two men by a considerable distance up a mountain.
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
On the next page, in Julius von Schlosser’s edition, the sculptor gives his readers the names of his competitors. Filippo comes first. Five names follow, ending with Niccolò Lamberti. The author immediately adds that there were six of us. Count the names again. If they all designate different men, the writer himself makes seven. Modern lists of seven entrants can look like a straightforward transcription of a statement which the winner took the trouble to put on record. They are already an interpretation of it.
^fMemoir
^ghi
Ghiberti has a much clearer memory of the form of the judgement. Thirty-four men from Florence and elsewhere, drawn from several trades, gave their verdict in writing. He wants us to know that the verdict carried the assent even of the men who had competed with him. What would it have meant to lose to a man you considered your inferior and then to have him tell posterity that you agreed with the decision? It is an extraordinary claim to make on behalf of Filippo.
There are two kinds of professional recognition here. Fellow craftsmen could be asked to approve the quality of a demonstration piece. A body of merchants had to agree to put the resources of their guild behind the man who made it. Ghiberti gathers both constituencies into his account of a single triumph. To check it we should like to read the individual opinions he describes. The document we can follow much more closely is the agreement about what should happen next.
^fMemoir
^fAccounts

#Three reliefs a year
On 23 November 1403 Lorenzo and Bartolo di Michele took on the commission together. Look at the distribution of responsibility. The younger man, who had yet to enrol in a guild, had the benefit of the older man’s standing. The obligation to execute the reliefs fell specifically on Lorenzo. For assistance he might employ his father. In the space of a few lines the goldsmith who had taught him his trade became somebody whose services his pupil could call on.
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
 'A generation later the cathedral officers had an unusually good way to check what they were buying. As a clerk, draw the face of the proposed sacristy door from the specification on printed page 197. Allow two leaves and five squares on each. Put a head at each corner. How can the answer come to twenty-four?',
 '@cat172_3',
 '?Where have the other sixteen heads gone?|Each pair of adjacent squares on a leaf shares two corners. There are four such boundaries per leaf. Check one finished square against the detail of Augustine. The contract also specifies a shrine for the seated figure. Is it there?',
 '@cat172_9',
 'The officers kept a model, and the agreement distinguishes some ornament visible on it from the work covered by the price. Write a single sentence explaining what a model could settle. Write another about what it left for negotiation. Would you change either sentence for the earlier Baptistery trial, where the work submitted was itself being judged?',
 '?Why does February 1445 follow July 1445 here?|The Florentine year began on 25 March. Look for the modern equivalent in the heading on page 196. Gentilini dates the invitation to July 1445 and the agreement to February 1446. This is one commission with three contractors.',
 '@cat172_0',
 'Optional follow-up. In the Opificio photographs find the infant numbered 6 with the pieces apart. As the person receiving the shipment, what information would you want written on the pieces themselves? Find out what the workshop actually did before firing.',
 '@cat173_6')
})()
