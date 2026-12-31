const course=(()=>{
const extensions={
 2:["a81","Set the date of Cavallini’s mosaics beside the story of a Florentine invention of weight. What can Rome change about that story without a documented meeting?"],
 3:["a83","Compare a page turned in prayer with a panel approached on foot. Which movements could each maker anticipate?"],
 5:["a82","Compare the gold light of a sacred ground with the angel above the shepherds. What evidence makes illumination seem to arrive from a particular direction?"],
 6:["a79","Compare a seated figure with Nicola’s reclining Virgin. Where does the support take the weight, and how much of that effect could survive a change of medium?"],
 7:["a80","Follow the Pisani from the Siena contract to Pistoia. Which parts of civic authorship can a list of paid workers establish?"],
 9:["a51","Price the journey of the Magi in time as well as materials. Where does Gentile invite a close inspection that would interrupt a procession?"],
 12:["a52","Trace the triangle enclosing three generations. Can you assign its geometry to either Masolino or Masaccio on the evidence of the painted surface?"],
 17:["a56","Compare an emperor embedded in Signorelli’s ornament with a mythological figure in an independent painting. Which is easier to overlook?"],
 20:["a55","Compare the palace interior with papal Rome. Whose work is visible at the margins and what can a household document add?"],
 4:['a47','Trace the door in the Mérode Triptych. How could architecture admit a donor to an event painted before the wings existed?'],
 10:['a45','Compare Lippi’s intimate Madonna with the public scale of family patronage. Which details tell you who paid, and which merely invite intimacy?'],
 11:['a43','Try Dürer’s engraving as a counterexample to a competition panel. What does a repeated impression allow a judge to inspect that a unique relief makes difficult?'],
 13:['a47','Read the workshop attribution on the Mérode Triptych. Which claims about the donors depend on technical evidence for a sequence of additions?'],
 14:['a48','Take the halo away from the goldsmith. Which interpretation collapses? Return to the Arnolfini mirror and name a detail whose alteration would have an equally large effect.'],
 15:['a49','How might repeated appearances of the Holy Family affect a spectator differently from a single close view? Compare both panels before deciding.'],
 16:['a48','Compare the citizenship record of Petrus Christus with a travelling picture. What can each establish about movement between places?'],
 18:['a45','Read the Uffizi’s reservation about Lucrezia Buti. What would a name for a model add to your account of a sacred or mythological figure?'],
 19:['a50','Massys translated a grotesque head into a social exchange. What does this alternative use of facial expression expose about your reading of Leonardo’s company at supper?'],
 21:['a42','Follow the signed drawing into the engraving Big Fish Eat Little Fish. If Bosch’s name could sell an image he never drew, what is a Bosch-like monster evidence for?'],
 22:['a44','Compare the two viewing positions required by Holbein with your experience of Venetian surfaces. What does moving cost you in each case?'],
 23:['a66','Compare all three configurations of the Isenheim Altarpiece. What changes in its liturgical function, and what does the modern reconstruction allow you to infer about the experience of a sixteenth-century spectator?'],
 24:['a65','For an independent attribution study, distinguish the workshop, patron and individual painter in Cranach’s Saint Maurice and the Luther portraits. Compare the archive’s evidence for the Uffizi portrait of the elder painter.']
}
 const anchors={
  2:['a140','Write the elder Holbein’s label without mentioning either son. What does his Frankfurt commission tell you about the cost of treating a painter as a predecessor?'],
  18:['a141','Try hanging the Basel boys in both orders. What supports a claim that the panels belong together, and what evidence would let you name either sitter?'],
  14:['a139','Which object lets you name Saint Stephen? Compare the evidence for the unnamed seated bishop before deciding how much the Arnolfini mirror can prove.'],
  7:['a138','Compare the gate in Siena with the synagogue doorway in Regensburg. What would you miss about the power of each council if the image were your only evidence?'],
  9:['a137','Follow the White King to the dining table. What evidence would show that an imperial image intended to circulate actually reached its audience?'],
  15:['a135','Trace the path from Joseph’s hand to the angels in the palm. How does Schongauer put a sequence of events into a single view of the Holy Family?'],
  19:['a136','Cover the angels above Sebastian’s head. Can the hands below still tell you what is happening? Try the same experiment with one group at Leonardo’s supper.'],
  11:['t58','Trace the difference between Dürer’s print business and the competition for a unique relief. How does a circulating design change who can judge an artist?'],
  13:['t58','Set the early Netherlandish panel beside a Renaissance print. Identify what can travel through a portable impression and what depends on the original object.'],
  21:['t59','Read the section on Antwerp publishing. Separate the written evidence for who invented a design from the historical hypothesis about who would buy it.'],
  22:['t58','Compare northern engraving, Venetian painting and a portrait commissioned in England. Which differences are technical, which depend on the audience?'],
  23:['t59','Compare the regulation of sacred images across different cities and confessions. What evidence would establish a contemporary judgement of a specific picture?'],
  24:['t58','Construct a counterexample to a simple Italy-to-north model of the Renaissance. Use a named object and documented route of exchange.']
 }
function accessNote(n){
 const text={
  1:`If the Royal Collection record is unavailable, start with ${outside("https://www.nationalgallery.org.uk/exhibitions/past/lorenzo-lotto-portraits","the National Gallery’s exhibition on Lotto")}. It identifies the portrait and explains why objects matter in his work. Compare the angle of Odoni’s wrist with ${outside("https://www.nationalgallery.org.uk/paintings/titian-portrait-of-gerolamo-barbarigo","Titian’s projecting sleeve")}. You can defend a reading of the gesture even if you cannot verify the name of the statuette.`,
  2:`Read ${outside("https://dante.princeton.edu/cgi-bin/dante/DispPoemByTitle.pl?LINE=91-108&SECT=XI&TITLE=Purg","Dante’s Purgatorio XI, lines 94–99")} beside ${outside("https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-and-prophets-santa-trinita-maesta","the Uffizi entry for Cimabue’s Santa Trinita Madonna")}. Which source lets you say whose reputation grew? Try writing your second label from the figures beneath the throne.`,
  3:`For the missing screen, see ${outside("https://www.santacroceopera.it/en/catalogue-of-works/cimabue-crucifix/","Santa Croce’s account of the cross")}. For the weight of the body, find the word split across two lines as “corpo-” and “reità” in ${outside("https://bollettinodarte.cultura.gov.it/wp-content/uploads/Importer/1440600805198_04_-_Coletti_350.pdf#page=11","Coletti, PDF page 11")}. If the prayer link fails, use the opening of ${outside("https://www.franciscanmedia.org/st-anthony-messenger/notes-from-a-friar-st-francis-prayer-before-the-crucifix/","Roch Niemier’s essay")}. What does the speaker ask to be able to do?`,
  4:`Without the film, find the names of the six prophets in ${outside("https://www.ch-lachartreuse-dijon-cotedor.fr/patrimoine-culture/puits-de-moise/","the Chartreuse account")}. Use the two photographs at the top of this lesson. Draw the wing and add the reader’s head below it. Which photograph tells you where to put the head? What would you need to see to draw the far side of the wing?`,
  5:`Follow ${outside("https://warwick.ac.uk/fac/arts/ren/ugstudy/syllabus-t1-2022-23/term1/cennino_cennini_extracts.pdf#page=54","Cennini, chapters 133–35")}, from the preparation of the ground to the handling of the gold. Which step leaves a trace you can see in the photograph? ${outside("https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-known-as-the-rucellai-madonna","The Laudesi commission")} belongs to 1285. The later recipe gives you a procedure to test.`,
  6:`Try ${outside("https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-known-as-the-rucellai-madonna","Duccio’s Rucellai Madonna")} beside ${outside("https://www.uffizi.it/en/artworks/virgin-and-child-enthroned-surrounded-by-angels-and-saints-ognissanti-maesta","Giotto’s Ognissanti Madonna")}. The Uffizi gives two possible positions for Giotto’s panel. Would the angels at the foot of the throne look equally close to a spectator in both?`,
  7:`Find the tailor’s shop in ${outside("https://museocivico.comune.siena.it/opere/effetti-del-buon-governo-in-citta","the city")} and follow a journey out into ${outside("https://museocivico.comune.siena.it/opere/effetti-del-buon-governo-in-campagna","the countryside")}. Where does the traveller’s safety first become a question? If the film is unavailable, use these two Museo Civico entries to establish what is visible on either side of the gate.`,
  8:`Compare ${outside("https://cds.library.brown.edu/projects/Decameron/plague/effects/death_toll.php","Brown’s English account")} with ${outside("https://www.rm.unina.it/didattica/fonti/anto_bme/cap_XVII/XVII_2.htm","the Italian extract, p. 555")}. Look for the numeral in “E io Agnolo”. If one version is missing, cite the one you read and leave the translation question open. ${outside("https://assets.cambridge.org/052184/6641/excerpt/0521846641_excerpt.pdf#page=2","Steinhoff’s opening discussion")} reconstructs the argument you are testing.`,
  9:`Use ${outside("https://www.ch-lachartreuse-dijon-cotedor.fr/patrimoine-culture/puits-de-moise/","the Chartreuse’s account of the prophets")} for the site and ${outside("https://www.museabrugge.be/en/collection/work/id/0000_GRO0162_I","the Bruges record of Margareta")} for the frame. If the film fails, look up note 10 on PDF page 4 of Susie Nash’s article beside David. She gives a range of heights for the carved prophets. Mark that range on a wall beside you. How would your comparison change if you used the height of a stone block before carving? What happens if the portrait and the figure fill exactly the same space on your screen?`,
  10:`Start with the transfer of patronage in ${outside("https://www.smn.it/en/artworks/the-tornabuoni-chapel-maggiore-chapel/","Santa Maria Novella’s chapel history")}. Compare the named medal in ${outside("https://www.museothyssen.org/en/collection/artists/ghirlandaio-domenico/portrait-giovanna-degli-albizzi-tornabuoni","the Thyssen account of Giovanna")}. Draw one line for the person paying and another for the person portrayed. What evidence would connect a face in the fresco to either name?`,
  11:`Study ${outside("https://staticmy.zanichelli.it/catalogo/assets/9788808840202_04_CAP.pdf#page=17","the paired reliefs on PDF page 17")} before reading ${outside("https://www.finestresullarte.info/en/works-and-artists/the-1401-competition-that-changed-art-history-the-challenge-between-ghiberti-and-brunelleschi","Giannini and Baratta on Ghiberti and Manetti")}. If the museum discussion is unavailable, describe where each angel intervenes and compare your judgement with the two accounts of the result. Attribute the accounts to the authors who report them.`,
  12:`Where could a spectator stand? Compare ${outside("https://www.vam.ac.uk/articles/donatellos-david","the V&A on David by 1469")} with ${outside("https://www.smn.it/en/artworks/masaccios-holy-trinity/","Santa Maria Novella on the skeleton rediscovered in 1952")}. For the fresco’s return to its wall, see ${outside("https://www.finestresullarte.info/en/works-and-artists/a-new-painting-masaccio-s-trinity","Interguglielmi’s account")}. A date for either installation still leaves the first viewing conditions in question.`,
  13:`If the imaging paper is unavailable, turn to ${outside("https://visit.gent.be/sites/default/files/content/brochure/files/2020.01.27%20Restoration%20Ghent%20Altarpiece%20Synthesis.pdf#page=4","page 4 of the Ghent conservation account")}. Why could a visitor once count four ears on the Lamb? Set the restorer’s intervention beside ${outside("https://www.nationalgallery.org.uk/media/15730/billinge_campbell1995.pdf#page=6","the change to the bench in the Arnolfini Portrait")}. Which alteration took place while the picture was being painted?`,
  14:`In ${outside("https://www.nationalgallery.org.uk/paintings/catalogues/campbell-1998/the-arnolfini-portrait","Campbell’s catalogue for NG186")}, find the two figures in the mirror. Cover the inscription and decide whom the raised hand might address. Now put the words back. What do they add to ${outside("https://legacy-www.math.harvard.edu/archive/NatureEvidence_2012/R13.pdf#page=7","Panofsky’s case for a wedding, pp. 123–24")}?`,
  15:`Compare ${outside("https://canon.codart.nl/artwork/descent-from-the-cross/","Kemperdick on the Descent")} with ${outside("https://collectie.museabrugge.be/en/collection/work/id/0000_gro0204_i","the Bruges account of the Death of the Virgin")}. Follow the line of a wrist in each picture. On pp. 44–45 of the Prado study, figures 11 and 12 show Mary’s right hand beside John’s foot. The authors describe a longer, more open hand in the drawing, its direction echoing Christ’s. Where does the painted hand break that parallel? If the technical study is unavailable, base your argument on the painted gestures. How could you tell whether a particular viewer felt pity?`,
  16:`Find 28 May 1483 in ${outside("https://www.uffizi.it/en/online-exhibitions/nativity-2018","the Uffizi account of the journey to Florence")}. Which detail in Ghirlandaio’s shepherds would be hardest to explain as a coincidence? For the portfolio, use ${outside("https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2011/maesta-predella-panels","Gordon’s Documents")} or ${outside("https://www.cambridge.org/core/services/aop-cambridge-core/content/view/6B70B323BC04D13C7EBCDBB991B728CB/S0025727300072100a.pdf/div-class-title-4-epidemiology-of-the-black-death-and-successive-waves-of-plague-div.pdf#page=13","Cohn, p. 86, “Siena in June”")} to check the chronology of your witness.`,
  17:`In the Met entry for chest 16.155, Wolfram Koeppe turns from inventories of bedchambers to the relief of Ceres searching for her daughter. Which of those sources would help you place the furniture, and which would help you imagine a conversation in the room? If the marriage chest link fails, find the lettuccio in ${outside("https://www.uffizi.it/en/artworks/botticelli-spring","the Uffizi account of Spring")}. Compare the room it suggests with the freedom to omit figures in ${outside("https://irds-project.org/doc/1562/2434/","Isabella’s instructions for Perugino")}. What can you recover about a woman who ordered a picture that you cannot recover about someone who happened to live with one?`,
  18:`If Kline is unavailable, read Flora’s account in ${outside("https://upload.wikimedia.org/wikipedia/commons/7/76/The_Fasti_of_Ovid_%28IA_fastiofovid00ovid%29.pdf#page=162","John Benson Rose’s translation of Ovid’s Fasti, Book V, printed pp. 148–49")}. Mark the change of name. Where would you put that moment in ${outside("https://www.uffizi.it/en/artworks/botticelli-spring","Botticelli’s group of three figures on the right")}?`,
  19:`Read ${outside("https://www.ebible.org/eng-web/MAT26.htm#V20","Matthew 26, verses 20–29")} and ${outside("https://www.ebible.org/eng-web/JHN13.htm#V21","John 13, verses 21–30")} in the World English Bible Classic. Who dips a hand in the dish? Who gives away a piece of bread? Use ${outside("https://cenacolovinciano.org/en/story/a-powerful-theatrical-machine/","the museum’s seating plan")} to find a hand that your preferred account leaves unexplained.`,
  20:`Start with ${outside("https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta.html","the Vatican Museums summary of the ceiling contract")}. Compare the scheme first proposed with ${outside("https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/cappella-sistina/volta/storie-centrali.html","the nine central scenes")}. In ${outside("https://www.museivaticani.va/content/museivaticani/en/collezioni/musei/stanze-di-raffaello/stanza-della-segnatura/stanza-della-segnatura.html","the Room of the Segnatura")}, locate Philosophy in relation to Theology. What would a visitor have to turn away from to see the other wall?`,
  21:`For a text-only essay, compare ${outside("https://www.uvm.edu/~hag/bosch/gibson-bosch-iconography.pdf#page=17","Gibson, pp. 16–18")}, with ${outside("https://bpb-us-e1.wpmucdn.com/sites.psu.edu/dist/f/21472/files/2025/04/The-Garden-of-Earthly-Delights-Triptych-The-Collection-Museo-Nacional-del-Prado.html","Silva Maroto, Prado catalogue no. 46")}, on the horizon and the two fountains. Alternatively pair Gibson with a passage you can locate in Falkenburg’s film. Either route can earn full credit. A summary of the 2022 essay is a separate source.`,
  22:`Start with ${outside("https://archiv.badw.de/de/041766593/041766593.pdf#page=9","figure 2 on page 9 of Steinhart")}. Trace the seated figure before reading anyone’s description. This plate is credited to Rapp (1998). The scan on Commons names no book. Can you date an X-ray from the date of an upload? Alessandro Chiesa’s thesis (Ca’ Foscari, PDF 147) credits Mauro Pelliccioli with the 1939 examination at Antonio Morassi’s request. If the plate will not open, leave the outline blank and use the sleeve alone. For the sleeve in NG 1944, compare ${outside("https://www.nationalgallery.org.uk/media/16257/vol-34-cat-1-to-7-2013.pdf#page=26","figures 102 and 108 in the National Gallery Technical Bulletin")}. Which change can you trace in outline, and which needs a paint sample?`,
  23:`If the transcript is blocked, read ${outside("https://tile.loc.gov/storage-services/service/gdc/gdclccn/05/04/03/67/v2/05040367v2/05040367v2.pdf#page=45","Crawford’s English account, volume II, pp. 29–34")}. Who first mentions replacing the dog? Check the final ruling separately. If the film fails, follow the servants across ${outside("https://www.wga.hu/html_m/t/tintoret/5_1580s/3lastsup.html","Tintoretto’s San Giorgio supper")}. Which part of the argument needs a view of the room?`,
  24:`Use ${outside("https://www.ifa.nyu.edu/assets/pdfs/faculty/nagel_PDFs/What_counted_as_an_antiquity.pdf#page=4","Nagel and Wood, pp. 53–54")}, to ask what a Florentine architect might have taken for an ancient model. Then use ${outside("https://www.columbia.edu/itc/architecture/ockman/pdfs/week2/wolfflin.pdf#page=5","Wölfflin, pp. 30–31")}, to regroup the same loans by the effect of light. Which object changes neighbours? If the Baptistery link fails, attribute the historical interpretation to the authors.`,
 }[n]
 return text?'<details class="courseBox"><summary>If a reading is unavailable</summary><p>'+text+'</p></details>':''
}
const q15Optional={
 18:[['68_1','73_1','compare/68_1/73_1'],'Compare artists’ self-representations. Locate the easel, instrument, inscription and evidence of the support another person supplies. Test whether a description of family status changes the visual argument.'],
 21:[['a169','169_1','169_2','169_3','compare/169_1/169_2'],'Read Verhulst’s printer’s permit evidence. Distinguish design, publication and the block cutter’s work. Track the frieze as a sequence of impressions, then compare the book as a portable teaching tool.'],
 22:[['72_1','compare/72_1/32_7'],'Contrast the gestures of Philip II and Andrea Odoni. Mark the claim which depends on evidence of the earlier painted state.'],
 23:[['74_1','compare/74_1/25_3'],'Study Nelli’s painted meal at source. Compare techniques and what a meal painted for a refectory can tell us about a community’s theatre of devotion.'],
 24:[['a170','170_1','170_2','170_3','compare/170_2/161_3','connections/a170'],'Trace a Portuguese workshop from a property deed to a commission. Distinguish documented service, museum attribution, proposed reliance on Dürer’s prints and visual comparison. Open the three museum views at source.']
}
function further(n){
 const item=extensions[n]
 const context=anchors[n], extra=n===24&&!entry("a170")?null:q15Optional[n]
 return item||context||extra?'<aside class="courseBox catalogueVisit"><h3>From the catalogue · optional</h3>'+(item?link(item[0])+'<p>'+item[1]+'</p>':'')+(context?link(context[0])+'<p>'+context[1]+'</p>':'')+(extra?'<p>'+extra[1]+'</p><div class="row">'+extra[0].map(id=>id.startsWith('compare/')?link(id,'Open comparison'):id.startsWith('connections/')?link(id,'Explore reviewed connections'):link(id)).join(' · ')+'</div>':'')+'</aside>':''
}
function sourceAuditPanel(){
 const rows=syllabus.map((w,i)=>{
  const entries=w.readings.reduce((sum,id)=>sum+essays[id].refs.length,0)
  return '<tr><th scope="row">'+link('course/'+(i+1),String(i+1))+'</th><td>'+w.readings.map(id=>link(id)).join('<br>')+'</td><td>'+entries+'</td></tr>'
 })
 return '<details class="courseBox sourceAudit"><summary>Bibliographies by week</summary><p>Open a chapter to find its sources. Each reference counts once each time it appears in a required chapter. The same book may appear several times. Exercises and object records have further links. Some sources require library access.</p><table><thead><tr><th>Week</th><th>Required chapters</th><th>Entries</th></tr></thead><tbody>'+rows.join('')+'</tbody></table></details>'
}
const key='history-of-looking.course.v1'
const titles=['Looking, belief and the city','Objects in motion, arguments in paint']
const assessment=[
[6,'Close looking','750 words',10,'Where does a Madonna’s weight rest? Argue from three details in one picture. Distinguish the represented body, its support and the real panel.'],
[12,'Comparative essay','1,500 words',15,'How do two works in different media place a spectator? Compare what a particular viewer could see at each site. Distinguish an attested display from a proposed original setting. Test a rival reading and say where your comparison holds.'],
[16,'Source commentary','1,500 words',15,'Choose Duccio’s agreement of 9 October 1308 (Week 7 route) or Agnolo’s plague account (Week 8 route). Who is speaking, with what interests and at what distance from events? Test a specific claim against one object and one independent source. Identify the edition or intermediary you used and explain what the second source changes.'],
[21,'Historiography','2,500 words',20,'Do two readings of Bosch actually contradict one another? Identify the question each scholar asks, compare the evidence and test both against the same detail. Gibson and Silva Maroto can earn full credit. Cite the printed page and the catalogue entry with its paragraph. If you pair Gibson with the film instead, locate the passage by time. Consult the arguments in full where available. Distinguish an author’s words from a reviewer’s summary.'],
[23,'Timed visual analysis','90 minutes',15,'Choose an unfamiliar work in the timed paper. Spend 15 minutes locating three precise details, 55 building an argument and 20 testing a rival reading. Say what you would check in the catalogue and how it might change your case. The caption appears after you finish. Attribution is optional.'],
[24,'Independent research','5,000 words',25,'Choose one object by week 8. Frame a question by week 12. Gather an object record, primary evidence and two conflicting scholarly accounts by week 16. Draft by week 21. Revise in response to the strongest objection. End with a separate paragraph identifying the evidence that changed your mind most and where to find it. Explain the limits of studying a reproduction if you cannot visit.']
]
// Each prompt revisits existing work. The next deadline comes from the portfolio itself.
const portfolioPrompts=[
 "Keep your description of the gesture. In Week 6, try replacing a word about feeling with a description of where the hand bears weight.",
 "Take the adjective that did most to make Cimabue seem early. Would you use it if you saw his Madonna last?",
 "Save the two heights from which you imagined seeing the cross. Try each with a throne. Which parts of the seat disappear first?",
 "Note what the photograph lets you see from above. Before using a step as evidence, ask whether someone standing below could see its upper face.",
 "Carry one observation about gold into the Madonna essay. What could a moving spectator see that your photograph holds still?",
 "Read the essay without the adjectives. Can someone still find the three details and explain which surface carries which weight?",
 "Keep the Nine’s 1310 request with the Week 16 material. Can you locate a decision in the record that your imagined councillor would have found awkward?",
 "Keep a date that puts pressure on a causal argument. In the source commentary, explain how much would change if that date moved by a decade.",
 "Choose a pair in different media now. For each, draw the route by which a visitor might come close enough to see your chosen detail.",
 "Use the network to check one noun in your comparison. Have you called the patron a spectator without establishing who had access?",
 "Try your comparison on the two reliefs. What can a difference between them establish about a viewer, even if the jury’s reasons remain unknown?",
 "Swap the sites in your comparison. If the whole argument survives, give the original setting a more precise role or limit your claim about it.",
 "Return to the testimony you chose from Week 7 or 8. Put the claim that a material examination could test next to one it could never decide.",
 "Track a claim in each label back to its source. If both routes lead to the same catalogue, find another witness for the commentary.",
 "Take one verb such as “mourned” from the draft. Does it describe a figure in the work, a response the maker invited or a response somebody recorded?",
 "Circle the sentence where your second source changes your reading of the first. If you could lose it without altering the argument, explain what it corroborates.",
 "Save one inference about a household audience. When you reach Bosch, ask what would count as evidence that the proposed audience actually saw the picture.",
 "Apply the test without names to a single feature of the Garden. Decide what you need from an author once you have described it yourself.",
 "Keep the strongest objection intact when you revise. In the Bosch essay a reader should be able to reconstruct the case you eventually reject.",
 "Write the question each of your two scholars could answer from the evidence they use. Underline the words the two questions have in common.",
 "Could both scholars be right about your chosen detail? Write down the observation that would force them to give incompatible answers, or explain why none would.",
 "Hide the technical report and keep just the observation that led you to consult it. That is the point at which to ask for a check in the timed paper.",
 "Leave the timed answer as you wrote it. In the separate reflection, mark the first sentence the catalogue made you want to change and say why.",
 "Read your first description from Week 8 alongside the conclusion. Which detail did you once think incidental? Give it a place in the argument or explain why you dropped it."
]
function portfolioLink(n){
 const [week,title]=assessment.find(row=>row[0]>=n)
 const label=week===n?title+' · final check':'<a href="#course/'+week+'">'+title+' · Week '+week+'</a>'
 return '<p class="portfolioRoute"><b>'+label+'</b><br>'+portfolioPrompts[n-1]+'</p>'
}
const sources={
  7:['s7'],8:['p1','t7-ref-3'],11:['t9-ref-0'],
  13:['techz11'],14:['p1600EArn'],15:['r6Death'],16:['p1600EPort'],
  17:['t19-ref-0','t19-ref-3','t19-ref-4'],18:['t19-ref-2','t19-ref-1'],
  19:['debc50','debc51'],20:['reny9_0','r7Athens','reny10_0'],
  21:['debd30','debb32'],22:['stormPlate','v25r0'],23:['v26Lev','lev'],24:['v25r1']
}
let progress={}
try{progress=JSON.parse(localStorage.getItem(key))||{}}catch{}
function state(n){return progress[n]??={}}
function saveCourse(){
 const msg=$('#courseStatus')
 try{localStorage.setItem(key,JSON.stringify(progress));if(msg)msg.textContent='Saved in this browser.'}
 catch{if(msg)msg.textContent='Browser storage unavailable or full. Download your notes before leaving.'}
}
const galleryTasks={
 "2": [
  [
   "2_6",
   "2_7"
  ],
  "Compare the two encounters in profile. Which details would a witness inside the crowd struggle to see?"
 ],
 "3": [
  [
   "0_4",
   "2_5",
   "5_4"
  ],
  "Use the pre-flood photograph, the shortened cross and the painted removal of a body to distinguish three reasons why something might be missing."
 ],
 "5": [
  [
   "0_9",
   "1_2"
  ],
  "Estimate what will still be visible two metres away. How do the frame and the surface change your answer?"
 ],
 "6": [
  [
   "4_2",
   "4_4"
  ],
  "Follow Ambrogio from a single lap to a crowded throne. Who can approach the child in each picture?"
 ],
 "7": [
  [
   "3_7",
   "4_10",
   "4_11",
   "4_1"
  ],
  "Walk from the council chamber to the room of the Nine. Compare a sign of protection with a sign of coercion. Could the same object serve both purposes?"
 ],
 "8": [
  [
   "3_6",
   "3_2",
   "5_8"
  ],
  "Rank the evidence for a date. Separate a signature on a frame, a reconstruction of missing wings and a dated commission."
 ],
 "4": [
  [
   "6_10",
   "6_11",
   "6_15",
   "6_16"
  ],
  "Find the front of the lost cross. What evidence would persuade you to move one place around the pier?"
 ],
 "10": [
  [
   "7_1",
   "7_6"
  ],
  "Distinguish what the guild paid for from the details a later generation added."
 ],
 "11": [
  [
   "7_4",
   "8_8",
   "8_7",
   "8_4",
   "8_5"
  ],
  "Compare the trial pieces with the finished doors. Identify a comparison the judges could never have made."
 ],
 "12": [
  [
   "9_8",
   "9_1",
   "10_7",
   "10_3"
  ],
  "Follow the shadow and the silhouette. Which of these depend on where a spectator stands, and which on where the light falls?"
 ],
 "9": [
  [
   "11_14",
   "11_1",
   "11_2"
  ],
  "Choose a setting for a new Annunciation. What can a passing reader, a visitor at a high altar and an owner of a folding image do differently?"
 ],
 "13": [
  [
   "12_3",
   "13_6",
   "12_4"
  ],
  "Imagine three jobs arriving in a workshop. For each, separate what could be prepared away from the final support from what has to be fitted to it. Which answer can you check against physical evidence?"
 ],
 "17": [
  [
   "15_7",
   "15_4",
   "15_6"
  ],
  "Furnish a Florentine room for someone who enjoys horses. Use the width of each painting to plan where a guest would stand. Which two panels can you actually place in the same household?"
 ],
 "15": [
  [
   "20_2",
   "13_4",
   "19_1",
   "66_1",
   "66_6",
   "66_7"
  ],
  "Move from one deathbed to two visions of judgement. Find an act of care in each, then ask what the painted helper could do for a person actually lying in a hospital bed. As an alternative, measure the spread of the arms in Washington, then track the place of the cross through two openings at Isenheim. Distinguish a change of scale from a change in what the worshipper can approach."
 ],
 "16": [
  [
   "19_4",
   "20_4",
   "20_5",
   "25_4",
   "25_7"
  ],
  "Track Maria Baroncelli from Turin’s Jerusalem to the Florentine altarpiece. Which features locate her in a family, which in a sacred story? Use the enlarged flowers to test what a distant viewer could recognise. Then check the shepherds against the complete Sassetti panel. Give one reason for thinking Ghirlandaio saw Hugo’s work and one detail the comparison cannot explain."
 ],
 "18": [
  [
   "17_5",
   "17_14",
   "17_12",
   "17_13"
  ],
  "Prepare four museum labels of one sentence each. Attach a person’s name to an inscription, a documented location, a proposed likeness or a visual pun only where the evidence permits. Which name would you omit from a short label?"
 ],
 "22": [
  [
   "18_11",
   "18_8",
   "18_3",
   "18_10",
   "29_12",
   "22_102"
  ],
  "Choose a patch of light that crosses from a body to its setting, or seems to. Describe it using edges and changes in colour. What does a comparison with the other panels allow you to say about technique, and what would require technical examination? Compare two images of earlier decisions. Write a caption explaining why a zinc map and a published composite radiograph give different grounds for confidence."
 ],
 "14": [
  [
   "12_1",
   "12_10",
   "12_3"
  ],
  "Put a witness in the doorway, then remove the artist’s inscription. Which claims about the occasion still hold? Contrast the effect of restoring Margareta’s inscription and give one limit to the comparison."
 ],
 "21": [
  [
   "21_1",
   "21_4",
   "21_3",
   "21_5"
  ],
  "Write two descriptions of an ordinary animal or object that changes scale. Give the physical evidence first. Then try a moral reading and state what you had to supply from outside the picture. Test it on a second work."
 ],
 "19": [
  [
   "22_6",
   "22_4",
   "22_13",
   "22_100",
   "25_3",
   "22_101",
   "33_13"
  ],
  "Build a short account of a movement from a single sheet, a panel and a wall. Distinguish a change found under the surface from two poses drawn together or a gesture that simply looks momentary. Which would survive in a copy? Return to the Florentine refectory. Draw the axis of each room through the table and decide whether a visitor could locate Christ from the ceiling alone. Finish with one feature of the Venice drawing you cannot assign to a stage in the Milan design, then reposition the observer in San Giorgio Maggiore."
 ],
 "20": [
  [
   "26_3",
   "26_4",
   "26_5",
   "27_5",
   "28_4"
  ],
  "Draw a section through a painted room, an open court and an excavated foundation. Mark the position of a witness in each. Use one early design and the foundation account to explain why a visitor to Saint Peter’s might walk straight past the starting point of the project. For a second visit to the project, reconstruct the chapel in 1519 from the Sibyl’s painted seat to the woven scenes of papal succession. Which images could leave the room?"
 ]
}
const comparisonWeeks={17:["168_2","168_3","167_2"],2:["164_1","166_1"],6:["160_1","163_2"],10:["157_1","157_2"],8:["155_1","155_2"],18:["153_2","154_1","154_2"],22:["148_1","149_1","150_2"],11:["146_1","147_2"],21:["21_6","21_7"],5:['81_1','81_2'],12:['9_8','27_1'],15:['20_2','20_1'],9:['142_1','142_2','142_3','142_4'],14:['50_1','50_2','48_1'],3:['5_10','5_4'],4:['139_1','139_2'],7:['4_11','4_10'],13:['48_1','48_2','48_3'],16:["23_1","23_2","27_1","27_2"],19:["26_2","26_1"],20:["24_1","24_2","28_2","28_5"]}
function galleryTask(n){
 const task=galleryTasks[n]
 if(!task)return ''
 const [ids,question]=task
 const option={
  10:[comparisonWeeks[n],'What did the family buy?', 'Read the two paintings against the agreement for San José. Which decisions could a family leave open when it commissioned the work? Compare the Florentine guild with the Toledo executor on one point that would have mattered to a carpenter.'],
  17:[comparisonWeeks[n],'Who was expected in the forest?', 'Set Diana’s company beside the Florentine paintings. Compare the height of the action above the floor in the two houses. Would moving a painted panel be enough to change whom it addresses? Explain what would have to move at Hardwick.'],
  2:[comparisonWeeks[n],'Two makers of the same façade', 'Write a caption that credits the architect of the wall and the person who gave it a place in a book. Compare how much each could decide about the position of the spectator. Does the evidence for an individual inventor look different in the two media?'],
  6:[comparisonWeeks[n],'What carries the weight?', 'Take the question of support from the pulpit to these two later burials. Draw the contact between cloth, hands and the body. In which version could a bearer let go without a fall? Explain what the bottom edge hides.'],
  8:[comparisonWeeks[n],'How long does a frame live?', 'Try this later example against the evidence for a damaged fourteenth-century work. Make separate timelines for a portrait and its surround. When does a surviving name establish the identity of a maker? Give one reason why the lettering could be weaker evidence for the date of the whole object.'],
  18:[comparisonWeeks[n],'Three names in search of evidence', 'Begin with the signed apothecary and mark one detail you could have recognised without an inscription. Rank the independent evidence for naming each of the other two sitters. Carry your weakest test back to Botticelli and explain where it fails.'],
  22:[comparisonWeeks[n],'What can a court account buy?', 'Choose a salary, a gift and a payment for a journey from the linked lives. For each, write down the recipient and the activity. Which would let you put an artist’s name on a specific miniature? Give two independent reasons to qualify a label.'],
  11:[comparisonWeeks[n],'Who controls the first line?', 'Compare a written claim of authorship with the end of a Gospel reading. Make a thumbnail drawing of each in which you exchange the places of the two texts. Explain how the change affects which part of the page you read first.'],
  21:[comparisonWeeks[n],'Two journeys across a hinge', 'Open the first study and follow its source link to the traveller. Locate the join between the closed shutters. List what the traveller would lose if one half opened before the other. Open the second study and follow its source link to the three panels below the traveller. Choose a person following the wagon and name one consequence of the journey visible to you alone. Explain what an argument about temptation would lose if the outside were missing.'],
  5:[comparisonWeeks[n],'Who can read the gold?', 'Draw three equal areas of the ground. In each, outline a hand or vessel that interrupts the gold. Which gesture depends most on that empty space? Explain one limit imposed by the photographs.'],
  12:[comparisonWeeks[n],'A victory before or after the fight?', 'Cover the heads of both Davids and draw the line of weight through each body. Use a detail below the waist to place the action in time, then test your choice against the face.'],
  15:[comparisonWeeks[n],'The view from the floor', 'Mark where you could kneel closest to the bed and to the infant. Describe how a seated or kneeling figure makes room for you or cuts off your approach. Separate the effect of a painted obstacle from that of a trimmed edge.'],
  9:[comparisonWeeks[n],'A gift and a wage','Identify one object made under a documented commission and one proposed as a gift. Which name in your account of each transaction could be changed without disturbing the evidence? Cite one museum record and distinguish the workshop from the hand.'],
  14:[comparisonWeeks[n],'What the frame can say','Give a gesture at the ledge two incompatible meanings. Choose one of the shops and consider the evidence for a missing inscription or a later halo. Does that change your confidence in the meaning of the gesture? Explain why.'],
  3:[comparisonWeeks[n],'A hand suddenly goes slack','Draw the arm of the Virgin at the foot of the cross and one of Christ’s arms in the Deposition. Mark the point where somebody else takes the weight. Write a caption for a reader unable to see either image. Give the physical action before naming the emotion.'],
  4:[comparisonWeeks[n],'A shallow shrine','Use the same scale for two small plans. Which parts of each bishop could lie against a backboard? Explain one way a new finish might mislead you about the work of an apprentice.'],
  7:[comparisonWeeks[n],'The cost of getting through','Read “Five days to bring in the grain” in the Siena chapter. Draw the route of one traveller to the gate. Mark a point where the city might intervene. Distinguish something visible on the road from something known only through a historian.'],
  13:[comparisonWeeks[n],'Three thresholds in Bruges','Choose two of the three openings. Make a list of everything passing through each, including light. Which apparent opening turns out to be the most solid? Cite the museum evidence for one alteration that affects your answer.'],
  16:[comparisonWeeks[n],'Who gets to touch the body?', 'Choose one pair. List the supports a figure needs and the people entitled to handle it in the story. Test one inference about weight against an object record. End with a limit imposed by the photograph.'],
  20:[comparisonWeeks[n],'Who witnessed the exchange?', 'Follow the transfer of a key or ring. Draw the people who could actually see it. In Florence a wedding guest could dine in front of a painted pope. Explain the difference between being seen at a ceremony and being there.'],
  19:[comparisonWeeks[n],'A camera at the church door', 'Put one sentence about Bramante in each of two columns, visible from here and requiring a second view. Use the city guides to correct one sentence. Apply the same distinction to the photographed refectory in Milan.']
 }[n]
 // These are directions within the optional comparisons, outside the set readings.
 const passages={
  2:[["a164", "Lescot", "Two men named Pierre"], ["a166", "Du Cerceau", "A house with one side missing"]],
  4:[["a139", "Riemenschneider", "The gold bishop"]],
  7:[["t6", "Siena", "Five days to bring in the grain"]],
  9:[["a142", "De Werve", "What the title of an article can do"]],
  10:[["a157", "El Greco", "Two men called Martín"]],
  13:[["a48", "Petrus Christus", "What could be added to a portrait?"]],
  14:[["a48", "Petrus Christus", "A saint made and unmade"], ["a50", "Massys", "A sentence outside the picture"]],
  17:[["a168", "Abraham Smith", "An edge in two trades"]],
  18:[["a153", "Jean Clouet", "A witness who could write"], ["a154", "François Clouet", "Two signatures, two very different silences"]],
  19:[["a26", "Bramante", "The church that ran out of land"]],
  22:[["a148", "Lucas Horenbout", "An introduction without a journey"], ["a149", "Susanna Horenbout", "Two names in the space of a month"], ["a150", "Levina Teerlinc", "The price of going to see Elizabeth"]]
 }[n]
 const directions=passages?'<p class="hint">Where to read</p><ul>'+passages.map(([id,name,title])=>'<li>'+link(id,name+' · '+title)+'</li>').join('')+'</ul>':''
 const alternative=option?'<details class="courseBox"><summary>Optional comparison · 15 minutes · '+option[1]+'</summary><p>'+option[2]+'</p><ol>'+option[0].map(id=>'<li>'+link(id,label(W[id])+' · '+guidedWorks[id].heading)+'</li>').join('')+'</ol>'+directions+'</details>':''
 return alternative+'<details class="courseBox"><summary>Gallery seminar · '+guidedWorks[ids[0]].label+'</summary><p>'+question+'</p><ol>'+ids.map(id=>'<li>'+link(id,W[id].title+' · '+guidedWorks[id].heading)+'</li>').join('')+'</ol></details>'
}
function exportCourse(){
 const lessons=syllabus.map((w,i)=>{
 const d=state(i+1)
 return [`Week ${i+1} · ${w.title}`,d.done?'Complete':'Open',w.question, w.task, 'Portfolio reminder · '+portfolioPrompts[i], ...assessment.filter(([n])=>n===i+1).map(([,title,length,weight,task])=>title+' · '+length+' · '+weight+'%\n'+task), ...assessmentTools.extras(d), ...(foundations.cases[i]||[]).flatMap(([claim,challenge],j)=>d['claim'+j]||j===d.choice?['Claim · '+claim,'Objection · '+challenge,d['claim'+j]||'No reply yet']:[]), ...['initial','notes','reply','draft','portfolio'].filter(k=>d[k]).map(k=>({initial:'First impressions',notes:'Study notes',reply:'Tutorial response',draft:'Response',portfolio:'Portfolio essay'}[k])+'\n'+d[k])].join('\n\n')
 }).join('\n\n———\n\n')
 const visitsText=visits.exportNotes()
 const body=lessons+giottoSeminar.notes(progress.giotto)+perspectiveSeminar.notes(progress.perspective)+seminars.notes(progress)+papers.notes(progress)+yearTwo.notes(progress)+(visitsText?'\n\nGallery visits\n\n'+visitsText:'')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}))
 a.download='History-of-Looking-portfolio.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
