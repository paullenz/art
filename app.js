// Intrinsic dimensions keep the full artwork space reserved during decoding.
const artworkSize={"2_6": [880, 858], "16_5": [736, 960], "14_1": [849, 960], "11_9": [250, 189], "10_5": [747, 960], "11_13": [960, 803], "12_10": [960, 546], "9_1": [639, 960], "10_3": [960, 443], "2_5": [632, 960], "4_11": [960, 590], "14_9": [838, 880], "2_7": [880, 828], "12_0": [698, 960], "0_1": [536, 960], "8_5": [619, 960], "6_11": [636, 960], "16_1": [524, 960], "6_16": [640, 960], "7_4": [797, 880], "13_5": [701, 960], "12_3": [751, 960], "17_14": [960, 384], "17_12": [1080, 709], "15_1": [595, 960], "1_2": [664, 880], "5_9": [940, 960], "5_4": [960, 685], "22_6": [960, 664], "19_8": [741, 960], "16_2": [960, 743], "7_1": [880, 495], "16_7": [960, 656], "0_9": [637, 960], "19_4": [960, 594], "22_10": [605, 960], "20_5": [880, 875], "17_18": [960, 905], "8_4": [960, 611], "6_14": [880, 629], "9_8": [615, 960], "8_7": [960, 926], "4_4": [960, 743], "22_100": [960, 480], "1_6": [673, 960], "1_9": [880, 857], "18_10": [960, 573], "21_5": [395, 960], "12_1": [702, 960], "20_2": [795, 960], "20_4": [960, 398], "3_1": [960, 833], "18_8": [880, 773], "15_2": [880, 674], "7_6": [960, 540], "12_4": [364, 960], "3_7": [880, 677], "1_3": [960, 536], "14_4": [669, 960], "12_2": [880, 649], "13_4": [960, 397], "19_7": [734, 960], "15_4": [960, 543], "18_3": [753, 960], "13_1": [960, 757], "20_1": [960, 585], "6_15": [960, 641], "17_5": [960, 785], "17_13": [960, 603], "11_2": [852, 880], "5_8": [960, 929], "4_1": [709, 960], "13_6": [960, 839], "11_8": [741, 880], "21_1": [960, 686], "19_1": [880, 586], "6_13": [960, 720], "3_6": [626, 880], "18_2": [635, 960], "4_2": [513, 960], "0_4": [837, 960], "22_4": [880, 870], "5_2": [880, 804], "6_12": [773, 960], "1_1": [880, 826], "14_7": [657, 960], "6_10": [611, 960], "1_10": [880, 841], "16_8": [880, 754], "11_1": [960, 697], "21_4": [960, 557], "3_2": [880, 717], "22_7": [906, 960], "22_13": [639, 880], "10_7": [475, 960], "15_6": [960, 530], "21_3": [960, 547], "10_1": [960, 673], "4_5": [808, 880], "4_10": [960, 463], "2_10": [603, 960]}
const $=s=>document.querySelector(s), main=$('main'), works=Object.values(W).filter(inPeriod), artist=w=>A[w.a],img=(id,alt=W[id].title)=>W[id].external?sourceCard(id):`<img data-picture="${id}" loading="lazy" src="${W[id].path||id+'.webp'}" alt="${alt}">`,byDate=(a,b)=>a.year-b.year
// Keep the complete catalogue in the source. Filter the public edition by catalogue year.
function inPeriod(o){return !!o && +o.year<=1600}
const unpublished=new Set([...A,...T,...Object.values(W)].filter(o=>o&&!inPeriod(o)).map(o=>o.id))
const publishedArtists=A.filter(inPeriod)
for(const a of publishedArtists){
 a.keys=a.keys.filter(id=>inPeriod(W[id]))
 if(!inPeriod(W[a.im]))a.im=a.keys[0]
}
function closedRoute(hash){
 const [page,l,r]=hash.replace(/^#/,'').split('/')
 return page==='about'||unpublished.has(page)||
   (['connections','commons','discover'].includes(page)&&unpublished.has(l))||
   (page==='compare'&&(unpublished.has(l)||unpublished.has(r)))||
   (page==='course'&&/^y2w/.test(l))
}
function periodLinks(){
 for(const a of main.querySelectorAll('a[href^="#"]')){
  if(closedRoute(a.hash)){
   if(a.matches('.tile,.more')||a.hash.startsWith('#compare/'))a.remove()
   else a.replaceWith(a.textContent)
  }
 }
}
const topics=[...T.filter(inPeriod),...publishedArtists].sort(byDate),all=[...topics,...works]
const lastYear=1600
$('#rangeEnd').textContent=lastYear
const entry=id=>all.find(o=>o.id===id), link=(id,label)=>closedRoute(id)?(label||''):`<a href="#${id}">${label||entry(id).title}</a>`,label=o=>o.kind||o.attribution||artist(o).title
// Only on cards that also print the full work credit.
const captionTitles={
  '148_1':'Henry FitzRoy, Duke of Richmond and Somerset',
  '150_1':'Elizabeth I with flowers',
  '150_2':'Elizabeth I with folded hands',
  '173_6':'Madonna and Child',
  '349_2':'Portrait of Cornelis Cort'
}
const captionTitle=o=>captionTitles[o.id]||o.title
const options=(list,val)=>list.map(x=>`<option ${x==val?'selected':''}>${x}</option>`).join('')
function grid(list){return '<div class="grid">'+list.filter(inPeriod).map(o=>`<a class="tile" href="#${o.id}">${img(o.id==="t59"?"143_2":o.im||o.id)}<small>${o.life||o.displayYear||o.year} · ${label(o)}</small><span>${o.title}</span></a>`).join('')+'</div>'}
function sourceCard(id,compact=false){
 const w=W[id], [date,material]=objectFiles[id]
 if(w.year<=1600)return `<span class="sourceOnly">${w.sourceType||(compact?'Date':'View at source')} · ${date}</span>`
 const colour=['#295a56','#784431','#444650','#634058'][w.a-119]||'#433f38'
 return `<span style="display:grid;align-content:center;gap:.7em;min-height:12rem;padding:1.4em;box-sizing:border-box;background:${colour};color:#fffaf1;text-align:left;overflow-wrap:anywhere"><span style="font:13px system-ui;letter-spacing:.09em;color:inherit">${w.sourceType||'SCULPTURE'} · ${date}</span>${compact?'':'<span style="font:1.4rem Georgia,serif;color:inherit">'+artist(w).title+'</span>'}<span style="font:15px system-ui;color:inherit">${material}</span></span>`
}
const waiverIds=new Set(["35_4",'291_1','277_2','279_1','279_2','279_4','287_3','265_3','275_4','262_1','247_3','249_4','250_1','229_1','239_1',"222_1", "222_2", "222_3", "222_4","213_3", "214_1", "214_2", "214_3", "215_1", "215_2", "215_3", "216_2", "216_3", "217_2", "217_3","206_2", "207_2", "208_1", "208_2", "208_3", "209_1", "209_2", "209_3", "210_1", "210_2", "210_3", "210_4", "211_1", "211_2", "211_3", "208_4", "208_5","200_1", "200_2", "200_3", "203_1", "203_2", "203_3", "204_1", "204_2", "204_3", "205_1","194_1", "195_1", "195_2", "195_3", "196_1", "197_1", "197_2", "197_3","188_1", "188_2", "188_3", "191_1", "191_2", "192_1", "192_2", "192_3", "193_1","183_1", "183_2", "185_1", "185_2", "186_1", "186_2", "187_1", "187_2", "187_3","177_1","177_2","177_3","179_1","179_2","180_1","180_2","180_3","43_31","43_32","43_33","43_34","43_40","43_41","43_42","43_43","43_22","43_26","176_2","169_1","169_2","169_3","33_3","167_3","165_1","165_2","165_4","157_3","157_4","156_1","153_2","151_1","151_2","151_3","146_1","136_4","143_1","143_2","143_3","27_7","142_1","142_2","142_3","142_4","5_10", "1_3", "3_1", "15_6", "19_7", "19_8", "25_6", "43_1", "66_1", "66_5", "66_6", "66_7", "42_1", "47_2", "48_1", "48_2", "49_1", "49_2", "51_2", "54_1", "54_2", "55_1", "56_1", "63_1", "63_2", "64_1", "64_2", "65_1", "65_2", "65_3", "67_1", "67_2", "70_2", "83_1", "127_1", "127_2", "128_1", "128_2", "129_3", "44_2", "44_3", "44_4", "44_5", "44_6", "44_7", "65_4", "65_5", "65_6", "65_7", "65_8", "65_9", "135_1", "135_2", "135_3", "136_1", "136_2", "136_3", "137_1", "137_2", "137_3", "138_1", "138_2", "138_3", "139_1", "139_2", "139_3", "139_4"])
const heritageGuidance=new Map([
 [
  "23_3",
  [
   "Musei del Bargello",
   "https://bargellomusei.it/en/services/"
  ]
 ],
 [
  "27_1",
  [
   "Galleria dell’Accademia di Firenze",
   "https://www.galleriaaccademiafirenze.it/en/concession/"
  ]
 ],
 [
  "34_8",
  [
   "Gallerie dell’Accademia di Venezia",
   "https://www.gallerieaccademia.it/en/collections/image-use-request/"
  ]
 ]
])
function reproductionCredit(id){
 const w=W[id], [name,lic]=w.credit.split('|')
 const src=w.rights||'https://commons.wikimedia.org/wiki/File:'+w.file
 let credit=htmlText(name)
 if(waiverIds.has(id)) credit=credit.replace('CC0 · ','').replace('CC0, ','').replace(' · CC0 1.0','').replace(' · CC0 via ',' via ').replace(' · CC0','')
 if(lic && w.year>=1250 && w.year<=1600 && !/resiz/i.test(name))credit+=' · resized for display'
 if(lic)credit+=' · '+sourceLink('https://creativecommons.org/licenses/'+lic+'/','CC '+lic.replace('/',' ').toUpperCase())
 if(waiverIds.has(id))credit+=' · '+sourceLink('https://creativecommons.org/publicdomain/zero/1.0/','CC0 1.0')
 return credit+' · '+sourceLink(src,'Original & rights')
}
function imageRegister(){
 const records=works.filter(w=>w.year>=1250&&w.year<=1600&&!w.external).sort(byDate)
 return '<details id="register" style="overflow-wrap:anywhere"><summary>Image credits by date · 1250–1600 ('+records.length+')</summary><ol>'+records.map(w=>'<li>'+htmlText(w.displayYear)+' · '+link(w.id,htmlText(w.title))+'<br>'+reproductionCredit(w.id)+'</li>').join('')+'</ol></details>'
}
function figureCredit(w){
 if(w.id==='177_3')return link('a177','Giulio')+' and '+link('a180','Domenico Campagnola')
 if(!w.contributors)return link('a'+w.a,label(w))
 const parts=w.contributors.map(([aid,role])=>link(aid,entry(aid).title+' · '+role))
 if(w.captionMaker)parts.unshift(htmlText(w.captionMaker))
 return parts.join(' / ')
}
function figure(id,compact=false){
 if(!inPeriod(W[id]))return ''
 if(W[id].external){
 const w=W[id], guidance=heritageGuidance.get(id)
 const terms=guidance?heritageNotice(true)+' · '+sourceLink(guidance[1],guidance[0]+' image permissions'):''
 return `<figure class="plate"><a class="viewWork" href="${w.rights}" target="_blank" rel="noopener">${sourceCard(id,compact)}${compact===true?'Open image at source':'View '+w.title+' at source'} ↗</a><figcaption>${link(id,compact===true?w.title+' ↗':'Object record · '+w.title)}<br>${figureCredit(w)}</figcaption><aside class="credit">${w.sourceNote||'Images remain with the credited source. Open the view in a new tab to compare.'}${terms}</aside>${recordFor(id,compact===true)}</figure>`
 }
 let [width,height]=W[id].size||artworkSize[id], w=W[id]
 return `<figure class="plate"><div>${img(id).replace('loading="lazy"',`width="${width}" height="${height}" loading="eager"`).replace('<img','<img tabindex="0" role="button" onkeydown="if(event.key===\'Enter\')this.click()" onclick="show(\''+id+'\')"')}</div><figcaption>${route===id?w.title:link(id,w.title+' →')} · ${objectFiles[id]?.[0]||"c. "+w.year}<br>${figureCredit(w)}</figcaption><aside class="credit">${reproductionCredit(id)}</aside>${recordFor(id,compact===true)}</figure>`
}
function show(id){
 if(!W[id]||W[id].external)return
 const blind=main.querySelector('.coursePair .blind img[src="'+(W[id].path||id+'.webp')+'"]')
 PictureViewer.works([id],blind?.alt)
}

let filter='All entries',records=[],positions={},store={}
try{store=JSON.parse(localStorage.looking1||'{}')}catch{}
function save(id,key,value){store[id]={...store[id],[key]:value};try{localStorage.looking1=JSON.stringify(store)}catch{ReadingRoom.unavailable()}if(key==='Favourite')ReadingRoom.sync(id)}
function home(){
 if(route==='timeline'&&history.state?.timelineFilter)filter=history.state.timelineFilter
 main.innerHTML=`<div class="hero"><small>Western European art · <span>1250–${lastYear}</span></small><h1>The History<br><i>of Looking</i></h1><p>A free illustrated guide. Spend two minutes with one picture or follow a theme across centuries.</p><a class="row" href="#timeline"><span class="down">↓</span> Explore the timeline</a><a class="caption" href="#17_12">Sandro Botticelli, Primavera · ${W['17_12'].displayYear} →</a></div><div class="bar"><strong>1250</strong><input type="range" min="1250" max="${lastYear}" value="1250" aria-label="Jump to year" oninput="jump(+this.value)"><span>${lastYear} &nbsp; |</span><select aria-label="Entry type" onchange="filter=this.value;events();$('.bar').scrollIntoView()">${options(['All entries','Artist','Movement','Technique','History','Work'],filter)}</select><select aria-label="Jump to period" onchange="jump(+this.value);this.selectedIndex=0"><option disabled selected>Jump to</option>${options([1250,1300,1350,1400,1425,1450,1475,1500,1510,1520,1527,1540,1550,1560,1576,1600])}</select></div><section class="events"></section>`
 if(route==='timeline'){
   $('.hero').outerHTML='<section class="timelineIntro"><h1>Timeline</h1><p>Choose a year or a period. Select “Work” to follow individual pictures through time.</p><div class="browseLinks">'+[1250,1300,1400,1500,1600].map(y=>`<button onclick="jump(${y})">${y}</button>`).join('')+'</div></section>'
   events()
 }else{
   $('.bar').remove()
   $('.hero').insertAdjacentHTML('afterend','<a href="pilot/italy.html" style="display:block;padding:1.1rem 5%;text-align:center;background:#f3ecdf;color:#653420;font:1.15rem/1.45 Georgia,serif;text-decoration:underline;text-underline-offset:4px">Italy, 1600–1650 · Twelve painters in Italy →</a>')
   $('.events').remove()
 }
}
function events(){
 history.replaceState({...history.state,timelineFilter:filter},'')
 let list=filter==='Work'?works.slice().sort(byDate):topics.filter(o=>filter==='All entries'||o.kind===filter)
 $('.events').innerHTML=list.map(o=>`<div class="event" data-y="${o.year}"><div class="year${o.displayYear&&String(o.displayYear).length>4?' qualified':''}">${o.displayYear||o.year}</div><a href="#${o.id}">${img(o.im||o.id)}</a><div><small>${label(o)}${o.city?' &nbsp; / &nbsp; '+o.city:''}</small><h2>${link(o.id)}</h2>${o.kind?(o.p?'<p>'+o.p+'</p>':''):'<p>'+htmlText(objectFiles[o.id]?.[2]||'')+'</p>'}<a class="more" href="#${o.id}">Explore ${o.keys?'artist':(o.kind||'work').toLowerCase()} →</a></div></div>`).join('')
 records=[...document.querySelectorAll('.event')];scrollYear()
}
function jump(y){let e=records.find(x=>+x.dataset.y>=y)||records.at(-1);e.scrollIntoView();scrollYear()}
function scrollYear(){if(!records.length)return
 // The entries are ordered vertically. Avoid measuring hundreds on each scroll.
 let lo=0,hi=records.length
 const line=Math.min(150,innerHeight*.42)
 while(lo<hi){
   const mid=(lo+hi)>>1
   if(records[mid].getBoundingClientRect().top<line)lo=mid+1
   else hi=mid
 }
 let item=records[Math.max(0,lo-1)]
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)item=records.at(-1)
 $('.bar strong').textContent=$('.bar input').value=item.dataset.y}
