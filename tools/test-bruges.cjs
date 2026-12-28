'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs')
const schema=require('../records/schema-v1.js')
const {data,project}=require('../records/bruges-v1.js')
const {errors,index,review}=schema.inspect(data)
assert.deepEqual(errors,[])
assert.deepEqual(review,['ng186.sitter','ng186.patron','ng186.interpretation'])
const registry=new Map(fs.readFileSync('rights/gallery.tsv','utf8').trim().split(/\r?\n/).map(l=>l.split('\t')).map(([id,url,,label,use])=>[id,{url,label,use}]))
const legacy={W:{},objects:{},guides:{},weeks:[]}
legacy.weeks[13]={pair:['12_1','12_10']}
for(const v of data.views) {
  const r=v.rights
  assert.deepEqual(registry.get(v.id),{url:r.evidence,label:r.licence,use:r.use})
  assert.ok(fs.statSync(r.path).size>0)
  legacy.W[v.id]={a:12,credit:r.credit,year:1434}
  legacy.objects[v.id]=['1434','test','place','note']
  legacy.guides[v.id]={refs:v.sources.map(k=>[k,index.get(k).url])}
}
for(const v of data.views) {
  const broken=structuredClone(legacy)
  broken.W[v.id].external=true
  assert.throws(()=>project(data,schema,broken))
  assert.deepEqual(broken.objects,legacy.objects)
}
project(data,schema,legacy)
const old=structuredClone(legacy)
const changed=structuredClone(data)
changed.claims.find(c=>c.aspect==='dimensions').measurement.height=81
project(changed,schema,legacy)
for(const v of data.views) {
  assert.ok(old.objects[v.id][1].includes('82.2 × 60 cm'))
  assert.ok(legacy.objects[v.id][1].includes('81 × 60 cm'))
  assert.ok(!legacy.W[v.id].extra.includes('82.2 × 60 cm'))
  assert.ok(legacy.W[v.id].extra.includes('81 × 60 cm'))
  assert.deepEqual(legacy.guides[v.id],old.guides[v.id])
}
console.log('Verified two rights rows, three review flags, rollback and propagation in test copies.')
