// Compare successively, without imposing an orientation for the panel's original display.
function paintingRoom(){
 const groups=[
  ['Turn the panel over',[28,29],['Front · Madonna and Child','Back · Lot and His Daughters'],
   ['Find a road through the opening on the left. Where does it disappear? Hold its course in mind and turn the panel over.',
    'Pick up the path on the green slope. Before looking closely at the people walking away, find the one person who has stopped. What did you have to do to see her?']],
  ['Three self-portraits',[20,21,22],['Paris · 1493','Madrid · 1498','Munich · 1500'],
   ['Begin at the cuff. Which of the things in the picture seem close enough to take from the painter?',
    'Look for the fingers you could see in Paris. What has the painter given you to look at instead?',
    'Try holding your own coat like this. How much of the gesture could someone see from across the room?']],
  ['Colour in Venice',[19,24,23],['Prague · The Feast','Berlin · The Siskin','Madrid · The Doctors'],
   ['Find the canopy. Trace a path of blue from the Virgin to the right edge of the picture.',
    'The hanging has changed colour. How far can you follow the blue before a piece of red interrupts it?',
    'Find the part of this panel where a canopy might have gone. How close are you now to the speakers?']]
 ]
 main.innerHTML=`<section class="paintRoom"><small><a href="#gallery">Gallery</a> / Albrecht Dürer</small>
 <h1>Dürer in paint</h1>
 <div class="paintDesk"><div id="paintFrame"></div>
 <article><label for="sequence">Looking exercise</label><select id="sequence">${groups.map(([name],i)=>'<option value="'+i+'">'+name+'</option>').join('')}</select>
 <div id="panelText" aria-live="polite"></div>
 <button id="turnPanel"></button>
 <div id="panelActions" class="row"></div>
 <p id="scaleNote" class="hint"></p></article></div>
 <h2>Reading the letters</h2>
 <p>In a single letter to Nuremberg, Dürer reported his success in Venice and the discovery of <a href="#a43/paintings">his first grey hair</a>. Follow a merchant’s order for fifty beads in <a href="#t26/paintings">Who paid for Venice’s pictures?</a> The <a href="#prints">print room</a> takes up the question of who paid for Dürer’s travels.</p>
 <h2>Twelve views</h2><p>Two views show opposite sides of the Haller panel in Washington. One view brings together the Madrid panels of Adam and Eve. London’s portrait of the painter’s father is catalogued as a probable copy.</p>
 ${grid([19,24,23,20,21,22,30,27,26,28,29,25].map(n=>W['43_'+n]))}</section>`
 const choice=$('#sequence'),btn=$('#turnPanel')
 let face=0
 function draw(){
  const i=+choice.value,[,ids,names,questions]=groups[i],next=(face+1)%ids.length
  const id='43_'+ids[face],w=W[id]
  $('#paintFrame').innerHTML='<a href="#'+id+'"><img src="'+w.path+'" alt="'+w.title+' · open study"></a>'
  $('#panelText').innerHTML='<h2>'+names[face]+'</h2><p>'+questions[face]+'</p>'
  btn.textContent=i?'Next · '+names[next]:face?'Return to the front':'Turn the panel over'
  $('#panelActions').innerHTML=link(id,'Read the study')+link('compare/'+id+'/43_'+ids[next],'See both together')
  $('#scaleNote').textContent=i?'The images fit the same space. See each study for measurements.':'Both photographs show the same piece of wood, 52.4 × 42.2 cm. Front and back follow the Washington catalogue. We do not know which side the first owner usually saw.'
 }
 choice.onchange=()=>{face=0;draw()}
 btn.onclick=()=>{face=(face+1)%groups[+choice.value][1].length;draw()}
 draw()
}

// Chapter text may arrive after navigation. Find its section by title, independent of chapter order.
function paintingPassage(id,route){
 const title=route==='workshop'&&id==='a42'?'A signature on a barrel':route==='seasons'?{a42:'Six paintings against a debt',t58:'How cold was the painted winter?',t13:'A river that goes nowhere in particular'}[id]:route==='antwerp'?{a42:'The boy points too',t59:'Two names for a shop'}[id]:route==='measure'?{t11:'The point of a lute',a43:'An arm sent on ahead',t28:'An awkward present for the council'}[id]:{a43:'The first grey hair',t26:'Fifty beads for Stephen Paumgartner'}[id]
 const box=document.querySelector('main [aria-label="Chapter"], main .reading')
 if(!box||!title)return
 const observer=new MutationObserver(seek)
 function stop(){
  observer.disconnect()
  window.removeEventListener('hashchange',stop)
 }
 function seek(){
  const h=[...box.querySelectorAll('.passage h2')].find(el=>el.textContent===title)
  if(!h)return
  stop()
  h.focus({preventScroll:true})
  h.scrollIntoView({block:'start'})
 }
 window.addEventListener('hashchange',stop)
 observer.observe(box,{childList:true,subtree:true})
 seek()
}
