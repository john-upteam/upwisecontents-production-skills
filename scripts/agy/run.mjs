import path from 'node:path'
import fs from 'node:fs'
import {execFileSync as run} from 'node:child_process'
import {installed,root} from '../stickman/upstream.mjs'
import {validate} from '../stickman/validate.mjs'
import {files,compile} from './contract.mjs'
import {deliver} from '../stickman/deliver.mjs'
const [id,mode='preview']=process.argv.slice(2)
if(!/^\d{4}-\d\d-\d\d-\d\d-[a-z0-9]+(-[a-z0-9]+)*$/.test(id)||!['plan','sheet','preview','final'].includes(mode))throw Error('agy ID plan|sheet|preview|final')
process.chdir(root)
const base=path.join(root,'contents',id),dir=path.join(base,'work/director')
const read=p=>JSON.parse(fs.readFileSync(path.join(base,p),'utf8').replace(/^\uFEFF/,''))
const book=read('input/storyboard.json'),meta=read('work/director/plan.json')
validate(book,read('input/asset-manifest.json'))
const data=Object.fromEntries(files.map(k=>[k,read('input/'+k+'.json')]))
const final=mode==='final',timed=fs.existsSync(path.join(base,'work/word-starts.json'))
if(final&&(!timed||!fs.existsSync(path.join(base,'work/mix-stereo.wav'))))throw Error('Jalankan konten:audio dan stickman:mix dahulu.')
const plan=compile(book,data,timed?read('work/word-starts.json'):null)
if(meta.style!==plan.style||meta.voiceId!==plan.voiceId||meta.seconds!==plan.duration)throw Error('Rencana tidak cocok. Impor ulang dengan ID baru.')
if(final){
 const audio=read('work/audio-plan.json')
 if(audio.voiceId!==plan.voiceId||audio.duration!==plan.duration||audio.cues.some((c,i)=>c.text!==book.cues[i]?.text))throw Error('VO tidak cocok')
 if(plan.bgm==='local'&&!fs.existsSync(path.join(base,'input/assets/bgm-1.MP3')))throw Error('Musik lokal belum tersedia')
}
const planPath=path.join(dir,timed?'timed.json':'estimated.json')
fs.writeFileSync(planPath,JSON.stringify(plan,null,2))
console.log(plan.style,plan.scenes.length,'adegan',plan.estimated?'waktu estimasi':'waktu VO',planPath)
if(mode==='plan')process.exit(0)
const native=installed(meta.sha)
const shared=path.join(root,'.cache/director-python',process.platform==='win32'?'Scripts/python.exe':'bin/python')
const py=fs.existsSync(shared)?shared:(await import('node:url').then(({pathToFileURL})=>import(pathToFileURL(path.join(native.dir,'scripts/b-environment.mjs')).href))).pythonFor(plan.style)
const out=path.join(base,'output'),temp=fs.mkdtempSync(path.join(dir,'render-'))
const audioFile=path.join(temp,'stereo.wav')
if(mode!=='sheet'){
 const src=timed&&fs.existsSync(path.join(base,'work/mix-stereo.wav'))?['-i',path.join(base,'work/mix-stereo.wav')]:['-f','lavfi','-i','anullsrc=cl=stereo:r=48000:d='+plan.duration]
 const fx={coin:'kenney-rpg/handleCoins.ogg',tick:'kenney-interface/tick_002.ogg',tap:'kenney-interface/click_001.ogg',lock:'kenney-interface/switch_003.ogg'}
 let labels='[0:a]',filter=''
 for(const [i,e] of plan.effects.entries()){
  src.push('-i',path.join(native.dir,'assets/b-audio-library/audio',fx[e.sound]))
  filter+='['+(i+1)+':a]aresample=48000,volume='+e.db+'dB,adelay='+Math.round(e.at*1000)+':all=1[s'+i+'];'
  labels+='[s'+i+']'
 }
 filter+=labels+'amix=inputs='+(plan.effects.length+1)+':duration=first:normalize=0,alimiter=limit=0.86:level=0:latency=1[m]'
 run('ffmpeg',['-n','-v','error',...src,'-filter_complex',filter,'-map','[m]','-ar','48000','-ac','2',audioFile],{stdio:'inherit'})
}
const file=mode==='sheet'?'sheet.jpg':'candidate.mp4'
run(py,['-B',path.join(root,'scripts/agy/paint.py'),native.dir,planPath,temp,mode],{stdio:'inherit'})
const result=path.join(temp,file)
if(mode!=='sheet')run('ffmpeg',['-v','error','-xerror','-i',result,'-f','null','-'])
if(final){
 const approved=path.join(dir,'approved.mp4')
 if(fs.existsSync(approved)||fs.existsSync(path.join(out,'final_video.mp4')))throw Error('Keluaran sudah ada. Jangan timpa.')
 fs.copyFileSync(result,approved,fs.constants.COPYFILE_EXCL)
 deliver(base,plan.style,Math.round(plan.duration*30))
}else{
 const dest=path.join(out,mode+'-'+Date.now()+path.extname(file))
 fs.copyFileSync(result,dest,fs.constants.COPYFILE_EXCL)
 console.log(dest)
}
