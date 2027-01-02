// research/profile-commissions.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(31,{
  "comm8_p31": [
    "National Gallery · The Borgherini Chapel, Rome",
    "https://www.nationalgallery.org.uk/exhibitions/past/the-credit-suisse-exhibition-michelangelo-sebastiano/michelangelo-sebastiano-in-focus?viewPage=5"
  ]
},`#The broker who wanted a chapel
§35§
§36§
^comm8_p31
§38§
#Two bodies on one wall
§40§
§41§
^comm8_p31
§43§
§44§
^comm8_p31`)
extend(33,{
  "comm8_p33b": [
    "Museo Thyssen-Bornemisza · Paradise, about 1588",
    "https://www.museothyssen.org/en/collection/artists/tintoretto/paradise"
  ]
},`#The commission he lost
§35§
§36§
^comm8_p33b
§38§
#How early is a preliminary painting?
§40§
§41§
^comm8_p33b
§43§
§44§
^comm8_p33b`)
extend(32,{
  "comm8_p32": [
    "Lombardia Beni Culturali · Capoferri and Lotto, w6030-00065",
    "https://www.lombardiabeniculturali.it/opere-arte/schede/w6030-00065/"
  ],
  "comm8_p32b": [
    "Lombardia Beni Culturali · Choir commission, w6030-00001",
    "https://www.lombardiabeniculturali.it/opere-arte/schede/w6030-00001/"
  ]
},`#The sample that got somebody else a job
§32§
§33§
^comm8_p32
^comm8_p32b
§36§
#A picture to hide a picture
§38§
^comm8_p32b
§40§
§41§
§42§
^comm8_p32`)
extend(34,{
  "comm8_p34": [
    "National Gallery · The Consecration of Saint Nicholas, NG26",
    "https://www.nationalgallery.org.uk/paintings/paolo-veronese-the-consecration-of-saint-nicholas"
  ]
},`#Ninety-three days for three altars
§39§
§40§
^comm8_p34
#A bishop on his knees
§43§
§44§
^comm8_p34
§46§
§47§
^comm8_p34`)
extend(29,{
  "comm8_p29": [
    "National Gallery of Art · The Adoration of the Shepherds",
    "https://www.nga.gov/artworks/432-adoration-shepherds"
  ],
  "comm8_g8edu": [
    "National Gallery of Art · European Renaissance Art, teaching packet, Adoration of the Shepherds",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/european-renaissance-art-tp2.pdf#page=29"
  ]
},`#A singer among collectors
§37§
§38§
^comm8_g8edu
#How long does it take to reach Bethlehem?
§41§
§42§
^comm8_p29
§44§
§45§
^comm8_g8edu`)
extend(30,{
  "comm8_p30": [
    "National Gallery of Art · Ranuccio Farnese, 1541–42",
    "https://www.nga.gov/artworks/41593-ranuccio-farnese"
  ]
},`#An eleven-year-old introduction to the pope
§38§
§39§
^comm8_p30
#The width of a shoulder
§42§
§43§
^comm8_p30
§45§
#A family’s investment in the future
§47§
§48§
^comm8_p30`)
extend(3,{
  "comm8_p3": [
    "Uffizi · Annunciation, 1333, inventory 1890 nos. 451–453",
    "https://www.uffizi.it/en/artworks/annunciation-with-st-margaret-and-st-ansanus"
  ]
},`#The wrong woman at the right
§45§
§46§
^comm8_p3
§48§
#Who is speaking at the foot of the panel?
§50§
^comm8_p3
§52§
§57§
^comm8_p3`)
extend(4,{
  "comm8_p4": [
    "Uffizi · Presentation at the Temple, 1342",
    "https://www.uffizi.it/en/artworks/presentation-at-the-temple"
  ],
  "comm8_x4": [
    "Luke 2, verses 22–38 · USCCB",
    "https://bible.usccb.org/bible/luke/2"
  ]
},`#An altar inside an altar
§32§
§33§
^comm8_p4
§35§
#Forty days and a few seconds
§37§
^comm8_x4
§39§
^comm8_p4
§41§
§42§
^comm8_x4`)
extend(5,{
  "comm8_p5b": [
    "Uffizi · Beata Umiltà e storie della sua vita",
    "https://www.uffizi.it/opere/beata-umilta-e-storie-della-sua-vita"
  ]
},`#A community remembers its founder
§34§
§35§
^comm8_p5b
#How often must a woman be recognisable?
§38§
The surrounding episodes have to make room for a woman still living in the secular world, miracles at Faenza, a journey between cities and the eventual funeral conducted by a bishop. Imagine the history of the foundation told in the order a visitor might actually see it. The central image gives away the conclusion instantly. We already know to honour this woman before we have looked at a single reason for doing so.
^comm8_p5b
§41§
§42§
§43§
^comm8_p5b`)
extend(15,{
  "comm8_p15": [
    "Opera di Santa Maria del Fiore · Monumental clock, 1443",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/ingresso-storico/9065/paolo-uccello-affresco-quadrante-di-orologio-monumentale-tra-teste-di-carattere-1443"
  ]
},`#A day that begins at the bottom
§42§
§43§
^comm8_p15
#Four holes in a wall
§46§
§47§
^comm8_p15
#How much of a clock can a painter make?
§50§
§51§
^comm8_p15`)
})()

