import {direction} from './stickman/direction.mjs'
import {validate} from './stickman/validate.mjs'
import {wordAt} from '../config/stickman/b-word-cues.mjs'
import {bStyleCaptionLayout,bStylePortraitSafeArea} from '../config/stickman/b-style-portrait.mjs'
import fs from 'node:fs'
import path from 'node:path'

// Bridge from AGY 1.0 to an episode-specific Remotion composition.
export function attachDirector(dir,plan) {
 const read=f=>JSON.parse(fs.readFileSync(path.join(dir,f),'utf8'))
 const book=read('input/storyboard.json'), manifest=read('input/asset-manifest.json')
 const mapped=book.catalogVersion?.animations!=='0.0.0-stub'
 if(mapped){
   validate(book,manifest)
   for(const [i,c] of book.cues.entries()){
     const live=plan.cues[i]
     if(live?.text!==c.text||!Array.isArray(live.starts)||live.starts.length!==live.text.split(' ').length||live.starts.some((x,j)=>!Number.isFinite(x)||x<live.start||x>=live.end||(j>0&&x<live.starts[j-1]))) throw Error('Periksa jadwal kata cue '+c.cueId)
   }
 }
 const profile=JSON.parse(fs.readFileSync(new URL('../config/stickman/b1-portrait.json',import.meta.url)))
 const check=(ok,msg)=>{if(!ok)throw Error('Stickman: '+msg)}
 check(book.schemaVersion==='1.0.0'&&book.episodeSlug===manifest.episodeSlug,'versi atau episode')
 check(profile.style==='B1'&&profile.video.width*book.format.height===book.format.width*profile.video.height&&profile.video.fps===book.fps,'format B1')
 check(book.voiceId===plan.audit.voiceId&&book.duration===plan.duration&&plan.avatarSeconds===0,'suara/durasi')
 check(book.scenes.length===plan.scenes.length&&book.cues.length===plan.cues.length,'jumlah adegan/cue')
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N} ]/gu,'').trim()
 const anchors={}
 for(const [i,scene] of book.scenes.entries()){
  const ref=plan.scenes[i]
  check(scene.start===ref.start&&scene.end===ref.end&&ref.assetId===scene.financialComponent.id,scene.id)
  for(const id of scene.assetRefs) check(manifest.assets.some(x=>x.id===id&&x.reusedInScenes.includes(scene.id)),id)
  for(const a of scene.actions){
    const c=plan.cues.find(v=>v.id===a.cueId),raw=book.cues.find(v=>v.cueId===a.cueId)
    check(c&&raw&&scene.cueIds.includes(a.cueId)&&raw.speaker===book.narrator&&norm(raw.text)===norm(c.text),a.triggerWord)
    const words=c.text.split(' ').map(norm),key=norm(a.triggerWord).split(' ')
    const idx=words.findIndex((_,i)=>key.every((k,j)=>words[i+j]===k))
    const at=plan.estimated?a.timeOffsetSec:idx>=0 ? wordAt([{word:words.slice(idx,idx+key.length).join(" "),start:c.starts[idx]}],a.triggerWord) : a.timeOffsetSec
    check(idx>=0&&at>=scene.start&&at<scene.end,a.triggerWord)
    anchors[a.cueId+'-'+a.triggerWord]=at
    a.at=at
  }
 }
 const layout={...book.format,style:profile.style,captionSize:68}
 const visual=direction(book,Object.fromEntries(plan.cues.map(c=>[c.id,c.starts])))
 plan.director={visual,caption:bStyleCaptionLayout(layout),safe:bStylePortraitSafeArea(layout),profile:profile.baseline_id,book,anchors}
 fs.writeFileSync(path.join(dir,'work/director-sync.json'),JSON.stringify({profile:profile.baseline_id,anchors,...(visual?{visual}:{})},null,2))
}
