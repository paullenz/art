// Shared by the static site and the offline catalogue checks. No network or storage.
const LookingRecords = (() => {
  'use strict'
  const kinds = ['work','artist','person','place','institution','movement','idea','technique','event']
  const aspects = ['date','attribution','sitter','patron','material','dimensions','location','observation','interpretation','history']
  const certainty = ['documented','observed','inferred','disputed','unknown']
  const relations = ['documented-contact','possible-access','influence','visual-analogy','teaching-comparison','depicts','held-by','made-by','uses','part-of']
  const sections = ['entities','views','sources','claims','relationships','teaching']
  const nonempty = s => typeof s === 'string' && s.trim().length > 0
  const validURL = s => {
    try { const u = new URL(s); return ['http:','https:'].includes(u.protocol) && !u.username && !u.password }
    catch { return false }
  }
  function inspect(data) {
    const errors = [], review = [], index = new Map(), groups = new Map()
    const fail = (r, message) => errors.push((r?.id || '?')+' · '+message)
    const seen = new Set()
    function unique(r,key) {
      if (seen.has(key)) fail(r,'duplicate '+key)
      seen.add(key)
    }
    if (data?.version !== 1) errors.push('unsupported schema version')
    for (const section of sections) {
      if (!Array.isArray(data?.[section])) { errors.push('missing array '+section); continue }
      for (const row of data[section]) {
        if (!nonempty(row?.id) || !/^[a-z0-9][a-z0-9_.-]*$/.test(row.id)) { fail(row,'invalid ID'); continue }
        if (index.has(row.id)) { fail(row,'duplicate ID'); continue }
        index.set(row.id,row)
        groups.set(row.id,section)
      }
    }
    function ref(r,id,section,type) {
      if (!index.has(id) || (section && groups.get(id)!==section) || (type && index.get(id)?.type!==type)) {
        fail(r,'unresolved or wrong type '+String(id)); return null
      }
      return index.get(id)
    }
    function list(r,k,section) {
      const ids=r[k]
      if (!Array.isArray(ids) || !ids.length) { fail(r,'missing '+k); return [] }
      if (new Set(ids).size!==ids.length) fail(r,'duplicate '+k)
      return ids.map(id=>ref(r,id,section)).filter(Boolean)
    }
    function evidence(r) {
      list(r,'sources','sources')
      if (!certainty.includes(r.status)) fail(r,'missing evidence status')
      if (!nonempty(r.statement)) fail(r,'missing statement')
      if (['inferred','disputed','unknown'].includes(r.status) || r.review) review.push(r.id)
    }
    for (const [id,r] of index) {
      switch (groups.get(id)) {
        case 'entities':
          if (!kinds.includes(r.type) || !nonempty(r.label)) fail(r,'entity type or label')
          if (r.type==='work') {
            const institution=ref(r,r.institution,'entities','institution')
            if (!nonempty(r.accession)) fail(r,'missing accession or repository key')
            if (institution) unique(r,'accession '+institution.id+' '+r.accession)
            const facts=list(r,'claims','claims')
            for (const fact of facts) if (fact.subject!==id) fail(r,'claim belongs to another subject')
            for (const a of ['date','attribution','sitter','patron']) {
              if (facts.filter(c=>c.aspect===a).length!==1) fail(r,'require one '+a+' assessment')
            }
          }
          break
        case 'sources':
          if (!nonempty(r.label)||!validURL(r.url)) fail(r,'source title or URL')
          else unique(r,'source '+new URL(r.url).href)
          break
        case 'claims': {
          ref(r,r.subject,'entities')
          if (!aspects.includes(r.aspect)) fail(r,'claim aspect')
          evidence(r)
          if (r.aspect==='date') {
            const d=r.range
            if (r.status==='unknown' && d==null) break
            if (!d || ![d.from,d.sort,d.to].every(Number.isInteger) || d.from>d.sort || d.sort>d.to || d.from<1250 || d.to>1600 || !nonempty(d.display)) fail(r,'invalid date range')
          }
          if (r.valueId!=null) ref(r,r.valueId,'entities',r.aspect==='attribution'?'artist':undefined)
          if (r.aspect==='dimensions' && r.measurement) {
            const m=r.measurement
            if (![m.height,m.width].every(x=>Number.isFinite(x)&&x>0) || m.unit!=='cm' || !nonempty(m.component)) fail(r,'invalid dimensions')
          }
          break
        }
        case 'views': {
          ref(r,r.work,'entities','work')
          if (!/^\d+_\d+$/.test(id) || !['whole','detail','state'].includes(r.kind)) fail(r,'view ID or kind')
          list(r,'sources','sources')
          const a=r.rights
          if (!a || !['local','source only'].includes(a.use) || !nonempty(a.credit) || !validURL(a.evidence)) fail(r,'incomplete image rights')
          else if (a.use==='local' && (!nonempty(a.licence) || !nonempty(a.changes) || !nonempty(a.path) || !/^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_.-]+\.(?:jpg|jpeg|webp|png)$/.test(a.path))) fail(r,'incomplete local image')
          else if (a.use==='source only' && a.path!=null) fail(r,'withheld view has local path')
          break
        }
        case 'relationships':
          ref(r,r.from,'entities'); ref(r,r.to,'entities')
          if (r.from===r.to || !relations.includes(r.kind)) fail(r,'relationship')
          unique(r,['edge',r.from,r.kind,r.to].join(' '))
          evidence(r)
          if (r.kind==='documented-contact' && r.status!=='documented') fail(r,'contact lacks documentary evidence')
          break
        case 'teaching':
          if (!nonempty(r.label)||!/^#(?:course|visits|compare|study)(?:\/[a-z0-9_-]+)*$/.test(r.route)) fail(r,'teaching route')
          list(r,'views','views'); list(r,'claims','claims')
          break
      }
    }
    return {errors,review,index}
  }
  return {version:1,inspect}
})()
if (typeof module!=='undefined' && module.exports) module.exports=LookingRecords