addEventListener('scroll',scrollYear,{passive:true})
function notebook(id){
 let buttons=['Favourite','Studied','Seen in person'].map(k=>`<button data-mark="${k}" data-entry="${id}" class="${store[id]?.[k]?'solid':''}" onclick="save('${id}','${k}',this.classList.toggle('solid'))">${k}</button>`).join('')
 return `<details><summary>Notes &amp; bookmarks</summary><div class="row">${buttons}</div><textarea aria-label="Private note" placeholder="What did you notice?" oninput="save('${id}','note',this.value)"></textarea><div id="status" class="hint">Saved automatically in this browser on this device.</div></details>`
}
const essays=library.chapters, connections=library.ties.filter(c=>[...c.ids,...(c.pics||[])].every(id=>!unpublished.has(id)))
for(const tie of ConnectionPaths.reviewed.keys())if(!connections.includes(tie))ConnectionPaths.reviewed.delete(tie)
// Leave paragraph offsets intact for the on-demand chapter loader.
for(const id of unpublished)delete readingFiles.chapters[id]
for(const a of publishedArtists)if(a.ev)a.ev=a.ev.filter(([date])=>+(String(date).match(/\d{4}/)?.[0]||0)<=1600)
A[129].r='The kneeling figures in this drawing from Van Orley’s circle turn towards the child. How would the procession change direction if a weaver reversed the design?'
function periodEssay(key){
 const e=essays[key]
 let omit=false
 const lines=e.lines.filter(line=>{
  if(line.startsWith('#'))omit=key==='a35'&&line.startsWith('#Beyond 1600')||key==='a129'&&['#A calendar at walking pace','#Who made the pair?','#A park almost sixty metres long'].includes(line)
  if(key==='a35'&&['#A reputation made in company','#A career on the move'].includes(line))omit=true
  return !omit&&!(/^[!~]/.test(line)&&line.slice(1).split('/').some(id=>unpublished.has(id)))
 })
 return {...e,lines}
}
const subjects={t0:[0,1,3,6],t2:[0,1,2],t3:[1,3,4,5],t5:[0,1,2,4,5],t8:[3,6,11,15],t10:[7,8,9,10,11,14,15,16,17,22],t13:[12,13,19,20,21,47,49,144,146],t18:[18,16,15],...library.subjects}
const aliases={Cimabue:0,Duccio:1,Giotto:2,'Simone Martini':3,'Ambrogio Lorenzetti':4,'Pietro Lorenzetti':5,Sluter:6,Brunelleschi:7,Ghiberti:8,Donatello:9,Masaccio:10,'Fra Angelico':11,Angelico:11,'Jan van Eyck':12,'Rogier van der Weyden':13,Rogier:13,'Piero della Francesca':14,'Paolo Uccello':15,Uccello:15,Mantegna:16,Botticelli:17,'Giovanni Bellini':18,Memling:19,'Hugo van der Goes':20,Bosch:21,Leonardo:22}
A.forEach((a,i)=>aliases[a.title]=i)
Object.assign(aliases,{Verrocchio:23,Perugino:24,'Pietro Vannucci':24,Ghirlandaio:25,Bramante:26,'Michelangelo Buonarroti':27,'Raffaello Sanzio':28})
Object.assign(aliases,{"Giorgione":29,"Titian":30,"Sebastiano del Piombo":31,"Lorenzo Lotto":32,"Tintoretto":33,"Paolo Veronese":34,"Veronese":34,"Lotto":32,"Jacopo Robusti":33,"Tiziano Vecellio":30,"Sebastiano Luciani":31})
for(const name of Object.keys(aliases))if(aliases[name]>=23)delete library.people[name]
const people=library.people
// Match the whole name before considering an artist's shorter alias. A namesake
// must not consume the first link to the actual artist later in the essay.
aliases['Michelangelo Merisi']=35
const namesakes=new Set([
 'Leonardo di Mazzeo','Leonardo Bruni','Leonardo di ser Giovanni','Leonardo Loredan',
 'Leonardo Tomeo','Leonardo Buonafede','Vittorio Ghiberti','Cione Ghiberti',
 'Ridolfo del Ghirlandaio','Agostino di Duccio','angel Raphael','archangel Raphael',
 'Angel Raphael','Archangel Raphael','Raphael Sadeler'
])
const namePattern=new RegExp('\\b('+[...namesakes,...Object.keys(aliases),...Object.keys(people)].sort((a,b)=>b.length-a.length).join('|')+')(?![\\p{L}])','gu')
function outside(url,title){return `<a href="${url}" target="_blank" rel="noopener">${title} ↗</a>`}
function annotate(s,id,seen=new Set(),section){
 return s.replace(namePattern,name=>{
  if(namesakes.has(name))return name
  // Jan Sadeler's brother and, in Michelangelo's opening section, his nephew.
  if(id==='a353'&&name==='Raphael'||id==='a27'&&section===1&&name==='Leonardo')return name
  let dest=people[name]||'a'+aliases[name]
  if(dest===id||seen.has(dest))return name
  seen.add(dest)
  return people[name]?outside(dest,name):link(dest,name)
 })
}
function tiesFor(id){return connections.filter(c=>c.ids.includes(id))}
function relatedTo(o){
 let ids=subjects[o.id]?.map(i=>'a'+i)||Object.keys(subjects).filter(k=>subjects[k].includes(A.indexOf(o)))
 return ids.map(entry).filter(Boolean)
}
function references(o){
 let ids=essays[o.id].refs
 return '<div class="bibliog"><small>Sources &amp; further reading</small><ul>'+ids.map(key=>{
 let [title,url]=library.sources[key]
 let host=new URL(url).hostname.replace('www.','')
 return '<li>'+outside(url,title.replace(/^Smarthistory – /,'').replace(/ \| (National Gallery.*|Glossary.*|Uffizi.*|Past exhibitions.*|Gallerie.*)$/,'').replace(' - The Metropolitan Museum of Art','').replaceAll('&','&amp;').replaceAll('<','&lt;'))+' <span class="hint">'+host+'</span></li>'
 }).join('')+'</ul></div>'
}
function thread(c,id){
 let pair=c.ids.filter(x=>x!==id).map(x=>link(x)).join(' &amp; ')
 return `<div class="thread"${id?"":' role="listitem"'}><small>${c.type}</small><h3>${pair}</h3><p>${c.text}</p>${ConnectionPaths.note(c)}${c.pics?`<a class="more" href="#compare/${c.pics.join('/')}">Compare the works →</a>`:''}</div>`
}
function connectionsPage(focus){
 main.innerHTML=`<section class="reading"><small>People &amp; patronage</small><h1>How artists were connected</h1><p class="lead">Follow a commission, an apprenticeship or a family tie. The comparisons suggest things to look for where a meeting between artists is uncertain.</p><div class="row"><input type="search" id="person" aria-label="Search connections" placeholder="Try Rolin or Medici" oninput="filterTies()"><select id="tieType" aria-label="Connection type" onchange="filterTies()">${options(['All connections','Training and collaboration','Patrons and courts','Family','Influence and comparison'])}</select><span id="total"></span></div><div id="threads" class="threads"></div></section>`
 ConnectionPaths.mount(focus)
 filterTies()
}
function filterTies(){
 let val=norm($('#person').value),idx=$('#tieType').selectedIndex
 let found=connections.filter(c=>(!idx||idx===c.group)&&norm(c.ids.map(x=>entry(x).title).join(' ')+' '+c.type+' '+c.text).includes(val))
 found=ConnectionPaths.filter(found)
 $('#threads').innerHTML=found.map(c=>thread(c)).join('')||'No matches. Clear the filters or try another surname.'
 $('#total').textContent=found.length+(found.length===1?' connection':' connections')
}
function essayLinks(o){
 if(!essays[o.id])return ''
 const jump=(cls,title)=>`<button onclick="(document.querySelector('.${cls}')||document.querySelector('.reading')).scrollIntoView()">${title} ↓</button>`
 return `<div class="row essayActions">${jump('reading','Read the essay')}${lookingGuides[o.id]?jump('guided','Guided looking'):''}${o.veneto?jump('selected-heading',catalogueHeading(o)):o.keys?jump('archive','More artworks'):''}${o.keys&&(!o.veneto||essays[o.id]?.shop)?jump('workshop','Training &amp; connections'):''}${jump('bibliog','Sources')}${link('connections','All connections →')}</div>`
}
function readPart(i){
 const h=document.getElementById('part-'+i)
 const study=h?.closest('details.optionalReading')
 if(study)study.open=true
 if(h){
   const tools=h.closest('.reading')?.querySelector('.readerTools')
   if(tools)h.style.scrollMarginTop=(tools.offsetHeight+16)+'px'
   h.focus({preventScroll:true})
   h.scrollIntoView({block:'start'})
 }
}
function essayRoute(id){
 const [route,name,title]=[[['t25','t26'],'Venice','Venice and the Veneto'],[['t23','t24'],'Renaissance','Florence, Milan and Rome'],[library.debates,'Interpretation','Competing interpretations'],[library.looking,'Looking','Time and space'],[library.techniques,'Workshop','In the workshop']].find(([ids])=>ids?.includes(id))||[[]]
 const i=route.indexOf(id)
 if(i<0)return ''
 return `<div role="navigation" aria-label="${name} essays"><small>${title} · Essay ${i+1} of ${route.length}</small><div class="row">${i?link(route[i-1],'← '+entry(route[i-1]).title):''}${i+1<route.length?link(route[i+1],'Next · '+entry(route[i+1]).title+' →'):link('ideas','Explore all ideas →')}</div></div>`
}
// Match a distinctive phrase in the passage so a new opening or a reordered
// chapter keeps its evidence beside the claim.
const evidenceNotes={
 "a7": [
  [
   "By the time Filippo was old enough",
   "The span of the dome",
   "The Opera gives 45.5 metres for the interior diameter and 55 for the exterior. The smaller number describes the gap the builders had to bridge.",
   [
    0,
    "Opera del Duomo · Dome, opening description"
   ]
  ],
  [
   "reversing the hoist without turning the oxen round",
   "How the hoist reversed",
   "The Vinci museum explains how changing the gearing reversed the winch while the oxen stayed yoked.",
   [
    1,
    "Museo Leonardiano · Three-speed winch, screw and gearing"
   ],
   [
    0,
    "Opera del Duomo · Construction dates and brickwork"
   ]
  ]
 ],
 "a8": [
  [
   "Twenty-eight compartments",
   "Two commissions, two kinds of evidence",
   "The museum in Florence counts the panels in the first set of doors. The casting evidence in Chicago concerns the later set. The traces left by cut channels survive whichever method produced the wax model.",
   [
    2,
    "Opera del Duomo · North Doors, competition and format"
   ],
   [
    3,
    "Art Institute of Chicago · Gates of Paradise, lost-wax casting"
   ]
  ]
 ],
 "a172": [
  [
   "The words of Psalm 150",
   "The inscription and the organ",
   "The cathedral museum identifies the complete Latin psalm and describes the organ and singers on the north-east side of the crossing. The comparison with the rhythm of the columns is this essay’s reading.",
   [
    4,
    "Opera del Duomo · Cantoria, first two paragraphs"
   ]
  ]
 ],
 "a173": [
  [
   "He had been born in Florence",
   "The family and the workshop",
   "Gentilini reconstructs the household in the opening paragraphs. Search for Via Guelfa for the purchase and apprese for the account of Andrea’s training with Luca.",
   [
    5,
    "Giancarlo Gentilini · Della Robbia, Andrea, DBI 37 (1989)"
   ]
  ],
  [
   "roundels of swaddled children in 1487",
   "When did the children arrive?",
   "The conservators date the commission to 1487. Gentilini goes further. In the paragraph beginning “Per lo spedale degli Innocenti” he dates installation in the existing openings to August that year.",
   [
    6,
    "Opificio delle Pietre Dure · Tondi con putti, opening account"
   ],
   [
    5,
    "Gentilini · Della Robbia, Andrea, paragraph on the Innocenti"
   ]
  ],
  [
   "The workshop began with discs",
   "What the kiln left behind",
   "In Tecnica esecutiva the conservators describe the matching patches of glaze. Firing the pieces on edge is their reconstruction. The closing account records where the ten original roundels went after treatment.",
   [
    6,
    "Opificio delle Pietre Dure · Technique and reinstallation"
   ]
  ]
 ]
}
const evidenceLinks=[
 "https://duomo.firenze.it/en/discover/dome",
 "https://museoleonardiano.it/en/opera/three-speed-winch/",
 "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero",
 "https://archive.artic.edu/ghiberti/themes.html",
 "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie/8629/luca-della-robbia-cantoria",
 "https://www.treccani.it/enciclopedia/andrea-della-robbia_%28Dizionario-Biografico%29/",
 "https://opificiodellepietredure.cultura.gov.it/attivita/andrea-della-robbia-tondi-con-putti-1487-ospedale-degli-innocenti-firenze/"
]
function passageEvidence(id,line){
 const note=evidenceNotes[id]?.find(([phrase])=>line.includes(phrase))
 if(!note||essays[id].lines.filter(s=>s.includes(note[0])).length!==1)return ''
 const [,title,body,...sources]=note
 return '<details class="auditNote"><summary>Sources · '+title+'</summary><p>'+body+'</p>'+sources.map(([key,label])=>'<div class="reading-link">'+outside(evidenceLinks[key],label)+'</div>').join('')+'</details>'
}
function chapters(o){
 let e=periodEssay(o.id), headings=e.lines.filter(s=>s.startsWith('#')), seen=new Set(), figures=[],html='',parts=[]
 function flush(){if(html){parts.push(`<div class="passage"><div>${html}</div><aside>${figures.join('')}</aside></div>`);html='';figures=[]}}
 for(let line of e.lines){
  if(line.startsWith('#')){flush();html='<h2 tabindex="-1" id="part-'+parts.length+'">'+line.slice(1)+'</h2>'}
  else if(line==='%')html+=guidedLooking(o.id)
  else if(line.startsWith('!'))figures.push(figure(line.slice(1)))
  else if(line.startsWith('^')){
   let [title,url]=library.sources[line.slice(1)]
   html+='<div class="reading-link">'+outside(url,title)+'</div>'
  }else if(line.startsWith('~')){
   let [l,r]=line.slice(1).split('/')
   html+='<div class="reading-link">'+link('compare/'+l+'/'+r,'Compare '+W[l].title+' with '+W[r].title+' →')+'</div>'
  }else html+='<p>'+annotate(OptionalReading.prose(o.id,line),o.id,seen,parts.length+1)+'</p>'+passageEvidence(o.id,line)
 }
 flush()
 let ties=tiesFor(o.id)
 let contents=headings.length>=5?`<details class="essay-list"><summary>In this essay · ${headings.length} sections</summary><ol>${headings.map((h,i)=>`<li><button onclick="readPart(${i})">${h.slice(1)}</button></li>`).join('')}</ol></details>`:''
 return `<div class="reading">${essayOpening(o.id)}${contents}${parts.join('')}${e.shop?`<div class="workshop"><small>Training, colleagues &amp; successors</small><p>${annotate(e.shop,o.id)}</p></div>`:''}
 ${ties.length?`<h2>People &amp; patronage</h2><div class="threads">${ties.map(c=>thread(c,o.id)).join('')}</div>`:''}
 <a class="more" href="#connections">Browse all artist connections →</a>
 ${essayRoute(o.id)}${references(o)}</div><h2>${o.keys?'Movements and history to explore':'Artists to explore'}</h2>${grid(relatedTo(o))}`
}
for(let o of topics){
 if(!essays[o.id])continue;let e=periodEssay(o.id)
 o.extra=[...(o.aliases?[o.aliases]:[]),...e.lines,e.shop,...tiesFor(o.id).map(c=>c.type+' '+c.text+' '+c.ids.map(i=>entry(i).title).join(' ')),...relatedTo(o).map(x=>x.title)].join(' ')
}

