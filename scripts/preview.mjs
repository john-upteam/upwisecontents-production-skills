import {browserExecutable} from './chrome.mjs'
import {attachDirector} from './stickman.mjs'
import {bundle} from '@remotion/bundler'
import {selectComposition} from '@remotion/renderer'
import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {setup} from './konten.mjs'
import {avatarClips} from './finance.mjs'
const id=process.argv[2]
console.log(setup(process.cwd(),id))
const dir=path.resolve('contents',id)
process.env.TEMP=process.env.TMP=path.join(dir,'work')
const plan=JSON.parse(fs.readFileSync(path.join(dir,'work/storyboard.json')))
plan.audit=JSON.parse(fs.readFileSync(path.join(dir,'work/report.json')))
const final=process.argv[3]==='--final'
plan.production=final||process.argv[3]==='--avatar'
const mapPath=path.join(dir,'input/mapping.json')
const mapping=fs.existsSync(mapPath)?JSON.parse(fs.readFileSync(mapPath,'utf8').replace(/^\uFEFF/,'')):{}
if(mapping.preproductionV2){
  execFileSync(process.execPath,['scripts/agy/run.mjs',id,final?'final':process.argv[3]==='--sheet'?'sheet':'preview'],{stdio:'inherit'})
  process.exit(0)
}
if(mapping.directorStyle){
  const {deliver}=await import('./stickman/deliver.mjs')
  if(!final)throw Error('Gunakan preview native sesuai work/director/plan.json dan panduan gaya.')
  deliver(dir,mapping.directorStyle,plan.durationInFrames)
  process.exit(0)
}
const useLibrary=mapping.stickmanLibrary===true
const stereoEntry=mapping.template
if(stereoEntry!==undefined&&!['DanaDarurat','KprMbt','DepositoP2P','Pesangon','Pendidikan','Kris'].includes(stereoEntry))throw Error('Template tidak dikenal')
if(mapping.finance50===true)for(const l of plan.layers??[])l.finance50=true
const mix=path.join(dir,'work/mix-stereo.wav')
const master=fs.existsSync(mix)?mix:path.join(dir,'work/master.wav')
const output=path.join(dir,'output/final_video.mp4')
if(!plan.layers?.length||plan.missing.length||plan.warnings.some(w=>w.startsWith('Media belum')))throw Error('Periksa pemetaan dan media sebelum render')
const lengthOf=file=>Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',file],{encoding:'utf8'}))
if(final&&(fs.existsSync(output)||!fs.existsSync(master)||Math.abs(lengthOf(master)-plan.duration)>.1))throw Error('Periksa master.wav, durasi audio atau berkas final yang sudah ada')
const stage=fs.mkdtempSync(path.join(dir,'work','media-'))
const staged=new Set()
const copy=(file,name)=>{
  fs.copyFileSync(file,path.join(stage,name))
  staged.add(name)
}
for(const l of plan.layers){
  l.onAvatar=plan.scenes.some(s=>s.isAvatar&&s.start<l.end&&s.end>l.start)
  if(l.file){
    const source=path.join(dir,l.file)
    l.src='media-'+path.basename(l.file)
    if(/\.mp4$/i.test(l.file)){
      if(lengthOf(source)+.04<l.end-l.start)throw Error('Klip terlalu pendek '+l.file)
      l.video=l.src
    }
    copy(source,l.src)
  }
}
plan.avatarClips=avatarClips(plan)
const frameBased=!!stereoEntry||useLibrary
if(frameBased){
  plan.motion=mapping.motion
  plan.cues=JSON.parse(fs.readFileSync(path.join(dir,'work/audio-plan.json'))).cues
  const timing=path.join(dir,'work/word-starts.json')
  if(useLibrary&&final&&!fs.existsSync(timing))throw Error('Jalankan stickman:mix untuk waktu kata aktual')
  if(useLibrary&&!fs.existsSync(timing)){
    for(const c of plan.cues)c.starts=c.text.split(' ').map((w,i,arr)=>c.start+i*(c.end-c.start)/arr.length)
    plan.estimated=true
  }
  if(fs.existsSync(timing)){
    const starts=JSON.parse(fs.readFileSync(timing))
    for(const c of plan.cues)c.starts=starts[c.id]
  }
}
if(useLibrary)attachDirector(dir,plan)
if(final&&plan.director?.visual){
 const log=path.join(dir,'work/direction-audio.json')
 const rendered=fs.existsSync(log)?JSON.parse(fs.readFileSync(log)):null
 const visual=plan.director.visual
 if(!fs.existsSync(mix)||rendered?.requestedAudio!==visual.audio||JSON.stringify(rendered.effects)!==JSON.stringify(visual.effects))
   throw Error('Jalankan stickman:mix untuk arahan dan waktu VO terbaru')
}
if(plan.production)for(const s of plan.avatarClips){
  const name=s.clip
  const ready=path.join(dir,'work/clips',name)
  const file=fs.existsSync(ready)?ready:path.join(dir,'input/assets','heygen-'+name)
  if(!fs.existsSync(file)||Math.abs(lengthOf(file)-s.durationInFrames/plan.fps)>.05)throw Error('Periksa berkas dan durasi '+name)
  if(frameBased){
    s.prefix=name.replace('.mp4','-')
    execFileSync('ffmpeg',['-v','error','-i',file,'-vf','fps=30','-frames:v',String(s.durationInFrames),'-start_number','0','-q:v','2',path.join(stage,s.prefix+'%d.jpg')])
    for(let n=0;n<s.durationInFrames;n++)staged.add(s.prefix+n+'.jpg')
    continue
  }
  const profile=plan.audit.profile
  const info=JSON.parse(execFileSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','json',file])).streams[0]
  if(info.width>info.height){
    if(profile?.aspect!=='16:9')throw Error('Belum ada preset untuk klip horizontal ini')
    const height=2*Math.round(info.height*(1+profile.headroom)/2)
    const width=2*Math.round(height*9/32)
    const left=2*Math.round((info.width*profile.center-width/2)/2)
    const top=height-info.height
    execFileSync('ffmpeg',['-n','-loglevel','error','-i',file,'-an','-vf','crop='+width+':ih:'+left+':0,pad=iw:'+height+':0:'+top+',fillborders=top='+top+':mode=smear','-crf','15',path.join(stage,name)])
    staged.add(name)
  }else copy(file,name)
}
const timing=path.join(dir,'work','word-starts.json')
if(plan.production&&fs.existsSync(timing))plan.wordStarts=JSON.parse(fs.readFileSync(timing))
const outputLocation=plan.production?path.join(dir,'work','visual.mp4'):path.join(dir,'output','preview-silent-'+Date.now()+'.mp4')
const serveUrl=await bundle({entryPoint:useLibrary?path.resolve('scripts/stickman/Film.jsx'):stereoEntry?path.resolve('templates',stereoEntry+'.jsx'):path.resolve('scripts/Reel.jsx'),publicDir:stage})
for(const file of staged)fs.unlinkSync(path.join(stage,file))
fs.rmdirSync(stage)
const opts={serveUrl,inputProps:{plan},browserExecutable,chromeMode:'chrome-for-testing'}
const composition=await selectComposition({...opts,id:'Reel'})
if(process.argv[3]==='--sheet'){
  const {renderStill}=await import('@remotion/renderer')
  for(const scene of plan.scenes)await renderStill({...opts,composition,frame:scene.from+Math.floor(scene.durationInFrames*.73),scale:.25,output:path.join(dir,'work','scene-'+scene.id+'.png')})
  process.exit(0)
}
if(process.argv[3]==='--check'){
  const {renderStill}=await import('@remotion/renderer')
  await renderStill({...opts,composition,frame:Math.min(60,plan.durationInFrames-1),output:path.join(dir,'work/check.png')})
  process.exit(0)
}
{
  const {renderFrames}=await import('@remotion/renderer')
  const frames=fs.mkdtempSync(path.join(dir,'work','frames-'))
  console.log(frames)
  await renderFrames({...opts,composition,outputDir:frames,imageFormat:'jpeg',jpegQuality:96,concurrency:4,
    onFrameUpdate:n=>{if(n%150===0)console.log(n,'/',composition.durationInFrames)}})
  const first=fs.readdirSync(frames).sort()[0]
  const pattern=first.replace(/\d+/,m=>'%0'+m.length+'d')
  execFileSync('ffmpeg',['-y','-v','error','-framerate','30','-i',path.join(frames,pattern),'-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','17',outputLocation])
}
if(final){
  const audioOptions=['-b:a','192k']
  const audioFilter='apad'
  execFileSync('ffmpeg',['-n','-loglevel','error','-i',outputLocation,'-i',master,'-map','0:v','-map','1:a','-af',audioFilter,'-t',String(plan.duration),'-c:v','copy','-c:a','aac',...audioOptions,'-movflags','+faststart',output])
  if(Math.abs(lengthOf(output)-plan.duration)>.04)throw Error('Periksa durasi final')
}
console.log(final?output:outputLocation)
