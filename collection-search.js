// Keep catalogue matches distinct from an artist or object mentioned in passing.
// Deferred article text stays in the existing on-demand search index.
const CollectionSearch=(()=>{
 const omit=new Set('the of a an in by and on at with for to'.split(' '))
 const forms={
  st:'saint',sts:'saint',saints:'saint',ste:'saint',brueghel:'bruegel',breugel:'bruegel',breughel:'bruegel',breguel:'bruegel',
  eyk:'eyck',duerer:'durer',judgment:'judgement',color:'colour',armor:'armour',center:'centre',
  annunciations:'annunciation',children:'child',men:'man',women:'woman',wolves:'wolf',
  babies:'baby',fishes:'fish',knives:'knife',leaves:'leaf',frescoes:'fresco',frescos:'fresco',
  churches:'church',sketches:'sketch',crosses:'cross',dresses:'dress',boxes:'box',
  nativities:'nativity',tapestries:'tapestry',madonnas:'madonna',italian:'italy',
  venetian:'venice',florentine:'florence',spanish:'spain',portuguese:'portugal',
  flemish:'flanders',german:'germany',english:'england',french:'france',paintings:'painting',artists:'artist'
 }
 const plurals='picture painter print engraving etching drawing manuscript book panel portrait landscape sculpture tapestry mirror dog cat horse animal bird flower tree ship river mountain tower hand window room angel king queen merchant monk donor sitter scene object town garden wing panel altarpiece triptych statue miniature woodcut study detail goddess image medal saint dragon tower head church face painting guide walk'.split(' ')
 for(const w of plurals)forms[w+'s']=w
 const alternate={
  '12_0':'Portrait of a Man in a Red Turban red chaperon',
  '12_1':'Arnolfini wedding marriage couple',
  '30_4':'Portrait of Gerolamo (?) Barbarigo',
  '21_3':'Garden of Earthly Delights triptych',
  '17_12':'Primavera Spring','22_100':'Last Supper Cenacolo',
  '17_13':'Nascita di Venere','42_25':'Hunters in the Snow winter',
  '42_26':'Census Bethlehem numbering',
  '270_2':'The Madonna and Child with Saints John the Baptist and Jerome',
  't4':'fresco frescoes','t1':'egg tempera gold leaf','t16':'woodcut printmaking engraving',
  't18':'Venetian painting','t13':'Netherlandish Flemish painting','t11':'linear perspective',
  't19':'classical mythology','t15':'continuous narrative','t21':'last supper',
  't26':'Venetian patrons patronage','t28':'Counter Reformation Council of Trent'
 }
 // Museum inventory prefixes such as “cat. 915” are not pictures of cats.
 const normal=s=>cleanTitle(String(s||'').replace(/\bcat\.?\s+(?:no\.?\s*)?(?=\d)/gi,'catalogue ').replace(/[’']s\b/gi,'').replace(/æ/gi,'ae').replace(/œ/gi,'oe'))
 const form=w=>Object.hasOwn(forms,w)?forms[w]:w
 const tokens=s=>normal(s).split(' ').filter(w=>w&&!omit.has(w)).map(form)
 const has=(set,words)=>words.every(w=>set.has(w))
 const makeSet=s=>new Set(tokens(s))
 // Some pages cover a shared workshop or a publisher. Link the profile
 // without attributing each associated object to an individual maker.
 const women=new Set([68,72,73,74,145,149,150,169,179,183,184,216,218,219,220,221,317,318,343,344,345,346,347,348].map(id=>'a'+id))
 // Securely identified works for a “by women” query. Omit objects shown
 // for comparison, contested attributions and artists represented by a sitter.
 const byWomenIds=new Set('68_1 72_1 73_1 74_1 179_1 179_2 218_1 218_2 219_1 219_2 219_3 219_4 220_1 220_2 220_3 221_1 221_2 221_3 221_4 221_5 344_1 344_2 345_1 345_2 346_1 347_1 348_1'.split(' '))
 // A picture displayed on a profile is not necessarily by that artist.
 // For explicit "by …" searches use the maker credit, excluding sitters,
 // former attributions, source designs, examples and publisher credits.
 const separateCredit={
  '8_4':'','22_101':'','29_12':'',
  '26_2':'Giuseppe Vandoni','26_5':'Carlo Maderno',
  '127_1':'Bernard van Orley · Pieter van Aelst the Younger workshop',
  '127_2':'Bernard van Orley · Pieter van Aelst the Younger workshop',
  '128_1':'Bernard van Orley · Pieter de Pannemaker','128_2':'Willem de Pannemaker',
  '149_1':'','149_2':'','149_3':'','150_1':'','150_2':'',
  '167_3':'Robert Smythson',
  '169_1':'','169_2':'','169_3':'Serlio',
  '183_1':'','183_2':'','193_1':'','197_1':'','197_2':'','197_3':'',
  '217_1':'Van Doetecum workshop',
  '218_3':'','219_1':'Sofonisba Anguissola',
  '228_3':'Pere Serra and workshop',
  '229_4':'Arnolfo di Cambio · Pietro','230_2':'Tino di Camaino and workshop',
  '232_1':'Lorenzo Maitani','232_2':'Lorenzo Maitani and cathedral workshop',
  '234_1':'','234_2':'Andrea Pisano','236_3':'','237_2':'Frederic Marès',
  '248_2':'','315_2':'','326_2':'French school',
  '317_1':'Jeanne de Montbaston workshop','317_2':'Jeanne de Montbaston workshop',
  '318_1':'Jean Le Noir and workshop','318_2':'Jean Le Noir and workshop',
  '343_1':'','343_2':'','349_2':'Hans Speckaert',
  '344_1':'Maria Ormani · Maria di Ormanno degli Albizzi','344_2':'Maria Ormani · Maria di Ormanno degli Albizzi',
  '347_1':'Charlotte Guillard','347_2':''
 }
 function makerWords(o,aliases){
  // Keep names separate. Michel Colombe and Jean Perréal must not match
  // "Jean Colombe", and "Michelangelo" alone means Buonarroti.
  const separate=Object.hasOwn(separateCredit,o.id)
  const credit=separate?separateCredit[o.id]:label(o).split(/\b(?:after|published by|commissioned by|formerly attributed to)\b/i)[0]
  const makers=credit.split(' · ').map(makeSet)
  const profile=artist(o),last=tokens(profile.title).at(-1)
  if(o.a===192)makers.push(makeSet(profile.title))
  if(!separate&&makers.some(set=>set.has(last)))makers.push(...aliases.map(makeSet))
  for(const [id,role] of o.contributors||[]){
   if(role==='design'&&/\bafter\b/i.test(label(o)))continue
   if(/^(?:painting|engraving|carving and workshop|script|illumination|architecture|design|joint commission|joint attribution|principal figures|landscape|effigy|etching|bronze figures with Martin Lefort)$/.test(role))makers.push(makeSet(entry(id).title))
  }
  return makers
 }
 // Resolve abbreviated date ranges in documentary evidence such as
 // "documented 1239–56" and "active 1509–55" before testing a year.
 function profileYears(o){
  const life=(o.life||'').replace(/(\d{4})\s*[–/-]\s*(\d{2})\b/g,(_,first,end)=>first+'–'+first.slice(0,2)+end)
  const years=life.match(/\d{4}/g)?.map(Number)||[]
  const start=years.length>1?years[0]:Math.min(years[0]||o.year,o.year)
  const decade=/\b(\d{3}0)s\b[^0-9]*$/.exec(life)
  let finish=decade?+decade[1]+9:years.at(-1)||o.year
  if(/\bdied before \d{4}/i.test(life))finish--
  const lastRecord=/documented (?:from )?\d{4}–(\d{4}) .*dead by/i.exec(life)
  if(lastRecord)finish=Number(lastRecord[1])
  // Separate a first commission or apprenticeship from childhood and
  // family events. A date attached to a later photograph is no evidence
  // that the artist was still working then.
  const personal=/\b(?:born|birth|schoolboy|baptised|baptized|parents|marries|married to|drawn beside|his brother, the|death of his father|exile of her father|listed in his grandfather)\b/i
  const event=o.ev?.find(([date,detail])=>Number(String(date).match(/\d{4}/)?.[0])>=start&&!personal.test(detail))
  const recorded=Number(String(event?.[0]).match(/\d{4}/)?.[0])
  const documented=/^(?:active|recorded|documented)\b/i.test(life)&&years.length>0
  const evidence=[recorded,o.year].filter(y=>y>=start&&y<=finish)
  const active=documented?start:(evidence.length?Math.min(...evidence):finish)
  return [start,finish,active]
 }
 const regionFor=a=>a.region||(['a6','a12','a13','a19','a20','a21'].includes(a.id)?'Northern Europe':'Italy')
 let rows,lexicon,more,titles
 function index(){
  const names=new Map()
  for(const [name,id] of Object.entries(aliases)){
   if(!names.has(id))names.set(id,[])
   names.get(id).push(name)
  }
  lexicon=new Set()
  function remember(text){
   for(const word of normal(text).split(' ')){
    if(word.length<4||word.length>30||!/^\p{L}+$/u.test(word))continue
    lexicon.add(word)
   }
  }
  rows=all.map(o=>{
   const work=!o.kind,artistPage=!!o.keys
   const a=artistPage?o:artist(W[o.im||o.id])
   const [,material='',place='',description='']=work?objectFiles[o.id]||[]:[]
   const by=work?[o.attribution,a.title,o.captionMaker,...(o.contributors||[]).map(([id])=>entry(id)?.title),...(names.get(o.a)||[])].filter(Boolean).join(' '):''
   const title=o.title
   const named=[title,alternate[o.id],artistPage?(names.get(+o.id.slice(1))||[]).join(' '):''].join(' ')
   const location=regionFor(a)
   const fields=[material,place,by,a.city,location,o.kind]
   if(/\b(Bruges|Antwerp|Brussels|Ghent|Mechelen)\b/i.test(a.city))fields.push('Flanders')
   if(['Low Countries','Germany','France','England'].includes(location))fields.push('Northern Europe')
   if(location==='Low Countries')fields.push('Netherlandish')
   if(/\b(Bruges|Antwerp|Brussels|Leiden|Ghent|Haarlem|Mechelen)\b/i.test(a.city))fields.push('Low Countries Netherlandish')
   const card=[named,by].join(' ')
   // The internal place in a sorted list is not evidence for an exact date.
   const set=work&&pictureSets.get(o.id)
   const record=[card,...fields,o.displayYear||o.year,set?.name].join(' ')
   const copy=work?(pictureNotes[o.id]||portraitStudies[o.id]?.paragraphs||o.reading||[o.specificPrompt]).join(' '):[o.p,o.q,o.r].join(' ')
   const text=[copy,description,o.ev,o.aliases,o.keys?.map(k=>W[k].title).join(' ')].join(' ')
   remember(title);if(artistPage)remember(a.city)
   const priority=makeSet(card)
   const meta=makeSet(record)
   const body=makeSet(text)
   const titleWords=makeSet(title)
   const parts=work?[material,place,by,a.city,set?.name,copy,description]:[a.city,copy]
   const section=artistPage?'Artists':work?'Pictures':'Essays and subjects'
   const makers=work?makerWords(o,names.get(o.a)||[]):null
   const years=artistPage?profileYears(o):null
   return {o,makers,years,title:tokens(title).join(' '),titleWords,priority,meta,body,parts,section,location,work,artistPage}
  })
  for(const term of [...plurals,'perspective','renaissance','grisaille','triptych','tapestry','altarpiece','fresco','portraiture','Uffizi','Rijksmuseum','watercolour','manuscript','etching','sculpture','colour','tempera','bronze','Prado','Venice','Louvre'])remember(term)
  // The short readings have their own titles. Include their actual content as
  // well, so that a query can find a passage even under a playful headline.
  more=[]
  function add(url,name,kind,id,parts){
   const plain=parts.join(' · ')
   more.push({row:[url,name,kind,id],words:makeSet(plain),plain})
  }
  for(const [id,g] of Object.entries(ReaderNav.articles))add('guide/'+id,g.name,'Picture guide',g.pictures[0][0],[g.name,g.intro,...g.pictures.flatMap(p=>p.slice(1)),g.conclusion])
  for(const [id,title,prompt,body] of Discover.items)add('discover/'+id,title,'Discovery',id,[title,prompt,...body])
  for(const [key,parts] of Object.entries(pairReadings))add('compare/'+key,parts[0],'Comparison',key.split('/')[0],parts.slice(0,-1))
  titles=new Set([...all.map(o=>o.title),...more.map(item=>item.row[1]),...Object.values(previousTitles)].map(cleanTitle))
 }
 // Only tokenise deferred terms again when the text index has arrived.
 function full(row){
  const s=typeof ChapterText==='undefined'?row.o.extra:ChapterText.extra(row.o)
  if(!s)return null
  if(row.source!==s){row.source=s;row.terms=makeSet(s)}
  return row.terms
 }
 function parse(raw){
  let from=0,to=9999,active=0,dated=false
  let plain=raw.toLowerCase().trim()
   .replace(/\b(?:da\s*vinci|di vinci|de vinci)\b/g,'da vinci')
   .replace(/\bvaneyck\b/g,'van eyck')
   .replace(/\bmichel angelo\b/g,'michelangelo')
   .replace(/\brafael\b/g,'raphael')
   .replace(/\b(?:between\s+)?(\d{4})\s*(?:[–—-]|to|and)\s*(\d{4})\b/g,(_,a,b)=>{
    from=Math.min(+a,+b);to=Math.max(+a,+b);dated=true;return ' '
   })
   .replace(/\b(before|after|since|active in|alive in|until|from)\s+(\d{4})\b/g,(_,m,y)=>{
    if(m==='before')to=+y-1
    else if(m==='until')to=+y
    else if(m==='after')from=+y+1
    else if(m==='since'||m==='from')from=+y
    else active=+y
    dated=true;return ' '
   })
   .replace(/\b(13|14|15|16)th[ -]century\b/g,(_,c)=>{
    from=(c-1)*100+1;to=c*100;dated=true;return ' '
   })
  if(/^\s*\d{4}\s*$/.test(plain)){from=to=Number(plain);dated=true;plain=''}
  const female=/\b(?:women|woman|female)\s+(?:artists?|painters?|makers?)\b/
  const byWomen=/\bby (?:women|a woman|female)(?:\s+(?:artists?|painters?))?\b/.test(plain)
  if(byWomen)plain=plain.replace(/^art by /,'by ').replace(/\bby (?:women|a woman|female)(?:\s+(?:artists?|painters?))?\b/,' ')
  const womenOnly=female.test(plain)
  if(womenOnly)plain=plain.replace(female,' ')
  let words=tokens(plain)
  // A title such as “Painting in Venice” takes precedence over a format filter.
  const literal=words.length>1&&titles.has(cleanTitle(raw))
  const credited=!literal&&plain.trim().match(/^(?:(?:art|(?:art)?works?|pictures?|paintings?|prints?|engravings?|drawings?|sculptures?|portraits?)\s+)?by\s+(.+?)(?:\s+(?:in|from|at)\s+.+)?$/)
  const maker=credited?tokens(credited[1]):[]
  if(maker.length&&/^art by /.test(plain))words=words.filter(w=>w!=='art')
  const paintingOnly=!literal&&/\bpaintings? (?:of|by|in|from)\b|\bpaintings\s*$/.test(plain)
  const workOnly=!!maker.length||byWomen||paintingOnly||!literal&&/\b(?:(?:art)?works?|pictures?) (?:of|by|in|from)\b|\b(?:artworks|pictures)\s*$/i.test(plain)
  const artistOnly=womenOnly||!literal&&/\b(?:artists?|painters?) (?:in|from|active)\b|\b(?:artists?|painters?)\s*$/i.test(plain)
  if(!literal&&(words.length>1||workOnly||artistOnly))words=words.filter(w=>!['painting','work','works','artwork','artworks','picture','artist','painter'].includes(w))
  words=[...new Set(words)]
  return {words,maker,from,to,active,dated,workOnly,artistOnly,womenOnly,byWomen,paintingOnly,begin:words.slice(0,-1),last:words.at(-1)||''}
 }
 function within(row,q){
  const {o,artistPage,work,location}=row
  if(category!=='Everything'){
   if(category==='Ideas'?work||artistPage:category==='Gallery'? !work:category!==(o.kind||'Work'))return false
  }
  if(region!=='All regions'&&region!==location&&!(region==='Northern Europe'&&['Low Countries','Germany','France','England'].includes(location)))return false
  if(q.workOnly&&!work||q.artistOnly&&!artistPage||q.womenOnly&&!women.has(o.id))return false
  if(q.byWomen&&!byWomenIds.has(o.id))return false
  if(q.maker.length&&!row.makers.some(person=>has(person,q.maker)))return false
  if(q.maker.length===1&&q.maker[0]==='michelangelo'&&o.a===35)return false
  if(q.paintingOnly&&!/\b(?:oils?|tempera|fresco|paint(?:ed|ing)?|mural|distemper|watercolou?r|gouache|pigments?)\b/i.test(row.parts[0]))return false
  if(q.active){
   if(!artistPage)return false
   const [first,last,recorded]=row.years
   return q.active>=(/active in/i.test(query)?recorded:first)&&q.active<=last
  }
  if(work&&q.dated){
   if(o.displayYear==='Undated')return false
   if(q.from===q.to){
    const date=String(o.displayYear).split(' · ')[0]
    return !/^(after|before) /i.test(date)&&date.includes(String(q.from))
   }
  }
  return o.year>=q.from&&o.year<=q.to
 }
 function distance(a,b){
  if(a===b)return 0
  if(Math.abs(a.length-b.length)>1)return 2
  let i=0
  while(a[i]===b[i])i++
  if(a.length===b.length){
   if(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))return 0.5
   return a.slice(i+1)===b.slice(i+1)?1:2
  }
  return (a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1))?1:2
 }
 function spelling(raw){
  let changed=0
  const words=normal(raw).split(' ').map(w=>{
   if(w.length<4||w.length>30||lexicon.has(w)||lexicon.has(form(w)))return w
   let low=2,candidates=[]
   for(const word of lexicon){
    const d=distance(w,word)
    if(d>1||w.length<6&&d===1)continue
    if(d<low){low=d;candidates=[]}
    if(d===low)candidates.push(word)
   }
   if(candidates.length!==1)return w
   changed++
   return candidates[0]
  })
  return changed===1?words.join(' '):''
 }
 // Give the reader a reason for a less obvious match. Keep the record or
 // a complete sentence where possible, without adding an excerpt to a title hit.
 function excerpt(s,words){
  for(const sentence of String(s||'').split(/(?<=[?!.])\s+|\s+·\s+/)){
   const terms=makeSet(sentence)
   if(!words.some(w=>terms.has(w)))continue
   if(sentence.length<=142)return sentence
   const part=sentence.split(/\s+/)
   const at=part.findIndex(t=>tokens(t).some(w=>words.includes(w)))
   const start=Math.max(0,at-8),end=Math.min(part.length,start+21)
   return (start?'… ':'')+part.slice(start,end).join(' ')+(end<part.length?' …':'')
  }
  return ''
 }
 function rank(row,q,phrase){
  if(!within(row,q))return
  const {o,title,titleWords,priority,meta,body}=row
  const {words}=q
  let score
  if(!words.length)score=0
  else if(title===phrase)score=0
  else if(has(titleWords,words))score=1
  else if(has(priority,words))score=row.artistPage?1.5:2
  else if(has(meta,words))score=3
  else if(words.every(w=>meta.has(w)||body.has(w)))score=4
  else if(words.every(w=>meta.has(w)||body.has(w)||full(row)?.has(w)))score=5
  else if((q.last.length>=3||q.begin.length&&q.last.length>=1)&&has(priority,q.begin)&&[...priority].some(t=>t.startsWith(q.last)))score=6
  else return
  if(q.artistOnly&&score>=4&&score<=5)return
  if(score===6&&row.artistPage)score=1.9
  if(score===6&&row.work)score=3.5
  const detail=score>=3&&score<=5&&score!==3.5?words.filter(w=>!priority.has(w)):[]
  let why=''
  if(detail.length)for(const part of row.parts){
   why=excerpt(part,detail)
   if(why)break
  }
  if(score===1&&title.startsWith(phrase+' '))score=.5
  if(score===2&&[...titleWords].some(w=>words.includes(w)))score=1.8
  if(row.work&&score===3&&has(makeSet(row.parts.slice(0,2).join(' ')),words))score=2.8
  let section=score>=4&&score<6?'Mentioned in the text':row.section
  if(q.maker.length&&o.attribution){
   if(/^(?:workshop of|circle of|attributed to the workshop of) /i.test(o.attribution))section='Workshop and circle'
   else if(/\b(?:attributed|ascribed|proposed|possibly|probably|debated|disputed|tentative|uncertain)\b/i.test(o.attribution))section='Qualified attributions'
  }
  return {o,score,why,section}
 }
 function extras(text,q){
  if(q.womenOnly&&!q.dated&&!q.words.length)return shortMatches('women artists').map(row=>({row,score:1}))
  if(q.dated||q.workOnly||q.artistOnly||!q.words.length)return []
  const key=cleanTitle(text)
  const found=new Map()
  for(const row of [...shortMatches(text),...Journeys.search(key)]){
   const exact=normal(row[1])===normal(text)||row[0].startsWith('discover/')&&normal(previousTitles[row[0].slice(9)])===normal(text)
   found.set(row[0],{row,score:exact?0:has(makeSet(row[1]),q.words)?1:2})
  }
  if(category==='Everything'&&region==='All regions'&&q.words.join(' ').length>=3){
   for(const item of more){
    if(found.has(item.row[0])||!has(item.words,q.words))continue
    const byTitle=has(makeSet(item.row[1]),q.words)
    found.set(item.row[0],{row:item.row,score:byTitle?1:3,why:byTitle?'':excerpt(item.plain,q.words)})
   }
  }
  return [...found.values()].sort((a,b)=>a.score-b.score)
 }
 function tile(item,group,groupedViews){
  const {o,row,why}=item
  const reason=why?'<span class="searchReason">'+htmlText(why)+'</span>':''
  if(group==='Artists'){
   const context=catalogueHeadings[o.id]||o.keys.length+' '+(o.keys.length===1?'picture entry':'picture entries')
   return `<a class="tile" href="#${o.id}"><span>${o.title} →</span><small>${[o.life,o.city,context].filter(Boolean).join(' · ')}</small>${reason}</a>`
  }
  const set=o&&pictureSets.get(o.id)
  const related=set&&set.ids.some(id=>id!==o.id&&groupedViews.has(id))?'<span class="searchReason">'+htmlText(set.relation+' · '+set.name)+'</span>':''
  const [href,title,by,id]=row||[o.id,o.title,[o.displayYear||o.year,label(o)].join(' · '),o.id==='t59'?'143_2':o.im||o.id]
  return `<a class="tile" href="#${href}">${img(id,'')}<small>${htmlText(by)}</small><span>${htmlText(title)}</span>${related||reason}</a>`
 }
 const batch=12
 const stateKey=()=>JSON.stringify([route,category,region,query])
 function results(hits,routes){
  const groups=[]
  const groupedViews=new Set(hits.filter(x=>!x.o.kind).map(x=>x.o.id))
  for(const name of ['Artists','Pictures','Qualified attributions','Workshop and circle','Essays and subjects','Ways to explore','Mentioned in the text']){
   const list=name==='Ways to explore'?routes:hits.filter(x=>x.section===name)
   if(!list.length)continue
   let priority=list[0].score
   if(list===routes)priority=priority===0?-.1:priority===1?3.2:3.8
   if(name==='Qualified attributions')priority=5.5
   if(name==='Workshop and circle')priority=5.6
   if(name==='Mentioned in the text')priority=7
   groups.push({name,list,priority})
  }
  groups.sort((a,b)=>a.priority-b.priority)
  const nav=groups.length<2?'':'<div class="resultJumps">'+groups.map(({name,list},i)=>`<button type="button" data-jump="match-${i}">${name} · ${list.length}</button>`).join('')+'</div>'
  const state=history.state?.searchLimits
  return nav+groups.map(({name,list},i)=>{
   const shown=(state?.key===stateKey()&&state[name])||batch
   const tiles=list.map((item,n)=>{
    const html=tile(item,name,groupedViews)
    return n<shown?html:html.replace('<a ','<a hidden ')
   }).join('')
   const next=list.length-shown
   const more=next>0?`<button type="button" class="nextResults" data-group="${name}">Show ${Math.min(batch,next)} more · ${shown} of ${list.length}</button>`:''
   return `<h2 class="topicHeading" tabindex="-1" id="match-${i}">${name} · ${list.length}</h2><div class="${name==='Artists'?'artistMatches':'grid'}">${tiles}</div>${more}`
  }).join('')
 }
 function run(correction=''){
  const focused=main.querySelector('#results .tile:focus')?.hash
  ReaderNav.suggest()
  const text=correction||query
  if(!rows&&text.trim())index()
  const q=parse(text)
  const phrase=q.words.join(' ')
  if(typeof ChapterText!=='undefined')ChapterText.search(!!phrase)
  else StudyText.search(!!phrase&&['Everything','Gallery','Work'].includes(category))
  const examples=main.querySelector('.searchExamples')
  if(examples)examples.hidden=!!query.trim()||category!=='Everything'||region!=='All regions'
  if(!query.trim()&&region==='All regions'&&category==='Everything'){
   const list=all.slice().sort(byDate)
   $('#count').textContent=list.length+' results'
   Wayfinding.browse(list)
   return
  }
  if(!rows)index()
  const count=$('#count'),box=$('#results')
  const routes=extras(text,q)
  const hits=rows.map(row=>rank(row,q,phrase)).filter(Boolean)
  if(!phrase&&!routes.length&&!q.womenOnly){
   hits.sort((a,b)=>category==='Artist'?a.o.title.localeCompare(b.o.title):byDate(a.o,b.o))
   if(hits.length){
    count.textContent=hits.length+(hits.length===1?' result':' results')
    Wayfinding.browse(hits.map(x=>x.o))
    return
   }
  }else hits.sort((a,b)=>a.score-b.score)
  const total=hits.length+routes.length
  if(!correction&&phrase&&!q.dated&&!total){
   const suggestion=spelling(text)
   if(suggestion){
    const test=parse(suggestion)
    if(rows.some(row=>rank(row,test,test.words.join(' '))?.score<4))return run(suggestion)
   }
  }
  count.textContent=total+(total===1?' result':' results')+(correction?' for “'+correction+'”':'')
  // A named sitter or historical figure can still have a useful profile
  // even when there is no picture credited to that person.
  const profile=!total&&q.maker.length&&category==='Everything'&&region==='All regions'&&rows.find(r=>r.artistPage&&has(r.titleWords,q.maker))
  box.innerHTML=total?results(hits,routes):profile?
   '<div class="searchEmpty"><h2>No matching pictures credited to this artist</h2>'+link(profile.o.id,'Read about '+profile.o.title+' →')+'</div>':'<div class="searchEmpty"><h2>No matches</h2><p>Try a surname, part of a title or a shorter phrase.</p><button type="button" data-reset-search>Clear search and filters</button></div>'
  if(focused)[...box.querySelectorAll('.tile')].find(a=>a.hash===focused)?.focus({preventScroll:true})
 }
 document.addEventListener('click',event=>{
  const button=event.target.closest('.indexPage button')
  if(!button)return
  if(button.dataset.group){
   const group=button.dataset.group,grid=button.previousElementSibling
   const hidden=[...grid.querySelectorAll('[hidden]')]
   for(const node of hidden.slice(0,batch))node.hidden=false
   const total=grid.children.length,shown=total-Math.max(0,hidden.length-batch)
   const last=history.state?.searchLimits,key=stateKey()
   history.replaceState({...history.state,searchLimits:{...(last?.key===key?last:{}),key,[group]:shown}},'')
   if(shown===total)button.remove()
   else button.textContent='Show '+Math.min(batch,total-shown)+' more · '+shown+' of '+total
   hidden[0]?.focus({preventScroll:true})
   hidden[0]?.scrollIntoView({block:'nearest'})
  }
  if(button.dataset.jump){
   const heading=document.getElementById(button.dataset.jump)
   heading?.focus({preventScroll:true});heading?.scrollIntoView()
  }
  if(button.hasAttribute('data-reset-search')){
   const selects=main.querySelectorAll('.filters select')
   $('#query').value=query=''
   selects[0].value=category=({artists:'Artist',gallery:'Gallery',ideas:'Ideas'})[route]||'Everything'
   selects[1].value=region='All regions'
   selects[0].dispatchEvent(new Event('change',{bubbles:true}))
   $('#query').focus()
  }
  if(button.dataset.example){
   $('#query').value=button.dataset.example
   $('#query').dispatchEvent(new Event('input',{bubbles:true}))
   $('#query').focus()
  }
 })
 return {run}
})()
