// Approximate boundaries of the printed fields in the four source photographs, in pixels.
function printRoom(){
 const pairs=[
  [[1,'68.793.16',23,45,1133,1466],[2,'19.73.1',62,66,1095,1413]],
  [[11,'43.106.1',55,55,1113,1436],[12,'19.73.85',34,29,1141,1462]]
 ]
 main.innerHTML=`<section><small><a href="#gallery">Gallery</a> / Albrecht Dürer</small>
 <h1>The print room</h1>
 <p class="lead">One copper plate. Two pieces of paper. Can you tell where the printing stopped?</p>
 <div class="split"><div class="proofs">
 <div id="sheets"></div>
 <label>Move the dividing line<input type="range" min="0" max="100" value="50" id="reveal"></label>
 <div id="shelf"></div></div>
 <article><label>Choose an engraving <select id="design"><option>Adam and Eve</option><option>Melencolia I</option></select></label>
 <p><label><input type="checkbox" id="align"> Align the printed areas approximately</label></p>
 <p id="prompt"></p>
 <p>Start with both photographs at equal height. Push the slider to either end. Then align the printed areas and try again. The edges of the photographs now fall outside the frame.</p>
 <p>The two sheets are in The Metropolitan Museum of Art. Each accession number opens a study with measurements and the source photograph. The screen gives no absolute scale. A shift in position or tone can come from the camera or this rough alignment. What would persuade you that the plate itself had changed?</p>
 <h2>From copper to wood</h2>
 <p>Follow a white gap between two hairs in <a href="#43_15">Frederick’s beard</a>. Find another in the mane of a horse in <a href="#43_6">The Four Horsemen</a>. In which case could the cutter have made the white line with a stroke of the tool? On the wood the ink catches the raised surface. In the copper it sits down in the cuts.</p>
 </article></div>
 <h2>Who paid for the journey?</h2>
 <p>For <a href="#a43">Dürer’s Venice letters</a>, look in section 13 of his biography, <i>The amethyst and the dish of fish</i>. You’ll find <i>The bishop’s pass</i> in section 20 of the essay on <a href="#t59">the print trade</a>. Keep a running account for one of the journeys. Give gifts their own column. Which would have cost the most to replace with money?</p>
 <p>Take that question to Antwerp. In section 5 of <a href="#a42">Bruegel’s biography</a>, look for the names associated with <i>Big Fish Eat Little Fish</i>. Who could sell a sheet and who could take credit for the invention?</p>
 <h2>Sixteen designs, eighteen impressions</h2>${grid(Array.from({length:18},(_,i)=>W['43_'+(i+1)]))}</section>`
 const frame=$('#sheets'),slider=$('#reveal'),choice=$('#design'),align=$('#align')
 function reveal(){
   frame.style.setProperty('--divide',slider.value+'%')
   slider.setAttribute('aria-valuetext',slider.value+' percent of the left photograph visible')
 }
 function draw(){
   const pair=pairs[choice.selectedIndex]
   $('#prompt').textContent=choice.selectedIndex?'Start at the square of numbers. When its corners match, how well do the rungs of the ladder coincide?':'Watch the edge above the trees. Then try to keep the mouse still as you cross from one sheet to the other.'
   frame.replaceChildren()
   $('#shelf').replaceChildren()
   for(const [n,number,x,y,w,h] of pair){
     const im=new Image()
     im.alt=choice.value+' · '+number
     im.src=n===1?'plates/adam.jpg':'plates/43_'+n+'.jpg'
     if(align.checked)im.style.cssText='height:'+155000/h+'%;width:auto;max-width:none;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%'
     const layer=document.createElement("div"); layer.append(im); frame.append(layer)
     const a=document.createElement('a')
     a.href='#43_'+n
     a.textContent=number
     $('#shelf').append(a)
   }
   reveal()
 }
 slider.oninput=reveal
 choice.onchange=align.onchange=draw
 draw()
}
