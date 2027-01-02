// Reading stops retain the walk's original key for bookmarks and progress.
// Resolve headings in the public edition, so an inserted section cannot
// silently send a reader to the wrong passage. Headings load before the prose.
const WalkSections=(()=>{
  // time/walk/stop → original destination, essay, section heading, picture
  const readings={
    '45/0/1': ['a42','a42','A patron, seasonal work and the scale of a room','42_1'],
    '45/1/1': ['a43','a43','Melencolia, knowledge and its limits','43_11'],
    '45/2/1': ['a22','t20','How much air is there in the distance?','22_100'],
    '45/3/1': ['a2','t7','A funeral with too few people in it','2_7'],
    '45/4/1': ['a17','a17','The view above a piece of furniture','17_12'],
    '45/5/1': ['a15','a15','The anecdote that swallowed a career','15_2'],
    '45/6/1': ['a27','a27','A job for a model','27_7'],
    '45/7/1': ['a30','a30','What an apostle could see','30_7'],
    '45/8/1': ['a21','a21','The outside of the world','21_3'],
    '45/9/1': ['a1','t6','One city, two majesties','1_9'],
    '45/10/1': ['a8','a8','How to win a competition twice','8_8'],
    '45/11/1': ['a10','t15','A man takes off his coat','10_3'],
    '45/12/1': ['a16','a16','The distance to an arrest','16_2'],
    '45/13/1': ['a9','a9','The distance between a door and a roof','9_8'],
    '45/14/1': ['a83','a83','Guests who might be soldiers','83_2'],
    '45/15/1': ['a155','a155','How far could a portrait take you?','155_1'],
    '45/16/1': ['a20','a20','Two scales of attention','20_4'],
    '45/17/1': ['a5','a5','The father in the next room','5_9']
  }

  function get(time,n,step,path){
    const data=readings[time+'/'+n+'/'+step]
    if(!data||data[0]!==path)return null
    const [,page,title,image]=data
    if(!essays[page])return null
    const headings=periodEssay(page).lines.filter(line=>line.startsWith('#'))
    const section=headings.indexOf('#'+title)+1
    return section?{page,section,title,image}:null
  }

  function route(time,n,step,path){
    const stop=get(time,n,step,path)
    return stop?stop.page+'/section/'+stop.section:path
  }

  return {get,route}
})()