;
// research/profile-northern-workshops.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(13,{
  "north9_ro9": [
    "NGA · Early Netherlandish Painting, Rogier van der Weyden, PDF p. 258",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/early-netherlandish-painting.pdf#page=258"
  ]
},`#The painter who gave pictures away
§39§
§40§
^north9_ro9
§42§
#Two candidates for a royal gift
§44§
^north9_ro9
§46§
§47§
^north9_ro9`)
extend(19,{
  "north9_me9": [
    "Morgan Library · Anna Willemzoon and Willem de Winter",
    "https://www.themorgan.org/exhibitions/online/guide/stop-18-anna-willemzoon-st-anne-willem-de-winter-st-william-maleval"
  ],
  "north9_memTech": [
    "Musea Brugge · Annunciation, outer faces of the Crabbe wings",
    "https://www.museabrugge.be/en/collection/work/id/0000_GRO1254_I-1255_I"
  ],
  "north9_house9": [
    "Musea Brugge · Memling in Bruges",
    "https://closertomemling.be/en/memling-in-bruges"
  ]
},`#The abbot’s younger brother
§36§
§37§
^north9_me9
§39§
#The faces on the other side
§41§
^north9_memTech
§43§
^north9_me9
^north9_memTech
§46§
^north9_house9`)
extend(47,{
  "north9_r47": [
    "NGA · Early Netherlandish Painting, Robert Campin, PDF p. 51",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/early-netherlandish-painting.pdf#page=51"
  ],
  "north9_q47": [
    "National Gallery · The Virgin and Child before a Firescreen, NG2609",
    "https://www.nationalgallery.org.uk/paintings/follower-of-robert-campin-the-virgin-and-child-before-a-firescreen"
  ]
},`#A forty-seven-year-old man in the civic records
§42§
§43§
^north9_r47
§45§
§46§
^north9_r47
#A chalice with a short history
§49§
^north9_q47
§51§
§52§
^north9_q47`)
extend(135,{
  "r9SchongauerNG": ["National Gallery · Schongauer, Colmar panel and Breisach wall painting", "https://www.nationalgallery.org.uk/artists/martin-schongauer"],
  "r9SchongauerLouvre": ["Louvre · Martin Schongauer, workshop, dated panel and exhibition documentation", "https://presse.louvre.fr/martin-schongauer-en/?lang=en"],
  "north9_s135": [
    "Metropolitan Museum of Art Bulletin · May 1971, Schongauer",
    "https://resources.metmuseum.org/resources/metpublications/pdf/The_Metropolitan_Museum_of_Art_Bulletin_v_29_no_9_May_1971.pdf#page=29"
  ],
  "north9_n135": [
    "The Met · The Crozier",
    "https://www.metmuseum.org/art/collection/search/367036"
  ],
  "north9_q135": [
    "National Gallery of Art · Israhel van Meckenem after Schongauer, The Death of the Virgin",
    "https://www.nga.gov/artworks/3322-death-virgin"
  ]
},`#A student in Leipzig
§34§
^north9_s135
§36§
^r9SchongauerNG
^r9SchongauerLouvre
^north9_s135
#Who bought a paper bishop’s staff?
§41§
§42§
^north9_n135
#The difficulty of getting older
§45§
^north9_s135
§47§
^north9_q135`)
extend(137,{
  "r9BurgkAIC": ["Art Institute of Chicago · Museum Studies, the three-block Lovers, state 1b", "https://www.artic.edu/files/3135a330-4071-4e25-807b-56f6cb682973/AIC_MuseumStudies_30-1_UPDF.pdf#page=74"],
  "r9BurgkCleveland": ["Cleveland Museum of Art · Lovers Surprised by Death, three blocks and Venetian setting", "https://www.clevelandart.org/art/1952.533"],
  "north9_s137": [
    "The Met · The Print in the North, Spring 1997",
    "https://resources.metmuseum.org/resources/metpublications/pdf/The_Print_in_the_North_The_Age_of_Albrecht_Durer_and_Lucas_van_Leyden_The_Metropolitan_Museum_of_Art_Bulletin_v_54_no_4_Spring_1997.pdf#page=49"
  ],
  "north9_q137": [
    "The Met · Cart with Horn Musicians, 18.17.2-64",
    "https://www.metmuseum.org/art/collection/search/431364"
  ],
  "north9_b9max": [
    "The Met · Triumph des Kaisers Maximilian I, later restrikes and history of the blocks",
    "https://www.metmuseum.org/art/collection/search/358138"
  ]
},`#An emperor dictates a procession
§33§
§34§
^north9_b9max
#Three kinds of author on a cart
§37§
^north9_q137
§39§
^r9BurgkCleveland
^r9BurgkAIC
§42§
^north9_q137
#Seven years without the patron
§45§
^north9_s137
§47§
^north9_b9max`)
extend(136,{
  "r9Freiburg": ["Virtual Museum of Nuremberg Art · Freiburg high altar and artist’s inscription", "https://www.nuremberg.museum/projects/show/2419-hochaltar"],
  "north9_r136": [
    "Mariela Bargueño · The Macabre in the Work of Hans Baldung Grien",
    "https://www.museothyssen.org/sites/default/files/document/2023-03/Ventanas6_eng_Bargue%C3%B1o_Grien.pdf#page=1"
  ],
  "north9_bald9": [
    "Museo Thyssen-Bornemisza · Portrait of a Lady",
    "https://www.museothyssen.org/en/collection/artists/baldung-grien-hans/portrait-lady"
  ]
},`#The other Hans
§32§
^north9_r136
§34§
§35§
^r9Freiburg
^north9_r136
#The problem of finding a customer for a face
§39§
^north9_bald9
§41§
§42§
^north9_bald9`)
extend(140,{
  "r9Predella": ["Städel Museum · Frankfurt predella, five scenes and overall dimensions", "https://sammlung.staedelmuseum.de/en/work/predella-of-the-high-altarpiece-of-the-dominican-church-in-f"],
  "north9_n140": [
    "Städel Museum · Hans Holbein the Elder",
    "https://sammlung.staedelmuseum.de/en/person/holbein-the-elder-hans"
  ],
  "north9_s140": [
    "Alte Pinakothek · St Sebastian Altarpiece, 1516",
    "https://www.sammlung.pinakothek.de/en/artwork/ApL8B9M4N2"
  ],
  "north9_hol9": [
    "Bavarian State Painting Collections · San Paolo fuori le mura, 5333",
    "https://www.sammlung.pinakothek.de/en/artwork/XR4Mr1YxQ1"
  ]
},`#Two Augsburg businesses meet
§33§
^north9_n140
§35§
^north9_hol9
§37§
#An altarpiece without an address
§39§
^r9Predella
^north9_n140
^north9_s140
§43§
§44§
^north9_s140`)
extend(138,{
  "r9SynBerlin": ["Kupferstichkabinett, Berlin · Interior of the Regensburg synagogue, 1519", "https://search.smb.museum/en/object/obj-1058297"],
  "north9_r138": [
    "NGA · German Paintings, Albrecht Altdorfer, PDF p. 22",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/german-painting-fifteenth-through-seventeenth-centuries.pdf#page=22"
  ],
  "north9_q138": [
    "Alte Pinakothek · The Danube Valley with Wörth Castle, WAF 30",
    "https://www.sammlung.pinakothek.de/en/artwork/Qm45RnqxNo"
  ]
},`#A house on New Year’s Day
§36§
^north9_r138
§38§
§39§
^north9_r138
#A view with an address
§44§
^north9_q138
§46§
#The councillor sits for his pupil
§48§
§49§
^north9_r138`)
extend(6,{
  "north9_r6": [
    "Susie Nash · The Two Tombs of Philip the Bold, fig. 34 and notes 203–207",
    "https://pure.courtauld.ac.uk/ws/portalfiles/portal/20897031/Susie_Nash_Two_Tombs_AA_Accepted_Version_.pdf#page=49"
  ]
},`#Nine weeks of black marble
§33§
^north9_r6
§35§
#A crossed-out entry
§37§
^north9_r6
§39§
§40§
^north9_r6
#Waiting for the prophets
§43§
§44§
^north9_r6`)
extend(50,{
  "r8MassRestore": ["KMSKA · Restoration of the Joiners’ Guild altarpiece, structure and paint", "https://kmska.be/en/the-restoration-of-a-masterpiece-five-things-you-didnt-know-about-quinten-massijs-altarpiece-of-the"],
  "north9_q50": [
    "KMSKA · Altarpiece of the Joiners’ Guild, 245–249",
    "https://kmska.be/en/masterpiece/altarpiece-of-the-joiners-guild"
  ],
  "north9_massNL": [
    "Openbaar Kunstbezit Vlaanderen · De Bewening van Christus",
    "https://www.okv.be/sites/default/files/2020-07/Quinten%20Metsys%20-%20De%20Bewening%20van%20Christus.pdf#page=2"
  ],
  "north9_cod9": [
    "CODART · Antwerp altarpiece conservation report",
    "https://www.codart.nl/art-works/altarpiece-of-the-joiners-guild-by-quinten-massijs-returns-to-kmska-after-extensive-restoration/"
  ]
},`#Three hundred guilders for Quinten and Catharina
§42§
^north9_massNL
§44§
^north9_massNL
§46§
#What the joiners chose
§48§
^north9_q50
§50§
#What the city bought
§52§
^north9_cod9
§54§
^r8MassRestore
^north9_cod9`)
})()