const actions=`<div class="row"><button id="courseDownload">Download course notes</button><span class="hint" id="courseStatus" role="status">Progress and writing stay in this browser. Download a copy for your records.</span></div>`
const button=(n,label)=>`<a class="courseButton" href="#course/${n}">${label} →</a>`
function methods(n){
 return `<details class="courseBox"><summary>Ways of looking · seven methods to try</summary>
 <p>Use one question on an object you have already studied. Choose a different one tomorrow. Keep the two accounts side by side.</p>
 ${foundations.methods.map(([name,q,body,w])=>`<details><summary>${name} · ${q}</summary><p>${body}</p>${n===w?'':link('course/'+w,'Practise in week '+w+' →')}</details>`).join('')}</details>`
}
const sourcePractice={
 1:["Portrait A without adverbs","Read your description aloud, leaving out every word about the sitter’s mood. Which detail does the most work now?","The shoulder and the direction of the eyes can sustain several readings of the man’s expression. Keep the one you favour if you can explain what a second reading would leave out."],
 2:["A witness to fame","A caption calls Giotto a pupil of Cimabue and cites Dante. Which words can the citation carry?","Dante can support a claim about the painters’ relative reputations. To use Vasari for the meeting you would have to introduce a later storyteller. Leave the apprenticeship open unless you have separate evidence."],
 6:["The view from the floor","Choose an architectural detail of Giotto’s throne. Imagine the panel on a partition, then on a side altar. Does your sentence about the detail need changing?","A step may project towards you in either position. Its alignment with the real floor depends on the height of the installation. The Uffizi gives two possible positions. Keep both in play."],
 8:["An awkward date","A classmate wants to explain the difference between the two Annunciations by the plague of 1348. What would you put in the margin?","The paintings date to 1333 and 1344. They give you evidence of earlier variation. To ask whether that variation narrowed or widened, you now need comparable commissions from after the epidemic."],
 15:["The bend of a body","Imagine finding a later carved version of Mary’s pose. Where would it belong in a paragraph about the first viewers of Rogier’s painting?","The carving might make an excellent last sentence about the design’s later life. A first viewer’s response is harder to recover. Explain which part of Kemperdick’s interpretation the pose alone allows you to test."],
 18:["One figure twice?","Cover the catalogue. Which detail would persuade a friend that two adjacent women could represent successive moments of a single transformation?","Give the flowers a precise starting point and trace where they reappear. The Uffizi supplies names and a story. Your description should let a sceptic follow the proposed sequence before accepting either."],
 21:["Two accounts of a fountain","Put the two explanations side by side. Can both be true of the same patch of paint?","A damaged structure could recall its counterpart in Eden while the act of drinking recalls a poem. A disagreement about the best explanation can survive agreement about the danger. Say which detail costs your preferred account most effort."],
 23:["The dog in the transcript","Write one sentence about the proposed change to the dog. Keep every speaker in view.","Veronese told the tribunal that the prior had reported a proposal to put Mary Magdalene in the dog’s place. The sentence is cumbersome for a good reason. Shortening it to a direct order would change the evidence."],
 24:["Two clocks in Florence","Would the consecration date of the Baptistery alone settle the question of whether an architect took it for an ancient building?","A date helps place the building in a chronology. To reconstruct its reputation, look for a dated account of what people thought they were seeing. Even a widely repeated tradition would leave room for individual doubt."],
 "10": [
  "Two ways to identify a sitter",
  "Cover the Madrid label. Write down what you could use to recognise Giovanna in the Visitation. Then add the evidence of the medal in one sentence.",
  "A likeness can connect two images while leaving both sitters unnamed. The medal brings a written name into the comparison. Cite the Thyssen entry and say which step still depends on your eye."
 ],
 "11": [
  "A verdict in thirty words",
  "Draft a museum label for the two competition panels. Give Ghiberti and Manetti room for one claim each.",
  "Try this opening. “Ghiberti recalled an outright victory. Manetti later described an offer to share the work that Brunelleschi declined.” Use your remaining words to explain why the distinction matters."
 ],
 "12": [
  "Which year goes on the label?",
  "Write two short entries for a conservation chronology, one for the discovery and one for redisplay. Mark the entry that another reader could challenge.",
  "Interguglielmi places discovery in 1951. The church puts it in 1952. Both accounts support a reunited view in 1952. A label about that view can give a year with greater confidence."
 ],
 "13": [
  "Reading a prediction",
  "Fold a sheet of paper in half. On the left sketch the position of the nostrils from the mercury map in figure 2. On the right draw them from the photograph after cleaning.",
  "Compare the height of each pair against the same landmark on the head. The map records an element. The comparison with the cleaned surface tests the identification of a painted feature."
 ],
 "14": [
  "How far does the signature take us?",
  "A draft label reads “Van Eyck tells us he witnessed the marriage.” Revise it twice, first for a transcription and then for a proposed interpretation.",
  "Quote fuit hic in the transcription. “Van Eyck was here” translates the words. A wedding and the painter’s legal role would each need a further argument. Give them separate sentences."
 ],
 "16": [
  "What could the carriers know?",
  "Give the sixteen men one sentence in a history of painting. Add a second sentence about what Ghirlandaio might have seen. Which verb would you defend most firmly?",
  "The Uffizi records the arrival and the waiting men. A date of 1485 for Ghirlandaio’s panel allows time for a visit. To turn that opportunity into a documented visit you would need another source."
 ],
 "17": [
  "Audit the instructions",
  "Imagine that Perugino has asked to leave out one small incident and one of the four principals. Draft Isabella’s reply using the final clause of the instructions.",
  "The phrase quatro prime protects the four protagonists. Quote the permission to reduce the cast alongside it. A convincing reply must explain why the two requests would receive different answers."
 ],
 "19": [
  "An earlier Judas",
  "Write a caption for the upper left of the Windsor drawing. Now write one for the episode to its right. Put the two possible arrangements beside the mural. If you have only the Venice sheet, compare the near-side diner with Judas in Milan. How much of his face can you see in each?",
  "On the Windsor sheet Judas sits on the near side at the left and rises to take bread at the right. Their positions on the paper alone cannot establish which idea came first. With the Venice sheet, try drawing the sightline from the viewer to the diner’s cheek. A difference in visibility is easier to demonstrate than a sequence of designs."
 ],
 "20": [
  "A brief for a ceiling",
  "Give a classmate the 1508 terms without showing the finished vault. Ask them to sketch a distribution of figures and compare their scheme with the central scenes.",
  "Allow twelve apostles in the pendentives and ornament elsewhere. Explain which part of the finished ceiling requires a change to that brief. A difference between plan and execution tells us little on its own about who proposed the change."
 ],
 "22": [
  "Write a condition note",
  "A catalogue draft says “The sitter wore purple.” Replace it with two sentences, one about the sample in figure 108 and one about the likely appearance of the painted sleeve.",
  "A sample answer might read “The upper layers contain ultramarine, red lake and lead white. Some red lake has probably faded, so the painted sleeve may once have looked more purple.” The garment itself remains a separate question."
 ],
 3:['A view from the nave','Sketch two possible heights for the screen. Mark the parts of the cross you could see from the same seat in each reconstruction. Which sentence in your account would you have to change if the cross hung elsewhere?','A good answer keeps the measured dimensions fixed and labels the hanging height as a proposal.'],
 4:['A disputed occasion','Write the shortest museum label you can for the Well of Moses. Then add one sentence about Nicopolis using Susie Nash’s argument on pp. 997–998. Underline the verb that signals how certain you are.','Keep the patron and the site in the first sentence. Name Nash in the second and say what evidence would help decide whether the monument commemorated the campaign.'],
 5:['A trace of use','Write a caption for the candle marks on the small Duccio. Would you carry that caption over to the Rucellai Madonna?','Give the location of the damage on the small frame. A claim about candles before the other panel needs evidence from its own setting.'],
 7:['A claim about security','Cover the gallows. Write a sentence about safety on the road. Restore the gallows and revise the sentence for someone who might fear the government’s punishments.','Account for the presence of both the scroll and the body. Say whose idea of security the image might express and what you would need to know about an actual journey.'],
 9:['Who is speaking?','Turn the first person on Margareta’s frame into a third-person catalogue entry. Keep every piece of information you can justify. What has the change in grammar cost you?','Distinguish the voice offered to a reader from the person who composed the words. The inscription can give an age without settling who chose the wording.']
}
function lesson(n){
 const task=sourcePractice[n]
 const [title,prompt,...lines]=foundations.lessons[n-2]
 return `<div class="courseText"><small>Looking laboratory · 30 minutes</small><h2>${title}</h2>${input('initial',prompt)}
 ${lines.map(l=>{
 if(l==='&')return vaultStudy()
 if(l==='%')return guidedLooking('course'+n)
 const text=l.slice(1)
 if(l[0]==='#')return `<h3>${text}</h3>`
 if(l[0]==='!')return figure(text)
 if(l[0]==='~')return link('compare/'+text,'Compare both works with shared zoom →')
 if(l[0]==='?'){
 const [question,answer]=text.split('|')
 return `<details class="courseBox"><summary>${question}</summary><p>${answer}</p></details>`
 }
 if(l[0]==='@'){
 const [label,url]=foundations.sources[text]
 return `<div class="reading-link">${outside(url,label)}</div>`
 }
 return `<p>${l}</p>`
 }).join('')}${task?`<h3>${task[0]}</h3><p>${task[1]}</p><details class="courseBox sourcePractice"><summary>Check your argument</summary><p>${task[2]}</p></details>`:''}</div>`
}
function challenge(n,d){
 const choices=foundations.cases[n-1], [before,after]=foundations.revisions[n-1]
 return `<div class="argument"><small>Tutorial · 15 minutes</small><h2>Defend a position</h2>
 <p>Choose a claim you are willing to defend. Read the objection and use one detail to answer it. Each position keeps its own answer. Switch between them to compare your arguments.</p>
 <fieldset><legend>My starting claim</legend>${choices.map(([label],i)=>`<label><input type="radio" name="claim" value="${i}" ${i===d.choice?'checked':''}><span>${label}</span></label>`).join('')}</fieldset>
 <div id="objection" aria-live="polite">${choices[d.choice]?.[1]||''}</div>
 ${input('reply','Your defence or change of mind')}
 <details class="courseBox"><summary>Compare a first draft with a revision</summary><p><i>${before}</i></p><p>${after}</p>
 <p>Identify one claim the revision has given up and one it has made easier to check. What further objection could you raise?</p></details></div>`
}
function wireLesson(n,d){
 const guide=main.querySelector('.guided')
 if(guide)initLooking(guide)
 if(n===20)wireVault(main.querySelector('.vaultStudy'))
 for(const el of main.querySelectorAll('input[name="claim"]')){
 el.onchange=()=>{
 d.choice=+el.value
 const reply=$('#reply')
 reply.disabled=false
 reply.value=d['claim'+d.choice]||''
 reply.oninput()
 $('#objection').textContent=foundations.cases[n-1][d.choice][1]
 saveCourse()
 }
 }
}