const checkedPassages={

 "t0": [
  "476–480",
  "Who paid for the glass?",
  "At Chartres the shoemakers at work below the Good Samaritan belong to window 44. Their presence gives the trade a place in the story of charity. Does it follow that the shoemakers paid for the glass together? Williams questions that assumption. We would need to know who ordered the work, what was promised and how the money changed hands.",
  [
   "https://www.therosewindow.com/pilot/Chartres/donors.htm",
   "The Rose Window · Chartres, window 44"
  ],
  [
   "https://press.uchicago.edu/ucp/books/book/chicago/B/bo3634804.html",
   "Jane Welch Williams · Bread, Wine, and Money, publisher’s synopsis"
  ]
 ],
 "t4": [
  "481–485",
  "Two different maps of a wall",
  "A sinopia records decisions about the design on the rough arriccio. The edges of successive patches of intonaco can preserve a different sequence, the order in which fresh plaster went on. Follow a contour across a join. The line can continue where the day’s work stopped.",
  [
   "https://www.museobenozzogozzoli.it/en/discover-benozzo-and-his-museum/benozzo-artistic-techniques/fresco/",
   "Museo Benozzo Gozzoli · fresco, stages of preparation"
  ],
  [
   "https://www.nationalgallery.org.uk/paintings/glossary/fresco",
   "National Gallery · Fresco, giornata and dry additions"
  ]
 ],
 "t8": [
  "486–490",
  "A badge changes company",
  "Close the Wilton Diptych and the white hart rests alone. Open it and count the eleven angels, then look just below their shoulders. To us, the repetition of Richard’s badge makes heaven look startlingly like a royal household.",
  [
   "https://www.nationalgallery.org.uk/paintings/catalogues/national-gallery-2024/the-wilton-diptych",
   "National Gallery · The Wilton Diptych, exterior and badges"
  ]
 ],
 "t12": [
  "491–495",
  "Which doors did you see?",
  "Six of the ten narrative panels came loose in the flood of 1966. A copy took the place of the doors in 1990. A photograph taken at the Baptistery today is good evidence for the height at which a visitor encounters Abraham. For the worked surface of the bronze, turn to the museum’s original.",
  [
   "https://duomo.firenze.it/en/opera-magazine/post/4434/ghiberti-s-golden-door-one-of-the-greatest-masterpieces-from-the-renaissance",
   "Opera del Duomo · flood and replacement"
  ],
  [
   "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8622/lorenzo-ghiberti-porta-del-paradiso-del-battistero-1425-1452",
   "Opera del Duomo · Gates of Paradise, 1425–52"
  ]
 ],
 "t26": [
  "496–500",
  "A picture in a collection",
  "When Marcantonio Michiel recorded the Tempest in 1530, Gabriele Vendramin owned it. The gap between that sighting and the making of the picture leaves room for a purchase or gift. Compare the Louvre’s evidence for where the Wedding at Cana was meant to hang. In a refectory, who would be looking up from one meal at another?",
  [
   "https://www.gallerieaccademia.it/opera/la-tempesta/",
   "Gallerie dell’Accademia · La tempesta, opening and Vendramin"
  ],
  [
   "https://collections.louvre.fr/en/ark:/53355/cl010064382",
   "Louvre · Les Noces de Cana, historique"
  ],
  [
   "https://www.scuolagrandesanrocco.org/en/tintoretto/sala-dellalbergo/",
   "Scuola Grande di San Rocco · the ceiling competition"
  ]
 ]
,
 "t13": [
  "251–255",
  "A date borrowed from a copy",
  "The museum in Leuven gives the Edelheere Triptych a date of 1443 in its catalogue fields and says “circa 1443” in the description. The copy tells us that the composition of Rogier’s Descent from the Cross was already available to another painter by about then. How much earlier could he have devised it?",
  [
   "https://vlaamseprimitieven.vlaamsekunstcollectie.be/en/collection/edelheere-triptych/",
   "M Leuven · Edelheere Triptych, S/85/V"
  ],
  [
   "https://canon.codart.nl/artwork/descent-from-the-cross/",
   "Stephan Kemperdick · Descent from the Cross"
  ]
 ],
 "t14": [
  "256–260",
  "What was behind the red hood?",
  "Take Van Eyck’s Portrait of a Man (1433). Try drawing the outline of the sitter’s hood on blue paper. The National Gallery identifies the former colour of the background and considers the black almost certainly a later addition. How sharply does the red turn at the edge now?",
  [
   "https://www.nationalgallery.org.uk/paintings/jan-van-eyck-portrait-of-a-man-self-portrait",
   "National Gallery · NG222, changes in colour"
  ]
 ],
 "t16": [
  "261–265",
  "Where a publisher signed",
  "Look for the name Casper at the lower left of the woodcut of Saint Florian. The Met identifies him as both woodcutter and publisher. The book cover tells us something quite different about the sheet’s history. It gives us one place where a reader actually encountered Florian.",
  [
   "https://www.metmuseum.org/art/collection/search/337951",
   "The Met · Saint Florian, signature and mounting"
  ]
 ],
 "t31": [
  "266–270",
  "Reading a channel",
  "A beacon on a chart and a pilot on board offered different kinds of help. Bruges paid pilots and in 1456 installed a signalling system. The guild deans had asked for better navigation in 1436. What evidence would connect a particular request to the later expenditure?",
  [
   "https://www.cambridge.org/core/journals/urban-history/article/so-one-would-notice-the-good-navigability-economic-decline-and-the-cartographic-conception-of-urban-space-in-late-fifteenth-and-sixteenthcentury-bruges/9F1DF5482E5B8F9E0B6190BCA4ABD27F",
   "Dewilde and colleagues · the Zwin, notes 8 and 17"
  ]
 ],
 "t59": [
  "271–275",
  "Counting an edition",
  "The Library of Congress estimates about 180 copies of the Gutenberg Bible, 145 on paper. Subtracting gives a useful estimate for vellum copies. Why should the result keep the word “about”?",
  [
   "https://loc.gov/exhibits/bibles/interactives/gutenberg/index.html",
   "Library of Congress · Gutenberg Bible, production"
  ],
  [
   "https://www.metmuseum.org/art/collection/search/369268",
   "The Met · German Nuremberg Chronicle, publication details"
  ]
 ],
 "a147": [
  "276–280",
  "Two jobs in one manuscript",
  "The British Library separates the 1517 commission to replace missing text from the work on miniatures in 1519–21. Gerard then hired a scribe himself. If a payment names a painter, how much writing might still lie behind the sum?",
  [
   "https://searcharchives.bl.uk/catalog/032-002025331",
   "British Library · Add MS 34294, replacement leaves"
  ],
  [
   "https://britishartstudies.ac.uk/issues/17/portrait-of-an-unknown-lady",
   "Polly Saltmarsh · Ghent and the court, notes 30–31"
  ]
 ],
 "a148": [
  "281–285",
  "A painter with barley to export",
  "The licences for 1531 and 1532 tell us what Lucas had permission to export. To calculate a profit on those 400 quarters in either year, we would first need to know how much actually left port.",
  [
   "https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/580695848",
   "Susan Foister · Lucas Horenbout, export licences (access may vary)"
  ],
  [
   "https://www.rct.uk/collection/420019/henry-fitzroy-duke-of-richmond-and-somerset-1519-1536",
   "Royal Collection · Henry FitzRoy, titles and family"
  ]
 ],
 "a149": [
  "286–290",
  "A gift with two recipients",
  "John Parker and his wife Susanna appear together in the record of royal gifts. Compare the black satin Princess Mary gave Susanna in 1544. Which record would be easier to find if you began your search with her husband’s name?",
  [
   "https://britishartstudies.ac.uk/issues/17/portrait-of-an-unknown-lady",
   "Polly Saltmarsh · New Year gifts and household service"
  ],
  [
   "https://academic.oup.com/oxford-dictionary-of-national-biography/reference/63486/reference-article-abstract/580693340",
   "Oxford Dictionary of National Biography · Gerard’s family (access may vary)"
  ]
 ],
 "a151": [
  "291–295",
  "Counting the months",
  "Hilliard enrolled as an apprentice on 13 November 1562. He gained his freedom of the Goldsmiths’ Company on 29 July 1569, less than seven years later. Edward Town’s discussion starts with that awkward interval. What evidence could tell us when training began if enrolment recorded a later stage?",
  [
   "https://britishartstudies.ac.uk/issues/17/hilliard-and-the-painters-of-1560s-london/",
   "Edward Town · enrolment and freedom of the company"
  ],
  [
   "https://www.vam.ac.uk/articles/nicholas-hilliard-an-introduction",
   "V&A · Exeter and the French court"
  ]
 ],
 "a152": [
  "296–300",
  "The setting travels",
  "In Young Man Seated under a Tree, follow the path towards the figures in the garden. The Royal Collection traces the setting to a pattern book published in 1568. That link is strong enough to question the old identification of a particular English garden. The sitter remains elusive.",
  [
   "https://artsandculture.google.com/asset/KAHUsW9tQO3WpQ",
   "Royal Collection · the proposed Sidney identification"
  ],
  [
   "https://www.nelson-atkins.org/starr/contents/Volume-4/biographies/",
   "Nelson-Atkins · Starr biographies, Isaac Oliver"
  ]
 ],
 "12_1": [
  "326–330",
  "A visitor above the glass",
  "Read the final words of the inscription before deciding whether the painter is one of the two small figures in the glass. The date is plain. The National Gallery leaves the identity of the visitors open.",
  [
   "https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait",
   "National Gallery · NG186, signature and dimensions"
  ],["https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait","Campbell · changes to the feet and gaze, figs. 12–13"]
 ],
 "17_13": [
  "331–335",
  "A cloak at the water’s edge",
  "The title puts birth into our minds. Follow the woman reaching out with the flowered cloak and the event shifts forward in time. The Uffizi describes an arrival on land and leaves more than one possibility for the woman’s identity.",
  [
   "https://www.uffizi.it/en/artworks/birth-of-venus",
   "Uffizi · arrival on Cyprus"
  ]
 ],
 "22_10": [
  "336–340",
  "Two supports in one entry",
  "The Louvre gives both the material a visitor would find today and the support the paint originally rested on. An inventory sorted by canvas alone would put this picture in surprising company. Look for “transposition” under technique.",
  [
   "https://collections.louvre.fr/en/ark%3A/53355/cl010062373",
   "Louvre · INV 777, technique and dimensions"
  ]
 ],
 "28_1": [
  "341–345",
  "A room that changed its name",
  "Try placing the philosophers in the working library of Julius II. Then imagine them above a meeting of the papal court that later gave the room its name. Which details would each group of occupants have reason to notice?",
  [
   "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/stanza-della-segnatura.html",
   "Vatican Museums · original function and later court"
  ],
  [
   "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/scuola-di-atene.html",
   "Vatican Museums · School of Athens"
  ]
 ],
 "30_9": [
  "346–350",
  "Three dates in a journey",
  "Lomazzo recorded the picture in Ferrara in 1584. It went to Rome in 1598 and the National Gallery bought it in 1826. The first date establishes where a writer placed the work. The other two identify changes in its history.",
  [
   "https://www.nationalgallery.org.uk/paintings/titian-bacchus-and-ariadne",
   "National Gallery · NG35, provenance and acquisition"
  ]
 ],
 "t11": [
  "376–380",
  "What happened in 1952?",
  "Santa Maria Novella dates the discovery of the skeleton to the restoration of 1952. Francesca Interguglielmi gives two dates. She places the discovery under Ugo Procacci in 1951 and the return of the fresco to its original wall in 1952. Both accounts allow us to date the reunited display.",
  [
   "https://www.finestresullarte.info/en/works-and-artists/a-new-painting-masaccio-s-trinity",
   "Francesca Interguglielmi · A new painting, 5 May 2023"
  ],
  [
   "https://www.smn.it/it/opere/la-trinita-del-masaccio/",
   "Santa Maria Novella · Italian restoration account"
  ],
  [
   "https://www.smn.it/en/artworks/masaccios-holy-trinity/",
   "Santa Maria Novella · English account"
  ]
 ],
 "t18": [
  "381–385",
  "From a relic to a procession",
  "In 1369 the Scuola Grande di San Giovanni Evangelista received a relic of the True Cross. Gentile Bellini dated his Procession in Piazza San Marco in 1496, 127 years later. The Accademia records the gift in its entry for another picture in the cycle, Carpaccio’s miracle at the Rialto. What did the confraternity choose to remember?",
  [
   "https://www.gallerieaccademia.it/opera/processione-in-piazza-san-marco/",
   "Accademia · Processione, cat. 567"
  ],
  [
   "https://www.gallerieaccademia.it/opera/miracolo-della-reliquia-della-croce-al-ponte-di-rialto/",
   "Accademia · the relic and the confraternity"
  ],
  [
   "https://smarthistory.org/renaissance-patrons/",
   "Smarthistory · the Scuola as patron"
  ]
 ],
 "t20": [
  "386–390",
  "How many faces?",
  "Nine faces in seven pictures give two ways to count the material in the study by de Viguerie and colleagues. Two faces on one panel may share a history of storage and treatment. How would that affect a comparison of paint thickness?",
  [
   "https://onlinelibrary.wiley.com/doi/10.1002/anie.201001116",
   "De Viguerie and colleagues · 2010 paper, DOI and publication details"
  ],
  [
   "https://www.sciencedaily.com/releases/2010/07/100715090917.htm",
   "CNRS · research summary, sample and methods"
  ],
  [
   "https://www.nationalgallery.org.uk/exhibitions/past/leonardo-experience-a-masterpiece/unlocking-leonardo",
   "National Gallery · imaging the London panel"
  ]
 ],
 "t24": [
  "391–395",
  "Who fired the shot?",
  "Bourbon’s death early in the assault and Cellini’s claim to have fired the shot require separate judgements. Read the qualification in Smarthistory’s account of the white cloak. What could a witness on the wall have recognised at that distance?",
  [
   "https://smarthistory.org/sack-of-rome/",
   "Smarthistory · the assault of 6 May"
  ],
  [
   "https://www.vatican.va/content/benedict-xvi/en/homilies/2006/documents/hf_ben-xvi_hom_20060506_swiss-guard.html",
   "Vatican · commemoration of the Swiss Guard, 2006"
  ]
 ],
 "t28": [
  "396–400",
  "The dog and the missing conversation",
  "Kaplan points out that no transcript survives of the prior’s conversation with the inquisitors. We can follow the proposal about Mary Magdalene back through Veronese’s answer. How would you cite it without putting words into the mouth of a particular judge?",
  [
   "https://warwick.ac.uk/fac/arts/ren/jhu/summerschool2019/reading/day_2-paul_kaplan_veronese_and_the_inquisition._the_geopolitcal_context.pdf",
   "Paul Kaplan · PDF pp. 4 and 13"
  ],
  [
   "https://history.hanover.edu/texts/trent/CT25IM.html",
   "Council of Trent · Session XXV, unusual images"
  ]
 ],
 "a156": [
  "401–405",
  "Who sat against the carving?",
  "A substantial part of Berruguete’s work for Toledo Cathedral was made for the backs of choir seats. Consider how a standing procession and a seated chapter would see different amounts of that carving. The National Gallery of Art’s account identifies Tavera as a major patron.",
  [
   "https://www.nga.gov/press/alonso-berruguetes-expressive-renaissance-sculptures-focus-first-major-exhibition-outside-spain",
   "National Gallery of Art · San Benito and the Toledo commissions"
  ]
 ],
 "a157": [
  "406–410",
  "Already a master",
  "The Washington biography records Domenikos as a master in Candia in 1566. The Athens catalogue cites a document using the title in 1563. Both dates come before his documented presence in Venice. Neither gives us the day he qualified.",
  [
   "https://www.nationalgallery.gr/wp-content/uploads/2021/10/theotokopoulos_both.pdf#page=8",
   "National Gallery, Athens · exhibition catalogue, PDF p. 8"
  ],
  [
   "https://www.nga.gov/artists/1356-el-greco",
   "National Gallery of Art · Crete and Rome"
  ]
 ],
 "a158": [
  "411–415",
  "What an allowance records",
  "The increase in Gonçalves’s allowance in 1452 tells us something about his place at court. For a payment tied to a particular altarpiece, turn to the receipt for Sintra in 1470. It also tells us what title the painter could use by then.",
  [
   "https://www.infopedia.pt/artigos/%24nuno-goncalves",
   "Porto Editora · tença and carta de quitação"
  ]
 ],
 "a159": [
  "416–420",
  "A name that falls short",
  "Banco de España places Berruguete in Urbino with Justus of Ghent. The Palencia dictionary gives the words Perus Spagnuolus and the date 15 April 1477. Try constructing the strongest case for the identification without quietly supplying a surname to that document.",
  [
   "https://coleccion.bde.es/wca/en/secciones/coleccion/artistas/pedro-berruguete-136.html",
   "Banco de España · Urbino"
  ],
  [
   "https://biografias.tellotellez.com/biografias/berruguete-pedro/",
   "Diccionario Biográfico de la Cultura Palentina · the disputed identification"
  ]
 ],
 "a160": [
  "421–425",
  "The dates of a commission",
  "Juni’s will puts the commission for the Burial of Christ in place by 1540. The museum gives 1541–44 for the work. A sculptor could be bound to deliver a group before he made the first cut. Which date would you put on a label?",
  [
   "https://www.realacademiaconcepcion.net/index_files/publicaciones/ConocerValladolidII.pdf#page=114",
   "M.ª Antonia Fernández del Hoyo · El escultor Juan de Juni, pp. 112–14"
  ],
  [
   "https://artsandculture.google.com/asset/the-burial-of-christ-juan-de-juni/5wEXlcuoh6tZfg?hl=en",
   "Museo Nacional de Escultura · Burial of Christ"
  ]
 ],
 "t1": [
  "126–130",
  "A ray changes course",
  "In the Pentecost (plate 10), follow the ray that skirts an apostle’s face. The photograph lets us trace a decision about placement. To establish what the ray was made of, Billinge and Gordon needed a sample and X-ray analysis.",
  [
   "https://www.nationalgallery.org.uk/media/15530/billinge_gordon2008.pdf#page=4",
   "Billinge and Gordon · pp. 76–77 and note 17"
  ]
 ],
 "t2": [
  "131–135",
  "Counting the frame",
  "On the frame of Cimabue’s Maestà in the Louvre, start with the four archangels at the top. The museum counts 26 medallions, including the worn one in the middle of the lower rail. A list of figures we can name would give a different total.",
  [
   "https://collections.louvre.fr/en/ark%3A/53355/cl010064463",
   "Louvre · description of the frame"
  ]
 ],
 "t3": [
  "136–140",
  "Whose name can we trust?",
  "The inscription on the Annunciation gives the year and names both painters, Simone Martini and Lippo Memmi. The Uffizi rejects the name Judith beside the woman at the right and proposes two candidates, Maxima and Margaret. How much of a label can you accept before you need to know when it was added?",
  [
   "https://www.uffizi.it/en/artworks/annunciation-with-st-margaret-and-st-ansanus",
   "Uffizi · inscriptions and saints"
  ]
 ],
 "t6": [
  "141–145",
  "How long is an accounting year?",
  "The dates inscribed on the cover of a Sienese account book of 1343 run from July to January. Its three officials were responsible for six months of accounts. Try reading the picture as a record of their term of office before using it as an emblem of Siena.",
  [
   "https://www.metmuseum.org/art/collection/search/436757",
   "The Met · Sienese account book cover"
  ]
 ],
 "t7": [
  "146–150",
  "Seven years in the making",
  "George Bent dates the commission for the tabernacle at Orsanmichele to 1352 and its installation to 1359. He also reports Villani’s suspicions about the administrators. What sort of account would allow us to test the chronicler’s charge?",
  [
   "https://florenceasitwas.wlu.edu/art/orsanmichele-tabernacle",
   "George Bent · Orsanmichele tabernacle"
  ]
 ],
 "150_1": [
  "176–180",
  "A portrait without a painter’s name",
  "The Royal Collection files this miniature under British School. Teerlinc and Hilliard both appear in its attribution history. A search for either name can therefore find the object even though the catalogue leaves the painter unidentified.",
  [
   "https://www.rct.uk/collection/420944/elizabeth-i-1533-1603",
   "Royal Collection · previous attributions"
  ]
 ],
 "153_1": [
  "181–185",
  "Two Clouets",
  "The Louvre lists Jean as painter. Further down, under Historique, it allows for help from François. Neither entry assigns the hands or the face to a particular member of the family.",
  [
   "https://collections.louvre.fr/ark:/53355/cl010062204",
   "Louvre · INV 3256, Historique"
  ]
 ],
 "164_1": [
  "186–190",
  "A wing of the palace",
  "The Louvre dates the commission to 1546 and the completion of the wing to 1553–55. The photograph gives us a convenient view of the sculpture. The building history supplies the link between Lescot’s architecture and Goujon’s work.",
  [
   "https://api-www.louvre.fr/sites/default/files/2022-07/1_Du%20Palais%20au%20mus%C3%A9e-OK.pdf#page=11",
   "Louvre · Du palais au musée, p. 11"
  ]
 ],
 "166_1": [
  "191–195",
  "What scale is the façade?",
  "The first volume appeared in 1576. The image here comes from a reduced reprint of 1972. Ratios between bays survive a uniform reduction, but the width of a bay on the page will have changed.",
  [
   "https://www.metmuseum.org/art/collection/search/348953",
   "The Met · publication history of volume I"
  ],
  [
   "https://commons.wikimedia.org/wiki/File:Bastiments_v1_(Gregg_1972_p20)_-_Louvre_west_wing_court_facade.jpg",
   "Reproduction · Gregg edition, p. 20"
  ]
 ],
 "169_1": [
  "196–200",
  "Who brought the frieze into print?",
  "The Met distinguishes two roles. It traces the design to Pieter Coecke van Aelst and credits Mayken Verhulst with publishing the woodcut in 1553. Which role would disappear from a caption headed simply “Pieter Coecke”?",
  [
   "https://www.metmuseum.org/art/collection/search/375772",
   "The Met · maker and publisher"
  ]
 ],
 "a17": [
  "201–205",
  "A commission for one panel",
  "The Uffizi dates Fortitude to 1470. Its account of the commission explains why a painting by Botticelli appears in a series entrusted to Piero del Pollaiolo.",
  [
   "https://www.uffizi.it/en/artworks/fortitude",
   "Uffizi · Fortitude"
  ],
  [
   "https://www.nationalgallery.org.uk/artists/sandro-botticelli",
   "National Gallery · family and career"
  ]
 ],
 "a22": [
  "206–210",
  "What does July 1481 date?",
  "A document from July records a commission Leonardo had already received for the Adoration of the Magi. It helps date his obligations to the monks. It leaves open the day he began drawing on the panel.",
  [
   "https://www.uffizi.it/en/artworks/leonardo-adoration-of-the-magi",
   "Uffizi · Adoration of the Magi"
  ],
  [
   "https://www.nationalgallery.org.uk/artists/leonardo-da-vinci",
   "National Gallery · Milan and Rome"
  ]
 ],
 "a27": [
  "211–215",
  "Finding a place for David",
  "The cathedral authorities assigned the work in August 1501. A committee considered its location in January 1504. Read the two decisions in order. How much could the original brief have told Michelangelo about the eventual spectator?",
  [
   "https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/",
   "Galleria dell’Accademia · David"
  ],
  [
   "https://www.nationalgallery.org.uk/artists/michelangelo",
   "National Gallery · Roman commissions"
  ]
 ],
 "a28": [
  "216–220",
  "Two jobs in Rome",
  "Raphael came to the papal apartments as a painter in 1508. Six years later he succeeded Bramante at St Peter’s. The shift in responsibility is easy to miss in a chronology organised by paintings.",
  [
   "https://www.nationalgallery.org.uk/artists/raphael",
   "National Gallery · Rome and St Peter’s"
  ]
 ],
 "a30": [
  "221–225",
  "An uncertain birthday",
  "The National Gallery explains why it puts Titian’s birth around 1490. If you work out his age when the Assumption went on view in 1518, keep that uncertainty in the answer.",
  [
   "https://www.nationalgallery.org.uk/artists/titian",
   "National Gallery · Youth and debut"
  ]
 ],
 "42_1": [
  "226–230",
  "A dining room outside Antwerp",
  "Bruegel’s harvest comes in late summer. The Met describes a cycle of six paintings for the dining room of an Antwerp merchant’s country house. Where might a guest’s eye have travelled after reaching the edge of this panel?",
  [
   "https://www.metmuseum.org/art/collection/search/435809",
   "The Met · 19.164, overview"
  ]
 ],
 "43_1": [
  "231–235",
  "Two impressions of one plate",
  "The sheet reproduced here is 68.793.16. The Met discusses Dürer’s proportions under 19.73.1. Compare the fine lines in the shadow beside the tree. A difference in the two photographs could arise from printing, wear or photography.",
  [
   "https://www.metmuseum.org/art/collection/search/360385",
   "The Met · the sheet shown here, 68.793.16"
  ],
  [
   "https://www.metmuseum.org/art/collection/search/336222",
   "The Met · proportion, 19.73.1"
  ]
 ],
 "44_1": [
  "236–240",
  "Moving to the right",
  "The National Gallery describes a view from close to the right edge. Try that movement with a reproduction. Record where the skull comes into focus and what happens to the faces above it.",
  [
   "https://www.nationalgallery.org.uk/paintings/hans-holbein-the-younger-the-ambassadors",
   "National Gallery · hidden details"
  ]
 ],
 "139_2": [
  "241–245",
  "The first surface",
  "The Met describes a transparent treatment through which the grain remained visible. Imagine light moving across those folds before the addition of paint and gilding. Which changes of direction would still be easy to follow?",
  [
   "https://www.metmuseum.org/art/collection/search/471993",
   "The Met Cloisters · surface history"
  ]
 ],
 "157_1": [
  "246–250",
  "Leaving the chapel",
  "The Washington provenance records two sales in 1906. The directors of the chapel sold the picture to a Paris dealer, who sold it to Peter Widener that same year. Which stage in that journey separated the painting from its altar?",
  [
   "https://www.nga.gov/artworks/1164-saint-martin-and-beggar",
   "National Gallery of Art · Provenance"
  ]
 ],
 "47_1": [
  "026–030",
  "The original frames",
  "Campbell found traces of green along the edges of this portrait and its companion. He suggests the lost frames once imitated marble. The evidence leaves the age of the replacement frame open.",
  [
   "https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/a-man-and-a-woman",
   "Campbell, Technical Notes · edges of the panels"
  ]
 ],
 "47_2": [
  "031–035",
  "A triptych in stages",
  "The Met places the male donor’s order for the wings after the central panel. It proposes a later intervention for the wife and messenger. The sequence is a reconstruction from technical and stylistic evidence.",
  [
   "https://www.metmuseum.org/art/collection/search/470304",
   "Met · final paragraph before Object Information"
  ]
 ],
 "48_1": [
  "036–040",
  "How a saint acquired a halo",
  "A later painter gave the seated figure a halo. Removing it weakened the traditional identification as Saint Eligius. The goldsmith’s own name remains an open question.",
  [
   "https://www.metmuseum.org/art/collection/search/459052",
   "Met · opening account and audio transcript"
  ]
 ],
 "49_1": [
  "041–045",
  "Two moments on one panel",
  "The Met reads the group at the forest edge as the same family seen resting in front. The town on the left supplies a plausible destination for the travellers.",
  [
   "https://www.metmuseum.org/art/collection/search/436101",
   "Met · opening description"
  ]
 ],
 "139_1": [
  "046–050",
  "A bishop without a name",
  "The museum measures the relief at 14.9 cm deep. The seated pose suggests Augustine or Ambrose to its curators. Neither candidate has a surviving attribute to settle the question.",
  [
   "https://www.metmuseum.org/art/collection/search/470315",
   "Met · description and dimensions"
  ]
 ],
 "a0": [
  "051–055",
  "When was the Santa Trinita painted?",
  "The Uffizi gives about 1290–1300. London suggests about 1280. The difference matters if we place this throne beside Duccio’s Rucellai Madonna, commissioned in 1285. The order of the two pictures reverses.",
  [
   "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-and-prophets-santa-trinita-maesta",
   "Uffizi · date and prophets"
  ],
  [
   "https://www.nationalgallery.org.uk/artists/cimabue",
   "National Gallery · Cimabue, first paragraph"
  ]
 ],
 "a1": [
  "056–060",
  "Chests, covers and a cathedral commission",
  "The November 1278 payment concerns twelve document chests. Ferdinando Bologna records a payment for book covers the following summer. He also draws attention to a debate about the document of 9 October 1308. By then Duccio was working on the Maestà. When the parties first reached agreement is a separate question.",
  [
   "https://www.treccani.it/enciclopedia/duccio-di-buoninsegna_%28Dizionario-Biografico%29/",
   "Ferdinando Bologna · search for “dodici casse” and “9 ott.”"
  ],
  [
   "https://www.nga.gov/artists/1249-duccio-di-buoninsegna",
   "National Gallery of Art · opening biography"
  ]
 ],
 "a2": [
  "061–065",
  "Dating the Ognissanti Madonna",
  "The Uffizi places the panel around 1300–05, close to the Padua frescoes. The Web Gallery of Art suggests about 1310. Any argument that one project taught Giotto how to tackle the other depends on this chronology.",
  [
   "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta",
   "Uffizi · Date"
  ],
  [
   "https://www.wga.hu/html_m/g/giotto/z_panel/2panel/44maesta.html",
   "Web Gallery of Art · detail, heading"
  ]
 ],
 "a11": [
  "066–070",
  "A painter enters the convent",
  "The Met places Guido’s entry at Fiesole between 1418 and 1422. Its point of departure is a payment for a lost painting in 1418, evidence that he already had an independent career.",
  [
   "https://www.metmuseum.org/essays/fra-angelico-guido-di-pietro-ca-1395-1455",
   "Met · paragraph beginning “A document of 1418”"
  ]
 ],
 "a14": [
  "071–075",
  "A date with different kinds of support",
  "Piero’s Rimini fresco carries a date. For the Baptism the National Gallery offers a range and marks even that as probable. These two dates carry different weight in a chronology.",
  [
   "https://mathshistory.st-andrews.ac.uk/Biographies/Francesca/",
   "MacTutor · search for “Rimini in 1451”"
  ],
  [
   "https://www.nationalgallery.org.uk/paintings/piero-della-francesca-the-baptism-of-christ",
   "National Gallery · Key facts, date made"
  ]
 ],
 "a12": [
  "076–080",
  "The journey and the portraits",
  "Van Eyck left for Portugal in 1428. The Flemish Art Collection dates the dispatch of two portraits of Isabella to February 1429. They went to Philip by separate routes.",
  [
   "https://vlaamseprimitieven.vlaamsekunstcollectie.be/en/biography/jan-van-eyck/",
   "Flemish Art Collection · 1428 and 1429"
  ]
 ],
 "a13": [
  "081–085",
  "Two dates for a civic office",
  "London gives 1435 for Rogier’s appointment. The Brussels record of 1436 looks ahead to what the city would do after him. A reference to a post can be later than the appointment itself.",
  [
   "https://www.nationalgallery.org.uk/artists/rogier-van-der-weyden",
   "National Gallery · apprenticeship and office"
  ],
  [
   "https://vlaamseprimitieven.vlaamsekunstcollectie.be/en/biography/rogier-van-der-weyden/",
   "Flemish Art Collection · 1435 and 1436"
  ]
 ],
 "a48": [
  "086–090",
  "What the clerk needed to know",
  "The Bruges entry names Pieter’s father and birthplace and explains why he paid. The guild required citizenship. The record leaves his training and age unresolved.",
  [
   "https://www.metmuseum.org/essays/petrus-christus-active-by-1444-died-147576",
   "Met · register entry for 6 July 1444"
  ]
 ],
 "a49": [
  "091–095",
  "Different degrees of confidence",
  "David joined the Bruges guild in 1484. His early training is harder to reconstruct. The Met suggests that Simon Bening painted the landscape in David’s later Virgin and Child.",
  [
   "https://www.nationalgallery.org.uk/artists/gerard-david",
   "National Gallery · second paragraph"
  ],
  [
   "https://www.metmuseum.org/art/collection/search/436103",
   "Met · landscape attribution"
  ]
 ],
 "a50": [
  "096–100",
  "Reading dates in a catalogue",
  "The London date for An Old Woman is approximate. The Louvre gives 1514 for the couple with the scales. A comparison of these two paintings cannot establish their precise order.",
  [
   "https://www.nationalgallery.org.uk/paintings/quinten-massys-an-old-woman-the-ugly-duchess",
   "National Gallery · date made"
  ],
  [
   "https://collections.louvre.fr/ark%3A/53355/cl010061690",
   "Louvre · date de création"
  ]
 ]
}
function reviewNote(id){
 const row=checkedPassages[id]
 if(!row)return ''
 const [range,title,body,...sources]=row
 const links=sources.map(([url,label])=>'<div class="reading-link">'+outside(url,label)+'</div>').join('')
 return '<details class="auditNote" style="overflow-wrap:anywhere"><summary>Sources · '+title+'</summary><p>'+body+'</p>'+links+'<p class="hint">Selected claims checked 29 December 2026 · '+outside('https://github.com/paullenz/art/blob/main/ACADEMIC-AUDIT.md','Audit '+range)+' · '+link('editorial','Editorial method')+'</p></details>'
}
// Short catalogue notes sit beside a heading that already gives the full credit and date.
// A credit (or the last part of a compound credit) adds nothing here. Keep it intact above.
function catalogueNote(w){
 const [,material,place,record]=objectFiles[w.id]
 const note=record.split(' · ').at(-1)
 const credit=label(w)
 if(note===credit || credit.endsWith(' · '+note)){
   return [material,place].filter(Boolean).map(htmlText).join(' · ')
 }
 return htmlText(note)
}
// These close-ups are attached by Explore after the chapter has rendered.
// Match by heading, just as for the corresponding illustrations.
const pictureCloseUps={
 '15_2':'The anecdote that swallowed a career',
 '65_1':'The writing below the habit',
 '83_1':'Two ways to mark time',
 '128_2':'How much is a repeat?',
 '141_1':'Two boys and a strip of wall',
 '141_2':'Two boys and a strip of wall'
}
// Pick the discussion of the picture when it appears in several contexts.
// The headings and illustration markers are available before the essay loads.
const pictureHeadings={
  "17_5": "Buying a place among the kings",
  "29_3": "The man at the left has changed",
  "83_2": "Guests who might be soldiers",
  "42_2": "Three people looking down",
  "10_5": "On either side of the entrance",
  "42_22": "The season we have lost",
  "2_10": "Five iron rings",
  "1_3": "Taking the cathedral apart",
  "2_6": "What holds a crowd together?",
  "3_7": "What Mary told the councillors",
  "5_8": "An altar for an exceptionally powerful bishop",
  "7_1": "A hole held up in the air",
  "8_4": "What Vittorio did next",
  "13_1": "The man who had to move his eyes",
  "17_12": "The view above a piece of furniture",
  "22_101": "The things he took to France",
  "42_1": "Who is entitled to a rest?",
  "43_1": "The apple as an instrument of measurement",
  "47_1": "The light under a fold",
  "65_8": "The writing below the habit",
  "150_1": "The fate of a name",
  "151_1": "Three experiments with the edge",
  "158_2": "A prince seen twice",
  "166_2": "What a wall can hide",
  "174_1": "The book in the chancellor’s hands",
  "175_1": "Two chancellors in Santa Croce",
  "176_2": "A belt twisted in marble",
  "176_3": "A boy looking down",
  "43_6": "The Apocalypse, a business in repeated images",
  "43_11": "Melencolia, knowledge and its limits",
  "43_15": "Bad news in Antwerp",
  "42_5": "The reputation of a dead painter",
  "42_26": "A signature on a barrel"
}
// Some pictures are discussed at greater length in a subject or comparison essay.
const pictureEssays={
 "1_1":["t6", "One city, two majesties"],
 "1_2":["t2", "Evidence left by a flame"],
 "2_7":["t7", "A funeral with too few people in it"],
 "8_5":["t12", "The other side of the door"],
 "10_3":["t4", "Three appearances of Peter and one source of light"],
 "12_1":["t14", "How firmly did he hold her hand?"],
 "12_10":["t13", "What can a mirror prove?"],
 "12_0":["t14", "Two ways of making a deep red"],
 "14_1":["a248", "One more guard"],
 "16_7":["t16", "An engraving turns the problem upside down"],
 "17_13":["t19", "An inventory in reverse"],
 "19_4":["t15", "A city small enough to carry"],
 "20_5":["t14", "A small experiment in looking at glass"],
 "21_5":["t22", "Music"],
 "22_7":["t20", "A fingerprint above a shoulder"],
 "34_8":["t28", "A message carried by a prior"],
 "18_11":["t13", "The missing end of a story"],
 "70_2":["t13", "A comparison across a generation"],
 "149_2":["t58", "Which parts of a trade can be taught?"],
 "43_4":["a222", "A change of tool"],
 "43_13":["a246", "Two studies"],
 "43_19":["t26", "Fifty beads for Stephen Paumgartner"],
 "43_38":["t11", "An inconvenient piece of string"],
 "43_39":["t11", "The point of a lute"],
 "43_46":["t28", "An awkward present for the council"],
 "43_47":["t28", "Four voices and two books"],
 "42_6":["t59", "A pair in the hand"],
 "42_7":["t59", "A pair in the hand"],
 "42_10":["t59", "Two names for a shop"],
 "42_11":["t13", "A comparison across a generation"]
}
function pictureSection(w){
 // These illustrations accompany passages about another work or a contract.
 if(!w||w.id==='14_9'||w.id==='42_9')return
 const [page,preferred]=pictureEssays[w.id]||[artist(w).id,pictureHeadings[w.id]||pictureCloseUps[w.id]]
 if(!essays[page]||!entry(page))return
 let section=0,heading='',direct,comparison
 const passage=()=>({page,heading:OptionalReading.title(heading),url:page+'/section/'+section})
 for(const line of periodEssay(page).lines){
  if(line.startsWith('#')){
   section++
   heading=line.slice(1)
   if(preferred===heading)return passage()
  }
  if(!heading)continue
  if(line==='!'+w.id&&!direct)direct=passage()
  if(line.startsWith('~')&&line.slice(1).split('/').includes(w.id)&&!comparison)comparison=passage()
 }
 return direct||comparison
}
function otherViews(w){
 const set=pictureSets.get(w.id)
 if(!set)return ''
 const others=set.ids.filter(id=>id!==w.id&&inPeriod(W[id]))
 const links=others.map(id=>{
   const other=W[id],title=other.title===w.title?objectFiles[id][2]:other.title
   return link(id,htmlText(title)+' →')
 })
 if(!links.length)return ''
 const heading=htmlText(set.relation+' · '+set.name)
 if(links.length===1)return '<div class="linkedViews"><small>'+heading+'</small>'+links[0]+'</div>'
 return '<details class="linkedViews"><summary>'+heading+'</summary>'+links.join('')+'</details>'
}
function picturePassage(w){
 const target=pictureSection(w)
 if(!target)return ''
 return '<div class="picturePassage"><small>In the essay · '+htmlText(entry(target.page).title)+'</small>'+
   link(target.url,htmlText(target.heading)+' →')+'</div>'
}
function shortReading(id){
 const paragraphs=pictureNotes[id].map(p=>'<p>'+htmlText(p)+'</p>').join('')
 const ref=pictureNoteSources[id]
 return paragraphs+(ref?'<p class="links">'+outside(htmlText(ref[1]),htmlText(ref[0]))+'</p>':'')
}
function detail(o){
 let a=o.kind?o:A[o.a],id=o.im||o.id,w=W[id],owner=artist(w),second=o.keys?.find(k=>k!==id),n=topics.indexOf(o)
 let related=topics.filter(x=>x!==o&&W[x.im].a===w.a)
 let others=publishedArtists.filter(x=>x!==owner).sort((x,y)=>Math.abs(x.year-o.year)-Math.abs(y.year-o.year))
 let guide=T.filter(inPeriod).find(x=>x.im===id)
 const guided=!o.kind&&guidedWorks[id]
 const study=guided||(!o.kind&&portraitStudies[id])
 const featuredPair=({'35_2':'359_1','19_8':'20_4','20_4':'19_8','19_1':'20_4'})[o.id] || (inPeriod(W[study?.pair])?study.pair:null)
 let narrative=guided?StudyText.show(id,guided):study?`<h2>${study.heading}</h2>${study.paragraphs.map(p=>'<p>'+p+'</p>').join('')}<p class="links">${study.refs.map(([name,url])=>outside(url,name)).join('<br>')}</p>`:o.kind?`<p>${o.p}</p><p>${o.q}</p>${second?figure(second):'<small>Look closely</small>'}<p>${o.r}</p>`:pictureNotes[id]?shortReading(id):w.reading?w.reading.map(paragraph=>'<p>'+paragraph+'</p>').join(''):guide?`<p>${guide.p}</p><p>${guide.q}</p><p>${guide.r}</p>`:`<p>${w.veneto?catalogueNote(w):id===owner.im?owner.p:!inPeriod(owner)?'This drawing dates from the artist’s early career.':owner.keys[1]===id?owner.r:w.specificPrompt||'Choose a detail in this work and compare the way '+owner.title+' handles it in '+W[owner.im].title+'. What changes when you see both at the same scale?'}</p>`
 main.innerHTML=`<section class="detailPage"><small>${label(o)} &nbsp; / &nbsp; ${o.life||(!o.kind&&objectFiles[id]?.[0])||'c. '+o.year} ${o.city?' / '+o.city:''}</small><h1>${o.title}</h1>${essayLinks(o)}${/^a(35[5-9]|35)$/.test(o.id)?'<p>'+link('threshold','Italy at the turn of 1600 →')+'</p>':''}${/^a(34[3-9]|35[0-4])$/.test(o.id)?'<p>'+link('imprints','Whose name is on the page? →')+'</p>':''}${/^a(33[1-9]|34[0-2])$/.test(o.id)?'<p>'+link('retables','From Barcelona to Ferrara →')+'</p>':''}${/^a(319|32[0-9]|330)$/.test(o.id)?'<p>'+link('chapels','Chapels and courts →')+'</p>':''}${/^a31[3-8]$/.test(o.id)?'<p>'+link('earlygold','Gold on wood, walls and parchment →')+'</p>':''}${/^a(30[7-9]|31[0-2])$/.test(o.id)?'<p>'+link('printshops','From plate to press →')+'</p>':''}${/^a30[1-6]$/.test(o.id)?'<p>'+link('portugalcourt','The king’s painters and sculptors →')+'</p>':''}${/^a(289|29[0-9]|300)$/.test(o.id)?'<p>'+(Number(o.id.slice(1))<295?link('tudorfaces','Who sat for this portrait? →'):link('spanishcourt','From court to cathedral →'))+'</p>':''}${o.lowRooms||['a50','a68','a214'].includes(o.id)?'<p>'+link('lowroads','Roads, rivers and rooms →')+' · '+link('lowstudios','Inside the painter’s studio →')+'</p>':''}${o.italianRooms||['a16','a22','a26','a27','a28','a29','a30','a263'].includes(o.id)?'<p>'+link('italianfigures','Figures in Florence and Parma →')+' · '+link('italianplaces','From table to town square →')+'</p>':''}${o.courtShop||['a83','a153','a154','a155','a164','a165','a166'].includes(o.id)?'<p>'+link('frenchfaces','Faces at court →')+' · '+link('frenchstone','Building in France →')+'</p>':''}${o.northShop||['a43','a140','a51','a82','a234','a229'].includes(o.id)?'<p>'+link('northwings','Painted wings →')+' · '+link('northcarving','Northern carving →')+'</p>':''}${o.stoneTrade||['a79','a80','a8','a225','a226','a227','a228'].includes(o.id)?'<p>'+link('stoneitaly','Italian sculpture →')+' · '+link('stonearagon','The Crown of Aragon →')+'</p>':''}${o.earlyShop||['a0','a1','t3','t4','a202'].includes(o.id)?'<p>'+link('before1400','Before 1400 →')+'</p>':''}${o.italianHands||['a72','a73','a179','a43','a28'].includes(o.id)?'<p>'+link('workshopsitaly','Whose hand? →')+'</p>':''}${o.marketArtist||['a42','t59','a68'].includes(o.id)?'<p>'+link('markets','Antwerp at work →')+'</p>':''}${o.bronzeRoomArtist||['a9','a23','a27','a62'].includes(o.id)?'<p>'+link('bronzes','Who made the bronze? →')+'</p>':''}${o.iberian||['a160','a161','a162','a157','a194','a197'].includes(o.id)?'<p>'+link('iberia','Iberia · From Cervera to Évora →')+'</p>':''}${o.bookArts||['a191','a153','t12','t15','t26'].includes(o.id)?'<p>'+link('bookarts','Books, ivory and tapestry · Changing hands →')+'</p>':''}${o.gothicWorkshop||['t0','t12','a79','a142','t26'].includes(o.id)?'<p>'+link('gothicwork','Gothic workshops · From the floor to the scaffold →')+'</p>':''}${o.circulation||['a43','a181','a179','t16','t25','t26'].includes(o.id)?'<p>'+link('circulation','Glass, music and a city on paper →')+'</p>':''}${/^(?:a(?:17[7-9]|18[0-2])$|(?:17[7-9]|18[0-2])_)/.test(o.id)||['t18','t25','t26','t16'].includes(o.id)?'<p>'+link('veneto','Six artists · Venice and the print trade →')+'</p>':''}${id==='177_3'?link('a180','Read about Domenico Campagnola →'):''}${guided?.seasonStudy||["a42","t58","t13","42_1","42_9","42_11","69_1"].includes(o.id)?'<p><a class="more" href="#seasons">A year in six paintings →</a></p>':""}${guided?.bruegelStudy||["a42","t59","21_3"].includes(o.id)?'<p><a class="more" href="#antwerp">Bruegel · Who drew the fish? →</a></p>':""}${guided?.measureStudy||["a43","t11","t28","43_14","43_15","43_25"].includes(o.id)?'<p><a class="more" href="#measure">Dürer · Drawing with a thread →</a></p>':""}${guided?.paintingStudy||["a43","t26","43_1"].includes(o.id)?'<p><a class="more" href="#paintings">Dürer in paint · Turn the panel over →</a></p>':""}${guided?.printStudy||['a43','t59'].includes(o.id)?'<p><a class="more" href="#prints">Dürer · Compare impressions in the print room →</a></p>':''}${o.kind?"":visits.work(id)}<div class="split">${figure(id)}<article>${narrative}${o.kind?'':otherViews(w)+picturePassage(w)}
 ${o.ev?'<h3>Life &amp; work</h3>'+o.ev.map(([y,e])=>`<div class="life"><b>${y}</b>${e}</div>`).join(''):''}
 ${OptionalReading.active()&&guided?.weeks?.length?'<details class="courseLinks"><summary>Related course weeks</summary><div class="row">'+guided.weeks.map(n=>link('course/'+n,'Week '+n+' · '+syllabus[n-1].title)).join(' ')+'</div></details>':''}
 ${guided?.weeks && guide?'<details><summary>'+link(guide.id,'Related essay · '+guide.title)+'</summary><p>'+guide.p+'</p><p>'+guide.q+'</p><p>'+guide.r+'</p></details>':''}
 ${reviewNote(o.id)}${OptionalReading.active()?academicPractice.reading(o.id):''}
 <div class="row">${Wayfinding.compare(id,featuredPair||second)}${o!==owner?link(owner.id,'Read about '+owner.title):''}</div>
 <div class="links hint">Further reading &nbsp; <a href="${a.link}" target="_blank" rel="noopener">${new URL(a.link,location.href).hostname.replace(/^www\./,"")} ↗</a> · <a href="${owner.reference||'https://en.wikipedia.org/wiki/'+owner.wiki}" target="_blank" rel="noopener">${o.kind?'Artist reference':'About '+htmlText(owner.title)} ↗</a></div><hr>${notebook(o.id)}</article></div>
 ${essays[o.id]?(typeof ChapterText==='undefined'?chapters(o):ChapterText.display(o)):'<h2>Subjects and artists from this period</h2>'+grid([...related,...others].slice(0,4))}
 ${o.keys?`<h2 class="selected-heading">${catalogueHeading(o)}</h2><div class="row"><select aria-label="Gallery order" onchange="sortGallery('${o.id}',this.value)">${options(['Curated order','By date','By title'])}</select><a href="https://commons.wikimedia.org/wiki/Special:MediaSearch?type=image&search=${encodeURIComponent(o.title)}" target="_blank" rel="noopener">Explore more on Commons ↗</a></div><div id="selected">${grid(o.keys.map(k=>W[k]))}</div>${o.noArchive?'':archiveShell(o.id)}`:''}
 <div class="row">${n>0?link(topics[n-1].id,'← '+topics[n-1].title):''} ${link('timeline','Timeline')} ${n>=0&&topics[n+1]?link(topics[n+1].id,topics[n+1].title+' →'):''}</div></section>`
 if(o.keys&&!o.noArchive)loadArchive(o)
 $('textarea').value=store[o.id]?.note||''
}
function sortGallery(id,sort){let list=entry(id).keys.map(k=>W[k]);if(sort==='By date')list.sort(byDate);if(sort==='By title')list.sort((a,b)=>a.title.localeCompare(b.title));$('#selected').innerHTML=grid(list)}
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
let query='',category='Everything',region='All regions'
function catalogue(page){
 let title={artists:'Artists',ideas:'Movements, techniques & history',gallery:'Explore the collection',search:'Search the collection'}[page]
 main.innerHTML=`<section><small>1250 — ${lastYear} &nbsp; / &nbsp; Index</small><h1>${title}</h1>${page==='gallery'?'<p><a class="more" href="#prints">Dürer · The print room →</a> &nbsp; <a class="more" href="#paintings">Dürer in paint →</a> &nbsp; <a class="more" href="#measure">Drawing with a thread →</a> &nbsp; <a class="more" href="#antwerp">Bruegel · Who drew the fish? →</a> &nbsp; <a class="more" href="#seasons">A year in six paintings →</a></p>'+routeIndex():''}${page==='ideas'?'<div class="row"><a class="more" href="#t1">In the workshop · Five essays →</a><a class="more" href="#t11">Time and space · Four guided essays →</a><a class="more" href="#t21">Leonardo and Bosch · Two interpretations to test →</a><a class="more" href="#t23">The High Renaissance →</a><a class="more" href="#t24">The Sack of Rome →</a><a class="more" href="#t25">Venice and the Veneto →</a></div>':''}<div class="row"><a class="more" href="#commons">Browse the Commons catalogue →</a><a class="more" href="#connections">Explore artist connections →</a><a class="more" href="#threshold">Italy at the turn of 1600 →</a><a class="more" href="#imprints">Whose name is on the page? →</a><a class="more" href="#retables">From Barcelona to Ferrara →</a><a class="more" href="#chapels">Chapels and courts →</a><a class="more" href="#earlygold">Gold on wood, walls and parchment →</a><a class="more" href="#printshops">From plate to press →</a><a class="more" href="#portugalcourt">The king’s painters and sculptors →</a><a class="more" href="#tudorfaces">Who sat for this portrait? →</a><a class="more" href="#spanishcourt">From court to cathedral →</a><a class="more" href="#lowroads">Roads, rivers and rooms →</a><a class="more" href="#lowstudios">Inside the painter’s studio →</a><a class="more" href="#italianfigures">Figures in Florence and Parma →</a><a class="more" href="#italianplaces">From table to town square →</a><a class="more" href="#frenchfaces">Faces at court →</a><a class="more" href="#frenchstone">Building in France →</a><a class="more" href="#northwings">Painted wings →</a><a class="more" href="#northcarving">Northern carving →</a><a class="more" href="#stoneitaly">Italian sculpture →</a><a class="more" href="#stonearagon">The Crown of Aragon →</a><a class="more" href="#before1400">Before 1400 →</a><a class="more" href="#workshopsitaly">Whose hand? →</a><a class="more" href="#markets">Antwerp at work →</a><a class="more" href="#bronzes">Who made the bronze? →</a><a class="more" href="#iberia">Iberia · From Cervera to Évora →</a><a class="more" href="#bookarts">Books, ivory and tapestry · Changing hands →</a><a class="more" href="#gothicwork">Gothic workshops · From the floor to the scaffold →</a><a class="more" href="#circulation">Glass, music and a city on paper →</a><a class="more" href="#veneto">Six artists · Venice and the print trade →</a></div><div class="row"><input id="query" type="search" placeholder="Try ‘van Eyck’, ‘perspective’ or ‘Annunciation before 1450’" aria-label="Search collection" oninput="query=this.value;find()"><select id="type" aria-label="Filter entries" onchange="category=this.value;find()">${options(['Everything','Gallery','Ideas','Artist','Movement','History','Technique','Work'],category)}</select><select aria-label="Region" onchange="region=this.value;find()">${options(['All regions','Italy','Northern Europe',...new Set(publishedArtists.map(a=>a.region).filter(r=>r&&r!=='Italy'&&r!=='Northern Europe'))],region)}</select><span id="count"></span></div><div id="results"></div></section>`
 ReaderNav.catalogue(page);$('#query').value=query;find();if(page==='search')$('#query').focus()
}
function find(){CollectionSearch.run()}
function compare(left,right){
 if(inPeriod(W[left])&&!right)return Comparisons.index(left)
 if(!inPeriod(W[left])||!inPeriod(W[right])||left===right)return Comparisons.index()
 const ids=[left,right]
 const note=ids.includes('35_2')&&ids.includes('44_4')?'A card behind a belt and a slip of paper inside a book. Which one was meant to catch your eye?':comparisonNote(...ids)
 main.innerHTML=`<section class="comparePage"><h1>Compare two works</h1><p class="lead pairQuestion"></p><div class="row sharedZoom"><label ${ids.every(id=>W[id].external)?'hidden':''}>Zoom <input aria-label="Zoom both works"  type="range" min="1" max="4" step=".1" value="1" oninput="document.querySelectorAll('.pair img').forEach(i=>{i.style.width=this.value*100+'%';i.style.height=this.value*54+'vh'});document.querySelectorAll('.pair figure div').forEach(d=>d.style.maxHeight='54vh')"></label></div><div class="pair">${ids.map((id,i)=>`<div><select aria-label="Selected work ${i+1}" hidden><option value="${id}">${W[id].title}</option></select>${figure(id,true)}</div>`).join('')}</div></section>`
 main.querySelector('.pairQuestion').textContent=note||'Choose one detail that both works share. What changes when you look from one to the other?'
 if(typeof WorkComparison!=='undefined' && typeof RelativeScale!=='undefined') WorkComparison.attach(ids,main.querySelector('section'))
 Comparisons.detail(ids,$('.comparePage'))
 // An image opened at its source cannot respond to our controls.
 const embedded=ids.map((id,i)=>W[id].external?null:i+1).filter(Boolean)
 if(embedded.length===2){
  const both=document.createElement('button')
  both.className='openBoth'
  both.textContent='View both full screen'
  both.onclick=()=>PictureViewer.works(ids)
  main.querySelector('.pair').before(both)
 }
 if(embedded.length===1){
  const slider=main.querySelector('input[aria-label="Zoom both works"]')
  const fit=main.querySelector('[data-fit]')
  const caption='Zoom work '+embedded[0]+' only'
  slider.parentElement.firstChild.textContent=caption+' '
  slider.setAttribute('aria-label',caption)
  if(fit)fit.textContent='Fit work '+embedded[0]
 }
}
let last=-1
function quiz(){
 let next;do{next=Math.floor(Math.random()*A.length)}while(next===last||!inPeriod(A[next])||W[A[next].im].external||W[A[next].im].attribution);last=next
 let a=A[next],choices=[a,...publishedArtists.filter(x=>x!==a).sort(()=>Math.random()-.5).slice(0,3)].sort(()=>Math.random()-.5)
 $('#quiz').innerHTML=`<img class="question" src="${W[a.im].path||a.im+'.webp'}" alt="Unidentified work for the attribution exercise"><div class="row">${choices.map(x=>`<button onclick="answer('${x.id}')">${x.title}</button>`).join('')}</div><div id="answer"></div>`
}
function answer(choice){
 let a=A[last];document.querySelectorAll('#quiz button').forEach(b=>b.disabled=true)
 $('#answer').innerHTML=`<small>${choice===a.id?'Correct':'Look again'}</small><h3>${link(a.id)} · ${W[a.im].title}</h3><p>${a.p}</p><button class="solid" onclick="quiz();$('#quiz').scrollIntoView()">Next work →</button>`
}
function study(){
 if(route==='study')return ReaderNav.guides()
 main.innerHTML=`<section class="reading"><h1>My notebook</h1><p class="hint">Keep a picture or a thought for later. On an artwork or artist page, open <b>Notes &amp; bookmarks</b> and choose Favourite or write a note. Your entries stay in this browser.</p><select aria-label="Saved filter" onchange="saved(this.value)">${options(['All saved','Favourite','Studied','Seen in person'])}</select><div id="saved"></div></section>`
 saved('All saved')
}
function saved(k){
 const chosen=all.filter(o=>k==='All saved'?Object.values(store[o.id]||{}).some(Boolean):store[o.id]?.[k])
 $('#saved').innerHTML=chosen.length?grid(chosen):'<p>Nothing saved here yet. '+link('gallery','Find a picture →')+'</p>'
}
let route=''
history.scrollRestoration='manual'
let lastFieldRoute=''
function render(){
 const fromVisit=route==='visits'

 if(route)positions[route]=scrollY
 if(closedRoute(location.hash))history.replaceState(null,'','#home')
 Journeys.begin()
 Explore.begin()
 Wayfinding.begin()
 if(location.hash==='#today')history.replaceState(history.state,'','#discover/'+ReadingRoom.daily()[0])
 let [page,l,r]=ReaderNav.begin().split('/');page=page||'home';route=page;records=[]
 if(page==='trails')VisualTrails.render(l,r)
 else if(page==='wander'||page==='details'||page==='editorial')Explore.render(page,l)
 else if(page==='collection'||page==='weekly'||page==='updates')ReadingRoom.render(page,l)
 else if(page==='visits')lastFieldRoute=visits.render(l,r)
 else if(page==='course')course.render(l)
 else if(entry(page))detail(entry(page))
 else if(page==='commons')archivePage(l)
 else if(page==='threshold'||page==='imprints'||page==='retables'||page==='chapels'||page==='earlygold'||page==='printshops'||page==='portugalcourt'||page==='tudorfaces'||page==='spanishcourt')courtRoom(page)
 else if(page==='lowroads'||page==='lowstudios')lowRoom(page)
 else if(page==='italianfigures'||page==='italianplaces')italianRoom(page)
 else if(page==='frenchfaces'||page==='frenchstone')frenchRoom(page)
 else if(page==='northwings'||page==='northcarving')northernRoom(page)
 else if(page==='stoneitaly'||page==='stonearagon')sculptureRoom(page)
 else if(page==='before1400')earlyRoom()
 else if(page==='workshopsitaly')handsRoom()
 else if(page==='markets')marketRoom()
 else if(page==='bronzes')bronzeRoom()
 else if(page==='iberia')iberiaRoom()
 else if(page==='bookarts')bookRoom()
 else if(page==='gothicwork')gothicRoom()
 else if(page==='circulation')circulationRoom()
 else if(page==='veneto')venetoRoom()
 else if(page==='seasons')seasonsRoom()
 else if(page==='antwerp')antwerpRoom()
 else if(page==='measure')measureRoom()
 else if(page==='paintings')paintingRoom()
 else if(page==='prints')printRoom()
 else if(page==='mirrors')MirrorRoute.render(location.hash.slice(9))
 else if(page==='connections')connectionsPage(l)
 else if(page==='discover')Discover.render(l)
 else if(page==='study'||page==='notebook')study()
 else if(page==='subject')subjectPage(l)
 else if(page==='guide')ReaderNav.guide(l)
 else if(page==='compare')compare(l,r)
 else if(['gallery','artists','search','ideas'].includes(page)){
 query='';region='All regions'
 category=({gallery:'Gallery',artists:'Artist',ideas:'Ideas',search:'Everything'})[page];catalogue(page)}
 else home()
 if(page==='course'&&!l)OptionalReading.settings()
 if(OptionalReading.courseLink(history.state?.origin?.hash))course.back(page,l,r)
 MirrorRoute.connect(location.hash.slice(1),window.previous)
 if(page==='course'&&l==='9')main.insertAdjacentHTML('beforeend','<section><small>Optional comparison · Calendars</small><h2>Who gets to be warm in January?</h2><p>Compare <a href="#83_2">the Duke of Berry’s feast</a> with <a href="#seasons">the hunters on their way home</a>. Compare the richly laid table with the hunters’ return through the snow. How does the change from a book to a wall alter the audience?</p></section>')
 if(page==='course'&&l==='13')main.insertAdjacentHTML('beforeend','<section><small>Optional comparison · London</small><h2>Did the king move?</h2><p>Read the <a href="#42_2">study of Balthasar’s boot</a> and <a href="#a42/antwerp">the discussion of Caspar’s profile under “Three people looking down”</a>. Why does Campbell accept one change of position and question the other? Use the infrared details in his catalogue to check the argument. What would you still need to know to explain the painter’s decision?</p></section>')
 if(OptionalReading.active()&&(page==='antwerp'||page==='42_2'))main.insertAdjacentHTML('beforeend','<section><details class="courseLinks"><summary>Optional study · Year One, week 13</summary><p><a href="#course/13">The northern workshop →</a> Compare the positions of the red boot in the London Adoration with the marks beside Caspar’s face. Which changes can an infrared image establish?</p></details></section>')
 if(fromVisit&&lastFieldRoute&&(page==='compare'||page==='course'||entry(page)))main.insertAdjacentHTML('afterbegin','<p class="fieldBack">'+link(lastFieldRoute,'← Return to gallery guide')+'</p>')
 document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('active',x.hash==='#'+(page==='threshold'||page==='imprints'||page==='retables'||page==='chapels'||page==='earlygold'||page==='printshops'||page==='portugalcourt'||page==='tudorfaces'||page==='spanishcourt'||page==='lowroads'||page==='lowstudios'||page==='italianfigures'||page==='italianplaces'||page==='frenchfaces'||page==='frenchstone'||page==='northwings'||page==='northcarving'||page==='stoneitaly'||page==='stonearagon'||page==='before1400'||page==='workshopsitaly'||page==='markets'||page==='bronzes'||page==='iberia'||page==='bookarts'||page==='gothicwork'||page==='circulation'||page==='veneto'||page==='seasons'||page==='antwerp'||page==='commons'||page==='prints'||page==='measure'||page==='paintings'?'gallery':page==='mirrors'?'ideas':page)))
 document.title=(['course','visits','mirrors','prints', 'paintings','measure','antwerp','seasons','veneto','circulation','gothicwork','bookarts','iberia','bronzes','markets','workshopsitaly','before1400','stoneitaly','stonearagon','northwings','northcarving','frenchfaces','frenchstone','italianfigures','italianplaces','lowroads','lowstudios','threshold','imprints','retables','chapels','earlygold','printshops','portugalcourt','tudorfaces','spanishcourt'].includes(page)?$('main h1').textContent:entry(page)?.title||'Western Europe')+' · The History of Looking'
 scrollTo(0,entry(window.previous)&&!entry(page)&&page!=='mirrors'?positions[page]||0:0);window.previous=page;scrollYear()
 ReaderNav.after(page,l)
 ReadingRoom.after(page,l,r)
 Wayfinding.after(page,l,r)
 Explore.after(page,l,r)
 VisualTrails.after(page)
 periodLinks()
 Journeys.after(page,l)
 LookingTools.attach(page,l,r)
 if(l==="workshop"||l==="seasons"||l==="antwerp"||l==="paintings"||l==="measure")paintingPassage(page,l)
}
ReaderNav.setupMenu()
addEventListener('hashchange',render)
addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!$('dialog').open){e.preventDefault();location.hash='search'}})
render()

