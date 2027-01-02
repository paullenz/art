W['8_8']={id:'8_8',a:8,year:1401,title:'Sacrifice of Isaac • competition relief',file:'Lorenzo_Ghiberti%2C_The_Sacrifice_of_Isaac%2C1401-2%2C_Florence%2C_Bargello.jpg',credit:'Armin Kleiner|by-sa/4.0',size:[1342,1500],path:'plates/8_8.jpg'}
A[8].keys.push('8_8')
const juryText=library.chapters.t9.lines
juryText.splice(juryText.indexOf('!7_4')+1,0,'!8_8','~7_4/8_8')

const objectFiles={
 '30_4':['c. 1510','Oil on canvas · 81.2 × 66.3 cm','National Gallery, London · NG1944','The sitter was once identified as the poet Ariosto. The proposed name Gerolamo Barbarigo remains uncertain. The sleeve provides a safer way of recognising the picture.',['National Gallery · Portrait of Gerolamo (?) Barbarigo','https://www.nationalgallery.org.uk/paintings/titian-portrait-of-gerolamo-barbarigo']],
 '32_7':['1527','Oil on canvas · 104.3 × 116.8 cm','Royal Collection · RCIN 405776','Signed and dated. Andrea Odoni collected antiquities in Venice. The significance of the statuette in his hand in relation to the cross at his breast remains open to interpretation.',['Royal Collection · Andrea Odoni','https://www.rct.uk/collection/405776']],
 '0_1':['1290–1300','Tempera and gold on wood · 384 × 223 cm','Uffizi, Florence · 1890 no. 8343','From the Vallombrosian church of Santa Trinita in Florence. The four figures below the throne are part of the painted architecture.','cima'],
 '1_6':['c. 1285','Tempera and gold on wood · 450 × 290 cm','Uffizi, Florence · on deposit','The Florentine Laudesi, a confraternity who sang praises to the Virgin, engaged Duccio of Siena for Santa Maria Novella. The familiar name comes from a later position in the Rucellai chapel.','duccio'],
 '2_10':['c. 1310','Tempera and gold on wood · 325 × 204 cm','Uffizi, Florence · 1890 no. 8344','Made for the church of Ognissanti, Florence, associated with the Humiliati. Its exact location is debated. A side altar and the screen dividing the choir from the nave offer different viewing conditions.','giotto'],
 '0_4':['Before 1288','Tempera and gold on wood · 433 × 390 cm','Santa Croce, Florence','Probably associated with the screen across the church. The flood of 1966 cost the cross roughly sixty per cent of its paint. A visible break in a contour may belong to that history.','croce'],
 '2_5':['c. 1300','Tempera on wood','Tempio Malatestiano, Rimini','The church of San Francesco was subsequently remodelled. Missing terminal panels limit any reconstruction of the relationship between Christ and the attendant figures.','rimini','coletti'],
 '6_10':['1395–1405','Painted and gilded limestone','Chartreuse de Champmol, Dijon','Surviving lower part of the Great Cross commissioned by Philip the Bold. The work of Sluter and his workshop, including Claus de Werve, with painting associated with Jean Malouel.','well','nash'],
 '6_14':['1395–1405','Painted and gilded limestone · detail','Chartreuse de Champmol, Dijon','An angel above the prophets on the same Great Cross. The close photograph isolates a figure once seen in relation to a Crucifixion above it.','well','nash'],
 '4_10':['1338–39','Fresco · city section','Museo Civico, Palazzo Pubblico, Siena','East wall of the Sala della Pace, chamber of the Nine. The road continues through the gate into the next view.','city'],
 '4_11':['1338–39','Fresco · countryside section','Museo Civico, Palazzo Pubblico, Siena','Part of the same wall as the city. The winged figure above the road is Security. The boundaries of this photograph are modern editorial choices.','country'],
 '3_1':['1333','Tempera and gold on wood · 184 × 210 cm','Uffizi, Florence · 1890 nos. 451–453','Signed by Simone Martini and Lippo Memmi. Made for the altar of Saint Ansanus in Siena Cathedral. The signature establishes a collaboration without dividing up their labour.','martini'],
 '4_5':['1344','Tempera on panel','Pinacoteca Nazionale, Siena · inv. 88','Made for the Gabella, a tax office of the commune of Siena. Consider how much of the space between Gabriel and Mary is occupied by the column.','ambrogio'],
 '7_4':['1401–02','Gilded bronze','Museo Nazionale del Bargello, Florence','Brunelleschi’s trial relief for the Calimala guild’s Baptistery doors competition. Follow the contact between the angel and the arm holding the knife.','jury'],
 '8_8':['1401–02','Gilded bronze','Museo Nazionale del Bargello, Florence','Ghiberti’s surviving competition entry. The quatrefoil outline was a condition shared with Brunelleschi. Compare the space left between the angel and Abraham.','jury'],
 '8_5':['1425–52','Gilded bronze · design for the east doors','Original doors in the Museo dell’Opera del Duomo, Florence','The Abraham panel belongs to Ghiberti’s later Gates of Paradise. Several episodes share the square field. Replicas occupy the Baptistery doorway.','gates']
}
function recordFor(id,compact=false){
 if(!objectFiles[id])return ''
 const [date,material,place,note,...refs]=objectFiles[id]
 return `<details class="objectFile"><summary>Object record${compact?'':' · '+date}</summary><p><strong>${material}</strong><br>${place}</p><p>${note}</p>${typeof BrugesPilot==='undefined'?'':BrugesPilot.reading(id)}${refs.map(key=>{
 const [title,url]=Array.isArray(key)?key:foundations.sources[key]
 return outside(url,title)
 }).join('<br>')}</details>`
}