;
// research/profile-italian-patrons.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(14,{
  "italy10_i14": [
    "National Gallery · Saint Michael, NG769",
    "https://www.nationalgallery.org.uk/paintings/piero-della-francesca-saint-michael"
  ],
  "italy10_m14": [
    "Museo Poldi Pezzoli · Augustinian Polyptych, technical findings, p. 19",
    "https://museopoldipezzoli.it/wp-content/uploads/2024/03/MPP-Piero-CS-FIN2-HR-LRpdf.pdf#page=19"
  ]
},`#Fifteen years on the books
§38§
§39§
^italy10_i14
§41§
#The corner of a missing picture
§43§
^italy10_i14
§45§
^italy10_m14
§47§
^italy10_m14`)
extend(16,{
  "italy10_m16": [
    "National Gallery · The Triumphs of Caesar, including the letter of 26 August 1486",
    "https://www.nationalgallery.org.uk/paintings/andrea-mantegna-the-triumphs-of-caesar"
  ],
  "italy10_i16": [
    "Royal Collection · The Trumpeters, RCIN 403958",
    "https://www.rct.uk/collection/403958/the-triumphs-of-caesar-1-the-trumpeters"
  ]
},`#A duke comes to see work in progress
§40§
§41§
^italy10_m16
^italy10_i16
§44§
#How to keep Caesar waiting
§46§
§47§
^italy10_i16
§49§
^italy10_m16
^italy10_i16`)
extend(0,{
  "italy10_l0": [
    "Louvre · Maestà, collection record",
    "https://collections.louvre.fr/en/ark%3A/53355/cl010064463"
  ],
  "italy10_j0": [
    "Louvre · A New Look at Cimabue, conservation findings",
    "https://presse.louvre.fr/wp-content/uploads/2025/02/1822cad1bd4b850e41f7bf699cf0d7a6.pdf#page=2"
  ],
  "italy10_i0": [
    "Louvre · The paintings at San Francesco, Pisa",
    "https://www.louvre.fr/en/what-s-on/exhibitions/a-new-look-at-cimabue"
  ]
},`#The painter at the choir screen
§41§
^italy10_i0
§43§
^italy10_l0
§45§
#What the workshop had to know about cloth
§50§
^italy10_j0
§52§
§53§
^italy10_i0`)
extend(10,{
  "italy10_lorenzo": ["Metropolitan Museum of Art · Scheggia, The Triumph of Fame, both faces and measurements", "https://www.metmuseum.org/art/collection/search/436516"],
  "italy10_j10": [
    "Neville Rowley · Birth tray, Gemäldegalerie Berlin",
    "https://search.smb.museum/object/obj-863076?involved=Masaccio"
  ]
},`#A commission that might be turned over
§49§
§50§
^italy10_j10
#The men waiting outside
§53§
§54§
^italy10_j10
§56§
§57§
^italy10_j10
#A second tray and three diameters
§60§
§61§
^italy10_lorenzo
§63§
^italy10_j10
#What the knights are promising
§66§
§67§
^italy10_lorenzo
§69§
§70§
^italy10_lorenzo`)
extend(8,{
  "italy10_m8": [
    "Opera del Duomo · Assumption of the Virgin, rose window",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/ingresso-storico/9064/lorenzo-ghiberti-assunzione-della-vergine-1405"
  ],
  "italy10_i8": [
    "Opera del Duomo · Ghiberti’s cathedral commissions",
    "https://duomo.firenze.it/en/opera-magazine/post/12032/lorenzo-ghiberti-and-the-opera-del-duomo-of-florence-beauty-technique-and-thought"
  ]
},`#The man on the other side of the glass
§96§
^italy10_m8
§98§
^italy10_m8
§100§
^italy10_i8
#What was left after Saint Stephen
§103§
§104§
^italy10_i8
§106§
^italy10_i8`)
extend(7,{
  "italy10_i7": [
    "Museo degli Innocenti · The building campaigns",
    "https://www.museodeglinnocenti.it/en/museo/percorsi-espositivi/architettura/"
  ],
  "italy10_p10k": [
    "Museo degli Innocenti · The foundation and first admission",
    "https://www.museodeglinnocenti.it/en/museo/storia/"
  ]
},`#Twenty-six years to admit a child
§51§
^italy10_p10k
§53§
^italy10_i7
§55§
#The building behind the arches
§57§
^italy10_p10k
§59§
§60§
^italy10_i7`)
extend(18,{
  "italy10_l18": [
    "National Gallery of Art · The Feast of the Gods, provenance note 1",
    "https://www.nga.gov/artworks/1138-feast-gods?opensection=history"
  ],
  "italy10_j18": [
    "National Gallery of Art · Layers of Power in The Feast of the Gods",
    "https://www.nga.gov/stories/articles/layers-power-feast-gods"
  ]
},`#Who ordered the party?
§36§
§37§
^italy10_l18
§39§
^italy10_j18
#The sound that ends a painting
§42§
^italy10_j18
§44§
^italy10_j18
§46§
^italy10_l18
^italy10_j18`)
extend(9,{
  "italy10_k9": [
    "Opera del Duomo · Donatello’s cantoria",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie/8630/donatello-cantoria"
  ],
  "italy10_i9": [
    "Opera del Duomo · The two singing galleries",
    "https://duomo.firenze.it/en/discover/opera-duomo-museum/the-halls/sala-delle-cantorie"
  ]
},`#The other side of the crossing
§70§
^italy10_i9
§72§
^r5Choir
^italy10_k9
#Making the beat visible
§76§
§77§
^italy10_k9
§79§
^italy10_i9
§81§
^r5Choir
^italy10_k9`)
extend(23,{
  "italy10_i23": [
    "National Gallery of Art · Giuliano de’ Medici, 1937.1.127",
    "https://www.nga.gov/artworks/134-giuliano-de-medici"
  ],
  "italy10_j23": [
    "National Gallery of Art · Technical research on Verrocchio’s Medici tombs",
    "https://www.nga.gov/press/verrocchios-first-comprehensive-exhibition-explores-his-innovation-renaissance-art-and-culture"
  ]
},`#Three generations at San Lorenzo and a young man in armour
§46§
^italy10_j23
§48§
^italy10_i23
#Two mouths in the same portrait
§51§
^italy10_i23
§53§
§54§
^italy10_i23
§56§
^italy10_i23`)
extend(11,{
  "italy10_u11": ["Uffizi · Glorification of Mary and its predella", "https://www.uffizi.it/en/artworks/angelico-glorification"],
  "italy10_u11b": ["Uffizi · The reunion of the panels and the transfer of the Thebaid", "https://www.uffizi.it/en/news/the-glorification-of-the-virgin-by-fra-angelico"],
  "italy10_desert": ["Uffizi · Thebaid, on loan to San Marco", "https://www.uffizi.it/en/artworks/thebaid"],
  "italy10_k11": [
    "Opificio delle Pietre Dure · Il Tabernacolo dei Linaioli restaurato",
    "https://opificiodellepietredure.cultura.gov.it/pubblicazioni/il-tabernacolo-dei-linaioli-del-beato-angelico-restaurato/"
  ],
  "italy10_j11": [
    "Museo di San Marco · Tabernacolo dei Linaioli",
    "https://museitoscana.cultura.gov.it/gallerie/tabernacolo-dei-linaioli/"
  ],
  "italy10_l11": [
    "Museo di San Marco · Compianto and the payment in wheat",
    "https://museitoscana.cultura.gov.it/news/firenze-museo-di-san-marco-apre-al-pubblico-la-nuova-sala-del-beato-angelico-interamente-riallestita-grazie-al-contributo-dei-friends-of-florence/"
  ]
},`#A friar at the guild headquarters
§34§
^italy10_k11
§36§
^italy10_k11
#What happens at the edge of the gold
§39§
§40§
^italy10_k11
§42§
^italy10_j11
#Payment in wheat
§45§
^italy10_l11
#A name sewn into the picture
§48§
§49§
^italy10_u11
§51§
§52§
^italy10_u11
#A crown with a question inside
§55§
^italy10_u11
§57§
^italy10_u11
#What the hospital lost
§60§
§61§
^italy10_u11
§63§
^italy10_u11b
#An attribution that changed rooms
§66§
^italy10_u11b
§68§
^italy10_desert`)
})()

