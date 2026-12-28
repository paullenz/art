// P1600-02c: Grünewald's biography, collaboratively produced ensembles, and verified images.
;(()=>{
const refs={
  "r8GrRest": ["Musée Unterlinden · 2025 group brochure, technical findings from the restoration", "https://www.musee-unterlinden.com/wp-content/uploads/2025/05/2025_BROCHURE_GROUPE_ENG_V2.pdf#page=10"],
  "grBio": [
    "Städel Museum · Mathis Gothart Nithart called Grünewald, archival biography and catalogue",
    "https://sammlung.staedelmuseum.de/en/person/nithart-called-gruenewald-mathis-gothart"
  ],
  "grMock": [
    "Alte Pinakothek · The Mocking of Christ, inv. 10352",
    "https://www.sammlung.pinakothek.de/en/artwork/A9xlyorLWv"
  ],
  "grLaw": [
    "Städel Museum · Saint Lawrence, HM 36 (recto, permanent loan)",
    "https://sammlung.staedelmuseum.de/en/work/saint-lawrence"
  ],
  "grCyr": [
    "Städel Museum · Saint Cyriacus, HM 37 (recto, permanent loan)",
    "https://sammlung.staedelmuseum.de/en/work/saint-cyriacus"
  ],
  "grIsen": [
    "Musée Unterlinden · The Isenheim Altarpiece, commissioning and history",
    "https://www.musee-unterlinden.com/en/oeuvres/the-isenheim-altarpiece/"
  ],
  "grClosed": [
    "Musée Unterlinden · Isenheim Altarpiece closed",
    "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-closed/"
  ],
  "grOuter": [
    "Musée Unterlinden · Isenheim Altarpiece, outer wings opened",
    "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-outer-wings-opened/"
  ],
  "grInner": [
    "Musée Unterlinden · Isenheim Altarpiece, inner wings opened",
    "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-inner-wings-opened/"
  ],
  "grRest": [
    "Musée Unterlinden · Restoration of the Isenheim Altarpiece, 2018–2022",
    "https://www.musee-unterlinden.com/en/the-restoration-of-the-issenheim-altarpiece/"
  ],
  "grMad": [
    "Parish of Mariä Krönung, Stuppach · History of the Stuppach Madonna",
    "https://mariaekroenung-stuppach.drs.de/stuppacher-madonna/historie.html"
  ],
  "grEras": [
    "Alte Pinakothek · St Erasmus and St Maurice, inv. 1044",
    "https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV"
  ],
  "grTaub": [
    "Staatliche Kunsthalle Karlsruhe · The Crucifixion with Mary and John, 1523/24",
    "https://www.kunsthalle-karlsruhe.de/kunstwerke/Matthias-Gr%C3%BCnewald/Christus-am-Kreuz-zwischen-Maria-und-Johannes/BFA3025441F9DC4AEF4D8A93E3A788D0/?ailang=en"
  ],
  "grCarry": [
    "Staatliche Kunsthalle Karlsruhe · Carrying of the Cross (reverse of the Crucifixion panel)",
    "https://www.kunsthalle-karlsruhe.de/kunstwerke/Matthias-Gr%C3%BCnewald/Kreuztragung-Christi/B5671BFA442BBD3147C3118CEF1AB0BD/"
  ],
  "grSmall": [
    "National Gallery of Art · The Small Crucifixion, 46118",
    "https://www.nga.gov/artworks/46118-small-crucifixion"
  ],
  "grMaurice": [
    "Metropolitan Museum · Lucas Cranach's Saint Maurice, Bulletin 72:4 (2015)",
    "https://resources.metmuseum.org/resources/metpublications/pdf/Lucas_Cranachs_Saint_Maurice_The_Metropolitan_Museum_of_Art_Bulletin_v_72_no_4_Spring_2015.pdf"
  ]
};
Object.assign(library.sources,refs);
const works=[
  {
    "id": "66_2",
    "title": "The Mocking of Christ",
    "year": 1504,
    "date": "c. 1503–05",
    "medium": "Painting on spruce",
    "place": "Alte Pinakothek, Munich · 10352",
    "path": "plates/grun-mocking.jpg",
    "size": [
      1040,
      1550
    ],
    "rights": "https://www.sammlung.pinakothek.de/en/artwork/A9xlyorLWv",
    "credit": "Bayerische Staatsgemäldesammlungen – Alte Pinakothek München (image resized)|by-sa/4.0",
    "note": "109 × 73.5 cm. From the Carmelite church, acquired in 1803; original commission uncertain. Photo supplied by the collection, resized, CC BY-SA 4.0.",
    "source": "https://www.sammlung.pinakothek.de/en/artwork/A9xlyorLWv"
  },
  {
    "id": "66_3",
    "title": "Heller Altarpiece · Saint Lawrence",
    "year": 1510,
    "date": "c. 1509–10",
    "medium": "Mixed technique on fir",
    "place": "Städel Museum · HM 36 (Historisches Museum Frankfurt loan)",
    "path": "plates/grun-lawrence.jpg",
    "size": [
      444,
      1024
    ],
    "rights": "https://sammlung.staedelmuseum.de/en/work/saint-lawrence",
    "credit": "Städel Museum, Frankfurt am Main · loan from Historisches Museum · Public Domain (image resized)",
    "note": "99.1 × 43 cm. Stationary wing, recto; the reverse bears a column fragment. Source marks the reproduction Public Domain.",
    "source": "https://sammlung.staedelmuseum.de/en/work/saint-lawrence"
  },
  {
    "id": "66_4",
    "title": "Heller Altarpiece · Saint Cyriacus",
    "year": 1510,
    "date": "c. 1509–10",
    "medium": "Mixed technique on fir",
    "place": "Städel Museum · HM 37 (Historisches Museum Frankfurt loan)",
    "path": "plates/grun-cyriacus.jpg",
    "size": [
      438,
      1024
    ],
    "rights": "https://sammlung.staedelmuseum.de/en/work/saint-cyriacus",
    "credit": "Städel Museum, Frankfurt am Main · loan from Historisches Museum · Public Domain (image resized)",
    "note": "99.1 × 42.8 cm. Stationary wing of the same Heller ensemble, recto; reverse is independently catalogued. Source marks the reproduction Public Domain.",
    "source": "https://sammlung.staedelmuseum.de/en/work/saint-cyriacus"
  },
  {
    "id": "66_5",
    "title": "Isenheim Altarpiece · closed configuration",
    "year": 1514,
    "date": "1512–16",
    "medium": "Mixed media (oil and tempera) on limewood",
    "place": "Musée Unterlinden, Colmar · Isenheim ensemble",
    "path": "plates/grun-isenheim-closed.jpg",
    "size": [
      1550,
      960
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Isenheim_Altarpiece_%E2%80%94_FIRST_OPENING.jpg",
    "credit": "Gsimonov · Wikimedia Commons · CC0 1.0 (reconstruction resized)",
    "note": "376 × 534 cm (museum). Image reconstruction from photographs dated 14 December 2023; compares the traditional configuration, not present mechanical operation. One ensemble, not a separate artwork. Resized for the site.",
    "source": "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-closed/"
  },
  {
    "id": "66_6",
    "title": "Isenheim Altarpiece · outer wings opened",
    "year": 1514,
    "date": "1512–16",
    "medium": "Mixed media (oil and tempera) on limewood",
    "place": "Musée Unterlinden, Colmar · Isenheim ensemble",
    "path": "plates/grun-isenheim-first.jpg",
    "size": [
      1550,
      999
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Isenheim_Altarpiece_%E2%80%94_SECOND_OPENING.jpg",
    "credit": "Gsimonov · Wikimedia Commons · CC0 1.0 (reconstruction resized)",
    "note": "376 × 668 cm (museum). Image reconstruction from photographs dated 14 December 2023; compares the traditional configuration, not present mechanical operation. One ensemble, not a separate artwork. Resized for the site.",
    "source": "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-outer-wings-opened/"
  },
  {
    "id": "66_7",
    "title": "Isenheim Altarpiece · inner wings opened",
    "year": 1514,
    "date": "1512–16",
    "medium": "Painted panels and polychrome sculpture",
    "place": "Musée Unterlinden, Colmar · Isenheim ensemble",
    "path": "plates/grun-isenheim-second.jpg",
    "size": [
      1550,
      960
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Isenheim_Altarpiece_%E2%80%94_THIRD_OPENING.jpg",
    "credit": "Gsimonov · Wikimedia Commons · CC0 1.0 (reconstruction resized)",
    "note": "Painted wings by Grünewald; carved shrine by Niclaus of Haguenau, coloured by Grünewald's workshop (museum restoration analysis). Image reconstruction from photographs dated 14 December 2023; compares the traditional configuration, not present mechanical operation. One ensemble, not a separate artwork. Resized for the site.",
    "source": "https://www.musee-unterlinden.com/en/oeuvres/isenheim-altarpiece-inner-wings-opened/"
  },
  {
    "id": "66_8",
    "title": "Stuppach Madonna",
    "year": 1516,
    "date": "c. 1516 (dating approximate)",
    "medium": "Painted altarpiece panel",
    "place": "Parish church of Mariä Krönung, Stuppach",
    "path": "plates/grun-stuppach.jpg",
    "size": [
      1223,
      1550
    ],
    "rights": "https://commons.wikimedia.org/wiki/File:Stuppacher_Madonna_-_Gr%C3%BCnewald.jpg",
    "credit": "Fokus GmbH Leipzig via Wikimedia Commons · Public Domain Mark (image resized)",
    "note": "Central panel of the former Our Lady of the Snows altarpiece at Aschaffenburg. The parish describes its subsequent transfer and restoration.",
    "source": "https://mariaekroenung-stuppach.drs.de/stuppacher-madonna/historie.html"
  },
  {
    "id": "66_9",
    "title": "Saint Erasmus and Saint Maurice",
    "year": 1522,
    "date": "c. 1520–24",
    "medium": "Painting on limewood",
    "place": "Alte Pinakothek, Munich · 1044",
    "path": "plates/grun-erasmus.jpg",
    "size": [
      1184,
      1550
    ],
    "rights": "https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV",
    "credit": "Bayerische Staatsgemäldesammlungen – Alte Pinakothek München (image resized)|by-sa/4.0",
    "note": "226 × 176 cm. Made for Albrecht of Brandenburg's Neue Stift, Halle; Erasmus has traits of the patron. Photo supplied by the collection, resized, CC BY-SA 4.0.",
    "source": "https://www.sammlung.pinakothek.de/en/artwork/y7GE1yeGPV"
  }
];
for(const w of works){if(W[w.id])throw new Error('Duplicate work '+w.id);W[w.id]={id:w.id,a:66,title:w.title,year:w.year,path:w.path,size:w.size,file:null,rights:w.rights,credit:w.credit};A[66].keys.push(w.id);objectFiles[w.id]=[w.date,w.medium,w.place,w.note,['Museum record',w.source]];}
A[66].im='66_5';A[66].ev=[['c. 1475–83','Born in Würzburg; birth year uncertain'],['c. 1503–05','The Mocking of Christ'],['c. 1509–10','Stationary wings for Heller altarpiece, Frankfurt'],['1511–26','Documented payments from Mainz archbishops'],['1512–16','Isenheim Altarpiece, with Niclaus of Haguenau'],['c. 1516','Our Lady of the Snows altarpiece, Aschaffenburg'],['c. 1520–24','Saint Erasmus and Saint Maurice for Albrecht of Brandenburg'],['1523–24','Tauberbischofsheim retable'],['1526–27','Works in Frankfurt; drawing of Main mills for Magdeburg in 1527'],['1527–28','Halle; dies in 1528']];
A[66].p='Look at the three configurations of the Isenheim Altarpiece before selecting a single panel. Closed, its image of pain dominates; opened, colour, light and sculpture offer quite different possibilities of devotion.';
A[66].q='Mathis Gothart Nithart worked for ecclesiastical and mercantile patrons in the German-speaking lands. His named career, family and training remain imperfectly documented; his work in painting, drawing and engineering is unusually revealing.';
A[66].r='Compare the restrained outer wings of the Heller Altarpiece with the radiant Isenheim Resurrection and the court imagery of Saint Erasmus and Saint Maurice. How does the institution shape the kind of experience that the painter creates?';
const c=library.chapters.a66;c.lines=[...[
  "#A famous picture, a barely recoverable painter",
  "In 1531 Philipp Melanchthon named a painter called Matthias in the company of Dürer and Lucas Cranach among the foremost German painters. The identification of that Matthias with the creator of the Isenheim Altarpiece is a scholarly conclusion, not an explicit reference to the altarpiece in Melanchthon's account. It is nevertheless suggestive. The artist was recognized close to his lifetime, but the name by which he is now celebrated comes from a much later account. The seventeenth-century artist and biographer Joachim von Sandrart called him Matthaeus Grünewald. The name has persisted despite the archival discovery of forms of Mathis Gothart and Mathis Nithart rather than Grünewald in documents from his lifetime. The initials MGN on the surviving frame associated with the Aschaffenburg Virgin and in the Frankfurt paintings help to connect those documents, objects and names.",
  "The precise year of his birth is unknown. The Musée Unterlinden places it between 1475 and 1480 in Würzburg; the Städel's biographical entry suggests 1480 or 1483. Such variation tells us something about the state of the evidence, not a need to find a single precise date somewhere on the internet. Nor can we describe his parents, siblings, early friendships or a named apprenticeship securely. What survives of the estate includes artists' materials and clothing appropriate to work at a court. It names an adopted son as heir in Seligenstadt. But the boy's existence does not establish that the artist trained or maintained a shop in the town. An older identification of Grünewald with a different Mathis, a carver at Seligenstadt, has been rejected. This is a warning against joining two archival biographies merely because they have a few plausible features in common.",
  "His work was not confined to painting. Records associate him with designing buildings and hydraulic engineering as well as making drawings. These were not necessarily disconnected activities: the preparation of a drawn proposal, the ability to interpret another craft's work and the understanding of how materials responded to their environment could be valuable across several occupations. In the absence of records of training, they also give us an indication of the breadth of practical experience that this man acquired. The Städel identifies thirty-five or so surviving chalk drawings, an unusually valuable body of evidence for the activity of a painter of whom relatively few finished works survive.",
  "^grBio",
  "#The Upper Rhine and the possibilities offered by a court",
  "The map of Grünewald's career is not the map of the modern German nation. The archbishops of Mainz were simultaneously major ecclesiastical officeholders and political figures in the Holy Roman Empire. Their patronage might encompass decorated residences, devotional paintings, church furnishings, administrative engineering and the movement of craftsmen from one place to another. Aschaffenburg served as an important residence. The neighbouring regions and towns were themselves significant territories of sculpture, metalwork, printmaking and painting. Strasbourg and other Upper Rhine centres supported artisans and workshops with close connections to south German and Swiss art. Isenheim itself was located in this interconnected region. The modern location of an object in France does not contradict its association with German Renaissance art.",
  "In surviving records Grünewald emerges in Aschaffenburg and the orbit of two archbishops, Uriel von Gemmingen and Albrecht of Brandenburg. Payments linked to their service occur between 1511 and 1526. It would be misleading to assume that every surviving sacred commission came from the archbishops: the Isenheim retable was commissioned through a different institution, and the Frankfurt Heller wings had a mercantile patron. What the sequence reveals is the potential for a versatile maker to take commissions from several kinds of elite client and to put his skill at the disposal of different enterprises. We should not assume that a documented payment was for a particular surviving panel unless the record identifies it.",
  "^grBio",
  "#The Mocking of Christ: the art of refusing spectacle",
  "!66_2",
  "A surviving early painting now in Munich, generally dated about 1503–05, establishes that the startling emotional language of the Isenheim Crucifixion had a long development. Christ is blindfolded, his head inclined, his hands bound. He is surrounded by men whose bodies press into the shallow pictorial space. Rather than open the scene out into a spacious architectural setting so that the viewer can admire the arrangements of the figures, the painter builds a dense field of faces, cloth, rope and aggressive movement. The small differences in direction among the figures create a powerful sense of disturbance; the comparatively still figure of Christ becomes the centre of the disturbance without commanding it.",
  "Consider the role of realism here. The interaction of cloth, rope and hands is highly specific. It is certainly possible to recognize an interest in making material conditions credible. Yet the exaggerated expressions and staging actively construct a moral difference between the aggressors and their victim. This is not simple reportage. Compare the panel with an Italian representation of the same Passion sequence: in some Italian works the depth of space and the spectator's relative distance offer a different account of the relationship between suffering and looking. The Munich painting's date and provenance are catalogued; the precise first patron and original installation are not established merely by its subsequent acquisition from the Carmelite church during secularisation in 1803.",
  "^grMock",
  "#A meeting with Dürer through a commission: the Heller retable",
  "!66_3",
  "!66_4",
  "The Frankfurt merchant Jakob Heller commissioned an altarpiece for the Dominican church there. Dürer's painted centre and Grünewald's extraordinary stationary outer components demonstrate what it meant for an ensemble to draw upon several hands and media. It would be a mistake to use that commission to invent a personal apprenticeship or an intimate friendship between the two artists. The documentary relationship is that of contributions to a major shared enterprise. Dürer's correspondence with Heller, available elsewhere in this library, sheds light on the negotiations attending his own part of the undertaking, rather than automatically describing the contractual arrangements of another painter.",
  "The Städel retains the panels of Saint Lawrence and Saint Cyriacus on long-term loan from Frankfurt’s historical museum. The catalogue specifies fir wood for both nearly metre-high stationary panels, rather than the oak familiar from many Netherlandish wings. Lawrence holds his attribute, the gridiron, at the lower edge of a long vertical arrangement of robes and body. Cyriacus stands beside a much smaller figure whose dependence is signalled in scale and gesture. The restricted palette imitates solid carving without asking us to forget that these are two pictures on wood. The alternating pale and dark surfaces give a spectator a sense of weight quite different from a polished stone statue.",
  "These should be understood as two components of a much larger retable and not an original two-panel composition intended for an isolated museum wall. The back of each panel carries a fragment of a painted column, evidence of an earlier ensemble that cannot be understood fully from the normal frontal view. The Städel's catalogue supplies a record for each side. The surviving panel of Saint Lawrence includes the artist's initials. Compare the use of monochrome outer wings with Netherlandish altarpieces in which figures masquerade as sculpture when the painted wings are shut; the painted imitation may deliberately participate in the hierarchy of rich and restrained visual experience produced by opening or closing a retable.",
  "~66_3/66_4",
  "^grLaw",
  "^grCyr",
  "#Isenheim, 1512–16: a commission in a hospital chapel",
  "The object for which Grünewald is best known is an ensemble created with Niclaus of Haguenau, a specialist in sculpture. The Musée Unterlinden dates it to 1512–16, identifying the preceptor Guy Guers as the patron on behalf of the Antonite monastery at Isenheim. The order cared for sick people, notably those afflicted by the illness associated with contaminated rye which was often called Saint Anthony's fire. It is essential to distinguish the historical identification of this hospital and some of the disorders treated there from the modern ability to diagnose individual represented figures. The hospital setting provides strong evidence for the significance of suffering, intercession and healing in the paintings and carvings, but it is not a record of the precise medical condition, emotional reaction or movements of every patient.",
  "The thing made for the institution was considerably more complicated than a set of movable paintings. It occupied the chapel's high altar, was over human scale and integrated framing, painted wings, a predella and a richly coloured carved shrine. Its meaning depended on the configuration selected for different occasions in the liturgical year. A patient or member of the religious community could encounter quite different objects at different times while standing in much the same place. At some periods the most prominent image was Crucifixion, at others new birth and resurrection, and at the fullest opening a shrine dedicated to Saint Anthony. These transitions give the central difference between a polyptych and a succession of independent rectangular paintings.",
  "^grIsen",
  "#Closed: the body that connects worshipper and image",
  "!66_5",
  "Stand back from the closed view and consider what the painter has done with the horizontal crossbeam. The beam appears slightly bent under the burden it carries; the body, unlike many idealized images of the Crucifixion, is not shown as a harmonious or conventionally beautiful sequence of proportions. Fingers are extended into strained gestures, the feet are contorted, and the dark setting establishes the extraordinary presence of the body. The Virgin's white garment makes her collapse unusually conspicuous. The hands of Mary Magdalene intensify a movement directed upwards towards Christ. The artist supplies several ways of seeing and responding to the same event within one arrangement.",
  "On the right John the Baptist directs attention to Christ and to the lamb. His presence is a deliberate departure from the historical sequence of the biblical narrative, since he had died earlier. The figure therefore makes more sense as theological testimony than as an eyewitness to an actual place and time. Similarly the saints on the wings, Sebastian and Anthony, are connected with the protection of people suffering from illness and the institution's own intercessory practices. The scene below presents the lamentation over the dead body. One route through the work is thus from an image of suffering and sacrifice to the experience of mourning, framed by the possibility of the saints' aid. Its elaborate representation of bodily pain cannot be explained solely as the painter's fascination with cruelty.",
  "There is a useful difficulty in claiming that the image comforted the sick: the intended institution and the specific imagery provide strong reasons to propose such a function, but no surviving account allows us to reconstruct every worshipper's response. A person might feel distressed, consoled, terrified or reassured. The painting constructs a circumstance for contemplation; it cannot force a single experience. This distinction between an interpretative claim and a documented reception is particularly important in the study of objects intended to elicit intense emotions.",
  "^grClosed",
  "#Outer wings opened: the Incarnation changes the terms of vision",
  "!66_6",
  "The opening of the outer wings for major feasts, particularly feasts associated with the Virgin, reveals the Annunciation, the angelic concert, the Nativity and the Resurrection. The contrast with the closed view is exceptional. Light is not simply a means of modelling flesh or denoting where a window might be. It becomes a subject of painting. On the left the angel's encounter with the kneeling Virgin establishes the Incarnation; in the central portion the ornate canopy, extraordinary community of angelic musicians and Mary with the child combine heavenly and earthly associations. The ordinary vessels and domestic objects near the mother coexist with supernatural inhabitants.",
  "The right-hand panel of the Resurrection is one of the most striking inventions in European painting of this period. The radiant body seems to rise out of an obscurity produced in part by the surrounding soldiers and the grave. The space above is transformed from the depth of ordinary visible sky into a field of coloured light around the ascending figure. The colour appears to participate in the transformation of the body itself, dissolving contours in places and sharpening them elsewhere. Compare this with the treatment of Christ's skin on the closed face. If the first state insists upon the weight and particularity of suffering, the opened wings assert the possibility of transformation through what the material of paint does to the image of the body.",
  "Such a transition is impossible to experience in the same way if one sees only an isolated reproduction of the central Crucifixion. The acts of concealment and revelation are part of the historical object. The current museum displays the components to make their painted and sculptural surfaces accessible; the three views reproduced here are modern reconstructions of the configurations from photographs, not an assertion that the images now operate like an intact working altar.",
  "~66_5/66_6",
  "^grOuter",
  "#Inner wings opened: coloured sculpture, institutions and collective labour",
  "!66_7",
  "The innermost configuration reveals the carved shrine with the seated Saint Anthony flanked by Church fathers and smaller figures. Among these is the figure of the preceptor associated with the patronage of the work. The offering bearers are a reminder of the material livelihood of the institution. The carved predella contains Christ and the apostles. On the painted wings appear Anthony's encounter with Paul the Hermit and the assault on Anthony by demonic beings. The institution's namesake is therefore not merely one element of a larger Christological programme: he commands the shrine in its fullest state, with his life and exemplary struggle elaborated in a pictorial world of forest, open ground, strange bodies and extraordinary movement.",
  "The two wings are especially revealing when compared. The meeting of the hermits offers a prolonged encounter in a landscape in which the small creatures, plants, rocks and trees become almost independent objects of observation. In the Temptation panel, a greatly disturbed bodily and spatial order places the sufferer among fantastic monsters. Consider the range of pictorial invention required to create two sharply different spiritual experiences without relying on a change of medium. It is possible to compare these beings with Bosch's inventions of the same broad period; resemblance is a starting point for comparison, not proof of direct contact or a documented path of transmission.",
  "The distinction between painter and sculptor needs further qualification. The conservation project conducted from 2018 to 2022 examined the polychromy of the carved elements and the palette of the paintings. The museum reports that pigment comparison confirmed the participation of Grünewald's workshop in colouring the sculptures made by Niclaus. This is unusually concrete evidence of collaboration, and it makes a kind of modern catalogue distinction between a painting department and a sculpture department particularly misleading in this case. The colour of a carved face belongs to a carefully coordinated ensemble. We can recognize two named masters without claiming that either personally executed every visible portion.",
  "~66_6/66_7",
  "^grInner",
  "^grRest",
  "#The Stuppach Madonna: a very different conception of light",
  "!66_8",
  "A picture of the Virgin and child surviving at Stuppach is connected through historical research with the Our Lady of the Snows retable commissioned by the Aschaffenburg canon Heinrich Reitzmann. The surviving marked frame in Aschaffenburg is important evidence linking the separated components. The Stuppach parish recounts the picture's subsequent movement, including its transfer to the Teutonic Order at Bad Mergentheim and its arrival in Stuppach in 1812, after which it underwent further restoration. Its attribution to Grünewald was recognized in the early twentieth century. This is not a story of uninterrupted stable appreciation of an object by its maker's famous name.",
  "Compare the seated figure's bright draperies, the child, the flowers and fruit and the rainbow with the saturated supernatural radiance of the Resurrection. The Madonna inhabits a world where richly observed natural features can participate in theological meaning without becoming subordinated to a spectacle of pain. There are small pieces of architecture beyond the garden and paths through which the eye can move. The means of drawing an elaborate, particular world onto a support are as central to the painter's achievement here as the expressiveness of his depictions of the Passion. Avoid reducing Grünewald's colour to a psychological diagnosis of his personality; the varied imagery suggests the ability to respond to very different subjects and settings.",
  "^grMad",
  "^grBio",
  "#Albrecht of Brandenburg and a picture of ecclesiastical authority",
  "!66_9",
  "The meeting of Saint Erasmus and Saint Maurice, now in Munich, brings the artist's ecclesiastical patronage into unusually visible relation with his colour and attention to material surfaces. The Alte Pinakothek associates the commission with the Neue Stift in Halle and Albrecht of Brandenburg. In Erasmus's ecclesiastical costume and Maurice's splendid armour we find two complementary expressions of rank. The museum identifies Albrecht's physiognomy in Erasmus: a sacred image incorporates recognizable features of a living ecclesiastical patron. The saint's rich liturgical clothing, the ornamental details of his mitre and the bright divisions of the fabric have been made central to the pictorial encounter. Maurice, represented as a Black saint and soldier, is given the dignity and scale of the encounter's other protagonist, with a vividly worked suit of armour.",
  "The representation of Maurice has a wider context: Albrecht's religious foundations and collecting, and the visual presentation of the saints associated with his institutions. Lucas Cranach's own painting of Saint Maurice, now in the Metropolitan Museum, provides a valuable comparison. The different forms of armour, the modes in which the saints address their spectator and the specific purposes of the pictures matter. We should not assume the artists collaborated on these paintings simply because they shared a patronage context. The Met's specialist Bulletin includes extensive documentation of Albrecht's relic collections and devotional enterprises; use it to distinguish a claim about the institutional possibilities of a subject from an attribution of each object.",
  "~66_9/65_7",
  "^grEras",
  "^grMaurice",
  "#Later work, engineering and death",
  "The late Crucifixion in Karlsruhe, dated 1523–24, shows Christ between Mary and John in a dramatically restricted composition. It had originally been combined with the Carrying of the Cross on the other side of a panel belonging to the church at Tauberbischofsheim. The two painted surfaces were separated in the nineteenth century. This material fact changes our understanding of the images. What can now be compared side by side in digital reproductions was once a single object with the pictures on opposite faces; it would not have offered the same simultaneous comparison. The Kreuztragung, with the city and route toward Golgotha suggested in the composition, concentrates its energy on a close encounter between Christ and his tormentors. In both paintings the handling of the figure and the spectator's position are as important as the setting.",
  "^grTaub",
  "^grCarry",
  "The political and religious context of the artist's last years was far from stable. The German Reformation and Peasants' War placed territorial rulers, religious institutions and their clients under new pressures. It is tempting to attribute Grünewald's later changes of employment to a specific personal conversion or political loyalty. Such claims require explicit evidence; the fact that his employer was a major Roman Catholic ecclesiastical patron does not settle the painter's own beliefs. The extant records place his activity in Frankfurt in 1526–27, then at Halle in 1527. Magdeburg's commission in 1527 for a drawing of mills on the Main indicates how strongly the technical, practical side of his employment persisted alongside his painting. He died in Halle the following year. The surviving inventory is a better basis for reconstructing the material conditions of his life than romantic stories about a tortured genius.",
  "^grBio",
  "#The afterlife of the Isenheim work and how to study it today",
  "The retable remained at Isenheim until the French Revolution, when it was moved for safekeeping in 1792. In 1852 it was installed at the former Dominican convent of Unterlinden in Colmar; the museum opened the following year. Its installation history belongs alongside the material history. The museum records the removal of yellowed varnish in the 2018–22 treatment and examination of traces of damage from candles and metal fittings. They survive from repeated use and from the physical circumstances under which the wings were handled. Dark skies in earlier photographs cannot simply be taken as evidence of an original intention to paint in near-black colours. Nor can the colours on a screen establish the exact palette after treatment: the sources of light, photographic settings and subsequent image processing have their own history.",
  "^grIsen",
  "^grRest",
  "^r8GrRest",
  "To develop a defensible account, compare the three configurations of Isenheim and the Heller panels alongside the Small Crucifixion. Begin with the scale and original setting of each. Establish which named participants are documented and distinguish the evidence for the first institutional owners from visual conclusions about intended viewers. Identify where the figure of Christ is constructed through the spectator's close perception of the materially vulnerable body and where the painting asks the eye to imagine something outside ordinary visible experience. Then test the common assertion that Grünewald was a purely late-Gothic expressionist against the evidence of his monochrome panels, technical expertise, observed natural detail and multiple forms of patronage. A category should explain artistic choices, not merely describe our emotional response to his most famous picture."
],...c.lines];c.refs=[...new Set([...c.refs,...Object.keys(refs)])];
library.ties.push({ids:['a66','a43'],type:'One altarpiece, different responsibilities',text:'Dürer and Grünewald contributed to Jakob Heller’s Frankfurt commission. Compare the stationarity, monochrome and imitation of carving in Grünewald’s wings with Dürer’s reputation as an inventor of circulating designs. No apprenticeship or personal collaboration beyond the documented commission is established.',group:4,pics:['66_3','43_1']},{ids:['a66','a65'],type:'Patronage of Albrecht of Brandenburg',text:'Compare Saint Maurice in the two workshops’ paintings. The related devotional patronage matters, but does not establish that the artists worked on the same panel.',group:4,pics:['66_9','65_7']},{ids:['a66','a21'],type:'Monsters and moral imagination',text:'Compare the fantastical beings of the innermost Isenheim opening with the inventions of Bosch. Distinguish formal resemblance from documented workshop influence.',group:4,pics:['66_7','21_1']});
// Curated Commons source metadata rechecked 27 December 2026: the paintings are old, but these photographs have their own CC BY-SA terms.
W['22_4'].credit='Photograph: Justin Benttinen · Wikimedia Commons · resized, same licence|by-sa/4.0';
W['29_11'].credit='Photograph: Didier Descouens · Wikimedia Commons · resized, same licence|by-sa/4.0';
// Earlier curated images are resized as described in About; retain the existing photographer and CC licence, explicitly mark that transformation.
for(const w of Object.values(W))if(w.credit?.includes('|')&&!/resiz|crop|edit|adjust|modified/i.test(w.credit))w.credit=w.credit.replace('|',' · resized|');
})()
