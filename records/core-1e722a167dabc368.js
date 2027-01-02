// research/q15-verhulst.js
// Q15a. Mayken Verhulst is represented by independently documented publishing
// projects. The images are not presented as paintings by her own hand.
;(()=>{
const refs=[
 ['Indiana University · A Space of Their Own, Mayken Verhulst','https://space.artmuseum.indiana.edu/artists/44'],
 ['Getty Research Institute · ULAN 500120359, roles, family and name variants','https://www.getty.edu/vow/ULANFullDisplay?subjectid=500120359'],
 ['Met · Grand Design (2014), timeline pp. 20–21, including permit, estate and editions','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=33'],
 ['Met · Nadine Orenstein, Customs and Fashions of the Turks, pp. 176–182','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=188'],
 ['Met · Procession of Sultan Süleyman, 28.85.7a,b','https://www.metmuseum.org/art/collection/search/375772'],
 ['Met · The Passage of a Caravan, 28.85.2','https://www.metmuseum.org/art/collection/search/422765'],
 ['Met · Serlio’s five books, 41.100.143, second book fol. XXVI','https://www.metmuseum.org/art/collection/search/356967'],
 ['Met · Grand Design, catalogue 17, Dutch and French editions of Serlio','https://resources.metmuseum.org/resources/metpublications/pdf/Grand_Design_Pieter_Coecke_van_Aelst_and_Renaissance_Tapestry.pdf#page=98'],
 ['Université de Tours · Architectura, Serlio editions','https://architectura.univ-tours.fr/en/livres-auteur/serlioc490/'],
 ['University of Seville · Dutch second book of Serlio, 1553, digitised copy and imprint','https://idus.us.es/items/5314ea04-afd2-493f-bb29-3adf6105e34b'],
 ['Nationalmuseum, Stockholm · Jan Bruegel the Elder, training according to Van Mander','https://collection.nationalmuseum.se/en/artists/artist/7354/'],
 ['Thyssen-Bornemisza · Jan Brueghel the Elder, early career','https://www.museothyssen.org/en/collection/artists/brueghel-jan-elder'],
 ['Royal Museums of Fine Arts of Belgium · Bruegel’s apprenticeship and the Coecke studio','https://artsandculture.google.com/story/in-the-artist-s-footsteps-royal-museums-of-fine-arts-of-belgium/wAXhzR6s-EmxIA?hl=en'],
 ['Städel Museum · The Brunswick Monogrammist, unresolved identity','https://sammlung.staedelmuseum.de/en/person/the-brunswick-monogrammist'],
 ['Met · Getting to Know Pieter Coecke van Aelst, family and publishing','https://www.metmuseum.org/exhibitions/listings/2014/grand-design/blog/posts/getting-to-know-pieter-coecke-van-aelst'],
 ['Suermondt-Ludwig-Museum · Home Advantage, pp. 46–47, workshop and grandchildren','https://suermondt-ludwig-museum.de/wp-content/uploads/2023/10/Home-Advantage-Booklet-EN.pdf#page=24']
]
const credit='The Metropolitan Museum of Art, New York · Harris Brisbane Dick Fund, 1928 · Public domain · resized for display'
registerArtist(169,'Mayken Verhulst','1518 or c. 1520–late 1590s (dates vary)','Mechelen and Antwerp','Northern Europe','Mayken_Verhulst',
 [['c. 1518','Born into a family of painters in Mechelen; birth date varies by authority.'],['By 1540s','Married to Pieter Coecke van Aelst.'],['1550','Coecke dies; Verhulst handles family affairs and continuations of the press.'],['1553','Receives printer’s permit; publishes Ottoman frieze and Dutch editions of Serlio.'],['1558','Further editions of the architecture treatise.'],['1567','Guicciardini records her reputation as a painter.'],['After 1569','Involved in the upbringing and early art instruction of her grandchildren.']],
 [
 ['Procession of Sultan Süleyman through the Atmeidan',1553,'1553','Woodcut · sheets 35.2 × 87.3 cm','Metropolitan Museum of Art, New York · 28.85.7a,b','375772',[950,394],null,'Designed after Pieter Coecke van Aelst; published by Mayken Verhulst. The image shows joined sheets from the longer frieze.',refs[4][1],credit],
 ['The Passage of a Caravan',1553,'1553','Woodcut · sheets 34.7 × 68.2 cm','Metropolitan Museum of Art, New York · 28.85.2','422765',[950,492],null,'Designed after Pieter Coecke van Aelst; published by Mayken Verhulst. The second scene of the frieze. Follow the travellers through the rocky foreground.',refs[5][1],credit],
 ['Serlio’s five books on architecture · Book II, folio XXVI',1553,'1553 · leaf within five books dated 1550 and 1553','Printed book with woodcuts · bound volume 33.7 × 23.5 × 8.9 cm, leaf separately unmeasured','Metropolitan Museum of Art, New York · 41.100.143','356967',[621,950],null,'Sebastiano Serlio, author; Pieter Coecke van Aelst, translator; Mayken Verhulst, publisher of Book II; Gillis Coppens van Diest, printer. This is a single photographed leaf, not the entire volume.',refs[6][1],'The Metropolitan Museum of Art, New York · Bequest of W. Gedney Beatty, 1941 · Public domain · resized for display']
 ],
 refs,
 ['Her contemporaries knew Mayken Verhulst as a painter. She left a surer trail as a publisher. In 1553 she published a monumental frieze of Ottoman life. How much of the design, if any, was hers?',
 'Her story links a Mechelen family of painters, an Antwerp publishing business and the upbringing of two Bruegel grandsons.',
 'Compare the wide sheets of the frieze with the gridded stage in Serlio’s book, shown under ‘A publisher of architecture’. What does a publisher enable a reader to do that a painting fixed in a room might not?'],
 [
 '#A reputation without a securely identified painting',
 '§1§',
 '§2§',
 '^cat169_0',
 '^cat169_1',
 '§5§',
 '§6§',
 '#Marriage and the organisation of work',
 '§8§',
 '§9§',
 '^cat169_2',
 '§11§',
 '§12§',
 '#A permit and a public business',
 '§14§',
 '§15§',
 '^cat169_2',
 '#The length of a journey in paper',
 '!169_2',
 '§19§',
 '§20§',
 '~169_2/42_1',
 '^cat169_5',
 '§23§',
 '§24§',
 '^cat169_3',
 '#The city becomes an object of study',
 '!169_1',
 '§28§',
 '§29§',
 '^cat169_4',
 '^cat169_3',
 '§32§',
 '§33§',
 '#A publisher of architecture',
 '!169_3',
 '§36§',
 '§37§',
 '^cat169_6',
 '§39§',
 '§40§',
 '^cat169_7',
 '^cat169_8',
 '^cat169_9',
 '#Learning after a father’s death',
 '§45§',
 '§46§',
 '^cat169_10',
 '^cat169_11',
 '^cat169_15',
 '§50§',
 '^cat169_12',
 '#An attribution that remains open',
 '§53§',
 '^cat169_13',
 '§55§',
 '^cat169_0',
 '^cat169_14'
 ],
 ['t16','t15'],['Documented family connection','Bruegel married Mayken Verhulst’s daughter. Compare the arrangement of people at work in his harvest and the caravan print Verhulst published. A resemblance alone cannot establish an apprenticeship.','42_1','169_2'])
for(const id of A[169].keys){
 W[id].attribution=id==='169_3'?'Serlio · published by Mayken Verhulst':'After Pieter Coecke van Aelst · published by Mayken Verhulst'
}
})()

;
// records/guides-e08e2e4e2224dbc7.js
// Generated by tools/build-study-index.cjs from early-italy gallery-routes bruges florence italy
const studyFiles=["records/study-b2d043fc02c044af.json","records/study-f26a90287c016044.json","records/study-2b0bbb4ca661e23d.json","records/study-b1f37633b05f2b3f.json","records/study-3a80c2c5f8adf2ac.json","records/study-7f8a11adfd01e9ad.json","records/study-af24cbf65ea5b232.json","records/study-46ca39265d470e06.json","records/study-93fff4a082ff1094.json","records/study-83aa4bde5eb05fdc.json","records/study-1f12d1cddf6bc804.json","records/study-af4b321a86f3d42e.json","records/study-ec14646b7670637a.json","records/study-184fac52afc9f4b3.json","records/study-927cfac56c54e1b2.json","records/study-dc9bcea7a413f798.json"]
// Object studies ordered for reading. The existing gallery and comparison IDs remain canonical.
const earlyItaly=Object.create(null)
;(()=>{
 function study(id,heading,pair,record,refs,copy){
   const fields=record||objectFiles[id].slice(0,4)
   objectFiles[id]=[...fields,...refs]
   earlyItaly[id]={heading,pair,refs,chunk:copy,paragraphs:[]}
 }
 study("1_3", "Why is Isaiah looking away?", "1_9", ["1308–1311", "Tempera on one poplar panel · 48 × 86.8 cm including original frame", "National Gallery of Art, Washington · 1937.1.8", "The central field measures 43 × 43.9 cm. Isaiah and Ezekiel flank the birth on the front predella of the Maestà, made for Siena Cathedral."], [["Washington · Nativity, dimensions and procession", "https://www.nga.gov/artworks/10-nativity-prophets-isaiah-and-ezekiel"], ["Washington · scholarly catalogue, Isaiah and the predella", "https://www.nga.gov/research/publications/italian-paintings-thirteenth-and-fourteenth-centuries-0/italian-paintings-thirteenth-and-fourteenth-centuries-nativity-prophets-isaiah-and-ezekiel-1308-1311"], ["London · NG1139 and the text in Mary’s book", "https://www.nationalgallery.org.uk/paintings/duccio-the-annunciation"]],
8)
 study("1_9", "An entrance only half accomplished", "3_1", ["1307/8–1311", "Egg tempera on wood · 44.5 × 45.8 cm", "National Gallery, London · NG1139", "The opening scene on the front predella of the Maestà. Isaiah, now beside the Nativity in Washington, once stood immediately to the right."], [["London · NG1139 and the text in Mary’s book", "https://www.nationalgallery.org.uk/paintings/duccio-the-annunciation"], ["National Gallery · Building the Picture, Gabriel’s approach", "https://www.nationalgallery.org.uk/research/publications/exhibition-catalogues/building-the-picture/entering-the-picture/duccio-annunciation"], ["Washington · scholarly catalogue, Isaiah and the predella", "https://www.nga.gov/research/publications/italian-paintings-thirteenth-and-fourteenth-centuries-0/italian-paintings-thirteenth-and-fourteenth-centuries-nativity-prophets-isaiah-and-ezekiel-1308-1311"]],
8)
 study("1_10", "Joseph has to be seen twice", "1_3", ["1308–1311", "Tempera on wood · scene about 43 × 44 cm", "Museo dell’Opera del Duomo, Siena · OA-4521", "The image isolates the dream and journey. The cathedral archive groups this field with Jeremiah and Hosea. Dimensions follow the Web Gallery of Art for the scene alone."], [["Web Gallery of Art · Flight and the dream inscription", "https://www.wga.hu/html_m/d/duccio/maesta/predel_f/pre_f_6.html"], ["Opera del Duomo · Jeremiah, Flight and Hosea (Italian)", "https://archivi.operaduomo.siena.it/opere/scheda/?id=160"]],
8)
 study("1_1", "What would it cost to leave this boat?", "1_10", ["1308–1311", "Tempera on panel · 43.3 × 46.2 cm overall", "National Gallery of Art, Washington · 1939.1.141", "The painted field is 42.7 × 45.5 cm. A scene from Christ’s ministry on the reverse of the cathedral Maestà."], [["Washington · Calling of the Apostles and reverse of the Maestà", "https://www.nga.gov/artworks/282-calling-apostles-peter-and-andrew"], ["Washington · Nativity, dimensions and procession", "https://www.nga.gov/artworks/10-nativity-prophets-isaiah-and-ezekiel"]],
8)
 study("1_6", "Six angels and the weight of a throne", "0_1", null, [["Uffizi · Laudesi commission and later chapel", "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-known-as-the-rucellai-madonna"], ["Uffizi · Santa Trinita figures and dating", "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-and-prophets-santa-trinita-maesta"]],
8)
 study("0_1", "Who occupies the ground floor of heaven?", "2_10", null, [["Uffizi · Santa Trinita figures and dating", "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-and-prophets-santa-trinita-maesta"], ["Uffizi · Laudesi commission and later chapel", "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-known-as-the-rucellai-madonna"]],
8)
 study("2_10", "How much of a saint can you hide?", "1_6", null, [["Uffizi · Ognissanti placement and 1300–05 dating", "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta"], ["Uffizi · Ognissanti in the light of angels, 1310–11 variant dating", "https://www.uffizi.it/en/online-exhibitions/in-the-light-of-angels"], ["Web Gallery of Art · throne detail and 1310 dating", "https://www.wga.hu/html_m/g/giotto/z_panel/2panel/44maesta.html"], ["Uffizi · Laudesi commission and later chapel", "https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-known-as-the-rucellai-madonna"]],
8)
 study("3_1", "A sentence travelling through gold", "4_5", null, [["Uffizi · signatures, attribution and English dimensions", "https://www.uffizi.it/en/artworks/annunciation-with-st-margaret-and-st-ansanus"], ["Uffizi · Italian dimensions and inventory", "https://www.uffizi.it/opere/annunciazione-e-i-santi-ansano-e-massima"], ["Yale MAVCOR · dimensions and inventory", "https://mavcor.yale.edu/material-objects/annunciation-1"]],
8)
 study("5_9", "The visitor who can see through a wall", "1_3", ["1342", "Tempera on wood · 188 × 183 cm (Web Gallery of Art)", "Museo dell’Opera del Duomo, Siena", "The inscription names Pietro Lorenzetti and dates the work. The three fields of this altarpiece for the Saint Sabinus chapel share a domestic interior."], [["Web Gallery of Art · chapel, dimensions and signature", "https://www.wga.hu/html_m/l/lorenzet/pietro/2/15birth.html"], ["Uffizi · signatures, attribution and English dimensions", "https://www.uffizi.it/en/artworks/annunciation-with-st-margaret-and-st-ansanus"]],
8)
 study("4_5", "The floor ends before the conversation does", "1_9", null, [["Pinacoteca Nazionale · Gabella and inscriptions (Italian)", "https://www.pinacotecanazionalesiena.it/portfolio/dal-palazzo-pubblico-di-siena/"], ["Uffizi · signatures, attribution and English dimensions", "https://www.uffizi.it/en/artworks/annunciation-with-st-margaret-and-st-ansanus"], ["National Gallery · Building the Picture, Gabriel’s approach", "https://www.nationalgallery.org.uk/research/publications/exhibition-catalogues/building-the-picture/entering-the-picture/duccio-annunciation"]],
8)
 objectFiles['2_10'][0]='c. 1300–05 (Uffizi) or 1310 (WGA)'
 objectFiles['3_1'][1]='Tempera and gold on wood · 184 × 210 cm (Uffizi Italian record) or 184 × 168 cm (English record)'
 objectFiles['4_5'][1]='Tempera on panel'
 objectFiles['4_5'][3]+=' The Pinacoteca’s collection page and its 2024 report give different measurements for this panel.'
 objectFiles['4_5'].push(['Musei Nazionali di Siena · 2024 report, inventory 88, p. 50','https://www.pinacotecanazionalesiena.it/wp-content/uploads/2025/07/Report-MuseiNazionaliSiena-2024-LR.pdf#page=26'])
})()