;
// research/profile-commissions-ii.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(2,{
  "r5Bardi": ["Opera di Santa Croce · Bardi Chapel, conservation and the painters’ working methods", "https://www.santacroceopera.it/en/news-events/restorationgiottocompleted/"],
  "study11_c2": [
    "Santa Croce · Bardi Chapel",
    "https://www.santacroceopera.it/en/places/bardi-chapel/"
  ],
  "study11_f2": [
    "Santa Croce · A painted story",
    "https://www.santacroceopera.it/en/giotto-and-the-bardi-chapel-restoration/a_painted_story/"
  ],
  "study11_a2": [
    "Louvre · Saint Francis receiving the stigmata",
    "https://collections.louvre.fr/ark%3A/53355/cl010064459"
  ]
},`#The contract we would like to have
§47§
§48§
^study11_a2
§50§
#What a family could see from outside
§52§
^study11_c2
§54§
§55§
^study11_a2
^study11_c2
#A father loses his temper
§59§
§60§
^r5Bardi
§62§
^study11_f2`)
extend(17,{
  "study11_d17": [
    "Uffizi · Pallas and the Centaur",
    "https://www.uffizi.it/en/artworks/pallas-and-the-centaur"
  ],
  "study11_f17": [
    "Uffizi · Primavera",
    "https://www.uffizi.it/en/artworks/botticelli-spring"
  ]
},`#Which Lorenzo owned the centaur?
§46§
§47§
^study11_d17
§49§
#The difficulty of dressing a heroine
§51§
§52§
^study11_d17
§54§
#The view above a piece of furniture
§56§
^study11_f17
§58§
§59§
^study11_f17`)
extend(12,{
  "paeleXray": ["Maximiliaan P. J. Martens · Patronage, p. 367 and notes 58–60, Cambridge Core", "https://www.cambridge.org/core/books/abs/early-netherlandish-paintings/patronage/F18AF096B7CF6D9F5FA5C43A33E4ABA8"],
  "paeleReading": ["Patronage · readable copy, search for Canon George van der Paele as patron", "https://www.academia.edu/128613805/Early_Netherlandish_Paintings_Rediscovery_Reception_and_Research"],
  "paeleCorpus": ["Groeningemuseum · Corpus, 1981, no. 9, p. 204 and documents on pp. 222–23 (Dutch)", "https://orfeo.belnet.be/bitstream/handle/internal/10027/CORPUS_01_-_GROENINGE_NL_-_1981.pdf#page=214"],
  "study11_a12": [
    "Musea Brugge · Van der Paele panel and original inscriptions",
    "https://collectie.museabrugge.be/en/collection/work/id/0000_GRO0161_I"
  ],
  "study11_f12": [
    "Musea Brugge · The canon’s foundation, p. 9",
    "https://www.museabrugge.be/volumes/general/PERSMAP_DEF_EN_mail_update.pdf#page=9"
  ]
},`#A second employer in Bruges
§41§
§42§
^study11_f12
#A sentence with two authors
§45§
^study11_a12
§47§
^paeleCorpus
§49§
^paeleXray
^paeleReading
§52§
#Reading without spectacles
§54§
^study11_a12
§56§
§57§
^study11_a12
§59§
^study11_f12`)
extend(21,{
  "study11_c21": [
    "Museum Boijmans Van Beuningen · The Pedlar",
    "https://www.boijmans.nl/en/collection/artworks/1556"
  ],
  "study11_e21": [
    "National Gallery of Art · Death and the Miser",
    "https://www.nga.gov/artworks/41645-death-and-miser"
  ],
  "study11_h21": [
    "National Gallery of Art · Kaywin Feldman on the oak panels, transcript",
    "https://www.nga.gov/stories/sound-thoughts-art/peter-sheppard-skaerved-and-hieronymus-boschs-death-and-miser"
  ]
},`#An inventory taken at the wrong moment
§35§
§36§
^study11_e21
§38§
#What a prosperous neighbour would recognise
§40§
§41§
^study11_e21
§43§
#The age of an oak
§45§
^study11_h21
§47§
^study11_e21
^study11_h21
§50§
^study11_c21`)
extend(1,{
  "study11_d1": [
    "The Met · Duccio and the Madonna and Child",
    "https://www.metmuseum.org/exhibitions/listings/2004/duccio"
  ],
  "study11_e1": [
    "The Met · Madonna and Child, object record",
    "https://www.metmuseum.org/art/collection/search/438754"
  ],
  "study11_g1": [
    "Opera della Metropolitana di Siena · Cathedral Museum, rose window",
    "https://operaduomo.siena.it/en/cathedral-museum/"
  ]
},`#Six metres of glass
§36§
§37§
^study11_g1
^study11_d1
§40§
#The short route to heaven
§42§
^study11_g1
§44§
#Two burns in a frame
§46§
^study11_d1
^study11_e1
§49§
§50§
^study11_d1`)
extend(26,{
  "study11_a26": [
    "Turismo Roma · Santa Maria della Pace",
    "https://www.turismoroma.it/en/places/chiostro-del-bramante"
  ],
  "study11_d26": [
    "Chiostro del Bramante · La storia",
    "https://www.chiostrodelbramante.it/la-storia/"
  ],
  "study11_g26": [
    "Vatican Museums · History of the gardens and the Belvedere",
    "https://www.museivaticani.va/content/museivaticani/en/patrimonio-naturale-archeologico/giardini/presentazione-giardini/giardini.html"
  ],
  "study11_vat": [
    "Vatican Museums · The Statues Courtyard",
    "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/museo-pio-clementino/Cortile-Ottagono/cortile-ottagono.html"
  ],
  "study11_z26": [
    "Vatican Museums · Laocoön, discovery and acquisition",
    "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/museo-pio-clementino/Cortile-Ottagono/laocoonte.html"
  ]
},`#A cardinal writes round a courtyard
§52§
^study11_d26
§54§
§55§
^study11_a26
^study11_d26
#Where the men sat
§59§
§60§
^study11_d26
§62§
#What Julius already had
§64§
^study11_g26
§66§
^study11_z26
§68§
^study11_vat`)
extend(20,{
  "study11_c20": [
    "National Galleries of Scotland · The Trinity panels",
    "https://www.nationalgalleries.org/art-and-artists/17481?artists%5B4944%5D=4944"
  ],
  "study11_h20": [
    "KIK-IRPA · Friedländer archive, The Trinity Altarpiece",
    "https://www.kikirpa.be/en/friedlaender/648"
  ],
  "study11_z20": [
    "National Galleries of Scotland · Portraiture in Scotland",
    "https://www.nationalgalleries.org/art-and-artists/features/portraiture-scotland"
  ]
},`#An order from Edinburgh
§32§
^study11_c20
§34§
^study11_z20
§36§
#Rank when the shutters open
§38§
^study11_c20
§40§
§41§
^study11_h20
^study11_c20
#The provost gets the music
§45§
§46§
^study11_h20
§48§
^study11_c20`)
extend(25,{
  "study11_g25": [
    "Florence 4D · Innocenti, high altarpiece, after Jean Cadogan, documents 26, pp. 351–57",
    "https://florence4d.org/s/florence4d/item/86"
  ],
  "study11_e25": [
    "Museo degli Innocenti · Adorazione dei Magi",
    "https://www.museodeglinnocenti.it/museo/percorsi-espositivi/arte/"
  ],
  "study11_f25": [
    "Museo degli Innocenti · History of the hospital",
    "https://www.museodeglinnocenti.it/en/museo/storia/"
  ]
},`#Three florins a month
§51§
^study11_g25
§53§
§54§
^study11_g25
#The man who could change the drawing
§57§
§58§
^study11_g25
§60§
^study11_g25
#Two children who cannot grow up
§63§
^study11_e25
§65§
§66§
^study11_e25
^study11_f25`)
extend(24,{
  "study11_a24": [
    "National Gallery · Three Panels from an Altarpiece, Certosa di Pavia",
    "https://www.nationalgallery.org.uk/paintings/pietro-perugino-three-panels-from-an-altarpiece-certosa"
  ],
  "study11_f24": [
    "National Gallery · The Archangel Raphael with Tobias",
    "https://www.nationalgallery.org.uk/paintings/pietro-perugino-the-archangel-raphael-with-tobias"
  ]
},`#The duke who ran out of patience
§50§
§51§
§52§
^study11_a24
#Two assistants hold hands
§55§
§56§
§57§
§58§
^study11_f24`)
extend(33,{
  "study11_a33": [
    "National Gallery · The Origin of the Milky Way",
    "https://www.nationalgallery.org.uk/paintings/jacopo-tintoretto-the-origin-of-the-milky-way"
  ],
  "study11_h33": [
    "Pinacoteca di Brera · Discovery of the Body of Saint Mark, 5959",
    "https://pinacotecabrera.org/en/collezioni/collezione-on-line/discovery-of-the-body-of-saint-mark/"
  ]
},`#The physician at the opening of the tombs
§47§
§48§
§49§
§50§
^study11_h33
#A case for a second commission
§53§
§54§
§55§
^study11_a33`)
})()

