// Loaded after the catalogue to preserve all existing routes.
;(()=>{
const prompts=[
 'What does the throne tell us about the weight of the sitter?',
 'How much of a family likeness can a city commission?',
 'What happens to the founders of the hospital at Beaune when the wings of their altarpiece open?',
 'Who could have learnt from a work under construction in a public square?',
 'How much can a painter learn by looking at another artist’s finished wall?',
 'Can two versions of a subject tell us who shared designs within a family?',
 'What did the canons of San Donato have to put on their altar when Leonardo left his Adoration unfinished?',
 'How did a painting bound for Tuscany come to hang on a pillar in Gdańsk?'
]
const groups=new Map()
for(const a of A.filter(Boolean)){
 const ch=library.chapters[a.id]
 if(!ch)continue
 const start=ch.lines.findIndex(l=>l.startsWith('#Shared study · '))
 if(start<0)continue
 const key=ch.lines[start],lines=ch.lines.slice(start)
 if(!groups.has(key))groups.set(key,{lines,members:[]})
 const g=groups.get(key)
 if(JSON.stringify(g.lines)!==JSON.stringify(lines))throw Error('Divergent study '+key)
 g.members.push({a,ch,start})
}
for(const [header,{members,lines}] of groups){
 if(members.length<2)continue
 const id='study-'+members[0].a.id
 const names=members.map(m=>m.a.title)
 const refs=[...new Set([...lines.filter(l=>l.startsWith('^')).map(l=>l.slice(1)),...members.flatMap(m=>m.ch.refs)])]
 const title=header.slice('#Shared study · '.length)
 const first=[0,3,6,7,10,16,17,19].indexOf(+members[0].a.id.slice(1))
 const im=lines.find(l=>l.startsWith('!'))?.slice(1)||members[0].a.im
 const year=Math.max(...members.map(m=>m.a.year))
 T.push({id,title,year,kind:'History',im,p:prompts[first],q:names.join(' · '),r:'',link:library.sources[refs[0]][1]})
 library.subjects[id]=members.map(m=>Number(m.a.id.slice(1)))
 library.chapters[id]={refs,lines:['#'+title,...lines.slice(1)]}
 for(const {a,ch,start} of members){
  ch.lines.splice(start,lines.length)
 }
}
})()
;(()=>{
 const c=library.chapters.a45
 const sources={
 lippiReturn:['Dizionario Biografico degli Italiani · Lippi, Filippo (2004), return to Santa Margherita and renewal of vows','https://www.treccani.it/enciclopedia/filippo-lippi_(Dizionario-Biografico)/'],
 lippiPrato:['Musei Diocesani di Prato · Filippo Lippi, chapel commission and glass','https://www.museidiocesanidiprato.it/it/filippo-lippi/'],
 lippiPistoia:['Dillian Gordon · The Pistoia Santa Trinita Altarpiece, especially notes 36–38','https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/the-pistoia-santa-trinita-altarpiece'],
 lippiTrinity:['National Gallery · The Pistoia Santa Trinità Altarpiece, 1455–60','https://www.nationalgallery.org.uk/paintings/francesco-pesellino-and-fra-filippo-lippi-and-workshop-the-pistoia-santa-trinita-altarpiece'],
 lippiMedici:['Dillian Gordon · Medici (Overdoor?) Panels, NG666 and NG667','https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/medici-overdoor-panels'],
 lippiSon:['National Gallery · Filippino Lippi and his training','https://www.nationalgallery.org.uk/artists/filippino-lippi']
 }
 Object.assign(library.sources,sources)
 c.refs.push(...Object.keys(sources))
 c.lines=[
 '#The day Lippi had to put a price on a painting',
 'On 10 July 1457 a notary received payment for a transaction involving two Florentine painters. Fra Filippo Lippi and Domenico Veneziano had assessed the progress of a third man’s work. Francesco Pesellino was too ill to finish the Trinity ordered for a church in Pistoia. His customers had to know what they had received for their money. Within weeks the painter was dead.',
 'As the account entry transcribed by Dillian Gordon shows, Lippi’s judgement of a half-finished painting carried enough weight to be formally recorded. What could the two painters have measured? A carpenter could report the height of a panel. An experienced painter could estimate the labour still required to bring a partly modelled head or a field of drapery to completion. The surviving entry gives us the names of the assessors. Their individual calculations remain elusive.',
 '^lippiPistoia',
 'A dispute over the money followed between Pesellino’s widow and his business partner, Piero di Lorenzo. By September 1458 the panel had gone to Pistoia and Lippi had acquired a new responsibility. He would finish the very work he had valued. The National Gallery now credits Pesellino, Lippi and Lippi’s workshop. In a gallery a compound attribution can look like hesitation. In this case it preserves a sequence of events involving illness, professional expertise, a widow’s financial interest and an obligation to deliver a usable altarpiece.',
 '^lippiTrinity',
 "The Trinity panel was sawn apart after the Pistoia confraternity was suppressed in 1793. The fragments were recovered from different owners, and the lower right remains partly reconstructed. Compare the shadows where forms survive across a join and where they have had to be inferred. The picture records at least three kinds of work: the first design and execution, a successor’s completion, and a restorer’s effort to bring fragments into a legible whole. Gordon’s proposal about the authorship of particular figures relies on documents and technique as well as on the outlines a visitor can see.",
 '^lippiTrinity',
 '#A childhood in the Carmine',
 'Filippo was born in Florence around 1406 and lost his parents young. The Carmelites took him in. That accident of upbringing placed him in the religious community whose church housed the Brancacci Chapel. It also gave him the title that would accompany his name even in the secular business of the Pistoia valuation. The abbreviated title in the payment record identifies the friar alongside a colleague distinguished by his Venetian origin.',
 'The paintings of Masaccio offer a way to understand what a young artist could learn at the Carmine. Begin with the tax collector in the Tribute Money, seen from behind, legs apart. His stance establishes a patch of ground in front of the central group. Now look at the foreground angel in Lippi’s Madonna. Little room remains for ground. An elbow, a shoulder and the turning head do the work of locating a body between us and the principal figures. Lippi could adapt the spatial force of a whole standing figure to the narrow strip available at the edge of a devotional panel.',
 'The National Gallery traces the early style to Masaccio. The distinction between studying a picture in one’s own church and serving an apprenticeship in the painter’s shop matters here. The first relationship can continue for decades after the painter’s departure. An apprenticeship would require an overlapping period of work and a quite different kind of record.',
 '^cat45_0',
 '#What the Medici could see from below',
 'London’s Annunciation has a companion, the Seven Saints. Both have unusually wide, shallow fields with curved tops. Gordon argues that a member of the Medici family almost certainly ordered the pair for a Florentine residence. The question mark in her catalogue title concerns their possible use above doors. That little punctuation mark separates two claims often run together when a museum picture is returned in imagination to a furnished room.',
 'In the Annunciation the stone vessel of lilies rests at the very front. Look at the small area supporting it and then at the space between Gabriel and Mary. The vessel seems exposed to the room in which we stand. Farther back a descending dove and a spiral of gold trace an event taking place beyond our reach. Seen from below, the parapet could have seemed to continue the solid moulding over an opening in a wall. That visual fit makes the overdoor proposal attractive. Other elevated positions could produce much the same effect.',
 '^lippiMedici',
 'In the companion panel Lippi had to fit seven people into the space that Gabriel and Mary have almost to themselves. Look for the intervals that allow one halo to be distinguished from the next. Imagine the two panels hanging high enough for the fine decoration to become difficult to read. Their silhouettes still give the household two different rhythms of attention, a meeting across a pause and a company drawn closely together.',
 '^cat45_2',
 '#How to fit a miracle into thirty centimetres',
 'Gordon gives the height of the vertical edge of the Annunciation at the right as 29.5 centimetres. At the crown of the arch the height is 68.6 centimetres. The panel is more than a metre and a half wide. Draw those dimensions at a tenth of their size and try to place Gabriel and Mary at opposite ends, each at the full height allowed by the middle of the panel. There is a practical reason why the story is told with so much bending and kneeling.',
 'Yet a glance at the centre reveals that Lippi reserved much of the greatest available height for the route taken by a dove. At the very place where he could have fitted the largest human figure, he makes us follow one of the smallest forms in the picture. The diminishing space at the edges helps to turn two figures inclined towards one another into a shelter for that extraordinary passage through the air.',
 'The subject was familiar enough in Florence to make such choices conspicuous. The feast on 25 March marked the beginning of the Florentine year. Gordon counts at least thirteen treatments by Lippi. To an experienced Florentine viewer the compelling question might have been how, on this occasion, the artist would make visible the conception of Christ at the instant of the angel’s message.',
 'Samuel Edgerton and Leo Steinberg, discussed by Gordon on pages 144–45, connect the gilded rays with contemporary accounts of vision. In that reading the eye’s activity and the light it receives provide a way of thinking about the meeting of human and divine. Try to explain the thin rays coming from Mary’s dress as well as the golden spiral approaching it. If the only task were to make the small dove easy to follow, why give the destination its own light? The optical interpretation earns its place by posing that second question.',
 '^lippiMedici',
 '#Thirteen years in the main chapel at Prato',
 'The town authorities in Prato turned to Lippi in 1452 after Fra Angelico declined their invitation. The building was then the parish church of Santo Stefano. Its present dignity as a cathedral can obscure the role of the town in choosing the painter. The cycle occupied Lippi and his collaborators intermittently until 1465. Both the valuation of Pesellino’s panel and the commission to complete it fall inside that interval. A single uninterrupted block labelled Prato on a map of the painter’s career would conceal how he earned his living.',
 'The diocesan museums can document the presence of just one assistant on the frescoes, Fra Diamante. Others may have worked alongside him. How they divided the work over thirteen years remains open. Even the division between an invention on paper and performance on the wall could change from one stretch of plaster to the next.',
 '^lippiPrato',
 'A more precise division of responsibilities survives in the chapel window. Lippi supplied the design and Lorenzo da Pelago executed the glass in 1459. Above the standing saints, the Virgin passes her girdle to Thomas. Consider what happens when a painter responsible for the opaque walls also designs the opening through which light enters. A fold in a fresco becomes visible as light strikes the wall. In glass, daylight travels through the coloured material itself. A single designer had to anticipate the relation between two surfaces whose brightness might change in opposite directions over a day.',
 'The window also supplies a warning for anyone using the chapel as evidence. The diocesan account dates the saints of the lowest register to the nineteenth century. A comparison of their faces with those on the adjoining wall could yield a long list of differences, all irrelevant to the question of how Lippi and Lorenzo worked together. Begin with the upper scene and keep a record of which part of the window you have examined.',
 '^lippiPrato',
 '#Lucrezia Buti and the limits of the family story',
 'In 1456 Lippi was serving as chaplain to a community of women at Prato. Lucrezia Buti was a nun there. Even the National Gallery’s accounts differ in how they describe her departure. Its biography of Filippo uses the language of abduction. Its biography of their son describes an elopement. One formulation assigns the action to the painter, the other implies a shared decision. Neither museum summary supplies Lucrezia’s own account. There was also a journey back. The Dizionario Biografico records her return to Santa Margherita late in 1458 and her vows in December 1459. A story that ends at the convent gate loses a year in which Lucrezia was living inside it again.',
 '^cat45_0',
 '^lippiSon',
 '^lippiReturn',
 'Their son Filippino was probably born in Prato in 1457. He would have been about twelve when Filippo died in Spoleto in 1469, during another great fresco commission. The 1472 confraternity record places Filippino with Botticelli, his father’s former pupil. The National Gallery describes Botticelli as Filippino’s teacher. A resemblance between father and son might therefore have passed through the practice of a third artist.',
 '^filFamily',
 '^filRegistro',
 '^lippiSon',
 '#The halo and the family likeness',
 "The earliest location given by the Uffizi for the Madonna with Two Angels is the Medici Villa of Poggio Imperiale in the late eighteenth century. A Medici location then cannot settle the identity of the original patron. The fine halo leaves the hills visible through it, and little of the throne survives beyond a cushion and one arm. Parenti compares the compressed group within its painted stone surround to contemporary Florentine reliefs. A painter can open a long view behind the figures while keeping the child’s reach as near to us as a carving on a shallow slab. The familiarity of the pose has encouraged an identification of Mary’s model as Lucrezia Buti, for which the museum finds no confirmation.",
 '^cat45_1',
 ...c.lines,
 '#Reading the evidence',
 'Essential · 20 minutes. Read the Uffizi entry beside the National Gallery’s account of Filippino. Write one sentence about parentage and a second about the proposed model. Explain why they require different degrees of confidence.',
 '^cat45_1',
 'Extended · 35 minutes. Compare the two London panels in Gordon’s catalogue. Sketch their upper edges and the positions of the principal heads. Which part of the comparison supports a common commission, and which would help locate the panels within a room?',
 '^lippiMedici',
 'Scholarly · 60 minutes. Follow Gordon’s references to the July 1457 valuation and the subsequent dispute. Write a short catalogue entry for the Trinity as it stood when Pesellino died. Add a second entry for the completed work. Indicate exactly where a surviving document ceases to justify assigning an individual hand.',
 '^lippiPistoia'
 ]
})()