function guidedReading(id,study){
 const order=Object.keys(study.group), pos=order.indexOf(id)
 // Keep each number with the word or punctuation it follows, including consecutive references.
 const cite=p=>p.replace(/ *\[(\d+)\]/g,(_,n,offset)=>{
  const [title,url]=study.refs[n-1].map(htmlText)
  return (offset?'&nbsp;':'')+`<a class="studyCitation" target="_blank" rel="noopener" href="${url}" title="${title}" aria-label="[${n}] ${title} (opens in a new tab)">[${n}]</a>`
 })
 const nav=(i,label)=>order[i]?link(order[i],label+' · '+W[order[i]].title):''
 return '<div class="italianReading"><small>'+study.label+' · '+(pos+1)+' of '+order.length+'</small><h2>'+study.heading+'</h2>'+
 study.paragraphs.map(p=>'<p>'+cite(p)+'</p>').join('')+
 '<details class="links"><summary>Sources and further reading</summary><ol>'+study.refs.map(([label,url])=>'<li>'+outside(url,label)+'</li>').join('')+'</ol></details>'+
 '<p class="links">'+[nav(pos-1,'← Previous'),nav(pos+1,'Next →')].filter(Boolean).join('<br>')+'</p></div>'
}

;
// Ordered routes through existing gallery photographs, retaining their notebook keys.
const studyRoutes={'Early Italy':earlyItaly}
const guidedWorks=Object.create(null)
;(()=>{
 Object.assign(W['29_12'],{
   external:true,
   sourceType:'PUBLISHED RADIOGRAPH',
   rights:'https://archiv.badw.de/de/041766593/041766593.pdf#page=9',
   sourceNote:'Read figure 2 in the academy publication. The older scan has an unverified source.'
 })
 W['24_5'].year=1495 // representative year in Uffizi range
 W['21_1'].year=1510 // representative year in the Rotterdam range
 W['21_1'].title='The Owls’ Nest'
 W['16_2'].year=1456 // London dates NG1417 to about 1455–56
 W['16_8'].year=1483 // Brera dating
 W['13_6'].year=1443 // representative year within the KMSKA range
 W['3_2'].title='Annunciation · Orsini polyptych'
 W['3_2'].year=1325
 W['0_4'].title='Santa Croce Crucifix · before the flood'
 function add(route,id,heading,pair,fields,refs,copy){
   const existing=objectFiles[id]||[]
   objectFiles[id]=[...(fields||existing.slice(0,4)),...refs]
   const group=studyRoutes[route] ||= Object.create(null)
   group[id]={heading,pair,refs,chunk:copy,paragraphs:[]}
 }
 add("Early Italy","2_5","Where does the weight fall?","0_4",null,[["Rimini Turismo · Giotto at San Francesco","https://riminiturismo.it/cosa-vedere/arte-e-cultura/opere-artistiche/crocifisso-di-giotto"],["Luigi Coletti · Bollettino d’Arte, 1937","https://bollettinodarte.cultura.gov.it/wp-content/uploads/Importer/1440600805198_04_-_Coletti_350.pdf#page=11"]],0)
 add("Early Italy","0_4","The photograph that escaped the flood","2_5",["Before 1288","Tempera and gold on wood · 433 × 390 cm","Santa Croce, Florence","The reproduction shows the paint before the 1966 flood. Compare the present surface in the Opera di Santa Croce record."],[["Opera di Santa Croce · conservation history","https://www.santacroceopera.it/en/catalogue-of-works/cimabue-crucifix/"],["Commons · conflicting captions and pre-flood state","https://commons.wikimedia.org/wiki/File:Cimabue_025.jpg"],["Uffizi · the Lemon House in the Boboli Gardens","https://www.uffizi.it/en/artworks/lemon-house"]],0)
 add("Early Italy","2_6","How to identify a man in a crowd","2_7",["c. 1305 · chapel consecrated 25 March 1305","Fresco · Arrest of Christ","Scrovegni Chapel, Padua","The episode belongs to the Passion sequence in the lower narrative register. The familiar title singles out one action within the arrest."],[["Smarthistory · inside the Arena Chapel","https://smarthistory.org/the-arena-chapel-and-giottos-frescos-in-virtual-reality/"],["Smarthistory · the Lamentation","https://smarthistory.org/giotto-arena-scrovegni-chapel-part-3-of-4/"],["Padova Urbs Picta · Chapel, patron and chronology (Italian)","https://www.padovaurbspicta.org/home-page-2/scrovegni-ed-eremitani/"]],0)
 add("Early Italy","2_7","The people who have got there first","2_6",["c. 1305 · chapel consecrated 25 March 1305","Fresco · Passion cycle","Scrovegni Chapel, Padua","The foreground mourners obscure parts of Christ’s body. The chapel view locates the scene in a sequence running around the building."],[["Smarthistory · the Lamentation","https://smarthistory.org/giotto-arena-scrovegni-chapel-part-3-of-4/"],["Smarthistory · inside the Arena Chapel","https://smarthistory.org/the-arena-chapel-and-giottos-frescos-in-virtual-reality/"],["Padova Urbs Picta · Chapel, patron and chronology (Italian)","https://www.padovaurbspicta.org/home-page-2/scrovegni-ed-eremitani/"]],0)
 add("Early Italy","3_6","A family argument with only one speaking part","3_2",["1342","Tempera on panel · 49.5 × 35.1 cm","Walker Art Gallery, Liverpool","Simone signed and dated the lower edge of the frame. The exchange follows the finding of the twelve-year-old Jesus in Jerusalem, Luke 2:41–52."],[["Walker Art Gallery · dimensions and inscriptions","https://artsandculture.google.com/asset/christ-discovered-in-the-temple-simone-martini/DgFG2qsd4s1h7A?hl=en"]],0)
 add("Early Italy","3_2","What was on the back of the angel?","3_1",["1320–30 in the Antwerp catalogue · date disputed","Tempera and gold leaf on panel · two surviving faces","KMSKA, Antwerp · 257 and 258","Gabriel and Mary belonged to the Orsini polyptych. The two images shown together here are a modern juxtaposition of separated paintings."],[["KMSKA · reconstruction and dating of the Orsini polyptych","https://kmska.be/en/masterpiece/orsini-polyptych"]],0)
 add("Early Italy","0_9","How many angels does it take to carry a chair?","1_6",["1275–1300","Painting on wood · 427 × 280 cm","Musée du Louvre, Paris · INV 254","Formerly in San Francesco, Pisa. The Louvre records the panel at the Camposanto in Pisa from 1810 and in Paris from 1812."],[["Louvre · inventory and provenance","https://collections.louvre.fr/en/ark%3A/53355/cl010064463"]],0)
 add("Early Italy","1_2","A ledge just beyond reach","4_2",["c. 1290–1300","Tempera and gold on wood · painted area 23.8 × 16.5 cm","The Metropolitan Museum of Art, New York · 2004.442","With its engaged frame the panel measures 27.9 × 21 cm. The parapet inside the painting and the lower member of the frame are separate features."],[["Metropolitan Museum · engaged frame and candle burns","https://www.metmuseum.org/art/collection/search/438754"]],0)
 add("Early Italy","4_2","The trouble with holding a child sideways","1_2",["1319","Painted wooden panel","San Casciano in Val di Pesa · Museo di Arte Sacra","From Sant’Angelo at Vico l’Abate. The inscription below the throne supplies a date for this early work by Ambrogio."],[["Web Gallery of Art · Vico l’Abate Madonna","https://www.wga.hu/html/l/lorenzet/ambrogio/governme/1abate.html"],["Sapienza, Rome · transcription of the inscription","https://edv.seai.uniroma1.it/it/inscriptions/edv08_023.html"]],0)
 add("Early Italy","4_4","Who gets the best seat?","3_7",["c. 1335","Tempera on wood · 155 × 206 cm","Museo di San Pietro all’Orto, Massa Marittima","Three theological virtues occupy the approach to the throne. The panel is wider than it is tall, even allowing for the raised centre."],[["Web Gallery of Art · the three virtues","https://www.wga.hu/html_m/l/lorenzet/ambrogio/various/50maesta.html"],["Treccani · Ambrogio at Massa Marittima","https://www.treccani.it/enciclopedia/ambrogio-lorenzetti_%28Dizionario-Biografico%29/"],["Visit Tuscany · San Pietro all’Orto","https://www.visittuscany.com/en/ideas/massa-marittima-what-to-see/"]],0)
 add("Early Italy","3_7","A canopy in the council chamber","4_10",["1315, with further work in 1321","Wall painting with glass, metal leaf, crystal and parchment","Palazzo Pubblico, Siena · Sala del Mappamondo","The general council met in this room until 1343. An inscription recovered below the painting helps date its completion in 1315."],[["Museo Civico · council chamber and materials","https://museocivico.comune.siena.it/opere/maesta"]],0)
 add("Early Italy","4_10","A building site above a dance","4_11",null,[["Museo Civico · the three walls and their verses","https://museocivico.comune.siena.it/sale/sala-della-pace"],["Smarthistory · the working city","https://smarthistory.org/ambrogio-lorenzetti-palazzo-pubblico-frescos-allegory-and-effects-of-good-and-bad-government/"]],0)
 add("Early Italy","4_11","Which way is the traffic moving?","4_1",null,[["Museo Civico · the three walls and their verses","https://museocivico.comune.siena.it/sale/sala-della-pace"],["Smarthistory · the working city","https://smarthistory.org/ambrogio-lorenzetti-palazzo-pubblico-frescos-allegory-and-effects-of-good-and-bad-government/"]],0)
 add("Early Italy","4_1","When does a hand become a threat?","4_11",["1338–39","Fresco · detail from the effects of bad government","Palazzo Pubblico, Siena · Sala della Pace","A small episode on the wall opposite the prosperous city and country. The enlarged detail excludes the wider setting of tyranny."],[["Museo Civico · the three walls and their verses","https://museocivico.comune.siena.it/sale/sala-della-pace"],["Commons · photograph and description","https://commons.wikimedia.org/wiki/File:Ambrogio_Lorenzetti_020.jpg"]],0)
 add("Early Italy","5_2","Who is doing the washing up?","5_9",["c. 1320 · approximate","Fresco · south transept vault","Lower Church of San Francesco, Assisi","The meal and the adjoining service space occupy one scene in the Passion cycle. A modern rectangular photograph includes only part of the painted setting."],[["Web Gallery of Art · supper on the vault","https://www.wga.hu/html_m/l/lorenzet/pietro/1/1vault/2lastsu.html"],["Web Gallery of Art · the kitchen","https://www.wga.hu/html_m/l/lorenzet/pietro/1/1vault/2lastsu1.html"]],0)
 add("Early Italy","5_4","The nail that has to come out last","2_7",["c. 1320 · approximate","Fresco · south transept arch","Lower Church of San Francesco, Assisi","The Deposition occupies a different part of the painted architecture from the Last Supper. The upper left curve belongs to the setting."],[["Web Gallery of Art · colour and the Deposition","https://www.wga.hu/html/l/lorenzet/pietro/1/3arch/3deposit.html"],["Web Gallery of Art · supper on the vault","https://www.wga.hu/html_m/l/lorenzet/pietro/1/1vault/2lastsu.html"]],0)
 add("Early Italy","5_8","What did the bishop order in April?","5_9",["Commissioned 17 April 1320","Painted and gilded wooden polyptych","Pieve di Santa Maria, Arezzo · national catalogue 0900222559","Bishop Guido Tarlati commissioned the work from Pietro Lorenzetti. The date records an agreement. The catalogue allows a further two or three years for execution."],[["Italian national catalogue · contract and reinstatement","https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900222559"]],0)
 W['6_15'].title='David with two angels'
 add("Champmol","6_10","The front of a hexagon","6_16",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","Zechariah stands between two shafts. Jeremiah appears in profile on the left. Nash places the lost cross on a different axis. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["La Chartreuse · site and six prophets","https://www.ch-lachartreuse-dijon-cotedor.fr/patrimoine-culture/puits-de-moise/"],["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"],["Smarthistory · moving view of the monument","https://smarthistory.org/claus-sluter-the-well-of-moses"]],0)
 add("Champmol","6_16","A reader who has lost his spectacles","6_10",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","Jeremiah holds a book. His metal spectacles are lost. See Nash, note 85, for the evidence. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"],["La Chartreuse · site and six prophets","https://www.ch-lachartreuse-dijon-cotedor.fr/patrimoine-culture/puits-de-moise/"]],1)
 add("Champmol","6_11","A king who counts his bones","6_15",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","David’s scroll quotes Psalm 21 in the Vulgate, usually numbered 22 in English Bibles. The quotation was read in relation to the Crucifixion above. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"],["La Chartreuse · site and six prophets","https://www.ch-lachartreuse-dijon-cotedor.fr/patrimoine-culture/puits-de-moise/"]],1)
 add("Champmol","6_15","Two angels make a frame","6_11",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","The photograph isolates David between angels on adjacent capitals. Each angel also belongs to a neighbouring view. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["Commons · David with two angels","https://commons.wikimedia.org/wiki/File:Dijon_-_Puits_de_Mo%C3%AFse_-_04-edit.jpg"],["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"]],1)
 add("Champmol","6_12","Does Daniel have Isaiah’s attention?","6_13",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","Daniel at left and Isaiah at right flank an angel. Compare figure 2 in Nash for another view of the same pairing. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"],["La Chartreuse · site and six prophets","https://www.ch-lachartreuse-dijon-cotedor.fr/patrimoine-culture/puits-de-moise/"]],1)
 add("Champmol","6_13","Under the brim of Daniel’s hat","6_16",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","Detail of Daniel at the left of the paired view. The lower angle accentuates the shadows of his headdress. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["Commons · detail of Daniel","https://commons.wikimedia.org/wiki/File:Dijon_-_Puits_de_Mo%C3%AFse_-_05-edit.jpg"],["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"]],1)
 add("Champmol","6_14","A sleeve put to a second use","6_10",["1395–1406 · workshop campaign","Painted and gilded limestone · detail","Chartreuse de Champmol, Dijon","The angel can be located immediately above the reader and Zechariah in the wider view. The apparatus of mourning once extended to a cross above. Sluter and workshop, including Claus de Werve, with painting associated with Jean Malouel."],[["Smarthistory · moving view of the monument","https://smarthistory.org/claus-sluter-the-well-of-moses"],["Susie Nash · The Great Cross at Champmol, The Burlington Magazine, 2024","https://pure.courtauld.ac.uk/ws/portalfiles/portal/74141771/Nash_Burlington_166_October_2024.pdf"]],1)
 add("Florence","7_4","Could the angel be a second too late?","8_8",["1401–02","Partly gilded bronze · 45 × 38 cm or 53.3 × 43.2 cm (sources differ)","Museo Nazionale del Bargello, Florence","Brunelleschi’s trial relief for the Calimala competition. Both surviving competitors had to work inside the same quatrefoil format."],[["Smarthistory · the trial panels in the Bargello","https://smarthistory.org/filippo-brunelleschi-and-lorenzo-ghiberti-sacrifice-of-isaac/"],["Opera del Duomo · North Door, 1403–24","https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero"],["Zanichelli · the two bronzes illustrated together, p. 17, figs 15.23–24 (Italian)","https://staticmy.zanichelli.it/catalogo/assets/9788808840202_04_CAP.pdf#page=17"],["Genesis 22 · the wood and the journey, verses 3–10","https://bible.usccb.org/bible/genesis/22"]],1)
 add("Florence","8_8","A command can travel through empty air","7_4",["1401–02","Partly gilded bronze · 45 × 38 cm or 53.3 × 43.2 cm (sources differ)","Museo Nazionale del Bargello, Florence","Ghiberti’s trial for the Baptistery doors. The eventual cycle told a different set of stories. The later Abraham relief belongs to a second commission."],[["Smarthistory · the trial panels in the Bargello","https://smarthistory.org/filippo-brunelleschi-and-lorenzo-ghiberti-sacrifice-of-isaac/"],["Opera del Duomo · North Door, 1403–24","https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero"],["Zanichelli · the two bronzes illustrated together, p. 17, figs 15.23–24 (Italian)","https://staticmy.zanichelli.it/catalogo/assets/9788808840202_04_CAP.pdf#page=17"],["Lorenzo Ghiberti · Commentarii, II, §19, pp. 45–46, Schlosser edition (Italian)","https://resources.warburg.sas.ac.uk/pdf/cnh955b2403138.pdf#page=61"]],1)
 add("Florence","8_7","The length of a blow","8_8",["1403–24 · North Door campaign","Partly gilded bronze · quatrefoil relief","Florence Baptistery · original North Door in the Museo dell’Opera del Duomo","The Flagellation belongs to the life of Christ on Ghiberti’s first set of doors. The source photograph records a particular surface and lighting condition."],[["Opera del Duomo · North Door, 1403–24","https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8623/lorenzo-ghiberti-porta-nord-del-battistero"],["Commons · image history and credit","https://commons.wikimedia.org/wiki/File:15_Flagellazione.jpg"],["Opera di Santa Maria del Fiore · Flagellation, position on the door and the four attendants (Italian)","https://catalogo.duomo.firenze.it/operedarte/4323"],["Dizionario Biografico · proposed casting sequence and the 1423 decision to gild","https://www.treccani.it/enciclopedia/lorenzo-ghiberti_%28Dizionario-Biografico%29/"]],1)
 add("Florence","8_4","Where do you put the second Adam?","8_5",["1425–52 · original commission","Gilded bronze original · replica photographed","East entrance, Florence Baptistery · original in the Museo dell’Opera del Duomo","The photographed copy preserves the arrangement of the first narrative field. Use the museum record for the original surface."],[["Opera del Duomo · the ten panels of the Gates of Paradise","https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8622/lorenzo-ghiberti-porta-del-paradiso"],["Commons · identification of the Baptistery replica","https://commons.wikimedia.org/wiki/File:AdamEveGhiberti.jpg"]],1)
 add("Florence","8_5","Abraham before he was a father to Isaac","8_8",["1425–52 · Gates of Paradise","Gilded bronze · square narrative field","Museo dell’Opera del Duomo, Florence · east doors","The meeting with three visitors and the sacrifice belong to different chapters of Genesis. The oblique photograph catches reflections across the relief."],[["Opera del Duomo · the ten panels of the Gates of Paradise","https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-del-paradiso/8622/lorenzo-ghiberti-porta-del-paradiso"],["Commons · Sailko’s oblique photograph","https://commons.wikimedia.org/wiki/File:Abraham_%28Gates_of_Paradise%29_01.JPG"],["Smarthistory · the trial panels in the Bargello","https://smarthistory.org/filippo-brunelleschi-and-lorenzo-ghiberti-sacrifice-of-isaac/"],["Opera di Santa Maria del Fiore · Stories of Abraham, the servants and the arrest of the knife (Italian)","https://catalogo.duomo.firenze.it/operedarte/1324"],["Benjamin Ives Gilman · Boston Museum of Fine Arts manual of casts, p. 38","https://upload.wikimedia.org/wikipedia/commons/1/1e/Manual_of_Italian_Renaissance_sculpture_as_illustrated_in_the_collection_of_casts_at_the_Museum_of_Fine_Arts%2C_Boston_%28IA_manualofitalianr00gilh%29.pdf#page=60"]],1)
 add("Florence","7_1","Counting ribs from the wrong building","7_6",["1420–36 · construction of the cupola","Double masonry shell · internal diameter 45.5 m","Cathedral of Santa Maria del Fiore, Florence","The photograph looks across the city from Palazzo Vecchio. The dates refer to the cupola. The lantern and the view around it have their own histories."],[["Opera di Santa Maria del Fiore · dome, ribs and stairway","https://duomo.firenze.it/en/40/dome"]],1)
 add("Florence","7_6","The years before the babies appeared","7_1",["Begun 1419 · admissions from 1445 · roundels 1487","Stone and plaster arcade · glazed terracotta roundels","Ospedale degli Innocenti, Piazza della Santissima Annunziata, Florence","The long arcade across the square belongs to the hospital. The view also includes a second arcade on the left. Separate the buildings before counting bays."],[["Istituto degli Innocenti · foundation and first admissions","https://www.istitutodeglinnocenti.it/it/chi-siamo/storia"],["Museo degli Innocenti · the loggia and roundels","https://www.museodeglinnocenti.it/museo/percorsi-espositivi/architettura/"],["Museo degli Innocenti · the room of tokens, p. 48","https://www.museodeglinnocenti.it/wp-content/uploads/2025/05/guide-per-la-visita-easy-to-read.pdf#page=48"]],1)
 add("Florence","9_8","The elbow that survived a change of address","9_1",["1408–09 · installed in Palazzo Vecchio by 1416","White Carrara marble","Museo Nazionale del Bargello, Florence · national catalogue 0900287035","Designed for the cathedral project. The sculpture acquired a civic setting in the Sala dei Gigli. Its later journey to the Uffizi came in 1781."],[["Italian national catalogue · marble David, 0900287035","https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900287035"],["Italian national catalogue · the intended companion","https://www.catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900289682"],["Victoria and Albert Museum · the Davids and the palace","https://www.vam.ac.uk/articles/donatellos-david"]],1)
 add("Florence","9_1","What is a shepherd to do with a sword this size?","9_8",null,[["Victoria and Albert Museum · the Davids and the palace","https://www.vam.ac.uk/articles/donatellos-david"],["Smarthistory · bronze David and the date problem","https://smarthistory.org/donatello-david/"]],1)
 add("Florence","10_1","An autograph in somebody else’s book","5_8",["Dated 23 April 1422","Tempera and gold on panel · triptych","Museo Masaccio d’Arte Sacra, Cascia di Reggello","From San Giovenale. The date at the bottom and the writing in a saint’s book supply different kinds of evidence for the attribution."],[["Museo Masaccio · figures, inscription and handwriting","https://www.museomasaccio.it/en/the-triptych/"]],1)
 add("Florence","10_3","A shadow long enough to stand in","10_7",["c. 1420s","Fresco · scenes from the life of Peter","Brancacci Chapel, Santa Maria del Carmine, Florence","The tax episode comes from Matthew 17:24–27. The wall is part of a commission shared by Masaccio and Masolino for Felice Brancacci."],[["Smarthistory · Tribute Money and Expulsion","https://smarthistory.org/masaccio-the-tribute-money-in-the-brancacci-chapel/"],["MUS.E · Brancacci commission","https://musefirenze.it/en/museum/cappella-brancacci/"]],1)
 add("Florence","10_7","A widow’s commission and the disappearance of a masterpiece","10_3",null,[["Santa Maria Novella · the altar and the skeleton","https://www.smn.it/en/artworks/masaccios-holy-trinity/"],["The Art Bulletin · observations on the Trinity, 1963","https://www.tandfonline.com/doi/abs/10.1080/00043079.1963.10789004"],["Francesca Interguglielmi · Masaccio’s Trinity, Finestre sull’Arte, 5 May 2023","https://www.finestresullarte.info/en/works-and-artists/a-new-painting-masaccio-s-trinity"]],1)
 add("Florence","10_5","Two departures through the same gate","8_4",["c. 1424–27 · fresco","Fresco · composite of two photographic states","Brancacci Chapel, Santa Maria del Carmine, Florence","The illustration juxtaposes the same painting before and after restoration. The couple leaves Eden once. The modern comparison doubles both figures."],[["Commons · composite reproduction","https://commons.wikimedia.org/wiki/File:Masaccio-TheExpulsionOfAdamAndEveFromEden-Restoration.jpg"],["Smarthistory · Masaccio’s Expulsion","https://smarthistory.org/masaccio-expulsion-of-adam-and-eve-from-eden/"],["Smarthistory · Tribute Money and Expulsion","https://smarthistory.org/masaccio-the-tribute-money-in-the-brancacci-chapel/"],["MUS.E Firenze · Brancacci Chapel and its commission","https://musefirenze.it/en/museum/cappella-brancacci/"]],2)
 add("Fra Angelico","11_1","Who was supposed to say the next words?","11_8",["Mid-15th century · dating disputed","Fresco · 230 × 321 cm","San Marco, Florence · upper north corridor","The corridor painting is distinct from the Annunciation in cell 3. The staircase by which visitors now arrive may postdate the painting."],[["Museo di San Marco · stair, access and viewpoint, Italian PDF","https://museodisanmarco.blog/wp-content/uploads/2017/12/assaggio-salve-mater.pdf#page=13"],["Web Gallery of Art · northern corridor fresco","https://www.wga.hu/html/a/angelico/09/corridor/annunci.html"]],2)
 add("Fra Angelico","11_8","Two people who missed the climb","11_1",["c. 1440–42","Fresco · 181 × 152 cm","San Marco, Florence · cell 6","Three apostles, the heads of Moses and Elijah, the Virgin and Saint Dominic attend the Transfiguration. The image brings together distinct moments in religious history."],[["Web Gallery of Art · cell 6, figures and dimensions","https://www.wga.hu/html_m/a/angelico/09/cells/06_trans.html"]],2)
 add("Fra Angelico","11_2","A picture left on the floor","11_14",["c. 1438–40 · central panel","Tempera and gold on wood","Museo di San Marco, Florence","Made for the high altar of San Marco. The photograph shows the main field. Smaller scenes from the lives of Cosmas and Damian formed part of a larger ensemble."],[["Web Gallery of Art · high altar commission","https://www.wga.hu/html/a/angelico/07/altar_sm.html"],["Palazzo Strozzi · exhibition checklist, p. 28","https://www.palazzostrozzi.org/wp-content/uploads/2024/05/BA_Press-Kit_Fra-Angelico_DEF_ENG.pdf#page=28"],["Palazzo Strozzi · the evidence for two scenes facing sideways","https://www.palazzostrozzi.org/approfondimento/angelico-pala-san-marco/"]],2)
 add("Fra Angelico","11_14","Two men with books at the edge of a room","11_2",null,[["Ashmolean · Early Italian Art, WA1850.5","https://www.ashmolean.org/early-italian-art-gallery"]],2)
 add("Fra Angelico","11_13","A painter inherits three arches","5_4",["Early 1430s · San Marco gives 1432 for completion","Tempera and gold on panel · Strozzi altarpiece","Museo di San Marco, Florence","For the sacristy of Santa Trinita. Lorenzo Monaco began the commission. The main field here shows Fra Angelico’s solution within the earlier frame."],[["Museo di San Marco · the Strozzi chapel and frame","https://museodisanmarco.blog/2015/07/14/la-deposizione-strozzi-al-museo-nazionale-di-radio3/"],["Web Gallery of Art · Lorenzo Monaco and Fra Angelico","https://www.wga.hu/html_m/a/angelico/08/1trinita.html"]],2)
 add("Fra Angelico","11_9","What can be given away in a private chapel?","11_2",["Late 1440s · chapel payments in 1448","Fresco · detail, lower register of the north wall","Cappella Niccolina, Apostolic Palace, Vatican City","The gallery image isolates the distribution of alms. The adjoining scene shows Sixtus entrusting Lawrence with church treasure."],[["Vatican Museums · the chapel and payments","https://www.museivaticani.va/content/museivaticani-mobile/en/collezioni/musei/cappella-niccolina.html"],["Web Gallery of Art · north wall and neighbouring episode","https://www.wga.hu/html/a/angelico/10/2north/index.html"]],2)
 add("Bruges, Brussels and Beaune","12_3","Who is speaking at the edge of the panel?","12_0",null,[["Musea Brugge · Margareta and the frame","https://www.museabrugge.be/en/collection/work/id/0000_GRO0162_I"],["National Gallery · Portrait of a Man (Self Portrait?), NG222","https://www.nationalgallery.org.uk/paintings/jan-van-eyck-portrait-of-a-man-self-portrait"]],2)
 add("Bruges, Brussels and Beaune","12_4","Which way does a reply travel?","11_1",["c. 1434–36","Oil on canvas, transferred from panel · painted surface 90.2 × 34.1 cm","National Gallery of Art, Washington","Jan van Eyck. Dimensions refer to the painted area. The present support is the result of a transfer."],[["National Gallery of Art · The Annunciation","https://www.nga.gov/artworks/46-annunciation"],["National Gallery of Art · the signs on the floor","https://www.nga.gov/stories/articles/stories-and-symbols-jan-van-eycks-annunciation"]],2)
 add("Bruges, Brussels and Beaune","13_4","A hospital with two calendars","12_2",["c. 1443–51","Painted wooden panels · open arrangement","Hôtel-Dieu, Hospices Civils de Beaune","Rogier van der Weyden. The reverse faces are now displayed separately. This view brings together the scenes formerly revealed on Sundays and feast days."],[["Hospices Civils de Beaune · Hôtel-Dieu guide, polyptych (PDF)","https://musee.hospices-de-beaune.com/sites/musee/files/2026-01/Hotel-Dieu%20des%20Hospices%20Civils%20de%20Beaune%20_%20Livret-2026%20_%20Un%20hopital%20en%20MOUVEMENT-S_web_0.pdf#page=16"]],2)
 add("Bruges, Brussels and Beaune","13_6","A face that could travel","13_1",["1440–45 · KMSKA dating","Oil on panel · triptych","Royal Museum of Fine Arts Antwerp · KMSKA","Rogier van der Weyden and workshop. Conservation has allowed a distinction between the central painting and contributions on the wings."],[["KMSKA · Seven Sacraments, workshop and conservation","https://kmska.be/en/masterpiece/the-seven-sacraments"]],2)
 add("Piero della Francesca","14_4","How much church is missing?","13_6",["1472–74 · Brera dating","Tempera on panel · 251 × 172 cm","Pinacoteca di Brera, Milan · 180","Also known as the San Bernardino Altarpiece. The surviving panel is smaller than the composition initially planned. The first destination remains uncertain."],[["Pinacoteca di Brera · The Montefeltro Altarpiece","https://pinacotecabrera.org/en/collezioni/collezione-on-line/madonna-and-child-with-saints-angels-and-federico-da-montefeltro-san-bernardino-altarpiece/"]],2)
 add("Piero della Francesca","14_9","Two openings in a tent","14_4",["c. 1450–65 · Monterchi dating","Detached fresco","Musei di Monterchi · Madonna del Parto","Painted for Santa Maria di Momentana. The present outline records the survival of a painted surface through alterations to the building and detachment."],[["Musei di Monterchi · The fresco and its conservation","https://www.madonnadelparto.it/opera/"]],2)
 add("Piero della Francesca","14_1","The one person awake","14_9",["After 1458, before 1474 · national catalogue range","Wall painting on plaster","Museo Civico, Sansepolcro · Sala dei Conservatori","The Italian catalogue records a transfer with the supporting masonry. Its suggested date for the move is tentative. This photograph cuts into the surrounding architecture."],[["Italian national catalogue · Sansepolcro 0900430241","https://www.catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900430241"],["Visit Tuscany · The civic palace and its museum","https://www.visittuscany.com/en/attractions/sansepolcro-civic-museum/"]],2)
 add("Paolo Uccello","15_1","A horse on a ledge","14_1",["1436","Fresco transferred to canvas","Santa Maria del Fiore, Florence","Commemorative image of Sir John Hawkwood, known in Italy as Giovanni Acuto. Painted decades after his death in 1394."],[["Opera di Santa Maria del Fiore · Giovanni Acuto","https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/ingresso-storico/9125/paolo-uccello-monumento-equestre-a-giovanni-acuto-1436"],["Web Gallery of Art · Cathedral commissions in Florence","https://www.wga.hu/html/u/uccello/3florenc/index.html"]],2)
 add("Paolo Uccello","15_4","The few seconds before impact","15_6",null,[["National Gallery · San Romano, NG583","https://www.nationalgallery.org.uk/paintings/paolo-uccello-the-battle-of-san-romano"],["Uffizi · The unhorsing of Bernardino","https://www.uffizi.it/en/artworks/battle-of-san-romano"],["Louvre · Micheletto Attendolo","https://collections.louvre.fr/ark%3A/53355/cl010065339"]],2)
 add("Paolo Uccello","15_6","How to turn a cavalry formation","15_1",["Dating disputed","Wood panel, possibly tempera · 182 × 317 cm","Musée du Louvre, Paris","Micheletto Attendolo da Cotignola at San Romano. The Louvre dates the panel to 1450–75 in its catalogue, yet its provenance begins around 1438. London dates its companion to c. 1438–40. The battle was in 1432."],[["Louvre · Micheletto Attendolo","https://collections.louvre.fr/ark%3A/53355/cl010065339"],["National Gallery · San Romano, NG583","https://www.nationalgallery.org.uk/paintings/paolo-uccello-the-battle-of-san-romano"],["Uffizi · The unhorsing of Bernardino","https://www.uffizi.it/en/artworks/battle-of-san-romano"]],2)
 add("Paolo Uccello","15_7","A pursuit without a finish line","15_4",null,[["Ashmolean · The Hunt in the Forest","https://ashmolean.org/hunt-forest"],["National Gallery · San Romano, NG583","https://www.nationalgallery.org.uk/paintings/paolo-uccello-the-battle-of-san-romano"]],2)
 add("Memling and Hugo van der Goes","19_1","What happens to the clothes at the gate?","13_4",["1467–73","Tempera and oil on oak · triptych","National Museum in Gdańsk","Hans Memling, unsigned. Open view. Angelo Tani and Caterina Tanagli appear on the outer faces. This photograph includes the division between the three panels."],[["National Museum in Gdańsk · The triptych and its construction","https://sadostateczny.mng.gda.pl/en"],["National Museum in Gdańsk · The seizure of the San Matteo","https://www.sadostateczny.mng.gda.pl/en/the-history-of-the-painting"]],3)
 add("Memling and Hugo van der Goes","19_4","The woman who can see round corners","19_8",["c. 1470–71","Oil on oak · 56.7 × 92.2 cm","Galleria Sabauda, Musei Reali, Turin","Hans Memling. Tommaso Portinari and Maria Baroncelli kneel at opposite ends. See Hanna Vorholt, plate 6, for the picture in a study of imagined visits to Jerusalem."],[["Hanna Vorholt · Looking beyond Jerusalem, Art History (PDF)","https://eprints.whiterose.ac.uk/id/eprint/204446/1/Art_History_2023_Vorholt_Looking_Beyond_Jerusalem_A_Fifteenth_Century_Exercise_in_Image_Comparison.pdf#page=11"],["Web Gallery of Art · Passion of Christ, Turin","https://www.wga.hu/html_m/m/memling/1early2/04passi.html"]],3)
 add("Memling and Hugo van der Goes","20_4","Children who have to look past a frame","19_4",null,[["Uffizi · The Nativity in the collections, see Hugo van der Goes","https://www.uffizi.it/en/online-exhibitions/nativity-2018"],["Uffizi · A guide to the flowers, sheet 7 (PDF)","https://pdf.uffizi.it/1777886739815-raccogliamo-i-fiori-agli-uffizi_15-schede-ita_eng.pdf#page=10"],["Uffizi · Margherita, born in 1471, and the triptych’s journey","https://www.uffizi.it/en/online-exhibitions/portinari-triptych"]],3)
 add("Memling and Hugo van der Goes","20_5","Where the stems disappear","20_4",["c. 1476–78","Oil on panel · detail of the centre of the Portinari Triptych","Gallerie degli Uffizi, Florence","The Uffizi flower guide dates the triptych to about 1476–78. This detail shows the ceramic vessel and glass together. Check the spacing of the grain, flowers and infant in the complete panel."],[["Uffizi · A guide to the flowers, sheet 7 (PDF)","https://pdf.uffizi.it/1777886739815-raccogliamo-i-fiori-agli-uffizi_15-schede-ita_eng.pdf#page=10"],["Uffizi · The Nativity in the collections, see Hugo van der Goes","https://www.uffizi.it/en/online-exhibitions/nativity-2018"]],3)
 add("Memling and Hugo van der Goes","20_2","The place at the foot of the bed","13_1",null,[["Musea Brugge · Death of the Virgin, 2018–22 treatment","https://collectie.museabrugge.be/en/collection/work/id/0000_gro0204_i"],["Musea Brugge · Conservation research","https://www.museabrugge.be/en/collection/research/de-dood-van-maria-hugo-van-der-goes2"]],3)
 add("Memling and Hugo van der Goes","20_1","A precious gift on a rough stone","14_4",["c. 1470–75","Painting on wood · surviving centre","Gemäldegalerie, Staatliche Museen zu Berlin","Also called the Monforte Altarpiece. Both wings and an upper extension are missing. The name records a former location in Spain."],[["Staatliche Museen zu Berlin · Monforte Altarpiece, object record","https://search.smb.museum/object/obj-869595"],["Gemäldegalerie Berlin · Reconstructing the Monforte Altarpiece","https://www.smb.museum/en/events/detail/hugo-van-der-goes-ergaenzen-2023-06-22-180000-136798/"]],3)
 add("Mantegna","16_1","The man on the wrong side of the plinth","15_1",["Last quarter of the 15th century","Tempera on canvas","Musée du Louvre, Paris","The Aigueperse Saint Sebastian. Distinguish this canvas by the two heads below the saint. The Louvre treats its association with a Gonzaga marriage as probable."],[["Louvre · Saint Sébastien, Aigueperse provenance","https://collections.louvre.fr/en/ark%3A/53355/cl010064796"]],3)
 add("Mantegna","16_2","How long before they get here?","19_4",["About 1455–56","Egg tempera on wood · 62.9 × 80 cm","National Gallery, London · NG1417","Distinct from the San Zeno predella and from Giovanni Bellini’s treatment of the same episode. Mantegna’s signature is on the rock."],[["National Gallery · Agony in the Garden, NG1417","https://www.nationalgallery.org.uk/paintings/andrea-mantegna-the-agony-in-the-garden"]],3)
 add("Mantegna","16_5","Who holds the horse?","15_7",["1465–74 · dates of the room","Wall painting · fresco and tempera in the room","Camera Picta, Castello di San Giorgio, Mantua","Detail with attendants, horse and dogs in the Gonzaga apartment, also known as the Camera degli Sposi. The reference photograph taken in 1961 is a separate record."],[["Lombardia Beni Culturali · The grooms, horse and dogs, 1961 photograph","https://www.lombardiabeniculturali.it/fotografie/schede/IMM-2s030-0000556/"],["Fondazione Zeri · Attendants with horse and dogs","https://catalogo.fondazionezeri.unibo.it/entry/work/29051/Mantegna%20Andrea%2C%20Famigli%20con%20cavallo%20e%20cani"]],3)
 add("Mantegna","16_7","The morning after, already here","15_6",["c. 1470–75 · design","Engraving · reproduction of a printed impression","Bacchanal with a Wine Vat · comparative records in Lombardy and New York","The sheet photographed here has no verified inventory number in this catalogue. The Met describes its own example as a late, reworked impression."],[["Lombardia Beni Culturali · Bacchanal, another impression","https://www.lombardiabeniculturali.it/stampe/schede/F0130-00014/"],["Metropolitan Museum · A late, reworked impression","https://www.metmuseum.org/art/collection/search/372987"]],3)
 add("Mantegna","16_8","The distance from a foot to a face","13_1",["c. 1483 · Brera dating","Tempera on canvas · 68 × 81 cm","Pinacoteca di Brera, Milan","Christ Dead in the Tomb with Three Mourners. The identification with a work recorded in the painter’s studio is a hypothesis."],[["Pinacoteca di Brera · The Dead Christ and its provenance","https://pinacotecabrera.org/en/collezioni/collezione-on-line/lamentation-over-the-dead-christ/"]],3)
 add("Botticelli","17_14","Can a noise travel the width of a room?","15_7",null,[["National Gallery · Venus and Mars, NG915","https://www.nationalgallery.org.uk/paintings/sandro-botticelli-venus-and-mars"],["National Gallery · The wasps and the Vespucci hypothesis","https://www.nationalgallery.org.uk/stories/a-creepy-crawl-through-the-collection"]],3)
 add("Botticelli","17_18","The last square of empty floor","12_4",["1489–90","Tempera on wood","Gallerie degli Uffizi, Florence","Cestello Annunciation. The photograph excludes the painted lower frame with the patron’s devices and Christ in pity. Consult the Uffizi record for the commission and surround."],[["Uffizi · Cestello Annunciation","https://www.uffizi.it/en/artworks/annunciation-d9604d56-89bb-414c-ba3c-fd71f4d28eec"]],3)
 add("Botticelli","17_5","Two people near the back who want your attention","20_1",["1470–75 · Uffizi dating","Tempera grassa on wood","Gallerie degli Uffizi, Florence","Adoration of the Magi for Gaspare di Zanobi del Lama at Santa Maria Novella. The familiar Medici identifications depend in part on Vasari’s later testimony."],[["Uffizi · Adoration of the Magi, Del Lama chapel","https://www.uffizi.it/en/artworks/boticelli-adoration-lami"]],3)
 add("Botticelli","17_12","Is it possible to read a garden backwards?","17_18",null,[["Uffizi · Spring","https://www.uffizi.it/en/artworks/botticelli-spring"],["Ovid · Fasti V, lines 195 onwards, translated by A. S. Kline","https://www.poetryintranslation.com/PITBR/Latin/OvidFastiBkFive.php"]],3)
 add("Botticelli","17_13","A goddess with nowhere to put her foot","17_12",null,[["Uffizi · The Birth of Venus","https://www.uffizi.it/en/artworks/birth-of-venus"],["Uffizi · Spring","https://www.uffizi.it/en/artworks/botticelli-spring"]],3)
 add("Giovanni Bellini","18_3","A banner without a flag","14_1",["c. 1500","Tempera, oil and gold on panel · 59 × 47 cm","Kimbell Art Museum, Fort Worth · AP 1967.07","Christ Blessing. The museum identifies the staff as belonging to the banner of the Resurrection. Its cloth is outside the painting."],[["Kimbell Art Museum · Christ Blessing","https://kimbellart.org/collection/ap-196707"]],3)
 add("Giovanni Bellini","18_8","Where has the light come from?","16_2",["c. 1475–80","Oil on panel · 124.6 × 142 cm","The Frick Collection, New York","Saint Francis in the Desert. The association with the stigmata and the precise moment represented are separate questions."],[["Frick Collection · History of Saint Francis","https://www.frick.org/blogs/curatorial/mapping_provenance_bellinis_st_francis_desert"],["Frick Collection · Technical examination of Saint Francis","https://www.frick.org/exhibitions/past/2011/bellini"]],3)
 add("Giovanni Bellini","18_10","The person on the far side of the rail","14_4",["c. 1490–1500","Oil on wood","Gallerie degli Uffizi, Florence","Holy Allegory is a descriptive title. The Uffizi offers identifications for individual figures but leaves the programme open."],[["Uffizi · Holy Allegory","https://www.uffizi.it/en/artworks/holy-allegory"]],4)
 add("Giovanni Bellini","18_11","A book just inside the shade","18_8",["c. 1480–90 · Ashmolean dating","Tempera and possibly oil on panel","Ashmolean Museum, Oxford · WA1899.CDEF.P1","Saint Jerome reading in a Landscape. The photograph includes the gilded frame. The museum’s gallery page also reproduces a detail. Compare the boundaries of the two views."],[["Ashmolean · Italian Renaissance Gallery","https://www.ashmolean.org/italian-renaissance-gallery"]],4)
 add("Bruges, Brussels and Beaune","12_1","The look that left the room","12_3",null,[["National Gallery · The Arnolfini Portrait, NG186","https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait"],["Billinge and Campbell · Infrared reflectograms (PDF)","https://www.nationalgallery.org.uk/media/15730/billinge_campbell1995.pdf#page=3"],["Lorne Campbell · NG186, technical examination and figs. 12–13","https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait"]],4)
 add("Bruges, Brussels and Beaune","12_10","An entrance the size of an eye","48_1",null,[["National Gallery · The Arnolfini Portrait, NG186","https://www.nationalgallery.org.uk/paintings/jan-van-eyck-the-arnolfini-portrait"],["Lorne Campbell · NG186, catalogue and technical notes","https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait"]],4)
 add("Bruges, Brussels and Beaune","12_2","What survived a decision to stop?","19_1",["1432 · open arrangement","Oil on wooden panels · lower left includes a replacement","Saint Bavo’s Cathedral, Ghent","Hubert and Jan van Eyck. The stolen Just Judges at lower left are represented in the cathedral by Jef Van der Veken’s 1945 copy. Use dated technical photographs for the treatment of the Lamb."],[["KIK-IRPA · Imaging the Lamb and deciding what to retain (PDF)","https://www.kikirpa.be/files/Pers/Dossier-Het-Lam-Gods/2020.07.29-Lamb-of-God-Chemical-Imaging.pdf#page=1"],["KIK-IRPA · The lower register and replacement Judges (PDF)","https://www.kikirpa.be/files/Pers/Dossier-Het-Lam-Gods/2019.12.17-Restoration-Ghent-Altarpiece-Phase-2.pdf#page=16"]],4)
 add("Bruges, Brussels and Beaune","13_1","The hand nobody has caught","16_8",["About 1435–40 (CODART)","Oil on oak · 204.5 × 261.5 cm in the collection record","Museo Nacional del Prado, Madrid · P002825","Made for the Leuven crossbowmen’s chapel. Mary of Hungary acquired it for Binche. It later went to Spain and is recorded at El Escorial in 1574. The dimensions in the 1983 technical study differ from the catalogue figures."],[["J. R. J. van Asperen de Boer, R. Van Schoute, M. C. Garrido and J. M. Cabrera · Prado technical study, 1983 (Spanish PDF, access may vary)","https://boletin.museodelprado.es/index.php/bmp/en/article/download/1215/1215/1215#page=2"],["Smarthistory · The Descent from the Cross, film and transcript","https://smarthistory.org/rogier-van-der-weyden-deposition/"],["Stephan Kemperdick · CODART Canon, the commission and the painted shrine","https://canon.codart.nl/artwork/descent-from-the-cross/"],["American Friends of the Prado · Dimensions and provenance","https://www.afpradomuseum.org/descent-van-der-weyden"],["Museo Nacional del Prado · P002825","https://www.museodelprado.es/en/the-collection/art-work/the-descent-from-the-cross/856d822a-dd22-4425-bebd-920a1d416aa7"]],4)
 add("Bosch","21_1","A landscape you could hold in one hand","18_11",["c. 1505–15","Pen and brown ink · 141 × 197 mm","Museum Boijmans Van Beuningen, Rotterdam","The Owls’ Nest. The museum catalogues a drawing complete in itself. The brown framing lines belong to the sheet."],[["Museum Boijmans Van Beuningen · The Owls’ Nest","https://www.boijmans.nl/en/collection/artworks/90713/the-owls-nest"]],4)
 add("Bosch","21_4","The saint’s second appearance","19_4",["Around 1500 · chronology disputed","Oil on wooden panels · triptych, open","Museu Nacional de Arte Antiga, Lisbon","The Lisbon museum’s online presentation places it in the 15th century. The Web Gallery of Art gives 1505–06. The view here excludes the two monochrome outer faces."],[["Museu Nacional de Arte Antiga · The Temptations of Saint Anthony","https://artsandculture.google.com/asset/the-temptations-of-st-anthony/EgHPt1SFAb3V9w"],["Web Gallery of Art · Lisbon triptych and separate panels","https://www.wga.hu/html_m/b/bosch/90anthon/"]],4)
 add("Bosch","21_3","The procession that cannot get anywhere","15_7",null,[["Prado · Triptych, catalogue and provenance, archived by Penn State","https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/f/21472/files/2025/04/The-Garden-of-Earthly-Delights-Triptych-The-Collection-Museo-Nacional-del-Prado.html"],["Smarthistory · The Garden of Earthly Delights","https://smarthistory.org/bosch-the-garden-of-earthly-delights"],["Walter S. Gibson · Bosch’s strawberries and the 1593 inventory (PDF)","https://www.uvm.edu/~hag/bosch/gibson-strawberries.pdf#page=3"]],4)
 add("Bosch","21_5","The uses of a perfectly good blade","21_4",null,[["Prado · Triptych, catalogue and provenance, archived by Penn State","https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/f/21472/files/2025/04/The-Garden-of-Earthly-Delights-Triptych-The-Collection-Museo-Nacional-del-Prado.html"],["Smarthistory · The Garden of Earthly Delights","https://smarthistory.org/bosch-the-garden-of-earthly-delights"]],4)
 add("Leonardo","22_6","How much ink does a hill need?","21_1",["5 August 1473 · date inscribed on the front","Drawing on paper · ink and other media on both sides","Gallerie degli Uffizi, Florence · 8P","Landscape. This view shows the front. Infrared examination found additional landscape work on both sides of the sheet. A specific valley cannot be established from a modern filename."],[["Uffizi and Opificio delle Pietre Dure · The two faces of 8P","https://www.uffizi.it/en/news/diagnostic-campaign-first-landescape-leonardo-drawing-8p-opificio-pietre-dure"]],4)
 add("Leonardo","22_4","A stairway before the paint is finished","17_5",["1481–82 · unfinished","Charcoal, ink wash and oil on wood","Gallerie degli Uffizi, Florence","Adoration of the Magi for San Donato in Scopeto. Justin Benttinen’s photograph is a view of the panel in its surviving condition. Differences in colour alone cannot date the individual stages."],[["Uffizi · Adoration of the Magi, contract and restoration","https://www.uffizi.it/en/artworks/leonardo-adoration-of-the-magi"],["Uffizi · the paint beneath Leonardo’s trees","https://www.uffizi.it/news/il-restauro-dell-adorazione-dei-magi-di-leonardo-da-vinci-capire-il-non-finito"]],4)
 add("Leonardo","22_13","Two centres for one man","16_8",["Probably the Milanese period · conventionally c. 1490","Metalpoint, pen and ink with touches of wash on paper","Gallerie dell’Accademia, Venice","Study of human proportions, known as Vitruvian Man. This is a cropped reproduction. The museum leaves the sheet’s precise purpose open."],[["Gallerie dell’Accademia · Proportions of the body, Venice","https://www.gallerieaccademia.it/opera/studio-di-proporzioni-del-corpo-noto-come-uomo-vitruviano/"]],4)
 add("Leonardo","22_100","The man who points in two directions","22_4",null,[["Museo del Cenacolo Vinciano · The Last Supper","https://cenacolovinciano.org/en/museum/the-works/the-last-supper-leonardo-da-vinci-1452-1519/"],["Museo del Cenacolo Vinciano · A seating plan for the apostles","https://cenacolovinciano.org/en/story/a-powerful-theatrical-machine/"]],4)
 add("Bronze in public","23_3","How much pavement does a doubt require?","23_4",["1467–83","Bronze group","Museo di Orsanmichele, Florence","Commissioned for the Mercanzia niche. This photograph shows the bronzes indoors, away from the architectural surround."],[["Louvre · The Mercanzia commission","https://mini-site.louvre.fr/trimestriel/2019/l%C3%A9onard_de_vinciGB/files/assets/common/downloads/publication.pdf?uni=644e289fa9d8f45c544c67470056de02#page=9"],["Bargello Museums · Orsanmichele floor guide","https://bargellomusei.it/wp-content/uploads/2024/01/ORS-brochure-1.pdf#page=9"],["Mary Ann Sullivan · The niche and its bronze shells","https://homepages.bluffton.edu/~sullivanm/orsanmichele/verrocchio.html"]],4)
 add("Bronze in public","23_4","Where the horse puts its weight","23_2",["Commissioned 1480 · in place by 1495 in Treccani’s account","Bronze on a stone pedestal","Campo Santi Giovanni e Paolo, Venice","Andrea del Verrocchio modelled the monument. Alessandro Leopardi cast the bronze and designed and executed the base."],[["Treccani · The equestrian monument","https://www.treccani.it/enciclopedia/il-monumento-equestre_%28Storia-della-civilt%C3%A0-europea-a-cura-di-Umberto-Eco%29/"]],4)
 add("Perugino in three rooms","24_3","The business of looking up","23_3",["1496–1500 for the decoration · wall frescoes often dated 1498–1500","Frescoes · partial view of walls and vault","Sala dell’Udienza, Nobile Collegio del Cambio, Perugia","The photograph includes Fortitude and Temperance above exemplary men of antiquity, the Transfiguration on the adjoining wall and part of the planetary vault."],[["Nobile Collegio del Cambio · The audience chamber","https://www.collegiodelcambio.it/"],["Umbria Tourism · Nobile Collegio","https://www.umbriatourism.it/it/w/nobile-collegio-del-cambio-perugia"],["Web Gallery of Art · Famous Men of Antiquity","https://www.wga.hu/html_m/p/perugino/cambio/3famous.html"]],4)
 add("Perugino in three rooms","24_4","The right to leave things out","24_3",["1503–05","Tempera on canvas · 160 × 191 cm today","Musée du Louvre, Paris","Commissioned for Isabella d’Este’s first studiolo in Mantua. The Louvre records an enlargement along the bottom."],[["Louvre · Combat of Love and Chastity","https://collections.louvre.fr/ark%3A/53355/cl010059230"],["Italian Renaissance Document Site · Programme and contract","https://irds-project.org/doc/1562/"],["IRDS · Discretion over secondary incidents","https://irds-project.org/doc/1562/2434/"]],4)
 add("Perugino in three rooms","24_5","How many hands does it take?","27_2",["About 1493–96","Oil on wood · 168 × 176 cm","Gallerie degli Uffizi, Florence · 1890 no. 8365","Painted for San Giusto alle Mura in Florence. The Uffizi bases its dating on comparison with other Florentine paintings."],[["Uffizi · Pietà, inventory 1890 no. 8365","https://www.uffizi.it/en/artworks/pieta-perugino-uffizi-en"]],5)
 add("Ghirlandaio at table and altar","25_3","A ceiling with two centres","22_100",null,[["Italian Ministry of Culture · Cenacolo di Ognissanti","https://cultura.gov.it/luogo/cenacolo-di-ognissanti"],["Museo del Cenacolo Vinciano · The refectory in Milan","https://cenacolovinciano.org/en/museum/history/"],["Web Gallery of Art · Three Last Suppers","https://www.wga.hu/html/g/ghirland/domenico/4lastsup/"]],5)
 add("Ghirlandaio at table and altar","25_4","The fourth head is a lamb’s","25_7",null,[["Web Gallery of Art · Sassetti panel","https://www.wga.hu/html_m/g/ghirland/domenico/5sassett/shepherd/shepher.html"],["University of Innsbruck · Transcription of the inscriptions","https://explore-research.uibk.ac.at/arts/metapictor/katalogeintrag/ghirlandaio-domenico-anbetung-der-hirten-1485-florenz-santa-trinita-cappella-sassetti/"]],5)
 add("Ghirlandaio at table and altar","25_7","A Roman tomb with a new tenant","20_4",null,[["University of Innsbruck · Transcription of the inscriptions","https://explore-research.uibk.ac.at/arts/metapictor/katalogeintrag/ghirlandaio-domenico-anbetung-der-hirten-1485-florenz-santa-trinita-cappella-sassetti/"],["Web Gallery of Art · Sassetti panel","https://www.wga.hu/html_m/g/ghirland/domenico/5sassett/shepherd/shepher.html"]],5)
 add("Bramante and the spectator","26_3","Room for a tear","24_5",["Probably early 1490s","Oil on panel · 93.7 × 62.5 cm","Pinacoteca di Brera, Milan · deposit from Chiaravalle Abbey","Brera gives the decade in its technical record and proposes an early date within it in the accompanying essay."],[["Pinacoteca di Brera · Christ Tied to the Column","https://pinacotecabrera.org/en/collezioni/collezione-on-line/christ-tied-to-the-column/"]],5)
 add("Bramante and the spectator","26_4","Reading around a corner","24_3",["Commissioned around 1500","Cloister · arcaded lower storey and upper loggia","Santa Maria della Pace, Rome","Commissioned by Cardinal Oliviero Carafa. Distinguish the convent and cloister from the church beside them."],[["Chiostro del Bramante · Architecture and patronage","https://www.chiostrodelbramante.it/la-storia/"],["Turismo Roma · Santa Maria della Pace","https://www.turismoroma.it/en/places/church-santa-maria-della-pace"]],5)
 add("Bramante and the spectator","26_5","A ceremony below ground","26_4",["New basilica begun 1506 · later façade visible","Basilica · exterior view","Saint Peter’s, Vatican City","Julius II’s rebuilding project began under Bramante. The façade filling the photograph is Carlo Maderno’s later work."],[["Fabbrica di San Pietro · The basilica","https://www.basilicasanpietro.va/en/san-pietro/the-basilica"],["Metropolitan Museum · The Building of the Vatican, early designs","https://www.metmuseum.org/met-publications/the-building-of-the-vatican-the-metropolitan-museum-of-art-bulletin-v-40-no-3-winter-1982-83"]],5)
 add("Michelangelo and the seated body","27_4","How a hand comes alive","23_3",["About 1511 · ceiling painted 1508–12","Fresco · central Genesis scene","Sistine Chapel, Vatican City","One of nine narratives from Genesis. The wider ceiling view restores its position in the decorative scheme."],[["Vatican Museums · Creation of Adam","https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta/storie-centrali/creazione-di-adamo.html"],["Vatican Museums · The ceiling programme","https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html"]],5)
 add("Michelangelo and the seated body","27_5","What the reader keeps to herself","27_6",["About 1511","Fresco · approximately 400 × 380 cm","Sistine Chapel, Vatican City","The painted tablet below the seat identifies the Persian Sibyl, one of the seers flanking the central narratives."],[["Vatican Museums · The ceiling programme","https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html"],["Web Gallery of Art · The Persian Sibyl","https://www.wga.hu/html_m/m/michelan/3sistina/4sibyls/07_1si4.html"]],5)
 add("Michelangelo and the seated body","27_6","The most conspicuous man on somebody else’s tomb","26_5",["About 1515 · incorporated into the later wall tomb","Marble","San Pietro in Vincoli, Rome","Moses belongs to the monument of Julius II. The photograph isolates the central seated figure from much of the ensemble."],[["Turismo Roma · Michelangelo and the successive contracts","https://www.turismoroma.it/sites/default/files/1224_michelangelo_ita.pdf#page=26"],["Web Gallery of Art · Moses and its companions","https://www.wga.hu/html_m/m/michelan/1sculptu/giulio_2/moses4.html"]],5)
 add("Raphael beyond the panel","28_4","The second election below the water","27_4",["1517–19","Tapestry · woven in Brussels after Raphael’s design","Vatican Museums · 43867.2.1","Pieter van Aelst’s workshop. The full-size painted cartoon belongs to the Royal Collection and is on loan to the V&A."],[["Vatican Museums · The Miraculous Draught of Fishes","https://www.museivaticani.va/content/dam/museivaticani/pdf/eventi_novita/iniziative/mostre/2024/33_raffaello_pesca_miracolosa_en.pdf#page=1"],["V&A · The story of the Raphael Cartoons","https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons"],["V&A · The full-size design","https://www.vam.ac.uk/articles/the-raphael-cartoons-the-miraculous-draught-of-fishes/"],["V&A · Cutting and reassembling the cartoons","https://media.vam.ac.uk/media/documents/press-releases/2010/june/v%26a-raphaeltapestires.pdf#page=2"]],5)
 add("Raphael beyond the panel","28_6","Who has opened the curtains?","25_7",["1512–13 in Dresden · 1513–14 in the Web Gallery of Art","Oil on canvas","Gemäldegalerie Alte Meister, Dresden","Dresden identifies the intended destination as San Sisto in Piacenza. Distinguish the church from the Sistine Chapel in Rome."],[["Dresden State Art Collections · The new frame","https://www.skd.museum/fileadmin/userfiles/SKD_allgemein/Publikationen/Jahresberichte/SKD-annual-report-2012.pdf#page=7"],["Dresden · The Sistine Madonna in San Sisto","https://guide.skd.museum/document/98986ff2c33aa5173fedb3bf3aaa4bad.pdf#page=11"],["Web Gallery of Art · Alternative dating","https://www.wga.hu/html/r/raphael/5roma/2/03sisti.html"]],5)
 add("Two suppers and a sheet of paper","22_101","A table that runs off the page","25_3",null,[["National Gallery · Milan exhibition guide, cat. 69","https://www.nationalgallery.org.uk/media/15705/exhibition-guide_leonardo-da-vinci.pdf#page=32"],["Royal Collection · A separate Windsor sheet, RCIN 912542","https://www.rct.uk/collection/912542/recto-sketches-for-the-last-supper-and-other-studies-verso-calculations-with-architectural-engineering-and-geometric-sketches"]],5)
 add("Two suppers and a sheet of paper","33_13","The shortest route to the kitchen","22_100",["1592–94","Oil on canvas · 365 × 568 cm","San Giorgio Maggiore, Venice","A view of the sanctuary’s right wall. The picture extends the comparison of refectories to a Venetian church."],[["Smarthistory · Sanctuary and sightlines","https://smarthistory.org/tintoretto-last-supper/"],["Web Gallery of Art · The San Giorgio cycle","https://www.wga.hu/html_m/t/tintoret/5_1580s/3lastsup.html"]],5)
 add("Reading technical images","22_102","Two different senses of an earlier Virgin","22_10",null,[["National Gallery · NG1093","https://www.nationalgallery.org.uk/paintings/leonardo-da-vinci-the-virgin-of-the-rocks"],["Keith and colleagues · Conservation and technique","https://www.nationalgallery.org.uk/media/15698/keith_roy_morrison_schade2011.pdf"],["National Gallery · Infrared and elemental mapping","https://www.nationalgallery.org.uk/exhibitions/past/leonardo-experience-a-masterpiece/unlocking-leonardo"]],5)
 add("Reading technical images","29_12","Reading a radiograph in sections","29_3",["Painting c. 1508 · composite reproduced in 2015","Published composite X-radiograph · figure 2 (2015)","The painting is in the Gallerie dell’Accademia, Venice","Antonio Morassi reported the earlier figure in 1939. The Bavarian Academy’s 2015 publication reproduces the composite radiograph as figure 2, crediting Rapp 1998, p. 63, fig. 35. Open the published figure to inspect the joined exposures. The source plate of the separate legacy scan on Commons remains unverified."],[["Jaynie Anderson · scholarship on Morassi’s radiographs and reconstruction","https://minerva-access.unimelb.edu.au/server/api/core/bitstreams/f4540aa0-23f9-561f-88d3-4766baa0f0f9/content#page=15"],["Gallerie dell’Accademia · La tempesta","https://www.gallerieaccademia.it/opera/la-tempesta/"],["Commons · unverified legacy scan record","https://commons.wikimedia.org/wiki/File%3AX-radiograph_of_The_Tempest_by_Giorgione.jpg"],["Matthias Steinhart · published X-radiograph, p. 9, fig. 2","https://archiv.badw.de/de/041766593/041766593.pdf#page=9"]],5)
 add("Cranach at court and in print","65_9","Two shields hanging by a thread","65_4",null,[["The Met · 1508","https://www.metmuseum.org/art/collection/search/625019"],["Cranach Digital Archive · Berlin impression","https://lucascranach.org/en/DE_SMBKSK_710-2/"]],5)
 add("Cranach at court and in print","65_3","A landscape with one exit","65_9",null,[["The Met · c. 1528","https://www.metmuseum.org/art/collection/search/436037"],["Cranach Digital Archive · Berlin impression","https://lucascranach.org/en/DE_SMBKSK_710-2/"]],5)
 add("Cranach at court and in print","65_4","How much room does a prince need?","65_8",null,[["The Met · 1509","https://www.metmuseum.org/art/collection/search/434112"],["The Met · 1521","https://www.metmuseum.org/art/collection/search/434162"]],6)
 add("Cranach at court and in print","65_5","A river measured by a leg","65_9",null,[["The Met · 1506","https://www.metmuseum.org/art/collection/search/622987"]],6)
 add("Cranach at court and in print","65_6","A sword waiting for its owner","65_7",null,[["The Met · ca. 1510","https://www.metmuseum.org/art/collection/search/436039"],["The Met · ca. 1520–25","https://www.metmuseum.org/art/collection/search/439081"]],6)
 add("Cranach at court and in print","65_7","How to recognise a saint in borrowed armour","66_9",null,[["The Met · ca. 1520–25","https://www.metmuseum.org/art/collection/search/439081"],["Alte Pinakothek, Munich · c. 1520–24","https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV"],["The Met · German Paintings, notes 18–20 · the silver Saint Maurice","https://resources.metmuseum.org/resources/metpublications/pdf/German_Paintings_in_The_Metropolitan_Museum_of_Art_1350_1600.pdf#page=298"]],6)
 add("Cranach at court and in print","65_8","An ear between two blank spaces","65_1",null,[["The Met · 1521","https://www.metmuseum.org/art/collection/search/434162"],["The Met · 1520","https://www.metmuseum.org/art/collection/search/358260"]],6)
 add("Grünewald and the changing altar","66_1","Three different ways of joining hands","66_5",null,[["National Gallery of Art, Washington · c. 1511–20","https://www.nga.gov/artworks/46118-small-crucifixion"],["Musée Unterlinden, Colmar · 1512–16","https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-closed/"]],6)
 add("Grünewald and the changing altar","66_3","A gridiron with a very narrow edge","139_3",null,[["Städel Museum · c. 1509–10","https://sammlung.staedelmuseum.de/en/work/saint-lawrence"],["Cleveland Museum of Art · 1502–08","https://www.clevelandart.org/art/1959.42"]],6)
 add("Grünewald and the changing altar","66_4","A book heavy enough to tip a body","66_3",null,[["Städel Museum · c. 1509–10","https://sammlung.staedelmuseum.de/en/work/saint-cyriacus"],["Städel Museum · c. 1509–10","https://sammlung.staedelmuseum.de/en/work/saint-lawrence"]],6)
 add("Grünewald and the changing altar","66_6","Something stays shut","66_5",null,[["Musée Unterlinden, Colmar · 1512–16","https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-outer-wings-opened/"],["Musée Unterlinden, Colmar · 1512–16","https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-closed/"]],6)
 add("Grünewald and the changing altar","66_7","A meal for the hospital","66_6",null,[["Musée Unterlinden, Colmar · 1512–16","https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-inner-wings-opened/"],["Musée Unterlinden · The 2018–22 restoration","https://www.musee-unterlinden.com/en/the-restoration-of-the-issenheim-altarpiece/"]],6)
 add("Grünewald and the changing altar","66_8","How far away is the rainbow?","66_6",null,[["Parish church of Mariä Krönung, Stuppach · c. 1516 (dating approximate)","https://mariaekroenung-stuppach.drs.de/stuppacher-madonna/historie.html"],["Musée Unterlinden, Colmar · 1512–16","https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-outer-wings-opened/"]],6)
 add("Grünewald and the changing altar","66_9","A conversation conducted in gold","65_7",null,[["Alte Pinakothek, Munich · c. 1520–24","https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV"],["The Met · ca. 1520–25","https://www.metmuseum.org/art/collection/search/439081"]],6)
 add("Things made on paper","135_3","An object that has just been put down","138_3",null,[["The Met · 1470–91","https://www.metmuseum.org/art/collection/search/336167"]],6)
 add("Things made on paper","138_3","A cup with two floors","135_3",null,[["The Met · Undated · early 16th century","https://www.metmuseum.org/art/collection/search/430256"]],6)
 add("Things made on paper","136_3","A horse with no room to fall","23_4",null,[["The Met · 1534","https://www.metmuseum.org/art/collection/search/336237"]],6)
 add("Things made on paper","137_3","Who conducts a kitchen?","33_13",null,[["The Met · 16th century · from Der Weisskunig","https://www.metmuseum.org/art/collection/search/431206"]],6)
 add("Carving and painting a deacon","139_3","Gold turned away from the light","66_3",null,[["Cleveland Museum of Art · 1502–08","https://www.clevelandart.org/art/1959.42"],["Städel Museum · c. 1509–10","https://sammlung.staedelmuseum.de/en/work/saint-lawrence"]],6)
 add("Carving and painting a deacon","139_4","A pocket made of cloth","139_3",null,[["Cleveland Museum of Art · 1502–08","https://www.clevelandart.org/art/1959.43"],["Cleveland Museum of Art · 1502–08","https://www.clevelandart.org/art/1959.42"]],6)
 add("The Holbein household","140_3","Supper through the arch","25_3",null,[["Städel · 1501","https://sammlung.staedelmuseum.de/en/work/christ-washing-st-peters-feet"]],7)
 add("The Holbein household","141_3","A hat in front of an arch","44_2",null,[["State Hermitage · Western European Art","https://hermitagemuseum.org/uploads/files/publications/d41d8cd98f00b204e9800998ecf8427e1731921599.pdf#page=98"],["Commons · Portrait reproduction","https://commons.wikimedia.org/wiki/File:Ambrosius_Holbein_-_Portrait_of_a_Young_Man_-_WGA11473.jpg"],["The Met · 06.1038 · 1517","https://www.metmuseum.org/art/collection/search/436657"]],7)
 add("The Holbein household","141_4","Directions to a place that does not exist","141_3",null,[["Lady Margaret Hall, Oxford · Storied Maps","https://libguides.bodleian.ox.ac.uk/lmh/storied_maps"],["Commons · Folger image record","https://commons.wikimedia.org/wiki/File:Utopia_Woodcut_%28Holbein%2C_1518%29.jpg"]],7)
 add("The Holbein household","44_3","A name attached after death","44_4",null,[["The Met · 1975.1.138 · ca. 1532","https://www.metmuseum.org/art/collection/search/459080"],["The Met · 50.135.4 · 1532","https://www.metmuseum.org/art/collection/search/436658"]],7)
 add("The Holbein household","44_4","An elbow between a reader and his book","44_5",null,[["The Met · 50.135.4 · 1532","https://www.metmuseum.org/art/collection/search/436658"]],7)
 add("The Holbein household","44_5","A letter for the Steelyard","44_3",null,[["The Met · 49.7.29 · 1536","https://www.metmuseum.org/art/collection/search/436659"],["The Met · 1975.1.138 · ca. 1532","https://www.metmuseum.org/art/collection/search/459080"]],7)
 add("The Holbein household","44_6","The extra pair of hands","44_7",null,[["The Met · 19.57.33 · ca. 1526, published 1538","https://www.metmuseum.org/art/collection/search/365207"]],7)
 add("The Holbein household","44_7","What armour leaves open","44_6",null,[["The Met · 19.57.30 · ca. 1526, published 1538","https://www.metmuseum.org/art/collection/search/336310"],["The Met · 19.57.33 · ca. 1526, published 1538","https://www.metmuseum.org/art/collection/search/365207"]],7)
 add("A Brussels drawing","129_3","A tapestry that may never have been woven","28_4",null,[["The Met · 2014.100 · early 16th–mid 16th century","https://www.metmuseum.org/art/collection/search/428753"],["V&A · The story of the Raphael Cartoons","https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons"]],7)
 for(const [label,group] of Object.entries(studyRoutes)){
   for(const [id,item] of Object.entries(group))guidedWorks[id]={...item,label,group}
 }
})()
function routeIndex(){
 return Object.entries(studyRoutes).map(([label,group])=>'<details class="links italyList"><summary>'+label+' · '+Object.keys(group).length+' guided studies</summary><ol>'+Object.keys(group).map(id=>'<li>'+link(id,W[id].title+' · '+group[id].heading)+'</li>').join('')+'</ol></details>').join('')
}