;
// research/profile-sitters.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(31,{
  "study12_31_0": [
    "National Gallery · Portrait of a Lady with the Attributes of Saint Agatha",
    "https://www.nationalgallery.org.uk/paintings/sebastiano-del-piombo-portrait-of-a-lady-with-the-attributes-of-saint-agatha"
  ],
  "study12_31_1": [
    "National Gallery · Portrait of a Lady",
    "https://www.nationalgallery.org.uk/paintings/sebastiano-del-piombo-portrait-of-a-lady"
  ]
},`#How to recognise a friar
§47§
§48§
§49§
§50§
^study12_31_0
#A warning carried in the hand
§53§
§54§
§55§
§56§
^study12_31_1`)
extend(32,{
  "study12_32_0": [
    "The Met · Venus and Cupid, 436918, including Tiffany Racco’s commentary",
    "https://www.metmuseum.org/art/collection/search/436918"
  ],
  "study12_32_1": [
    "National Gallery · Portrait of a Woman inspired by Lucretia, NG4256",
    "https://www.nationalgallery.org.uk/paintings/lorenzo-lotto-portrait-of-a-woman-inspired-by-lucretia"
  ]
},`#What could a wedding picture ask of a bride?
§45§
§46§
§47§
^study12_32_0
#Two pieces of paper
§50§
§51§
§52§
§53§
§54§
^study12_32_1`)
extend(34,{
  "study12_34_0": [
    "National Gallery · Unfaithfulness, NG1318",
    "https://www.nationalgallery.org.uk/paintings/paolo-veronese-unfaithfulness"
  ],
  "study12_34_1": [
    "Nicholas Penny · Four Allegories of Love, 2008, technical notes",
    "https://www.nationalgallery.org.uk/paintings/catalogues/penny-2008/four-allegories-of-love"
  ],
  "study12_34_2": [
    "National Gallery · Happy Union, NG1326",
    "https://www.nationalgallery.org.uk/paintings/paolo-veronese-happy-union"
  ]
},`#A letter meant for the ceiling
§50§
§51§
§52§
§53§
^study12_34_1
#Who could read the message?
§56§
§57§
^study12_34_0
§59§
§60§
^study12_34_2`)
extend(64,{
  "study12_64_0": [
    "National Gallery of Art · Who Is Vittore Carpaccio?, cycles for the scuole",
    "https://www.nga.gov/stories/articles/who-vittore-carpaccio-seven-things-know"
  ],
  "study12_64_1": [
    "Gallerie dell’Accademia · Commiato degli ambasciatori, cat. 573",
    "https://www.gallerieaccademia.it/en/opera/commiato-degli-ambasciatori/"
  ],
  "study12_64_2": [
    "Gallerie dell’Accademia · Hall XXI, chronology of the Ursula cycle",
    "https://www.gallerieaccademia.it/en/esps-opera-sala/hall-xxi/"
  ]
},`#The years it took to send an embassy
§50§
§51§
^study12_64_0
§53§
§54§
^study12_64_1
#A clock that tells the wrong time
§57§
§58§
§59§
^study12_64_2`)
extend(74,{
  "study12_74_0": [
    "Advancing Women Artists · Head and shoulders of a young woman, quoting Marzia Faietti",
    "https://advancingwomenartists.org/art-in-need/what-can-i-help-restore-now/plautillas-lady-quality-unexpected"
  ],
  "study12_74_1": [
    "Advancing Women Artists · Head of a youth in three-quarter profile",
    "https://advancingwomenartists.org/art-in-need/what-can-i-help-restore-now/nellis-youth-stored-and-restored"
  ],
  "study12_74_2": [
    "Advancing Women Artists · Nelli’s Sketches, conservation record",
    "https://advancingwomenartists.org/artists/plautilla-nelli/nellis-sketches"
  ]
},`#A woman who almost escapes the catalogue
§50§
§51§
§52§
§53§
^study12_74_0
#What counted as practice?
§56§
§57§
^study12_74_1
§59§
^study12_74_2`)
extend(13,{
  "study12_13_0": [
    "National Gallery · The Magdalene Reading, NG654, reconstruction and underdrawing",
    "https://www.nationalgallery.org.uk/paintings/rogier-van-der-weyden-the-magdalene-reading"
  ]
},`#A commission hidden behind a reader
§50§
§51§
§52§
^study12_13_0
#Keeping a figure in stock
§55§
§56§
§57§
^study12_13_0`)
extend(29,{
  "study12_29_0": [
    "National Gallery of Art · Giovanni Borgherini and His Tutor, provenance note 1, Vasari (1568)",
    "https://www.nga.gov/artworks/54757-giovanni-borgherini-and-his-tutor"
  ]
},`#An education in one fist
§48§
§49§
§50§
§51§
^study12_29_0
#What a son could show a visitor
§54§
§55§
§56§
^study12_29_0`)
extend(73,{
  "study12_73_0": [
    "French Ministry of Culture · Blois, Joconde M0271000335, inscription and dimensions",
    "https://pop.culture.gouv.fr/notice/joconde/M0271000335"
  ],
  "study12_73_1": [
    "National Museum of Western Art · P.2024-0004, inscription and dimensions",
    "https://collection.nmwa.go.jp/en/P.2024-0004.html"
  ]
},`#Two letters from Antonietta
§49§
§50§
§51§
^study12_73_0
#The second canvas
§54§
§55§
^study12_73_1
§57§
§58§
^study12_73_0`)
extend(30,{
  "study12_30_0": [
    "National Gallery · The Vendramin Family, NG4452, infrared and X-ray evidence",
    "https://www.nationalgallery.org.uk/paintings/titian-the-vendramin-family"
  ]
},`#The missing half of a family
§51§
§52§
§53§
^study12_30_0
#Moving the elder brother
§56§
§57§
§58§
§59§
^study12_30_0`)
extend(68,{
  "study12_68_0": [
    "Snijders&Rockoxhuis · Van Hemessen & Father, p. 15, Rest on the Flight into Egypt",
    "https://www.snijdersrockoxhuis.be/images/pers/persberichten/Persdossier_Van_Hemessen_EN.pdf#page=15"
  ],
  "study12_68_1": [
    "Snijders&Rockoxhuis · Van Hemessen & Father, p. 14, Nancy and Rockox attributions",
    "https://www.snijdersrockoxhuis.be/images/pers/persberichten/Persdossier_Van_Hemessen_EN.pdf#page=14"
  ],
  "study12_68_2": [
    "Snijders&Rockoxhuis · Van Hemessen & Father, p. 9, marriage and court service",
    "https://www.snijdersrockoxhuis.be/images/pers/persberichten/Persdossier_Van_Hemessen_EN.pdf#page=9"
  ]
},`#The woman under the paint
§53§
§54§
§55§
^study12_68_0
#Who gets the small figures?
§58§
§59§
§60§
^study12_68_1
§62§
^study12_68_2`)
})()

