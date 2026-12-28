// A reviewed edge describes one proposition. The source may support a narrower
// statement than the comparison. No automatic classification of legacy prose.
const ConnectionPaths = (() => {
  'use strict'
  const kinds = {
    'documented-contact':'Documented contact',
    'possible-access':'Possible access',
    influence:'Influence',
    'visual-analogy':'Visual analogy',
    'teaching-comparison':'Teaching comparison',
    attribution:'Attribution',family:'Family',training:'Training'
  }
  const evidence = {documented:'Documented',observed:'Observed',inferred:'Inferred',disputed:'Disputed'}
  const extra = {
    fontanaKeys:['Smarthistory · Fontana at the spinet','https://smarthistory.org/lavinia-fontana-self-portrait-spinet/'],
    hemessenEasel:['Smarthistory · Hemessen at the easel alongside Anguissola','https://smarthistory.org/sofonisba-anguissola/'],
    nelliHall:['Santa Maria Novella · Nelli’s Last Supper','https://www.smn.it/en/magazine/the-last-supper-by-plautilla-nelli-in-santa-maria-novella/'],
    perspective:['Max Planck Institute · Reconstructing the geometry','https://www.mpiwg-berlin.mpg.de/research/projects/FG_Dupre_Masaccio_Elements_Painting'],
    padua:['The Met · Italian Paintings, vol. 4, Mantegna (PDF)','https://resources.metmuseum.org/resources/metpublications/pdf/Italian_Paintings_A_Catalogue_of_the_Collection_of_The_Metropolitan_Museum_of_Art_Vol_4_North_Ita.pdf#page=43'],
    francis:['The Frick Collection · Saint Francis','https://www.frick.org/blogs/curatorial/mapping_provenance_bellinis_st_francis_desert'],
    room:['National Gallery · NG186','https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait']
  }
  const reviews=[
    ['a150','a146','family','documented','Levina was Simon’s daughter. The red inscription beneath his own likeness names his father. Nothing comparable on the English miniature names its maker. The Royal Collection now catalogues it as British School.',['cat150_4','cat146_1','cat150_2']],
    ['a146','a49','attribution','inferred','Read the Met’s artist heading alongside its description. Two names appear above the picture, but the curator says Bening probably painted the landscape. The proposal concerns only part of the panel.',['cat146_5','cat146_3']],
    ['a20','a146','possible-access','inferred','The Ghent guild transaction of 1469 links Hugo to Alexander Bening. Simon was born years afterwards. Drawings could have travelled through the family without the two painters ever meeting. The guarantee cannot tell us which sheets Simon saw.',['ghentSurety','cat146_0']],
    ['a148','a147','family','documented','The father and son are securely identified. For the proposed lessons we depend on a reconstruction of how Gerard’s workshop functioned. No date for Lucas’s first instruction follows from the date of a manuscript.',['cat148_0','cat147_3']],
    ['a147','a149','family','documented','Dürer identifies Susanna through her father and then records paying her for a little image of Christ. The subject matters. That transaction documents a devotional image, while the portrait shown here raises a separate question of authorship.',['cat149_5','cat149_0']],
    ['a149','a148','family','documented','Susanna and Lucas were siblings. Saltmarsh’s first caption gives the Yale portrait to Lucas. Her conclusion considers Susanna as a possibility. A reader who stops at the caption misses the question the article sets out to answer.',['cat149_0','cat148_1']],
    ['a151','a150','training','disputed','The Starr catalogue entertains instruction by Teerlinc. Town examines the difficulties with that proposal. If we use an uncertain Teerlinc attribution to identify her teaching in Hilliard, what independent check have we left?',['cat152_6','cat151_0','cat150_2']],
    ['a151','a152','training','documented','Oliver is recorded as Hilliard’s pupil. The Starr catalogue explains why the dates often given for an apprenticeship remain estimates. The relevant run of guild records was lost in a fire.',['cat152_1','cat152_6']],
    ['a152','a151','teaching-comparison','observed','Compare how the lower edge of each beard meets the ruff. The Met qualifies its identification of the younger sitter. A likeness between the two beards would still leave open the possibility of a shared fashion.',['cat152_4','cat151_4']],
    ['a73','a68','visual-analogy','observed','In Hemessen’s picture the brush almost touches the face taking shape on the easel. In Fontana’s the fingers nearest us are at the keyboard. The empty easel behind her leaves us to supply a second activity for those hands.',['fontanaKeys','hemessenEasel']],
    ['a74','a73','teaching-comparison','observed','Nelli’s canvas is roughly seven metres across. Fontana’s self-portrait is less than a foot high. Use the linked museum view for Nelli. Which gestures at the supper table could still be read from the far side of a refectory?',['nelliHall','fontanaKeys']],
    ['a169','a42','family','documented','Pieter Bruegel the Elder married Mayken Verhulst’s daughter, also called Mayken. The comparison of landscape labour tests a visual affinity; it does not establish tuition.',['cat169_0','cat169_14']],
    ['a9','a10','documented-contact','documented','The payment record places Donatello there as a witness. The two works below are examples of each artist’s practice. Neither is the payment document.',['10.1']],
    ['a9','a16','possible-access','inferred','The Met describes Mantegna studying sculpture in Padua. The marble David shown here is a Florentine comparison. The opportunity in Padua concerns different sculptures.',['padua']],
    ['a2','a10','influence','inferred','The National Gallery traces the use of light to model bodies back to Giotto. The resemblance concerns a way of painting, across a gap of several generations.',['10.0']],
    ['a7','a10','influence','disputed','Santa Maria Novella presents a traditional attribution of the perspective. The Max Planck project offers a different construction. Reconstructing a method cannot by itself identify who supplied it.',['r7Trinity','perspective']],
    ['a13','a19','training','disputed','The National Gallery recognises Rogier’s influence. That judgement leaves the conditions in which Memling learnt the designs open. Compare where the saved and the damned separate.',['19.0','mem2']],
    ['a16','a18','family','documented','The National Gallery identifies the painters as brothers-in-law. Its discussion concerns two versions of the Agony. The landscapes paired here ask a separate question about prayer.',['70.2','r6Garden','francis']],
    ['a48','a12','visual-analogy','observed','Both collections describe figures in convex mirrors. The change from the rear wall to the counter is visible. It cannot prove that Christus saw the London painting.',['cat48_1','room']],
    ['a50','a48','teaching-comparison','observed','Use the hands around each balance to identify who controls the weighing. The comparison tests how the figures share a task. No encounter between the painters is implied.',['q7lou','cat48_1']],
    ['a63','a48','visual-analogy','observed','Look for the corner of a room behind the Carthusian. The darker ground behind Antonello’s sitter makes it harder to judge his distance from a wall.',['cat63_1','cat48_2']]
  ]
  const reviewed=new Map()
  for(const [from,to,kind,status,statement,sources] of reviews) {
    const matches=library.ties.filter(t=>t.ids.join('/')===from+'/'+to)
    if(matches.length!==1||sources.some(k=>!(extra[k]||library.sources[k])))continue
    reviewed.set(matches[0],{id:'tie.'+from+'.'+to,from,to,kind,status,statement,sources})
  }
  function note(tie) {
    const edge=reviewed.get(tie)
    if(!edge)return ''
    const citations=edge.sources.map(k=>{
      const [title,url]=extra[k]||library.sources[k]
      return sourceLink(url,title)
    })
    const onward=tie.ids.map(id=>link('connections/'+id,'Follow '+entry(id).title)).join(' · ')
    return `<div class="tieEvidence"><strong>${kinds[edge.kind]} · ${evidence[edge.status]}</strong><p>${edge.statement}</p>
      <p>${citations.join(' · ')}</p><p>${onward}</p></div>`
  }
  function select(id,label,choices,active) {
    return `<label>${label}<select id="${id}">${Object.entries(choices).map(([key,text])=>`<option value="${key}" ${key===active?'selected':''}>${text}</option>`).join('')}</select></label>`
  }
  function mount(requested) {
    const artists=[...new Set([...reviewed.keys()].flatMap(t=>t.ids))].sort((a,b)=>entry(a).title.localeCompare(entry(b).title))
    const focus=artists.includes(requested)?requested:''
    const names=Object.fromEntries(artists.map(id=>[id,entry(id).title]))
    const menu=select('tieFocus','Start with',{'':'All artists',...names},focus)+
      select('tieKind','Relationship',{'':'All relationships',...kinds})+
      select('tieEvidence','Evidence',{'':'All evidence',reviewed:'Reviewed links',...evidence})
    const heading=document.querySelector('main h1')
    heading.insertAdjacentHTML('afterend',`<div class="tieMenu">
      <p>Follow an artist from one connection to the next, or read the list below. The evidence filters cover ${reviewed.size} reviewed links. The full list also includes earlier entries without an evidence label.</p>
      <div class="row">${menu}<button type="button" id="tieReset">Clear filters</button></div>
      <div id="tieNeighbours"></div></div>`)
    const form=heading.parentElement
    const total=form.querySelector('#total')
    total.setAttribute('role','status')
    form.querySelector('#threads').setAttribute('role','list')
    for(const el of form.querySelectorAll('.tieMenu select'))el.onchange=()=>{
      if(el.id==='tieFocus')history.replaceState(history.state,'','#connections'+(el.value?'/'+el.value:''))
      filterTies()
    }
    form.querySelector('#tieReset').onclick=()=>{
      for(const el of form.querySelectorAll('select,input'))el.value=''
      form.querySelector('#tieType').selectedIndex=0
      history.replaceState(history.state,'','#connections')
      filterTies()
      form.querySelector('#tieFocus').focus()
    }
  }
  function filter(list) {
    const focus=$('#tieFocus').value,kind=$('#tieKind').value,status=$('#tieEvidence').value
    const found=list.filter(t=>{
      const e=reviewed.get(t)
      return (!focus||t.ids.includes(focus))&&(!kind||kind===e?.kind)&&
        (!status||(status==='reviewed'?!!e:status===e?.status))
    })
    const next=[...new Set(found.filter(t=>reviewed.has(t)).flatMap(t=>t.ids))].filter(id=>id!==focus)
    $('#tieNeighbours').innerHTML=next.length?`<p>${focus?'From '+entry(focus).title:'Explore reviewed links'} → ${next.map(id=>link('connections/'+id,entry(id).title)).join(' · ')}</p>`:''
    return found
  }
  return {mount,filter,note,reviewed}
})()