// Each key names the study that proposes the pairing. Reversed pairs can share a prompt.
const studyQuestions={
 "23_3":"How do the projecting foot of Thomas and the raised hoof in Venice enlist someone walking past? Identify the edge each seems about to cross.",
 "23_4":"Hide each head in turn. How much of the swagger of David and of Colleoni survives in the relation of an elbow to a hip?",
 "24_3":"Imagine a disputed payment. What could a money changer in this room and a merchant at Orsanmichele each point to as an image of sound judgement?",
 "24_4":"Choose a figure to remove from each gathering. What evidence for the damage this would do comes from the painting, and what depends on a written programme?",
 "24_5":"Compare the support under Christ’s right shoulder in Florence and Rome. Where does each artist find room for an adult body on a seated woman’s lap?",
 "25_3":"Follow the actual or implied ceiling lines down to table height. How does the small wedge of wall between the two Florentine arches compare with the far window in Milan?",
 "25_4":"Locate the lamb in the complete scene. What has the crop done to the apparent distance between the messenger on the hillside and the people receiving the news?",
 "25_7":"Compare the stone trough in Florence with the vessels in front of Hugo’s gathering. Which objects would you have to move to make a clear path to the child?",
 "26_3":"Follow the outline of Christ’s upper arm in each panel until you meet an obstruction. What sort of pressure do you imagine at that point?",
 "26_4":"Imagine copying an inscription from each room without moving your feet. At what point would you have to abandon the attempt, and why?",
 "26_5":"Where can a patron’s name be read from across a public space? Which other marks of patronage would disappear entirely in a frontal photograph?",
 "27_4":"What would change in each encounter if you moved one hand by a finger’s width? Decide whether the picture would show an earlier or a later moment.",
 "27_5":"Compare the turning of the Sibyl towards a book with the turning of Moses away from his tablets. Which parts of each figure stay anchored to a seat?",
 "27_6":"What evidence of Julius II would survive if you removed the captions from the two photographs? Look for a difference between the person commissioning a work and the person visible in it.",
 "28_4":"Compare the two hands across the water with the hands in the Creation. Which gestures remain intelligible when the entire image is reversed, and which now seem to lead in a different direction?",
 "28_6":"Compare the extended hand of Sixtus with the gesture of the shepherd in Florence. In which picture is the object of the gesture available for us to inspect?",
 "22_101":"Try folding the lower row of the sheet up to meet the upper one. What does the finished Florentine table tell you about the dangers of completing a drawing in your head?",
 "33_13":"Which table could a server approach most easily with both hands full? Plot the route in each room and find the first place where a diner would have to move.",
 "22_102":"Compare the space between the angel and the child in the two visible pictures. Which additional distance can only be investigated inside the London panel?",
 "29_12":"Find the bridge and the bright area below it near the left edge of the published radiograph. Compare those positions with the standing figure in the painting. Which claims about the complete earlier composition still need evidence?",
 "65_9":"Find the crossed swords and the striped shield in both prints. Which pair could disappear without damaging the image of the people below?",
 "65_3":"Start with the horse in each picture. How far could Paris travel before he would need to turn or get out of the saddle?",
 "65_4":"Compare the space above the two princes with the space behind Luther’s head. How has the engraver made a boundary without drawing a complete frame?",
 "65_5":"Follow one diagonal branch in the Judgment and the staff in the river crossing. How does a woodcutter separate a stick from a thicket of black marks?",
 "65_6":"Follow the sword from the hilt to the edge of each painting. How does its alignment with the owner’s body change the kind of authority it suggests?",
 "65_7":"Set the two heads of Maurice at the same height. What must happen to the rest of the figure to make room for Erasmus?",
 "65_8":"Which portrait would be more damaged by the loss of the white area behind the head? Test your answer against the Met’s account of an erased profile.",
 "66_1":"Locate the highest pair of hands below the cross in each scene. What has to change in the group when a standing woman can no longer support herself?",
 "66_3":"Which Lawrence needs a dark background to keep the bars of the gridiron distinct? What information about thickness does each photograph withhold?",
 "66_4":"Compare the pull of the open book with that of the gridiron. Which saint must look away from his identifying object to make contact with another person?",
 "66_6":"Use the lower strip as a register mark. Which two scenes would a spectator have to hold together in memory, and which could be seen at the same time?",
 "66_7":"At what level in each opening do very small figures become important? Compare a bearer of food with the musician at the entrance to the concert.",
 "66_8":"Which of the two mothers appears closer to the edge of an inhabited town? Use a building, a plant and the height of a horizon to defend your answer.",
 "66_9":"Which parts of Maurice’s equipment have moved between the two pictures? Find a practical reason for making one of those changes in a conversation between saints.",
 "135_3":"Where does each metal object meet the ground? Compare the little rings of loose chain with the shadow beneath the goblet.",
 "138_3":"Which details would still make mechanical sense if you turned both objects upside down? Find one inconsistency in the lighting that the inversion exposes.",
 "136_3":"Compare the white spaces beneath the horses with the view under Colleoni’s mount. What would a sculptor have to invent to keep Baldung’s group standing?",
 "137_3":"Compare the bend of the person pouring a drink with that of the server beside Tintoretto’s basket. Which room makes the work of service easier to inspect?",
 "139_3":"Locate the deepest shadow inside each sleeve. Which shadows would you expect to change during a walk past the altar?",
 "139_4":"Cover the attributes below the elbows. Which differences of stance still make these two deacons look as though they could belong together?",
 "140_3":"What must a viewer pass through to get from a meal to an act of service? Compare the position of a column in Frankfurt with the hanging support at Ognissanti.",
 "141_3":"How do the two Holbein brothers prevent architecture from cutting through a head? Compare a stretch of uninterrupted silhouette in each portrait.",
 "141_4":"Compare the distant building behind the sitter with the little towns on the island. Where does a believable view become a claim to geographical knowledge?",
 "44_3":"Move the white label on Erasmus’s portrait to the blue field beside Wedigh. What kind of information would the exchange duplicate and what would it contradict?",
 "44_4":"Follow the green and red table edges. Which visitor could pick up a piece of writing without asking the sitter to move?",
 "44_5":"Compare the two small rectangles beside the sitters. What evidence lets us date the words separately from the faces in one picture?",
 "44_6":"Try reconstructing the action of each print with two hands of your own. Which routine occupation could Death take over without interrupting its rhythm?",
 "44_7":"Which of Death’s advantages comes from the equipment of the victim? Locate the point of entry in a suit of armour and in a household.",
 "129_3":"Which way would the procession travel if the drawing were reversed? Use the London cartoon and Vatican weaving to establish what a reversal can and cannot prove.",
 "16_1":"Compare the projections supporting the saint and the horse. Who would be most at risk if the figure stepped forward, and where has the painter put your head?",
 "16_2":"Start in the garden and give the approaching party directions. Which bend in the road buys the sleepers most time? Which painter has already shown what will happen when they wake?",
 "16_5":"A harness can tell us that an animal belongs to someone. Compare the servants and hunters. Who has the job of preventing a movement and who has the job of starting one?",
 "16_7":"A company of men fills each rectangle from side to side. Try to locate the first figure who could walk out unaided. What happens to the sense of rhythm when you cover him?",
 "16_8":"Begin at the wound in a foot and trace a route to the nearest grieving face. Which painter gives you the longer journey across the surface? Which asks for a greater change in depth?",
 "17_14":"Compare the objects carried horizontally through each picture. Who has control over the direction of a lance or spear, and which obstruction is most likely to bring the journey to an end?",
 "17_18":"Compare the unoccupied space between the mouths with the gap between the hands. In which room does the messenger seem to be waiting for permission to come closer?",
 "17_5":"Walk through the opening in each crowd. Which kneeling figure would you have to ask to move? Where has the painter arranged for a stranger to notice your arrival?",
 "17_12":"Compare the nearest hands that reach towards a woman in each picture. How does the woman’s ability to move away affect your reading of an apparent welcome?",
 "17_13":"Find the point where flowers first leave a body or a garment and travel through the air. Can wind alone account for where they land? Which way is time running in each scene?",
 "18_3":"Cover the white banner in Piero and the red staff in Bellini. What remains in each picture that would allow a viewer to place the encounter after the Crucifixion?",
 "18_8":"Give directions to the source of the event using only shadows and gestures. Which artist has left a spectator more freedom to decide what lies beyond the frame?",
 "18_10":"A throne has been moved from the centre to one side. Who inherits the middle of the composition? Compare the amount of floor available to a child in each arrangement.",
 "18_11":"Trace the shortest path from each book to the sunlit distance. How far along it could the reader look without lifting his head? Who has actually left the page behind?",
 "12_1":"Lay a strip of paper along the line of each woman’s gaze. Which objects in the painted space could interrupt it? What could the painter alter without having to move either body?",
 "12_10":"What would a person at the counter or the doorway have to do to disappear from each mirror? Which reflection still tells you something about a street after the people are removed?",
 "12_2":"Follow two parties across a join towards the centre. At what point does the direction of their journey become irreversible? What changes if you hide the outermost panels?",
 "13_1":"Find the nearest hand that is unable to grasp anything. Would a mourner have to step over, bend down or reach sideways to take it? What obstacle has the painter put in the way?",
 "21_1":"Compare the two dark openings. How much information does each artist need to give you before you can put a living occupant inside one? What happens to the scale of the distance behind it?",
 "21_4":"Look for a person who appears more than once. Which detail has to remain constant for you to recognise him after a change of place? Can you put all the appearances in order?",
 "21_3":"Pick a rider and keep his mount moving in the same direction for another minute. How long before he vanishes, meets an obstacle or comes round to his starting point?",
 "21_5":"Track an ordinary tool from the point where you recognise its working edge to the hand, body or creature that controls it. In which picture could a person still put it to its usual use?",
 "22_6":"Follow a group of parallel marks out of the shade. Where does it turn into a distant field? How much of the work of making a distance is done by leaving the paper alone?",
 "22_4":"In each company find the person at the back who has secured the best view. What would it cost someone in the foreground to change places with them?",
 "22_13":"Use the width of a head to estimate the length of each body. What has to be true about the surface on which the body lies for that measurement to work?",
 "22_100":"Find someone whose torso, arms and head direct you towards different people. Which arrangement allows a piece of news to travel fastest to the edge of the company?",
 "12_3":"Put back both painted frames. Who supplies a name, a date or a motto in each case? Which of the two identifications could survive the loss of its frame?",
 "12_4":"Try speaking each greeting across the space between the figures. In which picture could a bystander intercept the reply, and what would the bystander have to do to read it?",
 "13_4":"Trace the two streams of people at ground level. Where is each crowd going? Which seams have to vanish for the journey to make sense?",
 "13_6":"Follow the descending line from Christ to Mary. Where is a second person needed to carry the weight? Where has the painter left room for an unaffiliated spectator?",
 "14_4":"In both churches look for the nearest worshipper who could stand up and walk towards the altar. How would their height compare with that of the sacred figures?",
 "14_9":"Compare the opening in the tent with the arch above the throne. What tells you which space can be closed again? What would be concealed first?",
 "14_1":"Where can you put your feet in relation to the people guarding these two openings? Compare the soldiers’ knees with the angels’ shoes.",
 "15_1":"Draw the top and bottom edges of each tomb. At what height would you need to stand to see the face of the figure above it quite so well?",
 "15_4":"Compare the movements of the commanders’ hands with the nearest lances. Which troop seems to have received its orders first? What would you need to establish an actual sequence?",
 "15_6":"How many legs can you assign securely to the central mount? What has become of the clear silhouette Uccello gave Hawkwood, and what does the commander gain instead?",
 "15_7":"What happens to a fallen branch and a broken lance when you cover the animals? Decide whether you could still tell which party is travelling towards you, across you or away.",
 "19_1":"Trace the ground under the feet of the last person to reach heaven. Which painter has to provide more assistance to get the saved from earth to the door?",
 "19_4":"Compare Maria’s hands in the two pictures. How far beyond them does the eye travel before it reaches something to which a prayer might be addressed?",
 "20_4":"Follow a donor’s line of sight through the architecture of Jerusalem and across the hinges of the Nativity. What can the donor see that another person in the story cannot?",
 "20_5":"Begin with the sheaf. Which direction does it take you in the detail? Which body does it bring you towards when the borders are restored?",
 "20_2":"Locate a person at the front whose hands have no practical work left to do. Are they free to look at the person they are losing? What can you see that they cannot?",
 "20_1":"List the things that a ruler has left on the floor in order to kneel. How would you identify his rank if you could see only the hands and faces?",
 '1_3':'Locate Joseph in the Nativity and Gabriel in the Annunciation. Which figure has to cross more thresholds before reaching Mary? Count one threshold that is made by a person.',
 '1_9':'Follow Gabriel’s leading foot. Where could it come down next in each picture? How much warning does Mary have of his arrival?',
 '1_10':'Find a place in each panel where two successive actions could be mistaken for simultaneous events. What tells you to read them in order?',
 '1_1':'Compare what the travellers can carry with what a fisherman must leave behind. What single detail makes each departure costly?',
 '1_6':'Count the angels nearest the floor, then the heads beneath the seat. How do the two painters turn the weight of the throne into a question about who matters?',
 '0_1':'Who can see through the structure underneath Mary? Draw a path from the bottom edge to the child in each picture and mark the first obstruction.',
 '2_10':'Find the least visible attendant in each assembly. Which surviving part of a body convinces you there is another person behind the throne?',
 '3_1':'What has to happen to a message when it reaches the centre of each panel? Follow the words where you can, then follow the architecture.',
 '5_9':'Who has already learnt that a child has been born? Identify the person in each scene for whom that news has to travel furthest.',
 '4_5':'Continue the floor towards the spectator. How far can you extend its lines before you have to invent part of the building?',
 '2_5':'Trace a straight line from the head of each cross to its foot. Where does the body depart furthest from that line? What does the cloth behind it let you measure?',
 '0_4':'Which evidence for the witnesses survives at the ends of each cross? Distinguish an absence in the wood from a loss of paint.',
 '2_6':'Find the two faces closest to meeting in each scene. Who could withdraw, and which hand would have to release its grip first?',
 '2_7':'Choose a person seen from behind in each crowd. What action are you obliged to reconstruct on the far side of that back?',
 '3_6':'Compare the boy’s folded arms with Gabriel’s. What does the person opposite contribute to your judgement of obedience or defiance?',
 '3_2':'A join divides one Annunciation and a written greeting crosses the other. What would happen to the conversation if you increased the distance between the speakers?',
 '0_9':'Follow the edge of each seat towards the nearest angel. Does the angel appear to carry the throne, steady it or present it to you?',
 '1_2':'Compare the hand touching the veil with the hand stopping a child from rolling. In which picture would the greater change follow if the fingers relaxed?',
 '4_2':'How much of each child is supported by a hand and how much by a lap? Use a fold of fabric to make the case.',
 '4_4':'Find the shortest unobstructed route to Mary. What happens to the visitor’s claim to a place at the front when a virtue has already taken it?',
 '3_7':'Compare the strips of shade under the canopy and under the shop fronts. Which kinds of public business could be carried on beneath each?',
 '4_10':'Join the two photographs at the gate. Which travellers appear twice, and what do you lose if the wall becomes the end of the story?',
 '4_11':'Compare the scale of the threat in the sky with the threat in the street. How much of the difference in size is down to the photographer?',
 '4_1':'Where does a traveller have room to turn back? Describe how a shield and a city gate can each restrict a route.',
 '5_2':'Follow an imaginary servant carrying a dish in one scene and a message in the other. Where is it easier to see the destination than to reach it?',
 '5_4':'Match three points of contact with the dead body. Which hands could be taken away once the body has reached the ground?',
 '5_8':'Find a division which keeps two saints apart and one which allows a room to continue behind it. How much work is done by the frame?',
 '6_10':'Use the projecting pages to identify the reader in profile. Which feature of his face becomes decisive only when you stand in front of him?',
 '6_16':'Locate the book in the wider view before looking at Jeremiah’s eyes. From which angle is it easiest to recognise an act of reading?',
 '6_11':'Match each angel to a supporting column. How does the photograph of the upper part persuade us that both angels belong exclusively to David?',
 '6_15':'Restore the king’s scroll to the close view. Does the axis of the carved group run through his crown or the space beside him?',
 '6_12':'Look past the edge of Daniel’s cap towards Isaiah. Is it possible to decide whether their eyes meet from either position?',
 '6_13':'Compare the shadow under Daniel’s brim with that under Jeremiah’s brow. How far can you use either photograph to estimate a prophet’s age?',
 '6_14':'Match the blue diagonal across the angel to a fold in the wider view. Which signal of mourning survives when the eye itself disappears?',
 '7_4':'Which arm could still be stopped by a voice? Compare the remaining gap between messenger and father before looking at the knife.',
 '8_8':'Compare the gaps around each ram. How soon can a spectator see the solution, and how soon could Abraham see it?',
 '8_7':'What occupies the lowest point of the quatrefoil in each relief? How does the workshop keep the principal action clear of that awkward corner?',
 '8_4':'Find the furthest episode in each landscape. Does a shallow mark in the distance mean an event happened earlier, later or somewhere else?',
 '8_5':'Locate the sacrifice within the square, then within the quatrefoil. How much space has Ghiberti given up to make room for an earlier promise?',
 '7_1':'Count the divisions you can see from outside. Which are reliable evidence about the spaces a person can walk through inside?',
 '7_6':'Compare a blue roundel with a white rib. Which feature could be removed without changing the way the structure stands up? What information would disappear?',
 '9_8':'Match the openings inside the projecting elbows. What happens below the hands once a mass of marble drapery gives way to an exposed bronze leg?',
 '9_1':'How much of Goliath would you recognise if you saw only the lowest quarter of each statue? Compare the space taken by his head with David’s feet.',
 '10_1':'Compare what a book can tell us about a bishop in each painting. When could a painted letter become evidence about a painter?',
 '10_3':'Find the position of a spectator from the painted building in each fresco. Now test that position against the shadows on a human body.',
 '10_7':'Which doorway could you plausibly walk through? Use a foot, a threshold and a receding architectural edge to test the apparent depth.',
 '10_5':'Separate the repetition of a body within a story from its repetition in a modern illustration. Where would you draw a boundary around one event?',
 '11_1':'Try the position of the arms of each Virgin. Which gesture could be sustained by someone standing in prayer, and which needs a seat?',
 '11_8':'What does an arch do to the space around a raised arm or a wing? Identify where the frame comes closest to touching the action.',
 '11_2':'Compare the places occupied by the nearest kneeling figures. How does a spectator get past them to reach the centre?',
 '11_14':'Which saints could turn to face a spectator if the panels moved? Where does the fixed altarpiece have to paint that turn into a body?',
 '11_13':'Locate the point at which the body is furthest from the upright timber. How much space has been left for the next person to take the weight?',
 '11_9':'Compare access to Lawrence with access to the throne. Who can actually reach a hand at the centre of each group?'
}
function studyPrompt(left,right){
 if(guidedWorks[left]?.pair===right)return studyQuestions[left]
 if(guidedWorks[right]?.pair===left)return studyQuestions[right]
}
for(const [id,study] of Object.entries(guidedWorks)){
 const record=objectFiles[id].slice(0,4)
 W[id].extra=[W[id].extra,study.label,study.heading,...(study.chunk==null?study.paragraphs:[StudyText.marker(id)]),...record,studyQuestions[id]].join(' ')
}

