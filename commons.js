// A second, independently filterable collection. Never replace the curated IDs.
const catalogueCache=new Map()
const htmlText=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function sourceLink(url,title){
 if(!/^https?:\/\//.test(url))return htmlText(title)
 return outside(htmlText(url),htmlText(title))
}
function archiveFor(a){
 if(a.noArchive)return Promise.resolve([])
 if(!catalogueCache.has(a.id)){
  const task=fetch('commons/'+a.id+'.json'+(a.id==='a2'?'?v=q01':'')).then(r=>{
   if(!r.ok)throw Error('Catalogue unavailable')
   return r.json()
  }).then(data=>data.works.map(w=>({...w,artist:a.title,aid:a.id})))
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
 <select aria-label="Filter by catalogue status"><option value="">All records</option><option value="period">Dated 1250–1600</option><option value="outside">Outside 1250–1600</option><option value="undated">Undated</option><option value="qualified">Qualified attribution</option><option value="source">Source only</option></select>
 <select aria-label="Order the catalogue"><option value="date">By date</option><option value="title">By title</option><option value="museum">By collection</option></select>
 </div>
 <div class="row"><span role="status" class="archive-count">Loading catalogue…</span>
 ${a&&!standalone?link('commons/'+a.id,'Open the catalogue →'):''}</div>
 <p class="hint">Records without a verified reuse category remain searchable, but open at the source rather than displaying an image here. Recognized licence labels are not a substitute for an individual rights audit.</p><div class="grid entries"></div><div class="archive-end"></div></div>`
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
  caption.innerHTML=`<b>${index+1} / ${list.length}</b> · ${htmlText(w.artist)} · ${sourceLink(w.source,w.title)}${' · '+htmlText(archiveDate(w))}${w.qualified?' · Qualified attribution':''}<br>${htmlText(w.by)} · ${sourceLink(w.license||w.source,w.lic)}`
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
function archiveImageAllowed(w){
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
 <small>${link(w.aid,w.artist)}${w.qualified?' · Qualified attribution':''}</small>
 <h3>${title}</h3><p class="hint">${detail}</p>
 <div class="credit">${sourceLink(w.source,'Original on Commons')}${w.id?' · '+sourceLink('https://www.wikidata.org/wiki/'+w.id,'Object record'):''}</div>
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
  results=rows.filter(w=>archiveMatches(w,statusFilter.value)&&(!kind.value||kind.value===w.kind)&&words.every(s=>norm([w.artist,w.title,w.museum,w.year,w.kind,w.file].join(' ')).includes(s)))
  const value=w=>order.value==='date'?(w.year||'9999'):(w[order.value]||'￿')
  results.sort((a,b)=>value(a).localeCompare(value(b))||a.title.localeCompare(b.title))
  shown=0;grid.replaceChildren();more()
 }
 query.oninput=kind.onchange=statusFilter.onchange=order.onchange=filterRecords
 filterRecords()
}
