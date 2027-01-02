// All photographs share one modal. Magnification is relative to the fitted picture.
const PictureViewer=(()=>{
  const dialog=document.querySelector('dialog')
  const stage=dialog.querySelector('#viewer')
  const controls=dialog.querySelector('#controls')
  const close=controls.querySelector('[data-close]')
  const together=controls.querySelector('[data-together]')
  const detail=controls.querySelector('[data-detail-view]')
  const hint=dialog.querySelector('.viewHint')
  const action=controls.querySelector('[data-study]')
  const reading=document.createElement('details')
  reading.className='viewReading'
  reading.hidden=true
  hint.before(reading)
  function alongside(ids){
    reading.hidden=true
    reading.open=false
    reading.replaceChildren()
    if(!ids)return
    const [page,a,b]=location.hash.slice(1).split('/')
    let title,paragraphs
    if(page==='compare'&&a&&b&&ids.every(id=>id===a||id===b)){
      const pair=pairReadings[a+'/'+b]||pairReadings[b+'/'+a]
      title='Read the comparison'
      paragraphs=pair?.slice(1,-1)||essayComparisons[[a,b].sort().join('/')]
    }else if(page==='discover'&&a===ids[0]){
      title='Read about this picture'
      paragraphs=[...main.querySelectorAll('.discoveryText > p')].map(p=>p.textContent)
    }else if(page==='guide'||page==='weekly'){
      title='Read the guide'
      paragraphs=[...main.querySelectorAll('.guidePicture')].filter(f=>ids.includes(f.querySelector('img')?.dataset.picture))
        .flatMap(f=>[...f.querySelectorAll('p')].map(p=>p.textContent))
    }
    if(!paragraphs?.length)return
    const summary=document.createElement('summary'),body=document.createElement('div')
    summary.textContent=title
    body.tabIndex=0
    body.setAttribute('role','region')
    body.setAttribute('aria-label',title)
    for(const text of paragraphs){
      const p=document.createElement('p')
      p.textContent=text
      body.append(p)
    }
    reading.append(summary,body)
    reading.hidden=false
  }
  const caption=document.createElement('div')
  caption.className='viewObservation'
  caption.hidden=true
  caption.setAttribute('role','status')
  hint.before(caption)
  const angleControl=document.createElement('label')
  angleControl.className='viewAngle'
  angleControl.hidden=true
  angleControl.innerHTML='Front <input type="range" min="0" max="100" aria-label="Simulated viewing angle"> Side'
  const angleSlider=angleControl.querySelector('input')
  angleSlider.oninput=()=>{
    const p=panes[0]
    p.oblique=+angleSlider.value/100
    p.x=p.y=0
    render(p)
  }
  caption.before(angleControl)
  let studySpec,studying=false
  const limit=(x,max)=>Math.max(-max,Math.min(max,x))
  const clamp=z=>Math.max(1,Math.min(8,z))
  let panes=[],active,linked=false,origin
  function select(p){
    active=p
    for(const pane of panes)pane.frame.classList.toggle('chosen',pane===p)
  }
  function render(p){
    const {area,img,z}=p
    const w=area.clientWidth,h=area.clientHeight
    if(!img.naturalWidth||!w||!h)return
    const sideways=p.turn===90
    const iw=sideways?img.naturalHeight:img.naturalWidth,ih=sideways?img.naturalWidth:img.naturalHeight
    // Compress the long axis of the anamorphosis, keeping its centre fixed.
    // This is an optical demonstration on the reproduction, not a measured
    // reconstruction of a spectator's exact position in front of the panel.
    const t=p.oblique
    const squeeze=1-.868*t
    const fit=t==null?Math.min(w/iw,h/ih):Math.min(w/(900*squeeze+70),h/(430*squeeze+100))
    p.width=iw*fit
    p.height=ih*fit
    p.x=limit(p.x,Math.max(0,(p.width*z-w)/2))
    p.y=limit(p.y,Math.max(0,(p.height*z-h)/2))
    img.style.width=img.naturalWidth*fit+'px'
    img.style.height=img.naturalHeight*fit+'px'
    img.style.transform='translate(-50%,-50%) translate('+p.x+'px,'+p.y+'px) scale('+z+')'
    if(t!=null)img.style.transform+=' rotate('+(-24.5-10*t)+'deg) scaleX('+squeeze+') rotate(24.5deg) translate(2.2%,-38%)'
    if(p.turn)img.style.transform+=' rotate('+p.turn+'deg)'
    if(p.overlay){
      p.overlay.style.width=img.style.width
      p.overlay.style.height=img.style.height
      p.overlay.style.transform=img.style.transform
    }
    p.readout.textContent=+(z.toFixed(2))+'×'
    area.classList.toggle('magnified',z>1)
  }
  // Preserve the point under the pointer, even when the pinch midpoint moves.
  function change(p,z,x=0,y=0,dx=0,dy=0){
    p.preset=null
    const ratio=clamp(z)/p.z
    p.x=x+(p.x-x)*ratio+dx
    p.y=y+(p.y-y)*ratio+dy
    p.z=clamp(z)
    render(p)
    if(linked)for(const other of panes)if(other!==p){
      // Share magnification, allowing the reader to align unrelated details independently.
      other.preset=null
      const k=p.z/other.z
      other.x*=k;other.y*=k;other.z=p.z
      render(other)
    }
  }
  function resetStudy(){
    studying=false
    angleControl.hidden=true
    caption.hidden=true
    caption.textContent=''
    hint.hidden=!guide.hidden
    action.textContent=studySpec?.label||''
    for(const p of panes){
      p.oblique=null
      p.turn=0
      if(p.detailPhoto){
        p.detailPhoto=false
        p.img.src=p.src
      }
      p.overlay?.remove()
      p.overlay=null
      p.preset=null
    }
  }
  function fit(){
    resetStudy()
    for(const p of panes){p.z=1;p.x=p.y=0;render(p)}
  }
  function inspect(){
    if(!studySpec)return
    if(studying){
      if(studySpec.mode==='lines'||studySpec.mode==='mask'){
        // Flick between the two views without disturbing the reader’s zoom.
        const hide=studying===true
        for(const p of panes)if(p.overlay)p.overlay.style.visibility=hide?'hidden':'visible'
        action.textContent=hide?studySpec.label:studySpec.mode==='mask'?'Uncover':'Hide lines'
        studying=hide?'uncovered':true
      }else fit()
      return
    }
    studying=true
    guide.hidden=hint.hidden=true
    caption.textContent=studySpec.note
    caption.hidden=false
    if(linked)together.click()
    const angle=studySpec.mode==='quarter'?90:studySpec.mode==='turn'?180:0
    action.textContent=studySpec.mode==='lines'?'Hide lines':studySpec.mode==='mask'?'Uncover':angle?'Turn back':panes.length===2?'Both pictures in full':'Whole picture'
    for(const p of panes){
      p.turn=angle
      if(studySpec.mode==='skull'){
        p.oblique=1
        p.preset=null
        p.z=1
        p.x=p.y=0
        angleControl.hidden=false
        angleSlider.value=100
        render(p)
        continue
      }
      const photo=LookingTools.detailPhoto(p.id,studySpec)
      if(photo){
        p.detailPhoto=true
        p.img.src=photo.src
      }
      if(studySpec.mode==='lines'||studySpec.mode==='mask'){
        p.overlay=studySpec.mode==='mask'?LookingTools.cover(studySpec,p.id):LookingTools.diagram(p.id)
        if(p.overlay)p.area.append(p.overlay)
      }
      render(p)
      focusBox(p,photo?.box||studySpec.boxes[p.id])
    }
  }
  action.onclick=inspect
  function gestures(p){
    const a=p.area,points=new Map()
    let lastTap,start
    const local=e=>{
      const r=a.getBoundingClientRect()
      return {x:e.clientX-r.left-r.width/2,y:e.clientY-r.top-r.height/2}
    }
    const distance=(u,v)=>Math.hypot(u.x-v.x,u.y-v.y)
    const mid=(u,v)=>({x:(u.x+v.x)/2,y:(u.y+v.y)/2})
    a.onfocus=()=>select(p)
    a.onpointerdown=e=>{
      if(e.button!==0||points.size>=2||e.target.closest('a'))return
      select(p)
      a.setPointerCapture(e.pointerId)
      const pt=local(e)
      points.set(e.pointerId,pt)
      start=points.size===1?{...pt,time:e.timeStamp}:null
      if(!start)lastTap=null
    }
    a.onpointermove=e=>{
      const prev=points.get(e.pointerId)
      if(!prev)return
      const next=local(e)
      if(start&&distance(start,next)>5)start=null
      points.delete(e.pointerId)
      const second=points.values().next().value
      points.set(e.pointerId,next)
      if(second){
        const from=mid(prev,second),to=mid(next,second)
        change(p,p.z*distance(next,second)/Math.max(1,distance(prev,second)),from.x,from.y,to.x-from.x,to.y-from.y)
      }else if(!start&&p.z>1)change(p,p.z,0,0,next.x-prev.x,next.y-prev.y)
    }
    a.onpointerup=e=>{
      if(!points.delete(e.pointerId))return
      if(start&&e.timeStamp-start.time<400){
        if(lastTap&&start.time-lastTap.time<380&&distance(start,lastTap)<32){
          change(p,p.z>1?1:2.5,start.x,start.y)
          lastTap=null
        }else lastTap=start
      }else lastTap=null
      start=null
    }
    a.onlostpointercapture=a.onpointercancel=e=>{
      if(points.delete(e.pointerId))start=lastTap=null
    }
    a.addEventListener('wheel',e=>{
      if(e.ctrlKey||e.metaKey)return
      e.preventDefault()
      select(p)
      const pt=local(e)
      change(p,p.z*Math.exp(-limit(e.deltaY*(e.deltaMode?16:1),160)*.0025),pt.x,pt.y)
    },{passive:false})
  }
  // Zoom labels can change the available space. Apply the new fit after layout.
  let resizeFrame
  const resize=new ResizeObserver(()=>{
    cancelAnimationFrame(resizeFrame)
    resizeFrame=requestAnimationFrame(refit)
  })
  function refit(){
    for(const p of panes){
      const w=p.width,h=p.height,x=p.x,y=p.y
      render(p)
      if(p.preset)focusBox(p,p.preset)
      else if(w&&h){p.x=x*p.width/w;p.y=y*p.height/h;render(p)}
    }
  }
  function makePane({id,src,title,alt,thumb,source,box,startDetail},i){
    const frame=document.createElement('div')
    frame.className='viewPane'
    frame.innerHTML='<div class="viewArea" tabindex="0" role="group"><img draggable="false" alt=""></div><div class="viewLabel"><span></span><output></output></div>'
    const area=frame.firstChild,img=area.firstChild
    const p={id,src,frame,area,img,box,z:1,x:0,y:0,readout:frame.querySelector('output')}
    p.readout.setAttribute('aria-live','off')
    frame.querySelector('span').textContent=title
    area.setAttribute('aria-label',title||'Picture '+(i+1))
    img.alt=alt||title
    img.onload=()=>{
      render(p)
      if(p.preset)focusBox(p,p.preset)
      else if(startDetail)focusBox(p)
      if(p===active)detail.disabled=false
    }
    img.onerror=()=>{
      if(p.detailPhoto){
        p.detailPhoto=false
        p.preset=studySpec.boxes[id]
        img.src=src
        return
      }
      if(thumb&&img.getAttribute('src')!==thumb){img.src=thumb;return}
      area.textContent='Picture unavailable. '
      if(source)area.insertAdjacentHTML('beforeend',sourceLink(source,'View at source'))
    }
    img.src=src
    stage.append(frame)
    gestures(p)
    resize.observe(area)
    return p
  }
  const extra={
    '12_1':[
      [[36,18,28,24],'The two visitors','Look beyond the couple into the round mirror. Two tiny people stand in the doorway, almost exactly where we would have to stand to see the room like this.'],
      [[0,75,36,25],'A way in','The wooden shoes lie at different angles. Try to get from the front of the room to the window without stepping over them.']],
    '42_1':[
      [[9,57,36,36],'A path made by work','Look for the man coming up through the wheat. He can walk here because the people bending over beside him have cut a passage through the field.'],
      [[64,67,32,31],'Lunch under the tree','The sitters make a rough circle around the food. Compare the space they share with the ground occupied by the one man lying down beside them.']],
    '35_2':[
      [[24,0,34,48],'A signal','Above the young player’s shoulder the older man is holding up his fingers. The eyes go one way and the message goes the other.'],
      [[48,9,47,43],'The feather','The striped player leans in towards his opponent. His feather sweeps back in the opposite direction, towards the hand with the hidden cards.']]
  }
  const guide=document.createElement('aside')
  guide.className='jrGuide'
  guide.hidden=true
  guide.setAttribute('aria-label','Guided looking')
  hint.after(guide)
  function notes(id){
    const d=DetailRoom.details.find(row=>row[0]===id)
    const text=id==='12_1'?['The dog at the threshold','The little dog faces us while the couple look elsewhere. Follow the line up from its head to the mirror on the back wall. There are more visitors here than we might have expected.']:d?.slice(3)
    return d?[[d[1],...text],...(extra[id]||[])]:[]
  }
  function savedNotes(){
    const buttons=[]
    for(const [id,items] of Object.entries(extra))items.forEach(([box,title],i)=>{
      if(Journeys.info('note/'+id+'/'+(i+1)).saved)buttons.push(`<button data-note="${id}/${i+1}">${Explore.crop(id,box,title)}${title}</button>`)
    })
    return buttons.length?'<h2>Saved close-ups</h2><div class="dgSaved">'+buttons.join('')+'</div>':''
  }
  document.addEventListener('click',e=>{
    const value=e.target.closest('[data-note]')?.dataset.note
    if(!value)return
    const [id,n]=value.split('/')
    works([id])
    showNote(id,+n)
  })
  function offer(id){
    const list=notes(id)
    if(!list.length)return
    const button=document.createElement('button')
    button.textContent=list.length>1?'Explore '+list.length+' details':'Look closer'
    button.onclick=()=>showNote(id,0)
    hint.replaceChildren(button)
  }
  function showNote(id,i){
    resetStudy()
    reading.open=false
    const list=notes(id),[box,title,words]=list[i],k='note/'+id+'/'+i
    const saved=()=>i?Journeys.info(k).saved:DetailRoom.saved(id)
    hint.hidden=true
    guide.hidden=false
    guide.innerHTML=`<div><strong>${title}</strong></div><p>${words}</p><div><button data-crop>Detail</button><button data-full>Whole picture</button><button data-save-note></button>${list.length>1?'<button data-another>Next detail →</button>':''}<button data-hide>Hide notes</button></div>`
    const p=panes[0],button=guide.querySelector('[data-save-note]')
    function sync(){
      button.textContent=saved()?'♥ Saved':'♡ Save detail'
      button.setAttribute('aria-pressed',String(saved()))
    }
    button.onclick=()=>{
      if(i)Journeys.update(k,{saved:!saved()})
      else DetailRoom.toggle(id)
      sync()
      if(route==='details'&&location.hash==='#details/'+id){
        const b=main.querySelector('.dgSave')
        if(b){b.textContent=DetailRoom.saved(id)?'♥ Detail saved':'♡ Save detail';b.setAttribute('aria-pressed',String(DetailRoom.saved(id)))}
      }
    }
    sync()
    function zoom(){
      if(p!==panes[0]||guide.hidden)return
      render(p)
      focusBox(p,box)
    }
    guide.querySelector('[data-crop]').onclick=zoom
    guide.querySelector('[data-full]').onclick=fit
    guide.querySelector('[data-hide]').onclick=()=>{guide.hidden=true;hint.hidden=false;hint.querySelector('button')?.focus()}
    if(list.length>1)guide.querySelector('[data-another]').onclick=()=>showNote(id,(i+1)%list.length)
    guide.scrollTop=0
    guide.querySelector('[data-crop]').focus({preventScroll:true})
    if(p.img.naturalWidth)zoom()
    else p.img.addEventListener('load',zoom,{once:true})
  }
  function renderCollection(){
    ReadingRoom.render('collection')
    Journeys.shelves()
  }
  function open(items,spec){
    alongside(items.every(item=>item.id&&!item.box&&!item.blind)?items.map(item=>item.id):null)
    studySpec=spec
    if(spec?.mode==='mask'||spec?.mode==='lines')action.dataset.keepWidth=spec.label
    else delete action.dataset.keepWidth
    action.hidden=!spec
    action.disabled=false
    action.textContent=spec?.label||''
    guide.hidden=true
    hint.hidden=false
    if(!dialog.open)origin={x:scrollX,y:scrollY,url:location.href,focus:document.activeElement}
    resize.disconnect()
    stage.replaceChildren()
    detail.hidden=!items[0].box
    detail.disabled=true
    const pair=items.length===2
    linked=pair&&!items[0].startDetail
    together.hidden=!pair
    together.setAttribute('aria-pressed',String(linked))
    stage.classList.toggle('two',pair)
    hint.textContent=linked?'Drag each picture separately. Turn off Zoom both to magnify just one.':'Double-tap or double-click to zoom. Drag to move.'
    if(pair&&!linked)hint.textContent='Drag each picture separately. Fit shows both works in full.'
    panes=items.map(makePane)
    select(panes[0])
    if(!dialog.open){dialog.showModal();close.focus({preventScroll:true})}
    fit()
  }
  // A detail in the essay opens the complete picture. Find that passage again in one tap.
  function focusBox(p,box=p.box){
    if(!box)return
    p.preset=box
    if(!p.width)return
    let [x,y,w,h]=box
    if(p.turn===90)[x,y,w,h]=[100-y-h,x,h,w]
    if(p.turn===180)[x,y]=[100-x-w,100-y-h]
    p.z=clamp(.96*Math.min(p.area.clientWidth*100/(p.width*w),p.area.clientHeight*100/(p.height*h)))
    p.x=(.5-(x+w/2)/100)*p.width*p.z
    p.y=(.5-(y+h/2)/100)*p.height*p.z
    render(p)
  }
  detail.onclick=()=>{
    resetStudy()
    if(panes.length===2&&linked)together.click()
    panes.forEach(p=>focusBox(p))
  }
  function works(ids,blind,box,startDetail=false,spec){
    ReadingRoom.seen(...ids)
    open(ids.map((id,i)=>{
      const w=W[id]
      return {id,blind,box:ids.length===1?box:box?.[i],startDetail,alt:blind||undefined,title:blind?'Study picture':label(w)+' · '+w.title,src:w.path||id+'.webp'}
    }),blind||box?undefined:spec||LookingTools.find(ids))
    if(ids.length===1&&!blind)offer(ids[0])
  }
  function study(ids,spec){
    works(ids,false,undefined,false,spec)
    inspect()
  }
  function note(id){
    works([id])
    showNote(id,0)
  }
  together.onclick=()=>{
    linked=!linked
    together.setAttribute('aria-pressed',String(linked))
    if(linked)change(active,active.z)
    hint.textContent=linked?'Drag each picture separately. Turn off Zoom both to magnify just one.':'Select a picture to zoom it independently. Fit resets both.'
  }
  controls.querySelector('[data-fit-view]').onclick=fit
  for(const btn of controls.querySelectorAll('[data-zoom]'))btn.onclick=()=>change(active,active.z*Number(btn.dataset.zoom))
  close.onclick=()=>dialog.close()
  dialog.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||!active||reading.contains(e.target)||e.target===angleSlider)return
    const p=active
    if(['+','=','-','_'].includes(e.key))change(p,p.z*('+='.includes(e.key)?1.5:1/1.5))
    else if(e.key==='0')fit()
    else if(e.key.startsWith('Arrow')&&p.z>1){
      const dx={ArrowLeft:50,ArrowRight:-50},dy={ArrowUp:50,ArrowDown:-50}
      change(p,p.z,0,0,dx[e.key]||0,dy[e.key]||0)
    }else return
    e.preventDefault()
  })
  dialog.addEventListener('close',()=>{
    if(dialog.open)return
    resize.disconnect()
    stage.replaceChildren()
    panes=[];active=null
    if(origin?.url===location.href){
      if(route==='collection'&&!guide.hidden)renderCollection()
      origin.focus?.focus({preventScroll:true})
      window.scrollTo({top:origin.y,left:origin.x,behavior:'instant'})
    }
  })
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()})
  return {open,works,savedNotes,study,note}
})()
