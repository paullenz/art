// A second, independently filterable collection. Never replace the curated IDs.
const heritageFiles=new Set(["Ambrogio lorenzetti, allegoria del comune di siena, 1344, secondo semestre (siena, archivio di stato, museo delle biccherne) 01.jpg", "Ambrogio lorenzetti, madonna col bambino e santi, 1340 (siena, s. pietro in castelvecchio) con redentore (si., museo diocesano) 01.jpg", "Ambrogio lorenzetti, madonna col bambino, 1340 (si, palazzo pubblico) 01.jpg", "Andrea del verrocchio e bottega, morte di francesca pitti tornabuoni, forse da s.m. sopra minerva a roma, 1477 ca. 01.jpg", "Andrea mantegna e collaboratori, pala del preziosissimo sangue, 1500-10 ca. 03.JPG", "Andrea mantegna, cristo con l'animula della madonna, 1462, 03.jpg", "Andrea mantegna, sacra famiglia con una santa (verona, castelvecchio) 00,0.jpg", "Andrea previtali e giovanni bellini, allegorie, 1490 ca. 01.JPG", "Beato angelico e lorenzo monaco, pala di santa trinita (deposizione e santi), ante 1432, 01.jpg", "Beato angelico, croce dipinta, 1423 ca.jpg", "Beato angelico, madonna dell'umiltà e santi g. battista, domenico, francesco e paolo, 1425-30, 01.jpg", "Bottega del 1473, tavolette di s. bernardino, 1473, da oratorio di s. bernardino a pg, cieco risanato post mortem.jpg", "Bottega di pieter van aelst su dis. di raffaello, arazzo per la sistina, bordura con stagioni (musei vaticani) 01.jpg", "Cella 39, benozzo gozzoli e aiuti, adorazione dei magi, 1442-43 circa 01.jpg", "CrocifissoCimabue-Arezzo-Photo taken by Senet. April 20, 2010-Perspective correction, crop and blackframe with GIMP by Paolo Villa 2019.jpg", "Desiderio da settignano (già attr. a donatello), ritratto di niccolò da uzzano, 1450 ca., da pal. capponi-da uzzano.jpg", "Donatello o collaboratore, due madonne da tabernacoli lucchesi, 1400-1425 ca. 01.JPG", "Donatello, marzocco, 1420, 02.jpg", "Donatello, protome monumentale di cavallo (testa carafa), 1456 (napoli, mann) 08.jpg", "Donatello, san marco, 1411-13, 01.JPG", "Donatello, testa barbuta, forse un profeta, 1455 ca. (bargello) 02.jpg", "Filippo Brunelleschi (attr.) e Donatello, san pietro, 1408-13, 02.JPG", "Giovanni bellini, testa di cristo e cartiglio, da una trasfigurazione, 00.jpg", "Giusto d'andrea, basamento del ciclo di sant'egidio, 1439-70.JPG", "Incredulità di san Tommaso di Andrea di Cione detto il Verrocchio,1.JPG", "Jacopo Tintoretto 087.jpg", "Jacopo Tintoretto 096.jpg", "Jacopo tintoretto, profeta 01.jpg", "Jacopo, gentile e giovanni bellini, polittico della madonna, da s.m. della carità, 1464-70 ca., 01.JPG", "Jacopo, gentile e giovanni bellini, polittico della natività, da s.m. della carità, 1464-70 ca., 01.JPG", "Jacopo, gentile e giovanni bellini, polittico di s. lorenzo, da s.m. della carità, 1464-70 ca., 01.JPG", "Lorenzo ghiberti, santo stefano, 1427-28, 01.JPG", "Madonna col Bambino e i Santi Cecilia, Marina, Teodoro, Cosma e Damiano di Jacopo Tintoretto (1).JPG", "Michelangelo buonarroti (attr. o seguace), pietà di palestrina, forse 1555 ca., da S. Rosalia a palestrina 03.JPG", "Michelangelo's David - right view 2.jpg", "Museo di orsanmichele, lorenzo ghiberti, san matteo 01.JPG", "Perugia, cappella san severo 01.jpg", "Perugino, crocifissione con la maddalena, la madonna, s. giovanni e i ss. bernardo e benedetto, 1493-96, 01 (cropped).JPG", "Perugino, crocifissione con maria dolente e san girolamo, 1496-1503 (fi, cenacolo di fuligno) 01.jpg", "Pietro perugino, san sebastiano, post 1490.jpg", "Raffaello, trinità (1505-1508) e santi del perugino (1521), 01.jpg", "San Giovanni Battista di Lorenzo Ghiberti,3.JPG", "Sandro botticelli e bottega, venere pudica, 1485-90 ca. (galleria sabauda) 01.jpg", "The Feast in the House of Levi by Paolo Veronese (edited 2).jpg", "Tintoretto, madonna col bambino coi ss. caterina d'a., scolastica, pietro, agostino, battista e paolo, 1547-49 ca. 01.jpg", "Tomba di giuliano de' medici, 1524-34, il giorno 06,1.jpg", "Tomba di giuliano de' medici, 1524-34, la notte 01.jpg", "Tomba di lorenzo de' medici, 1531, aurora 02.jpg", "Tomba di lorenzo de' medici, 1531-32, crepuscolo 02.jpg"])
function heritageNotice(flag){
 return flag?' · '+sourceLink('https://commons.wikimedia.org/wiki/Template:Italy-MiBAC-disclaimer/en','Italian cultural heritage notice'):''
}
const catalogueCache=new Map()
const htmlText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function sourceLink(url,title){
 if(!/^https?:\/\//.test(url))return htmlText(title)
 return outside(htmlText(url),htmlText(title))
}
// Interpret problem dates separately from the unchanged source records.
const archiveRevisions={
 Q860569:{year:'1490',dateLabel:'Founded 1135 · c. 1490 commission for the chapter house and great cloister with Amadeo. The great cloister was demolished. This view shows the complex.',qualified:true,dateSources:[['Politecnico di Milano · building phases','https://re.public.polimi.it/retrieve/e7181bc3-c5ea-4d51-bda6-5af77c508549/2022_Architettura%20di%20Egizio%20Nichelli.pdf#page=47'],['Chiaravalle Abbey · surviving buildings','https://abbaziadichiaravalle.it/abbazia/']]},
 Q1814304:{year:'1500',dateLabel:'Early 16th century · design disputed between Bramante, Antonio da Sangallo the Younger and Baldassarre Peruzzi',qualified:true,dateSources:[['Roma Capitale · building and attribution','https://turismoroma.it/it/luoghi/chiesa-di-san-giovanni-oleo']]},
 Q1450935:{year:'1515',dateLabel:'1514–17 · room campaign under Raphael with workshop participation. The coronation took place in 800.',qualified:true,dateSources:[['Vatican Museums · the event','https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-dell-incendio-di-borgo/incoronazione-di-carlo-magno.html'],['Vatican Museums · workshop and dates','https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-dell-incendio-di-borgo/stanza-dell-incendio-di-borgo.html']]}
}
function archiveEntry(w,a){
 const row={...w,...archiveRevisions[w.id],artist:a.title,aid:a.id}
 // Qualify the photograph, independently of the artist or depicted object.
 if(w.file==='Medicibib.jpg')row.by='Richardfabi~commonswiki (photographer by own account in upload history, assumed in Commons metadata)'
 if(w.file==='Taddei Tondo.JPG')row.by='Ham II (presumed photographer) · background removed by PawełMM'
 const modern=/P\.1947\.Lf\.41\b/i.test(w.file)
 if(modern||/\bcopy after\b/i.test(w.file)){
   row.qualified=true
   row.copyNotice=modern?'Courtauld P.1947.Lf.41 · modern copy series after Botticelli':'Commons filename identifies a copy after '+a.title+' · verify the maker at source'
 }
 return row
}
function archiveQualification(w){
 return w.copyNotice?' · '+htmlText(w.copyNotice):w.qualified?' · Qualified attribution':''
}
function archiveFor(a){
 if(a.noArchive)return Promise.resolve([])
 if(!catalogueCache.has(a.id)){
  const task=fetch('commons/'+a.id+'.json'+(a.id==='a2'?'?v=q01':'')).then(r=>{
   if(!r.ok)throw Error('Catalogue unavailable')
   return r.json()
  }).then(data=>data.works.map(w=>archiveEntry(w,a)))
  catalogueCache.set(a.id,task)
  task.catch(()=>catalogueCache.delete(a.id))
 }
 return catalogueCache.get(a.id)
}
function archiveShell(id,standalone=false){
 const a=entry(id)
 return `<div class="archive" id="archive"><small>Wikimedia Commons · Study collection</small>
 <h2>${a&&!standalone?'More works associated with '+a.title:'Browse the wider collection'}</h2>
 <p class="hint">Drawn from Wikidata, Wikimedia Commons artist galleries and the English Wikipedia list of works by Titian. Titles and dates follow catalogue descriptions. Association with an artist does not guarantee authorship. Catalogue dates are approximate and may refer to a building or a later copy. The catalogue includes studies, details and related versions. Attributions can change. Check the linked records before citing a work.</p>
 <div class="row">
 <input type="search" aria-label="Search the wider collection" placeholder="Search titles, museums or artists">
 <select aria-label="Filter by type"><option value="">All types</option></select>
 <select aria-label="Filter by catalogue status"><option value="">All records</option><option value="period">Dated 1250–1600</option><option value="outside">Outside 1250–1600</option><option value="undated">Undated</option><option value="copy">Possible copies</option><option value="qualified">Qualified attribution</option><option value="source">Source only</option></select>
 <select aria-label="Order the catalogue"><option value="date">By date</option><option value="title">By title</option><option value="museum">By collection</option></select>
 </div>
 <div class="row"><span role="status" class="archive-count">Loading catalogue…</span>
 ${a&&!standalone?link('commons/'+a.id,'Open the catalogue →'):''}</div>
 <p class="hint">Records with unresolved reuse or attribution questions remain searchable, but open at the source rather than displaying an image here. Recognized licence labels are not a substitute for an individual rights audit.</p><div class="grid entries"></div><div class="archive-end"></div></div>`
}
function archivePage(id){
 const a=publishedArtists.find(x=>x.id===id)
 main.innerHTML=`<section><small>Gallery / Catalogue</small><h1>${a?a.title:'Art on Commons'}</h1><div class="row"><select aria-label="Choose an artist" onchange="location.hash=this.value"><option value="commons">All artists</option>${[...publishedArtists].sort((x,y)=>x.title.localeCompare(y.title)).map(x=>`<option value="commons/${x.id}" ${a===x?'selected':''}>${x.title}</option>`).join('')}</select>${a?link(a.id,'Read the biography →'):''}${link('gallery','Selected works →')}</div>${archiveShell(a?.id,true)}</section>`
 loadArchive(a)
}
function viewLarge(list,start){
 const dialog=$('dialog'),controls=$('#controls'),viewer=$('#viewer')
 let index=start
 const caption=document.createElement('div')
 caption.className='viewer-credit'
 caption.setAttribute('aria-live','polite')
 function arrow(step,label){
  const button=document.createElement('button')
  button.type='button'
  button.textContent=step>0?'→':'←'
  button.setAttribute('aria-label',label)
  button.onclick=()=>draw(step)
  return button
 }
 const prev=arrow(-1,'Previous artwork'),next=arrow(1,'Next artwork')
 if(list.length>1)controls.prepend(prev,next)
 dialog.append(caption)
 dialog.classList.add('collection-view')
 function draw(step){
  index=(index+step+list.length)%list.length
  const w=list[index]
  const pic=document.createElement('img')
  pic.alt=w.title
  pic.onerror=()=>{
   if(!pic.isConnected)return

   if(pic.getAttribute('src')!==w.thumb)pic.src=w.thumb
   else viewer.innerHTML='<p class="viewer-error">'+sourceLink(w.source,'Open the original on Wikimedia Commons')+'</p>'
  }
  viewer.replaceChildren(pic)
  pic.src=w.large||w.thumb
  scale=1
  viewer.scrollTo(0,0)
  caption.innerHTML=`<b>${index+1} / ${list.length}</b> · ${htmlText(w.artist)} · ${sourceLink(w.source,w.title)}${' · '+htmlText(archiveDate(w))}${archiveQualification(w)}<br>${htmlText(w.by)} · ${sourceLink(w.license||w.source,w.lic)}${heritageNotice(heritageFiles.has(w.file))}`
 }
 function key(e){
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
   e.preventDefault()
   draw(e.key==='ArrowRight'?1:-1)
  }
 }
 dialog.addEventListener('keydown',key)
 dialog.addEventListener('close',()=>{
  prev.remove();next.remove();caption.remove()
  dialog.classList.remove('collection-view')
  dialog.removeEventListener('keydown',key)
  viewer.replaceChildren()
 },{once:true})
 draw(0)
 dialog.showModal()
}
// Show images only with a recorded, recognized reuse status; unverified items remain discoverable at source.
const reviewFiles=new Set(["Pulpito di Donatello e Michelozzo - Duomo di Prato.jpg", "Taddei Tondo.JPG", "Bosch - Haywain Triptych (1512-1515).jpg", "The Haywain Triptych, 干草车.jpg"])
function archiveImageAllowed(w){
 if(heritageFiles.has(w.file)||reviewFiles.has(w.file))return false
 if(!w.by?.trim() || !w.source?.startsWith('https://commons.wikimedia.org/wiki/File:'))return false
 if(w.lic==='Public domain')return true
 const path=(w.license||'').replace(/^https?:\/\/creativecommons\.org\//,'/').replace(/\/(deed\.en)?$/,'')
 if(w.lic==='CC0')return path==='/publicdomain/zero/1.0'
 const m=/^CC (BY(?:-SA)?) (2\.0|2\.5|3\.0|4\.0)(?: ([a-z]{2}))?$/.exec(w.lic)
 return !!m && path==='/licenses/'+m[1].toLowerCase()+'/'+m[2]+(m[3]?'/'+m[3]:'')
}
function archivePeriod(w){
 if(!/^\d{1,4}$/.test(w.year))return 'undated'
 return +w.year>=1250 && +w.year<=1600?'period':'outside'
}
function archiveMatches(w,key){
 if(key==='copy')return !!w.copyNotice
 if(key==='qualified')return w.qualified
 if(key==='source')return !archiveImageAllowed(w)
 return !key||archivePeriod(w)===key
}
function archiveDate(w){
 if(w.dateLabel)return w.dateLabel
 if(!w.year)return 'Undated'
 return archivePeriod(w)==='outside'?'Catalogue year '+w.year+' · outside 1250–1600, check the source':'c. '+w.year
}
function archiveCard(w,list,index){
 const card=document.createElement('article')
 card.className='archive-card'
 const title=htmlText(w.title)
 const detail=[archiveDate(w),w.kind,w.museum].filter(Boolean).map(htmlText).join(' · ')
 const permitted=archiveImageAllowed(w)
 card.innerHTML=`${permitted?`<button class="art-open" aria-label="Enlarge ${title}"><img loading="lazy" decoding="async" alt="${title}"></button>`:`<div class="art-fallback"><p>Image rights require review.</p>${sourceLink(w.source,'View at source ↗')}</div>`}
 <small>${link(w.aid,w.artist)}${archiveQualification(w)}</small>
 <h3>${title}</h3><p class="hint">${detail}</p>
 <div class="credit">${sourceLink(w.source,'Original on Commons')}${heritageNotice(heritageFiles.has(w.file))}${w.id?' · '+sourceLink('https://www.wikidata.org/wiki/'+w.id,'Object record'):''}</div>
 ${w.dateSources?'<p class="hint">'+w.dateSources.map(([title,url])=>sourceLink(url,title)).join(' · ')+'</p>':''}
 <details><summary>Image credit · ${htmlText(w.lic)}</summary>${htmlText(w.by)} · ${sourceLink(w.license||w.source,w.lic)}</details>`
 if(!permitted)return card
 const pic=card.querySelector('img')
 pic.onerror=()=>{card.querySelector('.art-open').outerHTML=`<div class="art-fallback">${sourceLink(w.source,'View image at Commons')}</div>`}
 pic.src=w.thumb
 card.querySelector('button').onclick=()=>{const allowed=list.filter(archiveImageAllowed);viewLarge(allowed,allowed.indexOf(w))}
 return card
}
async function loadArchive(a){
 const root=$('#archive')
 const status=root.querySelector('.archive-count'),grid=root.querySelector('.entries'),end=root.querySelector('.archive-end')
 const [query,kind,statusFilter,order]=root.querySelectorAll('input,select')
 let rows=[],shown=0,results=[],misses=0
 const artists=a?[a]:publishedArtists
 const batch=await Promise.allSettled(artists.map(archiveFor))
 if(!root.isConnected)return
 batch.forEach(r=>{if(r.status==='fulfilled')rows.push(...r.value);else misses++})
 if(!rows.length){
  status.textContent='No catalogue loaded. '
  const retry=document.createElement('button')
  retry.textContent='Try again'
  retry.onclick=()=>loadArchive(a)
  status.append(retry)
  return
 }
 const unique=new Set()
 rows=rows.filter(w=>{if(unique.has(w.file))return false;unique.add(w.file);return true})
 for(const k of [...new Set(rows.map(w=>w.kind).filter(Boolean))].sort())kind.add(new Option(k,k))
 function more(){
  const next=results.slice(shown,shown+24)
  grid.append(...next.map((w,i)=>archiveCard(w,results,shown+i)))
  shown+=next.length
  status.textContent=shown+' of '+results.length.toLocaleString('en-GB')+' records'+(misses?' · '+misses+' catalogues unavailable':'')
  end.replaceChildren()
  if(!results.length)end.textContent='No matches. Try another subject or choose All types.'
  if(shown<results.length){
   const button=document.createElement('button')
   button.textContent='Show '+Math.min(24,results.length-shown)+' more'
   button.onclick=more
   end.append(button)
  }
 }
 function filterRecords(){
  const words=norm(query.value.trim()).split(/\s+/)
  results=rows.filter(w=>archiveMatches(w,statusFilter.value)&&(!kind.value||kind.value===w.kind)&&words.every(s=>norm([w.artist,w.title,w.museum,w.year,w.dateLabel,w.copyNotice,w.kind,w.file].join(' ')).includes(s)))
  const value=w=>order.value==='date'?(w.year||'9999'):(w[order.value]||'￿')
  results.sort((a,b)=>value(a).localeCompare(value(b))||a.title.localeCompare(b.title))
  shown=0;grid.replaceChildren();more()
 }
 query.oninput=kind.onchange=statusFilter.onchange=order.onchange=filterRecords
 filterRecords()
}
