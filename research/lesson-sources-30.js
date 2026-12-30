// Additional routes to assigned evidence, after consolidation of the chapter references.
// Keep the original links and the frozen reading records available for comparison.
;(()=>{
 function companion(route, original, key, label, url) {
  const chapter=library.chapters[route]
  const line=chapter.lines.indexOf('^'+original)
  const ref=chapter.refs.indexOf(original)
  if(line<0 || ref<0 || library.sources[key]) return
  library.sources[key]=[label,url]
  // Keep indices stable for the deferred prose. The older link remains in the bibliography.
  chapter.lines[line]='^'+key
  chapter.refs.splice(ref,0,key)
 }
 companion('t6','r7Biccherna','bicchernaMetScan',
  'Zeri and Gardner · The Met’s full catalogue (25 MB). Compare the six names on pp. 100–101 (PDF 111–112) with the three men in plate 22 (PDF 155).',
  'https://cdn.sanity.io/files/cctd4ker/production/406ec78bacef05705545d9bcaaa267510b705082.pdf#page=111')
 companion('t12','techw20','gatesBewer',
  'Jonathan Shaw · How Francesca Bewer and her colleagues read the marks on the back of the Gates of Paradise. Compare the two ways of making a wax model. The Chicago account is in the bibliography.',
  'https://www.harvardmagazine.com/2007/03/the-gates-of-paradise-html')
 const trial=library.chapters.t9.refs
 const casting=trial.indexOf('b4')
 if(casting>=0 && library.sources.gatesBewer) trial.splice(casting,0,'gatesBewer')
 companion('t23','renh5_1','sistineDisplay',
  'Pontifical Villas · Seven tapestries shown on 26 December 1519. Look for the paragraph on the arrival of all ten by 1521.',
  'https://www.villepontificie.va/en/hystory/tapestries')
 companion('t24','renz7_2','portraitOpd',
  'Opificio delle Pietre Dure · Who stands on the left? The opening description identifies both cardinals (Italian).',
  'https://opificiodellepietredure.cultura.gov.it/attivita/raffaello-ritratto-di-papa-leone-x-con-i-due-cugini-cardinali-giulio-de-medici-e-luigi-de-rossi-1518-le-gallerie-degli-uffizi-firenze/')
 companion('t24','renz7_0','saccoTreccani',
  'Treccani · The attack on 6 May and the pope’s refuge in Castel Sant’Angelo (Italian).',
  'https://www.treccani.it/enciclopedia/sacco-di-roma_%28Dizionario-di-Storia%29/')
 library.sources.giulioTreccani=['Treccani · From Cardinal Giulio de’ Medici to Clement VII (Italian)',
  'https://www.treccani.it/enciclopedia/clemente-vii-papa_%28Dizionario-di-Storia%29/']
 library.chapters.t24.refs.push('giulioTreccani')
 library.sources.borboneTreccani=['Treccani · Charles of Bourbon. Find the dawn assault on 6 May 1527 in the account of his last campaign (Italian).',
  'https://www.treccani.it/enciclopedia/carlo-di-borbone_%28Enciclopedia-machiavelliana%29/']
 library.chapters.t24.refs.push('borboneTreccani')
 library.sources.stormPlate=['Steinhart · The Tempest, composite radiograph, p. 9, figure 2. For its source see the list of illustrations under Abb. 2.',
  'https://archiv.badw.de/de/041766593/041766593.pdf#page=9']
 companion('a19','r6Jan','memlingRegisterPhoto',
  'Bruges, Poorterboek 1454–1478, f. 72v · Photograph of an extract, last entry at lower left (PDF 26). Find this entry in Koopstra’s full-page reproduction below. Which spelling would you use to search the archive?',
  'https://tneerhofvzw.be/Gazette2022/Nr%27247december2022.pdf#page=26')
 library.sources.memlingOKV=['Openbaar Kunstbezit Vlaanderen · Hans Memling (Dutch, PDF 4). Find the discussion of the Bruges index compiled by Parmentier and the two readings of the father’s name.',
  'https://www.okv.be/sites/default/files/2020-10/Hans%20Memling.pdf#page=4']
 library.chapters.a19.refs.push('memlingOKV')
 library.sources.memlingFolio=['Anna Koopstra · Hans Memling in Bruges, translated by Ted Alkins (2023). Find the box in fig. 1 on p. 14 (PDF 13). On p. 15, under “In Bruges”, compare the printed surname with Getty’s.',
  'https://boeken-cdn.e-activesites.nl/fragment/92/9789464666892.pdf#page=13']
 library.sources.memlingIndex=['Bruges City Archives · Try Mimnelinghe, then Mimmelinghe. Look for the 1465 result in Poortersboeken (130), 1454–1478, image 073.jpg. Which spelling finds Jan? What does that tell you about the indexer?',
  'https://www.archiefbankbrugge.be/nl/archiefbank']
 library.chapters.a19.refs.push('memlingFolio','memlingIndex')
})()
