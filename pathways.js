// A short introduction, followed by one picture, a guide and two longer readings.
// The last field also connects each guide to a subject and its neighbours.
const paths = {
 renaissance:['The Renaissance','17_13','How did a painter bring an ancient story to life?',
 'Venus is on her way to shore. A woman waits with a cloak, as though the goddess had just stepped out of a cold bath. Botticelli made an ancient story feel close enough to touch. What we call the Renaissance took quite different forms in different places. A Florentine painter could borrow a pose from an ancient statue while a painter in Bruges was discovering how to catch a reflection in a window.',
 'wind','t10','t58','wind heroes stone oddities'],
 making:['How pictures were made','4_5','Gold leaf, wet plaster and the time it takes paint to dry.',
 'A patch of gold can blaze as you walk past it. That mattered in a church where daylight moved across an altar. The choice of materials also shaped a working day. A painter had only so long to get a face right before a fresh patch of plaster began to dry.',
 'artifice','t1','t4','artifice drawing tools buildings'],
 faith:['Religion and belief','2_7','Recognising stories from a gesture or a familiar face.',
 'A crowd gathers round a dead man. Two people have their backs to us, and one of the best views of his face belongs to the woman holding him. Giotto gives anyone who has stood at a bedside a way into the story of Christ’s death. Familiarity with that story changes what you see in earlier scenes, even in pictures of him as a baby.',
 'babies','t21','t28','babies thrones angels heaven grief body supper danger death'],
 portraits:['People and portraits','12_3','How much can a likeness tell us about a stranger?',
 'Margaret van Eyck has turned her head towards us. Her husband painted her, a fact that makes it tempting to read an entire marriage into her expression. Clothes, inscriptions and the angle of a shoulder give us other ways of getting acquainted. Sometimes the most revealing part of a portrait is the piece of furniture the sitter leans on.',
 'faces','a44','a12','faces dress miniatures books touch secrets'],
 space:['Space and perspective','10_7','How a flat wall can open into a chapel.',
 'Imagine standing in a church and looking up at a ceiling that nobody could ever reach. The whole chapel, right down to the ledge where two people kneel, is painted on a wall. Masaccio could make the ceiling seem high because he had decided how far above the floor your eyes would be. A mirror offers quite another way of extending a room.',
 'rooms','t11','t17','rooms glass square columns flight weight'],
 money:['Money and patronage','12_1','Who paid for a picture, and what did they get in return?',
 'We can see the fruit on the windowsill and the hairs on a little dog. The terms on which Jan van Eyck painted the couple behind it are far harder to recover. In other pictures the people who paid are keen to advertise the fact. Some kneel beside a saint. A brotherhood might commission a whole roomful of pictures.',
 'patrons','t26','t31','patrons money'],
 women:['Women and art','73_1','Finding the makers of portraits, books and embroidery.',
 'A woman sits at a keyboard. How could someone looking at her portrait know she had also painted it? For an artist, a self-portrait could double as a sample of work to show a prospective customer. Finding the women who made a book or embroidered a vestment can take us away from the object altogether, into accounts of who was paid for what.',
 'self','imprints','a74','self'],
 everyday:['Everyday life','35_2','Games, meals and the people who do the work.',
 'The boy playing cards has no idea how interesting his hand is to the man behind him. We have the pleasure of knowing more than he does. Pictures of meals and games often offer us this privileged seat at the table. They also leave questions about who prepared the food and who will have to clear up afterwards.',
 'food','a42','a359','food harvest birth sleep crowds journeys time'],
 power:['Art and political power','4_11','The view from a town hall or a royal court.',
 'What would persuade a councillor that a city was well run? In Siena, Ambrogio Lorenzetti painted the answer across the walls of a room where the city’s governors met. Part of his case rests on people being able to get to market safely. A ruler commissioning a portrait had a rather different audience to impress.',
 'city','t6','a355','city kings war horses'],
 nature:['Landscape and nature','42_25','How painters found room for weather, distance and work.',
 'Bruegel’s hunters still have a long way to walk. From where we stand we can already see what people are doing on the ice below. A landscape gives us the peculiar pleasure of being in two places at once. The further the eye travels, the fewer marks a painter needs to suggest a person, a boat or a distant town.',
 'snow','seasons','a51','snow woods water earth animals flowers light']
}
const routeNames={imprints:'Whose name is on the page?',seasons:'Bruegel’s year in six paintings'}
function pathFor(id){
 return Object.keys(paths).find(k=>paths[k][7].split(' ').includes(id))
}
function subjectPage(key){
 if(!Object.hasOwn(paths,key))return catalogueFallback()
 const [name,id,,intro,guide,a,b]=paths[key]
 const steps=[['discover/'+id,'One picture · 2 minutes',Discover.titleFor('discover/'+id),id],
 ['guide/'+guide,'Three pictures · 5 minutes',ReaderNav.articles[guide].name,ReaderNav.articles[guide].pictures[0][0]],
 ...[a,b].map(k=>[k,entry(k)?.keys?'Artist':entry(k)?'Essay':'Illustrated study',entry(k)?.title||routeNames[k],entry(k)?.im||(k==='imprints'?'343_1':'42_1')])]
 main.innerHTML=`<section class="reading pathPage">${link('ideas','← All subjects')}<h1>${name}</h1>
 <p>${intro}</p>${steps.map(([url,kind,title,pic])=>`<a class="guideCard" href="#${url}">${img(pic,'')}<div><small>${kind}</small><h2>${title}</h2></div></a>`).join('')}</section>`
 function catalogueFallback(){location.replace('#ideas')}
}
function onward(id,article){
 const key=pathFor(id),[name,,,,,essay,,group]=paths[key]
 const choices=group.split(' ')
 const i=choices.indexOf(id)
 const fresh=slug=>slug!==id&&!ReadingRoom.visited('guide/'+slug)
 const next=choices.slice(i+1).concat(choices.slice(0,i),choices.length===1?['faces']:[]).find(fresh)
   ||Object.keys(ReaderNav.articles).find(slug=>fresh(slug)&&ReaderNav.articles[slug].theme===article.theme)
 const work=W[article.pictures[2][0]],painter=artist(work)
 // Some guides finish with a print or fresco without a dedicated passage.
 // Keep the link to that artist and offer a discussion of an earlier picture.
 const first=article.pictures[0][0],second=article.pictures[1][0]
 const earlier=['animals','snow','secrets'].includes(id)?[first,second]:[second,first]
 const target=pictureSection(work)||pictureSection(W[earlier[0]])||pictureSection(W[earlier[1]])
 const further=target&&target.page!==painter.id
   ?['In the essay · '+entry(target.page).title,target.url,target.heading]
   :[essay===painter.id?'Artist overview':'Read further',essay,entry(essay)?.title||routeNames[essay]]
 const artistLink=target&&target.page===painter.id
   ?['In the essay · '+painter.title,target.url,target.heading]
   :['Meet the artist',painter.id,painter.title]
 return `<nav class="nextReads" aria-label="Keep exploring"><h2>Keep exploring</h2>${[
 ...(next?[['Another guide','guide/'+next,ReaderNav.articles[next].name]]:[]),
 ...[further,artistLink].filter(([,url])=>!ReadingRoom.visited(url)),
 ['More on this subject','subject/'+key,name]
 ].map(([label,key,title])=>`<a href="#${key}"><small>${label}</small>${title} →</a>`).join('')}</nav>`
}
const cleanTitle=s=>norm(s).replace(/[^\p{L}\p{N}]+/gu,' ').trim()
function shortMatches(q){
 const phrase=cleanTitle(q)
 if(!phrase||region!=='All regions'||!['Everything','Ideas'].includes(category))return []
 const rows=Object.entries(paths).map(([key,[name,id]])=>['subject/'+key,name,'Subject',id])
 if(category==='Everything'){
   for(const [k,[title]] of Object.entries(pairReadings))rows.push(['compare/'+k,title,'Comparison',k.split('/')[0]])
   for(const [id,title] of Discover.items)rows.push(['discover/'+id,title,'Discovery',id])
   for(const [id,g] of Object.entries(ReaderNav.articles))rows.push(['guide/'+id,g.name,'Picture guide',g.pictures[0][0]])
 }
 const old=Object.keys(previousTitles).find(k=>cleanTitle(previousTitles[k])===phrase)
 if(old&&category==='Everything')return rows.filter(([key])=>key==='discover/'+old)
 const words=phrase.split(' ').filter(w=>!['the','a','of','in','and','do','to','is','an','how','what','why'].includes(w))
 return rows.filter(([,title])=>{
   const t=cleanTitle(title)
   return t===phrase||title==='Women and art'&&/^(women|female) artists?$/.test(phrase)||words.length&&words.every(w=>t.split(' ').includes(w))
 }).sort((a,b)=>Number(cleanTitle(b[1])===phrase)-Number(cleanTitle(a[1])===phrase))
}
function resultCards(rows){
 return rows.length?'<div class="grid">'+rows.map(([key,title,kind,id])=>`<a class="tile" href="#${key}">${img(id,'')}<small>${kind}</small><span>${title}</span></a>`).join('')+'</div>':''
}

