// Run from the repository root with node tools/check-comparisons.cjs.
// Check the active scripts and reading files only. Repeated phrases are editorial leads.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict')
const read = path => fs.readFileSync(path, 'utf8')
const page = read('index.html')
const context = vm.createContext({window:{}, document:{addEventListener(){}}, URL, location:{hash:''}})
for (const [,path] of page.matchAll(/<script src="([^"?]+)/g)) {
  // The catalogue and comparison data are loaded before the browser navigation controls.
  if (path === 'navigation.js') break
  vm.runInContext(read(path), context, {filename:path})
}
const {A,W,library,readingFiles,guidedWorks,comparisonNotes,comparisonNote} =
  vm.runInContext('({A,W,library,readingFiles,guidedWorks,comparisonNotes,comparisonNote})', context)
for(const name of ['comparisonNotes','openingQuestions']){
  const raw = read('records/comparison-notes.js').split('const '+name+' = ')[1].split('\n}')[0]+'\n}'
  assert.equal(Object.keys(JSON.parse(raw)).length, (raw.match(/^\s*"[^"]+"\s*:/gm)||[]).length, 'Duplicate pair key')
}
const key = (a,b) => [a,b].sort().join('/')
const pairs = new Set(Object.keys(comparisonNotes))
for (const [id,study] of Object.entries(guidedWorks)) if (study.pair) pairs.add(key(id,study.pair))
for (const tie of library.ties) if (tie.pics?.length===2 && tie.text) pairs.add(key(...tie.pics))
const words = s => s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []
const seen = new Map(), prompts = new Map(), artists = new Map(), external = new Set()
for (const pair of pairs) {
  const [a,b] = pair.split('/')
  assert(a!==b && pair===key(a,b) && W[a] && W[b], pair)
  for (const id of [a,b]) {
    if (W[id].external) external.add(id)
    else assert(fs.existsSync((W[id].path||id+'.webp').split('?')[0]), id)
  }
  const note = comparisonNote(a,b)
  assert(note?.trim(), pair)
  assert.equal(note,comparisonNote(b,a),pair)
  assert.equal(comparisonNote(a,a),'')
  const norm = words(note).join(' ')
  if (seen.has(norm)) {
    console.error('Repeated comparison', seen.get(norm), pair)
    process.exitCode=1
  }
  seen.set(norm,pair)
  prompts.set(pair,[note])
}
const files = new Map()
for (const artist of A) {
  if (!artist) continue
  const id = artist.id, file = readingFiles.chapters[id]
  if (file && !files.has(file)) files.set(file,JSON.parse(read(file)))
  const chunks = files.get(file)?.[id] || {}
  const lines = (library.chapters[id]?.lines || []).map(line=>chunks[line]||line)
  artists.set(id,[artist.p,artist.q,artist.r,...lines].filter(s=>typeof s==='string' && !/^[!#~@§]/.test(s)))
}
function report(label,items) {
  const openings = new Map(), phrases = new Map()
  function add(map,text,id) {
    if (!map.has(text)) map.set(text,new Set())
    map.get(text).add(id)
  }
  for (const [id,lines] of items) for (const line of lines) {
    const w=words(line)
    if (w.length>=5) add(openings,w.slice(0,3).join(' '),id)
    for(let i=0;i+10<=w.length;i++) add(phrases,w.slice(i,i+10).join(' '),id)
  }
  console.log(label,items.size)
  for(const [map,min] of [[openings,5],[phrases,2]]) {
    const hits = [...map].filter(([,ids])=>ids.size>=min).sort((a,b)=>b[1].size-a[1].size)
    console.log(hits.length,map===openings?'recurring openings':'shared ten-word sequences')
    for (const [phrase,ids] of hits.slice(0,process.argv.includes('--all')?undefined:8))
      console.log(ids.size,phrase,[...ids].join(','))
  }
}
console.log(Object.keys(comparisonNotes).length,'dedicated notes.',external.size,'external works.')
report('Comparison pairs',prompts)
report('Artist entries',artists)
