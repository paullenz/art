// Preserve the distinction between photographs and source-only views.
;(()=>{
 function study(label,id,heading,pair,question,refs,text){
  const group=studyRoutes[label] ||= Object.create(null)
  group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
  guidedWorks[id]={...group[id],label,group}
  studyQuestions[id]=question
  W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const refs={
  "siTerms": [
    "Gaetano Milanesi, Documenti per la storia dell’arte senese II · 61, contract and accounts, pp. 89–92 (Latin and Italian)",
    "https://upload.wikimedia.org/wikipedia/commons/7/70/Documenti_per_la_storia_dell%27arte_senese_%28IA_documentiperlast01mila%29.pdf#page=91"
  ],
  "siLetters": [
    "Milanesi II · 85, letters I–V to Siena, pp. 119–122 (Italian)",
    "https://upload.wikimedia.org/wikipedia/commons/7/70/Documenti_per_la_storia_dell%27arte_senese_%28IA_documentiperlast01mila%29.pdf#page=121"
  ],
  "siGold": [
    "Milanesi II · 85, letters VI–IX on gold, credit and the disputed price, pp. 123–125 (Italian)",
    "https://upload.wikimedia.org/wikipedia/commons/7/70/Documenti_per_la_storia_dell%27arte_senese_%28IA_documentiperlast01mila%29.pdf#page=125"
  ],
  "siPartners": [
    "Milanesi II · 94, Donatello and Michelozzo to Siena, followed by the delivery entry, pp. 134–135 (Italian)",
    "https://upload.wikimedia.org/wikipedia/commons/7/70/Documenti_per_la_storia_dell%27arte_senese_%28IA_documentiperlast01mila%29.pdf#page=136"
  ],
  "siFont": [
    "Opera della Metropolitana di Siena · The Baptistery and its font",
    "https://operaduomo.siena.it/en/baptistry-of-san-giovanni/"
  ],
  "siViews": [
    "Mary Ann Sullivan · Siena Baptistery, whole font, three reliefs and details, Bluffton University",
    "https://homepages.bluffton.edu/~sullivanm/italy/siena/baptistryfont/font.html"
  ],
  "siCare": [
    "Opera della Metropolitana di Siena · Condition and conservation of the font (Italian)",
    "https://operaduomo.siena.it/il-fonte-battesimale-di-siena-il-restauro/"
  ]
}
 Object.assign(library.sources,refs)
 const {siTerms,siLetters,siGold,siPartners,siFont,siViews,siCare}=refs
 function panel(id,title,date,note,position){
  const a=Number(id.split('_')[0])
  if(W[id]||A[a].keys.includes(id))throw Error('Occupied Siena view '+id)
  A[a].keys.push(id)
  W[id]={id,a,title,year:1427,external:true,sourceType:'VIEW AT SOURCE',attribution:A[a].title,rights:siViews[1],
   credit:'Photographs © 2005 Mary Ann Sullivan · Bluffton University · view at source',
   sourceNote:position+' Photographs © 2005 Mary Ann Sullivan. Open the Bluffton gallery for larger views.'}
  objectFiles[id]=[date,'Gilded copper alloy · relief','Baptistery of San Giovanni, Siena',note,['Opera della Metropolitana · The font',siFont[1]]]
 }
 panel('8_9','Baptism of Christ · Siena font','Commissioned 1417 · gilding begun 12 May 1427','Evidence for a relief sent for inspection in 1425 complicates the usual single date of 1427.','Find Baptism of Christ below the Arrest.')
 panel('8_10','Arrest of John the Baptist · Siena font','Commissioned 1417 · delivered in Florence in October 1427','The account describes Herod ordering John’s imprisonment. This is the scene of arrest, distinct from the feast.','Find Arrest of John the Baptist between the Feast and the Baptism.')
 panel('9_9','Feast of Herod · Siena font','Delivered 8 October 1427','Donatello received credit for the relief. A joint letter from May bears on the business arrangements.','Find The Feast of Herod immediately after the whole font.')
 const label='The Siena font · One object, several creditors'
 study(label,'8_9','A river between two banks','8_10','How far across the relief must the water travel? Which parts of its course depend on the person looking?',[siViews,siLetters,siGold,siFont,siCare],`
Mary Ann Sullivan gives two views of this relief and two details. One of the wider views includes a young woman with a cup at the right. Leave her out of the story in the river. She is Faith, a separate statue on an angle of the font. Find the narrow strip on which the Baptist stands. He has a foothold high enough to pour water down on Christ without leaning out to any great extent. The long diagonal that runs up his leg and through his drapery ends in a near horizontal sweep of the arm. [1] [4]
Now enlarge the right detail. Between the vessel and the crown of the head is an interval small enough to be crossed in an instant. Below it the water by the legs of Christ has acquired an immense capacity to hold light. One spectator can complete the action in a fraction of a second. Another can linger over the little ridges for as long as it takes to follow each one to the bank.
In August 1425 the sculptor asked for the Baptism back. In May 1427 he announced that gilding on it had begun. What could the first inspection have revealed about those ridges? A modern photograph introduces a further difficulty. The conservation report describes both wear on projecting surfaces and deposits which obscured the gold. These photographs predate the recent campaign. The brightest line need not identify the place where most gold was originally applied. [2] [3] [5]
`)
 study(label,'8_10','An order passes across the room','9_9','Which gesture could carry the meaning of the scene if you could see only one half of it?',[siViews,siTerms,siCare,siPartners],`
Find the view with a standing figure outside the frame at either end, then the close photograph of the seated pair. Two things help a very small gesture to travel a considerable distance. One is the dark sleeve just below the extended arm. The other is the broad platform under the seats. Follow its upper edge until a soldier plants a leg across it. The command from the left and the force which will execute it have come together almost exactly here. [1]
A person in the crowd on the right raises an arm. Other hands have come down on a shoulder or a length of cloth. The space between any two heads has become very difficult to find. By contrast an almost continuous run of small arches survives above the seated people. How much room one has around one’s head seems an excellent indication of one’s chances of doing as one pleases.
The commissioners’ account identifies the subject by the order Herod gives his men. The corresponding entry for Donatello’s work names the thing brought to the table. Put the two photographs side by side. In one a gesture goes out from a seat of power and takes effect at once. In the other something is on its way back to the man with the power. What becomes of his ability to occupy a seat with dignity? [2] [4]
The photographs show the older condition of the bronzes. Compare the conservation team’s description of the difficulties of taking the panels out of their stone setting. [3]
`)
 study(label,'9_9','The place nobody occupies','8_10','Which features of the floor make it possible to estimate how much space the diners have left empty?',[siViews,siFont,siPartners,siCare],`
In the close view of the Feast a stretch of tablecloth has become almost unbearably bright. It falls just short of the floor. A dark support comes down at an angle below it. The bright strip of paving just to the left seems to go straight under the cloth. Look up from there. Where is the person who ought to sit at the middle of this long table? [1]
At the left a man down on one knee has brought something in at a height convenient for the people at dinner. At the right a knot of bodies appears to be on its way out. Both actions take place very near the front of the relief. Now look for the musician beyond the parapet and the still smaller gathering through the arches. The distances seem to increase in great leaps. The change in the amount by which the metal rises from its ground can only have been tiny by comparison. [1] [2]
An entry dated 8 October gives a particularly terse account of the subject. A head was brought to a king’s table. For a moment try ignoring the figures at the back altogether. How much of the room does that sentence require? Restore the upper half. Where might the bearers have been before they entered, and might there be people in this building who still have no idea what is going on at dinner? [3]
Use the wider photograph to check the limits of the relief. The colour of the stone and the metal in Sullivan’s earlier photographs should be compared with the account of subsequent cleaning. [4]
`)
})()