function gallerySelection(){
 const box=$('.selection')
 if(!box)return
 box.hidden=!!query.trim()||category!=='Gallery'||region!=='All regions'
 if(box.hidden||box.children.length)return
 box.innerHTML='<h2 class="topicHeading">A few places to start</h2>'+resultCards(['nature','portraits','everyday','space'].map(k=>{
   const [title,id]=paths[k]
   return ['subject/'+k,title,'Explore',id]
 }))+'<h2 class="topicHeading">All works by date</h2>'
}
function pictureReturn(){
 const button=document.createElement('button')
 button.className='returnPicture'
 button.hidden=true
 main.append(button)
 const images=[...main.querySelectorAll('.enlargeLook')]
 function update(){
   const current=images.filter(b=>b.getBoundingClientRect().top<innerHeight*.55).at(-1)
   button.hidden=!current||current.getBoundingClientRect().bottom>60
   if(!button.hidden){
     button.textContent=images.length===1?'View picture':'View picture '+(images.indexOf(current)+1)
     button.onclick=()=>current.click()
   }
 }
 const controller=new AbortController()
 addEventListener('hashchange',()=>controller.abort(),{once:true})
 addEventListener('scroll',update,{passive:true,signal:controller.signal})
 addEventListener('resize',update,{signal:controller.signal})
 update()
}

