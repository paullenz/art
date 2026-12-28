// Source-linked studies: the original painting and photography remain at the museum.
;(()=>{
 function study(label,id,heading,pair,question,refs,text){
  const group=studyRoutes[label] ||= Object.create(null)
  group[id]={heading,pair,refs,paragraphs:text.trim().split('\n')}
  guidedWorks[id]={...group[id],label,group}
  studyQuestions[id]=question
  W[id].extra=[W[id].extra,label,heading,...group[id].paragraphs,...objectFiles[id].slice(0,4),question].join(' ')
 }
 const label='Viseu · A workshop and its commissions'
 const source=n=>library.sources['cat170_'+n]
 const martha=source(4),pet=source(5),bust=source(6),ensemble=source(7),james=source(8),bart=source(9),cathedral=source(10),mel=source(11),prod=source(12)
 study(label,'170_1','What travels from an engraving into a chapel?','161_3','Open the museum’s complete view and both engravings. Make separate lists of comparable features and features specific to each painting or print.',[martha,mel,prod,cathedral],`
The picture at Viseu belongs to a chapel associated with Martha. Open the linked museum record rather than using an unrelated photograph. Locate the table, the two sisters, the painted heraldry and the smaller scene at the right. The museum’s interpretation of the little scene puts it in the later life of the saint, rather than in the afternoon spent with Christ. Are there features which encourage the viewer to read it as another image rather than a continuation of the room? [1]
Next open Melencolia I and concentrate on the relation of the head, the supporting arm and the seated body. What alteration would enable a shape invented for an allegorical engraving to take part in the encounter between Christ and Mary? Make a tracing of the major directions rather than trying to copy facial details. Decide what is shared and what has been added to make the new story comprehensible. The museum proposes an influence; comparison can test the proposal without establishing the exact copy of the print used. [1] [2]
Use the Prodigal Son to ask a different question. The museum connects it with features of the distant architecture. Distinguish between recognisably equivalent buildings and more broadly equivalent ways of constructing a view of a town. An observation of the second kind could remain valid even if another printed design had supplied the exact building. [3]
Finally look at the complete Saint Peter in the museum record. The person associated with the commissioning of both these paintings is Miguel da Silva, but a coat of arms and a position at a painted table are distinct ways of making patronage visible. Do not treat the two panels as if they belonged to the same altar. Fontelo and the cathedral are different destinations. [1] [4]
`)
 study(label,'170_2','A saint made to fit a narrow board','161_3','Open both museum records, sketch the perimeter of each main panel to scale on paper, and place the attribute of Peter in each perimeter.',[pet,ensemble,james,bart,cathedral],`
The 138 by 56 centimetre parish panel is narrow; its companion Bartholomew is 138 by 55 centimetres. James is recorded as 122 by 78. Put those three rectangles side by side on squared paper, but do not label any fixed arrangement as their original position without a further source. Keep the painted area separate from the dimensions of a frame or a complete altar. [1] [2] [3] [4]
Find the two objects Peter holds. Ask which would be sufficient to establish his identity apart from the details of the face. The catalogue makes a comparison with the types invented by Fernandes for the cathedral. Identify the elements of his Peter that Vaz could have retained even when painting the saint in a setting of completely different proportions. [1] [5]
The museum comments on the irregularities of anatomical drawing and on the execution of the hands in these works. Write an account of the panel which acknowledges that judgement, then test a separate account of its likely legibility from a church aisle. Distinguish a question about who made the image from a question about how a devout observer could recognise and use it. [1] [2] [3] [4]
The paired local view of the cathedral Peter is a crop. Its proportions cannot be used for the scale exercise; use the museum’s full panel dimensions at the linked source. For the parish work there is no reproduction embedded here because reuse permission has not been established. [5]
`)
 study(label,'170_3','A head which might belong to a larger ensemble','170_2','Use the museum records to compare the direction of Peter’s eyes and the relationship of his nose to the shape of the beard. Which details could be transferred from a drawing?', [bust,pet,martha],`
At thirty by twenty-seven centimetres the small bust of Peter is a manageable object to move and to examine close up. The national catalogue is cautious about its earlier provenance and its possible original position within a larger work. Keep that question separate from the known church from which it entered the collection. [1]
Compare the head here with the seated Peter at Cassurrães. The latter figure also has weight, hands, clothing and an attribute with a particular function in the much larger board. A related design for a face could therefore have been useful without requiring that everything beneath it be identical. [1] [2]
The catalogue specifically relates the bust to the representation of Peter in Christ in the House of Martha. Test the suggestion with the source photographs by comparing the relationship between the brow, bridge of the nose and shape below the jaw. Where do you have to allow for a turn of the head? A common model and a common painter are related propositions, not interchangeable ones. [1] [3]
`)
})()
