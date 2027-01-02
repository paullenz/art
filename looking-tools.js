// Coordinates refer to the uncropped catalogue reproductions. Keep a detail
// with its picture, even when the two sides of a comparison are swapped.
const LookingTools=(()=>{
  const mirror=[39,21,23,17], shop=[78,56,18,27], maria=[76.5,38,16,61]
  const sleeve=[15,45,83,55], arm=[30,19,42,39]
  const chapel=[0,0,100,76], supper=[19,0,62,61]
  const singles={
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
    ['12_1','48_1','Show both mirrors',mirror,shop,'Who is indoors and who is still out in the street?'],
    ['19_8','20_4','Find Maria in both pictures',[5,14,86,84],maria,'Follow the white fur down from Maria’s shoulders. Look for the same shape on the right wing.'],
    ['19_7','19_8','Compare the praying hands',[47,58,46,40],[0,62,45,38],'Follow the slope of the fingers towards the space between the portraits.'],
    ['10_7','22_100','Reveal the perspective lines',chapel,supper,'The dotted lines mark the approximate horizons. Compare the height of the meeting point in each painting.','lines'],
    ['10_7','12_1','Find the two viewpoints',chapel,mirror,'In the chapel, follow the lines to the ledge. In the mirror, look for two people at the door.','lines'],
    ['10_7','15_4','Compare the ceiling and the ground',[12,6,76,28],[2,69,63,31],'Trace the receding rows of coffers, then the broken lances.'],
    ['12_1','12_10','Find the reflected doorway',[34,16,32,25],[2,39,30,52],'Look for the tiny figures between the backs of the couple.'],
    ['12_1','12_2','Find the window and Adam’s foot',mirror,[0,37,11,26],'Look for the curved strip of light in the mirror and the toes at the edge of the frame.'],
    ['7_4','8_8','Compare the angels’ hands',[23,14,44,31],[38,12,40,31],'In which relief has the angel already caught Abraham’s wrist?'],
    ['210_2','210_3','Follow Mercury’s arm',arm,arm,'Follow the shoulder across the chest, then try to find the elbow in the view from behind.'],
    ['210_3','210_4','Compare the arms',arm,[20,19,58,44],'Where does the background show through between arm and waist?'],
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
  // A reader can bring the same details into the free comparison viewer.
  for(const t of VisualTrails.trails)for(let n=0;n<t.steps.length;n++){
    const [[a,x],[b,y]]=t.pictures.slice(n,n+2)
    if(!pairIndex.has(key([a,b])))pair(a,b,'Compare the details',x,y,t.steps[n][0])
  }
  function find(ids){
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
      if(spec)both.after(button(ids,spec))
      return
    }
    if(page==='discover'){
      const text=main.querySelector('.discoveryText')
      if(!text)return
      const ids=[l],spec=find(ids)
      if(l==='12_1'){
        const dog={label:'Look closely at the dog',boxes:{'12_1':[32,77,31,23]},note:'Look at the shadow beside the little dog’s back leg.'}
        text.querySelector('p:last-of-type').before(button(ids,dog,()=>PictureViewer.study(ids,dog)))
      }else if(spec&&l!=='12_4'){
        const at={'10_7':2,'138_3':3,'42_10':3,'148_1':5}
        const after=text.querySelector('p:nth-of-type('+(at[l]||1)+')')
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
        if(id==='48_1'&&present.has('12_1')){
          const ids=['12_1','48_1']
          f.lastElementChild.append(button(ids,find(ids)))
        }else if(spec&&['10_7','22_100','44_4','12_1','12_10','48_1','20_4'].includes(id)){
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
  return {find,diagram,detailPhoto,attach}
})()