const pairReadings={
 '359_1/35_2':['An extra place at the table',
 'The man eating beans has got as far as lifting a spoonful to his mouth. It would take him a second to finish the journey. In that second he has caught sight of somebody on our side of the table. His other hand rests on the bread. I can easily imagine him drawing it a little closer.',
 'If the boy studying his cards at Caravaggio’s table looked up in quite that way, the game might be over. We have seen the spare cards. We can also see the fingers of the older man signalling to his accomplice. The boy they are cheating could learn a great deal from a glance in our direction.',
 'Carracci sets us directly across from a man eating alone. Caravaggio lets us stand a little behind one of the players. We are close enough to warn the boy, and in an excellent position to keep quiet.',
 'guide/food'],
 '7_4/8_8':['The distance between two hands',
 'In Brunelleschi’s bronze the angel has seized Abraham’s wrist. Cover the top left corner of the panel and Isaac has little chance of escape. The knife is at his throat and his father has a firm hold on his head.',
 'In Ghiberti’s version there is still air between the angel and the hand with the knife. Abraham has drawn his arm back. An urgent voice might be enough to stop him. The small gap leaves time for the father to change his mind.',
 'The two sculptors were competing for work on the doors of the Baptistery in Florence. Both had to fit an angel, a father and son, a ram, two servants and a donkey into the same awkward outline. With all that ingenuity devoted to fitting everyone in, a few inches of empty bronze can change our sense of how close a child has come to death.',
 't9'],
 '30_4/32_7':['What an elbow can do',
 'In Titian’s portrait the elbow in its great blue sleeve projects over a stone ledge. Some way behind it the young man has turned his head back towards us. We are close enough to inspect the stitching and still some distance from finding out what the young man thinks of us.',
 'Lorenzo Lotto’s Andrea Odoni has found something to do with the space between his elbow and ourselves. He holds a little figure out in his palm. Of all the pieces of sculpture in the room, this is the one we can most easily imagine picking up.',
 'Suppose the portraits hung at the height of a person standing opposite you. With Titian’s sitter you might find yourself leaning on the other side of his ledge. In front of Odoni the temptation would be to put out a hand. One of the pleasures of a painted collection is that the owner can still show you round.',
 'guide/faces'],
 '12_1/48_1':['Two views in the glass',
 'A shopkeeper has a professional interest in passers-by. One of them might come in. Petrus Christus puts a little round mirror at the edge of the counter, close enough for us to see two men outside and the fronts of buildings across the way.',
 'Jan van Eyck hangs his mirror on the far wall. By the time we reach it we have already passed the dog, the joined hands and most of the furniture. The glass sends us all the way back again, past the backs of the couple to two people standing in a doorway.',
 'Both painters have managed to get two more people into an already crowded picture. What I like about the shop is that the world outside seems quite prepared to carry on without us. In the mirror at the back of Van Eyck’s reception room there is the awkward possibility that we are standing in somebody’s way.',
 'guide/glass']
}
// Offer an easy first encounter with a long essay, keeping the full text and sources intact.
const openings={
 t10:'A painter in Florence could find ancient Rome in the folds of a stone tunic. The more interesting difficulty was how to get the figure inside those folds to move.',
 t58:'A traveller could carry a print across a frontier tucked between the pages of a book. The artist who borrowed an idea from it might never leave home.',
 t1:'Is the yellow on a painted robe gold leaf or paint? A photograph can make the two look remarkably alike.',
 t4:'In a fresco you can sometimes see where yesterday’s work ends and today’s begins.',
 t21:'Has the news reached both ends of the table? The variety of reactions gives us a way of finding our bearings among thirteen men.',
 t28:'Who had the last word once a picture was on the wall? An artist could finish a painting and still find himself having to explain the company he had put in it.',
 t36:'A court portrait could have an audience in a place the sitter had never visited. The painter had to decide how much a stranger could learn from a face, a costume and the space around them.',
 t44:'A portrait on a copper plate could give hundreds of people the experience of meeting the same pair of eyes. Each new impression raised a practical question. Who would buy it?',
 t11:'Look up into Masaccio’s painted chapel and down at the skeleton beneath it. For years no visitor to the church could do both.',
 t17:'An arm reaching out towards you can look surprisingly short. The painter has to persuade you that the missing length lies in the distance between the shoulder and the fingertips.',
 t33:'A guild could pay for a painting collectively. Giving all those people a share in what went on the altar was a much trickier business.',
 t26:'Venice had many more customers for pictures than it had palaces. The destination of a painting gives us a first clue to who helped pay the bill.',
 t46:'A table laid for dinner gives us an unusually good view of what people owned. It takes a little more detective work to decide what they actually ate.',
 t48:'A painted room can leave us with the uncomfortable feeling that we have walked in halfway through a conversation. How much of the missing half can we supply?',
 t6:'A traveller gets safely to market in Siena. How much can that tell us about the city’s government when the road is painted on a wall?',
 t29:'An emperor could bring together artists who had learnt to paint in different ways. A small painted page gives us room to see how closely they studied one another’s work.',
 t50:'On a clear day the far bank can seem almost within reach. A little haze pushes it miles away. Painters could do much the same thing by varying the strength of a colour.'
}
function essayOpening(id){
 const key=Object.keys(paths).find(k=>paths[k].slice(4,7).includes(id))
 if(!key||!Object.hasOwn(openings,id))return ''
 const [name,,,,guide]=paths[key]
 return `<div class="essayStart"><p>${openings[id]}</p>${id==='t11'?'<button onclick="readPart(1)">Begin with the ceiling ↓</button> ':''}${link('guide/'+guide,'Picture guide · '+ReaderNav.articles[guide].name)}<br>${link('subject/'+key,'More on '+name.toLowerCase()+' →')}</div>`
}

