// The route links to existing records. Store only a validated return key in browser history.
const MirrorRoute = (() => {
  'use strict'
  const steps = [
    ['12_1','Stand in the room','Follow the floorboards towards the far wall. If you faced the couple from here, which side of their bodies would be hidden from you?'],
    ['compare/12_1/12_10','Look behind the couple','Keep the room in one window and enlarge the glass in the other. Trace the backs of the two figures you already know before counting the figures in the doorway.'],
    ['12_10','Read the writing separately','The inscription gives a name. The reflection gives two small figures. What evidence would connect that name to either of them?'],
    ['t14','Test the surface','Read “Before you look in the mirror”. A change to the position of a hand can alter the story you tell about the exchange, even while the glass stays covered.'],
    ['48_1','Step up to the counter','In the shop, look low on the right. Find the people outside. Where would you stand to see the street directly instead of seeing it in the glass?'],
    ['compare/12_1/48_1','Move from wall to counter','Compare the height of each mirror with the hands nearby. Which picture gives you a place among the figures, and which leaves you outside? This is a visual comparison. It cannot establish that Christus saw Van Eyck’s panel.'],
    ['a48','Try a different illusion','Find the fly in the portrait of a Carthusian in the chapter on Christus. The fly seems to come towards us. The mirror draws a space behind us into the painting. Which illusion needs a painted frame?'],
    ['course/14','Reconsider the witnesses','Try “A witness in a circle” in Week 14. Cover the mirror and inscription, write down what the gesture suggests, then uncover them. Which part of your account can you now defend?']
  ]
  const titles = new Map([['ideas','Ideas'],['compare/12_1/12_10','Room and detail'],['compare/12_1/48_1','The two mirrors'],['course/14','Week 14 · The problem of symbols']])
  const name = key => titles.get(key) || entry(key).title
  const available = ([target]) => target!=='course/14'||OptionalReading.active()
  const known = key => key==='ideas'||steps.some(step=>step[0]===key&&available(step))
  let origin = 'ideas'
  function render(key) {
    origin = known(key) ? key : 'ideas'
    main.innerHTML = `<section class="reading">
      <small>${link('ideas','Ideas')} · Looking across pictures</small>
      <h1>Mirrors and spectatorship</h1>
      <p class="lead">Where does the painter put you? Start with the room in the Arnolfini Portrait or the street outside a goldsmith’s shop. Each reflection shows something beyond the picture’s edge.</p>
      <p>${link(origin,'← Back to '+name(origin))}</p>
      <ol class="mirrorStops">${steps.filter(available).map(([id,title,why],i)=>`<li class="thread">
        <small>0${i+1} · ${title}</small><h2>${link(id,name(id))}</h2><p>${why}</p>
      </li>`).join('')}</ol>
      <p>${link(origin,'← Back to '+name(origin))}</p>
    </section>`
  }
  function connect(key,from) {
    if(!known(key))return
    const heading=main.querySelector('h1')
    if(!heading)return
    const start=from==='mirrors'?origin:history.state?.mirrorStart
    const returning=known(start)
    if(from==='mirrors')history.replaceState({...history.state,mirrorStart:start},'')
    const route='mirrors/'+(returning?start:key)
    const home=returning && key!==start?link(start,'Back to '+name(start)):''
    heading.insertAdjacentHTML('afterend',`<div class="row mirrorPath">${link(route,(returning?'← Return to ':'Explore · ')+'Mirrors and spectatorship')}${home}</div>`)
  }
  return {render,connect}
})()
