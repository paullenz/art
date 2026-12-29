// Data-level integration test; run at repository root with Node.
// No browser or user storage is used. A browser remains necessary for visual and input checks.
'use strict'
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const cp=require('node:child_process')
const guideNames='early-italy gallery-routes bruges florence italy workshops scale succession sites arras miniatures limning iberia workshops-iberia buildings women-publishing women-workshop q15-gaspar-vaz gaspar-vaz-studies q15-michelozzo michelozzo-studies q15-robbia robbia-studies siena-font'.split(' ')
const manifest=()=>JSON.parse(fs.readFileSync('tools/reading-sources.json','utf8'))
function editorial(generated=false){
 const scripts=manifest()
 const entries=generated?JSON.parse(cp.execFileSync('node',['tools/build-study-index.cjs'])).scripts:guideNames.map(n=>'research/'+n+'.js')
 scripts.splice(scripts.indexOf('GUIDES'),1,...entries);return scripts
}
function runtime(){return [...fs.readFileSync('index.html','utf8').matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])}
async function load(paths,hydrate){
 const elements=new Map()
 const get=s=>{if(!elements.has(s))elements.set(s,{});return elements.get(s)}
 const doc={addEventListener(){},querySelector:get,querySelectorAll:()=>[],getElementById:get}
 const c=vm.createContext({console,document:doc,window:{},history:{},location:{hash:'#connections',href:'https://localhost/art/'},localStorage:{},URL,URLSearchParams,addEventListener(){},setTimeout,clearTimeout,queueMicrotask,AbortController,fetch:async path=>({ok:true,json:async()=>JSON.parse(fs.readFileSync(path,'utf8'))})})
 for(const file of paths){const p=file.split('?')[0];let src=fs.readFileSync(p,'utf8');if(p==='app.js')src=src.replace(/\nrender\(\)\s*$/,'\n');vm.runInContext(src,c,{filename:p})}
 if(hydrate)await vm.runInContext('StudyText.all()',c)
 return c
}
const read=(c,s)=>JSON.parse(vm.runInContext('JSON.stringify('+s+')',c))
const snapshot=c=>read(c,`({studies:Object.entries(guidedWorks).map(([id,{group,...f}])=>[id,f,Object.keys(group),guidedReading(id,guidedWorks[id])]),works:W,objectFiles,studyQuestions,studyRoutes,essays,connections,topics,reviewed:[...ConnectionPaths.reviewed.values()]})`)
const count=c=>read(c,`(()=>{
 const total={artists:0,topics:0,shared:0,guided:0,portraits:0};
 const fields={a:'artists',t:'topics',s:'shared'},early=o=>o.year>=1250&&o.year<=1600;
 const words=xs=>xs.join(' ').replace(/\\[\\d+\\]/g,'').trim().split(/\\s+/).filter(Boolean).length;
 for(const {id} of all.filter(early))if(essays[id])total[fields[id[0]]]+=words(essays[id].lines.filter(x=>!/^([!#^%~])/.test(x)));
 for(const {id} of works.filter(early)){if(guidedWorks[id])total.guided+=words(guidedWorks[id].paragraphs);if(portraitStudies[id])total.portraits+=words(portraitStudies[id].paragraphs)}
 return {total,words:Object.values(total).reduce((a,b)=>a+b,0),artists:topics.filter(t=>early(t)&&t.kind==='Artist').length,views:works.filter(early).length,embedded:works.filter(t=>early(t)&&!t.external).length,sitewide:works.length,studies:Object.keys(guidedWorks).length,edges:connections.filter(t=>t.ids.every(k=>early(entry(k)))).length,reviewed:ConnectionPaths.reviewed.size,byStatus:[...ConnectionPaths.reviewed.values()].reduce((o,e)=>(o[e.status]=(o[e.status]||0)+1,o),{}),newBiography:words(essays.a170.lines.filter(x=>!/^([!#^%~])/.test(x))),vazStudies:['170_1','170_2','170_3'].map(k=>words(guidedWorks[k].paragraphs))}
})()`)
;(async()=>{
 if(process.argv.includes('--extract')){
  const c=await load(editorial(true),true)
  const result=read(c,`({chapters:Object.fromEntries(topics.filter(o=>o.year>=1250&&o.year<=1600&&essays[o.id]).map(o=>[o.id,essays[o.id].lines])),index:Object.fromEntries(all.filter(o=>o.year>=1250&&o.year<=1600&&(essays[o.id]||guidedWorks[o.id])).map(o=>[o.id,[...new Set(norm(o.extra).split(/\\s+/))].sort().join(' ')]))})`)
  process.stdout.write(JSON.stringify(result));return
 }
 const canonical=await load(editorial(),false),built=await load(runtime(),true)
 const a=snapshot(canonical),b=snapshot(built)
 for(const k of Object.keys(a))assert.deepEqual(b[k],a[k],k)
 const inv=count(built);assert.deepEqual(inv,count(canonical))
 assert.equal(inv.artists,107);assert.equal(inv.views,361);assert.equal(inv.embedded,343);assert.equal(inv.sitewide,492);assert.equal(inv.studies,277);assert.equal(inv.edges,175);assert.equal(inv.reviewed,175)
 assert.ok(inv.newBiography>=2000)
 const gallery=fs.readFileSync('rights/gallery.tsv','utf8').split('\n')
 for(const [n,refs,views] of [[172,16,4],[173,9,6]]){
  const row=read(built,`(()=>{
   const chapter=essays['a'+${n}]
   return {words:chapter.lines.filter(x=>!/^([!#^%~])/.test(x)).join(' ').trim().split(/\\s+/).length,
    refs:new Set(chapter.refs.map(k=>library.sources[k][1])).size,
    works:A[${n}].keys.map(k=>[k,!!W[k].external,W[k].path,W[k].rights,!!W[guidedWorks[k].pair],figure(k)])}
  })()`)
  assert.ok(row.words>=2000);assert.equal(row.refs,refs);assert.equal(row.works.length,views)
  for(const [id,external,path,url,pair,html] of row.works){
   assert.ok(pair&&html.includes(url))
   assert.equal(external,['172_2','172_3','173_3'].includes(id))
   const evidence=gallery.filter(line=>line.startsWith(id+'\t'+url+'\t'))
   assert.equal(evidence.length,1)
   if(external)assert.ok(!path&&!html.includes('<img')&&evidence[0].includes('source only'))
   else assert.ok(fs.existsSync(path)&&html.includes('CC0 1.0')&&evidence[0].includes('CC0\tCC0\tlocal'))
  }
  console.log('Della Robbia',n,row.words)
 }
 const mi=read(built,`({
  words:essays.a171.lines.filter(x=>!/^([!#^%~])/.test(x)).join(' ').trim().split(/\\s+/).length,
  refs:new Set(essays.a171.refs.map(k=>library.sources[k][1])).size,
  ties:[...ConnectionPaths.reviewed.values()].filter(x=>x.from==='a171').map(x=>x.status).sort(),
  links:A[171].keys.map(k=>[k,W[k].external,!!W[k].path,W[k].rights,guidedWorks[k].pair,figure(k)])
 })`)
 assert.ok(mi.words>=2000);assert.equal(mi.refs,14)
 assert.deepEqual(mi.ties,['documented','documented','observed','observed'])
 assert.deepEqual(mi.links.map(row=>row[4]),['11_1','7_6'])
 for(const [id,external,path,url,,figure] of mi.links){
  assert.ok(external&&!path&&!figure.includes('<img')&&figure.includes(url))
  assert.ok(fs.readFileSync('rights/gallery.tsv','utf8').includes(id+'\t'+url+'\t'))
 }
 console.log('Michelozzo chapter words',mi.words)
 const checks=read(built,`(()=>{
 const ids=['170_1','170_2','170_3'],rows=[...ConnectionPaths.reviewed.values()],links=rows.map(e=>e.id)
 const missing=rows.flatMap(e=>e.sources.filter(k=>!k))
 return {ids:links,missing,external:ids.map(k=>[!!W[k].external,!!W[k].path,!!W[k].rights,figure(k),guidedReading(k,guidedWorks[k])]),notes:rows.filter(e=>e.from==='a162'&&e.to==='a161').map(e=>e.kind),routes:connections.filter(t=>t.ids.includes('a170')).map(t=>t.pics||[]),refectory:connections.find(t=>t.type==='Refectory pictures').pics??null,isaac:connections.find(t=>t.type==='The moment of reprieve').pics,chapter:chapters(entry('a170'))}
 })()`)
 assert.equal(new Set(checks.ids).size,checks.ids.length);assert.deepEqual(checks.missing,[])
 assert.deepEqual(checks.notes,['visual-analogy','documented-contact'])
 assert.deepEqual(checks.isaac,['156_2','7_4']);assert.equal(checks.refectory,null)
 for(const [i,[external,path,rights,figure,reading]] of checks.external.entries()){
  assert.ok(external&&!path&&rights);assert.ok(!figure.includes('<img'))
  assert.ok(figure.includes('View at source')||figure.includes('VIEW AT SOURCE'))
  assert.ok(reading.includes('https://'));assert.ok(fs.readFileSync('rights/gallery.tsv','utf8').includes('170_'+(i+1)+'\t'))
 }
 assert.ok(checks.chapter.includes('São João de Tarouca')&&checks.chapter.includes('#compare/170_2/161_3')&&checks.chapter.includes('#connections/a162'))
 console.log(JSON.stringify(inv,null,2));console.log('Full editorial/runtime data parity, chapter rendering, source-only records, evidence IDs and repaired comparisons passed.')
})().catch(e=>{console.error(e);process.exitCode=1})