function venetoRoom(){
 const row=(title,people,text,left,right)=>`<h2>${title}</h2><p>${text}</p>${grid(people.map(i=>A[i]))}<p>${link('compare/'+left+'/'+right,'Compare '+W[left].title+' and '+W[right].title+' →')}</p>`
 main.innerHTML=`<section><small>Venice · Padua · Mantua · Rome</small><h1>Six artists and the work they shared</h1>
 <p>${link('circulation','Five more lives · From the Murano furnace to the court at Mechelen →')}</p><p>In Venice a painter could spend years competing for a wall in a room his teacher had already decorated. An engraver might inherit a copperplate with half the picture already on it. Start with a pair of artists or go straight to the pictures.</p>
 ${row('A bridge too narrow and a stair too wide',[181,182],'Mansueti and Bordone both worked for the Scuola Grande di San Marco. Here another Venetian fellowship has brought its procession to a standstill. Compare the space a crowd leaves for a relic with the space it leaves for a fisherman.','181_1','182_1')}
 ${row('A family of engravers',[177,180],'The Campagnolas share a print of musicians. Look for the boundary between their hands, then find out what happens when Domenico has to make light fall between trees in woodcut.','177_3','180_1')}
 ${row('Who has a name?',[178,179],'We have several signatures for an engraver who travelled from Mantua to Rome and a great many guesses about a woman holding flowers.','178_1','179_2')}
 <div class="row">${link('t25','Venetian colour')}${link('t26','Patronage')}${link('t16','The printed image')}${link('gallery','Gallery')}</div></section>`
}