;
// research/profile-evidence.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(49,{
  "study13_49_0": [
    "National Gallery of Art · Early Netherlandish Painting, David biography",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/early-netherlandish-painting.pdf#page=80"
  ],
  "study13_49_1": [
    "French Ministry of Culture · Rouen 1803.4, Joconde 07290021339",
    "https://pop.culture.gouv.fr/notice/joconde/07290021339"
  ]
},`#How old is a self-portrait?
§53§
§54§
§55§
^study13_49_0
#A place among the saints
§58§
§59§
§60§
^study13_49_1`)
extend(52,{
  "study13_52_0": [
    "Uffizi · Madonna of Humility, inv. 1890 no. 9922",
    "https://www.uffizi.it/en/artworks/masolino-madonna-humility"
  ]
},`#How low is a humble Madonna?
§48§
§49§
§50§
#A precarious beginning for a biography
§52§
§53§
^study13_52_0`)
extend(53,{
  "study13_53_0": [
    "National Gallery of Art · Saint John in the Desert, provenance and visual description",
    "https://www.nga.gov/artworks/12146-saint-john-desert"
  ],
  "study13_53_1": [
    "National Gallery of Art · Landscape Painting teaching packet, Saint John",
    "https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/education/learning-resources/teaching-packets/pdfs/landscape-paintings-tp.pdf#page=4"
  ]
},`#The moment before a saint gets dressed
§54§
§55§
§56§
^study13_53_0
#Who taught him to stand like that?
§59§
§60§
^study13_53_1`)
extend(61,{
  "study13_61_0": [
    "Louvre · La Crucifixion, old number 41",
    "https://collections.louvre.fr/en/ark%3A/53355/cl020113186"
  ],
  "study13_61_1": [
    "Louvre · Déploration du Christ au tombeau, RF 1522, 68",
    "https://collections.louvre.fr/en/ark%3A/53355/cl020113212"
  ],
  "study13_61_2": [
    "Louvre · Le Christ en croix, RF 1523, 69",
    "https://collections.louvre.fr/en/ark%3A/53355/cl020113213"
  ]
},`#Three numbers for the same drawing
§54§
§55§
§56§
^study13_61_0
#Reading the Passion backwards
§59§
^study13_61_1
§61§
§62§
^study13_61_2`)
extend(81,{
  "study13_81_0": [
    "Arte.it · Cappella Brancaccio, commission and subjects",
    "https://www.arte.it/opera/cappella-brancaccio-5044"
  ],
  "study13_81_1": [
    "Treccani · Pietro Cavallini, Dizionario Biografico, Neapolitan attributions",
    "https://www.treccani.it/enciclopedia/pietro-cavallini_%28Dizionario-Biografico%29/"
  ]
},`#Who employed a royal painter?
§49§
§50§
§51§
^study13_81_0
#A name that arrived by argument
§54§
§55§
^study13_81_1`)
extend(82,{
  "study13_82_0": [
    "Berlin, Gemäldegalerie · Triptych, 1334, detailed German catalogue entry",
    "https://search.smb.museum/object/obj-865772"
  ]
},`#A rival’s picture, a year later
§55§
§56§
§57§
#A cup that travels faster than its owner
§59§
§60§
§61§
^study13_82_0`)
extend(83,{
  "study13_83_0": [
    "The Met · Belles Heures, fol. 187r, The Lion Finds the Missing Ass",
    "https://blog.metmuseum.org/artofillumination/manuscript-pages/folio-187r/"
  ]
},`#An ass goes missing
§54§
§55§
§56§
#An education at court
§58§
§59§
§60§
^study13_83_0`)
extend(127,{
  "study13_127_0": [
    "V&A · The Death of Ananias, Acts 5 and the first hanging",
    "https://www.vam.ac.uk/articles/the-raphael-cartoons-the-death-of-ananias"
  ],
  "study13_127_1": [
    "Vatican Museums · Life of Christ series, workshop and seasonal use",
    "https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/galleria-arazzi/serie-vita-cristo.html"
  ]
},`#A delivery missed in Rome
§46§
§47§
§48§
^study13_127_0
#Twelve hangings for two seasons
§51§
§52§
§53§
^study13_127_1`)
extend(129,{
  "study13_129_0": [
    "Brussels, Royal Museums · Job and Lazarus, inv. 1822, inscriptions",
    "https://fine-arts-museum.be/nl/de-collectie/bernard-van-orley-polyptiek-met-job-en-lazarus"
  ],
  "study13_129_1": [
    "Web Gallery of Art · central panel, architectural detail",
    "https://www.wga.hu/html_m/o/orley/virtue2.html"
  ]
},`#The painter signs a doomed building
§42§
§43§
§44§
^study13_129_0
#How much does a pillar weigh?
§47§
§48§
§49§
^study13_129_1`)
Object.assign(library.sources,{
 cat141_4:["Commons reproduction · Portrait of a Boy with Brown Hair, Kunstmuseum Basel",library.sources.cat141_4[1]],
 cat141_5:["Commons reproduction · Portrait of a Boy with Fair Hair, Kunstmuseum Basel",library.sources.cat141_5[1]],
 cat141_6:["State Hermitage Museum · Portrait of a Young Man, ГЭ-685","https://hermitagemuseum.org/digital-collection/38777"],
 cat141_7:["Commons reproduction · The Island of Utopia, Folger copy",library.sources.cat141_7[1]]
});
extend(141,{
  "r9HermCatalogue": ["State Hermitage · Western European Art catalogue, p. 171, monogram and material", "https://hermitagemuseum.org/uploads/files/publications/d41d8cd98f00b204e9800998ecf8427e1731921599.pdf#page=98"],
  "r9BaselVerso": ["Kunstmuseum Basel · Verso exhibition, Jörg Schweiger and his family arms", "https://kunstmuseumbasel.ch/en/file/7512/bac17df0/Verso_Saalbooklet_EN.pdf#page=11"],
  "study13_141_0": [
    "Morgan Library · Utopia, PML 19444, title border credits",
    "https://www.themorgan.org/exhibitions/online/holbein/utopia"
  ],
  "study13_141_1": [
    "Library of Congress · Mapping the Land of Utopia, 1518 map",
    "https://blogs.loc.gov/maps/2022/08/mapping-the-land-of-utopia/"
  ],
  "study13_141_2": [
    "Bavarian State Library · Basel edition, 1518, digital facsimile",
    "https://digitale-sammlungen.de/en/details/bsb00066811"
  ]
},`#A family reunion arranged by a printer
§44§
§45§
^study13_141_0
§47§
^r9BaselVerso
^r9HermCatalogue
^study13_141_2
#Fifty-four towns
§52§
§53§
^study13_141_1`)
extend(52,{
 "q15AnneCity":["Musei Civici Fiorentini · Sant’Anna and the fresco from the Stinche","https://cultura.comune.fi.it/riscossioneonline/dalle-redazioni/festa-di-santanna-nei-musei-civici"],
 "q15AnneLucy":["Uffizi · Identifying the saints at Santa Lucia de’ Magnoli","https://www.uffizi.it/en/news/restoration-domenico-veneziano-en"]
},`#A grandmother and a civic feast
§56§
^q15AnneCity
§58§
^cat52_1
§60§
~52_1/53_1
§62§
^q15AnneLucy
At Santa Lucia it takes a little local knowledge to appreciate why the woman at the edge has a particular claim upon the people in front of the altar. In the Sant’Ambrogio picture a stranger can see immediately why Anne matters to Mary. A Florentine would be well placed to explain what else she might mean on a July morning.`)
extend(53,{
 "q15MagnoliMarco":["Museo di San Marco · The rebuilding, Medici patronage and Angelico’s high altarpiece","https://museodisanmarco.blog/2020/11/18/langelico-a-san-marco-raccontato-da-padre-marchese-prima-puntata-la-pala-di-san-marco/"]
},`#Who gets the best place on the floor?
§63§
^q15MagnoliMarco
§65§
^cat53_1
~53_1/11_2
§68§
§69§
There is very little pavement left at the bottom of Domenico’s panel. Try kneeling in the space in front of John and you would find yourself on the church floor. That difference matters to the history of painting in Florence. The ability to plot a convincing depth gave a painter a choice about how much of it to surrender. Domenico spent a good deal of his allowance behind the saints, where the eye can wander among the trees. He kept their feet close enough to ours for an encounter in the street.`)
extend(45,{
 "q15LippiAnne":["Uffizi · Masolino and Masaccio, Saint Anne with the Virgin and Child","https://www.uffizi.it/en/artworks/saint-anne-masaccio"],
 "q15LippiLondon":["National Gallery · Verrocchio, The Virgin and Child with Two Angels, NG2508, including technical examination","https://www.nationalgallery.org.uk/paintings/andrea-del-verrocchio-the-virgin-and-child-with-two-angels"]
},`#What to do with two free hands
§56§
^q15LippiAnne
~45_1/52_1
§59§
§60§
^cat45_1
#A family of pictures
§63§
§64§
^q15LippiLondon
§66§
^q15LippiLondon
A changed headdress alone could hardly tell us who held the brush. What it does establish is particularly valuable for Filippo’s biography. A composition recognisable as a relative of his could still leave another ambitious artist with decisions to make. The distance between the two mothers’ hands is one measure of how much scope an inherited design allowed.`)
extend(55,{
 "q15FilPortico":["Uffizi · The high altar of Santa Lucia de’ Magnoli and its portico","https://www.uffizi.it/en/news/restoration-domenico-veneziano-en"]
},`#Two books and a window
§70§
§71§
^cat55_1
§73§
~55_1/53_1
§75§
^q15FilPortico
^cat55_1
That makes the distribution of attention in this picture rather pointed. The Strozzi arms can be seen from across a room. The people working beyond the arcade almost disappear at that distance. To give them as much time as we have just spent on a child’s fingers we have to come close and look past the splendid carving of a capital that gets in the way. The obstruction is part of what a household picture can tell us about a household.`)
})()