const previousTitles={
  "4_5": "Where does the tiled floor give way to gold?",
  "5_4": "Who is ready to take the weight?",
  "3_2": "What used to be on the back of Gabriel’s panel?",
  "1_1": "How quickly can you leave a fishing boat?",
  "43_8": "Where does skin turn into armour?",
  "12_3": "Which way is Margaret turning?",
  "4_11": "How does the countryside reach the city?",
  "15_4": "How short can a knight become?",
  "42_1": "Who has the most room to rest?",
  "47_1": "What holds all that linen up?",
  "194_1": "What happens below the last line?",
  "30_4": "How much of a portrait can a sleeve do?",
  "16_2": "How long can the sleepers safely stay asleep?",
  "48_1": "How did the street get into the shop?",
  "43_30": "How did a crack help identify a royal possession?",
  "16_8": "How does Mantegna bring the face so close to the feet?",
  "42_26": "Where would you join the queue in Bethlehem?",
  "29_3": "Did you see the lightning before the people?",
  "43_1": "What keeps the mouse safe for the moment?",
  "73_1": "How does a musician tell you she paints?",
  "35_2": "What would give the cheat away?",
  "44_4": "A difficult customer for a portrait painter",
  "70_2": "A boat on the river at Heidelberg",
  "7_1": "A house on the roof of Florence",
  "44_5": "An address in London",
  "11_2": "The way up to the throne",
  "136_3": "Seven horses in a tangle",
  "22_4": "Halfway round Leonardo’s crowd",
  "15_7": "The last white dog",
  "22_100": "Did he say what I think he said?",
  "12_4": "A message from the high windows",
  "43_6": "Four riders abreast",
  "42_10": "A poor place to sit down",
  "1_3": "Outside the stable",
  "14_1": "A poor choice of pillow",
  "162_2": "How long does it take to open your hands?",
  "30_7": "Red above the high altar",
  "168_1": "The stag that survived",
  "168_2": "How did a wood get so close to the ceiling?",
  "136_1": "Making a bubble",
  "14_4": "An egg above the altar",
  "167_3": "Two Hardwicks",
  "169_1": "Where the street joins",
  "150_2": "Two queens in a drawer",
  "48_3": "Which of these people is made of stone?"
}