;
// New readings use existing figures and leave chapter and notebook identifiers intact.
;(()=>{
 const extend=(id,text)=>{
   const chapter=library.chapters[id]
   const lines=text.trim().split('\n')
   const keys=lines.filter(s=>s.startsWith('^')).map(s=>s.slice(1))
   chapter.refs=[...new Set([...chapter.refs,...keys])]
   chapter.lines.push(...lines)
 }
 Object.assign(library.sources,{
  "q3arr": [
    "Uffizi · The Nativity in the collections, see Hugo van der Goes",
    "https://www.uffizi.it/en/online-exhibitions/nativity-2018"
  ],
  "q3burg": [
    "Metropolitan Museum · Court life and patronage in the Burgundian Netherlands",
    "https://www.metmuseum.org/fr/essays/burgundian-netherlands-court-life-and-patronage"
  ],
  "q3gd3": [
    "National Museum in Gdańsk · The triptych and its construction",
    "https://sadostateczny.mng.gda.pl/en"
  ],
  "q3gd5": [
    "National Museum in Gdańsk · The seizure of the San Matteo",
    "https://www.sadostateczny.mng.gda.pl/en/the-history-of-the-painting"
  ],
  "q3gh": [
    "KIK-IRPA · Uncovering the Lamb (PDF)",
    "https://www.kikirpa.be/files/Pers/Dossier-Het-Lam-Gods/2018.06.19-Restoration-Ghent-Altarpiece-Original-Lamb.pdf#page=3"
  ],
  "q3gold": [
    "Metropolitan Museum · Petrus Christus, A Goldsmith in his Shop",
    "https://www.metmuseum.org/art/collection/search/459052"
  ],
  "q3sa": [
    "KMSKA · Seven Sacraments, workshop and conservation",
    "https://kmska.be/en/masterpiece/the-seven-sacraments"
  ],
  "q3trone": [
    "Brecht Dewilde and colleagues · Navigability and the maps of Bruges, Urban History",
    "https://www.cambridge.org/core/journals/urban-history/article/so-one-would-notice-the-good-navigability-economic-decline-and-the-cartographic-conception-of-urban-space-in-late-fifteenth-and-sixteenthcentury-bruges/9F1DF5482E5B8F9E0B6190BCA4ABD27F"
  ]
})
 extend("t31",`#The painter paid to look down a drain
§7§
§8§
^q3trone
#The cost of deep water
§11§
§12§
§13§
^q3trone
#A quarrel over the same stretch of water
§16§
§17§
§18§
^q3trone
#A purchase at the lodge
§21§
^brugesTrade
§23§
^q3burg
!48_1
§26§
§27§
^q3gold
~48_1/12_1
#An ingredient in the cargo
§31§
!19_1
§33§
^q3gd5
§35§
^q3arr
~19_1/20_4`)
 extend("t13",`#The years when the Lamb had four ears
§31§
!12_2
§33§
§34§
^q3gh
#Which face looks alive?
§37§
§38§
§39§
^q3gh
#Making light with something opaque
§42§
!19_1
§44§
§45§
^q3gd3
#A line under a line
§48§
§49§
~19_1/13_6
^q3sa`)
 Object.assign(library.sources,{
  "q3mar": [
    "Musea Brugge · Margareta and the frame",
    "https://www.museabrugge.be/en/collection/work/id/0000_GRO0162_I"
  ],
  "q3memB": [
    "Musea Brugge · The reliquary of Saint Ursula",
    "https://www.museabrugge.be/en/collection/work/id/o_sj0176_i"
  ],
  "q3memx": [
    "Musea Brugge · Jan Floreins and the Adoration of the Magi",
    "https://closertomemling.be/en/adoration"
  ],
  "q3prdx": [
    "J. R. J. van Asperen de Boer, R. Van Schoute, M. C. Garrido and J. M. Cabrera · Prado technical study, 1983 (Spanish PDF, access may vary)",
    "https://boletin.museodelprado.es/index.php/bmp/en/article/download/1215/1215/1215#page=2"
  ],
  "q3rlx": [
    "Musée du Louvre · La Vierge du chancelier Rolin, history and both faces",
    "https://collections.louvre.fr/en/ark:/53355/cl010061856"
  ],
  "q3rogx": [
    "Alte Pinakothek · Columba Altarpiece, centre and history",
    "https://www.sammlung.pinakothek.de/de/artwork/jWLpO7nxKY"
  ],
  "q3roll": [
    "Musée du Louvre · A new look at Van Eyck, 2024",
    "https://presse.louvre.fr/a-new-look-at-van-eyck/?lang=en"
  ],
  "q3sa": [
    "KMSKA · Seven Sacraments, workshop and conservation",
    "https://kmska.be/en/masterpiece/the-seven-sacraments"
  ],
  "q3urb": [
    "Musea Brugge · Shrine of Saint Ursula, photographs and 3D model",
    "https://closertomemling.be/en/st-ursula-shrine"
  ]
})
 extend("a12",`#A commission with a back to it
§62§
^q3rlx
^mar
§65§
§66§
!12_3
#An anonymous visitor remembers
§69§
§70§
§71§
^q3rlx
^q3roll`)
 extend("a13",`#The man who had to move his eyes
§60§
!13_1
§62§
^q3prdx
§64§
§65§
#The owner of a chapel and the man in a picture
§67§
§68§
^q3rogx
§70§
!13_6
^q3sa`)
 extend("a19",`#Two men called Jan
§49§
^q3memx
§51§
§52§
^q3memx
#A building that could be carried
§55§
^q3memB
§57§
§58§
^q3urb
Memling’s career in the hospital can look extraordinarily consistent if we compile a list of religious subjects ordered by members of one community. A named brother at a low wall and a company of people awaiting the passage of a shrine give a better idea of his range. In one job he made room for a particular spectator inside the scene. In another he had to make provision for people who might see only a few seconds of his work.`)
})()

