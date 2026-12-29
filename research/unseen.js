const papers=(()=>{
 const list=new Map()
 const pair=(images,question,task,review)=>({images,sections:[['Comparative analysis',question+' '+task]],review})
 list.set('unseen',{
 title:'Two pictures, one argument',short:'Paired unseen papers',weeks:[23],minutes:45,
 intro:'Three practice papers for the single-work test in week 23. Each uses two unlabelled works from the study collection. If you recognise one, choose another pair before starting. These are practice attempts and carry no portfolio weight.',
 instructions:'Allow 8 minutes to map the two images, 27 to build a comparison and 10 to challenge it. Aim for 500–650 words. Give a location another reader could find for every piece of visual evidence. You earn no marks for guessing names. The captions and a specific challenge appear when you finish.',
 rubric:'Mark out of 100. Award up to 30 for accurate observations across both images, 30 for comparison within paragraphs, 20 for explaining how a pictorial decision produces an effect and 20 for testing a serious objection. Two elegant but disconnected descriptions cannot earn the comparison marks. A first requires at least one detail that puts your own thesis at risk.',
 forms:[
 pair(['29_1','32_5'],'Which sitter gives the viewer more freedom to approach?',
 'Locate the nearest interruption between body and spectator in each picture. Compare how fabric opens or closes a route into the space. Make the case again without using a facial expression or a claim about personality.',
 'A name can encourage you to invent a biography. Cover the titles again. In A, follow the hand and the edge of the fur. In B, follow the curtain to the opening at the side. Does access to a distant view make the person any more accessible? Revise a sentence where you confused those distances.'),
 pair(['31_28','32_10'],'How does each painter make an event feel present?',
 'Distinguish a physical burden from the act of attending to one. Trace one diagonal and one exchange of looks in each work. Explain the effect of a distant incident on the apparent time of the foreground.',
 'Compare the scale of the cross against the nearest head in A with the scale of the distant scene beside the reader in B. Can you defend the word “memory” or “vision” from the image alone? Identify what the title added and what the arrangement had already established.'),
 pair(['34_4','33_3'],'Where would you stand to be sure of seeing what mattered?',
 'Begin with a spectator inside each picture. Track what is hidden from that person but available to you. Identify an incident near the edge that could support a different account of the centre.',
 'In A trace the gap around the kneeling figure. In B compare access to the body on the ground with access to the figure overhead. Does identifying a miracle explain how a crowd becomes evidence for one? Replace one narrative summary with a precise account of obstruction.')
 ]})
 const links=n=>[...list].filter(([,s])=>!n||s.weeks.includes(n)).map(([id,s])=>`<p class="fieldBack"><a href="#course/${id}">${s.short} · ${s.minutes} minutes →</a></p>`).join('')
 const label=id=>artist(W[id]).title+' · '+W[id].title
 const plain=q=>{let number=0;return q.replace(/<li>/g,()=>'\n'+(++number)+'. ').replace(/<\/(?:p|ol|small|div)>/g,'\n').replace(/<[^>]+>/g,'').replace(/\n\s*\n/g,'\n').trim()}
 function report(s,e){
 const f=s.forms[e.form]
 return [s.title+' · Paper '+(e.form+1),e.timed?'Timed · '+s.minutes+' minutes allowed':'Untimed practice',e.end?'Finished after '+Math.ceil((e.end-e.start)/60000)+' min':'In progress',e.end?f.images.map((id,i)=>'AB'[i]+' · '+label(id)).join('\n'):'Captions withheld',...f.sections.map(([name,q],i)=>name+'\n'+plain(q)+'\n\n'+(e.answers[i]||'Unanswered')),s.rubric,e.note&&'After the reveal · unassessed\n'+e.note].filter(Boolean).join('\n\n')
 }
 const notes=progress=>[...list].flatMap(([id,s])=>(progress[id]?.attempts||[]).map((e,i)=>'\n\nAttempt '+(i+1)+' · '+report(s,e))).join('')
 function render(id,d,save,actions){
 const s=list.get(id)
 const all=d.attempts??=[]
 let chosen=all.length%s.forms.length
 let interval
 main.innerHTML=`<section class="course week"><div class="courseNav">${link('course','← Course overview')}${s.weeks.map(n=>link('course/'+n,'Week '+n)).join(' ')}</div>
 <small>Year One · Independent assessment</small><h1>${s.title}</h1>
 <div class="courseText"><p class="lead">${s.intro}</p><p>${s.instructions}</p>
 <details class="courseBox"><summary>Marking criteria</summary><p>${s.rubric}</p></details>
 <p class="hint">The timer keeps running if you leave. Return in this browser. Use one tab and download your notes before switching devices. Your answers stay here until you share them.</p></div>
 <div id="examDesk"></div><div class="courseText">${actions}</div></section>`
 const desk=$('#examDesk')
 function draw(preview=false){
 clearInterval(interval)
 const e=preview?null:all.at(-1)
 const f=s.forms[e?.form??chosen]
 const done=!!e?.end
 const active=!!e&&!done
 desk.innerHTML=`<div class="courseText">${!e&&s.forms.length>1?'<div class="row" style="flex-wrap:wrap">'+s.forms.map((_,i)=>'<button data-form="'+i+'" aria-pressed="'+(i===chosen)+'" '+(i===chosen?'disabled':'')+'>Pair '+(i+1)+'</button>').join('')+'</div>':''}
 <h2>Paper ${(e?.form??chosen)+1} · ${done?'Complete':active?'In progress':'Preview'}</h2></div>
 ${active?'<div class="paperClock" role="timer"></div>':''}
 <div class="coursePair">${f.images.map((k,i)=>`<div style="min-width:0"><div class="paperImage"><img loading="eager" src="${W[k].path||k+'.webp'}" alt="Study image ${'AB'[i]}"></div><label class="courseNote">Zoom ${'AB'[i]} <input type="range" min="1" max="4" step=".25" value="1" style="max-width:100%"></label>${done?'<p style="overflow-wrap:anywhere">'+link(k,label(k))+' · '+outside('https://commons.wikimedia.org/wiki/File:'+W[k].file,'Image credit')+'</p>':''}</div>`).join('')}</div>
 <div class="courseText" id="responses"></div>`
 const box=$('#responses')
 const pics=[...desk.querySelectorAll('img')]
 desk.querySelectorAll('input[type=range]').forEach((r,i)=>r.oninput=()=>{
 pics[i].style.width=100*r.value+'%';pics[i].style.maxHeight=65*r.value+'vh'
 })
 desk.querySelectorAll('[data-form]').forEach(b=>b.onclick=()=>{chosen=+b.dataset.form;draw(true)})
 if(!e){
 box.innerHTML=`<p>Check that both pictures are visible. Starting opens the questions. Timed work locks at the deadline. Untimed work locks when you finish.</p><div class="row" style="flex-wrap:wrap;gap:10px"><button disabled id="timed">Start ${s.minutes} minutes</button><button disabled id="practice">Start untimed</button></div><p role="status" id="ready"></p>`
 const check=()=>{
 if(!box.isConnected)return
 const ready=pics.every(p=>p.naturalWidth>0)
 box.querySelectorAll('button').forEach(b=>b.disabled=!ready)
 $('#ready').textContent=ready?'Both images loaded.':pics.some(p=>p.complete&&!p.naturalWidth)?'An image failed to load. Reload before starting.':'Loading images…'
 }
 pics.forEach(p=>p.onload=p.onerror=check);check()
 for(const b of box.querySelectorAll('button'))b.onclick=()=>{
 all.push({form:chosen,timed:b.id==='timed',start:Date.now(),answers:[]})
 save();draw();$('#responses').scrollIntoView()
 }
 return
 }
 const deadline=e.start+s.minutes*60000
 function finish(){
 if(e.end)return
 e.end=e.timed?Math.min(deadline,Date.now()):Date.now()
 save();draw()
 if(desk.isConnected)$('#responses').scrollIntoView()
 }
 function tick(){
 if(!desk.isConnected){clearInterval(interval);return}
 const left=Math.ceil((deadline-Date.now())/1000)
 if(e.timed&&left<=0){finish();return}
 $('.paperClock').textContent=e.timed?Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' left · '+(s.phase?s.phase(s.minutes*60-left):left>2220?'Observe':left>600?'Compare':'Challenge'):'Untimed practice'
 }
 box.innerHTML=f.sections.map(([name,q],i)=>`<h2>${name}</h2><p>${q}</p><label class="courseNote">Answer ${i+1}<textarea style="width:100%;min-height:260px" ${done?'readonly':''}></textarea></label><p class="hint"></p>`).join('')
 box.querySelectorAll('textarea').forEach((el,i)=>{
 el.value=e.answers[i]||''
 const count=()=>el.parentElement.nextElementSibling.textContent=(el.value.match(/\S+/g)||[]).length+' words'
 count()
 el.oninput=()=>{if(done)return;if(e.timed&&Date.now()>=deadline){finish();return}e.answers[i]=el.value;count();save()}
 })
 const end=document.createElement('div');box.append(end)
 if(active){
 end.innerHTML='<button id="finishExam">Finish and reveal</button><div hidden id="confirmPaper"><p>Lock these answers and reveal the captions?</p><button id="lockExam">Lock answers</button> <button id="resumeExam">Keep writing</button></div>'
 $('#finishExam').onclick=()=>$('#confirmPaper').hidden=false
 $('#resumeExam').onclick=()=>$('#confirmPaper').hidden=true
 $('#lockExam').onclick=finish
 interval=setInterval(tick,500);tick();return
 }
 end.innerHTML=`<h2>After the reveal</h2>${id==='final'?'<p>Save a claim from your answer that changed when you saw the caption. In <a href="#course/y2w01">Year Two’s opening lesson</a>, try the same experiment before reading the names. Carry the revised claim into your first comparison. The draft resumes at Term 4.</p>':''}<p>${f.review}</p><p>${link('compare/'+f.images.join('/'),'Reopen the pair with shared zoom →')}</p>
 <label class="courseNote">Revision · kept separate from the locked script<textarea id="afterPaper" style="width:100%"></textarea></label>
 <p>Download this attempt for marking in chat. The full course download keeps every attempt. No submission is automatic.</p>
 <button id="singlePaper">Download this attempt</button>
 <details class="courseBox"><summary>Start another attempt</summary><p>Earlier attempts stay in the course download. A repeated paper is practice.</p>
 ${s.forms.map((_,i)=>'<button data-new="'+i+'">Preview paper '+(i+1)+'</button> ').join('')}</details>`
 $('#afterPaper').value=e.note||''
 $('#afterPaper').oninput=ev=>{e.note=ev.target.value;save()}
 $('#singlePaper').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([report(s,e)],{type:'text/plain;charset=utf-8'}));a.download=id+'-attempt-'+all.length+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
 }
 end.querySelectorAll('[data-new]').forEach(b=>b.onclick=()=>{chosen=+b.dataset.new;draw(true);desk.scrollIntoView()})
 }
 draw()
 }
 return {links,notes,render,list}
})()
