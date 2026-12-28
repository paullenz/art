'use strict'
const assert=require('node:assert/strict')
const {inspect}=require('../records/schema-v1.js')
// Synthetic data for schema tests only. Never included by index.html.
const sample={
 version:1,
 entities:[{id:'work',type:'work',institution:'collection',accession:'sample',label:'Test object',claims:['date','attribution','sitter','patron']},{id:'collection',type:'institution',label:'Test collection'},{id:'maker',type:'artist',label:'Test artist'}],
 claims:['date','attribution','sitter','patron'].map(aspect=>({id:aspect,aspect,subject:'work',statement:'Test '+aspect,sources:['src'],status:aspect==='date'?'documented':'unknown'})),
 sources:[{id:'src',label:'Test source',url:'https://example.org/object'}],
 relationships:[{id:'rel',kind:'made-by',from:'work',to:'maker',sources:['src'],status:'disputed',statement:'Test attribution'}],
 views:[{id:'0_1',kind:'whole',work:'work',sources:['src'],rights:{use:'source only',credit:'Test',evidence:'https://example.org/photograph'}}],
 teaching:[{id:'week',label:'Test week',route:'#course/1',views:['0_1'],claims:['date']}]
}
sample.claims[0].range={from:1400,to:1410,sort:1405,display:'1400–10'}
assert.deepEqual(inspect(sample).errors,[])
assert.deepEqual(inspect(sample).review,['attribution','sitter','patron','rel'])
const invalid=[
 d=>d.version++,
 d=>d.entities.push(d.entities[0]),
 d=>d.sources.push({...d.sources[0],id:'other'}),
 d=>d.claims[0].range.from=1409,
 d=>d.claims[0].range.to=1700,
 d=>d.claims[1].sources=[],
 d=>d.claims[1].sources=['absent'],
 d=>d.claims[2].subject='maker',
 d=>d.claims.pop(),
 d=>d.sources[0].url='javascript:void(0)',
 d=>d.views[0].rights.path='0_1.webp',
 d=>d.views[0].rights.use='local',
 d=>d.views[0].rights.credit='',
 d=>d.views[0].work='maker',
 d=>d.relationships[0].kind='documented-contact',
 d=>d.relationships[0].to='unknown',
 d=>d.teaching[0].views=['1_1'],
 d=>d.teaching[0].route='#course/../',
 d=>d.entities[0].claims.push('date'),
 d=>d.claims[1].valueId='collection',
 d=>d.claims.push({id:'size',aspect:'dimensions',subject:'work',statement:'Test',sources:['src'],status:'documented',measurement:{height:0,width:15,unit:'cm',component:'panel'}})
]
for (const corrupt of invalid) {
 const d=structuredClone(sample)
 corrupt(d)
 assert.ok(inspect(d).errors.length,corrupt.toString())
}
console.log('v1 valid example and review list passed. Rejected',invalid.length,'invalid examples.')
