// The diagram is a plan of a projection through a frame, in arbitrary units.
function measureRoom(){
 const links=(...ns)=>grid(ns.map(n=>W['43_'+n]))
 const warnings=[
  ['John','Peter','2 Peter 2:1–3','Teachers can exploit the people who trust them.','46','716'],
  ['Peter','John','1 John 4:1–3','Test the spirits before believing them.','46','716'],
  ['Mark','Paul','2 Timothy 3:1–7','A convincing appearance of piety can conceal its opposite.','47','717'],
  ['Paul','Mark','Mark 12:38–40','Beware the taste for ceremonial dress and public honour at the expense of widows.','47','717']
 ]
 main.innerHTML=`<section class="bench"><small><a href="#gallery">Gallery</a> / Albrecht Dürer</small>
 <h1>Drawing with a thread</h1>
 <p class="lead">In a woodcut of 1525 Dürer shows two men drawing a lute. A fitting in the wall took the place of the eye. Try it from above.</p>
 <div class="benchPair"><div>
 <svg viewBox="0 0 520 355" role="img" aria-labelledby="projTitle projDesc"><title id="projTitle">A view from above the table</title><desc id="projDesc"></desc>
 <defs><pattern id="units" width="52" height="52" x="52" y="16" patternUnits="userSpaceOnUse"><path d="M0 52V0H52" fill="none" stroke="#d3cab7" stroke-width="1.5"/></pattern></defs>
 <rect x="26" y="16" width="468" height="312" fill="url(#units)"/>
 <path d="M52 276H484" stroke="#807867" stroke-dasharray="6 6"/>
 <g id="rays"></g><circle cx="52" cy="276" r="7" fill="#26231c"/><text x="34" y="308">Eye</text>
 <text x="260" y="348" font-size="16" text-anchor="middle">Each square measures one unit</text></svg>
 <p class="hint">The dots on the upright line are the marks on the frame. The two targets stand four and eight units from the eye along the table.</p>
 </div><article>
 <label>Frame distance <output id="dist"></output><input type="range" id="board" min="1" max="3.5" value="2" step=".5"></label>
 <label>Sideways offset of B <output id="offset"></output><input type="range" id="sideways" min="0" max="4" step=".5" value="2"></label>
 <p aria-live="polite" id="markReadout"></p>
 <button type="button" id="overlap">Put B behind A</button> <button type="button" id="startOver">Reset</button>
 <p>Keep B behind A and move the frame. Can you separate the marks? In the room itself, what stops a taut thread reaching B?</p>
 <p><a href="#43_39">See the lute on Q3 recto</a> · <a href="#t11/measure">Read the construction</a></p>
 </article></div>
 <h2>Nine views from the 1525 book</h2>${links(39,38,37,31,33,32,34,35,36)}
 <h2>A change of proportions</h2>
 <p><a href="#compare/43_40/43_45">Look at A I beside E I</a>. Take the distance from crown to chin as a fraction of the standing height in each view. Now <a href="#a43/measure">read about A I, then Eve</a>.</p>
 ${links(40,41,42,43,44,45)}
 <h2>Who speaks beneath each figure?</h2>
 <div class="benchPair"><div class="apostlePair">${[46,47].map(n=>'<a href="#43_'+n+'">'+img('43_'+n)+'</a>').join('')}</div>
 <article><p>Choose a figure from left to right. Follow the words below his feet to the other man on the same panel.</p>
 <div class="row" id="names">${warnings.map(([name])=>'<button type="button">'+name+'</button>').join('')}</div>
 <div id="warning" aria-live="polite"></div>
 <p class="hint">These are short paraphrases of the passages below the figures. The heading across both panels echoes Revelation 22.</p>
 <p><a href="#t28/measure">Read about the council’s gift</a> · <a href="#compare/43_46/43_47">Compare the panels</a></p>
 </article></div>
 </section>`
 const frame=$('#board'),side=$('#sideways')
 function plot(){
  const d=Number(frame.value),b=Number(side.value),aMark=d/2,bMark=d*b/8
  const x=52+52*d,yA=276-52*aMark,yB=276-52*bMark,by=276-52*b
  $('#rays').innerHTML=`<path d="M${x} 55V286" stroke="#27251e" stroke-width="4"/>
  <text x="${x}" y="42" text-anchor="middle">Frame</text>
  <path d="M52 276L468 ${by}" stroke="#24646b" stroke-width="3" stroke-dasharray="7 4" />
  <path d="M52 276L260 172" stroke="#9b391a" stroke-width="3"/>
  <g fill="#9b391a"><circle cx="260" cy="172" r="7"/><text x="251" y="155">A</text><circle cx="${x}" cy="${yA}" r="9"/></g>
  <g fill="#24646b"><rect x="461" y="${by-7}" width="14" height="14"/><text x="460" y="${by-17}">B</text>
  <rect x="${x-5}" y="${yB-5}" width="10" height="10" stroke="white" stroke-width="1.5"/></g>`
  $('#dist').textContent=d
  $('#offset').textContent=b
  const message='A lands at '+aMark+' and B at '+bMark+' on the frame, measured from the dashed baseline. '+(aMark===bMark?'The two marks coincide.':'The gap is '+Math.abs(aMark-bMark)+'.')
  $('#markReadout').textContent=message
  $('#projDesc').textContent=message
 }
 frame.oninput=side.oninput=plot
 $('#overlap').onclick=()=>{side.value=4;plot()}
 $('#startOver').onclick=()=>{frame.value=side.value=2;plot()}
 const buttons=[...document.querySelectorAll('#names button')]
 function choose(i){
  const [figure,writer,passage,summary,id,ref]=warnings[i]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  $('#warning').innerHTML=`<h3>Under ${figure} · ${writer}’s text</h3><p>${passage} · ${summary}</p><p><a href="#43_${id}">Read the study</a> · <a href="https://ta.sandrart.net/de/artwork/view/${ref}">Inscription record ↗</a></p>`
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i))
 choose(0);plot()
}
