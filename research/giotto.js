const giottoSeminar=(()=>{
 const fields={opening:'First reading',reply:'Reply to the objection',essay:'Seminar essay'}
 const positions=[
 ['The money matters most','If the thirty pieces of silver already belong to Matthew’s story, why would a painter need a banker as patron to put a purse in it? Find a decision about placement that the Gospel leaves open.'],
 ['The architecture matters most','Imagine the same painted marble enclosing a different cycle. Which part of your argument survives? Identify one junction between a frame and a story where the subject changes your reading of the frame.'],
 ['Both readings explain different things','Divide the labour precisely. Give each author one detail the other explains poorly. Now find one detail where accepting one account would actually lower your confidence in the other.']
 ]
 function notes(d){
  if(!d)return ''
  const lines=Object.entries(fields).filter(([k])=>d[k]).map(([k,v])=>v+'\n'+d[k])
  if(positions[d.choice])lines.splice(d.opening?1:0,0,...positions[d.choice])
  return lines.length?'\n\nGiotto · What did the banker buy?\n\n'+lines.join('\n\n'):''
 }
 function render(d,save,input,actions){
 main.innerHTML=`<section class="course week">
 <div class="courseNav">${link('course','← Course overview')}${link('course/2','Week 2 · Reputation')}${link('course/10','Week 10 · Patronage')}</div>
 <small>Year One · Debate 1 · Giotto in Padua · 60 minutes plus writing</small>
 <h1>What did the banker buy?</h1>
 <div class="courseText"><p class="lead">A man pays for a chapel. Inside it, another man is paid to betray a friend. How much of the first man’s biography belongs in an account of the second?</p>
 <p>Enrico Scrovegni commissioned the decoration of the Arena Chapel in Padua in the early fourteenth century. Suppose the label at the door said he did so to atone for the family’s moneylending. Underline the word that gives the historian most trouble. My candidate is the little word <em>to</em>.</p>
 <p>Start with two scenes from the walls. Keep them in view. The question for the first ten minutes is what an embrace can tell you about the intentions of the person doing the embracing.</p></div>
 <div class="coursePair">${figure('2_6')}${figure('2_7')}</div>
 <div class="courseText">
 <a href="#compare/2_6/2_7" target="_blank" rel="noopener">Keep both frescoes open with shared zoom ↗</a>
 <h2>Two ways of getting close</h2>
 <p>In the <i>Kiss</i>, start at the bottom hem of the yellow cloak. Trace the cloth up towards Christ’s neck. How much of the encounter can you reconstruct below the two chins? Try assigning each visible hand to a body. The struggle at the left may prove easier to untangle than the apparently simple greeting in the middle.</p>
 <p>Now follow the diagonal of bare rock in the <i>Lamentation</i>. At its lower end, Mary bends towards her dead son. Two mourners seen from behind take up much of the space you might have wanted for inspecting the body. In both pictures a spectator has exceptionally good access to a pair of faces and very poor access to what supports them. Does the obstruction make either encounter more intimate?</p>
 ${input('opening','Describe one overlap in each image. Give the strongest inference you can defend before consulting a text.')}
 <h2>A witness with a limited brief</h2>
 <p>Read ${outside('https://bible.usccb.org/bible/matthew/26','Matthew 26, verses 14–16 and 47–50')} or use ${outside('https://www.ebible.org/eng-web/MAT26.htm#V14','the World English Bible')} at the same verses. In the first passage Judas negotiates a price. In the second he supplies a means of identifying Jesus. Make a list of the people who need the signal. Does the viewer of this fresco need it too? Try covering the halo.</p>
 <p>The Gospel supplies the bargain and the kiss at different moments. A student who describes Judas clutching his fee in the yellow cloak has silently imported evidence from elsewhere. Yet a student who rules out money because the coins are hard to find here has made an equally consequential decision. That student has decided that a single rectangle is the correct unit of study.</p>
 <h2>Move the boundaries of the picture</h2>
 <small>Reading 1 · 15 minutes</small>
 <p>Open Anne Derbes and Mark Sandona, ${outside('https://yale.imodules.com/s/1667/images/gid6/editor_documents/renaissance_art/derbes_sandona_giotto_reduced.pdf#page=6','Barren Metal and the Fruitful Womb, PDF pages 6–7')} (<i>The Art Bulletin</i>, 80, no. 2, 1998, pp. 274–291, ${outside('https://www.tandfonline.com/doi/abs/10.1080/00043079.1998.10786834','publisher’s record')}). Locate the <i>Pact of Judas</i> and the <i>Visitation</i>. Keep the <i>Pact</i> distinct from the later arrest shown above.</p>
 <p>In one scene Judas has a bag at his belly. In the other, two pregnant women meet. The authors ask what happens when we read across the opening of the chancel. Two kinds of increase confront one another. Medieval critics of usury could describe interest as the monstrous capacity of sterile metal to reproduce. Mary’s conception offered a quite different departure from the ordinary course of generation.</p>
 <p>Try to break the argument in stages. A purse has to hang somewhere. The position near the stomach alone could be an accident of anatomy. The pairing across the arch is harder to dismiss in the same way. The texts the authors assemble establish that a comparison between money and reproduction was available. How much further can you travel from an available idea to a particular patron’s remorse?</p>
 <small>Reading 2 · 15 minutes</small>
 <p>Read Henrike Christiane Lange, ${outside('https://assets.cambridge.org/97813165/11046/excerpt/9781316511046_excerpt.pdf#page=5','Giotto’s Arena Chapel and the Triumph of Humility, opening chapter, PDF pages 5–6')} (Cambridge University Press, 2023). Find the two Roman monuments she names. Then inspect the borders between scenes in ${outside('https://smarthistory.org/giotto-arena-scrovegni-chapel-part-1-of-4/','the chapel overview')} or open ${outside('https://www.wga.hu/html/g/giotto/padova/index.html','the Web Gallery of Art')} and enlarge the first view. Follow one band round the corner from the long wall to the arch. The cropped reproductions at the top of this page have made her evidence particularly hard to see.</p>
 <p>Lange proposes that painted stone veneers and the illusion of carved relief recall the arches of Titus and Constantine. Imagine a visitor familiar with the celebration of victory in a Roman street. What happens to the idea of a triumph when the imposing surface carries a procession of episodes that includes humiliation, betrayal and a dead body held close to the ground?</p>
 <p>Go back to the mourners. The broad backs can give the foreground the solidity of figures projecting from a slab. The receding rock invites an excursion into depth. Decide which effect survives when you narrow your eyes. A resemblance to sculpture is a start. To identify a particular Roman precedent, you need a feature less common than solidity.</p>
 <h2>Where can the accounts disagree?</h2>
 <p>Derbes and Sandona give a reason to attend to the placement of two episodes. Lange gives a reason to attend to the surface that holds the episodes together. These are different explanatory jobs. Here is a real point of friction. If the donor’s occupation were lost to history, how much of the design could you still explain? Ask the same question after removing the painted architectural surrounds. Which loss costs you more?</p>
 <p>Look for Enrico presenting a model of the building in the <i>Last Judgement</i> on the entrance wall. A kneeling donor makes a fine public demonstration of humility. He also secures himself a conspicuous place in the history of salvation. Write down who would have to see the image for each effect to work. The scene is evidence for how Enrico was represented. His private feelings remain a separate enquiry.</p>
 <h2>Tutorial · defend a position</h2>
 <fieldset style="min-width:0"><legend>Which explanation has earned priority?</legend>
 ${positions.map(([title],i)=>'<label style="display:block;padding:8px 0"><input type="radio" name="reading" value="'+i+'"> '+title+'</label>').join('')}</fieldset>
 <p id="objection" aria-live="polite"></p>
 ${input('reply','Answer in 120 words. Name the feature that could make you change your mind.')}
 <details class="courseBox"><summary>After answering · test the argument</summary><p>Try replacing “Enrico wanted” with “a visitor could have understood”. If the sentence still does all the work you needed, you have probably written an argument about reception. If it collapses, identify the commission, letter or testimony you would want to find. Even an instruction specifying a subject would tell you more about a decision than about sincerity.</p></details>
 <h2>Assessed exercise · 750 words</h2>
 <p><b>How far does the arrangement of the Arena Chapel support an argument about Enrico Scrovegni’s motives?</b> Use the two scenes across the chancel arch, one scene reproduced above and one architectural detail. Cite Matthew by verse and the two studies by page. State which parts you consulted. Give the most damaging objection a paragraph of its own.</p>
 <p>Marks out of 100 · 30 for precise looking, 25 for accurate treatment of both arguments, 25 for testing the inference about motive and 20 for structure and citations. A first requires an explanation of why one detail discriminates between readings. A confident account of the patron’s feelings unsupported by evidence will fall short.</p>
 ${input('essay','Essay draft · formative assessment, separate from the six weighted portfolios')}
 <p>Download your notes and share the Giotto section here for marking. Nothing is submitted automatically.</p>
 ${actions}
 <h2>Optional gallery test</h2>
 <p>In ${link('visits/oxford/11_14','Oxford, study the Fra Angelico triptych')}. Describe what a hinge can do to a comparison between adjacent scenes. In ${link('visits/london/15_2','London, study Uccello’s dragon')}. Decide whether two moments can occupy one field. Return to Padua and explain what a fixed gap between scenes permits that neither object can quite reproduce.</p>
 </div></section>`
 const objection=()=>$('#objection').textContent=positions[d.choice]?.[1]||'Choose an account to hear the objection.'
 for(const el of main.querySelectorAll('[name=reading]')){
 el.checked=d.choice===Number(el.value)
 el.onchange=()=>{d.choice=Number(el.value);objection();save()}
 }
 objection()
 for(const k of Object.keys(fields)){
 const el=$('#'+k)
 el.value=d[k]||''
 const count=()=>$('#'+k+'Count').textContent=(el.value.match(/\S+/g)||[]).length+' words'
 count()
 el.oninput=()=>{d[k]=el.value;count();save()}
 }
 }
 return {notes,render}
})()
