// Keep assignments beside the passages and sources they use. readPart can
// still find the original heading, even when a whole section is optional.
const OptionalReading=(()=>{
 // A lesson can lend its context to a reading without enrolling the visitor
 // on their next trip to the site. Only the explicit switch persists in a tab.
 const key='looking.activities.v1'
 let enabled=false
 try{enabled=sessionStorage.getItem(key)==='on'}catch{}
 const courseLink=hash=>/^#course(?:\/|$)/.test(hash||'')
 function active(){
  return enabled||courseLink(location.hash)||courseLink(history.state?.origin?.hash)||history.state?.fromLesson===true
 }
 function settings(){
  const cover=main.querySelector('.courseCover')
  if(!cover)return
  const label=document.createElement('label')
  label.className='studyChoice'
  const input=document.createElement('input')
  input.type='checkbox'
  input.checked=enabled
  input.onchange=()=>{
   enabled=input.checked
   try{sessionStorage.setItem(key,enabled?'on':'off')}catch{}
  }
  label.append(input,'Show course links and activities when I browse the site in this tab')
  cover.after(label)
 }
 const names={
  'A courtroom exercise':'Who ordered paintings after the plague?',
  'An attribution exercise':'Whose drawing is it?',
  'Essential, extended and scholarly reading':'Cranach’s patrons and workshop',
  'Reading pathway and field study':'Portraits in London',
  'A London exercise in identification':'Identifying the London sitters',
  'London exercise':'How a tapestry reverses a design',
  'A workshop reading list':'Evidence from a workshop',
  'A practical historical enquiry':'What can a price tell us?'
 }
 function title(text){return names[text]||text}
 const questions={
  a3:'The names on the panel',
  a4:'Anna and Joseph in the Gospel',
  a5:'The woman on her knees',
  a15:'How the clock works',
  a30:'A signature and a cross',
  a31:'The patron’s account',
  a32:'The painter and the cabinetmaker',
  a33:'Dating the sketch',
  a34:'The agreement and the finished painting'
 }
 // A few unlabelled writing tasks follow an observation in the same paragraph.
 // Match the first words of the task rather than a position in the essay.
 const prompts={
  a42:[['For an independent study,','Three audiences for Bruegel']],
  a43:[['For independent study,','Three accounts of Dürer’s career']],
  a47:[['Write the extra premise','Identifying a painter']],
  a62:[['Write two labels,','Two labels for one portrait']],
  a129:[['In London check the National Gallery','Imitation and permission']],
  a135:[['Write two sentences explaining','Finding Saint Anthony']],
  a137:[['For a seminar on the power of print','Who read the emperor’s book?']],
  a138:[['Write a second label','Who was responsible?'],['Write down one fact','The inscription and the picture']],
  a140:[['Write a caption for the drawing','A caption for the two boys']],
  a141:[['Write two short explanations','Why believe a traveller?']],
  t59:[['Add the Hogenberg prints','What did printing change?']]
 }
 function disclosure(title){
  const box=document.createElement('details')
  box.className='optionalReading'
  const summary=document.createElement('summary')
  summary.textContent='Optional study · '+title
  box.append(summary)
  return box
 }
 function section(block,body,h){
  const box=disclosure(h.textContent)
  const summary=box.firstElementChild
  summary.setAttribute('aria-label',summary.textContent)
  summary.replaceChildren(h)
  // Move the existing nodes with their links and annotations intact.
  box.append(...body.childNodes)
  body.append(box)
  block.classList.add('optionalSection')
 }
 function exercise(p,title,task=p){
  const box=disclosure(title)
  p.after(box)
  box.append(task)
  // Keep a source for the surrounding argument visible. If it has already
  // appeared here, its duplicate belongs with the question.
  const source=box.nextElementSibling
  if(!source?.matches('.reading-link'))return
  const link=source.querySelector('a')
  const others=box.parentNode.querySelectorAll(':scope > .reading-link a')
  if(link&&[...others].some(a=>a!==link&&a.href===link.href))box.append(source)
 }
 function mixed(page,p){
  const text=p.textContent
  // Split only reviewed, plain-text prompts. Never strip an annotation.
  if(p.children.length)return
  let body,task,title
  if(page==='a43'&&text.startsWith('Make three columns for an agreed price')){
   const start=text.indexOf('What is still missing'),end=text.indexOf('Return to the same source')
   if(start<=0||end<=start)return
   body=text.slice(start,end)
   task=text.slice(0,start)+text.slice(end)
   title='The figures in Dürer’s letter'
  }else if(page==='a44'&&text.startsWith('A productive study would make two lists')){
   const split=text.indexOf('A drawing made before the sitter')
   if(split<=0)return
   task=text.slice(0,split)
   body=text.slice(split)
   title='From drawing to portrait'
  }else{
   const prompt=prompts[page]?.find(([start])=>text.includes(start))
   if(!prompt)return
   const split=text.indexOf(prompt[0])
   if(!split)return exercise(p,prompt[1])
   title=prompt[1]
   task=text.slice(split)
   body=text.slice(0,split)
  }
  p.textContent=body.trim()
  exercise(p,title,Object.assign(document.createElement('p'),{textContent:task.trim()}))
 }
 function prepare(page,reading){
  for(const block of reading.querySelectorAll('.passage')){
   if(block.querySelector('.optionalReading'))continue
   const body=block.firstElementChild,h=body.querySelector(':scope > h2[id^="part-"]')
   const paragraphs=[...body.querySelectorAll(':scope > p')]
   if(!h||!paragraphs.length)continue
   const original=h.textContent,label=title(original)
   if(label!==original){
    h.textContent=label
    const item=reading.querySelector('.essay-list button[onclick="readPart('+h.id.slice(5)+')"]')
    if(item)item.textContent=label
   }
   const levels=['Essential','Extended','Scholarly']
   const sequence=paragraphs.length===3&&paragraphs.every((p,i)=>p.textContent.startsWith(levels[i]+' · ')||p.textContent.startsWith(levels[i]+' ('))
   const single=paragraphs.length===1&&(
    page==='a44'&&original==='Testing two readings'||
    page==='a127'&&original==='London exercise'||
    page==='t59'&&original==='A practical historical enquiry')
   if(sequence||single){
    section(block,body,h)
    continue
   }
   for(const p of paragraphs){
    if(/^Scholarly (exercise|question) · /.test(p.textContent))exercise(p,questions[page]||'A question about the evidence')
    else if(prompts[page]||page==='a44')mixed(page,p)
   }
  }
  if(active())return
  // Keep the original section ids. Saved places, walk steps and links from
  // pictures all refer to these numbers, including on older bookmarks.
  for(const block of reading.querySelectorAll('.optionalSection')){
   const id=block.querySelector('h2[id^="part-"]')?.id.slice(5)
   reading.querySelector('.essay-list button[onclick="readPart('+id+')"]')?.closest('li')?.remove()
   block.remove()
  }
  reading.querySelectorAll('.optionalReading').forEach(el=>el.remove())
  const contents=reading.querySelector('.essay-list')
  if(contents)contents.querySelector('summary').textContent='In this essay · '+contents.querySelectorAll('button').length+' sections'
 }
 // Dürer’s geometry can be read in the room or tried with a pencil.
 const lute=[
  ['There is an easier way to begin. Draw a line','Imagine the table from above. The frame stands between your eye and the lute. A thread leads from your eye through the frame to a point on the lute, a little to the left of centre. Your colleague marks the spot where the thread passes through.'],
  ['Join the eye to the cross.', 'Now slide the lute twice as far away, keeping it the same distance to the left. At the frame the thread passes only half as far from the centre. A piece of wood that has moved directly away from you appears to have moved sideways.'],
  ['Try making a third cross', 'Move the lute twice as far to the left as well and the thread comes straight back to the first mark. Two points, quite a distance apart on the table, have given your colleague exactly the same place to put a dot. Which can you actually see?'],
  ['It is worth trying the change from the overhead view on our piece of paper to the side view in the woodcut.', 'Dürer now gives us a view from the side.'],
  ['The taut line supplies two pieces of information', 'A thread running from the wall to the lute settles two questions at once. Where does it cross the frame from left to right, and how far up? We could have put two points on top of one another in our view from above. Seen from the side, one might belong to the belly of the lute and the other to a string.'],
  ['Now put a piece of string through a real opening and consider what happens when you try to take it to a point on the instrument hidden behind the swelling body of the lute. There is no particular difficulty in drawing such a ray on our plan.', 'Suppose the assistant tries to take the end of the string to a point on the far side of the lute. On paper a line could go straight through the instrument.']
 ]
 function prose(id,line){
  if(id!=='t11'||active())return line
  const row=lute.find(([start])=>line.startsWith(start))
  if(!row)return line
  return row[0].endsWith('woodcut.')||row[0].endsWith('plan.')?line.replace(...row):row[1]
 }
 return {prepare,title,active,settings,courseLink,prose}
})()
