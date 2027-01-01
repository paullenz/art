// Each picture occurs in two consecutive pairs except the first and last.
const VisualTrails=(()=>{
  const trails=[
    {
      slug:"hair", title:"The shape of a head",
      teaser:"From a fold of white linen to a face growing out of a tree.",
      pictures:[
        ["47_1", [22, 14, 55, 45], "The turn of the sitter’s head"],
        ["191_1", [16, 10, 65, 51], "Marie’s hair beneath the circlet"],
        ["207_2", [25, 1, 68, 45], "Pearls along the hair"],
        ["50_1", [9, 9, 79, 52], "The headdress and the turn of the jaw"],
        ["355_2", [15, 12, 76, 58], "The profile in the gnarled trunk"]
      ],
      steps:[
        ["Two ways to frame a face", "Follow the white linen from the woman’s temple down to her chin. Marie’s sculptor gets much the same outline with two rolls of hair. How much of either woman’s ear can you see?"],
        ["Where the hair goes", "Marie’s hair hangs in matching bundles beside her cheeks. Turn to the profile and the whole weight has shifted behind the ear. A line of pearls takes the long way round to the knot."],
        ["A loop gets larger", "Imagine enlarging the loop at the back of the young woman’s head and giving her another on the opposite side. You’re well on the way to the extraordinary width of the next headdress."],
        ["Where does the face end?", "The patterned headdress makes a sharp boundary with the forehead. In Winter, try to draw that boundary. A piece of bark that looks like hair above the eye becomes skin as you follow it down."]
      ]
    },
    {
      slug:"animals", title:"Let sleeping dogs lie",
      teaser:"A quiet patch of floor leads to an encounter with a dragon.",
      pictures:[
        ["280_2", [5, 61, 49, 39], "The dog asleep on the floor"],
        ["43_13", [19, 24, 80, 73], "The lion in Jerome’s study"],
        ["18_8", [0, 10, 48, 53], "The donkey and the distant town"],
        ["307_1", [54, 19, 46, 80], "The soldier stepping over the dog"],
        ["15_2", [0, 45, 61, 49], "The cord between the princess and the dragon"]
      ],
      steps:[
        ["Safe enough to sleep", "The little dog has curled up within inches of a trailing dress. Dürer gives his sleeping dog a more surprising neighbour. Find the second pair of paws stretched out in front of the desk."],
        ["Further from the fire", "Jerome has to get past a lion to leave his study. Francis would have quite a walk to reach his donkey. Open the whole pictures and see how far each animal is from the saint."],
        ["Room for four feet", "Bellini leaves a strip of land for the donkey between the rocks and the town. In the print there’s scarcely a strip of ground left for the dog. Which foot is about to come down?"],
        ["Out for a walk", "The dog weaves between the soldiers’ legs. A much more alarming animal seems perfectly willing to walk beside a princess. Follow the fine line from her hand to see what keeps them together."]
      ]
    },
    {
      slug:"hands", title:"Look over there",
      teaser:"Follow a pointing finger from a fishing boat to a crowded tavern.",
      pictures:[
        ["42_3", [34, 65, 40, 30], "The two pointing hands"],
        ["22_10", [32, 38, 64, 43], "Paris · the pointing hand"],
        ["35_4", [37, 22, 59, 64], "Window and raised hand"],
        ["336_2", [19, 21, 61, 50], "The blessing hand and the globe"],
        ["24_1", [35, 51, 26, 39], "The keys against the pavement"]
      ],
      steps:[
        ["Two instructions at once", "Bruegel’s fisherman and the child point in different directions. Leonardo’s angel gives us one clear direction with a finger and another with a glance. Which do you follow first?"],
        ["A hand in the light", "Leonardo sets the pointing finger against darkness. Caravaggio lets a whole shaft of light travel across the room in the same direction as the hand. See how far the light gets ahead of the fingers."],
        ["Who is being addressed?", "In the tavern, a man across the table can reasonably wonder whether Christ means him. Gallego turns Christ to face us. Try finding anyone else in the picture who could receive that blessing."],
        ["An empty hand fills up", "One hand blesses while the other supports a globe. Perugino gives Christ something he can pass on. The keys hang so clearly against the pavement that you can see the instant when both men have a hold."]
      ]
    },
    {
      slug:"distance", title:"Through the arch",
      teaser:"How far can you see through a hole in a building?",
      pictures:[
        ["217_1", [39, 3, 61, 78], "The converging rooflines"],
        ["24_2", [3, 0, 94, 54], "Perugino’s temple"],
        ["28_2", [5, 0, 90, 54], "Raphael’s temple"],
        ["214_1", [26, 17, 54, 72], "The opening between the arches"],
        ["263_1", [8, 7, 61, 72], "The gallery spanning the courtyard"]
      ],
      steps:[
        ["At the end of the street", "Run a finger along the cornices towards the far end of the street. Perugino gives your eye a much smaller target. There’s a patch of daylight inside the dark doorway of the temple."],
        ["Two weddings, two doors", "Both painters leave the door open behind the wedding. Switch to the whole works. How much pavement would you have to cross to reach each doorway, and where would the steps begin?"],
        ["When the roof goes", "Raphael allows us a glimpse of sky right through the building. Among the Roman ruins the sky has got in almost everywhere. Try completing one of the broken arches in your mind."],
        ["What can an arch carry?", "The broken masonry gives a good view of the thickness of a Roman wall. In Lyon, follow the curve up from the courtyard. It carries a passage where people could walk straight across the gap."]
      ]
    },
    {
      slug:"dinner", title:"Who gets a seat?",
      teaser:"A spoonful of beans, a duke’s feast and the work behind a clean tablecloth.",
      pictures:[
        ["359_1", [16, 9, 56, 58], "The spoon suspended above the bowl"],
        ["25_3", [33, 42, 36, 57], "Judas on the near side of the table"],
        ["83_2", [27, 29, 70, 70], "The duke at table"],
        ["5_2", [0, 43, 27, 55], "The kitchen beside the table"],
        ["213_2", [43, 31, 40, 46], "Folded linen among the provisions"]
      ],
      steps:[
        ["Unexpected company", "The bean eater has looked straight at whoever is across the table. Take that same seat at Ghirlandaio’s supper and you’ll find it occupied. Judas has his back to us."],
        ["How to pick out a guest", "Judas is easy to spot because of all the space on either side of him. The duke is surrounded by guests. Look for the great circular screen that singles out one head in the crush."],
        ["The other side of dinner", "At the duke’s table a stream of people brings the meal within reach. In Assisi you can follow the service all the way back to a separate room beside the supper."],
        ["Before the table is laid", "Lorenzetti has squeezed the kitchen into a narrow space at the edge. Beuckelaer gives it almost the whole picture. Start at the stack of folded linen and see how long it takes to find the diners."]
      ]
    },
    {
      slug:"glass", title:"Looking up from a book",
      teaser:"Two visitors in a mirror, a pair of spectacles and a page turned towards you.",
      pictures:[
        ["48_1", [62, 62, 37, 32], "The mirror on the counter"],
        ["221_1", [33, 56, 66, 43], "The pen and spectacles"],
        ["281_2", [0, 5, 47, 66], "Joseph looking up from his reading"],
        ["219_2", [41, 53, 56, 47], "The book held open"],
        ["314_2", [11, 13, 81, 40], "The open book in Francis’s hands"]
      ],
      steps:[
        ["A room in a circle", "Two men in the street fit inside the goldsmith’s mirror. Now look at the little rectangles of light in the writer’s spectacles. What can you work out about the room beyond the frame?"],
        ["An interruption", "Morigia has lifted his spectacles but kept his pen in place. Joseph too has paused over a text. Follow each man’s gaze to find out whether the interruption comes from inside the picture or outside it."],
        ["Keeping your place", "Joseph has a child close enough to distract him from the page. Lucia looks straight out at us. Her book is small enough for one hand to keep it open while she gives us her attention."],
        ["A book for someone else", "Lucia’s fingers cover a good deal of the writing. Francis has turned his book squarely towards us. Even his thumb curls round the edge in a way that leaves the big red letters free."]
      ]
    },
    {
      slug:"feet", title:"Watch your step",
      teaser:"Begin with a thorn and end at the foot of a stone slab.",
      pictures:[
        ["211_1", [21, 23, 57, 47], "The boy bending over his foot"],
        ["7_4", [10, 48, 39, 43], "The servant bending over his foot"],
        ["64_2", [39, 58, 40, 37], "The second study of the foot and spur"],
        ["223_1", [12, 64, 76, 35], "The Virgin’s pointed shoes"],
        ["16_8", [12, 53, 77, 47], "The feet and the edge of the slab"]
      ],
      steps:[
        ["A private nuisance", "The boy can give a sore foot his undivided attention. Brunelleschi finds room for much the same pose in a scene where a child’s life is at stake. Open both works to see what the servant is missing."],
        ["An ankle worth a second look", "The servant has pulled his foot up to where he can examine it. Carpaccio brings a foot closer by drawing it again in the spare space on the sheet. Look for the short projection at the heel."],
        ["Where the toes point", "The separate study makes it easy to see where the heel would touch the ground. Beneath Mary’s robe only the tips of two shoes emerge. Could you put your own feet at those angles?"],
        ["At the very edge", "Mary’s shoes occupy a narrow ledge below a great expanse of cloth. Mantegna brings two bare feet to the lip of a slab. Look how much further your eye has to travel to reach the face."]
      ]
    },
    {
      slug:"doors", title:"Who can come in?",
      teaser:"Stand at a series of doorways on the edge of a family gathering.",
      pictures:[
        ["47_2", [2, 4, 47, 91], "The donors and the open door"],
        ["5_9", [0, 39, 33, 57], "Joachim waits in the adjoining room"],
        ["356_2", [0, 0, 49, 69], "Joseph at the door"],
        ["281_1", [69, 2, 31, 64], "The curtains and pillow"],
        ["325_1", [4, 33, 54, 62], "The open room of the Annunciation"]
      ],
      steps:[
        ["Just outside", "An open door offers the kneeling couple a glimpse of Mary’s room. Joachim sits in the room next to his newborn daughter. We have the privilege of seeing through a wall that blocks his view."],
        ["News at the door", "A small visitor has reached the seated father. In Barocci’s Nativity it’s Joseph who goes to meet the visitors. Look for the narrow strip of light where the door opens."],
        ["How far inside?", "Joseph keeps the newcomers at the edge of a dark room. In the Annunciation an angel has come right into a bedchamber. The curtains are open far enough for us to see the pillow."],
        ["A house with a missing wall", "A curtain gives us a glimpse of a private space. Broederlam goes a step further and opens up the front of the building. Where would a wall have to go to shut us out?"]
      ]
    },
    {
      slug:"cloth", title:"A sleeve bends",
      teaser:"Track a line through a sleeve, a robe, a piece of silk and a ruff.",
      pictures:[
        ["216_1", [29, 36, 69, 64], "The striped sleeve and the hand on the chair"],
        ["27_5", [7, 12, 86, 64], "The Persian Sibyl’s sleeve"],
        ["333_2", [8, 46, 84, 53], "The hem of the vestment against the tiled floor"],
        ["203_1", [0, 1, 73, 51], "The lions flanking the fruit"],
        ["352_2", [15, 31, 52, 56], "The loops of the ruff behind the ear"]
      ],
      steps:[
        ["Finding the elbow", "On the striped sleeve, the lines bunch up as the arm bends. Michelangelo needs no stripes. Follow the changes from light to dark across the Sibyl’s sleeve to find the joint underneath."],
        ["When a pattern meets a fold", "The Sibyl’s cloth changes colour as it turns. Saint Baldiri’s robe carries a pattern through the folds as well. Look for the place where a piece of ornament slips out of sight."],
        ["Laid flat", "The hem of the robe comes down against a second pattern on the pavement. The surviving silk gives us a chance to see a repeat spread out flat. How much of a lion might vanish in a single pleat?"],
        ["Making a repeat", "In the silk, pairs of lions give the eye a way to measure the cloth. In the portrait, each loop of the ruff does much the same job. Watch how quickly the intervals shrink under the chin."]
      ]
    },
    {
      slug:"painters", title:"The artist’s side of the easel",
      teaser:"Find the light, prepare a surface and make the first mark.",
      pictures:[
        ["311_1", [2, 2, 66, 78], "The block cutter beside the window"],
        ["287_2", [42, 11, 58, 72], "The paper pinned to the canvas"],
        ["68_1", [0, 25, 52, 58], "The painter’s hand at the easel"],
        ["286_2", [22, 26, 52, 63], "The painter at his easel"],
        ["73_1", [50, 0, 49, 43], "The easel in the background"]
      ],
      steps:[
        ["The best light in the room", "The block cutter has his work close to the window. Mor turns his canvas towards us so we can see how the light falls on a piece of paper pinned to it. Which surface looks easier to work on?"],
        ["Before and after the first stroke", "Mor holds his brushes clear of the canvas. Catharina van Hemessen lets us catch the brush at the very point of contact. A second version of her face has begun to appear."],
        ["How far can you reach?", "Catharina sits close enough for her hand to cover much of the little portrait. Luke has a larger piece of work in front of him. Look at the distance from the back of his chair to the easel."],
        ["An empty easel", "Luke occupies the centre of his workshop. Lavinia Fontana has left the easel in shadow and taken a seat at a keyboard. Open the full portrait and see how quietly she has included a second accomplishment."]
      ]
    },
    {
      slug:"margins", title:"Things that land on a page",
      teaser:"Follow an insect across a painted ledge and into the lettering of a book.",
      pictures:[
        ["48_2", [32, 73, 32, 19], "The fly on the painted ledge"],
        ["198_2", [4, 0, 92, 30], "The two insects above the writing"],
        ["199_2", [5, 0, 89, 45], "The birds above the ruled letters"],
        ["202_2", [50, 14, 42, 70], "The widening lines of the right-hand page"],
        ["212_2", [31, 15, 69, 70], "The lettering on the board"]
      ],
      steps:[
        ["Whose side of the picture?", "The fly seems to have settled on the ledge in front of the monk. The two insects above the writing come close to stepping on the letters. Which would you be most tempted to brush away?"],
        ["Six legs or a pen stroke?", "Try tracing a single insect leg through the tangle. Then follow one of the faint lines beside the black letter f. Here the fine strokes are instructions for making a much heavier one."],
        ["A shape made of writing", "The letter f grows out of a network of straight lines and circles. In the Cervera Bible the lines of text themselves grow longer and shorter. Step back until you can see the shape of the whole page."],
        ["Words for the passer-by", "The page has a decorated border on every side. The wooden notice has to make do with its own rough edges. Someone has put it up to advertise land for sale in the middle of a picture of a meat stall."]
      ]
    },
    {
      slug:"air", title:"How to stay aloft",
      teaser:"A hovering dove, a gust of wind and a very long fall.",
      pictures:[
        ["14_7", [22, 16, 64, 45], "The dove above Christ"],
        ["17_13", [46, 6, 17, 24], "The turn of Venus’s head"],
        ["354_2", [8, 11, 59, 73], "The upturned face and outstretched arm"],
        ["286_1", [28, 51, 71, 49], "The tangle of falling bodies"],
        ["288_1", [3, 44, 63, 56], "The crowded ledge"]
      ],
      steps:[
        ["A level flight", "Piero’s dove holds its wings almost parallel to the pale clouds. Botticelli gives us a much gustier day. Trace the longest strand of Venus’s hair to find the direction of the wind."],
        ["Which way is down?", "Even in a strong wind the hair falls back towards Venus’s shoulder. Goltzius gives Icarus very little to orient us. Try deciding which part of him will reach the ground first."],
        ["A fall becomes a crowd", "Icarus has room to throw out an arm. The falling angels keep getting in one another’s way. Find one hand and try to follow it all the way back to its owner."],
        ["Looking for a foothold", "In the crush of falling bodies there’s hardly a level surface to stand on. In the Flood everyone is trying to reach one. How much free space can you find on the rock?"]
      ]
    }
  ]
  const path=(t,i=0)=>'#trails/'+t.slug+'/'+(i+1)
  function fragment([id,box,alt]){
    const [width,height]=W[id].size||artworkSize[id]
    const ratio=width*box[2]/(height*box[3])
    return Explore.crop(id,box,alt).replace('style="','style="--ratio:'+ratio+';')
  }
  function index(){
    main.innerHTML=`<section class="visualTrails">
      <small>Five works in each trail</small><h1>Visual trails</h1>
      <p class="vtIntro">Choose a pair of pictures. At each turn one picture stays and a new one joins it. What catches your eye the second time?</p>
      <div class="vtGrid">${trails.map(t=>`<a href="${path(t)}">
        <div class="vtPreview">${t.pictures.slice(0,2).map(pic=>{
          const [id,[,,w,h]]=pic,[width,height]=W[id].size||artworkSize[id]
          return `<div><div style="width:${Math.max(100,100*width*w/(height*h))}%">${fragment(pic)}</div></div>`
        }).join('')}</div>
        <h2>${t.title} →</h2><p>${t.teaser}</p>
      </a>`).join('')}</div>
    </section>`
  }
  function panel(pic){
    const [id,,alt]=pic,w=W[id]
    return `<figure>
      <button class="vtImage" aria-label="Enlarge ${htmlText(alt)}">${fragment(pic)}</button>
      <figcaption>${link(id,w.title+' →')}<span>${htmlText(label(w))}</span></figcaption>
    </figure>`
  }
  function render(slug,step){
    const t=trails.find(t=>t.slug===slug)
    if(!t)return index()
    const i=/^[1-4]$/.test(step)?Number(step)-1:0
    const [heading,prose]=t.steps[i],pair=t.pictures.slice(i,i+2)
    const next=trails[(trails.indexOf(t)+1)%trails.length]
    main.innerHTML=`<section class="visualTrails vtStory">
      <div class="vtTop"><a href="#trails">← Visual trails</a><small>Pair ${i+1} of 4</small></div>
      <h1>${t.title}</h1>
      <div class="vtTools">
        <button data-whole aria-pressed="false">Show whole works</button>
        <button data-both>View both full screen</button>
      </div>
      <div class="vtPair">${pair.map(panel).join('')}</div>
      <div class="vtCopy"><h2>${heading}</h2><p>${prose}</p></div>
      <div class="vtSteps">
        <a href="${i?path(t,i-1):'#trails'}">${i?'← Previous':'← All trails'}</a>
        <div>${t.steps.map(([name],j)=>`<a href="${path(t,j)}" aria-label="Pair ${j+1} · ${name}" ${i===j?'aria-current="step"':''}>${j+1}</a>`).join('')}</div>
        ${i<3?`<a class="vtNext" href="${path(t,i+1)}">Next pair →</a>`:'<a class="vtNext" href="#trails">Finish →</a>'}
      </div>
      ${i===3?`<a class="vtMore" href="${path(next)}">Next trail · ${next.title} →</a>`:''}
      <details class="vtCredits"><summary>Image credits</summary>${pair.map(([id])=>`<p>${W[id].title} · Detail and full view · ${reproductionCredit(id)}</p>`).join('')}</details>
    </section>`
    const toggle=main.querySelector('[data-whole]')
    let whole=false
    const images=[...main.querySelectorAll('.vtImage')]
    images.forEach((button,n)=>{
      const [id,box]=pair[n]
      button.onclick=()=>PictureViewer.works([id],false,whole?undefined:box,!whole)
    })
    toggle.onclick=()=>{
      whole=!whole
      toggle.textContent=whole?'Show details':'Show whole works'
      toggle.setAttribute('aria-pressed',String(whole))
      images.forEach((button,n)=>{
        const pic=pair[n]
        button.innerHTML=whole?img(pic[0]):fragment(pic)
        button.setAttribute('aria-label','Enlarge '+(whole?W[pic[0]].title:pic[2]))
      })
    }
    main.querySelector('[data-both]').onclick=()=>PictureViewer.works(pair.map(pic=>pic[0]),false,whole?undefined:pair.map(pic=>pic[1]),!whole)
  }
  function forWork(id){
    const t=trails.find(t=>t.pictures.some(([k])=>k===id))
    if(!t)return null
    const i=Math.min(t.steps.length-1,t.pictures.findIndex(([k])=>k===id))
    return {href:path(t,i),title:t.title}
  }
  function after(page){
    if(page==='trails'){
      document.title=main.querySelector('h1').textContent+' · The History of Looking'
      return
    }
    if(!W[page])return
    const trail=forWork(page)
    if(!trail)return
    main.querySelector('.detailPage>.split>article')?.insertAdjacentHTML('beforeend',
      `<a class="vtMore" href="${trail.href}">Visual trail · ${trail.title} →</a>`)
  }
  return {render,after,forWork}
})()
