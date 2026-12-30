// Slots follow KHM's reconstruction. The missing panel has no image or catalogue ID.
function seasonsRoom(){
 const slots=[
  ['Feb–Mar','Early spring','42_22','Follow the pollarded trees down to the village. Which gives a closer date, the storm or the party under the trees?'],
  ['Apr–May','Late spring',null,'The sixth panel is lost. Compare the two neighbours below. Choose a change in the landscape you would expect in the interval, then think of two different occupations the artist could have chosen.'],
  ['Jun–Jul','Early summer','42_23','Trace the route of the hay from the ground to the wagon. How many times has somebody had to move it?'],
  ['Aug–Sep','Late summer','42_1','Find a person disappearing into standing grain. How much of this view could that worker see?'],
  ['Oct–Nov','Autumn','42_24','Follow the white cow towards the trees. Where does the ground disappear under the animals?'],
  ['Dec–Jan','Winter','42_25','Compare the hunters with the skaters. Who can spare the time to enjoy the weather?']
 ]
 const shelf=(...ids)=>grid(ids.map(i=>W[i]))
 main.innerHTML=`<section id="yearRoom"><style>
 #yearRoom .months{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,142px),1fr));gap:6px;margin:1.3em 0}
 #yearRoom button{border:1px solid #a39880;border-radius:3px;background:#fffaf1;color:#392f25;font:inherit;font-size:1rem;padding:.75em .4em;cursor:pointer}
 #yearRoom button b{display:block}#yearRoom .lost{border-style:dashed}
 #yearRoom button[aria-pressed=true]{background:#274a44;color:white}
 #yearRoom button:focus-visible{outline:3px solid #ac562b;outline-offset:2px}
 #yearRoom figure{margin:0;min-width:0}#yearRoom figure img{display:block;width:100%;height:auto}
 #yearRoom figcaption{margin:.6em 0 1.1em;font-size:1rem;line-height:1.45}
 #yearRoom .side{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:1rem}
 #yearRoom .side>a{grid-column:1/-1}#yearRoom .slot{max-width:960px;margin:auto}
 #yearRoom .seasonLinks{display:flex;gap:1em;flex-wrap:wrap}
 #yearRoom .seasonLinks a{flex:1 1 200px}
 </style>
 <small><a href="#gallery">Gallery</a> / Pieter Bruegel the Elder</small>
 <h1>A year in six paintings</h1>
 <p class="lead">Five landscapes survive from a set owned by an Antwerp merchant. Choose a pair of months to follow the work through the year. What belongs in the gap?</p>
 <div class="months" role="group" aria-label="Season">${slots.map(([date,s,k])=>'<button class="'+(k?'':'lost')+'"><b>'+date+'</b>'+s+(k?'':' · lost')+'</button>').join('')}</div>
 <div id="seasonText" aria-live="polite"></div><div id="seasonView"></div>
 <p><small>Dates follow the <a href="https://zeitendernatur.khm.at/en/chapter-ii-the-seasons-a-la-bruegel/">Kunsthistorisches Museum reconstruction</a>. Images fit the screen. Select a picture for its study, measurements and image credit.</small></p>
 <div class="seasonLinks"><a href="#a42/seasons">Six paintings against a debt →</a><a href="#t58/seasons">How cold was the painted winter? →</a><a href="#antwerp">Bruegel and the Antwerp print trade →</a></div>
 <h2>A roof under the rock</h2><p>Look through the hole in the Madrid rock and then under the logs in the print. If you were sheltering there, how much of the distant weather could you see?</p>
 <div class="side"><figure><a href="plates/patinir-jerome.jpg"><img loading="lazy" width="1950" height="1593" src="plates/patinir-jerome.jpg" alt="Jerome with a lion under a dark rock arch, with rain across the river beyond"></a>
 <figcaption>Joachim Patinir · <a href="https://www.museodelprado.es/coleccion/obra-de-arte/wd/116e5d91-b895-48cf-9cf1-3bd5bf17f983">Landscape with Saint Jerome</a> · Prado, P001614 · <a href="https://commons.wikimedia.org/wiki/File:Paisaje_con_san_Jerónimo,_Joachim_Patinir,_Museo_del_Prado.jpg">Public domain, Wikimedia Commons</a></figcaption></figure>
 <figure><a href="#42_11">${img('42_11')}</a><figcaption><a href="#42_11">The Penitent Magdalene</a> · Johannes and Lucas van Doetecum after Bruegel · The Met, CC0</figcaption></figure></div>
 <p><a href="#t13/seasons">Patinir and a river that goes nowhere in particular →</a></p>
 <h2>A winter in the family</h2><p><a href="#a42/workshop">A signature on a barrel · How the workshop repeated a design →</a></p><p><a href="#compare/42_26/69_1">Compare the Brussels paintings of 1566 and 1610 →</a> Allow for the frame on the later photograph. Can the same pattern have served for the travellers and the village?</p>
 ${shelf('42_26','70_2','42_9')}
 <h2>The working day</h2>${shelf('83_2','82_1','67_1')}
 <h2>Roads and processions</h2>${shelf('51_1','67_2','54_2','62_2')}
 <h2>Through an opening</h2>${shelf('45_1','55_1','64_1')}
 <p><a href="#course/9">Week 9 · Courts, workshops and portable splendour →</a></p></section>`
 const buttons=[...document.querySelectorAll('#yearRoom button')]
 function show(i){
  const [,s,k,q]=slots[i]
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  $('#seasonText').innerHTML='<h2>'+(k?W[k].title:'Late spring · no surviving panel')+'</h2><p>'+q+'</p>'
  const items=k?[i]:[0,2]
  $('#seasonView').className=k?'slot':'side'
  $('#seasonView').innerHTML=items.map(j=>{
   const [dates,season,id]=slots[j]
   return '<figure><a href="#'+id+'">'+img(id)+'</a><figcaption><a href="#'+id+'">'+W[id].title+' →</a> · '+season+' · '+objectFiles[id][2]+' · <a href="'+W[id].rights+'">'+(id==='42_1'?'CC0':'Public domain')+'</a></figcaption></figure>'
  }).join('')+(k?'':'<a href="#compare/42_22/42_23">Compare the adjoining seasons →</a>')
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 show(5)
}
