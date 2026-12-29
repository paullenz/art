// Source-linked studies: the original painting and photography remain at the museum.
;(()=>{
 function study(label,id,heading,pair,question,refs,text){
  const group=studyRoutes[label] ||= Object.create(null)
  group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
  guidedWorks[id]={...group[id],label,group}
  studyQuestions[id]=question
  W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const label='Florence · Architecture and access'
 const source=n=>library.sources['cat171_'+n]
 study(label,'171_1','Two photographs of the reading room','11_1','Draw one possible position for a reader and mark the nearest source of daylight. How would you get there without interrupting anyone else?',[source(7),source(6),source(5)],`
Open the museum photograph, then the photograph on printed page 235 of Allie Terry-Fritsch’s article. Use the round feature over the distant door to check whether you are looking in the same direction. In one picture a piece of furniture rises into the foreground of that distant view. In the other you can follow the pattern of the floor almost to the threshold. The contents of a museum room can change in the interval between two exposures. [1] [2]
Compare the sides next. At the right of the colour photograph the first opening we can see in full is dark. A little further down the wall an opening seems almost to have vanished in the light. From a photograph it would be risky to decide which side of the building made the better place for a reader. An exposure chosen to show the vault may lose much of what is happening at a window. [1]
For a different sort of view go to the plans reproduced in the article. Start with the stair between church and sacristy and trace the last part of the journey to the books. Mark the doorways where your route passes a cell. Which walls could you have seen simply by walking past, and which would have required an invitation to enter? The plan can help you separate those questions even where it cannot tell you whether a door stood open. [2] [3]
`)
 study(label,'171_2','A way through the house','7_6','Trace the sightline from the street portal to the garden. Where would someone have to turn to reach the principal rooms upstairs?',[source(10),source(8),source(11)],`
Find Via Cavour on the ground plan. Turn the plan so that the street is below you. A short passage goes straight into the shaded square. Now distinguish the edge of the square from the much smaller square of dots inside it. The first line encloses the space you can walk around under cover. The dots are the supports along the edge of the open sky. [1]
Try to place the museum photographer. A statue is directly in the middle of the view, with a figure set in a shadowed niche on either side of it. Use the centre of the arch above the figure as a plumb line. Then look up to the shield. The shield gives the eye a point of arrival independent of the sculpture below. The museum dates the commission for Bandinelli’s Orpheus to 1519. [1]
The palace history identifies a passage beyond the court towards the garden. As an experiment, sketch the scene with the sculpture omitted. What becomes of the brightly lit strip in the distance? Check your drawing against the plan and remember that the present walls have their own history. A reconstruction of a line of sight can be persuasive even when the exact appearance of the rooms through which it passed is lost. [1] [2]
For a test of attribution look at the block between a capital and the arches it carries. Ferretti discusses a comparison with Brunelleschi’s hospital. How much of a building would you be willing to attribute on the evidence of that one joint? [3]
`)
})()