function circulationRoom(){
 main.innerHTML=`<section><small>Murano · Venice · Bergamo · Mechelen</small><h1>Glass, music and a city on paper</h1>
 <p>A furnace small enough for a single invention. A print large enough to cover a wall. Between them, three books whose owners have stopped reading.</p>
 <h2>Two women called Marietta</h2><p>One is named as an inventor in a Venetian order. The other painted portraits in the orbit of Tintoretto. We don’t know who made the two goblets shown for comparison. The self-portrait in Florence is attributed to Marietta Robusti.</p>
 ${grid([A[183],A[184]])}
 <p>${link('compare/183_1/181_1','Compare two crowds on glass and canvas →')}</p>
 <h2>Who gets to read the book?</h2><p>A lawyer closes a volume, an abbess holds hers open and a musician offers us a page we can sing.</p>
 ${grid([A[185]])}
 <p>${link('compare/184_1/185_1','Compare the madrigal with the abbess’s book →')}</p>
 <h2>Apollo twice</h2><p>One god draws a bow. The other is a moment too late to catch Daphne. Follow the artists from Zara to Venice and from Venice across the Alps.</p>
 ${grid([A[186],A[187]])}
 <p>${link('compare/186_1/187_1','Compare the two Apollos →')}</p>
 <p>${link('compare/187_3/181_1','Find room for a procession in the View of Venice →')}</p>
 <div class="row">${link('veneto','Six artists and the work they shared')}${link('t16','The printed image')}${link('gallery','Gallery')}</div></section>`
}

