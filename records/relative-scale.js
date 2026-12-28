// R6d. Pure layout calculations. No DOM access, network requests or image authorisation.
const RelativeScale = (() => {
  'use strict'
  const positive = x => Number.isFinite(x) && x > 0
  function check(view,claim,source,inspection) {
    if(!view || view.rights?.use!=='local') return {reason:'Open the source to study this image.'}
    if(view.kind!=='whole') return {reason:'This view does not show the entire measured object.'}
    if(claim?.aspect!=='dimensions'||claim.subject!==view.work||claim.status!=='documented')
      return {reason:'A reliable measurement for this object is unavailable.'}
    const m=claim.measurement
    if(!m || m.unit!=='cm'||![m.height,m.width].every(positive)||!m.component?.trim())
      return {reason:'The measured component or its dimensions are unclear.'}
    if(!source || !claim.sources?.includes(source.id) || !/^https?:\/\//.test(source.url))
      return {reason:'There is no linked source for this measurement.'}
    if(inspection?.id!==view.id || inspection.component!==m.component || inspection.path!==view.rights.path ||
       inspection.fullExtent!==true || inspection.frontal!==true)
      return {reason:'The photograph has not been matched to the measured edges.'}
    const {pixelWidth:w,pixelHeight:h}=inspection
    // An aspect mismatch can veto an overlay. Agreement alone never permits one.
    if(!positive(w)||!positive(h)||Math.abs((w/h)/(m.width/m.height)-1)>.02)
      return {reason:'The photograph may show a different crop or angle.'}
    return {id:view.id,height:m.height,width:m.width,component:m.component,source:source.url}
  }
  function layout(left,right,width,height,person=170) {
    if(left?.reason||right?.reason) return {reasons:[left?.reason||null,right?.reason||null]}
    if(![left?.width,left?.height,right?.width,right?.height,width,height,person].every(positive))
      throw RangeError('Expected positive dimensions')
    const gap=width*.04
    const scale=Math.min((width-2*gap)/(left.width+right.width+person*.30),height/Math.max(left.height,right.height,person))
    let x=0
    const boxes=[left,right,{id:'human',height:person,width:person*.30}].map(item=>{
      const rect={id:item.id,x,y:height-item.height*scale,width:item.width*scale,height:item.height*scale}
      x+=rect.width+gap
      return rect
    })
    return {boxes,personCm:person,pixelsPerCm:scale}
  }
  return {check,layout}
})()
if(typeof module!=='undefined' && module.exports) module.exports=RelativeScale
