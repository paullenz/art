'use strict'
const assert=require('node:assert/strict')
const {check,layout}=require('../records/relative-scale.js')
const {data}=require('../records/bruges-v1.js')
const [whole,detail]=data.views
const source=data.sources.find(s=>s.id==='campbell')
const claim=data.claims.find(c=>c.aspect==='dimensions')
const inspection={id:whole.id,path:whole.rights.path,component:'painted surface',pixelWidth:702,pixelHeight:960,fullExtent:true,frontal:true}
const a=check(whole,claim,source,inspection)
assert.equal(a.height,82.2)
const denied=[
 check(detail,claim,source,inspection),
 check({...whole,rights:{use:'source only'}},claim,source,inspection),
 check(whole,{...claim,status:'disputed'},source,inspection),
 check(whole,{...claim,subject:'other'},source,inspection),
 check(whole,claim,undefined,inspection),
 check(whole,claim,source,{...inspection,fullExtent:false}),
 check(whole,claim,source,{...inspection,component:'frame'}),
 check(whole,claim,source,{...inspection,pixelWidth:630}),
 check(whole,claim,source,{...inspection,frontal:false})
]
for(const item of denied) {
 assert.ok(item.reason)
 assert.equal(layout(a,item,350,600).boxes,undefined)
}
for(const width of [290,350,1100]) {
 for(const b of [{id:'small',height:3,width:2},{id:'large',height:600,width:800}]) {
  const {boxes:[l,r,h]}=layout(a,b,width,480)
  assert.ok(Math.abs(l.height/r.height-a.height/b.height)<1e-9)
  assert.ok(Math.abs(h.height/l.height-170/a.height)<1e-9)
  assert.ok(l.x+l.width<r.x && r.x+r.width<h.x)
  assert.ok(h.x+h.width<=width+1e-9)
  for(const rect of [l,r,h]) assert.ok(rect.y>=-1e-9 && Math.abs(rect.y+rect.height-480)<1e-9)
 }
}
console.log('Six bounded layouts, one common scale and nine refusal cases passed.')
