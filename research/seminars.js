const seminars=(()=>{
 const list=new Map()
 const labels={before:'First verdict',revision:'Revised verdict',reply:'Tutorial reply',essay:'Essay draft'}
 function links(n){
 return [...list].filter(([id,s])=>!n||s.weeks.includes(n)).map(([id,s])=>`<p class="fieldBack"><a href="#course/${id}">Debate ${s.num} · ${s.artist} · ${s.title} →</a></p>`).join('')
 }
 function notes(progress){
 return [...list].map(([id,s])=>{
 const d=progress[id]
 if(!d)return ''
 const entries=Object.entries(labels).filter(([k])=>d[k]).map(([k,label])=>label+'\n'+d[k])
 if(s.positions[d.choice])entries.unshift(...s.positions[d.choice])
 return entries.length?'\n\n'+s.artist+' · '+s.title+'\n'+s.question+'\n\n'+entries.join('\n\n'):''
 }).join('')
 }
 function render(id,d,save,input,actions){
 const s=list.get(id)
 main.innerHTML=`<section class="course week">
 <div class="courseNav">${link('course','← Course overview')}${s.weeks.map(n=>link('course/'+n,'Week '+n)).join(' ')}</div>
 <small>Year One · Debate ${s.num} · ${s.artist} · 65 minutes plus writing</small>
 <h1>${s.title}</h1>
 <div class="courseText"><p class="lead">${s.lead}</p><p>${s.start}</p></div>
 <div class="coursePair">${s.pair.map(k=>figure(k)).join('')}</div>
 <div class="courseText">
 <a href="#compare/${s.pair.join('/')}" target="_blank" rel="noopener">Open shared zoom in a new tab ↗</a>
 ${s.look}
 ${input('before',s.first)}
 <h2>Open the evidence · 25 minutes</h2>
 <p>Read in order. Commit to a prediction before opening each item. Reopen the pictures whenever you need them.</p>
 ${s.cards.map(([title,body],i)=>`<details class="courseBox" data-card="${i}"><summary>${i+1} · ${title}</summary>${body}</details>`).join('')}
 ${input('revision',s.revise)}
 <details class="courseBox"><summary>Compare your two verdicts</summary><p style="white-space:pre-wrap" id="reviewVerdicts"></p></details>
 <h2>Reading seminar · 20 minutes</h2>
 ${s.read}
 <h2>Defend your verdict</h2>
 <fieldset style="min-width:0"><legend>Which case will you argue?</legend>
 ${s.positions.map(([label],i)=>'<label style="display:block;padding:8px 0"><input type="radio" name="position" value="'+i+'"> '+label+'</label>').join('')}</fieldset>
 <p id="objection" aria-live="polite"></p>
 ${input('reply','Reply in 120 words. Identify the strongest surviving objection.')}
 <h2>Assessed exercise · 750 words</h2>
 <p><b>${s.question}</b> ${s.brief}</p>
 <p>Marks out of 100 · 30 for close looking, 25 for source criticism, 25 for the strength of the counterargument and 20 for clarity and references. ${s.standard}</p>
 ${input('essay','Formative essay · separate from your six weighted portfolios')}
 <p>Notes stay in this browser. Download and share the relevant section in chat for marking.</p>
 ${actions}
 <h2>Gallery test · optional</h2>${s.visit}
 <p>${link('course','Return to all debates →')}</p>
 </div></section>`
 const update=()=>$('#reviewVerdicts').textContent=['before','revision'].map(k=>labels[k]+'\n'+(d[k]||'No verdict recorded yet.')).join('\n\n')
 for(const k of Object.keys(labels)){
 const el=$('#'+k)
 el.value=d[k]||''
 const count=()=>$('#'+k+'Count').textContent=(el.value.match(/\S+/g)||[]).length+' words'
 count()
 el.oninput=()=>{d[k]=el.value;count();update();save()}
 }
 update()
 const challenge=()=>$('#objection').textContent=s.positions[d.choice]?.[1]||'Choose a position to hear a challenge.'
 for(const el of main.querySelectorAll('[name=position]')){
 el.checked=d.choice===Number(el.value)
 el.onchange=()=>{d.choice=Number(el.value);challenge();save()}
 }
 challenge()
 for(const el of main.querySelectorAll('[data-card]')){
 const k='card'+el.dataset.card
 el.open=!!d[k]
 el.ontoggle=()=>{if(!!d[k]!==el.open){d[k]=el.open;save()}}
 }
 }
 return {list,links,notes,render}
})()
