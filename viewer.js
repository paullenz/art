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
  function open(items){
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
    if(!box||!p.width)return
    const [x,y,w,h]=box
    p.z=clamp(.96*Math.min(p.area.clientWidth*100/(p.width*w),p.area.clientHeight*100/(p.height*h)))
    p.x=(.5-(x+w/2)/100)*p.width*p.z
    p.y=(.5-(y+h/2)/100)*p.height*p.z
    render(p)
  }
  detail.onclick=()=>{
    if(panes.length===2&&linked)together.click()
    panes.forEach(p=>focusBox(p))
  }
  function works(ids,blind,box,startDetail=false){
    ReadingRoom.seen(...ids)
    open(ids.map((id,i)=>{
      const w=W[id]
      return {box:ids.length===1?box:box?.[i],startDetail,alt:blind||undefined,title:blind?'Study picture':label(w)+' · '+w.title,src:w.path||id+'.webp'}
    }))
    if(ids.length===1&&!blind)offer(ids[0])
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
      if(route==='collection'&&!guide.hidden)renderCollection()
      origin.focus?.focus({preventScroll:true})
      window.scrollTo({top:origin.y,left:origin.x,behavior:'instant'})
    }
  })
  window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close()})
  return {open,works,savedNotes}
})()
