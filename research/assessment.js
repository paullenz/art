const assessmentTools=(()=>{
 const pool='10_5 13_5 14_7 15_2 18_2 29_7 29_1 29_4 29_11 30_9 30_20 30_16 31_10 31_1 31_27 31_28 32_3 32_10 32_5 33_3 33_5 33_4 33_2 34_7 34_2 34_4'.split(' ')
 const stages=[
 [8,'Object and location','Record the work, collection and accession number or site. Note one detail, a possible question and where to find the object record.'],
 [12,'Question','Which two explanations could account for that detail? What observation would favour one?'],
 [16,'Evidence','Give page or folio and source for a primary record. Locate two scholarly claims about the same question. What evidence might settle their disagreement?'],
 [21,'Draft argument','Keep the full draft in your own document. Copy the sentence most vulnerable to an objection here, with the evidence against it.'],
 [24,'Final judgement','Place the revised sentence beside its earlier wording. What now seems certain, and what could a better view or a new record change?']
 ]
 function project(n,state,save){
  const panel=$('#projectPlan')
  if(!panel)return
  const focus=stages.find(([week])=>week>=n)[0]
  panel.innerHTML='<summary>Independent project · research notebook · '+(focus===n?'Week '+n:'next step in Week '+focus)+'</summary><p>Use these notes for the 5,000-word project. They follow you from Week 8 to Week 24 and appear in your download. Only text you put in the submission form goes into the marking preview.</p>'+stages.map(([week,title,hint])=>`<label class="courseNote">Week ${week} · ${title}${week===focus?(week===n?' · due now':' · next'):''}<small style="display:block">${hint}</small><textarea data-stage="${week}"></textarea></label>`).join('')
  panel.querySelectorAll('textarea').forEach(el=>{
   const d=state(+el.dataset.stage)
   el.value=d.research||''
   el.oninput=()=>{d.research=el.value;save()}
  })
 }
 const examPanel='<div id="paper" class="courseBox"><h3>Timed paper · 90 minutes</h3><p>How does this work direct a spectator’s attention? Make a case from three precise details, test a rival reading and identify what you would check in a catalogue. Attribution is optional.</p><p>Choose an unfamiliar image before starting. The clock keeps running if you leave or reload. Allow 15 minutes for observations, 55 for the argument and 20 to challenge it. This is a self-timed exercise. Your writing stays in this browser.</p><div id="paperBody"></div></div>'
 const report=e=>['Timed visual analysis · '+(e.end-e.start>=5400000?'90 minutes':Math.ceil((e.end-e.start)/60000)+' minutes, finished early'),artist(W[e.id]).title+' · '+W[e.id].title,'https://paullenz.github.io/art/#'+e.id,'How does this work direct a spectator’s attention?',e.text].join('\n\n')
 function paper(d,save){
  const root=$('#paperBody')
  if(!root)return
  let interval
  function choose(){
   const available=pool.filter(id=>id!==d.exam?.id)
   d.exam={id:available[Math.floor(Math.random()*available.length)],text:''}
   save()
   draw()
  }
  function draw(){
   clearInterval(interval)
   const e=d.exam
   if(!e){
    root.innerHTML='<button type="button">Preview an unlabelled work</button>'
    root.querySelector('button').onclick=choose
    return
   }
   const w=W[e.id]
   const active=e.start&&!e.end
   const area=()=>root.querySelector('textarea')
   root.innerHTML=`<div class="paperImage"><img src="${w.path||e.id+'.webp'}" alt="Unlabelled examination work"></div>
   <div class="row"><label>Image size <input type="range" min="1" max="4" step=".25" value="1"></label></div>
   <div class="paperControls"></div><div class="hint paperStatus" role="status"></div>`
   const pic=root.querySelector('img')
   root.querySelector('input').oninput=event=>{pic.style.width=event.target.value*100+'%';pic.style.maxHeight=event.target.value*65+'vh'}
   const panel=root.querySelector('.paperControls')
   const status=root.querySelector('.paperStatus')
   if(!e.start){
    panel.innerHTML='<div class="row"><button disabled>Start 90 minutes</button><button>Try another image</button></div>'
    const [start,other]=panel.querySelectorAll('button')
    pic.onload=()=>{start.disabled=false}
    if(pic.complete&&pic.naturalWidth)start.disabled=false
    pic.onerror=()=>{status.textContent='Image unavailable. Choose another before starting.'}
    start.onclick=()=>{e.start=Date.now();save();draw()}
    other.onclick=choose
    return
   }
   function finish(){
    e.end=Math.min(Date.now(),e.start+5400000)
    clearInterval(interval)
    save()
    draw()
   }
   if(active){
    panel.innerHTML='<div class="paperClock" role="timer"></div><label class="courseNote">Timed response<textarea></textarea></label><div class="hint words"></div><button>Finish early</button><div class="early" hidden><p>Finish and reveal the catalogue? This locks this attempt.</p><div class="row"><button>Finish and reveal</button><button>Keep writing</button></div></div>'
    const clock=panel.querySelector('.paperClock'),box=area()
    const words=()=>{panel.querySelector('.words').textContent=box.value.trim().split(/\s+/).filter(Boolean).length+' words · Check the save status beside Download course notes.'}
    box.value=e.text;words()
    function tick(){
     if(!root.isConnected){clearInterval(interval);return}
     const remaining=Math.ceil((e.start+5400000-Date.now())/1000)
     if(remaining<=0){finish();return}
     clock.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0')+' left · '+(remaining>4500?'Observe':remaining>1200?'Build the argument':'Challenge your case')
    }
    box.oninput=()=>{if(Date.now()>=e.start+5400000){finish();return}e.text=box.value;words();save()}
    const [ask,yes,no]=panel.querySelectorAll('button'),prompt=panel.querySelector('.early')
    ask.onclick=()=>{prompt.hidden=false}
    no.onclick=()=>{prompt.hidden=true;box.focus()}
    yes.onclick=finish
    interval=setInterval(tick,500);tick()
    return
   }
   panel.innerHTML=`<h3>Paper complete</h3><p>${link(e.id,w.title)} · ${artist(w).title} · ${outside('https://commons.wikimedia.org/wiki/File:'+w.file,'Image and credits')}</p>
   <label class="courseNote">Response with the work and time taken<textarea readonly></textarea></label>
   <div class="row"><button class="transfer">Prepare for marking</button><button class="another">New attempt</button></div>
   <p class="hint">Previous finished papers stay in your course download. Preparing a paper opens the marking preview for review. It sends nothing.</p>`
   area().value=report(e)
   const transfer=panel.querySelector('.transfer')
   if(!e.text.trim()){transfer.disabled=true;status.textContent='No answer recorded.'}
   transfer.onclick=()=>{
    const essay=$('#portfolio'),form=$('.handin'),sel=$('#workType')
    if(essay.value.trim()&&essay.value!==report(e)){
     status.textContent='A different portfolio draft is saved. Copy your timed response above and review the existing draft before replacing it.'
     area().select();return
    }
    essay.value=report(e);essay.dispatchEvent(new Event('input',{bubbles:true}))
    form.open=true;sel.value='portfolio';sel.dispatchEvent(new Event('change',{bubbles:true}));form.scrollIntoView()
   }
   panel.querySelector('.another').onclick=()=>{
    d.papers??=[]
    d.papers.push(report(e))
    choose()
   }
  }
  draw()
 }
 function extras(d){
  const e=d.exam
  return [d.research&&'Independent project notes\n'+d.research,...(d.papers||[]),e?.start&&(e.end?report(e):'Timed paper in progress\n'+e.text)].filter(Boolean)
 }
 return {project,paper,examPanel,extras}
})()
