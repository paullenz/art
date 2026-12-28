// Further studies of works already in the gallery. Each question belongs to the first view of the pair.
;(()=>{
 function add(label,id,heading,pair,question,fields,refs,text){
   const group=studyRoutes[label] ||= Object.create(null)
   group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
   guidedWorks[id]={...group[id],label,group}
   studyQuestions[id]=question
   objectFiles[id]=[...fields,...refs]
   W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...fields,question].join(' ')
 }
 add('Verrocchio · low viewpoints','23_1','How deep is the Jordan?','24_1',
 'Place a sheet across the top two thirds of each image. Which changes of colour would help you find the bank or the steps? Where would the next person in line put a foot?',
 ['c. 1470–75','Tempera and oil on panel · 177 × 151 cm','Uffizi, Florence · 1890 no. 8358','Andrea del Verrocchio and Leonardo da Vinci. The Uffizi discusses several possible divisions of labour. No individual attribution is assumed here for the water.'],
 [['Uffizi · The Baptism of Christ, 8358','https://www.uffizi.it/en/artworks/verrocchio-leonardo-baptism-of-christ']],
 `Begin with the dry feet. This proves surprisingly difficult. The two angels have knelt down on the bank and disappeared into their clothes. The Baptist has planted one foot on a rock, but where is the other? A sudden drop down the side of his pink mantle leads to toes at the very edge of the painting. His legs span a fair length of riverbank. Try adopting that stance before reaching over somebody’s head with a full bowl.
The most secure footing would seem to belong to the man in the middle. Follow the shin on our left into the brown water. Little horizontal strokes begin to interrupt the continuous light on the bone. Lower down it is possible to see individual toes again. Try tracing the outline of the other foot with the same confidence. The river makes a small experiment available to us. One can lose sight of a boundary while remaining perfectly sure that the body continues.
Now look upstream. There is a considerable stretch of bright water between the shoulders of the left angel and the distant hills. Find a continuous channel connecting it to the pool. You will have to cross a surprising amount of painted cloth and flesh. In a landscape with hardly any room to spare the painter has allowed us two very different experiences of water, one measured in miles, the other in inches.
John carries words as well as water. The Uffizi transcribes the scroll and supplies the continuation of the verse in brackets. [1] How much of the text could a spectator recover from the painted surface alone? Follow the turn of the strip round the staff. Here too we carry something across an interruption, this time with the assistance of memory.`)
 add('Verrocchio · low viewpoints','23_2','A second face at floor level','27_1',
 'Follow the long outer edge of the armed hand down towards the support. Which David gives away the size of the adversary, and where would you have to stand to see the evidence?',
 ['c. 1468–70','Bronze with traces of gilding · 126 cm','Museo Nazionale del Bargello, Florence','Italian national catalogue 0900006745. The recorded sale by Lorenzo and Giuliano de’ Medici to the Signoria in 1476 supplies a limit for dating the cast.'],
 [['Ministero della Cultura · 0900006745','https://catalogo.cultura.gov.it/detail/HistoricOrArtisticProperty/0900006745'],['National Gallery of Art · Verrocchio’s David Restored, 2004','https://www.nga.gov/exhibitions/verrocchios-david-restored']],
 `Find the brightest point on the dead man’s face. At this distance the bridge of the nose catches enough light to bring a second portrait out of what initially looks like an elaborate piece of metalwork around the boy’s ankles. Move up to the living face. How much of either expression can you read without assistance from the behaviour of the mouth?
The curls present an odd difficulty. In a drawing of the silhouette we should probably give David the more luxuriant head of hair. Inside the silhouette it is Goliath who has the space for an astonishing variety of loops, waves and abrupt changes of direction. Look where the beard meets the edge of the support. The mass of hair makes a convenient cushion for a head that might otherwise seem in danger of rolling off.
Consider the advantage of being allowed to arrange a victory after the event. In its account of the restoration the National Gallery of Art identifies the position between the feet as the original one. [2] In this photograph one foot is much easier to find than the other. How far would the camera have to travel sideways before the head appeared central to the stance? A description of the assembly and a description of the view can differ considerably.
The Italian catalogue reports traces of gold along the borders of the garment. [1] Mark the places where its bands change direction. The metal has been made to suggest that a small movement of the boy’s waist could set a whole series of bright lines in motion. The most intricate surface below him has come permanently to rest.`)
})()
