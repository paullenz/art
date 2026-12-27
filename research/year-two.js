const yearTwo=(()=>{
 const weeks=new Map()
 const fields={first:'First reading',source:'Source test',defence:'Tutorial defence',visit:'Gallery observation',essay:'Essay'}
 function board(progress){
 const rows=from=>[...weeks].filter(([,w])=>w.n>=from&&w.n<from+8).map(([id,w])=>`<a class="weekRow" href="#course/${id}"><small>${w.n-from+1}</small><img src="${w.pair[0].src}" alt=""><div><h3>${w.title}</h3><span>${w.lead}</span></div><small>${progress[id]?.done?'Complete':'Open'}</small></a>`).join('')
 return `<div class="courseTerm" id="secondYear"><small>Year Two · Art, power and society · Term 4</small><h2>Baroque and the Counter-Reformation</h2>
 <p>Start with what a spectator can see. Then test your reading against a document, a rival interpretation and a change of setting. Each week has a separate notebook. Your Year One portfolio keeps its original weighting.</p>
 ${rows(1)}</div>
 <div class="courseTerm" id="termFive"><small>Year Two · Art, power and society · Term 5</small><h2>Dutch commerce and art</h2>
 <p>Follow the sale of an image from the workbench to the collector’s room. What can a price explain about the way a picture looks?</p>${rows(9)}</div>`
 }
 function notes(progress){
 return [...weeks].map(([id,w])=>{
 const d=progress[id]
 if(!d)return ''
 const rows=Object.entries(fields).filter(([k])=>d[k]).map(([k,v])=>v+'\n'+d[k])
 if(w.choices[d.pick])rows.unshift(...w.choices[d.pick])
 return rows.length||d.done?'\n\nYear Two · Week '+w.n+' · '+w.title+'\n'+(d.done?'Complete':'Open')+'\n'+w.question+'\n\n'+rows.join('\n\n'):''
 }).join('')
 }
 function render(id,d,save,input,actions){
 const w=weeks.get(id),ids=[...weeks.keys()],i=ids.indexOf(id)
 const nav=`<div class="courseNav">${link('course','← Course overview')}${i?link('course/'+ids[i-1],'← Previous week'):''}${i+1<ids.length?link('course/'+ids[i+1],'Next week →'):''}</div>`
 main.innerHTML=`<section class="course week">${nav}<small>Year Two · Term ${4+Math.floor((w.n-1)/8)} · Week ${1+(w.n-1)%8} · 120 minutes plus writing</small>
 <h1>${w.title}</h1><div class="courseText"><p class="lead">${w.lead}</p><p>${w.aim}</p><p>${w.opening}</p></div>
 <div class="coursePair">${w.pair.map((o,j)=>`<figure style="min-width:0;margin:0;overflow-wrap:anywhere"><div class="paperImage"><img src="${o.src}" alt="${o.alt}" loading="eager"></div><figcaption><b>${o.name}</b> ${o.record?link(o.record,'Object record'):''}<br>${o.meta}<br>${outside(o.url,'Collection or study')} · ${outside(o.rights||'https://commons.wikimedia.org/wiki/File:'+o.file,'Image source')}<br><span class="hint">${o.credit}</span></figcaption><label class="courseNote">Zoom ${'AB'[j]} <input style="max-width:100%" type="range" min="1" max="4" step=".25" value="1"></label></figure>`).join('')}</div>
 <div class="courseText"><button type="button" id="syncPair" aria-pressed="false">Link zoom</button>
 <p class="hint">Enlarge either picture and scroll within it. Link the controls to compare details at the same magnification. Screen sizes do not represent the original scale.</p>
 <h2>First encounter · 15 minutes</h2>${w.look}${input('first',w.predict)}
 <h2>Lecture · 30 minutes</h2>${w.lecture}
 ${setReading(id,23+w.n)}
 <h2>Reading seminar · 25 minutes</h2>${w.read}
 ${input('source',w.test)}
 <details class="courseBox"><summary>After writing · compare your inference</summary>${w.check}</details>
 <h2>Tutorial · 20 minutes</h2><fieldset style="min-width:0"><legend>Choose a position to defend</legend>
 ${w.choices.map(([claim],j)=>`<label style="display:block;padding:8px 0"><input type="radio" name="argument" value="${j}"> ${claim}</label>`).join('')}</fieldset>
 <p id="challenge" aria-live="polite"></p>${input('defence','Reply in 150 words. Concede one point, then defend what remains.')}
 <h2>Fieldwork · optional</h2>${w.field}
 ${input('visit','Record the object, date, viewing conditions and a detail that changed your argument. Identify digital visits.')}
 <h2>Writing for assessment</h2><p><b>${w.question}</b> ${w.task}</p>
 <p>Marks out of 100 · 30 for close comparison, 25 for historical evidence, 25 for the force of your argument and its strongest objection, 20 for structure and citations. ${w.standard}</p>
 ${input('essay','Year Two essay · include references')}
 <details class="courseBox"><summary>Review your change of mind</summary><p id="reflection" style="white-space:pre-wrap"></p></details>
 <label class="finishWeek"><input id="completedYearTwo" type="checkbox"> I’ve completed this week</label>
 <p>Download the course notes and share the relevant section in chat for marking. The Year One private submission forms remain separate. Nothing is sent automatically.</p>${actions}</div>${nav}</section>`
 const ranges=[...main.querySelectorAll('input[type=range]')],sync=$('#syncPair')
 function magnify(r){const p=r.closest('figure').querySelector('img');p.style.width=r.value*100+'%';p.style.maxHeight=r.value*65+'vh'}
 function move(r){for(const el of ranges)if(el===r||sync.getAttribute('aria-pressed')==='true'){el.value=r.value;magnify(el)}}
 ranges.forEach(r=>r.oninput=()=>move(r))
 sync.onclick=()=>{const on=sync.getAttribute('aria-pressed')==='false';sync.setAttribute('aria-pressed',String(on));sync.textContent=on?'Unlink zoom':'Link zoom';if(on)move(ranges[0])}
 const refresh=()=>$('#reflection').textContent=['first','source','defence'].map(k=>fields[k]+'\n'+(d[k]||'No answer yet.')).join('\n\n')
 for(const k of Object.keys(fields)){
 const el=$('#'+k);el.value=d[k]||''
 const count=()=>$('#'+k+'Count').textContent=(el.value.match(/\S+/g)||[]).length+' words'
 count();el.oninput=()=>{d[k]=el.value;count();refresh();save()}
 }
 refresh()
 const challenge=()=>$('#challenge').textContent=w.choices[d.pick]?.[1]||'Choose a claim for a follow-up question.'
 for(const el of main.querySelectorAll('[name=argument]')){el.checked=d.pick===Number(el.value);el.onchange=()=>{d.pick=Number(el.value);challenge();save()}}
 challenge()
 const done=$('#completedYearTwo');done.checked=!!d.done;done.onchange=()=>{d.done=done.checked;save()}
 }
 return {weeks,board,notes,render}
})()
