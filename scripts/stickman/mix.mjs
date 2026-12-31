import {direction} from './direction.mjs'
import {effectTrack} from './effects.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {setup} from '../konten.mjs'
import {pathToFileURL} from 'node:url'

export function alignWords(cues,words){
 const clean=t=>t.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
 const timing={}
 let i=0
 for(const c of cues){
  timing[c.id]=c.text.split(' ').map(word=>{
   const target=clean(word)
   let first='',sum=''
   while(i<words.length&&sum!==target){
    const w=words[i++],chunk=clean(w.text)
    if(!chunk)continue
    if(!sum)first=w.start_time
    sum+=chunk
    if(!target.startsWith(sum))break
   }
   const start=c.start+(first-c.sourceStart)/c.tempo
   if(sum!==target||!Number.isFinite(first)||!Number.isFinite(start)||start<c.start||start>=c.end)throw Error('Periksa waktu kata '+c.id+' '+word+' atau sediakan input/word-starts.json')
   return +start.toFixed(5)
  })
 }
 if(words.slice(i).some(w=>clean(w.text)))throw Error('Kata tambahan')
 return timing
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const {folder,detik:t}=setup(process.cwd(),process.argv[2])
 const f=name=>path.join(folder,name),read=name=>JSON.parse(fs.readFileSync(f(name),'utf8').replace(/^\uFEFF/,''))
 const audio=read('work/audio-plan.json'),bgm=f('input/assets/bgm-1.MP3')
 const stickman=fs.existsSync(f('input/mapping.json'))&&read('input/mapping.json').stickmanLibrary
 if(!fs.existsSync(f('work/master.wav'))||audio.duration!==t||(stickman&&audio.voiceId!==read('input/storyboard.json').voiceId))throw Error('Periksa master, durasi dan voiceId')
 const times=!stickman?null:fs.existsSync(f('input/word-starts.json'))?read('input/word-starts.json'):alignWords(audio.cues,read('input/vo-timing.json').original_words??[])
 if(stickman)for(const c of audio.cues){
  const seq=times[c.id]
  if(!Array.isArray(seq)||seq.length!==c.text.split(' ').length||seq.some((v,i)=>!Number.isFinite(v)||v<c.start||v>=c.end||v<seq[i-1]))throw Error('Waktu kata tidak valid '+c.id)
 }
 const v2=stickman&&read('input/mapping.json').preproductionV2
 const visual=stickman?direction(read('input/storyboard.json'),times):null
 const out=f('work/mix-stereo.wav'),silent=visual?.audio==='none'||process.argv.includes('--tanpa-bgm')||(v2&&read('input/audio-plan.json').bgm==='none')
 if(v2&&silent&&read('input/audio-plan.json').bgm==='local')throw Error('Paket AGY meminta BGM lokal. Periksa input/audio-plan.json')
 if(!silent&&!fs.existsSync(bgm))throw Error('Tambahkan bgm-1.MP3 atau gunakan --tanpa-bgm')
 const graph=silent?'[0:a]pan=stereo|c0=c0|c1=c0[out]':
 '[0:a]aresample=48000,asplit=2[mono][key];[mono]pan=stereo|c0=c0|c1=c0[voice];[1:a]aresample=48000,atrim=duration='+t+',afade=t=in:d=0.35,afade=t=out:st='+Math.max(0,t-1.6)+':d=1.6,volume=-10dB[bed];[bed][key]sidechaincompress=threshold=0.027:ratio=3:attack=35:release=510:knee=4[duck];[voice][duck]amix=inputs=2:normalize=0:duration=first[out]'
 const fx=visual?.effects.length?effectTrack(visual.effects,t):null
 const extra=fx?['-f','f32le','-ar','48000','-ac','1','-i','pipe:0']:[]
 const overlay=fx?';['+(silent?1:2)+':a]pan=stereo|c0=c0|c1=c0[fx];[out][fx]amix=inputs=2:normalize=0:duration=first[sum];[sum]':';[out]'
 execFileSync('ffmpeg',['-n','-v','error','-i',f('work/master.wav'),...(silent?[]:['-stream_loop','-1','-i',bgm]),...extra,'-filter_complex',graph+overlay+'loudnorm=I=-14:TP=-1.8:LRA=7,aresample=48000,aformat=channel_layouts=stereo,apad,atrim=duration='+t+'[mix]','-map','[mix]','-c:a','pcm_s24le',out],{input:fx??undefined})
 if(stickman)fs.writeFileSync(f('work/word-starts.json'),JSON.stringify(times,null,2))
 if(visual)fs.writeFileSync(f('work/direction-audio.json'),JSON.stringify({requestedAudio:visual.audio,audio:silent?'none':visual.audio,effects:visual.effects},null,2))
 console.log(out)
}