;
// New readings use existing figures and leave chapter and notebook identifiers intact.
;(()=>{
 const extend=(id,text)=>{
   const chapter=library.chapters[id]
   const lines=text.trim().split('\n')
   const keys=lines.filter(s=>s.startsWith('^')).map(s=>s.slice(1))
   chapter.refs=[...new Set([...chapter.refs,...keys])]
   chapter.lines.push(...lines)
 }
 Object.assign(library.sources,{
  "q4david": [
    "Treccani · David Bigordi",
    "https://www.treccani.it/enciclopedia/bigordi-david-detto-ghirlandaio_%28Dizionario-Biografico%29/"
  ],
  "q4dun": [
    "Jill Dunkerton · Re-examining the technical evidence",
    "https://www.nationalgallery.org.uk/technical-bulletin/dunkerton2011"
  ],
  "q4fd": [
    "Perugino 2023 · The Adoration from Fontignano",
    "https://www.perugino2023.org/perugino_bio/adorazione-dei-pastori-londra/"
  ],
  "q4font": [
    "Perugino 2023 · Fontignano and the Annunziata",
    "https://www.perugino2023.org/perugino_bio/chiesa-dellannunziata-fontignano-perugia/"
  ],
  "q4gha": [
    "National Gallery · Portrait of a Girl, NG1230",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-domenico-ghirlandaio-portrait-of-a-girl"
  ],
  "q4mi": [
    "Vatican Museums · The Miraculous Draught of Fishes",
    "https://www.museivaticani.va/content/dam/museivaticani/pdf/eventi_novita/iniziative/mostre/2024/33_raffaello_pesca_miracolosa_en.pdf#page=1"
  ],
  "q4mir": [
    "V&A · The story of the Raphael Cartoons",
    "https://www.vam.ac.uk/articles/story-of-the-raphael-cartoons"
  ],
  "q4tob": [
    "National Gallery · Tobias and the Angel, NG781",
    "https://www.nationalgallery.org.uk/paintings/workshop-of-andrea-del-verrocchio-tobias-and-the-angel"
  ],
  "q4vamg": [
    "V&A · Raphael Court",
    "https://www.vam.ac.uk/collections/raphael-cartoons"
  ],
  "q4van": [
    "V&A · Colour, relief and infrared viewer",
    "https://www.vam.ac.uk/articles/explore-the-raphael-cartoons"
  ],
  "q4vatic": [
    "Vatican Museums · Saint Paul Preaching at Athens",
    "https://www.museivaticani.va/content/museivaticani-mobile/en/eventi-e-novita/iniziative/mostre/2026/predica-san-paolo-atene.html"
  ]
})
 extend("a23",`#Two left hands and a fish
§59§
§60§
§61§
^q4tob
§63§
#Where could a pupil learn oil painting?
§65§
^q4dun
§67§
§68§
^q4tob`)
 extend("a24",`#The work left on the wall
§61§
^q4font
§63§
§64§
^renx1_2
#A death in the middle of a commission
§67§
^q4fd
§69§
^renx1_2
Go back to the money changers’ room and turn from the famous men towards the wall of religious scenes. A visitor impressed by the differences in prestige between Perugia and Fontignano might expect the painter to have reserved his best invention for one audience. His decision to take the older solution back to work makes a good case for asking the opposite question. How much of the great commission was still useful when almost everything about the employer had changed?`)
 extend("a25",`#Davide’s model
§70§
^q4david
§72§
§73§
^q4david
#How far does a green sleeve get us?
§76§
^q4gha
§78§
^q4gha
!25_2
Giovanna’s profile in Madrid makes a useful control. Follow the narrow strip between the front of the throat and the far edge of the dress. Turn the head towards us by the small amount the London painter has allowed and the task of joining head to body changes considerably. A shop that could offer either view possessed a rather more interesting stock of alternatives than a wardrobe of fashionable sleeves.`)
 extend("t23",`#Seven places at a first performance
§60§
§61§
^q4mir
§63§
§64§
^q4mir
#What could go wrong between a drawing and a loom?
§67§
§68§
^q4van
How was a weaver to follow the painter’s brush? A gradual darkening which the painter could manage in a single brushful of colour had to be achieved by the distribution of threads. Look for the distance at which the individual decisions disappear. It may take a walk across a room to turn an arrangement of local differences into a single broad shoulder. A standard of beauty apparently founded on the authority of the human body was in practice dependent on the reach of the workshop, the size of a room and the eyesight of its occupants.`)
 extend("t24",`#The man who returned a Raphael
§39§
^q4vatic
§41§
^q4vatic
§43§
#Which Athens came back?
§45§
^q4mir
§47§
^q4vamg
^q4vatic
!28_4
§51§
^q4mi`)
})()

