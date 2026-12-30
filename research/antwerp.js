// Crop centres are percentages of these photographs. No claim of exact registration.
function antwerpRoom(){
 const shelf=(...ids)=>grid(ids.map(n=>W['42_'+n]))
 const details=[
 ['Whole sheets',1,50,50,50,50,'Where are the cottage and the distant island? Reverse the drawing to bring the landmarks together.'],
 ['In the boat',3,56,84,44,80,'Follow both pointing arms. The engraver puts ECCE between the passengers. Who is being asked to look?'],
 ['Above the ridge',3.4,56,20,45,19,'Compare the spaces between the prongs of the fork. Where does the engraver darken the sky?'],
 ['The walking fish',3.7,90,33,10,32,'Look below the cottage. Which way is the fish going? Compare the prints to check its feet.'],
 ['The names',4,91,87,10,86,'Restore the drawing before reading it. Look beside the oar for Bruegel and below the printed boat for Bos and the engraver’s mark.'],
 ['The publisher',4,10,89,90,88,'The date beside Cock’s name belongs to the print. Both New York impressions are first states.']
 ]
 main.innerHTML=`<section id="fishRoom"><style>
 #fishRoom .sheets{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,355px),1fr));gap:1em;margin:1.2em 0}
 #fishRoom figure{margin:0;min-width:0}#fishRoom .cut{overflow:hidden;background:#ebe6db;aspect-ratio:1.30;display:grid;align-items:center}
 #fishRoom .cut img{width:100%;height:auto;display:block;max-height:none}
 #fishRoom figcaption{margin-top:.5em;line-height:1.45;font-size:1rem}
 #fishRoom .controls{display:flex;gap:.45em;flex-wrap:wrap;margin:.8em 0}
 #fishRoom button{border:1px solid #655846;border-radius:4px;background:#faf7f0;color:#382d21;font:inherit;font-size:1rem;padding:.6em .85em;cursor:pointer}
 #fishRoom button[aria-pressed=true]{background:#254942;color:white}
 #fishRoom button:focus-visible{outline:3px solid #b96938;outline-offset:2px}
 </style><small><a href="#gallery">Gallery</a> / Antwerp</small>
 <h1>Who drew the fish?</h1>
 <p class="lead">Bruegel signed a drawing in 1556. A year later an engraving gave the credit for invention to Bosch. Put the two sheets side by side and look along the lower edge.</p>
 <div class="controls" id="fishDetails" role="group" aria-label="Choose a detail">${details.map(([t])=>'<button>'+t+'</button>').join('')}</div>
 <div class="controls"><button id="flipFish">Mirror drawing</button><button id="bothFish">Compare two prints</button></div>
 <p id="fishNote" aria-live="polite"></p>
 <div class="sheets">${[0,1].map(i=>'<figure><div class="cut"><img id="fish'+i+'"></div><figcaption></figcaption></figure>').join('')}</div>
 <small>Views fitted to the available width. Detail positions are approximate. Follow the study links for full images, measurements and credits.</small>
 <p><a href="#a42/antwerp">The boy points too · Bruegel’s life and work →</a> &nbsp; <a href="#t59/antwerp">Two names for a shop · The Antwerp trade →</a></p>
 <h2>At the edge of the crowd</h2>${shelf(1,2,9,10)}
 <h2>In the kitchen</h2>${shelf(6,7,8)}
 <h2>Invention and the name of Bosch</h2>${shelf(3,4,5,13)}
 <h2>Distance and danger</h2>${shelf(11,12,15)}
 <h2>Work, worship and judgement</h2>${shelf(14,18,16,17)}
 <h2>Three of the deadly sins</h2>${shelf(19,20,21)}</section>`
 let flip=false,two=false,n=0
 const btns=[...document.querySelectorAll('#fishDetails button')],mirror=$('#flipFish'),pair=$('#bothFish')
 function show(){
  const [topic,z,x,y,u,v,note]=details[n]
  btns.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
  mirror.disabled=two
  mirror.setAttribute('aria-pressed',String(!two&&flip))
  pair.setAttribute('aria-pressed',String(two))
  $('#fishNote').textContent=two?'Two impressions of the same state. Check the edges and the spacing of the marks. Select “Compare two prints” again to return to the drawing.':note
  for(const i of [0,1]){
   const a=$('#fish'+i),draw=!i&&!two,k=draw?'42_3':i?'42_4':'42_5',rev=draw&&flip
   const title=draw?'Bruegel · Vienna, 1556'+(rev?' · mirrored, lettering reversed':' · original orientation'):'Van der Heyden after Bruegel · Met '+(i?'28.4(22)':'17.3.859')+' · 1557'
   a.src=W[k].path;a.alt=title+' · '+topic
   a.style.transformOrigin='center'
   const shift=t=>z===1?0:Math.max(-50*(z-1),Math.min(50*(z-1),z*(50-t)))
   a.style.transform='translate('+(rev?-1:1)*shift(draw?x:u)+'%,'+shift(draw?y:v)+'%) scale('+(rev?-z:z)+','+z+')'
   a.closest('figure').querySelector('figcaption').innerHTML='<a href="#'+k+'">'+title+' →</a>'
  }
 }
 btns.forEach((b,i)=>b.onclick=()=>{n=i;show()})
 mirror.onclick=()=>{flip=!flip;show()}
 pair.onclick=()=>{two=!two;show()}
 show()
}