;
// research/profile-patrons-ii.js
;(()=>{
function extend(i,refs,text){
 const ch=library.chapters['a'+i]
 Object.assign(library.sources,refs)
 ch.refs=[...new Set([...ch.refs,...Object.keys(refs)])]
 ch.lines=[...ch.lines,...text.trim().split('\n').filter(Boolean)]
}
extend(11,{
  "study14_11_0": [
    "National Gallery of Art · The Adoration of the Magi, detailed study",
    "https://www.nga.gov/stories/articles/art-close-fra-angelico-and-fra-filippo-lippis-spectacular-adoration-magi"
  ],
  "study14_11_1": [
    "National Gallery of Art · The Adoration of the Magi, 1952.2.2",
    "https://www.nga.gov/artworks/41581-adoration-magi"
  ]
},`#A commission that outlived the friar
§71§
§72§
^study14_11_0
#What would a second painter inherit?
§75§
§76§
^study14_11_1
§78§
^study14_11_0`)
extend(14,{
  "study14_14_0": [
    "National Gallery · The Nativity, setting and provenance",
    "https://www.nationalgallery.org.uk/paintings/piero-della-francesca-the-nativity"
  ],
  "study14_14_1": [
    "National Gallery · Restoring Piero della Francesca’s Nativity",
    "https://www.nationalgallery.org.uk/behind-the-scenes/restoring-piero-della-francesca-s-nativity"
  ]
},`#The picture in the best bedroom
§50§
§51§
§52§
^study14_14_0
#What the damage seemed to explain
§55§
§56§
§57§
^study14_14_1`)
extend(16,{
  "study14_16_0": [
    "National Gallery · The Introduction of the Cult of Cybele at Rome, letter of 15 March 1505",
    "https://www.nationalgallery.org.uk/paintings/andrea-mantegna-the-introduction-of-the-cult-of-cybele-at-rome"
  ]
},`#Permission to employ a painter
§53§
§54§
§55§
#How to recognise a stone
§57§
§58§
§59§
^study14_16_0`)
extend(51,{
  "r8GentileGetty": ["Getty · Coronation of the Virgin, 77.PB.92, object record", "https://www.getty.edu/art/collection/object/103QS2"],
  "study14_51_0": [
    "Getty · What Was on the Other Side of This Painting?, discussion with Davide Gasparotto",
    "https://www.getty.edu/news/what-was-on-the-other-side-of-this-painting/"
  ]
},`#Which way did the picture travel?
§63§
^r8GentileGetty
§65§
§66§
#Two ways of receiving an honour
§68§
§69§
§70§
^study14_51_0`)
extend(56,{
  "study14_56_0": [
    "National Gallery · The Circumcision, technical examination and Volterra patrons",
    "https://www.nationalgallery.org.uk/paintings/luca-signorelli-the-circumcision"
  ]
},`#An infant with two painters
§57§
§58§
§59§
#Two ceremonies in one room
§61§
§62§
§63§
^study14_56_0`)
extend(62,{
  "study14_62_0": [
    "Gallerie dell’Accademia · Processione in piazza San Marco, cat. 567",
    "https://www.gallerieaccademia.it/opera/processione-in-piazza-san-marco/"
  ],
  "vSalis": ["Catalogo delle R.R. Gallerie di Venezia (1914), p. 165, no. 567 · the merchant and his son (Italian, PDF, 18 MB)", "https://upload.wikimedia.org/wikipedia/commons/e/e7/Catalogo_delle_R.R._Gallerie_di_Venezia_%28IA_catalogodellerrg00serr%29.pdf#page=197"],
  "study14_62_1": [
    "Miracoli della Croce Santissima, Venice, 1590 · the boy from Brescia and Bellini’s painting, leaf D2 recto (Italian, Austrian National Library, scan 31)",
    "https://api.onb.ac.at/iiif/image/v3/102EEC7F/uk4nGb4kRnHa1MA9/full/max/0/default.jpg"
  ]
},`#A miracle a painter could not have seen
§60§
^r8GentileHall
§62§
^study14_62_0
^vSalis
§65§
^study14_62_1
#Who saw the wound?
§68§
§69§
Try moving the father into the foreground and doubling his height. The picture would make its protagonist much easier to find. It would also surrender a little of the pleasure and authority that Gentile left in the hands of his employers.`)
extend(72,{
  "study14_72_0": [
    "Łańcut Castle Museum · Sofonisba, tools and pigments",
    "https://zamek-lancut.pl/?catid=2%3Auncategorised&id=299%3Asofonisba&view=article"
  ],
  "study14_72_1": [
    "Vasari on the gift drawing, in Emily Latham Moore, Giorgio Vasari’s Libro de’ disegni (Edinburgh, 2021), PDF p. 157",
    "https://era.ed.ac.uk/server/api/core/bitstreams/8393f1ff-e84e-4d3c-a956-bc2419645483/content#page=157"
  ]
},`#The colours waiting for a customer
§53§
§54§
§55§
^study14_72_0
#How a crying boy reached Florence
§58§
§59§
§60§
^study14_72_1`)
extend(79,{
  "study14_79_0": [
    "Italian national heritage catalogue · Lucca, Deposizione, 0900526749",
    "https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/0900526749"
  ]
},`#An attribution one storey high
§57§
§58§
§59§
#The work of taking down a body
§61§
§62§
^study14_79_0`)
extend(80,{
  "r9PisaMet": ["Carmen Gómez-Moreno · Giovanni Pisano at the Metropolitan Museum Revisited, p. 58", "https://resources.metmuseum.org/resources/metpublications/pdf/Giovanni_Pisano_at_the_Metropolitan_Museum_Revisited_The_Metropolitan_Museum_Journal_v_5_1972.pdf#page=8"],
  "study14_80_0": [
    "Rizzoli Education · Il pulpito della Cattedrale di Pisa, corner figures",
    "https://www.rizzolieducation.it/wp-content/uploads/2016/09/7_PDF_Pulpito_Cattedrale_Pisa.pdf#page=1"
  ],
  "study14_80_1": [
    "Web Gallery of Art · Pisa Cathedral pulpit, displacement and reconstruction",
    "https://www.wga.hu/html/p/pisano/giovanni/pulpit_p/index.html"
  ],
  "study14_80_2": [
    "Treccani · Giovanni Pisano, Il rientro a Pisa, December 1297 and March 1298",
    "https://www.treccani.it/enciclopedia/giovanni-pisano_%28Storia-della-civilt%C3%A0-europea-a-cura-di-Umberto-Eco%29/"
  ]
},`#The sculptor, the mason and the carpenter
§60§
§61§
§62§
^study14_80_2
#The privilege of walking round
§65§
^study14_80_0
§67§
^r9PisaMet
^study14_80_1`)
extend(128,{
  "study14_128_0": [
    "Galería de las Colecciones Reales · La revista de las tropas en Barcelona",
    "https://www.galeriadelascoleccionesreales.es/obra-de-arte/la-revista-de-las-tropas-en-barcelona/0ee2d908-205c-4389-8522-9f59b7de2cc4"
  ]
},`#Thirty-eight square metres of eyewitness testimony
§52§
§53§
§54§
#The cost of a legible name
§56§
§57§
^study14_128_0`)
})()
