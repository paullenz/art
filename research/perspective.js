const perspectiveSeminar=(()=>{
 const stances=[
 ['The mirror helped make the picture','You have explained a reversal. Must the artist have discovered it by accident? Give a reason to prefer copying a reflection to preparing a reversed drawing deliberately.'],
 ['The mirror controlled the viewing distance','What prevents a spectator moving the mirror? Identify what the aperture fixes, what the hand can vary, and what tells the spectator to stop. Does control mean compulsion here?'],
 ['The surviving account cannot decide','An agnostic answer has to take a risk too. Which reconstruction needs more assumptions to explain the second panel? Name one possible discovery that would change your ranking.']
 ]
 const prompts={prediction:'Before the experiment',finding:'Result and limit',defence:'Reply to the tutor',paper:'Essay draft'}
 function notes(d){
 if(!d)return ''
 const items=Object.entries(prompts).filter(([k])=>d[k]).map(([k,v])=>v+'\n'+d[k])
 if(stances[d.pick])items.push(...stances[d.pick])
 if(d.distance)items.push('Last mirror distance · '+d.distance+' cm')
 return items.length?'\n\nPerspective · The hole in the evidence\n\n'+items.join('\n\n'):''
 }
 function render(d,save,input,actions){
 const grave='https://wwwhomes.uni-bielefeld.de/jgrave/publ/brunelleschi_alt.pdf'
 main.innerHTML=`<section class="course week">
 <div class="courseNav">${link('course','← Course overview')}${link('course/giotto','Debate 1 · Giotto')}${link('course/12','Week 12 · The spectator')}</div>
 <small>Year One · Debate 2 · Florence · 65 minutes plus writing</small>
 <h1>The hole in the evidence</h1>
 <div class="courseText"><p class="lead">You have invented perspective. A visitor admires the result. Then he asks you to paint the building round the corner. What exactly can you teach him to do?</p>
 <p>There are at least three achievements hidden in the word “invention”. You might make one remarkably convincing picture. You might devise a test that lets somebody else judge the resemblance. You might give that person a rule for constructing a view of a building that has yet to be built. Rank the three in order of difficulty. Keep your ranking until the end.</p>
 <p>For the familiar account, open ${link('t11','the course study of perspective')} at “The view through a hole in a board”. Today the most useful piece of evidence is the second picture.</p>
 <h2>Read the instructions backwards</h2>
 <p>Neither of Filippo Brunelleschi’s demonstration panels survives. Our witness is the biography usually attributed to Antonio Manetti, probably written in the 1480s, decades after the experiments. Read the extract in Johannes Grave, ${outside(grave+'#page=5','Brunelleschi’s Perspective Panels, pp. 165–166')} (2010). Separate the indented passage from Grave’s commentary. Mark every verb that a spectator could obey. Now mark every instruction a painter could follow to set out a building. Which list could you actually work from?</p>
 <p>Place yourself inside the central doorway of Florence Cathedral facing the Baptistery. Hold the painted face of the panel away from you. Your eye goes to the wide end of a tapering hole in the back. The tiny end opens through the painted surface. A flat mirror held out in front returns the painting to your eye. Set the mirror aside and the building itself is available for comparison.</p>
 <p>Look at the division of labour. The hole selects a line of sight relative to the panel. The hand carrying the mirror still has a job. The silvered area above the painted buildings even allows the appearance of the sky to change. Where does the picture end?</p>
 ${input('prediction','Predict what will happen to the reflected building if you double the distance between mirror and panel. Which dimension stays constant?')}
 <h2>Try the mirror · 10 minutes</h2>
 <p>These outlines stand for two successive views superimposed for comparison. The dashed outline is a fixed target. The solid one represents the painted façade seen in the mirror. Move the mirror until the roof and both walls agree. Then double the distance. Try the arrow keys for a small adjustment.</p>
 <div class="courseBox" style="margin:1em 0;padding:16px">
 <svg viewBox="0 0 360 232" style="width:100%;display:block;background:#f5efdf" role="img" aria-label="Fixed dashed façade and variable solid façade aligned at the centre">
 <defs><path id="facade" d="M-60 40V-28L0-54 60-28V40Z M-60-28H60 M-60-9H60 M-32-28V40 M32-28V40 M-12 40V14A12 12 0 0 1 12 14V40"/></defs>
 <g transform="translate(180 122)" fill="none"><use id="reflection" href="#facade" stroke="#963b20" stroke-width="2.5"/><use href="#facade" stroke="#153b36" stroke-width="2" stroke-dasharray="5 4"/><circle r="3" fill="#153b36"/></g></svg>
 <label for="mirror">Mirror distance from panel · <output id="distance" for="mirror"></output></label>
 <input type="range" min="20" max="100" step="1" id="mirror" style="width:100%;display:block;min-height:40px">
 <p id="measurement" aria-live="polite"></p>
 <button type="button" id="restart">Reset experiment</button></div>
 <details class="courseBox"><summary>Check the optics and assumptions</summary>
 <p>Imagine a 20 cm painted width and an eye effectively in the plane of the panel. A parallel plane mirror 40 cm away places the virtual image another 40 cm behind it. The eye therefore sees a width of 20 cm at 80 cm. The target here spans the same angle. At 80 cm mirror distance the reflected image is still 20 cm wide but now appears at 160 cm. Its projected width on a fixed viewing plane halves. The angle itself does not quite halve.</p>
 <p>The full angle is twice the arctangent of half the painted width divided by twice the mirror distance. The drawing scales by the tangent of the half-angle. This is a modern model with invented dimensions, a centred eye and an ample mirror. It leaves out tilt, the thickness of the wood, glare and the field cut off by the aperture. A symmetric outline also conceals the question of reversal.</p></details>
 ${input('finding','Record two distances and their results. State one claim the successful match cannot establish.')}
 <h2>Two histories of the mirror</h2>
 <p>Read the abstract of Samuel Y. Edgerton’s ${outside('https://doi.org/10.1590/S0104-59702006000500010','Brunelleschi’s mirror, Alberti’s window, and Galileo’s “perspective tube”')} (2006). Underline the claim about making the Baptistery image. Edgerton places optical reflection at the origin of the picture and gives the demonstration a religious purpose. Could a successful alignment in your experiment establish either claim?</p>
 <p>For the mechanics of Edgerton’s earlier reconstruction use ${outside(grave+'#page=6','Grave, pp. 166–167, especially notes 19–21')}. Grave describes a mirror beside the panel as an aid to painting. A painter copying the reflected arrangement would produce a view with its two sides exchanged relative to a direct view. A second reflection at the demonstration would put them back. Draw a shop sign with the letter R beside your façade and try the two reversals. An octagon on its own makes a poor witness.</p>
 <p>Grave argues that the viewing device regulates perception. His objection gains force from a view of the Piazza della Signoria. For this second panel the biography reports a different arrangement. The skyline was cut out so that the actual sky completed the scene. There was no viewing mirror or peephole. A construction that depended on a second reflection to restore the orientation now needs another explanation.</p>
 <p>Give the objection its due weight. Two panels made for different sites might perfectly well have been made differently. And an instrument useful at the easel could be useful again in a demonstration. What the second example costs the mirror theory is the economy of explaining both pictures with one procedure. It does not give us a surviving preparatory drawing.</p>
 <h2>What survives a change of spectator?</h2></div>
 <div class="coursePair">${figure('10_7')}${figure('15_1')}</div>
 <div class="courseText"><a href="#compare/10_7/15_1" target="_blank" rel="noopener">Inspect Masaccio and Uccello together ↗</a>
 <p>In Masaccio’s <i>Trinity</i>, follow the ceiling coffers down towards the donors. Now block the vault with a sheet of paper. Can the ledges and the tomb alone tell you where to stand with the same confidence? Identify the shortest edge on which your answer depends.</p>
 <p>In Uccello’s monument to John Hawkwood, start beneath the projecting platform. How much of its underside can you see? Continue upwards to the belly of the horse. Would you expect to see more of its underside from the position implied by the platform? Make the case for an adjustment that preserves the rider’s legibility. Then explain how much you would need to know about a horse’s anatomy to demonstrate an inconsistency.</p>
 <p>These paintings let a visitor wander. A viewing station can be proposed by painted edges, physically imposed by a device or ignored by an interested spectator. If you call all three experiences “perspective”, specify which part of the experience the word explains.</p>
 <h2>Tutorial · take a position</h2>
 <fieldset style="min-width:0"><legend>Which inference will you defend?</legend>
 ${stances.map(([title],i)=>'<label style="display:block;padding:8px 0"><input type="radio" name="stance" value="'+i+'"> '+title+'</label>').join('')}</fieldset>
 <p id="challengeMirror" aria-live="polite"></p>
 ${input('defence','Reply in 120 words. Use the second panel against your own position.')}
 <h2>Assessed exercise · 750 words</h2>
 <p><b>Does the evidence warrant calling Brunelleschi the inventor of a transferable method of perspective?</b> Begin with a definition that might exclude him. Cite Manetti through the edition or extract you read. Distinguish Edgerton’s abstract from Grave’s account of his earlier work. Use both lost panels, one surviving painting and one result of the experiment. End by revisiting your initial ranking.</p>
 <p>Allow 30 marks for source criticism, 25 for a fair contest between reconstructions, 25 for testing a visual claim and 20 for clarity and references. A first requires a clear account of what additional evidence would distinguish two explanations compatible with the same result.</p>
 ${input('paper','Formative essay · separate from the six weighted portfolios')}
 <p>Download your notes and share this section in chat for marking. Drafts stay in this browser until you share them.</p>
 ${actions}
 <h2>Optional field test</h2>
 <p>In ${link('visits/oxford/15_7','Oxford, follow the spears in the Hunt')}. Choose two that appear to converge. What evidence makes them parallel in the depicted world? In ${link('visits/london/15_2','London, follow Saint George’s lance')}. It has an exceptionally secure destination. Does that make it a reliable guide to the horizon? Bring back a sketch of a persuasive line you decided to reject.</p>
 </div></section>`
 const slider=$('#mirror')
 slider.value=d.distance||25
 function draw(){
 const x=Number(slider.value),ratio=40/x
 $('#reflection').setAttribute('transform','scale('+ratio+')')
 $('#distance').textContent=x+' cm'
 $('#measurement').textContent='Apparent width · '+(100*ratio).toFixed(1)+'% of target. Visual angle · '+(360/Math.PI*Math.atan(5/x)).toFixed(2)+'°.'+(x===40?' The outlines coincide.':'')
 }
 slider.oninput=()=>{draw();d.distance=slider.value;save()}
 $('#restart').onclick=()=>{slider.value=25;slider.oninput()}
 draw()
 const challenge=()=>$('#challengeMirror').textContent=stances[d.pick]?.[1]||'Choose a position for a follow-up question.'
 for(const el of main.querySelectorAll('[name=stance]')){
 el.checked=d.pick===Number(el.value)
 el.onchange=()=>{d.pick=Number(el.value);challenge();save()}
 }
 challenge()
 for(const k of Object.keys(prompts)){
 const el=$('#'+k)
 el.value=d[k]||''
 const count=()=>$('#'+k+'Count').textContent=(el.value.match(/\S+/g)||[]).length+' words'
 count()
 el.oninput=()=>{d[k]=el.value;count();save()}
 }
 }
 return {render,notes}
})()