;
// Further studies of works already in the gallery. Each question belongs to the first view of the pair.
;(()=>{
 function add(label,id,heading,pair,question,fields,refs,text){
   const group=studyRoutes[label] ||= Object.create(null)
   group[id]={heading,pair,refs,chunk:text,paragraphs:[]}
   guidedWorks[id]={...group[id],label,group}
   studyQuestions[id]=question
   objectFiles[id]=[...fields,...refs]
   W[id].extra=[W[id].extra,label,heading,StudyText.marker(id),...fields,question].join(' ')
 }
 add('Verrocchio · low viewpoints','23_1','How deep is the Jordan?','24_1',
 'Place a sheet across the top two thirds of each image. Which changes of colour would help you find the bank or the steps? Where would the next person in line put a foot?',
 ['c. 1470–75','Tempera and oil on panel · 177 × 151 cm','Uffizi, Florence · 1890 no. 8358','Andrea del Verrocchio and Leonardo da Vinci. The Uffizi discusses several possible divisions of labour. No individual attribution is assumed here for the water.'],
 [['Uffizi · The Baptism of Christ, 8358','https://www.uffizi.it/en/artworks/verrocchio-leonardo-baptism-of-christ']],
 8)
 add('Verrocchio · low viewpoints','23_2','A second face at floor level','27_1',
 'Follow the long outer edge of the armed hand down towards the support. Which David gives away the size of the adversary, and where would you have to stand to see the evidence?',
 ['c. 1468–70','Bronze with traces of gilding · 126 cm','Museo Nazionale del Bargello, Florence','Italian national catalogue 0900006745. The recorded sale by Lorenzo and Giuliano de’ Medici to the Signoria in 1476 supplies a limit for dating the cast.'],
 [['Ministero della Cultura · 0900006745','https://catalogo.cultura.gov.it/detail/HistoricOrArtisticProperty/0900006745'],['National Gallery of Art · Verrocchio’s David Restored, 2004','https://www.nga.gov/exhibitions/verrocchios-david-restored']],
 8)
 const caen=['Musée des Beaux-Arts de Caen · Le Mariage de la Vierge, dossier, 2019','https://mba.caen.fr/sites/mba/files/2019-11/1.PERUGIN-Mariage%20de%20la%20Vierge-2019.pdf#page=1']
 const brera=['Pinacoteca di Brera · The Marriage of the Virgin, 336','https://pinacotecabrera.org/en/collezioni/collezione-on-line/the-marriage-of-the-virgin/']
 add('Perugino and Raphael · public acts','24_1','The men who throw stones','24_2',
 'Find the smallest figure in each square whose action you could perform. In which scene would carrying it out disturb the ceremony in front?',
 ['1481–83','Fresco','Sistine Chapel, Vatican · north wall','The handing over of the keys belongs to the cycle of the life of Christ commissioned for Sixtus IV. The room was subsequently transformed by the work on the ceiling and altar wall.'],
 [['Vatican Museums · Handing over of the keys','https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/parete-nord/storie-di-cristo/consegna-delle-chiavi.html'],['Smarthistory · Perugino in the Sistine Chapel, wall view','https://smarthistory.org/perugino-christ-giving-the-keys-of-the-kingdom-to-st-peter']],
 8)
 add('Perugino and Raphael · public acts','24_2','A ring the size of a speck','28_2',
 'Measure the interval between the priest’s beard and the hands in finger widths. Where would a little gilding or a change of background make the greatest difference to the exchange?',
 ['1500–04','Tempera with oil highlights on poplar · 236 × 186 cm','Musée des Beaux-Arts de Caen','Commissioned for the altar of the Holy Ring in the cathedral of San Lorenzo, Perugia. The dimensions and technique follow the Caen study dossier.'],
 [caen,brera],
 8)
 add('Perugino and Raphael · public acts','28_2','The man who spoils the ceremony','24_2',
 'Locate the rejected suitors at opposite edges. How many other people would have to move for the nearest man to straighten up and walk out in front of the couple?',
 ['1504','Oil on panel · 170 × 118 cm','Pinacoteca di Brera, Milan · 336','From San Francesco in Città di Castello. The signature runs across the temple. The date belongs to the painted architecture too.'],
 [brera,["Brera · Audio guide, no. 4","https://pinacotecabrera.org/en/educazione/audio-guide/5-masterpieces-for-you/"]],
 8)
 add('Perugino and Raphael · public acts','28_5','A chair at the wedding feast','28_3',
 'Leave the faces out of your account. How much of the chair can you reconstruct from the hands of the sitters and their attendants? What would have to happen before either pope could stand up?',
 ['By September 1518','Oil on panel','Gallerie degli Uffizi, Florence · 0900287216 in the national catalogue','Giovanni de’ Medici as Leo X, with Giulio de’ Medici and Luigi de’ Rossi. See the Uffizi account of the Opificio delle Pietre Dure examination for the disputed history of the two cardinals.'],
 [['Uffizi · The Medici Pope returns to Florence, restoration and manuscript','https://www.uffizi.it/en/events/leonex-restoration'],['Ministero della Cultura · 0900287216, documentation and copies','https://catalogo.cultura.gov.it/detail/HistoricOrArtisticProperty/0900287216']],
 8)
 add('Bramante · two approaches','26_1','A lesson in unequal intervals','28_2',
 'Look at the last opening before the building meets the sky at either side. Which intervals could you safely use to estimate the distance between the columns on the ground?',
 ['Early sixteenth century · often dated 1502–09','Circular shrine with stone colonnade and a dome altered after Bramante','San Pietro in Montorio, Janiculum, Rome','The commission came from the Spanish crown. The spot associated with Peter’s cross is a devotional tradition. The building cannot establish the historical location of the execution.'],
 [['Turismo Roma · Temple of Bramante, construction and alterations','https://www.turismoroma.it/en/node/1528'],['Smarthistory · Donato Bramante, Tempietto, 4:01 onwards','https://smarthistory.org/donato-bramante-tempietto-rome/']],
 8)
 add('Bramante · two approaches','26_2','Where the photograph has to stop','26_4',
 'Mark two places where one order seems to sit on another. Which photograph lets you inspect the thickness of the intervening floor? Which part of either image can you actually date to Bramante?',
 ['Choir c. 1485 · photographed façade remodelled in 1871','Church with a simulated choir in shallow relief · exterior view','Santa Maria presso San Satiro, Via Torino, Milan','The catalogue year refers to the interior project. Giuseppe Vandoni’s façade belongs to a later campaign. Use the Milan city guide for an interior view.'],
 [['Columbia University · Media Center for Art History, W0002311','https://mcid.mcah.columbia.edu/work/w0002311'],['Politecnico di Milano · building chronology, entry for 1871','https://re.public.polimi.it/retrieve/c1bcc7c6-b7f9-41e3-8c0d-f47a30f0a812/Buratti__MirabiliArtifico_Editore.pdf#page=117'],['YesMilano · Church of Santa Maria near San Satiro','https://www.yesmilano.it/en/see-and-do/itineraries/hidden-wonders-center-milano']],
 8)
 add('Michelangelo · the view from below','27_1','Three small claims on the light','27_2',
 'Use the brightest streak on each marble to draw a path from shoulder to wrist. At which point would moving the light change your estimate of the tension in the hand?',
 ['1501–04','Marble · 517 cm including carved base','Galleria dell’Accademia, Florence','The museum’s measurement includes the base. The setting shown here postdates the move from Piazza della Signoria. For image requests see the Galleria’s concessions office.'],
 [['Galleria dell’Accademia · David, dimensions and gilding','https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/'],['Galleria dell’Accademia · La Tribuna di Emilio De Fabris','https://www.galleriaaccademiafirenze.it/wp-content/uploads/2025/09/GEP-2025-Brochure-informativa.pdf#page=4'],['Galleria dell’Accademia · Image concessions','https://www.galleriaaccademiafirenze.it/en/concession/'],["Giorgio Vasari · The broken arm of David, note 58","https://upload.wikimedia.org/wikipedia/commons/a/ac/Lives_of_seventy_of_the_most_eminent_painters%2C_sculptors_and_architects_%28IA_livesofseventyof04vasa_0%29.pdf#page=72"]],
 9)
 add('Michelangelo · the view from below','27_2','The distance between a name and a face','23_1',
 'Compare the strip crossing Mary’s breast with the Baptist’s scroll. Who speaks in each inscription? How much could a spectator understand from the position of the words alone?',
 ['1498–99','Carrara marble · carved from a single block','Saint Peter’s Basilica, Vatican','Commissioned for the tomb of Cardinal Jean de Bilhères in the former French royal chapel of old Saint Peter’s. The present setting differs from that commission.'],
 [['Fabric of Saint Peter’s · Commission, contract description and transcription','https://www.basilicasanpietro.va/en/san-pietro/the-pieta-of-saint-peter-s']],
 9)
})()