function gothicRoom(){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 main.innerHTML=`<section><small>Gothic workshops · England and France</small><h1>From the floor to the scaffold</h1>
 <p>How much of a window can you see from the choir? What can you tell about a roof by looking at the empty floor beneath it? Six accounts of the people who made things to be seen from a distance.</p>
 ${pair('The glaziers’ board',[188,189],'The glazier’s pattern ends where the stonework begins. At Rouen the awkward bit is the flower beside the border. At York a whole company of heavenly figures has to fit under the arch.','189_2','188_3','Glass at the edge of the window')}
 ${pair('How much room is there?',[190,192],'A carpenter has to span twenty metres without a column. In the Taking of Christ a carver has just over five centimetres of alabaster in which to stage an arrest.','190_1','79_2','Look under the roof at Westminster and the pulpit at Pisa')}
 <p>${link('compare/192_3/79_1','Compare the Nottingham burial with the Nativity in Pisa →')}</p>
 ${pair('What the royal accounts bought',[193,191],'Philippa of Hainault arranged for her own tomb. Jeanne d’Évreux ordered effigies of her daughters. A fragment of one daughter’s marble effigy appears here beside a plaster cast of an English bronze.','193_1','191_1','The missing sceptre and crown')}
 <div class="row">${link('compare/189_2/190_1','Where the stonework ends')}${link('t0','Gothic Europe')}${link('t12','Relief and casting')}${link('gallery','Gallery')}</div></section>`
}

