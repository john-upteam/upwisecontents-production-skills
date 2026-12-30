import fs from 'node:fs'
import path from 'node:path'
import defaults from '../config/production.json' with {type:'json'}

export function compactRows(table,assets){
  const rows=table.split('\n').filter(x=>x.trim().startsWith('|')).slice(2)
  return rows.map((line,i)=>{
    const cols=line.trim().slice(1).replace(/\|$/,'').split('|').map(x=>x.trim())
    const [range,mode,id,text]=cols
    const match=/^(\d+):([0-5]\d)\s*[-–—]\s*(\d+):([0-5]\d)$/.exec(range)
    if(!match||cols.length!==4||!text||!assets[id]||!(/^(Avatar|Grafis|[\w-]+\.(jpg|jpeg|png|mp4))$/i.test(mode)))throw Error('Periksa baris visual '+(i+1))
    const [,m,s,n,t]=match
    return '| '+String(i+1).padStart(2,'0')+' ('+(60*m+Number(s))+'–'+(60*n+Number(t))+'s) | '+mode+' | SRT | '+id+' '+assets[id].component+' | '+assets[id].format+' | '+text+' | Otomatis |'
  }).join('\n')
}

export function propsFor(id,text,props={}){
  const parts=text.split(/\s*;\s*/)
  const [first,second,third,fourth]=parts
  const basic={
    '19':{title:first,badge:second||''},'20':{text},
    '22':{title:first,items:parts.slice(1)},'30':{headline:first,buttonText:second||''},
    '41':{topText:first,label:second||''},'02':{value:first,subtitle:second||''},
    '48':{beforeLabel:first,beforeValue:second,afterLabel:third,afterValue:fourth}
  }
  return {...(basic[id]||{text}),...props}
}

export function avatarClips(plan){
  const slots=plan.scenes.filter(s=>s.isAvatar)
  let middle=0
  return slots.map(s=>{
    const name=s.from===0?'pembuka':s.from+s.durationInFrames===plan.durationInFrames?'penutup':
      (++middle===1?'tengah':'tengah-'+middle)
    return {...s,clip:name+'.mp4'}
  })
}

export function report(plan,cues,dir,avatar){
  const count=items=>items.reduce((n,c)=>n+c.text.trim().split(/\s+/).length,0)
  const lookId=avatar?.lookId??defaults.defaultLook
  const profile=defaults.looks[lookId]
  const issues=[]
  const words=count(cues)
  const max=Math.floor(plan.duration*defaults.wordsPerMinute/60)
  if(words>max)issues.push('VO '+words+' kata melebihi saran '+max)
  const slots=plan.scenes.filter(s=>s.isAvatar).map(s=>{
    const lines=cues.filter(c=>s.cueIds.includes(c.id))
    const limit=Math.floor((s.end-s.start)*defaults.avatarWordsPerSixSeconds/6)
    const n=count(lines)
    if(n>limit)issues.push('Avatar '+s.id+' berisi '+n+' kata, saran maksimal '+limit)
    if(lines.some(c=>c.start<s.start||c.end>s.end))issues.push('Cek batas VO avatar '+s.id)
    return {scene:s.id,words:n,limit}
  })
  const file=path.join(dir,'input','credits.json')
  let credits=null
  if(fs.existsSync(file)){
    const {before,after}=JSON.parse(fs.readFileSync(file))
    if(![before,after].every(v=>Number.isFinite(v)&&v>=0))throw Error('Saldo kredit tidak valid')
    credits={before,after,balanceChange:before-after}
  }
  if(!profile)issues.push('Preset avatar belum ada')
  return {lookId,profile,voiceId:avatar?.voiceId??defaults.voiceId,words,max,slots,issues,credits,subtitleWords:defaults.subtitleWords}
}
