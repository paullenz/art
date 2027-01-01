// Supplementary plates for the essay. The catalogue and its date filters are unchanged.
const BruegelPlates=(()=>{
  const vienna='Kunsthistorisches Museum, Vienna'
  const supplements={
    proverbs:['Netherlandish Proverbs','1559','Gemäldegalerie, Berlin','Pieter_Brueghel_the_Elder_-_The_Dutch_Proverbs_-_Google_Art_Project.jpg',510,'A village beside the water, full of people acting out proverbs. A woman puts a blue cloak around a man.'],
    games:['Children’s Games','1560',vienna,'Pieter_Bruegel_the_Elder_-_Children%E2%80%99s_Games_-_Google_Art_Project.jpg',523,'Children roll hoops and clamber over barrels in a square opening onto a long street.'],
    carnival:['The Battle between Carnival and Lent','1559',vienna,'Pieter_Bruegel_d._%C3%84._066.jpg',520,'A man riding a barrel faces a thin figure on a cart in the square between an inn and a church.'],
    vienna:['The Tower of Babel','1563',vienna,'Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_%28Vienna%29_-_Google_Art_Project.jpg',527,'Stonecutters kneel before a group of visitors below the unfinished tower. Ships crowd the harbour on the right.'],
    rotterdam:['The Tower of Babel','','Museum Boijmans Van Beuningen, Rotterdam','Pieter_Bruegel_the_Elder_-_The_Tower_of_Babel_%28Rotterdam%29_-_Google_Art_Project_-_edited.jpg',577,'Red brick rises through clouds above tier after tier of arches. Tiny figures line the ramps.'],
    calvary:['The Procession to Calvary','1564',vienna,'Pieter_Bruegel_d._%C3%84._007.jpg',523,'A crowd winds across a rocky landscape beneath a windmill perched high on a crag.']
  }
  function enlarge(key){
    const picture=new Image()
    picture.alt=supplements[key][0]+' · '+supplements[key][2]
    picture.src='plates/bruegel/'+key+'.webp'
    $('#viewer').replaceChildren(picture)
    scale=1
    $('dialog').showModal()
    $('#viewer').scrollTo(0,0)
  }
  function plate(key){
    if(W[key])return figure(key,true).replace('loading="eager"','loading="lazy"')
    const [title,date,museum,file,height,alt]=supplements[key]
    return `<figure class="plate">
      <button class="openPlate" aria-label="Enlarge ${title}, ${museum}" onclick="BruegelPlates.enlarge('${key}')"><img src="plates/bruegel/${key}-sm.webp" width="720" height="${height}" alt="${alt}" loading="lazy"></button>
      <figcaption>${title}${date?' · '+date:''}<br>${museum}</figcaption>
      <aside class="credit">Pieter Bruegel the Elder · Public domain · ${sourceLink('https://commons.wikimedia.org/wiki/File:'+file,'Wikimedia Commons')}</aside>
    </figure>`
  }
  // Match the section title so that adding a chapter cannot move its pictures elsewhere.
  function illustrate(sections){
    function insert(title,n,...keys){
      const section=sections.find(h=>h.textContent.startsWith(title))?.closest('.passage')
      const text=section?.firstElementChild
      const anchor=text?.querySelectorAll(':scope > p')[n-1]
      if(!anchor)return
      const group=document.createElement('div')
      group.className='bruegelPlates'
      group.innerHTML=keys.map(plate).join('')
      anchor.after(group)
      section.classList.add('illustrated')
    }
    insert('Antwerp and a career',2,'42_9')
    insert('Italy and the mountains',1,'42_25','42_1')
    insert('Hieronymus Cock:',2,'42_3','42_4')
    insert('Languages of everyday life',1,'proverbs')
    insert('Languages of everyday life',2,'games','carnival')
    insert('Marriage, Brussels',2,'calvary')
    insert('The Tower of Babel:',1,'vienna','rotterdam')
    insert('The boy points too',3,'42_4')
    insert('The reputation of a dead painter',1,'42_5')
    insert('A place left for the spectator',1,'42_2','42_1')
    insert('Six paintings against a debt',1,'calvary')
    insert('The season we have lost',1,'42_22','42_23')
    insert('The food that had to last',1,'42_23','42_24')
    insert('How a governor acquired a year',1,'games')
    insert('A signature on a barrel',1,'42_26')
    // Retain the original illustrations, especially the drawing beside the discussion of the print.
    for(const [title,n] of [['The boy points too',1],['The reputation of a dead painter',5],['Six paintings against a debt',2],['The season we have lost',4],['The food that had to last',4]]){
      const section=sections.find(h=>h.textContent.startsWith(title))?.closest('.passage')
      const existing=section?.querySelector(':scope > aside > figure')
      const anchor=section?.firstElementChild.querySelectorAll(':scope > p')[n-1]
      if(!existing||!anchor)continue
      const group=document.createElement('div')
      group.className='bruegelPlates'
      group.append(existing)
      anchor.after(group)
    }
  }
  return {illustrate,enlarge}
})()
