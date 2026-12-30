import fs from 'node:fs'
import catalog from '../../config/stickman/catalog.json' with {type:'json'}
const person=catalog.characters.find(x=>x.alias==='devlin')
const narration=['Uang jajan sering habis sebelum sempat menabung?', 'Coba sisihkan satu koin ke tabungan.']
const scenes=['scene-01','scene-02']
const cues=narration.map((text,i)=>({cueId:i+1,speaker:'devlin',text,start:i*5,end:i*5+4.8}))
for(const style of ['B9','B15']){
 const white=style==='B9',slug='satu-koin-'+style.toLowerCase(),out='exports/AGY-Preproduction-v2/'+style
 fs.mkdirSync(out,{recursive:true})
 const put=(n,d)=>fs.writeFileSync(out+'/'+n,typeof d==='string'?d:JSON.stringify(d,null,2)+'\n')
 const book={episodeSlug:slug,schemaVersion:'1.0.0',mode:'plan-only',director:{style},catalogVersion:{animations:'1.1.0'},
  narrator:'devlin',voiceId:person.voiceId,voiceName:person.voiceName,cast:[{...person,speaks:true,role:'narrator'}],multiVoice:false,unresolved:[],
  format:{width:1080,height:1920,aspectRatio:'9:16'},fps:30,duration:10,cues,scenes:[]}
 const manifest={episodeSlug:slug,schemaVersion:'1.0.0',mode:'plan-only',assets:[]}
 const rows=(a,b)=>scenes.map((scene,i)=>({scene,...[a,b][i]}))
 for(const [i,id] of scenes.entries()){
  const componentId=i?'ST12':'ST01',ref='art-'+componentId
  const {name,id:fid,format}=catalog.financialComponents.find(x=>x.actionIds.includes(componentId))
  manifest.assets.push({id:ref,catalogId:componentId,category:'code_graphic',reusedInScenes:[id],relativePath:null,availability:'available'})
  book.scenes.push({id,start:i*5,end:i*5+5,cueIds:[i+1],visibleCharacters:['devlin'],setting:{environmentId:'home'},assetRefs:[ref],props:[],
    actions:[{componentId,cueId:i+1,character:'devlin',triggerWord:i?'tabungan':'habis',timeOffsetSec:i?8.35:2.1,labels:i?['Uang jajan','Tabungan']:[],values:[],
      startAction:i?'Pindahkan satu koin dari pos jajan ke tabungan':'Devlin terkejut saat koin terakhir keluar dari kantong'}],
    camera:{movement:white?'static':'push'},overlay:{tag:'SATU KOIN',title:i?'Sisihkan dulu':'Uang jajan',subtitle:i?'Satu koin':'Cepat habis?',onScreenText:i?'Sisihkan dulu':'Uang jajan cepat habis?'},financialComponent:{name,id:fid,format},status:'mapped'})
 }
 put('brief.md','# Satu koin\n\nTarget Durasi VO 10 detik\n\n## Narasi\n\n'+narration.join(' ')+'\n')
 put('voice.srt',cues.map(c=>c.cueId+'\n00:00:0'+c.start+',000 --> 00:00:0'+Math.floor(c.end)+',800\n'+c.text).join('\n\n')+'\n')
 put('storyboard.json',book);put('asset-manifest.json',manifest)
 put('director.json',{version:'2.0.0',style,episodeSlug:slug})
 put('characters.json',[{alias:'devlin',hair:'crop',shirt:'69b5ad'}])
 const obj=(id,kind,x,y,size,more={})=>({id,kind,at:[x,y],size,...more})
 const hero=(x,y,mood,size)=>obj('hero','actor',x,y,size,{actor:'devlin',mood})
 const label=(id,x,y,text,size)=>obj(id,'label',x,y,size,{text})
 const coin=(x,y)=>obj('gold','coin',x,y,51,{color:white?'b83433':'ffcd57'})
 const title=text=>label('title',270,172,text,34)
 const one=[title('Uang jajan habis?'),hero(144,442,'wow',150),obj('shop','bag',365,440,157,{color:'ed845f'}),coin(364,360),
 obj('marks','path',221,346,3,{points:[[0,13],[20,-6],[18,13],[40,0]],color:'b83433'})]
 const two=[title('Sisihkan dulu'),hero(267,335,'happy',132),obj('daily','bag',119,541,146,{color:'ef9267'}),obj('saving','jar',407,539,150,{color:'64ae92'}),coin(119,420),label('left',119,668,'Jajan',25),label('right',407,668,'Tabungan',25)]
 if(!white)two.push(obj('amount','price',270,713,29,{amount:1000,color:'95402e'}))
 put('scene-layout.json',rows({objects:one},{objects:two}))
 const draw=(target,at,duration)=>({target,at,duration})
 put('stroke-plan.json',rows({strokes:white?[draw('title',0,.68),draw('hero',.72,.86),draw('shop',1.62,.5),draw('gold',2.15,.32),draw('marks',3.8,.32)]:[]},
 {strokes:white?[draw('title',0,.57),draw('hero',.62,.78),draw('daily',1.44,.36),draw('saving',1.84,.48),draw('gold',2.36,.28),draw('left',3.9,.34),draw('right',4.27,.52)]:[]}))
 put('animation-timeline.json',rows({events:[{target:'gold',type:'move',at:2.6,duration:.93,to:[278,610]},...white?[]:[{target:'hero',type:'bounce',at:'trigger',duration:.58},{target:'marks',type:'pop',at:2.7,duration:.42}]]},
 {events:[{target:'gold',type:white?'drag':'move',at:2.79,duration:1.04,to:[408,423]},...white?[]:[{target:'hero',type:'point',at:2.3,duration:1.5},{target:'amount',type:'pop',at:3.85,duration:.5}]]}))
 put('camera-plan.json',rows({zoom:white?1:1.04},{zoom:white?1:1.025}))
 put('audio-plan.json',{bgm:'none',effects:[{scene:scenes[0],at:'trigger',sound:'tap',db:-24},{scene:scenes[1],at:3.78,sound:'coin',db:-20}]})
 put('render-config.json',{width:1080,height:1920,fps:30,captionWords:3})
}
