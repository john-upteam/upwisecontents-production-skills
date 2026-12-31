import {direction} from './direction.mjs'
import {compile} from '../agy/contract.mjs'
import {select} from './director.mjs'
import fs from 'node:fs'
import {pathToFileURL} from 'node:url'
import catalog from '../../config/stickman/catalog.json' with {type:'json'}
const ok=(v,msg)=>{if(!v)throw Error('Mapper AGY — '+msg)}
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
const clean=t=>t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
const label=(s,n)=>typeof s==='string'&&s.trim().length>0&&s.length<=n&&!/[|\r\n]/.test(s)
export function validate(book,manifest){
 select(book)
 const b=book
 ok(b.schemaVersion===catalog.schemaVersion&&['1.0.0',catalog.version].includes(b.catalogVersion?.animations)&&b.mode==='plan-only','versi')
 ok(b.fps===30&&b.format?.width===1080&&b.format.height===1920&&b.duration>0&&b.duration<=600,'format/durasi')
 ok(b.multiVoice===false&&catalog.characters.some(c=>c.alias===b.narrator&&b.voiceId===c.voiceId&&b.voiceName===c.voiceName),'narator atau voiceId')
 ok(manifest.episodeSlug===b.episodeSlug&&manifest.schemaVersion===b.schemaVersion&&Array.isArray(manifest.assets),'manifest')
 ok(Array.isArray(b.unresolved)&&!b.unresolved.length,'aksi belum tersedia')
 ok(b.cast.every(x=>catalog.characters.some(c=>c.alias===x.alias&&x.voiceId===c.voiceId))&&b.cast.filter(x=>x.speaks).length===1&&b.cast.find(x=>x.speaks).alias===b.narrator,'cast')
 ok(b.cues.length&&b.scenes.length,'cue/scene kosong')
 let time=0
 for(const [i,c] of b.cues.entries()){
  ok(c.cueId===i+1&&c.speaker===b.narrator&&Number.isFinite(c.start)&&Number.isFinite(c.end)&&c.start>=time&&c.end>c.start&&c.end<=b.duration&&label(c.text,500),'cue '+(i+1))
  time=c.end
 }
 time=0
 for(const [i,s] of b.scenes.entries()){
  const id='scene-'+String(i+1).padStart(2,'0')
  ok(s.id===id&&s.start===time&&Number.isFinite(s.end)&&s.end-s.start>=1.5,id+' urutan/durasi')
  time=s.end
  ok(eq(s.cueIds,b.cues.filter(c=>c.end>s.start&&c.start<s.end).map(c=>c.cueId)),id+' cueIds')
  ok(catalog.environments.includes(s.setting.environmentId)&&catalog.cameras.includes(s.camera.movement),id+' setting/kamera')
  const o=s.overlay
  ok(label(o.tag,18)&&label(o.title,22)&&label(o.subtitle,22)&&label(o.onScreenText,100),id+' overlay')
  ok(s.actions.length===1,id+' perlu satu aksi utama')
  const a=s.actions[0],def=catalog.animations.find(x=>x.id===a.componentId)
  ok(def?.status==='implemented' && (!def.since || b.catalogVersion.animations===def.since),id+' componentId tidak tersedia pada versi ini')
  ok(s.visibleCharacters.length===def.actors&&new Set(s.visibleCharacters).size===def.actors&&s.visibleCharacters.every(k=>b.cast.some(c=>c.alias===k))&&a.character===s.visibleCharacters[0],id+' karakter')
  const f=s.financialComponent,g=catalog.financialComponents.find(x=>x.id===def.financialId)
  ok(g.status==='mapped'&&g.actionIds.includes(def.id)&&g.id===f.id&&g.name===f.name&&g.format===f.format,id+' pemetaan finansial')
  ok(Array.isArray(a.labels)&&a.labels.length===def.labels&&a.labels.every((l,j)=>label(l,def.labelLimits[j])),id+' labels')
  ok(Array.isArray(a.values)&&a.values.length===def.values&&a.values.every(Number.isFinite),id+' values')
  if(def.id==='ST11')ok(a.values.every(Number.isInteger)&&a.values[0]>0&&a.values[1]>=a.values[0]&&a.values[1]<=99,id+' rentang bulan')
  if(def.id==='ST16')ok(a.values.every(v=>v>=0&&String(v).length<=6),id+' batang harus nonnegatif dan maksimal enam karakter')
  const cue=b.cues[a.cueId-1],words=cue?.text.split(/\s+/).map(clean),key=a.triggerWord.trim().split(/\s+/).map(clean)
  ok(s.cueIds.includes(a.cueId)&&key.every(Boolean)&&words.filter((_,j)=>key.every((k,l)=>words[j+l]===k)).length===1,id+' pemicu harus unik dalam cue')
  ok(Number.isFinite(a.timeOffsetSec)&&a.timeOffsetSec>=Math.max(s.start,cue.start)&&a.timeOffsetSec<Math.min(s.end,cue.end),id+' waktu pemicu')
  ok(s.assetRefs.every(k=>manifest.assets.some(v=>v.id===k&&v.reusedInScenes.includes(id)&&v.category==='code_graphic')),id+' referensi aset')
 }
 direction(b)
 ok(time===b.duration,'durasi akhir')
 return true
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{
 const payload=JSON.parse(fs.readFileSync(0,'utf8').replace(/^\uFEFF/,'')),{book,manifest,srt}=payload
 validate(book,manifest)
 if(payload.v2)compile(book,payload.v2)
 const rows=srt.replace(/^\uFEFF/,'').trim().split(/\r?\n\s*\r?\n/)
 const ts=v=>new Date(Math.round(v*1000)).toISOString().slice(11,23).replace('.',',')
 ok(rows.length===book.cues.length,'jumlah SRT')
 rows.forEach((r,i)=>{const [id,t,...lines]=r.split(/\r?\n/),c=book.cues[i]
 ok(+id===c.cueId&&t.trim()===ts(c.start)+' --> '+ts(c.end)&&lines.join(' ').replace(/\s+/g,' ').trim()===c.text,'SRT '+id)})
 }catch(e){console.error(e.message);process.exitCode=1}
}
