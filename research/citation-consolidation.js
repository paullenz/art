// R2: consolidate exact duplicate destinations for the listed existing 1250–1600 chapters.
// Distinct page fragments remain separate. Canonical source IDs preserve the more specific citation.
;(()=>{
 const aliases={
  "a3": {
    "3.3": "comm8_p3"
  },
  "a4": {
    "r3Pres": "comm8_p4"
  },
  "a6": {
    "slu": "q7tomb"
  },
  "a8": {
    "gh3": "italy10_i8"
  },
  "a42": {
    "cat42_0": "p1600BMet",
    "cat42_1": "p1600BHarvest",
    "cat42_2": "p1600BFish"
  },
  "a43": {
    "cat43_1": "p1600DAdam"
  },
  "a44": {
    "cat44_0": "holBio",
    "cat44_1": "holAmb",
    "holFamily": "holBasel"
  },
  "a47": {
    "cat47_1": "q7veil"
  },
  "a48": {
    "cat48_0": "q6cit"
  },
  "a49": {
    "cat49_1": "restDavid",
    "cat49_2": "spoonDavid"
  },
  "a50": {
    "cat50_2": "q7lou"
  },
  "a62": {
    "cat62_1": "study14_62_0"
  },
  "a65": {
    "cat65_0": "cranBio"
  },
  "a66": {
    "cat66_0": "grSmall"
  },
  "t58": {
    "cat148_4": "cat149_0"
  },
  "a135": {
    "cat135_4": "q7anthony"
  },
  "a136": {
    "cat136_2": "bw9"
  },
  "a137": {
    "cat137_2": "r9BurgkAIC"
  },
  "a138": {
    "cat138_0": "north9_r138"
  },
  "a140": {
    "cat140_0": "north9_n140"
  }
}
 for(const [id,map] of Object.entries(aliases)){
   const c=library.chapters[id]
   for(const [from,to] of Object.entries(map)){
     if(library.sources[from][1]!==library.sources[to][1])throw Error('Unexpected citation destination '+id+': '+from)
   }
   c.refs=[...new Set(c.refs.map(r=>map[r]||r))]
   c.lines=c.lines.map(l=>l.startsWith('^')&&map[l.slice(1)]?'^'+map[l.slice(1)]:l)
     .filter((l,i,lines)=>!l.startsWith('^')||i===0||l!==lines[i-1])
 }
})()

// Keep the passage-specific labels in the text. The bibliography needs one
// entry per destination, including distinct page fragments of the same book.
;(()=>{
 for(const id of ['a6','a9','a10','a12','a15','a19','a159','a166','a167','study-a0','study-a10','study-a19']){
  const chapter=library.chapters[id]
  const destinations=new Map()
  for(const key of chapter.refs){
   const url=library.sources[key][1]
   if(!destinations.has(url))destinations.set(url,key)
  }
  for(const line of chapter.lines){
   if(!line.startsWith('^'))continue
   const key=line.slice(1),url=library.sources[key][1]
   if(!destinations.has(url))destinations.set(url,key)
  }
  chapter.refs=[...destinations.values()]
 }
})()
