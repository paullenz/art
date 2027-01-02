// The biography index groups families, shops, designers and sitters. A byline
// describes the individual object. Apply the catalogue credits once, after the
// regional catalogues have registered their works and before rendering any view.
;(()=>{
 const credits={
  '3_1':'Simone Martini and Lippo Memmi',
  '8_4':'Replica after Lorenzo Ghiberti',
  '11_14':'Fra Angelico and studio',
  '12_2':'Hubert and Jan van Eyck',
  '13_6':'Rogier van der Weyden and workshop',
  '22_101':'Inscriptions attributed to Leonardo da Vinci · draughtsman uncertain',
  '23_1':'Andrea del Verrocchio and Leonardo da Vinci',
  '23_4':'Andrea del Verrocchio · cast by Alessandro Leopardi',
  '26_2':'Choir by Donato Bramante · later façade by Giuseppe Vandoni',
  '26_5':'Rebuilding begun by Donato Bramante · façade by Carlo Maderno',
  '28_4':'Woven by Pieter van Aelst’s workshop after Raphael',
  '29_12':'Radiograph of a painting by Giorgione',
  '30_16':'Titian · completed by Palma Giovane',
  '31_10':'Sebastiano del Piombo · some figures after drawings by Michelangelo',
  '44_6':'Hans Holbein the Younger · block cut by Hans Lützelburger',
  '44_7':'Hans Holbein the Younger · block cut by Hans Lützelburger',
  '47_2':'Workshop of Robert Campin',
  '52_1':'Masolino and Masaccio',
  '65_2':'Workshop of Lucas Cranach the Elder',
  '65_7':'Lucas Cranach the Elder and workshop',
  '66_7':'Painted wings by Matthias Grünewald · carved shrine by Niclaus of Haguenau',
  '127_1':'Design attributed to Bernard van Orley or his workshop · possibly woven in the workshop of Pieter van Aelst the Younger',
  '127_2':'Design attributed to Bernard van Orley · probably woven under Pieter van Aelst the Younger',
  '128_1':'Designed by Bernard van Orley · probably woven by Pieter de Pannemaker',
  '128_2':'Probably woven under the direction of Willem de Pannemaker',
  '129_3':'Circle of Bernard van Orley',
  '135_3':'Martin Schongauer · after or with Georg Schongauer',
  '137_1':'Hans Burgkmair the Elder · blocks cut by Jost de Negker',
  '137_3':'Hans Burgkmair the Elder · block cut by Jost de Negker',
  '139_2':'Workshop of Tilman Riemenschneider',
  '142_4':'Attributed to Claus de Werve',
  '143_1':'Hans Burgkmair the Elder · block cut by Jost de Negker',
  '143_2':'Hans Burgkmair the Elder · block cut by Jost de Negker',
  '143_3':'Hans Burgkmair the Elder · blocks cut by Jost de Negker',
  '147_1':'Gerard Horenbout and workshop',
  '147_2':'Gerard Horenbout and workshop',
  '149_2':'Later backing · maker unknown',
  '149_3':'Infrared photograph of a miniature associated with the Horenbout circle',
  '175_2':'Ascribed to Desiderio da Settignano',
  '203_3':'Unidentified weavers · probably Spain, possibly North Africa',
  '308_1':'Sebald Beham after a print by Barthel Beham',
  '350_1':'Philips Galle after Pieter Bruegel the Elder',
  '353_1':'Jan Sadeler I after Maarten de Vos',
  '354_2':'Hendrick Goltzius after Cornelis Cornelisz van Haarlem',
  '358_1':'Agostino Carracci after Jacopo Tintoretto'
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
  '42_8':'The Alchemist · New York impression',
  '350_1':'The Alchemist · Washington impression',
  '143_1':'The Three Christian Heroines',
  '143_2':'The Three Heathen Heroes',
  '143_3':'Lovers Surprised by Death · impression 17.50.39'
 }
 for(const [id,text] of Object.entries(titles))W[id].title=text

 // Numerical years are for ordering and period filters only. The visible
 // date comes from the object record, including qualifications and ranges.
 const order={'10_7':1426,'11_13':1432,'17_12':1480,'20_1':1473,'20_4':1477,'20_5':1477,'42_8':1559,'42_10':1571}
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
  '29_12':'Painting c. 1508 · composite reproduced in 2015',
  '43_30':'Possibly second half of the 16th century'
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
 a6:'Seven views of the Well of Moses',
 a79:'The Pisa pulpit and a relief',
 a128:'Tapestries associated with the two Pannemakers',
 a143:'Woodcuts by Burgkmair and de Negker',
 a145:'Both sides of the Ghent standard',
 a149:'Three views of a disputed miniature',
 a150:'Former attributions',
 a158:'The Saint Vincent Panels and three details',
 a169:'Works published by Mayken Verhulst',
 a183:'Anonymous comparisons',
 a189:'Two views of the Great East Window',
 a190:'Westminster Hall in two photographs',
 a193:'A cast of the effigy',
 a197:'Tapestries possibly supplied by the Greniers',
 a202:'Three views of the Cervera Bible',
 a203:'Silks from Spain and a comparison',
 a216:'Portrait and prints from the Four Winds',
 a218:'Sculpture and a later portrait',
 a219:'Lucia as painter and sitter',
 a231:'Three views of the shrine of Saint Cerbone',
 a232:'Orvieto Cathedral and three reliefs',
 a241:'St Peter’s altarpiece and two details',
 a242:'Four panels from the Saint Thomas altarpiece',
 a259:'The tomb at Nantes and its figures',
 a317:'Two details from the Roman de la Rose',
 a318:'The manuscript opening and a detail',
 a325:'Two wings at Dijon',
 a327:'The Saint Denis Altarpiece and a detail',
 a330:'The Wilton Diptych, open and closed',
 a343:'Two views of a later chasuble',
 a344:'The manuscript leaf and a detail',
 a349:'An engraving and a portrait of Cort',
 a350:'Galle as engraver and publisher'
}
const catalogueHeading=o=>catalogueHeadings[o.id]||'Selected works'

// An entry describes the view on screen. Keep details and technical images
// attached to the object, and distinguish separate impressions of a print.
// Do not infer identity from similar names, dates, dimensions or collection.
const pictureSets=(()=>{
 const sets=new Map()
 function group(name,ids,relation='Views of the same work'){
  const set={name,ids:ids.split(' '),relation}
  for(const id of set.ids)sets.set(id,set)
 }
 const parts=(name,ids)=>group(name,ids,'Parts of the same work')
 const leaves=(name,ids)=>group(name,ids,'Pages from the same volume')
 const prints=(name,ids)=>group(name,ids,'Different impressions')
 const sides=(name,ids)=>group(name,ids,'Two sides of the same object')
 group('The Well of Moses','6_10 6_11 6_12 6_13 6_14 6_15 6_16')
 group('The Arnolfini Portrait','12_1 12_10')
 group('Portinari Altarpiece','20_4 20_5')
 group('The Garden of Earthly Delights','21_3 21_5')
 group('The Haywain','21_7 21_6')
 group('Adoration of the Shepherds','25_7 25_4')
 group('Sistine Chapel ceiling','27_3 27_4 27_5')
 group('The Tempest','29_3 29_12','Painting and X-ray')
 prints('Big Fish Eat Little Fish','42_4 42_5')
 prints('The Alchemist','42_8 350_1')
 prints('Adam and Eve','43_1 43_2')
 prints('Melencolia I','43_11 43_12')
 sides('The Haller panel','43_28 43_29')
 leaves('Underweysung, New York','43_31 43_32 43_33')
 leaves('Underweysung, Zürich','43_35 43_36 43_37 43_38 43_39')
 leaves('Four Books on Human Proportion, Munich','43_44 43_45')
 parts('The Four Apostles','43_46 43_47')
 group('Four Books on Human Proportion, 31.54.107','43_40 43_41')
 group('Four Books on Human Proportion, 31.54.108','43_42 43_43')
 group('Isenheim Altarpiece','66_5 66_6 66_7')
 group('Pisa Baptistery pulpit','79_2 79_1')
 leaves('Très Riches Heures','83_2 255_1 255_2')
 prints('Lovers Surprised by Death','137_1 143_3')
 parts('Frankfurt Dominican Altarpiece','140_2 140_3 140_4')
 sides('The Ghent standard','145_1 145_2')
 group('Portrait of an Unknown Lady','149_1 149_2 149_3')
 group('Saint Vincent Panels','158_1 158_2 158_3 158_4')
 group('The Burial of Christ','160_1 160_2')
 group('Hardwick Hall, High Great Chamber','168_2 168_3')
 group('Great East Window','189_1 189_2')
 group('Westminster Hall','190_1 190_2')
 leaves('Mira calligraphiae monumenta','198_1 198_2 199_1 199_2 199_3')
 group('Annunciation, Espinheiro','201_1 201_2')
 leaves('Cervera Bible','202_1 202_2 202_3')
 sides('Pazzi medal','208_1 208_2')
 sides('Medal of Mehmed II','208_4 208_5')
 group('Mercury','210_2 210_3')
 group('A Meat Stall with the Holy Family Giving Alms','212_1 212_2')
 group('The Battle about Money','216_2 216_3')
 group('Joseph and Potiphar’s Wife','218_1 218_2')
 group('Portrait of a physician','219_3 219_4')
 group('Madonna and Child','220_2 220_3')
 group('Portrait of Paolo Morigia','221_1 221_2 221_3')
 group('Judith with the Head of Holofernes','221_4 221_5')
 group('Madonna del Bordone','223_1 223_2')
 group('Maestà from San Domenico','224_1 224_2')
 group('St Michael’s Chapel, Pedralbes','225_1 225_2')
 group('Altarpiece of Saint Mark and Saint Anianus','226_1 226_2')
 group('Descent into Hell','227_1 227_2')
 group('The Virgin of Tobed','227_3 227_4')
 group('Virgin of the Angels','228_1 228_2')
 group('Altarpiece of the Holy Spirit','228_3 228_4')
 group('Tomb of Guillaume de Braye','229_2 229_3')
 group('Tomb of Cardinal Riccardo Petroni','230_3 230_4')
 group('Shrine of Saint Cerbone','231_1 231_2 231_3')
 group('Orvieto Cathedral, west front','232_1 232_2 232_3 232_4')
 parts('Florence Baptistery, south doors','233_1 233_2 233_3')
 group('Retable in the Tailors’ Chapel','235_2 235_3')
 group('Saint George over the doorway','238_1 238_2')
 group('Tarragona, high altar','238_3 238_4')
 group('Vic Cathedral, high altarpiece','239_2 239_3')
 group('Merchants’ exchange','240_1 240_2')
 group('St Peter’s altarpiece','241_1 241_2 241_3')
 parts('Saint Thomas altarpiece','242_1 242_2 242_3 242_4')
 parts('Marian altarpiece','243_2 243_3')
 group('St Wolfgang altarpiece','246_1 246_2')
 group('Blaubeuren, high altar','249_1 249_2 249_3')
 group('Saint Mary Magdalene','250_1 250_2')
 group('Sacrament house, Nuremberg','251_1 251_2 251_3')
 group('Schreyer-Landauer memorial','251_4 251_5')
 group('Angelic Salutation','252_1 252_2')
 sides('Ecce Homo','254_2 254_3')
 group('Massacres of the Triumvirate','256_1 256_2')
 group('Man in a black beret holding gloves','258_1 258_3')
 group('Tomb of François II and Marguerite de Foix','259_1 259_2 259_3 259_4 259_5 259_6')
 group('Monument to the heart of René de Chalon','260_1 260_2')
 group('Monument to the heart of Anne de Montmorency','262_2 262_3')
 group('Chapel at Anet','263_2 263_3')
 group('Room of the Giants','271_3 271_4')
 group('Hall of the Horses','271_5 271_2 271_6')
 group('Basilica Palladiana','276_1 276_2')
 group('Charon Crossing the Styx','277_1 277_5')
 group('The Story of David and Bathsheba','278_2 278_5')
 group('Portrait of an African Man','279_1 279_4')
 group('Astorga Cathedral, high altarpiece','299_1 299_2')
 group('Three German Soldiers Armed with Halberds','307_1 307_2','Plate and impression')
 leaves('Roman de la Rose','317_1 317_2')
 group('The Three Living and the Three Dead','318_1 318_2')
 parts('The painted wings at Dijon','325_1 325_2')
 group('Saint Denis Altarpiece','327_1 327_2')
 group('The Wilton Diptych','330_1 330_2')
 sides('English chasuble','343_1 343_2')
 group('Breviary, folio 89r','344_2 344_1')
 return sets
})()
