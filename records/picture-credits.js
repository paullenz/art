// The biography index groups families, shops, designers and sitters. A byline
// describes the individual object. Apply the catalogue credits once, after the
// regional catalogues have registered their works and before rendering any view.
;(()=>{
 const credits={
  '3_1':'Simone Martini and Lippo Memmi',
  '11_14':'Fra Angelico and studio',
  '12_2':'Hubert and Jan van Eyck',
  '13_6':'Rogier van der Weyden and workshop',
  '22_101':'Inscriptions attributed to Leonardo da Vinci · draughtsman uncertain',
  '23_1':'Andrea del Verrocchio and Leonardo da Vinci',
  '23_4':'Andrea del Verrocchio · cast by Alessandro Leopardi',
  '28_4':'Woven by Pieter van Aelst’s workshop after Raphael',
  '29_12':'Radiograph of a painting by Giorgione',
  '30_16':'Titian · completed by Palma Giovane',
  '47_2':'Workshop of Robert Campin',
  '52_1':'Masolino and Masaccio',
  '65_2':'Workshop of Lucas Cranach the Elder',
  '65_7':'Lucas Cranach the Elder and workshop',
  '66_7':'Painted wings by Matthias Grünewald · carved shrine by Niclaus of Haguenau',
  '127_1':'Possibly woven in the workshop of Pieter van Aelst the Younger',
  '127_2':'Design attributed to Bernard van Orley · probably woven under Pieter van Aelst the Younger',
  '128_1':'Designed by Bernard van Orley · probably woven by Pieter de Pannemaker',
  '128_2':'Probably woven under the direction of Willem de Pannemaker',
  '129_3':'Circle of Bernard van Orley',
  '137_1':'Hans Burgkmair the Elder · blocks cut by Jost de Negker',
  '139_2':'Workshop of Tilman Riemenschneider',
  '142_4':'Attributed to Claus de Werve',
  '143_3':'Hans Burgkmair the Elder · blocks cut by Jost de Negker',
  '147_1':'Gerard Horenbout and workshop',
  '147_2':'Gerard Horenbout and workshop',
  '175_2':'Ascribed to Desiderio da Settignano',
  '308_1':'Sebald Beham after a print by Barthel Beham',
  '350_1':'Philips Galle after Pieter Bruegel the Elder'
 }
 for(const id of A[6].keys)if(/^6_1[0-6]$/.test(id))credits[id]='Claus Sluter and workshop'
 for(const [id,text] of Object.entries(credits))W[id].attribution=text

 // Keep the original links to contributors, including people whose only role
 // was as a sitter. A contributor without a biography can still be credited.
 const additional={
  '216_1':'Attributed to Johannes Wierix',
  '218_3':'Unidentified printmaker',
  '217_1':'Van Doetecum workshop · printmaking',
  '217_2':'Johannes and Lucas van Doetecum · printmaking',
  '217_3':'Johannes and Lucas van Doetecum · printmaking',
  '225_3':'Bassa workshop and the Master of Baltimore · individual hand uncertain',
  '234_1':'Tommaso Pisano · shared setting',
  '237_2':'Frederic Marès · modern reconstruction'
 }
 for(const [id,maker] of Object.entries(additional))W[id].captionMaker=maker

 // These pictures explain an artist's life or practice. Link the profile
 // through that relationship, never through the name of another maker.
 for(const [id,role] of Object.entries({
  '183_1':'comparison only','183_2':'comparison only',
  '326_2':'former attribution','349_2':'sitter',
  '343_1':'later comparison only','343_2':'later comparison only'
 })){
  const w=W[id]
  w.contributors=[['a'+w.a,role]]
  w.captionMaker=w.attribution.split(/ · later comparison|\. Formerly attributed/)[0]
 }

 // Move credits out of the title when the same words would now appear twice.
 const titles={
  '3_1':'Annunciation',
  '349_2':'Portrait of Cornelis Cort',
  '11_14':'The Virgin and Child with Angels and a Dominican Saint',
  '12_2':'Ghent Altarpiece',
  '23_1':'Baptism of Christ',
  '23_4':'Colleoni',
  '28_4':'The Miraculous Draught of Fishes',
  '30_16':'Pietà',
  '47_2':'Annunciation Triptych (Mérode Altarpiece)',
  '52_1':'Saint Anne, Madonna and Child with five angels',
  '65_2':'Martin Luther',
  '139_2':'Standing Bishop',
  '142_4':'Virgin and Child, Poligny',
  '143_3':'Lovers Surprised by Death · impression 17.50.39'
 }
 for(const [id,text] of Object.entries(titles))W[id].title=text

 // Numerical years are for ordering and period filters only. The visible
 // date comes from the object record, including qualifications and ranges.
 const order={'10_7':1426,'11_13':1432,'17_12':1480,'20_1':1473,'20_4':1477,'20_5':1477,'42_8':1559,'42_10':1571,'350_1':1559}
 // 'Before 1349' and 'after 1544' must pass strict search filters. Use
 // adjacent sort positions only, retaining the catalogue's wording everywhere.
 for(const w of Object.values(W)){
  const match=/^(before|after) (\d{4})$/i.exec(objectFiles[w.id]?.[0]||'')
  if(match&&+match[2]===w.year)order[w.id]=w.year+(match[1].toLowerCase()==='before'?-1:1)
 }
 for(const [id,year] of Object.entries(order))W[id].year=year
 const shortDates={
  '15_6':'15th century · dating disputed',
  '20_4':'c. 1476–78',
  '20_5':'c. 1476–78',
  '29_12':'Painting c. 1508 · composite published 2015',
  '43_30':'Possibly 1550–1600'
 }
 // Generic labels were also attached to scholarly essays, image
 // repositories, archives and local guides. Name the actual destination.
 const sourceNames={
  'metmuseum.org':'The Metropolitan Museum of Art',
  'collections.louvre.fr':'Musée du Louvre',
  'nga.gov':'National Gallery of Art, Washington',
  'nationalgallery.org.uk':'National Gallery, London',
  'smarthistory.org':'Smarthistory',
  'commons.wikimedia.org':'Wikimedia Commons',
  'artsandculture.google.com':'Google Arts &amp; Culture',
  'rijksmuseum.nl':'Rijksmuseum','uffizi.it':'Uffizi Galleries',
  'enciclopedia.cat':'Enciclopèdia Catalana','wga.hu':'Web Gallery of Art',
  'getty.edu':'Getty','treccani.it':'Treccani','deutsche-biographie.de':'Deutsche Biographie',
  'youtube.com':'Video on YouTube'
 }
 for(const w of Object.values(W)){
  if(w.year>1600||!objectFiles[w.id])continue
  w.displayYear=shortDates[w.id]||objectFiles[w.id][0]
  for(const ref of objectFiles[w.id].slice(4)){
   if(!Array.isArray(ref)||ref[0]!=='Museum record')continue
   const host=ref[1].match(/^https?:\/\/(?:www\.)?([a-z0-9.-]+)(?:[/?#]|$)/i)?.[1]
   ref[0]=sourceNames[host]||host||'Source'
  }
 }
})()


// A profile can show several photographs of one object, a sitter or a
// later comparison. Use the same distinction in the essay and search index.
const catalogueHeadings={
 a145:'Both sides of the Ghent standard',
 a149:'Three views of a disputed miniature',
 a150:'Former attributions',
 a169:'Works published by Mayken Verhulst',
 a183:'Anonymous comparisons',
 a193:'A cast of the effigy',
 a197:'Tapestries possibly supplied by the Greniers',
 a216:'Portrait and prints from the Four Winds',
 a218:'Sculpture and a later portrait',
 a219:'Lucia as painter and sitter',
 a318:'The manuscript opening and a detail',
 a343:'Two views of a later chasuble',
 a344:'The manuscript leaf and a detail',
 a349:'An engraving and a portrait of Cort'
}
const catalogueHeading=o=>catalogueHeadings[o.id]||'Selected works'
