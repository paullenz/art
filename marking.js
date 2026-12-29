const marking=(()=>{
 const repo='https://github.com/paullenz/art-coursework'
 const external=(url,title)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`
 const records=()=>`<details class="courseBox"><summary>Private marking and feedback</summary>
 <p>For the course owner. Open a week, write your answer and select <b>Submit for marking</b>. You choose what to copy. On GitHub, confirm that the repository shows <b>Private</b> before pasting anything. Only creating the issue submits the work. If the private repository is unavailable, paste the copy directly into your own ChatGPT conversation.</p>
 <p>Each issue holds one attempt. Read your tutor’s feedback in its comments. For another attempt, create a new issue with the earlier number. The six portfolio pieces count towards the weighted result. Weekly exercises and tutorial replies are for practice.</p>
 <p>${external(repo+'/issues?q=is%3Aissue','Submissions and feedback')} · ${external(repo+'/blob/main/RECORD.md','Mark book')}</p>
 <p class="hint">GitHub sign-in and access to the private repository are required. The mark book appears after the first portfolio setup or marking run. Marks are advisory.</p></details>`
 function panel(n,due){
 return `<details class="courseBox handin"><summary>Submit for marking</summary>
 <p>Prepare one response for your tutor. Your other weeks, study notes and first impressions stay in this browser.</p>
 <label>Work to submit<select id="workType"><option value="exercise">Weekly response</option>${n<=foundations.cases.length?'<option value="tutorial">Selected tutorial defence</option>':''}${due?`<option value="portfolio">Portfolio · ${due[1]}</option>`:''}</select></label>
 ${due?'<div id="longWork" hidden><label>Portfolio response · identify the works you discuss and include references where appropriate<textarea id="portfolio" placeholder="Paste your separate essay here"></textarea></label><p class="hint">This essay is saved in this browser and included in your course download.</p></div>':''}
 <label>Earlier issue number for a revision (optional)<textarea rows="1" id="priorNumber" inputmode="numeric" placeholder="e.g. 12"></textarea></label>
 <label>Exact copy for submission<textarea id="markPreview" readonly spellcheck="false"></textarea></label>
 <div class="hint" id="markCount"></div>
 <div class="row"><button type="button" id="copyWork" class="solid">1 · Copy submission</button><span id="markLink"></span></div>
 <div id="copyStatus" class="hint" role="status"></div>
 <p>Sign in as the course owner. Check that <b>paullenz/art-coursework</b> shows <b>Private</b>. Paste into the description, review and select <b>Create issue</b>. Stop if GitHub shows Public or the wrong repository. Copying alone does not send your work.</p>
 <p>${external(repo+'/issues?q=is%3Aissue','Find earlier attempts and feedback')} · ${external(repo+'/blob/main/RECORD.md','Mark book')}</p>
 <p class="hint">No GitHub access? Paste the copy into ChatGPT for an individual review. Private GitHub marking requires a separate connection and marking task.</p></details>`
 }
 function wire(n,w,d,due,save){
 const area=$('.handin'),sel=$('#workType'),prev=$('#priorNumber'),preview=$('#markPreview'),copy=$('#copyWork'),info=$('#copyStatus'),essay=$('#portfolio')
 if(essay){
 essay.value=d.portfolio||''
 essay.oninput=()=>{d.portfolio=essay.value;save()}
 }
 function update(){
 const type=sel.value,prior=prev.value.trim()
 if(essay)$('#longWork').hidden=type!=='portfolio'
 let response=d.draft,brief=w.task
 if(type==='tutorial'){
 const pair=foundations.cases[n-1]?.[d.choice]
 response=d['claim'+d.choice]
 if(pair)brief=pair.join('\nObjection · ')
 }
 const portfolio=type==='portfolio'
 const question=portfolio?(n===23?'How does the work direct the spectator’s attention?':due[4]):w.question
 const works=portfolio?(n===23?'See timed response below':'See the works identified in the portfolio response'):w.pair.map(k=>W[k].title).join(' / ')
 if(portfolio){response=d.portfolio;brief=due[1]+' · '+due[2]+' · '+due[3]+'% of the portfolio'+(n===23?'\n'+due[4]:'')}
 response=(response||'').trim()
 const title=`[Looking] Week ${String(n).padStart(2,'0')} · ${type}`+(prior?` · revision of #${prior}`:'')
 const issue=repo+'/issues/new?title='+encodeURIComponent(title)
 const body=['The History of Looking · submission v1',`Week ${n} · ${w.title}`,`Type · ${type}`,prior?'Revision of #'+prior:'First attempt',`Question · ${question}`,`Brief · ${brief}`,`Works · ${works}`,`Lesson · https://paullenz.github.io/art/#course/${n}`,'## Response',response.split(/\r?\n/).map(s=>'    '+s).join('\n')].join('\n\n')
 const problem=!response?(type==='tutorial'?'Choose a claim and write your defence first.':type==='portfolio'?'Paste your portfolio essay above.':'Write your response above first.'):prior&&!/^[1-9][0-9]{0,8}$/.test(prior)?'Use only the earlier issue number.':body.length>64000?'Too long for this form. Download your notes and share the essay directly in ChatGPT.':''
 preview.value=problem?'':body
 copy.disabled=!!problem
 $('#markCount').textContent=problem||response.split(/\s+/).length+' words in your response'
 $('#markLink').innerHTML=problem?'':external(issue,'2 · Open GitHub')
 info.textContent=''
 }
 area.ontoggle=update
 area.oninput=update
 area.onchange=update
 for(const el of main.querySelectorAll('#draft,#reply,input[name="claim"]'))el.addEventListener(el.type==='radio'?'change':'input',update)
 copy.onclick=async()=>{
 update()
 if(!preview.value)return
 try{await navigator.clipboard.writeText(preview.value);info.textContent='Copied. Open GitHub and check the Private badge before pasting.'}
 catch{preview.focus();preview.select();preview.setSelectionRange(0,preview.value.length);info.textContent='Copy the selected text manually, then open GitHub.'}
 }
 update()
 }
 return {panel,wire,records}
})()
