// Initial, inspected photographs only. Catalogue strings never grant scale by themselves.
const WorkComparison = (() => {
  'use strict'
  // File, intrinsic width and height, physical height and width (cm), component, source URL.
  // NG186 has its own shared record. Do not copy its dimensions here.
  const checked = {
    '12_0':["12_0.webp", 698, 960, 26, 19, "picture without its frame", "https://www.nationalgallery.org.uk/paintings/jan-van-eyck-portrait-of-a-man-self-portrait"],
    '12_1':["12_1.webp", 702, 960, null, null, "painted surface", null],
    '12_4':["12_4.webp", 364, 960, 90.2, 34.1, "painted surface", "https://www.nga.gov/artworks/46-annunciation"],
    '19_7':["19_7.webp", 734, 960, 44.1, 33.7, "whole panel", "https://www.metmuseum.org/art/collection/search/437056"],
    '19_8':["19_8.webp", 741, 960, 44.1, 34, "whole panel", "https://www.metmuseum.org/art/collection/search/437056"],
    '28_3':["plates/28_3.jpg", 1280, 1739, 108.7, 81, "unframed panel", "https://www.nationalgallery.org.uk/paintings/raphael-pope-julius-ii"],
    '30_4':["plates/30_4.jpg", 1235, 1500, 81.2, 66.3, "unframed canvas", "https://www.nationalgallery.org.uk/paintings/titian-portrait-of-gerolamo-barbarigo"],
    '32_7':["plates/32_7.jpg", 1280, 1144, 104.3, 116.8, "unframed canvas", "https://www.rct.uk/collection/405776"],
    '32_10':["plates/32_10.jpg", 1207, 1500, 87.3, 71.1, "unframed canvas", "https://www.metmuseum.org/art/collection/search/436917"],
    '30_20':["plates/30_20.jpg", 1280, 1173, 184.5, 202.2, "unframed canvas", "https://www.nationalgallery.org.uk/paintings/titian-diana-and-actaeon"],
    '34_7':["plates/34_7.jpg", 1280, 870, 677, 994, "unframed canvas", "https://collections.louvre.fr/en/ark:/53355/cl010064382"],
    '157_1':["plates/nga1164.jpg", 612, 1150, 193.5, 103, "overall canvas", "https://www.nga.gov/artworks/1164-saint-martin-and-beggar"],
    '157_2':["plates/nga1165.jpg", 622, 1150, 193.5, 103, "overall canvas", "https://www.nga.gov/artworks/1165-madonna-and-child-saint-martina-and-saint-agnes"],
    '48_3':["plates/nga1937-1-40.jpg", 593, 800, 127.6, 94.9, "painted surface", "https://www.nga.gov/artworks/47-nativity"],
  }
  function measurement(id) {
    const w=W[id]
    if(!w || w.external) return {reason:'This image is available at its source only.'}
    if(id==='12_10') return {reason:'This is an enlargement of the mirror. The recorded size belongs to the whole painting.'}
    if(id==='13_1') return {reason:'The collection and technical study give different heights for this altarpiece.'}
    if(id==='13_5') return {reason:'The painted area and panel have different dimensions. The photograph’s exact boundary is uncertain.'}
    if(['7_4','8_8'].includes(id)) return {reason:'The photograph includes a rectangular surround. Its limits do not match the measurements of the relief.'}
    if(!checked[id]) {
      const text=w.title+' '+objectFiles[id]?.[1]
      return {reason:/detail|crop|enlargement|composite|fragment/i.test(text)
        ?'This view shows a detail, fragment or composite without verified measurements for this crop.'
        :'We have not matched the edges in this view to a reliable physical measurement.'}
    }
    const [path,pixelWidth,pixelHeight,height,width,component,url]=checked[id]
    const size=w.size||artworkSize[id]
    if(!size || size[0]!==pixelWidth || size[1]!==pixelHeight || (w.path||id+'.webp')!==path)
      return {reason:'This image has changed and needs a new check.'}
    const inspection={id,path,component,pixelWidth,pixelHeight,frontal:true,fullExtent:true}
    let record
    if(id==='12_1'){
      if(typeof BrugesPilot==='undefined'||!BrugesPilot.scaleRecord) return {reason:'The panel measurement is unavailable.'}
      record=BrugesPilot.scaleRecord()
      if(!record) return {reason:'The shared panel record could not be verified.'}
    } else {
      const source={id:'dimensions.'+id,url}
      const claim={subject:id,aspect:'dimensions',status:'documented',sources:[source.id],measurement:{height,width,component,unit:'cm'}}
      record={view:{id,work:id,kind:'whole',rights:{path,use:'local'}},claim,source}
    }
    return RelativeScale.check(record.view,record.claim,record.source,inspection)
  }

  function renderScale(ids) {
    const items=ids.map(measurement)
    const result=RelativeScale.layout(items[0],items[1],920,510)
    const legend=items.map((v,i)=>{
      const title=htmlText(W[ids[i]].title)
      return '<li><strong>'+title+'</strong> · '+(v.reason?htmlText(v.reason):
        v.height+' × '+v.width+' cm · '+htmlText(v.component)+' · '+sourceLink(v.source,'Measurement source'))+'</li>'
    }).join('')
    const list='<ol class="measurements">'+legend+'</ol>'
    if(result.reasons) return '<h3>Why scale is unavailable</h3>'+list+
      '<p>Try '+link('compare/12_0/12_1','two paintings by Van Eyck')+' or '+link('compare/30_4/34_7','a portrait beside The Wedding at Cana')+'.</p>'
    const [a,b,h]=result.boxes
    const picture=(box,n)=>{
      const original=W[box.id]
      const path=htmlText(original.path||box.id+'.webp')
      return '<image href="'+path+'" x="'+box.x+'" y="'+box.y+'" width="'+box.width+'" height="'+box.height+'" preserveAspectRatio="xMidYMax meet"/>'+
        '<text x="'+(box.x+box.width/2)+'" y="550">'+n+'</text>'
    }
    // 51 × 170 drawing units. Both feet and both works share the same baseline.
    const human='<g transform="translate('+h.x+' '+h.y+') scale('+result.pixelsPerCm+')" fill="currentColor">'+
      '<ellipse cx="25.5" cy="10.5" rx="8" ry="10.5"/>'+
      '<path d="M21 18 L20 23 Q8 25 6 31 L3 62 1 84 Q2 92 6 89 L10 67 13 47 15 68 11 87 14 126 15 162 10 167 10 170 22 170 23 130 25.5 97 28 130 29 170 41 170 41 167 36 162 37 126 40 87 36 68 38 47 41 67 45 89 Q49 92 50 84 L48 62 45 31 Q43 25 31 23 L30 18Z"/></g>'
    const description=items.map((v,i)=>W[ids[i]].title+', '+v.height+' cm high').join('. ')+'. Reference figure, 170 cm tall.'
    return '<h3>Relative size</h3><svg class="sizeChart" viewBox="-30 -12 980 586" role="img" aria-label="'+htmlText(description)+'">'+
      '<path d="M0 511H920" stroke="currentColor" stroke-width="1.5"/>'+picture(a,1)+picture(b,2)+human+
      '<text x="'+(h.x+h.width/2)+'" y="550">3</text></svg>'+list.replace('</ol>','<li>Reference figure · 170 cm tall</li></ol>')+
      '<p>Both works and the figure use one scale. The bottom edges line up for comparison. Their position here tells us nothing about the height at which either picture hung. Dimensions are height × width.</p>'
  }

  function attach(ids,section) {
    if(!ids.every(id=>W[id]?.year>=1250&&W[id].year<=1600)) return
    const pair=section.querySelector('.pair')
    const shared=section.querySelector('input[aria-label="Zoom both works"]')
    const toolbar=document.createElement('div')
    toolbar.className='compareTools'
    const any=ids.some(id=>!W[id].external)
    toolbar.innerHTML='<div class="row">'+(any?'<button type="button" data-fit>Fit both</button>':'')+
      (ids.every(id=>!W[id].external)?'<button type="button" aria-pressed="false" data-separate>Independent zoom</button>':'')+
      '<button type="button" aria-expanded="false" aria-controls="physicalScale" data-scale>Compare sizes</button></div>'+
      '<div id="physicalScale" hidden></div><p class="panHelp" hidden>Scroll inside each picture to move around it. With the keyboard, focus a picture area and use the arrow keys.</p>'
    pair.before(toolbar)
    const scale=toolbar.querySelector('[data-scale]'), box=toolbar.querySelector('#physicalScale')
    scale.onclick=()=>{
      if(box.hidden)box.innerHTML=renderScale(ids)
      box.hidden=!box.hidden
      scale.setAttribute('aria-expanded',String(!box.hidden))
    }
    const split=toolbar.querySelector('[data-separate]')
    const panels=Array.from(pair.children).map((panel,i)=>{
      const frame=panel.querySelector('figure.plate > div'), photo=frame?.querySelector('img')
      if(!photo) return null
      const controls=document.createElement('label')
      controls.className='detailZoom'
      controls.hidden=true
      controls.innerHTML='Zoom '+(i+1)+' <output>1×</output><input type="range" min="1" max="6" step=".1" value="1" aria-label="Zoom work '+(i+1)+'">'
      panel.querySelector('select').after(controls)
      frame.classList.add('detailWindow')
      frame.setAttribute('role','group')
      frame.setAttribute('aria-label','Pan '+W[ids[i]].title)
      const slider=controls.querySelector('input')
      function zoom(level) {
        const midX=(frame.scrollLeft+frame.clientWidth/2)/Math.max(1,frame.scrollWidth)
        const midY=(frame.scrollTop+frame.clientHeight/2)/Math.max(1,frame.scrollHeight)
        photo.style.width=level*100+'%'
        photo.style.height=level*100+'%'
        frame.scrollLeft=midX*frame.scrollWidth-frame.clientWidth/2
        frame.scrollTop=midY*frame.scrollHeight-frame.clientHeight/2
        frame.tabIndex=level>1?0:-1
        slider.value=level
        controls.querySelector('output').textContent=level+'×'
      }
      slider.oninput=()=>{zoom(+slider.value);help()}
      return {controls,slider,zoom}
    }).filter(Boolean)
    function help(){
      toolbar.querySelector('.panHelp').hidden=!panels.some(p=>+p.slider.value>1)
    }
    function together(value) {
      shared.value=value
      panels.forEach(p=>p.zoom(value))
      help()
    }
    shared.oninput=()=>together(+shared.value)
    function independent(on) {
      if(!split)return
      split.setAttribute('aria-pressed',String(on))
      shared.parentElement.hidden=on
      panels.forEach(p=>p.controls.hidden=!on)
      if(!on)together(1)
    }
    if(split)split.onclick=()=>independent(split.getAttribute('aria-pressed')!=='true')
    const fit=toolbar.querySelector('[data-fit]')
    if(fit)fit.onclick=()=>{independent(false);together(1)}
  }
  return {attach,measurement}
})()