function bookRoom(){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 main.innerHTML=`<section><small>Books, ivory and tapestry · 1310–1596</small><h1>Changing hands</h1>
 <p>A queen leaves a book to a king. A merchant sells the same war several times. An emperor gives his grandfather’s handwriting collection to a painter with a remarkable eye for insects.</p>
 ${pair('What happens when you open it?',[194,195],'A Parisian illuminator could fit a queen inside a letter. On an ivory box the carver had to plan the scene around the lock.','194_1','195_1','A prayer book and an ivory box')}
 ${pair('Two dukes of Burgundy',[196,197],'A book ordered for one duke passes to his son. The city of Bruges gives the younger man a set of tapestries. How can we tell which pieces have survived?','196_1','197_1','Find the gateway and the tent')}
 ${pair('Thirty years between the pen and the brush',[198,199],'Georg Bocskay left generous spaces around his black and gold script. Decades later Joris Hoefnagel filled them and added an alphabet of his own.','198_1','199_3','The flourish and the ruled line')}
 <div class="row">${link('gothicwork','Gothic workshops')}${link('t26','Patronage')}${link('gallery','Gallery')}</div></section>`
}

function iberiaRoom(){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 main.innerHTML=`<section><small>Iberia · 1299–1567</small><h1>From Cervera to Évora</h1>
 <p>Who could travel? A painter took vows in Portugal. A book went to Lisbon five centuries after its scribe broke his leg in Catalonia. A potter could send a dish to Florence and face restrictions on leaving his own town.</p>
 ${pair('Two painters from the north',[200,201],'Small scenes are tucked away in both the paintings for a royal cupboard and those for a monastic altar.','200_2','201_1','Two visits to Mary, in Castile and near Évora')}
 ${pair('Animals at the edges',[202,203],'Three men left their names in the Cervera Bible. On a piece of silk probably woven in Granada, a lion cut in half helps us work out the size of the pattern.','202_2','203_1','Animals in the Bible and on silk')}
 ${pair('A second order',[204,205],'A queen specifies the finish of her dishes. Several versions of a favourite painting differ in the placement of one hand. How much could the customer choose?','204_2','204_3','Compare two dishes almost exactly the same size')}
 <p>${link('compare/205_1/160_1','See how Morales and Juan de Juni support the body of Christ →')}</p>
 <div class="row">${link('bookarts','Books, ivory and tapestry')}${link('a161','Vasco Fernandes')}${link('a162','Jorge Afonso')}${link('gallery','Gallery')}</div></section>`
}

function bronzeRoom(){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 main.innerHTML=`<section><small>Italian workshops · Florence, Padua, Ravenna and Mantua</small><h1>Who made the bronze?</h1>
 <p>One man made the model. Another poured the metal. A third may have fitted the inkpot several centuries later. Start with two brothers in Florence and a silver cross whose makers had to agree where to divide the work.</p>
 ${pair('The Pollaiuolo brothers',[206,207],'Three men are named in the commission for the cross, only two in the record of the final payment. Deciding which brother painted which of the six archers has proved trickier still.','206_2','206_3','An archer needs room for his elbow')}
 ${pair('An emperor for a prince',[208,211],'A Florentine medal went to the Ottoman sultan. In Mantua a family of collectors acquired its own Roman emperors.','208_4','211_3','Compare two imperial portraits')}
 ${pair('The contents of a desk',[209,210],'One creature balances on two hooves. The other lies flat on its stomach. Which one could be made with half a mould?','209_1','210_1','Put Pan beside the sea monster')}
 <p>${link('compare/208_1/208_2','Turn over the medal of the Pazzi conspiracy →')}</p>
 <div class="row">${link('a62','Gentile Bellini')}${link('a9','Donatello')}${link('gallery','Gallery')}</div></section>`
}

function marketRoom(){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 main.innerHTML=`<section><small>Low Countries · 1535–1600</small><h1>Antwerp at work</h1>
 <p>What was a day’s painting worth? We have a price for the clothes in a portrait, an advertisement for land above a butcher’s stall and an inventory of 1,607 copper plates. Follow the money from a market to a kitchen and into a print shop.</p>
 ${pair('Who is cooking?',[212,213],'A cook has barely enough room to hold a spit. In a second kitchen there is enough food for a banquet and nobody to take it to the table.','212_4','213_2','Compare the two kitchens')}
 <p>${link('compare/42_6/42_7','See who gets through the door in Bruegel’s kitchens →')}</p>
 ${pair('A change of hands',[214,215],'The man who etched Bruegel’s trees hired someone else to engrave the wheat in another of Bruegel’s designs.','214_3','215_2','Wood and straw in print')}
 ${pair('The woman in the doorway',[216,217],'Could the tiny figure in an imaginary street be the publisher Volcxken Diericx? A dated portrait offers a chance to check.','216_1','217_1','The figure in the street and the portrait')}
 <div class="row">${link('a42','Pieter Bruegel')}${link('t59','Print and trade')}${link('a68','Catharina van Hemessen')}${link('gallery','Gallery')}</div></section>`
}

function handsRoom(){
 main.innerHTML=`<section><small>Italy · 1500–1600</small><h1>Whose hand?</h1>
 <p>On a chair in Madrid two little letters tell us who painted a doctor. On a sword in Florida there is a name and a date. What happens when a signature belongs to somebody else?</p>
 <h2>The family likeness</h2><p>Lucia sat for her sister. Barbara may have sat for her father. Fede painted both her parents and we have lost both pictures.</p>
 ${grid([A[219],A[220],A[221]])}
 <p>${link('compare/219_2/220_2','How to keep a book open with one hand →')}</p>
 <p>${link('compare/219_4/221_5','Find the signatures on the chair and the blade →')}</p>
 <h2>Two ways out of a room</h2><p>Joseph makes for the door. Follow him from an engraving on paper to a marble panel made for a church in Bologna.</p>
 ${grid([A[218],A[222]])}
 <p>${link('compare/222_1/218_1','Compare the two escapes →')}</p>
 <div class="row">${link('a72','Sofonisba Anguissola')}${link('a73','Lavinia Fontana')}${link('a179','Diana Scultori')}${link('gallery','Gallery')}</div></section>`
}

function earlyRoom(){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 main.innerHTML=`<section><small>Siena and Barcelona · 1260–1400</small><h1>Before 1400</h1>
 <p>Two Madonnas in Siena have acquired new faces. An abbess in Barcelona ordered paintings in oil and got fresco. How much of the original commission can we still see?</p>
 ${pair('Two dates in Siena',[223,224],'One painting bears the date 1261. On the other, the faces have been repainted and the inscription reads 1221. Is the panel really forty years older?','223_1','224_1','What survives of the two thrones?')}
 ${pair('Father and son',[225,226],'The abbess and the shoemakers had quite different ideas about the stories they wanted told. The Bassas worked for both in 1346.','225_1','226_1','From a private cell to a guild chapel')}
 ${pair('The tailor’s sons',[227,228],'Look for two small helmets at the foot of one picture and a very small organ in the other.','227_3','228_1','Compare the royal family and the musicians')}
 <div class="row">${link('a0','Cimabue')}${link('a1','Duccio')}${link('t3','The Sienese school')}${link('t4','Painting into wet plaster')}${link('gallery','Gallery')}</div></section>`
}

function sculptureRoom(page){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 const italy=page==='stoneitaly'
 main.innerHTML=`<section><small>Sculpture and building · ${italy?'Italy · 1265–1368':'Crown of Aragon · 1336–1457'}</small><h1>${italy?'The sculptors’ Italy':'The king and his sculptors'}</h1>
 ${italy?`
 <p>A king lends a sculptor to a city. A cathedral loses its master of works to the enemy. In a small town in Tuscany a bishop has trouble persuading the congregation to get up in the morning.</p>
 ${pair('The last visitors',[229,230],'The cardinals lie in state on beds beneath curtains. The sculptors included the young men who hold the curtains back.','229_2','230_3','The view between the curtains')}
 ${pair('How far can a story travel?',[231,232],'The story on the box at Massa Marittima continues round the corner. In Orvieto it stretches across the cathedral façade.','231_3','232_3','Two trees carved in stone')}
 ${pair('Two generations in Pisa',[233,234],'Gold, bronze and marble all passed through this family’s workshops. The attributes that identify a figure can be unexpectedly hard to see once a sculptor has closed a hand around them.','233_3','234_2','The chalice and the rose')}
 <p>${link('stonearagon','Cross to the workshops of the Crown of Aragon →')}</p>`:`
 <p>One royal commission kept several generations busy. Follow a shipment of alabaster from the quarries to the coast and find out who got paid for carving it.</p>
 ${pair('The king’s order',[235,236],'The sculptors shared a commission for the royal tombs. Their altarpieces give us a closer view of how each workshop carved figures in relief.','235_3','236_1','Depth and shadow in two reliefs')}
 ${pair('Who collected the money?',[237,238],'The accounts record the father’s work while he was enslaved. Years later, when his son set too low a price for a job, the accounts show an extra payment to him.','237_1','238_1','Small faces above a doorway')}
 ${pair('The centre of a circle',[239,240],'In Naples the ribs of a great stone roof lead up to a circle of daylight. At Vic the stonework forms a much smaller arch above the head of Christ.','239_3','240_3','Where the centre line falls')}
 <p>${link('stoneitaly','Visit the Italian workshops →')}</p>`}
 <h2>Across the Mediterranean</h2><p>${link('compare/232_4/238_1','Two stories above and beside doorways →')}</p>
 <div class="row">${link('before1400','Before 1400')}${link('bronzes','Who made the bronze?')}${link('gallery','Gallery')}</div></section>`
}

function northernRoom(page){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 const painted=page==='northwings'
 main.innerHTML=`<section><small>Northern workshops · ${painted?'Hamburg to the Alps':'The Rhine, Ulm and Nuremberg'}</small><h1>${painted?'When the wings open':'The weight of a carving'}</h1>
 ${painted?`
 <p>A painting on the back of a door can be the most frequently seen part of an altarpiece. Start in Hamburg with two very different ways of telling a story.</p>
 ${pair('Two churches in Hamburg',[241,242],'A few streets apart, two painters in Hamburg had to work out how to show a human being coming into the world. One began with a patch of bare earth.','241_2','242_1','Adam and the newborn Christ')}
 ${pair('Visitors at the bedside',[243,244],'In Dortmund more than half the scene of Mary’s death was lost when the panel was cut to fit a new frame. In Cologne we even know of a visiting painter who paid to see an altarpiece opened.','243_2','244_1','Mary at the Nativity and in the rose bower')}
 ${pair('Out on the lake and inside the shrine',[245,246],'Visitors to Geneva could see a fishing boat when the altarpiece was shut. At St Wolfgang the full display lay behind two sets of doors.','245_1','246_1','What the wings conceal')}
 <p>${link('northcarving','Follow the carvers south →')}</p>`:`
 <p>Look for a warranty against the weather, a misleading monogram and the man kneeling under twenty metres of masonry.</p>
 ${pair('Two men above the visitor',[247,248],'The cemetery cross has come indoors. At the entrance to Ulm Minster a copy still gives visitors the original view from below.','247_2','248_2','Looking up at Christ')}
 ${pair('Father and son',[249,250],'The Erhart workshops in Ulm and Augsburg supplied churches with figures large enough to shelter a congregation in miniature.','249_4','250_3','Who holds the cloak?')}
 ${pair('Opposite problems in one choir',[251,252],'Nearly a tonne of carving hangs over the congregation in St Lorenz. Nearby another carving rises from the floor of the church.','251_1','252_1','Two carvings in one photograph')}
 <p>${link('northwings','Return to the painted wings →')}</p>`}
 <h2>Inside two shrines</h2><p>${link('compare/246_2/249_2','St Wolfgang and Blaubeuren · find the floor under each figure →')}</p>
 <div class="row">${link('before1400','Before 1400')}${link('stoneitaly','Italian sculpture')}${link('prints','Dürer’s print room')}${link('gallery','Gallery')}</div></section>`
}

function frenchRoom(page){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 const faces=page==='frenchfaces'
 main.innerHTML=`<section><small>France and its neighbours · ${faces?'Books, portraits and ceremonies':'The Loire, Lorraine and the royal houses'}</small><h1>${faces?'Faces at court':'Building for the living and the dead'}</h1>
 ${faces?`
 <p>A sitter remembers to write on the back of a portrait. A collector cuts up a book. Follow the clues which allow us to put names to faces and pages back in order.</p>
 ${pair('In the company of saints',[253,254],'The queen brings her prayer book with her. The Duke of Bourbon has someone to introduce him to the Virgin.','253_1','254_1','An audience with the Virgin')}
 ${pair('Painting for a crowd',[255,256],'An illuminator takes over a book left unfinished for decades. A designer of royal entries finds a use for a Roman square.','255_1','256_1','From a wood to a public square')}
 ${pair('People passing through Lyon',[257,258],'Pierre Sala chose a book of love poems for his portrait. Pierre Aymeric wrote on the back of his, naming Corneille and giving the place and the year.','257_3','258_2','Two men called Pierre')}
 <p>${link('frenchstone','Follow Jean Perréal’s design to Nantes →')}</p>`:`
 <p>Begin with four formidable women at a tomb in Nantes. Follow Jean Bullant to Paris to find the column that survived the demolition of the queen’s house.</p>
 ${pair('What becomes of a prince?',[259,260],'Angels tend the cushions beneath the heads of the dead in Nantes. At Bar-le-Duc the sculptor chose to show the Prince of Orange on his feet.','259_1','260_1','Two ways of remembering the dead')}
 ${pair('Two hearts in one church',[261,262],'The hearts of the king and the constable came to rest in the same church in Paris. Each had a vessel of its own and a monument commissioned by the family.','261_1','262_2','An urn and a spiral column')}
 ${pair('A courtyard in Lyon and a château at Écouen',[263,264],'For two architects who had studied in Rome, the plans turned on practical details. A well had to remain accessible and a staircase needed room.','263_1','264_2','The masonry beneath the windows')}
 <p>${link('frenchfaces','Return to the painters →')}</p>`}
 <h2>A commission for two trades</h2><p>${link('compare/257_2/259_1','Jean Perréal and Michel Colombe · from a painted portrait to a tomb →')}</p>
 <div class="row">${link('bookarts','Books and their makers')}${link('northwings','Painted wings')}${link('gallery','Gallery')}</div></section>`
}

