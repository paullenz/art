// Coordinates refer to the uncropped catalogue reproductions. Keep a detail
// with its picture, even when the two sides of a comparison are swapped.
const LookingTools=(()=>{
  const mirror=[39,21,23,17], shop=[78,56,18,27], maria=[76.5,38,16,61]
  const sleeve=[15,45,83,55], arm=[30,19,42,39]
  const chapel=[0,0,100,76], supper=[19,0,62,61]
  const singles={
    "47_1":["Find the two pins",[35,10,39,24],"The pin on the left shows more than its head. Can you follow its path through the linen?",null,1],
    "48_2":["Find the fly on the ledge",[34,79,27,12],"Look where the dark ledge meets the white robe. Which way is the fly facing?",null,1],
    "50_1":["Follow the rose stem",[43,69,35,29],"Trace the stem between her fingertips. The red petals just reach the pale trim of her dress.",null,2],
    "32_7":["Look at the little figure",[11,51,31,23],"The head rests beyond Odoni’s thumb. Where does the base of the figure project beyond his fingers?",null,2],
    "44_3":["Follow Erasmus’s glance",[3,11,61,23],"Trace a line from his eyes to the label. Does it reach the writing or pass just below the paper?",null,2],
    "73_1":["Compare the two hands",[61,54,37,29],"Follow the row of dark keys. Which hand hides more of them?",null,3],
    "1_1":["Look inside the net",[53,65,33,33],"Follow the mesh down across the side of the boat. Where does the first fish appear?",null,2],
    "17_13":["Find the gap by the shore",[35,60,53,39],"Follow the ridges out to the rim. How much water lies between the shell and the tip of the woman’s foot?",null,2],
    "15_4":["Find the fallen knight",[14,72,26,28],"Start at the two soles and follow the armour back. How close is the knight’s head to the horse’s tail?",null,2],
    "29_3":["Look across the bridge",[18,29,55,26],"Trace the bridge towards the houses. Count the dark supports that run down into the water.",null,2],
    "16_8":["Find the cloth at the eye",[0,1,32,47],"Follow the edge of the cloth from the mourner’s fingers to the corner of the eye.",null,5],
    "13_1":["Find the two hands",[34,48,18,32],"Mary’s blue sleeve ends in a limp hand. Christ’s fingers hang just above hers.",null,4],
    "17_14":["Find the shell by Mars’s ear",[68,0,32,55],"Look for the curls between the flared lip of the shell and Mars’s cheek. Can you see his ear?",null,2],
    "27_4":["Compare the two wrists",[23,28,28,32],"Trace each forearm towards the gap. Which wrist makes the sharper bend?",null,2],
    "43_11":["Look at the child’s tablet",[32,24,33,32],"Look beneath the child’s chin. The tablet rests at a slant on one raised knee.",null,3],
    "42_6":["Look between the piper’s legs",[8,10,30,40],"Find the threshold. Which of the piper’s feet still has a chance of staying in the kitchen?",null,1],
    "42_7":["Find the hand on the door",[38,5,41,38],"Start at the fingers gripping the handle. Whose hand has caught the same sleeve at the elbow?",null,1],
    "1_2":["Compare the two ledges",[10,77,78,23],"Follow the row of little blocks beneath the painted sill. Which side of each block is in shadow?",null,1],
    "30_7":["Find the two skies",[10,30,80,42],"Start at the raised hands below. Can you reach the gold through a gap between the angels?",null,3],
    "3_1":["Follow Gabriel’s greeting",[38,46,31,20],"Start at Gabriel’s lips and follow the faint lettering across the stems of the lilies.",null,2],
    "12_2":["Find the lamb on the altar",[39,63,22,24],"Between the rows of kneeling figures is a red rectangle. The lamb stands on the strip of white along its top.",null,6],
    "43_24":["Find the siskin",[48,34,27,26],"Follow the line from the tip of the bird’s tail to its beak. How close does it come to the child’s cheek?",null,2],
    "10_5":["Compare Adam and Eve",[57,24,43,32],"Find Adam’s fingers and Eve’s open mouth. Which of them can see the way ahead?",null,3],
    "6_14":["Trace the blue fold",[19,5,52,77],"Follow the blue up to the wrist. How many fingers can you make out against the angel’s cheek?",null,2],
    "22_4":["Find the empty patch",[26,68,52,32],"Follow the two men’s hands towards Mary’s bare foot. How much space is left for a third visitor?",null,2],
    "27_2":["Find the supporting hand",[23,27,28,30],"Look under Christ’s arm. Where do Mary’s fingertips leave their deepest mark?",null,6],
    "9_1":["Look beneath David’s feet",[34,62,60,34],"Follow the sword down to the helmet. How much of Goliath’s face can you still see under David’s boot?",null,1],
    "24_1":["Find the runners",[47,32,39,27],"Look to the right of the central doorway. Which runners have a foot clear of the ground?",null,3],
    "25_2":["Trace Giovanna’s hairline",[34,19,59,35],"Follow the last curls down her neck. Where do they end in relation to the top edge of the paper?",null,2],
    "43_1":["Find the mouse",[17,78,51,21],"How far would the cat have to stretch a paw to reach the mouse at Adam’s feet?",null,1],
    '44_1':['View from the side',null,'Move the slider to change the angle. This is a simulation of the view across the floor.','skull',2],
    '44_4':['Turn the inscription round',[12,82,28,16],'The long stroke on the left is the V of Veritas.','turn'],
    '44_5':['Look at the address',[24,80,28,20],'Follow the edge of the letter to the tip of Berck’s thumb.'],
    '10_7':['Reveal the perspective lines',chapel,'The sloping lines follow the vault towards the height of a visitor’s eyes. The dotted line marks that approximate level.','lines'],
    '22_100':['Reveal the perspective lines',supper,'Follow the ceiling towards the point beside Christ’s head. The dotted line marks the approximate horizon.','lines'],
    '12_1':['Look into the mirror',mirror,'Between the backs of the couple, look for a patch of blue in the doorway.'],
    '12_10':['Find the two visitors',[3,41,26,48],'The light on the left comes from the window. Look just to its right.'],
    '48_1':['Look into the shop mirror',shop,'Above the two heads, the glass catches the fronts of houses across the street.'],
    '20_4':['Find Maria in the altarpiece',maria,'Look for the kneeling woman in black with the white collar on the right wing.'],
    '19_8':['Inspect the collar and necklace',[14,51,74,47],'Follow the lowest loop of the necklace down to the crossing of the white fur.'],
    '35_2':['Find the hidden cards',[72,62,28,34],'The cards are tucked behind the young man’s back, just below his hand.'],
    '42_25':['Find the skaters',[53,47,45,29],'Follow the dark figures across the frozen water.'],
    '42_1':['Find the sleeper and the diners',[40,64,52,36],'Look for the outstretched legs in the shade of the tree.'],
    '148_1':['Turn the miniature a quarter turn',[0,0,100,100],'The letters that ran up the left edge now run across the top.','quarter'],
    '27_3':['Turn the ceiling a quarter turn',[0,0,100,100],'Compare the seated figures at opposite ends of the chapel.','quarter'],
    '138_3':['Turn the goblet upside down',[0,0,100,100],'Which cup is the lid now?','turn'],
    '42_10':['Turn the print upside down',[27,39,36,45],'Look for the man with his hands on the ground. Where have his feet got to?','turn'],
    '12_4':['Turn Mary’s words round',[47,44,29,8],'Mary’s reply begins beside her face and runs across the window.','turn'],
    '7_4':['Find the angel’s hand',[24,16,41,28],'Look where the angel catches Abraham’s wrist.'],
    '8_8':['Find the angel’s hand',[39,13,39,29],'Look for the gap between the hand holding the knife and the angel’s fingers.']
  }
  const pairs=[
    ["219_1","219_2","Look at Lucia’s hands",[29,52,40,36],[38,52,58,47],"Which hand is about to move a piece? Look at the fingers keeping the little book open."],
    ["198_1","198_2","Trace the two stems",[18,2,57,16],[4,79,72,21],"Where does the shadow of the flowering sprig break off? Look for the little band of parchment."],
    ["219_4","221_5","Find the two signatures",[9,25,62,52],[31,18,35,56],"Follow the letters up the curve of the chair. On the sword, look just above the bright edge."],
    ["183_1","183_2","Compare the rims",[20,10,59,33],[19,0,63,33],"Trace the front of each rim. Can you see right through to the far side?"],
    ["185_1","185_2","Find the two books",[14,53,45,19],[9,58,42,24],"Lucrezia keeps the pages open with both hands. What’s holding Bonghi’s book in place?"],
    ["215_1","215_2","Compare the spade and scythe",[47,58,45,35],[31,61,62,39],"Compare the length of the blades. How much space would you give each man to work?"],
    ["65_1","65_2","Compare Luther’s mouth",[20,28,34,22],[43,35,35,24],"Follow the lips to the corner of the mouth. Look for the patch of fine lines just below the lower lip in the print."],
    ["1_1","1_9","Find the net and the book",[55,50,32,48],[60,40,24,38],"Look for the fish among the threads of the net and the finger marking Mary’s place."],
    ["20_1","20_4","Compare the visitors’ hands",[40,12,24,35],[57,14,16,47],"The king has put his hands together. Which shepherd is making the same gesture?"],
    ["12_10","20_5","Trace the edges of the glass",[0,36,35,64],[47,60,33,40],"Start with the mirror’s dark frame. How much of the drinking glass can you trace before you lose the rim among the leaves?"],
    ["21_3","21_5","Find the giant instruments",[74,31,25,67],[3,51,36,26],"Start with the yellow lute. Can you pick out the tiny figure caught in the harp beside it?"],
    ["22_10","22_100","Find the pointing fingers",[46,51,37,25],[47,35,19,30],"Follow the angel’s finger. Where would you end up if you followed Thomas’s?"],
    ["22_10","22_102","Compare the angels’ gestures",[49,50,36,32],[49,47,36,32],"Start with the hand above the child’s head and work down to his raised fingers. Which gesture drops out in the London picture?"],
    ["12_0","12_1","Compare the two gazes",[18,22,45,33],[14,13,27,26],"The man in the black hat has raised his hand. Which man seems likelier to have spotted you?"],
    ["22_100","34_7","Find Christ at both tables",[35,26,34,56],[38,41,25,55],"Look just below the terrace rail at the wedding. Who’s sitting between you and Christ?"],
    ["22_100","2_7","Follow the line of the shoulders",[9,38,35,41],[3,62,62,36],"Who leans in furthest? Try reading the movement of the crowd without looking at any faces."],
    ["10_3","2_6","Look past the tax collector and Judas",[21,28,41,72],[27,33,42,65],"Follow the tax collector’s hand towards Christ. How much of Christ can you see above Judas’s cloak?"],
    ["17_12","17_14","Find the puffed cheeks",[66,15,34,46],[62,0,38,47],"Look for the flowers at Chloris’s lips. Has the blast from the shell had any effect on Mars?"],
    ["42_23","42_24","Follow the traffic",[24,53,61,46],[13,52,59,48],"Where could you slip past the people with baskets? Try getting past the white cow."],
    ["43_21","43_22","Find Dürer’s hands",[57,77,43,23],[23,71,44,29],"In one portrait the gloves almost slip out of view. In the other, watch the bare fingers part the fur."],
    ["43_20","43_22","Compare the fingertips",[55,65,45,35],[21,68,45,32],"The stem slips between Dürer’s fingers. Seven years later, what has he taken hold of?"],
    ["307_1","307_2","Follow the dog",[54,58,44,37],[2,58,44,37],"Find the little curl of tail behind the soldier’s knee. Which way is the dog facing on paper?"],
    ["343_1","343_2","Compare the figures at the shoulders",[16,3,68,39],[15,0,70,34],"Look at the two figures on the seat. How much room has the neckline left for the pair on the front?"],
    ["344_2","344_1","Find the scribe in the leaves",[0,39,100,61],[20,15,52,66],"Find the white strip curling over the nun’s head. Can you pick out the word filia, meaning daughter?"],
    ["198_1","199_3","Trace the pen strokes",[7,14,87,45],[27,12,46,73],"Look for the faint M above the birds. How much room would its grid leave for one of those great gold loops?"],
    ['12_1','48_1','Show both mirrors',mirror,shop,'Compare the settings of the two pieces of glass. Where is each one supported?'],
    ['19_8','20_4','Find Maria in both pictures',[5,14,86,84],maria,'Follow the white fur down from Maria’s shoulders. Look for the same shape on the right wing.'],
    ['19_7','19_8','Compare the praying hands',[47,58,46,40],[0,62,45,38],'Follow the slope of the fingers towards the space between the portraits.'],
    ['10_7','22_100','Reveal the perspective lines',chapel,supper,'The dotted lines mark the approximate horizons. Compare the height of the meeting point in each painting.','lines'],
    ['10_7','12_1','Find the two viewpoints',chapel,mirror,'In the chapel, follow the lines to the ledge. In the mirror, look for two people at the door.','lines'],
    ['10_7','15_4','Compare the ceiling and the ground',[12,6,76,28],[2,69,63,31],'Trace the receding rows of coffers, then the broken lances.'],
    ['12_1','12_10','Find the reflected doorway',[34,16,32,25],[2,39,30,52],'Look for the tiny figures between the backs of the couple.'],
    ['12_1','12_2','Find the window and Adam’s foot',mirror,[0,37,11,26],'Look for the curved strip of light in the mirror and the toes at the edge of the frame.'],
    ['7_4','8_8','Compare the angels’ hands',[23,14,44,31],[38,12,40,31],'In which relief has the angel already caught Abraham’s wrist?'],
    ['210_2','210_3','Follow Mercury’s arm',arm,arm,'Follow the shoulder across the chest, then try to find the elbow in the view from behind.'],
    ['210_3','210_4','Compare their footing',[20,63,60,37],[19,63,62,37],'How much room is there for another step in each photograph?'],
    ['30_4','32_7','Compare the sleeve and the statuette',sleeve,[6,44,50,38],'Look at what comes closest to you in each portrait.'],
    ['359_1','35_2','Follow the two glances',[14,6,58,47],[10,16,38,44],'Whose attention is on the table?'],
    ['42_1','42_25','Look down both slopes',[0,37,58,55],[0,32,60,61],'Follow the way down from the workers and the hunters towards the houses.'],
    ['35_2','44_4','Find the cards and the slip of paper',[72,62,28,34],[9,78,34,22],'Who could see the writing on the slip? Who can see the cards?']
  ]
  const pairIndex=new Map()
  const key=ids=>[...ids].sort().join('/')
  function pair(a,b,label,x,y,note,mode){
    pairIndex.set(key([a,b]),{label,boxes:{[a]:x,[b]:y},note,mode})
  }
  for(const row of pairs)pair(...row)
  // Cover and uncover exactly the area described in the reading. The same
  // artwork can have different experiments in different comparisons.
  const covers=new Map()
  function mask(ids,label,note,masks,boxes={}){
    const spec={label,mode:'mask',note,masks,boxes}
    for(const id of ids)if(!boxes[id])boxes[id]=[0,0,100,100]
    covers.set(key(ids),spec)
  }
  mask(['2_6'],'Cover the two faces','Follow the yellow cloak. Where would you expect to find Christ’s arms?',{
    '2_6':[[39,36,20.5,14]]
  })
  mask(['269_2','269_3'],'Cover both babies','Look at the light below Mary’s chin in each painting. Where would you put the child?',{
    '269_2':[[29,70,20,10]],'269_3':[[49,49.5,20,7.5]]
  },{'269_2':[9,28,77,62],'269_3':[14,29,68,45]})
  mask(['258_1','258_2'],'Crop below the chins','Compare the outlines of the two caps. Uncover the coats and follow the line of each arm.',{
    '258_1':[[0,43,100,57]],'258_2':[[0,51,100,49]]
  })
  mask(['25_5','25_6'],'Cover Teodoro','Watch Francesco’s expression as you bring his son back into the portrait.',{
    '25_6':[[65,37,35,63],[51,63,17,37]]
  })
  mask(['25_2','25_5'],'Cover the child','Look at the old man’s mouth. How does his expression change when you bring the boy back?',{
    '25_5':[[58,64,42,36],[16,77,17,23]]
  })
  mask(['23_2','9_1'],'Hide the heads of Goliath','Where is each David looking? Follow his eyes before you uncover the base.',{
    '23_2':[[0,78,100,22]],'9_1':[[0,70,100,30]]
  })
  mask(['63_1','63_2'],'Cover the eyes','Try reading the two expressions from the mouths alone.',{
    '63_1':[[19,30,44,17]],'63_2':[[30,21,41,15]]
  },{'63_1':[8,12,71,66],'63_2':[20,9,61,60]})
  mask(['146_2','49_2'],'Hide the water','Look past Mary’s shoulder. How far away do the trees seem now?',{
    '49_2':[[81,25,19,26]]
  })
  mask(['22_10','22_7'],'Block the light in the cave','Look at the light on Mary’s face as the openings in the rock disappear and return.',{
    '22_10':[[4,26,37,18],[71,22,11,21]]
  })
  function cover(spec,id){
    const blocks=spec.masks[id]
    if(!blocks)return
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 100 100')
    svg.setAttribute('aria-hidden','true')
    svg.setAttribute('preserveAspectRatio','none')
    svg.innerHTML=blocks.map(([x,y,w,h])=>'<rect fill="#201f1b" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>').join('')
    return svg
  }
  // A reader can bring the same details into the free comparison viewer.
  for(const t of VisualTrails.trails)for(let n=0;n<t.steps.length;n++){
    const [[a,x],[b,y]]=t.pictures.slice(n,n+2)
    if(!pairIndex.has(key([a,b])))pair(a,b,'Compare the details',x,y,t.steps[n][0])
  }
  function find(ids){
    const experiment=covers.get(key(ids))
    if(experiment)return experiment
    if(ids.length===2)return pairIndex.get(key(ids))
    const id=ids[0],entry=singles[id]
    if(entry){
      const [label,box,note,mode]=entry
      return {label,boxes:{[id]:box},note,mode}
    }
  }
  // The catalogue also holds a much sharper photograph of this mirror.
  function detailPhoto(id,spec){
    if(id==='12_1'&&spec.boxes[id]===mirror)return {src:'12_10.webp',box:[0,36,34,63]}
  }
  // The coordinates are specific to these photographs, not a reconstruction
  // of either building. Scale the tracing with the image, never the viewport.
  function diagram(id){
    const lines={
      '10_7':[475,960,235,674,[[133,147],[181,103],[289,103],[337,147]]],
      '22_100':[960,480,479,222,[[241,2],[392,2],[564,2],[717,2]]]
    }[id]
    if(!lines)return
    const [w,h,x,y,starts]=lines
    const path=starts.map(([u,v])=>'M'+u+' '+v+'L'+x+' '+y).join('')
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 '+w+' '+h)
    svg.setAttribute('aria-hidden','true')
    svg.setAttribute('preserveAspectRatio','none')
    svg.innerHTML=['#321e12','#ffdc87'].map((colour,i)=>
      '<g stroke="'+colour+'" fill="none" stroke-width="'+(i?1.75:4)+'"><path d="'+path+'"/><path stroke-dasharray="7 6" d="M0 '+y+'H'+w+'"/></g>').join('')+
      '<circle fill="#ffdc87" stroke="#321e12" stroke-width="2" cx="'+x+'" cy="'+y+'" r="5"/>'
    return svg
  }
  function button(ids,spec,action){
    const b=document.createElement('button')
    b.type='button'
    b.className='lookAction'
    b.textContent=spec.label
    b.setAttribute('aria-haspopup','dialog')
    b.onclick=action||(()=>PictureViewer.study(ids))
    return b
  }
  function attach(page,l,r){
    if(page==='compare'){
      const both=main.querySelector('.openBoth')
      if(!both||r===undefined)return
      const ids=[l,r],spec=find(ids)
      if(spec){
        both.after(button(ids,spec))
        // Several cover tests occur well below the pictures. Keep the
        // experiment available where the reader actually encounters it.
        if(spec.mode==='mask'){
          const prompt=[...main.querySelectorAll('.pairReading p')].find(p=>/\b(?:cover |crop both|put a finger over)/i.test(p.textContent))
          if(prompt)prompt.after(button(ids,spec))
        }
      }
      return
    }
    if(page==='discover'){
      const text=main.querySelector('.discoveryText')
      if(!text)return
      const ids=[l],spec=find(ids)
      if(l==='2_6'){
        text.prepend(button(ids,spec))
      }else if(l==='12_1'){
        const dog={label:'Look closely at the dog',boxes:{'12_1':[32,77,31,23]},note:'Look at the shadow beside the little dog’s back leg.'}
        text.querySelector('p:last-of-type').before(button(ids,dog,()=>PictureViewer.study(ids,dog)))
      }else if(spec&&l!=='12_4'){
        const at={'10_7':2,'138_3':3,'42_10':3,'148_1':5}
        const after=text.querySelector('p:nth-of-type('+(singles[l]?.[4]||at[l]||1)+')')
        if(after)after.after(button(ids,spec))
      }
      return
    }
    if(page==='guide'||page==='weekly'){
      const present=new Set()
      for(const f of main.querySelectorAll('.guidePicture')){
        const id=f.querySelector('img')?.dataset.picture
        present.add(id)
        const spec=find([id])
        if(id==='27_4'&&f.querySelector('h2')?.textContent.includes('fingertip')){
          const child={label:'Find God’s other hand',boxes:{'27_4':[68,10,24,40]},note:'Beyond the woman’s shoulder, two fingers come to rest on the child.'}
          f.lastElementChild.append(button([id],child,()=>PictureViewer.study([id],child)))
        }else if(id==='48_1'&&present.has('12_1')){
          const ids=['12_1','48_1']
          f.lastElementChild.append(button(ids,find(ids)))
        }else if(spec&&['10_7','22_100','44_4','12_1','12_10','48_1','20_4','2_6','27_4'].includes(id)){
          f.lastElementChild.append(button([id],spec))
        }
      }
      return
    }
    if(!entry(page))return
    const figure=main.querySelector('.detailPage .split > figure')
    const id=figure?.querySelector('img')?.dataset.picture
    if(!id||W[id]?.external)return
    const spec=find([id])
    if(spec)figure.querySelector('figcaption')?.before(button([id],spec))
    else if(page===id&&DetailRoom.details.some(row=>row[0]===id))
      figure.querySelector('figcaption')?.before(button([id],{label:'Look closer'},()=>PictureViewer.note(id)))
  }
  return {find,diagram,cover,detailPhoto,attach}
})()
