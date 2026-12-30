// Pure data contract. No input paths, commands or expressions are evaluated.
export const files=['director','characters','scene-layout','animation-timeline','stroke-plan','camera-plan','audio-plan','render-config']
const check=(v,m)=>{if(!v)throw Error('AGY v2 — '+m)}
const range=(n,a,b)=>Number.isFinite(n)&&n>=a&&n<=b
const list=(a,max)=>Array.isArray(a)&&a.length<=max
const id=v=>typeof v==='string'&&/^[a-z][a-z0-9-]{0,29}$/.test(v)
const point=p=>list(p,2)&&p.length===2&&range(p[0],22,518)&&range(p[1],80,738)
const has=(o,k)=>Object.hasOwn(o,k)
const keys=(o,s)=>check(o&&typeof o==='object'&&!Array.isArray(o)&&Object.keys(o).every(k=>s.split(' ').includes(k)),'kolom tidak dikenal, gunakan '+s)
const clean=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const wordList=c=>c.text.split(/\s+/)
export function compile(b,data,times=null){
 keys(data,files.join(' '))
 const d=data.director,conf=data['render-config'],audio=data['audio-plan'],people=data.characters
 keys(d,'version style episodeSlug')
 check(d.version==='2.0.0'&&['B9','B15'].includes(d.style)&&b.director?.style===d.style&&b.episodeSlug===d.episodeSlug,'versi, gaya atau slug')
 const white=d.style==='B9'
 keys(conf,'width height fps captionWords')
 check(conf.width===1080&&conf.height===1920&&conf.fps===30&&Number.isInteger(conf.captionWords)&&range(conf.captionWords,1,5)&&Number.isInteger(b.duration*30),'format render')
 keys(audio,'bgm effects')
 check(['none','local'].includes(audio.bgm)&&list(audio.effects,80),'audio')
 check(list(people,12)&&new Set(people.map(a=>a.alias)).size===people.length,'karakter')
 const color=v=>typeof v==='string'&&/^[0-9a-f]{6}$/i.test(v)
 for(const p of people){
  keys(p,'alias shirt hair')
  check(b.cast.some(a=>a.alias===p.alias)&&color(p.shirt)&&['bun','crop','wave'].includes(p.hair),'profil karakter')
 }
 const captions=[]
 for(const c of b.cues){
  const words=wordList(c),ts=times?times[c.cueId]:words.map((_,i)=>c.start+(c.end-c.start)*i/words.length)
  check(Array.isArray(ts)&&ts.length===words.length&&ts.every((x,i)=>range(x,c.start,c.end)&&x<c.end&&(!i||x>ts[i-1])),'waktu kata '+c.cueId)
  const count=Math.ceil(words.length/conf.captionWords)
  for(let j=0;j<count;j++){
   const i=Math.round(j*words.length/count),end=Math.round((j+1)*words.length/count)
   captions.push({start:i?ts[i]:c.start,end:ts[end]??c.end,text:words.slice(i,end).join(' ')})
  }
 }
 let drags=0
 const scenes=b.scenes.map((s,i)=>{
  const get=key=>{
   const rows=data[key]
   check(list(rows,b.scenes.length)&&rows.length===b.scenes.length&&rows[i].scene===s.id,key+' urutan '+s.id)
   return rows[i]
  }
  const a=s.actions[0],c=b.cues[a.cueId-1],key=a.triggerWord.split(/\s+/).map(clean)
  const words=wordList(c).map(clean),ix=words.findIndex((_,j)=>key.every((k,n)=>words[j+n]===k))
  check(ix>=0,s.id+' pemicu')
  const trigger=times?times[c.cueId][ix]:a.timeOffsetSec
  const start=s.start,end=s.end,dur=end-start
  check(trigger>=start&&trigger<end,s.id+' pemicu di luar adegan')
  const layout=get('scene-layout'),timeline=get('animation-timeline'),cam=get('camera-plan'),ink=get('stroke-plan')
  keys(layout,'scene objects');keys(timeline,'scene events');keys(cam,'scene zoom');keys(ink,'scene strokes')
  check(range(cam.zoom,1,1.08)&&(!white||cam.zoom===1),s.id+' zoom')
  check(list(layout.objects,32)&&layout.objects.length&&list(timeline.events,64)&&list(ink.strokes,32),s.id+' batas jumlah')
  const objs=new Map()
  for(const o of layout.objects){
   keys(o,'id kind at size text actor mood color points amount')
   check(id(o.id)&&!objs.has(o.id)&&point(o.at)&&range(o.size,o.kind==='path'?1:8,220),s.id+' ID atau posisi objek')
   check(['actor','coin','jar','box','bag','label','path','bar','price'].includes(o.kind)&&(!o.color||color(o.color)),s.id+' jenis objek atau warna')
   if(o.kind==='actor')check(o.size<=150&&people.some(p=>p.alias===o.actor)&&s.visibleCharacters.includes(o.actor)&&['happy','sad','wow'].includes(o.mood),s.id+' aktor')
   if(o.kind==='label')check(typeof o.text==='string'&&o.text.trim()&&o.text.length<=32&&!/[\r\n]/.test(o.text)&&o.size<=55,s.id+' label')
   if(o.kind==='price')check(!white&&Number.isSafeInteger(o.amount)&&range(o.amount,0,1e12)&&o.size<=48,s.id+' nominal rupiah')
   if(o.kind==='path')check(list(o.points,128)&&o.points.length>=2&&o.points.every(p=>list(p,2)&&p.length===2&&p.every(v=>range(v,-500,500))&&point([p[0]+o.at[0],p[1]+o.at[1]]))&&o.size<=8,s.id+' path')
   objs.set(o.id,o)
  }
  check(s.visibleCharacters.every(alias=>layout.objects.some(o=>o.kind==='actor'&&o.actor===alias)),s.id+' karakter hilang')
  let last=0
  const strokes=ink.strokes.map(m=>{
   keys(m,'target at duration')
   check(white&&objs.has(m.target)&&range(m.at,last,dur)&&range(m.duration,.1,dur-m.at+1e-6),s.id+' antrean pena')
   last=m.at+m.duration
   return {...m}
  })
  check(!white||new Set(strokes.map(x=>x.target)).size===objs.size&&strokes.length===objs.size,s.id+' setiap objek B9 digambar sekali')
  const events=timeline.events.map(m=>{
   keys(m,'target type at offset duration to')
   const at=(m.at==='trigger'?trigger-start:m.at)
   check(range(at,0,dur)&&range(m.offset??0,-5,5),s.id+' waktu aksi')
   const t=at+(m.offset??0),end=t+m.duration,o=objs.get(m.target)
   check(o&&range(t,0,dur)&&range(m.duration,.1,dur)&&end<=dur+1e-6,s.id+' aksi di luar waktu atau target')
   check((white?['drag','move']:['move','pop','point','bounce']).includes(m.type),s.id+' jenis aksi')
   if(['drag','move'].includes(m.type))check(point(m.to)&&o.kind!=='path',s.id+' tujuan gerak')
   if(m.type==='point')check(o.kind==='actor',s.id+' pose')
   if(white){
    check(strokes.find(x=>x.target===m.target).at+strokes.find(x=>x.target===m.target).duration<=t+1e-6,s.id+' objek belum selesai')
    if(m.type==='drag'){
     check(o.kind==='coin'&&m.duration>=.5&&Math.hypot(m.to[0]-o.at[0],m.to[1]-o.at[1])>=40,s.id+' pindahkan koin minimal 40 unit')
     check(strokes.every(x=>x.at+x.duration<=t||x.at>=end),s.id+' drag bertabrakan dengan pena')
     drags++
    }
   }
   return {...m,at:t}
  }).sort((a,b)=>a.at-b.at)
  for(const [j,m] of events.entries())check(!events.slice(0,j).some(x=>x.at+x.duration>m.at+1e-6&&(white||x.target===m.target)),s.id+' gerakan tumpang tindih')
  return {id:s.id,start,end,trigger,zoom:cam.zoom,objects:layout.objects,strokes,events}
 })
 check(!white||drags>0,'B9 perlu satu drag bermakna')
 const effects=audio.effects.map(e=>{
  keys(e,'scene sound at offset db')
  const sc=scenes.find(s=>s.id===e.scene)
  check(sc&&['coin','tap','tick','lock'].includes(e.sound)&&range(e.db,-42,-10)&&range(e.offset??0,-5,5)&&(e.at==='trigger'||Number.isFinite(e.at)),'efek suara')
  const at=(e.at==='trigger'?sc.trigger:sc.start+e.at)+(e.offset??0)
  check(at>=sc.start&&at<sc.end,'waktu efek')
  return {...e,at}
 })
 return {style:d.style,version:d.version,duration:b.duration,voiceId:b.voiceId,estimated:!times,people,scenes,captions,bgm:audio.bgm,effects}
}
