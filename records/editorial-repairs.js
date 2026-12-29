// Existing records only. Keep each comparison beside the passage it tests.
;(()=>{
 function pair(id,position,anchor,works,reading,keys){
  const chapter=library.chapters[id]
  const i=chapter.lines.findIndex((line,j)=>j===position && (line.startsWith(anchor)||line==="§"+position+"§"))
  if(i<0)throw Error('Missing comparison anchor in '+id)
  chapter.refs=[...new Set([...chapter.refs,...keys])]
  chapter.lines.splice(i+1,0,...(reading?[reading]:[]),...keys.map(k=>'^'+k),'~'+works)
 }
 function revise(from,to,changes){
  const matches=library.ties.filter(t=>t.ids.join('/')===from+'/'+to)
  if(matches.length!==1)throw Error('Ambiguous connection '+from+'/'+to)
  Object.assign(matches[0],changes)
 }
 Object.assign(library.sources,{
  "edAnn": [
    "Pinacoteca Nazionale di Siena · Ambrogio Lorenzetti, Annunciazione, 1344, for the Gabella",
    "https://www.pinacotecanazionalesiena.it/portfolio/dal-palazzo-pubblico-di-siena/"
  ],
  "edSan": [
    "Louvre · Uccello, the counterattack at San Romano",
    "https://collections.louvre.fr/ark%3A/53355/cl010065339"
  ],
  "edPaolo": [
    "Dillian Gordon · Uccello’s early employment, National Gallery catalogue",
    "https://www.nationalgallery.org.uk/paintings/catalogues/gordon-2003/paolo-uccello"
  ],
  "edBronze": [
    "Smarthistory · The two competition reliefs in the Bargello",
    "https://smarthistory.org/filippo-brunelleschi-and-lorenzo-ghiberti-sacrifice-of-isaac/"
  ]
})
 pair("a0",29,"Study the arch at the foot of the throne in the ","0_9/0_1","At Santa Trinita Cimabue opens up the very place where the Louvre throne presents a solid front. Under the seat there is room for four men with scrolls. At either end a prophet turns his head up towards the child.",["0.2"])
 pair("a2",23,"Imagine the first time a junior assistant was al","2_10/1_6","Look at the lowest pair of angels in Duccio’s Rucellai Madonna. Their knees find no purchase in the gold. Giotto brings his two flower bearers down on to the same strip of ground and lets us measure the rise of the steps against their bodies.",["1.2","r7Ognissanti"])
 pair("a3",52,"There is still room to argue, as many scholars h","3_1/11_1","In Simone and Lippo’s painting the angel’s greeting crosses the gold towards a woman drawing back. At San Marco Fra Angelico makes you look across a column to discover Mary returning Gabriel’s gesture of crossed arms.",["comm8_p3","sanMarcoStairs"])
 pair("a4",25,"In the Annunciation of 1344 the pavement seems t","4_5/3_1","The two Sienese Annunciations had quite different audiences. Simone and Lippo painted for a cathedral altar. Ambrogio made his for the city’s tax office, the Gabella. Where Gabriel’s words span the gap in the cathedral picture, a slender column now stands on the axis of the floor.",["edAnn","3.3"])
 pair("a7",25,"The competition panel gives an unusually close v","7_4/8_8","Find the donkey in each relief. Brunelleschi stretches its back below the altar. With a servant at either end, it fills the bottom lobe. Ghiberti packs all three to one side of a sloping ridge.",["edBronze"])
 pair("a8",22,"The two trial reliefs in the Bargello fit the sa","8_8/7_4","",["edBronze"])
 pair("a10",15,"Ask what Masaccio might have contributed in retu","10_7/15_1","Try looking up twice. In the Trinity you can see deep into the coffers above the cross. Uccello lets you see under Hawkwood’s pedestal, then gives you a remarkably level view of the horse. How much of the rider would disappear if the second view obeyed the first?",["r7Trinity","r6Acuto"])
 pair("a11",13,"^sanMarcoStairs","11_1/10_7","Look through the arches here and in Masaccio’s Trinity. Masaccio draws the eye to a cross on the centre line of a vault. Angelico puts a column almost exactly where a visitor seeking that central figure would look. The action has to be assembled across two openings.",["r7Trinity"])
 pair("a15",33,"London, Florence and Paris now have one panel ea","15_4/15_6","In London a fallen man lies among broken shafts on a conspicuously open stretch of ground. In Paris the horses press almost to the bottom edge. To see how the troops are deploying you have to look above their heads, where the lances fan out.",["r6Gordon","edSan"])
 revise("a0","a1",{"type":"Commission and attribution","text":"A turned throne and ranks of angels connect these pictures visually. The Florentine commission for the Rucellai Madonna names a Sienese painter."})
 revise("a3","a4",{"type":"Cathedral programme","text":"Simone Martini and Lippo Memmi’s Annunciation of 1333 and Ambrogio Lorenzetti’s Presentation of 1342 belonged to the Marian altarpieces in Siena Cathedral."})
 revise("a7","a8",{"type":"Rivals and colleagues","text":"The Bargello preserves their rival trials for the Baptistery doors. The two men later held office together on the cathedral dome.","pics":["7_4","8_8"]})
 revise("a10","a11",{"type":"Painted openings","text":"Look at the space a visitor might imagine entering in Masaccio’s Trinity and Angelico’s Annunciation."})
 revise("a10","a14",{"type":"A vertical axis","text":"The dove of the Holy Spirit offers a precise way to compare the central axes of the Trinity and the Baptism."})
})()