function board(){
 const done=syllabus.filter((_,i)=>state(i+1).done).length
 const next=syllabus.findIndex((_,i)=>!state(i+1).done)+1
 const resume=progress.last&&!state(progress.last).done?progress.last:next
 main.innerHTML=`<div class="course">
 <div class="courseCover"><div><small>Year One &nbsp; / &nbsp; 1250–1576</small>
 <h1>The making of<br>European art</h1><p>What can you reasonably claim about a painting after ten minutes in front of it? Begin with two strangers in Venice.</p>
 <div class="row">${button(resume||1,!next?'Revisit week 1':progress.last||done?'Continue week '+resume:'Begin week 1')}<span>${done} of 24 Year One weeks complete</span></div>
 </div><a href="#32_7" aria-label="View Lorenzo Lotto’s Andrea Odoni"><span>Lorenzo Lotto, <i>Andrea Odoni</i> · 1527 ↗</span></a></div>
 <section><div class="courseIntro" style="margin-top:42px"><div><small>Year One · Terms 1 and 2</small><h2>How to use this course</h2></div>
 <div><p>Start with an object, try an explanation and see what survives the reading. By the end you should be able to analyse unfamiliar works, weigh a document against a picture and defend an interpretation against an informed objection.</p>
 <p>The current review covers Western Europe from 1250 to 1600. This first syllabus concentrates on Italy and the Low Countries. Allow about two hours for the weekly core, or six to eight with independent reading and portfolio work. Start the shared project notebook in week 8.</p>
 <p>The <a href="#course/23">90-minute visual analysis in week 23</a> is one of six portfolio assignments. The <a href="#course/final">three-hour Year One final</a> has its own mark.</p>
 <p>Choose a research object you can visit twice if possible. Keep your first account so you can compare it with your revised argument. You can open the same research notebook in any lesson from Week 8 onwards.</p></div></div>
 ${sourceAuditPanel()}
 ${academicPractice.progression(assessment)}
 <details class="courseBox"><summary>Portfolio · six assignments and marking guide</summary>
 <p>Use the weights for self-assessment. Keep long essays in your own documents and use the weekly notebook for arguments and working notes. This is independent study. Optional tutor feedback carries no academic credit.</p>
 ${assessment.map(([n,t,length,weight,task])=>`<h3>${link('course/'+n,t)}</h3><small>Week ${n} · ${length} · ${weight}%</small><p>${task}</p>`).join('')}
 <h3>Reviewing your work</h3><p>Allocate 30 marks to precise visual evidence, 25 to the strength of the argument, 20 to critical use of appropriate sources, 15 to engaging a serious alternative and 10 to clarity and attribution. In the timed paper use the 20 source marks for identifying what would need checking and why.</p>
 <p>Give credit for making a serious rival case under the alternative reading. Under argument, identify the sentence that explains why one account works better, where each applies or why a choice remains open. Listing two possibilities earns no extra credit for deciding between them. Choose the weakest paragraph and rewrite it. A strong answer makes a claim another viewer could dispute, locates the relevant evidence and explains what could change the conclusion.</p>
 <p>In Week 12, give credit for showing how a viewer’s position changes the comparison. A well-placed doubt about access can make a stronger case than a confident account of a visit. In Week 16, follow the evidence back to its makers. Award source marks for explaining the independence and limits of the records, and argument marks for the use made of them.</p></details>
 <p class="fieldBack"><a href="#course/giotto">Year One debate · Giotto and the banker →</a></p>
 <p class="fieldBack"><a href="#course/perspective">Year One debate · Brunelleschi and the mirror →</a></p>
 ${seminars.links()}
 ${papers.links()}
 <p class="fieldBack">${link('visits','Oxford &amp; London gallery guides →')} · Take the course into the galleries with a 20, 75 or 120 minute visit.</p>
 ${marking.records()}
 ${methods(0)}
 ${actions}
 ${titles.map((title,t)=>`<div class="courseTerm"><small>Term ${t+1} &nbsp; / &nbsp; Weeks ${1+12*t}–${12+12*t}</small><h2>${title}</h2>
 ${syllabus.slice(t*12,t*12+12).map((w,i)=>{
 let n=12*t+i+1
 return `<a class="weekRow" href="#course/${n}"><small>${String(n).padStart(2,'0')}</small>${img(w.pair[0],'')}<div><h3>${w.title}</h3><span>${w.question}</span></div><small>${state(n).done?'✓ Complete':n<=foundations.cases.length?'Full lesson':'Study guide'} →</small></a>`
 }).join('')}</div>`).join('')}
 <div class="courseBox"><h2>After Week 24</h2>
 <p>Bring your Week 23 reading of the tribunal and your Week 24 thesis to a final revision session. Separate the painter’s reported words from your own view of his picture. Then put your notes away for the ${link('course/final','Year One final examination')}. Year Two is a working draft. Its lessons begin with Term 4. The numbering skips Term 3, so you can go straight from Week 24 to ${link('course/y2w01','the first week of Year Two')}.</p>
 <p id="laterProgress">${[...yearTwo.weeks.keys()].filter(id=>progress[id]?.done).length} of ${yearTwo.weeks.size} Year Two weeks complete</p></div>
 ${yearTwo.board(progress)}
 </section></div>`
}
const input=(id,label)=>`<label class="courseNote">${label}<textarea id="${id}" aria-describedby="${id}Count"></textarea></label><div class="hint" id="${id}Count"></div>`
const first=()=>`<div class="courseText"><small>Looking laboratory · 15 minutes</small>
<h2>Keep the labels covered</h2><p>Imagine these men have just turned towards you. Which one expects an answer? Spend a minute with each portrait. Enlarge either image to inspect a detail. Write down where you looked first and the route your eye took next.</p></div>
<div class="coursePair">${['30_4','32_7'].map((k,i)=>`<div><button class="blind" onclick="show('${k}')" aria-label="Enlarge portrait ${i?'B':'A'}">${img(k,i?'A bearded man surrounded by sculpture, one hand extended':'A bearded man turning over a large blue sleeve')}</button><small>Portrait ${i?'B':'A'} · Select to enlarge</small></div>`).join('')}</div>
<div class="courseText">
${input('initial','Record five things you see and one impression you cannot yet explain.')}
<h2>The most expensive word in a description</h2>
<p>Consider the sentence “He turns proudly towards us.” You could probably persuade a sceptical companion that the man in A has turned. There is the shoulder, presented almost broadside to us, and there are the eyes, looking in quite a different direction. Now try persuading your companion of the word “proudly”.</p>
<p>You might point to the lifted brow. Your companion might see an enquiry there. For the price of one adverb you have undertaken to explain the inner life of a stranger dead for centuries. It is worth finding out how much support the rest of the picture can give you.</p>
<h3>Start at the bottom</h3><p>Run a finger along the ledge in A. Where does the light strip disappear? Where does it reappear? Cover the elbow with a piece of paper and look at the head again. A very large part of the picture has gone, yet you can still recognise the man. What have you lost?</p>
<p>The narrow ledge supplies a measure of distance. We know what it would feel like to rest an elbow there. We can lend the sitter our own experience of a hard edge pressing into a forearm. That helps us to place him, even though the painter has told us extraordinarily little about the room.</p>
<h3>Try the other arm</h3><p>In B follow the folds of dark cloth until you find the palm. Take a small object and hold it out in the same way. Now imagine somebody stepping forward to take it. Do your fingers tighten? How much would have to change for an invitation to inspect something to become an offer to give it away?</p>
<p>The second hand lies at the chest. Cover it. The outstretched arm now has less competition for your attention. Restore it and consider whether the most important object in the picture could be the one that is hardest to see.</p>
<details class="courseBox"><summary>Reveal the sitters, records and an alternative reading</summary>
<h3>A · Titian, <i>A Man with a Quilted Sleeve</i></h3>
<p>The National Gallery catalogues this canvas as <i>Portrait of Gerolamo (?) Barbarigo</i>, about 1510, NG1944. Keep that question mark. The material on which it is painted is more securely established than the name of the sitter. At 81.2 × 66.3 cm the canvas is large enough for the elbow to come disconcertingly close to the scale of a real one. Measure that rectangle on a wall and stand an arm’s length away.</p>
<p>${outside('https://www.nationalgallery.org.uk/paintings/titian-portrait-of-gerolamo-barbarigo','National Gallery · object record')} · ${link('30_4','Image and credit')}</p>
<h3>B · Lorenzo Lotto, <i>Andrea Odoni</i></h3>
<p>This portrait is signed and dated 1527. The Royal Collection identifies the small figure as Diana of Ephesus and the object at Odoni’s chest as a cross. Its catalogue offers a reading in which Christianity takes precedence over the ancient gods. Read the wording carefully. At what point does identification give way to interpretation?</p>
<p>${outside(library.sources.odo[1],'Royal Collection · RCIN 405776')} · ${link('32_7','Image and credit')}</p>
<p>You have just covered Odoni’s hand for a few seconds. For decades readers of the painting faced a similar difficulty. Peter Humfrey reports that a restorer painted over the crucifix in 1952–53. Treatment for the 1997 exhibition brought it back into view. Try the experiment again, this time hiding only the crucifix. What might the little figure in the other hand mean among all those fragments of sculpture?</p>
<p>${outside('https://www.nga.gov/sites/default/files/migrate_images/content/dam/ngaweb/research/publications/pdfs/lorenzo-lotto.pdf#page=175','Peter Humfrey · Andrea Odoni, entry 28, pp. 161–64 (PDF 172–75, 72 MB)')} · On p. 164 find the paragraph on overpainting. Which part of Humfrey’s argument could a conservator check? Where does he begin to guess what Odoni wanted to say?</p>
<h3>A case against my first impression</h3><p>I took the extended hand as an invitation. Yet Odoni has arranged matters so that I can see the statuette only from the angle he chooses. His hand supports it, his fingers still surround it, and his eyes seem to register my response. He could be examining my qualifications as a visitor. The outstretched hand might increase the social distance between us.</p>
<p>That last sentence is vulnerable. A visitor could feel flattered to be shown a prized possession. What evidence about visitors to this household would help you decide? Keep an unanswered question in the margin.</p></details>
<h3>Three levels of confidence</h3>
<p><b>Observation.</b> The blue sleeve interrupts the top edge of the ledge. Another viewer can check the claim by looking.</p>
<p><b>Inference.</b> The overlap brings the sitter towards our side of the ledge. A viewer might agree about the edge yet experience the ledge as a barrier.</p>
<p><b>Historical claim.</b> The sitter chose this pose to assert his rank. This needs independent support. Who made the decision about the pose? What other uses did contemporaries make of it?</p>
<p>Mark your opening notes with O, I or H. If a sentence needs two letters, split it. Keep the daring part of the sentence and decide how to test it.</p>
<h3>${sourcePractice[1][0]}</h3><p>${sourcePractice[1][1]}</p><details class="courseBox sourcePractice"><summary>Check your argument</summary><p>${sourcePractice[1][2]}</p></details></div>`
function week(n){
 const w=syllabus[n-1],d=state(n),due=assessment.find(a=>a[0]===n)
 if(!location.hash.startsWith('#walk/'))progress.last=n
 main.innerHTML=`<section class="course week">
 <div class="courseNav">${link('course','← Course overview')}<span>Term ${Math.ceil(n/12)} &nbsp; / &nbsp; Week ${n} of 24</span></div>
 <h1>${w.title}</h1><p class="lead">${w.question}</p>
 <div class="courseText"><small>By the end of this week</small><p>${w.aim}</p></div>
 ${n===1?first():`<div class="coursePair">${w.pair.map(k=>figure(k)).join('')}</div>`}
 ${n>=2&&n<=foundations.cases.length?lesson(n):''}
 <div class="courseText"><small>Object study · 25 minutes</small><h2>Compare the works</h2><p>${w.lab}</p>
 <a class="more" href="#compare/${w.pair.join('/')}">${w.pair.some(k=>W[k].external)?'Compare the works · open the source image separately':'Open both works with shared zoom'} →</a>
 
 ${n===11?'<p><a href="#8_5">See the later Abraham panel →</a> Find two episodes sharing its square field. Explain why it would make poor evidence for the jury’s decision.</p>':''}
 ${galleryTask(n)}${setReading(n,n-1)}${further(n)}${accessNote(n)}
 <h2>Reading seminar</h2><p>Allow 45 minutes. Read the first essay closely, then use the remaining reading to challenge your first impression. Record one passage you could cite, including its section heading.</p>
 <ol>${w.readings.map(id=>`<li>${link(id)} <span class="hint">· ${entry(id).kind}</span></li>`).join('')}</ol>
 ${sources[n]?.some(k=>library.sources[k]?.[1])?`<small>At the source</small><ul>${sources[n].filter(k=>library.sources[k]?.[1]).map(k=>`<li>${outside(library.sources[k][1],library.sources[k][0])}</li>`).join('')}</ul>`:''}
 ${[7,8,16].includes(n)?`<p class="hint">${n===16?'<a href="#course/7">Week 7 · the Nine</a> · <a href="#course/8">Week 8 · Agnolo</a>':'<a href="#course/16">Week 16 commentary · '+(n===7?'Duccio’s agreement and the Nine':'Agnolo and the burial records')+'</a>'}</p>`:''}
 ${n===1?`<p>Read “An elbow at the window” and “The collector receives a visitor” in particular. The two painters have made very different uses of a sleeve. What is each able to tell you about the space beyond the frame? Give one reason to distrust the answer you have just given.</p>`:''}
 ${[2,10].includes(n)?'<p><a href="#course/giotto">Research seminar · What did the banker buy? →</a></p>':''}
 ${[11,12].includes(n)?'<p><a href="#course/perspective">Research seminar · The hole in the evidence →</a></p>':''}
 ${seminars.links(n)}
 ${papers.links(n)}
 ${visits.lesson(n)}
 ${input('notes','Study notes · details, sources and objections')}
 ${n<=foundations.cases.length?challenge(n,d):''}
 ${methods(n)}${academicPractice.reading(n)}
 <h2>Make your case</h2><small>Independent writing · 35 minutes</small><p>${w.task}</p>
 ${portfolioLink(n)}
 ${due?`<div class="courseBox"><small>Portfolio ${assessment.indexOf(due)+1} · ${due[2]} · ${due[3]}%</small><h3>${due[1]}</h3><p>${due[4]}</p><p class="hint">${n===23?'Finish and lock your timed answer before consulting the catalogue. Keep the weekly exercise separate.':'Complete this longer task in your own time.'} Use the marking guide on the course overview.</p></div>`:''}
 ${n>=8&&n<=24?'<details class="courseBox" id="projectPlan"></details>':''}
 ${n===23?assessmentTools.examPanel:''}
 ${input('draft','Your response')}
 ${marking.panel(n,due)}
 <details class="courseBox"><summary>Review your answer</summary><ol>
 <li>Underline the sentence a reader could most reasonably dispute.</li>
 <li>Can a reader find the exact detail that led to it? Name its location.</li>
 <li>Check your historical claims against the source. Preserve any uncertainty about dates, identity or attribution.</li>
 <li>Give the strongest rival explanation a full sentence. What would make you change your mind?</li>
 </ol><p>${n===1?'Return to your first impressions. Identify one adjective you can now defend more precisely and one you would withdraw.':'Reread this week’s question. Answer it in a single revised sentence and keep both versions.'}</p></details>
 ${actions}
 <label class="finishWeek"><input type="checkbox" id="weekDone" ${d.done?'checked':''}> I’ve completed week ${n}</label>
 </div><div class="courseNav">${n>1?link('course/'+(n-1),'← Week '+(n-1)):link('course','← All weeks')}${n<24?button(n+1,'Week '+(n+1)):button('','Review course')}</div></section>`
 for(const id of ['initial','notes','reply','draft']){
 const el=$('#'+id)
 if(!el)continue
 const field=()=>id==='reply'?'claim'+d.choice:id
 el.disabled=id==='reply'&&d.choice==null
 el.value=d[field()]||''
 function count(){const n=el.value.trim().split(/\s+/).filter(Boolean).length;$('#'+id+'Count').textContent=n+(n===1?' word':' words')}
 el.oninput=()=>{d[field()]=el.value;count();saveCourse()}
 count()
 }
 wireLesson(n,d)
 marking.wire(n,w,d,due,saveCourse)
 assessmentTools.project(n,state,saveCourse)
 if(n===23)assessmentTools.paper(d,saveCourse)
 $('#weekDone').onchange=e=>{d.done=e.target.checked;saveCourse()}
 saveCourse()
}
return {
 firstNotes(){return state(1).initial},
 render(id){
 const n=Number(id)
 if(id==="giotto")giottoSeminar.render(progress.giotto??={},saveCourse,input,actions)
 else if(id==="perspective")perspectiveSeminar.render(progress.perspective??={},saveCourse,input,actions)
 else if(seminars.list.has(id))seminars.render(id,progress[id]??={},saveCourse,input,actions)
 else if(yearTwo.weeks.has(id))yearTwo.render(id,progress[id]??={},saveCourse,input,actions)
 else if(papers.list.has(id))papers.render(id,progress[id]??={},saveCourse,actions)
 else if(Number.isInteger(n)&&n>0&&n<=syllabus.length)week(n)
 else board()
 $('#courseDownload').onclick=exportCourse
 },
 back(page,l,r){
 if(currentReading&&(currentReading.ids.includes(page)||extensions[currentReading.route]?.[0]===page||anchors[currentReading.route]?.[0]===page)){
 const route=currentReading.route
 main.insertAdjacentHTML('afterbegin','<div class="courseReturn">'+link('course/'+route,'← Return to '+(yearTwo.weeks.get(route)?.title||'week '+route))+'</div>')
 return
 }
 const n=progress.last,w=syllabus[n-1]
 if(w&&(q15Optional[n]?.[0].includes(page==='compare'?'compare/'+l+'/'+r:page==='connections'?'connections/'+l:page)||w.readings.includes(page)||w.pair.includes(page)||galleryTasks[n]?.[0].includes(page)||comparisonWeeks[n]?.includes(page)||(page==='compare'&&l!==r&&comparisonWeeks[n]?.includes(l)&&comparisonWeeks[n].includes(r))||(n===2&&page==="1_6")||(n===22&&(page==='29_12'||(page==='compare'&&l==='29_3'&&r==='29_12')))||(n===23&&state(23).exam?.end&&page===state(23).exam.id)||(n===19&&page==='22_101')||(n===16&&(page==='25_7'||(page==='compare'&&l==='20_4'&&r==='25_7')))||(page==='compare'&&w.pair.join('/')===l+'/'+r)))main.insertAdjacentHTML('afterbegin',`<div class="courseReturn">${link('course/'+n,'← Return to week '+n+' · '+w.title)}</div>`)
 }
}
})()