function italianRoom(page){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 const figures=page==='italianfigures'
 main.innerHTML=`<section><small>Sixteenth-century Italy · ${figures?'Painters and patrons':'Commissions and workshops'}</small><h1>${figures?'Figures in Florence and Parma':'From table to town square'}</h1>
 ${figures?`
 <p>Several of these painters once shared a workshop. Two shared a particularly exacting customer. Follow them from the entrance court of a Florentine shrine to a room reflected in a hand mirror.</p>
 ${pair('How to carry a body',[265,266],'A sheet stretched over a ledge helps one mother support her son. In the other work the mother herself seems about to fall.','265_4','266_1','Whose hands take the weight?')}
 ${pair('The company we keep',[267,268],'A hospital official objected to the faces Rosso gave his saints. In a portrait of a young Florentine it takes a moment to spot the face half hidden by the curtain.','267_1','268_1','Faces in the shadows')}
 ${pair('On a curved surface',[269,270],'The dome in Parma curves away from anyone standing beneath it. The little panel in Vienna bulges towards you.','269_1','270_1','Where the room begins to bend')}
 <p>${link('compare/266_4/267_1','Leonardo Buonafede · the witness and the dissatisfied customer →')}</p>
 <p>${link('italianplaces','Visit the workshops and public squares →')}</p>`:`
 <p>From a courtyard in Mantua to seven streets in a theatre in Vicenza. Along the way there is a fine supper and a very distinguished object in which to keep the salt.</p>
 ${pair('A palace and a row of offices',[271,272],'Federico Gonzaga required a place to entertain guests. Cosimo de’ Medici wanted somewhere to put the offices of government.','271_1','272_3','A courtyard in Mantua and a street in Florence')}
 ${pair('What belongs on a table?',[273,274],'Under the supper table, between the diners’ legs, sits a basin. The little temple among the condiments on Cellini’s salt cellar is easier to spot.','273_1','274_2','What fits on a salt cellar?')}
 ${pair('The moving spectator',[275,276],'The view of an abduction in Florence changes as we walk round it. At Vicenza the view down a street depends on our seat in the theatre.','275_1','276_5','Choose a place to stand')}
 <p>${link('compare/271_6/275_4','Morel Favorito and a bronze horse for a collector →')}</p>
 <p>${link('italianfigures','Return to Florence and Parma →')}</p>`}
 <h2>Across the Alps</h2><p>${link('compare/267_4/274_3','Rosso and Cellini · two royal commissions for Fontainebleau →')}</p>
 <div class="row">${link('frenchfaces','Faces at court')}${link('frenchstone','Building in France')}${link('gallery','Gallery')}</div></section>`
}

function lowRoom(page){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 const roads=page==='lowroads'
 main.innerHTML=`<section><small>The Low Countries · Sixteenth century</small><h1>${roads?'Roads, rivers and rooms':'Inside the painter’s studio'}</h1>
 ${roads?`
 <p>A river crossing, a walk before supper and an unusually well supplied writing desk. Follow six painters from the great distances of a landscape to a few inches of paper.</p>
 ${pair('A stranger on the way',[277,278],'We can see both banks of the river before the passenger chooses where to land. On the road to Emmaus we may recognise the stranger before his companions do.','277_1','278_1','What the travellers can see')}
 ${pair('A question of identity',[279,280],'Collectors once trusted a misleading signature on a painting in Amsterdam. How much trust should we put in the badge on a sitter’s hat?','279_1','280_3','A badge and a signature')}
 ${pair('Two busy desks',[281,282],'Jerome has made space for a skull. Gossaert’s sitter has found a way to keep his letters off the desk altogether.','281_3','282_1','Read over their shoulders')}
 <p>${link('lowstudios','Inside the painter’s studio →')}</p>`:`
 <p>What did a painter need to bring back from Italy? In Haarlem, Antwerp and Utrecht there were customers for a convincing Jerusalem, a studio full of people and a forest in the rain.</p>
 ${pair('A lesson in Haarlem',[283,284],'Heemskerck had already seen something of Rome before he went there. In Haarlem he could study the pictures Jan van Scorel had painted on his return from Italy.','283_2','284_2','The Magdalene and the spinner')}
 ${pair('Two Antwerp workshops',[285,286],'Stand in front of the mirror for a moment. Now imagine sitting for the painter. Will either of them give you a flattering likeness?','285_1','286_2','Stand in front of the painter')}
 ${pair('Keeping still',[284,287],'The sitter in one portrait has brought her spinning wheel. A queen in the other has to manage with a single flower.','284_2','287_1','The spinner and Mary Tudor')}
 <h2>Two clearings in the woods</h2><p>A crossbow lies among the weapons at Saint Sebastian’s feet. In another painting by Joachim Wtewael the hunt is over and a man has discovered his mistake.</p>
 <p>${link('compare/288_2/288_3','Procris and Saint Sebastian →')} · ${link('a288','Joachim Wtewael →')}</p>
 <p>${link('lowroads','Roads, rivers and rooms →')}</p>`}
 <h2>Three studios for St Luke</h2><p>${link('compare/282_2/284_3','Gossaert and Heemskerck · help with the drawing →')}</p><p>${link('compare/284_3/286_2','Heemskerck and Floris · the painter’s chair →')}</p>
 <div class="row">${link('italianfigures','Florence and Parma')}${link('gallery','Gallery')}</div></section>`
}

function courtRoom(page){
 const pair=(heading,people,detail,l,r,action)=>`<h2>${heading}</h2><p>${detail}</p>${grid(people.map(n=>A[n]))}<p>${link('compare/'+l+'/'+r,action+' →')}</p>`
 if(page==='threshold'){
  main.innerHTML=`<section><small>Milan, the imperial court, Urbino, Bologna and Rome · 1560–1600</small><h1>Italy at the turn of 1600</h1>
  <p>A portrait arrives with a poem explaining the emperor’s moustache. A painter keeps a brotherhood waiting for its altarpiece. In Rome a pair of card cheats make an introduction to a cardinal. Six careers cross the last decades of the century.</p>
  ${pair('Close to a ruler',[355,356],'An emperor receives a portrait from Milan. The Duke of Urbino gets a view into a stable that he will eventually send to Spain.','355_1','356_2','The emperor’s portrait and the duke’s Nativity')}
  ${pair('The family school',[357,358],'A woman kneels among the saints in Ludovico Carracci’s altarpiece. In his cousin Agostino’s painting it takes several people to help Jerome to his knees.','357_2','358_2','Find a place among the witnesses')}
  ${pair('An interruption at the table',[359,35],'The man with the spoon seems to have spotted us. We could watch the card game for quite a while before the young player noticed us, or the men cheating him.','359_1','35_2','Hands at the table')}
  <div class="row">${link('imprints','Whose name is on the page?')}${link('gallery','Gallery')}</div></section>`
  return
 }
 if(page==='imprints'){
  main.innerHTML=`<section><small>Embroidery, manuscripts and print · 1250–1600</small><h1>Whose name is on the page?</h1>
  <p>One woman survives in the royal accounts. Another wound her name round a portrait. By the sixteenth century a single sheet might credit a designer, an engraver and a publisher. Follow twelve careers through the clues their work has left behind.</p>
  ${pair('A name and a likeness',[343,344],'Maria tells us in her own words what she did. Mabel’s work is harder to picture. The English chasuble is a later example of the embroidery her royal customers bought. None of the garments here can be attributed to her.','343_1','344_1','Evidence on cloth and parchment')}
  ${pair('Finding a name',[345,346],'A whole family appears in the branches of a tree. At the back of a law book, six lines identify the woman who printed it.','345_1','346_1','Names in a tree and in a colophon')}
  ${pair('Two shops in the rue Saint-Jacques',[347,348],'The shops competed for business and faced a common problem with paper. A husband’s name could still help sell books after his death.','347_2','348_1','The printers’ devices')}
  ${pair('Working for Hieronymus Cock',[349,350],'How much detail can an engraver fit on a plate before the scene becomes hard to read? Cock’s commissions ranged from an army of elephants to a household in financial trouble.','349_1','350_1','Space in a crowded print')}
  ${pair('The Wierix brothers',[351,352],'The cousins meeting in a doorway are easy to spot, as is the whale on a Dutch beach. In both prints a much smaller gathering in the distance changes the story.','351_2','352_1','The Visitation and Three Beached Whales')}
  ${pair('A musician and a hand',[353,354],'Jan Sadeler names his fellow court servant. Hendrick Goltzius gives us a self-portrait without a face.','353_2','354_1','Follow the hatching')}
  <div class="row">${link('retables','From Barcelona to Ferrara')}${link('gallery','Gallery')}</div></section>`
  return
 }
 if(page==='retables'){
  main.innerHTML=`<section><small>Iberia and northern Italy · c. 1380–1535</small><h1>From Barcelona to Ferrara</h1>
  <p>Two hundred florins for an altarpiece, woodwork extra. A painter’s protest over his pay. A mother’s complaint about the colour of her son’s hair. Follow twelve artists through the decisions that went into a picture.</p>
  ${pair('The hazards of sainthood',[331,332],'A fisherman sinks into the water. A rider drives a lance into a dragon whose scales stand proud of the paint.','331_1','332_1','Follow the lines of action')}
  ${pair('Office holders',[333,334],'Five councillors want their faces remembered. A new bishop sits still for the most delicate part of a ceremony.','333_1','334_1','Find the most important face')}
  ${pair('A place for the people who paid',[335,336],'A knight prays in one picture, a couple in the other. There is barely a gap between them and the events they contemplate.','335_1','336_1','Where the donors kneel')}
  ${pair('The cost of invention',[337,338],'A Muse holds a branch of cherries. A saint displays a much stranger crop.','337_1','338_2','Inspect the stems')}
  ${pair('Below the throne',[339,340],'One painter finds room for a view of a port, the other for eleven children.','339_1','340_1','Compare the two altarpieces')}
  ${pair('Reading at the window',[341,342],'The folded letter and the open prayer book lie so close to the picture’s edge that we almost have a reader’s view of them.','341_1','342_1','How much can we read?')}
  <div class="row">${link('chapels','Chapels and courts')}${link('gallery','Gallery')}</div></section>`
  return
 }
 if(page==='chapels'){
  main.innerHTML=`<section><small>Tuscany and the northern courts · c. 1315–1440</small><h1>Chapels and courts</h1>
  <p>Who gets the credit for a picture? Meet two brothers working on different surfaces in the same chapel, a designer whose altarpiece goes by another man’s name and a grocer who supplied a crucial clue in Dijon.</p>
  ${pair('A hand without a child',[319,320],'A boy tugs at a veil. A later painter decides what to put in an empty space.','319_1','320_1','Follow the hands')}
  ${pair('The Cione brothers',[321,322],'In the Strozzi chapel you need only turn to the left to go from Andrea’s intimate ceremony to the immense crowd painted by his brother Nardo.','321_1','322_1','Two walls of the Strozzi chapel')}
  ${pair('Working above the spectator',[323,324],'How do you keep a story together across the walls of a chapter house or a choir?','323_1','324_1','Look past the windows')}
  ${pair('The duke’s blue',[325,326],'In 1403 two painters in the duke’s household were to share a consignment of expensive blue. Broederlam had already finished his altarpiece.','325_1','326_1','Blue on two cloaks')}
  ${pair('A blade and a wheel',[327,328],'A court painter takes us to an execution. A sculptor turns a weapon into a jewel.','327_1','328_1','Find the instruments of martyrdom')}
  ${pair('Close to the king',[329,330],'A drawing could travel between workshops. A king’s badge could travel all the way to heaven.','329_1','330_1','Inspect the royal profiles')}
  <div class="row">${link('earlygold','Gold on wood, walls and parchment')}${link('gallery','Gallery')}</div></section>`
  return
 }
 if(page==='earlygold'){
  main.innerHTML=`<section><small>Italy and Paris · c. 1255–1375</small><h1>Gold on wood, walls and parchment</h1>
  <p>How close could you get to a picture? The friars in a choir saw a different painting from the people in the nave. A princess could hold an entire landscape in her hand.</p>
  <p>${link('compare/313_2/314_2','Begin with two portraits of Francis →')}</p>
  ${pair('Two sides of an altar',[313,314],'A friar opens his book. Three prisoners kneel under a sword. Who could see these small incidents from the floor of a church?','313_1','314_1','Follow the hands')}
  ${pair('Gold at two distances',[315,316],'How much space do you need around a deathbed? In Rome the mosaicist had the sweep of an apse at his disposal. In Paris the mourners had to fit inside a letter.','315_1','316_2','Find the bed below Torriti’s throne')}
  ${pair('Families in the book trade',[317,318],'In Paris a widow kept a business going after her husband’s death. A daughter worked beside her father. Knowing who ran a workshop still leaves us with the puzzle of who painted a particular page.','317_1','318_1','Evidence beyond the painted border')}
  <div class="row">${link('a194','Jean Pucelle')}${link('a81','Pietro Cavallini')}${link('gallery','Gallery')}</div></section>`
  return
 }
 if(page==='printshops'){
  main.innerHTML=`<section><small>Augsburg, Nuremberg and Frankfurt · Sixteenth century</small><h1>From plate to press</h1>
  <p>A dog changes direction. A date changes on a copperplate. A cut made for one book goes on earning its keep in another. Follow a design from the bench to the reader.</p>
  <p>${link('compare/307_1/307_2','Begin with the original iron plate and its impression →')}</p>
  ${pair('What a mark can tell us',[307,308],'Hopfer borrowed a pine cone from Augsburg. Sebald Beham left a set of initials which gave him an extra name.','307_2','308_1','Find the marks')}
  ${pair('A change of scale',[309,310],'Nuremberg expelled both engravers. It later appointed one of them city painter.','309_2','310_2','Hands in the paintings')}
  ${pair('Pages for Frankfurt',[311,312],'A block cutter appears in print himself. Elsewhere a publisher finds a fresh use for an artist’s work after his death.','311_2','312_1','From woodblock to printed page')}
  <div class="row">${link('prints','Dürer in print')}${link('portugalcourt','The king’s painters and sculptors')}${link('gallery','Gallery')}</div></section>`
  return
 }
 if(page==='portugalcourt'){
  main.innerHTML=`<section><small>Portugal · Sixteenth century</small><h1>The king’s painters and sculptors</h1>
  <p>In 1533 a monastery required three altarpieces. Three painters were available. Which of them signed for the work, and what did the others promise to do?</p>
  ${pair('A contract between friends',[301,302],'At the execution in Tomar and the imperial procession in Coimbra, we see much of the ceremony over somebody else’s shoulder.','301_1','302_1','What the witnesses hide')}
  ${pair('Who belongs to the royal family?',[303,304],'The bridegroom in the Lisbon picture may be a king. The boy in the signed portrait certainly is. He’s eleven.','303_1','304_1','Follow the feet')}
  ${pair('From a page to a palace chapel',[305,306],'The heavens fit inside a book. The miniature façade in the palace chapel stands four and a half metres high.','305_1','306_3','Light on the page and in the chapel')}
  <div class="row">${link('a161','Vasco Fernandes in Viseu')}${link('spanishcourt','From court to cathedral')}${link('gallery','Gallery')}</div></section>`
  return
 }
 const britain=page==='tudorfaces'
 main.innerHTML=`<section><small>${britain?'Tudor England':'Spain'} · Sixteenth century</small><h1>${britain?'Who sat for this portrait?':'From court to cathedral'}</h1>
 ${britain?`
 <p>Six artists, one surviving signature written twice and a soldier in search of a name. What can we establish about the person on either side of the easel?</p>
 ${pair('Gold on oak',[289,290],'The red behind the queen still sets off her silhouette. Almost all the blue behind the man has disappeared.','289_1','290_1','What remains of the backgrounds')}
 ${pair('The evidence of lace',[291,294],'Neither of the women’s portraits in the comparison has a secure signature. The painters have left us a remarkably detailed record of the lace each woman wore.','291_2','294_2','The construction of a ruff')}
 ${pair('Father and son',[292,293],'From a road outside Bruges to the whole of England in a single generation.','292_3','293_1','Find the women on the maps')}
 <p>${link('spanishcourt','From court to cathedral →')}</p>`:`
 <p>A little girl becomes a ruler. A painting leaves its altar for a royal collection. Follow six artists between the palace and the church.</p>
 ${pair('Isabel and her sister',[295,296],'An absence in the later portrait has a family history.','295_1','296_1','Find Isabel in both pictures')}
 ${pair('The high altar',[297,299],'The panel now in Madrid once sat at the foot of a much larger altarpiece in Valencia. At Astorga the panels are still together, so we can judge how far a worshipper had to look up.','297_1','299_1','The view from the church floor')}
 ${pair('Shepherds arrive',[298,300],'The light at the manger is quite different in the two Adorations, one in Seville Cathedral and the other at El Escorial.','298_1','300_3','What remains visible in shadow?')}
 <p>${link('tudorfaces','Who sat for this portrait? →')}</p>`}
 <div class="row">${link('lowstudios','Inside the painter’s studio')}${link('gallery','Gallery')}</div></section>`
}
