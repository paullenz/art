let registerWeek
// Stable IDs keep notebooks, comparisons and links independent of chronology.
;(()=>{
const [supper,saint,leaf]=[1,2,3].map(n=>yearTwo.weeks.get('y2w0'+n).pair[0])
const painter=yearTwo.weeks.get('y2w02').pair[1]
function plate(a,n,o,year,size,note){
 const id=a+'_'+n
 W[id]={id,a,title:o.name.split(' · ')[1],year,size,path:o.src,file:o.file,credit:a===35?'Derbrauni, resized|by/4.0':'Public domain · Wikimedia Commons'}
 const [date,medium,...place]=o.meta.split(' · ')
 objectFiles[id]=[date,medium,place.join(' · '),note,['Collection or study',o.url]]
}
plate(35,1,supper,1601,[1700,1224],'Look for two different projections over the table edge, the basket and the disciple’s hand.')
plate(36,1,saint,1616,[1491,1550],'The palm and the wheel establish martyrdom. Recognition of the face is a separate problem.')
plate(36,2,painter,1639,[1148,1550],'The pendant belongs to a tradition of representing Painting as a woman. Look for its mask.')
plate(37,1,leaf,1617,[1019,1550],'The reproduction concentrates on the picture. Consult the full record for the later margins.')
Object.assign(library.sources,{
 merisi:['National Gallery · Michelangelo Merisi da Caravaggio','https://www.nationalgallery.org.uk/artists/michelangelo-merisi-da-caravaggio'],
 emmausNG:['National Gallery · The Supper at Emmaus',supper.url],
 council25:['Council of Trent · Session XXV, on sacred images, trans. J. Waterworth','https://history.hanover.edu/texts/trent/CT25IM.html'],
 trevesNG:['Letizia Treves · Self Portrait as Saint Catherine of Alexandria, National Gallery catalogue','https://www.nationalgallery.org.uk/paintings/catalogues/national-gallery-2024/self-portrait-as-saint-catherine-of-alexandria'],
 artemisiaRC:['Royal Collection · Artemisia Gentileschi’s life and art',painter.url],
 albumF:['National Museum of Asian Art · F1942.15a',leaf.url],
 siTime:['Smithsonian · Worlds within Worlds, Jahangir Preferring a Sufi Shaykh to Kings','https://asia.si.edu/interactives/worlds-within-worlds/zoom/jahangir-preferring-sufi-shaykh-to-kings.html'],
 mughalSM:['Smarthistory · Bichitr and Jahangir','https://smarthistory.org/bichtir-jahangir-preferring-a-sufi-shaikh-to-kings/'],
 roeWalters:['The Journal of the Walters Art Gallery 38 · Thomas Roe’s account of the copies','https://journal.thewalters.org/wp-content/uploads/journal-of-the-walters-art-museum_38.pdf#page=13'],
 jamesNPG:['National Portrait Gallery · NPG 548',yearTwo.weeks.get('y2w03').pair[1].url]
})
function page(id,title,year,kind,im,refs,opening,lines,extra={}){
 const [p,q,r]=opening
 const list=kind==='Artist'?A:T
 list.push({id,title,year,kind,im,p,q,r,link:library.sources[refs[0]][1],...extra})
 library.chapters[id]={lines,refs}
}
page('a35','Caravaggio',1601,'Artist','35_1',['merisi','emmausNG'],[
 'At the right of the table a man stretches his arms apart. One hand must come towards you and one go away. Try to hold the pose. Before deciding whether the painter has got the hands the right size, notice what has happened to your chest. Recognition has become an intake of breath.',
 'Michelangelo Merisi took his familiar name from a Lombard town. In Rome the household of Cardinal Francesco del Monte brought him within reach of patrons who could commission public religious pictures. Consider the change of audience from the circle of a cultivated collector to anyone who might enter a church.',
 'Return to the still life. We can inspect the fruit for longer than the basket looks likely to stay on the table. Caravaggio has given us all the leisure of a collector and the impulse to intervene of a guest.'
],[
 '#A reputation made in company',
 'The National Gallery dates the decisive intervention of Del Monte to 1595. A place in a household meant more than shelter. A painting could be seen alongside other works by people able to discuss it, recommend the painter and put money behind an opinion. This makes the career of a supposed solitary rebel unusually dependent on social introductions.',
 'Study the Supper as a purchase by Ciriaco Mattei. A guest capable of recognising the biblical subject might already know the identity of the stranger before the disciples did. For such a viewer the challenge was to see the familiar narrative as a moment of genuine surprise. How would you paint the time it takes to catch up?',
 '!35_1',
 '#A career on the move',
 'In 1606 Merisi killed a man in a sword fight in Rome. Flight carried his practice to other centres, including Naples and Malta. The prospect of knighthood in Malta makes a revealing companion to the earlier household connection. In both cases an institutional affiliation could change the conditions under which an artist worked.',
 'Violence makes an unusually seductive organising principle for this life. Test its explanatory power on the immaculate white cloth in the Supper, painted years before the fatal fight. If every sharp contrast is allowed to predict the killing, what observation could ever prove the argument wrong?'
],{life:'1571–1610',city:'Rome, Naples and Malta',ev:[['1592','In Rome by the National Gallery’s account'],['1595','Household of Cardinal del Monte'],['1601','The Supper at Emmaus'],['1606','Flight from Rome']],keys:['35_1'],wiki:'Caravaggio',noArchive:true})
page('a36','Artemisia Gentileschi',1616,'Artist','36_1',['trevesNG','artemisiaRC'],[
 'A spike comes within a finger’s breadth of the hand resting on the wheel. The woman seems quite capable of keeping that hand still. What might have been an illustration of physical agony becomes an encounter with composure.',
 'Artemisia learned painting in Rome in the workshop of her father Orazio Gentileschi. After marriage she began her Florentine practice in the house of Vincenzo Stiattesi, a tailor and her father-in-law. Two households offered quite different conditions for work. In one she learned a trade. In the other she set up a studio of her own.',
 'Now locate the hand with the brush. In order to make Painting appear absorbed in her labour, the artist has to give up the easy exchange of looks that holds us before Catherine. How much of her professional identity depends upon a viewer recognising the face?'
],[
 '#An address and a date',
 'Treves places the next Florentine studio on Borgo Ognissanti after Vincenzo’s death in 1615. On 19 July 1616 Gentileschi entered the Florentine academy of design. These are two quite different kinds of professional evidence. An address lets us ask about space, equipment and the practical support of relatives. An academy register records the recognition of a professional body. Neither gives us the price of this canvas.',
 'Consider the economics of a face. A pose developed in the studio could serve a saint and a musician. The technical comparisons published by the National Gallery allow us to test this proposition at the level of individual contours. Reuse may save work while also making a distinctive likeness available to several collectors.',
 '!36_1',
 '#A painter in England',
 'The journey to England in 1638 brought Artemisia into the orbit of Charles I and the court where her father worked. The Royal Collection’s Painting raises the stakes of self-representation. A learned spectator could identify an art personified as a woman. A painter who was herself a woman could make the conventional figure and the practitioner occupy a single body.',
 'Try substituting a mirror for the imagined canvas outside the frame. The demands of observing oneself and those of appearing to concentrate on a painting start to pull in opposite directions. The finished work suppresses that difficulty. Its apparent spontaneity is a professional accomplishment.',
 '~36_1/36_2'
],{life:'1593–1654 or later',city:'Rome, Florence, Naples and London',ev:[['1612–13','Moves to Florence'],['1616','Enters the Florentine academy'],['1638','Goes to England']],keys:['36_1','36_2'],wiki:'Artemisia_Gentileschi',noArchive:true})
page('a37','Bichitr',1617,'Artist','37_1',['albumF','siTime','mughalSM'],[
 'Start at the bottom left. A man is holding an image so small that its contents threaten to disappear when the whole painting is visible. He is generally understood to represent Bichitr. What would count as a successful self-portrait at this size?',
 'The Smithsonian gives an approximate period of activity from 1615 to 1640. These are working dates. Turning them into a birth and a death would give the painter a very short life and a wholly imaginary childhood. Here the evidence for a professional identity is much richer than the evidence for a family history.',
 'Consider the width of a brush capable of distinguishing a tiny elephant inside a painting held inside another painting. The figure’s low place in the queue makes the technical achievement harder to see and more remarkable once found.'
],[
 '#Signature, figure and claim',
 'Begin a biography with three columns. Enter the museum attribution and signature in the first. Enter the identification of the bowing figure in the second. Reserve the third for proposals about what the elephant might record. The columns separate the naming of a maker, recognition of a likeness and reconstruction of a transaction. How many biographies have you read that move silently from one to the next?',
 'Bichitr worked for a court in which a likeness could be a tool of political comparison. He had to make James legible as a distinct individual in a space where another painter might have settled for a generic European costume. Yet an unusually memorable face risks pulling attention away from the imperial protagonist. The changing scales of the heads answer a professional problem as well as a political one.',
 '!37_1',
 '#Another artist enters the record',
 'Muhammad Sadiq supplied margins in 1747–48. It matters that we can name him too. A page held by a later collector brings the work of two makers into physical proximity despite a separation of more than a century. An album is a history of decisions about what deserves to surround a picture.',
 'Open the full leaf at the Smithsonian and write a second biography, this time of the sheet. Identify the point at which it becomes impossible to keep telling its story through the career of Bichitr alone.'
],{life:'active c. 1615–1640',city:'Mughal court',ev:[['c. 1615–18','Painting for the leaf now in Washington'],['c. 1640','Approximate end of recorded activity in the Smithsonian catalogue']],keys:['37_1'],wiki:'Bichitr',noArchive:true})
page('t27','Baroque naturalism',1602,'Movement','35_1',['emmausNG','trevesNG','artemisiaRC'],[
 'Call a painting lifelike and you might be praising a resemblance, a plausible action or the sensation that the painted world continues into yours. These criteria can disagree. Try reaching across a table with both arms out and holding that position for a minute.',
 'Caravaggio and Artemisia Gentileschi are often brought together under the heading of naturalism. Use the word as a question about how each painter organises a spectator’s attention. Both make textures available to an inspecting eye while keeping the action unusually still.',
 'Compare the torn sleeve of the disciple with the white fabric wrapped around Catherine’s arm. In one the opening exposes wear. In the other the folds cushion the transition from skin to metal. What difference would a perfectly smooth sleeve make to either encounter?'
],[
 '#Lighting as an argument',
 'Darkness is cheap to describe and difficult to account for. In the Supper there is enough information to connect a shadow on a wall to a standing man. In the saint it is much harder to measure the interval between the sitter and her surroundings. One darkness helps us reconstruct a room. The other removes distractions from the junction of wheel, arm and hand.',
 'The term Baroque can encourage us to count dramatic effects as though they always did the same work. Test the category against these differences. What do you gain by studying the pair together that you could not learn by studying the lighting in either picture alone?',
 '~35_1/36_1',
 '#The time of a gesture',
 'A hand poised against a spike and a basket balanced close to an edge make a similar demand. We supply the next movement. In one case a saint’s legendary suffering guides the anticipation. In the other the precarious fruit is incidental to the biblical event. An invention outside the text can be the very thing that makes us feel present at the scene.'
])
page('t28','Who judged a religious picture?',1563,'History','34_8',['council25','v26Kap','v26Lev'],[
 'At the right of a Venetian banquet a guard leans back against a balustrade. Someone looking at the same painting wanted to know what soldiers were doing at the Last Supper.',
 'A council could issue a decree, a prior carry a message and a tribunal impose a deadline. Which of them could make a painter put down his brush and begin again?',
 'Find the dog in front of Christ. Keep an eye on it as you read the evidence for what was supposed to change.'
],[
 '#What the council required',
 'At the end of 1563 the Council of Trent gave bishops an awkward task. A painted history could teach people who had never opened a book. A mistake in that history might be remembered quite as vividly as a correct account. A picture could encourage devotion to a saint. A worshipper might also come to believe that the wood and pigment possessed a power of their own. The decree insists that the honour shown before an image passes to the person represented. The trouble for a bishop watching a man kneel was that the gesture could look the same in either case.',
 '^council25',
 'There is a change of pace towards the end of the decree. After the general discussion of what images are good for, it becomes possible to follow a decision from one desk to another. An unusual image requires the approval of the bishop before it can be installed. A difficult or disputed abuse may take the question out of his hands. In a grave case he must wait for the judgement of the metropolitan and the bishops assembled in provincial council. An innovation in church practice requires consultation with the pope.',
 'Try to get from that passage to the shape of a sleeve. To begin with we would need to know who considered the image unusual. A familiar story might contain a detail that alarmed one viewer and seemed perfectly ordinary to the next. We would then need to know whether anyone took that objection to a person in authority. A great deal of the history of religious painting disappears if we assume that somebody always did.',
 '^council25',
 '#A message carried by a prior',
 '!34_8',
 'The stairs in Veronese’s banquet rise from the lower corners of the canvas. They provide a very good answer to a question about running a large dinner. How can the servants get back and forth without crossing in front of the host? They also allow the painter to station a little company at either end of the table. Cover the stairs and the meal becomes distinctly easier to supervise.',
 '^v26Lev',
 'The Venetian Holy Office questioned Paolo Veronese on 18 July 1573. Open the appendix to Paul Kaplan’s article and begin with the first few exchanges. The painter has been asked whether he can imagine why he has been summoned. He answers by reporting what the prior of Santi Giovanni e Paolo told him. The prior had been to see the authorities. As the painter understood the message, Mary Magdalene was to take the place of a dog.',
 'Three voices have reached us through one answer. We have excellent evidence that Veronese spoke about the proposed substitution. We have his version of what the prior said. We are a further step away from what the prior actually heard. There is a way to test how much force the instruction carried. Turn to the last lines and look for the dog.',
 '^v26Kap',
 '#The words that were struck out',
 'The order at the end requires correction within three months, to the satisfaction of the tribunal, with the painter bearing the cost. It threatens penalties. It supplies no list of figures to be removed. Kaplan’s translation preserves a cancellation in the record. Words specifying that the picture should be fit to serve as a Last Supper have been struck through. Read the sentence once with those words and once without. In which version could a painter satisfy the judges by changing the biblical occasion?',
 '^v26Kap',
 'A reference to the fifth chapter of Luke directs us to a meal in the house of Levi. The shift is more interesting than a change of title on a museum label. In Luke the company at dinner is itself the subject of an objection. Why should Christ eat with tax collectors and sinners? People whose presence threatened to discredit a Last Supper could make the difficulty of the meal at Levi immediately apparent. The dog still occupies the pavement.',
 'Kaplan reads a pointed reply to the judges in the choice of passage. It is possible to admire the neatness of that reply and still doubt how many people could have heard it. The exchange was private. A Dominican who knew the Gospel well could grasp the significance of the company without knowing anything about the terms of the order. The surviving picture gives us no poll of what the friars thought.',
 '^v26Kap',
 '#How far did Trent reach?',
 'The council’s concern with decorum helps us understand why an armed guard or a jester might become a matter of consequence. The record in Venice supplies something quite different, a means of making a particular painter answer questions about particular figures after his work had gone up. A hearing before the Holy Office is a poor example of a bishop giving advance approval. Even the point at which an authority enters the history of a picture matters.',
 'There are other reasons why people with power over a religious painting might examine it very closely. In the next document the men judging the work could affect the livelihood of an entire household without finding a single error of doctrine.'
])
page('t29','Painting at Jahangir’s court',1617,'Movement','37_1',['albumF','siTime','mughalSM'],[
 'At a court the ability to tell people apart can be an instrument of government. A face establishes who is present. Placement and scale establish who can approach whom. In a painting these powers of discrimination can operate even when the people portrayed have never shared a room.',
 'The name Mughal identifies a dynasty and a setting for production. Be wary of turning one court image into a description of all painting in South Asia. Even on this single sheet the forms of a European likeness, a Persian inscription and an imperial emblem ask for different kinds of expertise.',
 'Start by drawing the perimeter of the halo. Add the curve of the hourglass and finally the line of figures on the left. Why is a perfectly centred emperor unnecessary to the impression of complete command?'
],[
 '#An album changes the unit of study',
 'An isolated image seems to end at its painted edge. A mounted painting has another boundary, and a bound album gives it neighbours. Each change of scale invites another question. Who acts inside the scene? Who supplied its setting on paper? What might a collector have wanted to see beside it?',
 'Compare the museum’s dimensions for image and border. Mark out both on a sheet of newspaper. The distance between the rectangles is room for another artist’s work. In this case a named eighteenth-century maker participated in the appearance of what is regularly taught as a seventeenth-century painting.',
 '!37_1',
 '#The problem with a single origin',
 'Treat the angels and the English monarch as separate enquiries. A very particular collar may help identify a portrait family. A winged child belongs to a much wider range of possible models. The evidence that allows you to recognise a European convention may be insufficient to identify any particular European sheet.'
])
page('t30','Embassies, trade and painted gifts',1615,'History','37_1',['roeWalters','jamesNPG','mughalSM'],[
 'When Thomas Roe came to Jahangir’s court in 1615, the interests of an English monarch and the trading ambitions of the East India Company travelled together. A diplomatic gift had to be worth receiving. What happened to its value if the recipient could have it copied?',
 'In Roe’s account a small portrait comes back into view among five versions. A test which might appear to concern English taste becomes a demonstration of resources available to a Mughal ruler. Think about who had the power to arrange the test, assemble painters and decide when an answer was required.',
 'Make a list of the people who must have handled an image between its production and its presentation. Cross out everyone the journal fails to name. What has disappeared from your history of exchange?'
],[
 '#The witness and the light',
 'The ambassador specifies candlelight. It could have been difficult to distinguish slight changes in colour or finish under those conditions. It is also a useful detail for a narrator who wishes to express wonder without surrendering his authority as a judge. These explanations are compatible. A source can be accurate and interested at the same time.',
 'Read the passage in the Walters journal. Mark the boundaries of the quotation. Separate the modern author’s explanation of the mission from the words attributed to Roe. What additional test could you perform if you consulted the wider sequence of journal entries?',
 '#Two routes to a similar face',
 'A diplomatic gift and an image circulating through several owners might arrive at the same destination by different routes. The National Portrait Gallery’s copy shows why resemblance cannot decide between them. When multiple objects repeat a design, a close match may tell us more about the stability of the model than the history of its transport.'
])
library.sources.eyckCourt=['Metropolitan Museum of Art · Jan van Eyck','https://www.metmuseum.org/essays/jan-van-eyck-ca-1390-1441']
registerWeek=(w,b)=>{
 const route='y2w'+String(w.n).padStart(2,'0')
 yearTwo.weeks.set(route,w)
 const a=A.length,id='a'+a,keys=[]
 Object.assign(library.sources,b.sources)
 w.pair.forEach((o,i)=>{
 if(o.other)return
 const key=a+'_'+(i+1)
 plate(a,i+1,o,o.year,o.size,o.note)
 if(o.by)W[key].credit=o.by
 keys.push(key)
 })
 page(id,b.name,w.pair[0].year,'Artist',keys[0],b.refs,b.bio,b.lines,{life:b.life,city:b.city,ev:b.ev,keys,wiki:b.wiki,noArchive:true,region:b.region})
 const ids=[id]
 for(const t of b.topics){
 if(typeof t==='string'){ids.push(t);library.subjects[t]=[...new Set([...(library.subjects[t]||[]),a])];continue}
 const key='t'+T.length
 ids.push(key)
 page(key,t.title,t.year,t.kind,t.im||keys[0],t.refs,t.bio,t.lines)
 library.subjects[key]=[a,...t.related]
 }
 weekReading.push({ids,question:b.prompt})
 library.ties.push({ids:[id,'a'+W[b.compare].a],group:4,type:b.tie,text:b.connection,pics:[keys[0],b.compare]})
}
library.sources.brugesTrade=['Metropolitan Museum of Art · Petrus Christus','https://www.metmuseum.org/essays/petrus-christus-active-by-1444-died-147576']
page('t31','Bruges between court and counting house',1431,'History','12_1',['eyckCourt','brugesTrade'],[
 'By 1431 Jan van Eyck had settled in Bruges. He had already worked for John of Bavaria and was in the service of Philip the Good, Duke of Burgundy. Put two pins on your mental map, one for a painter’s workshop and another for the whereabouts of his employer. A court might move while the workshop stayed put.',
 'Bruges brought merchants and bankers from abroad into contact with local buyers and the ducal entourage. The same painter could make a likeness appropriate for a court and a picture for a prosperous household. Which signs of expensive living would be legible to both audiences?',
 'Look at the oranges near the window in the Arnolfini Portrait. Before deciding what a fruit symbolises, ask what it might mean to show that you could get hold of it. Then ask what evidence you would need to move from the presence of a commodity to the occupation of its owner.'
],[
 '#A painter with unusual privileges',
 'The Metropolitan Museum connects Van Eyck’s court appointment with his independence from the painters’ guild of Bruges. That small detail has large consequences. His freedom to work cannot be treated as a typical example of how a newcomer obtained permission to practise a trade. A celebrated artist may be precisely the wrong person from whom to generalise.',
 'Read the account of Petrus Christus arriving in a city recovering from rebellion against the duke. Make a list of his potential customers. Against each write the kind of evidence that could turn a general market opportunity into an identifiable commission. Which item would a painted coat of arms supply? Which would still require an account book?',
 '!12_1',
 '#Where a comparison ends',
 'A room full of costly things and a court full of gifts both reward attention to surfaces. They distribute authority differently. At court rank can be confirmed by proximity to a ruler. In a household portrait, a visitor may be left to infer it from textiles, gestures and control of space. What happens to that distinction when the household adopts the manners of a court?'
])
library.subjects.t31=[12,13,31,20]
Object.assign(library.subjects,{t27:[35,36],t28:[33,34,35,36],t29:[37],t30:[37]})
library.ties.push({ids:['a35','a36'],group:4,type:'A hand at risk',text:'Compare the precarious basket in the Supper with Catherine’s fingers beside the spikes. How does a painter make you anticipate an accident?',pics:['35_1','36_1']},{ids:['a36','a37'],group:4,type:'Artists inside their pictures',text:'What can a large face claim for an artist that a small figure holding a picture cannot? Reverse the question before deciding which painter makes the greater claim.',pics:['36_2','37_1']})
})()
const weekReading=[
 [30,25,26,'Where does your description of a sleeve become a claim about the wearer’s status?'],
 [2,5,6,'What does the language of invention conceal about a patron’s choices?'],
 [0,2,6,'How might a commissioner have expected a viewer to approach the painted body?'],
 [6,0,6,'Compare court and civic audiences. Who could get close enough to inspect a face?'],
 [1,2,6,'What could a patron buy in gold that a painter still had to make in light?'],
 [2,5,6,'Which difference between the painters might be explained by a commission rather than chronology?'],
 [4,3,6,'Who is entitled to speak for the city in a civic image?'],
 [3,3,7,'Use a work made before the epidemic to challenge a claim about its effects.'],
 [6,8,31,'Which display of wealth could work equally well for a courtier and a merchant?'],
 [25,10,6,'What would a family gain by making a gift unusually conspicuous?'],
 [8,10,9,'Which feature could a jury compare fairly across the competing panels?'],
 [9,10,9,'How much bodily movement can a relief imply without projecting into the room?'],
 [12,13,31,'Why is Van Eyck an unusually risky model for a typical Bruges workshop?'],
 [12,13,31,'What does a costly object tell you about the household before you interpret it as a symbol?'],
 [13,13,31,'How might a patron use an expression of grief to make a claim about social standing?'],
 [20,13,31,'How might an Italian commission change the audience for a northern picture?'],
 [17,10,19,'Which viewer in a household was best placed to identify the story?'],
 [17,10,19,'Which interpretation would be hardest to maintain if the original room changed?'],
 [22,23,6,'Where would a history of civic commissions fail to explain a convent dining room?'],
 [26,23,24,'How does knowledge of the Sack distort a reading of earlier architectural ambition?'],
 [21,13,31,'Which assumptions about the market for a Bruges portrait fail when applied to Bosch?'],
 [30,25,26,'What could colour communicate about the person able to pay for it?'],
 [34,25,28,'Which specific concern in the decree could an inquisitor apply to a painted feast?'],
 [30,23,26,'Does periodisation look different from the standpoint of a Venetian customer?'],
 [35,27,28,'Which detail best serves instruction and which one might distract from it?'],
 [36,27,28,'What would a collector and a religious authority each need to recognise in Catherine?'],
 [37,29,30,'Which feature of James could travel independently of the English ambassador?']
].map(([a,m,h,question])=>({ids:['a'+a,'t'+m,'t'+h],question}))
let currentReading
function setReading(route,index){
 const w=weekReading[index]
 currentReading={route,...w}
 return '<div class="courseBox setReading"><h2>Set reading · 30 minutes</h2><p>Read the opening of each page and its first essay section. Use the notebook on each page to save one detail.</p><ol>'+w.ids.map((id,i)=>'<li><b>'+['Artist','Movement','History'][i]+'</b> · '+link(id)+'</li>').join('')+'</ol><p>'+w.question+'</p></div>'
}
