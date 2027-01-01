// All photographs share one modal. Magnification is relative to the fitted picture.
const PictureViewer=(()=>{
  const dialog=document.querySelector('dialog')
  const stage=dialog.querySelector('#viewer')
  const controls=dialog.querySelector('#controls')
  const close=controls.querySelector('[data-close]')
  const together=controls.querySelector('[data-together]')
  const detail=controls.querySelector('[data-detail-view]')
  const hint=dialog.querySelector('.viewHint')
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
    const fit=Math.min(w/img.naturalWidth,h/img.naturalHeight)
    p.width=img.naturalWidth*fit
    p.height=img.naturalHeight*fit
    p.x=limit(p.x,Math.max(0,(p.width*z-w)/2))
    p.y=limit(p.y,Math.max(0,(p.height*z-h)/2))
    img.style.width=p.width+'px'
    img.style.height=p.height+'px'
    img.style.transform='translate(-50%,-50%) translate('+p.x+'px,'+p.y+'px) scale('+z+')'
    p.readout.textContent=+(z.toFixed(2))+'×'
    area.classList.toggle('magnified',z>1)
  }
  // Preserve the point under the pointer, even when the pinch midpoint moves.
  function change(p,z,x=0,y=0,dx=0,dy=0){
    const ratio=clamp(z)/p.z
    p.x=x+(p.x-x)*ratio+dx
    p.y=y+(p.y-y)*ratio+dy
    p.z=clamp(z)
    render(p)
    if(linked)for(const other of panes)if(other!==p){
      // Share magnification, allowing the reader to align unrelated details independently.
      const k=p.z/other.z
      other.x*=k;other.y*=k;other.z=p.z
      render(other)
    }
  }
  function fit(){
    for(const p of panes){p.z=1;p.x=p.y=0;render(p)}
  }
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
      if(w&&h){p.x=x*p.width/w;p.y=y*p.height/h;render(p)}
    }
  }
  function makePane({src,title,alt,thumb,source,box,startDetail},i){
    const frame=document.createElement('div')
    frame.className='viewPane'
    frame.innerHTML='<div class="viewArea" tabindex="0" role="group"><img draggable="false" alt=""></div><div class="viewLabel"><span></span><output></output></div>'
    const area=frame.firstChild,img=area.firstChild
    const p={frame,area,img,box,z:1,x:0,y:0,readout:frame.querySelector('output')}
    p.readout.setAttribute('aria-live','off')
    frame.querySelector('span').textContent=title
    area.setAttribute('aria-label',title||'Picture '+(i+1))
    img.alt=alt||title
    img.onload=()=>{
      render(p)
      if(startDetail)focusBox(p)
      if(p===active)detail.disabled=false
    }
    img.onerror=()=>{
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
  function open(items){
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
  function focusBox(p){
    if(!p.box||!p.width)return
    const [x,y,w,h]=p.box
    p.z=clamp(.96*Math.min(p.area.clientWidth*100/(p.width*w),p.area.clientHeight*100/(p.height*h)))
    p.x=(.5-(x+w/2)/100)*p.width*p.z
    p.y=(.5-(y+h/2)/100)*p.height*p.z
    render(p)
  }
  detail.onclick=()=>{
    if(panes.length===2&&linked)together.click()
    panes.forEach(focusBox)
  }
  function works(ids,blind,box,startDetail=false){
    ReadingRoom.seen(...ids)
    open(ids.map((id,i)=>{
      const w=W[id]
      return {box:ids.length===1?box:box?.[i],startDetail,alt:blind||undefined,title:blind?'Study picture':label(w)+' · '+w.title,src:w.path||id+'.webp'}
    }))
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
    if(e.ctrlKey||e.metaKey||e.altKey||!active)return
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
      origin.focus?.focus({preventScroll:true})
      window.scrollTo({top:origin.y,left:origin.x,behavior:'instant'})
    }
  })
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()})
  return {open,works}
})()
