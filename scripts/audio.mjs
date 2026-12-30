import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {pathToFileURL} from 'node:url'
import {setup} from './konten.mjs'
import {avatarClips} from './finance.mjs'

function sourceRanges(cues,timing){
  if(Array.isArray(timing.ranges))return timing.ranges
  const words=timing.original_words
  if(!Array.isArray(words))throw Error('Perlu original_words atau ranges')
  const clean=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
  let i=0,last=0
  const ranges=cues.map(c=>{
    const target=clean(c.text)
    let text='',start
    while(i<words.length&&text!==target){
      const w=words[i++]
      if(!clean(w.text))continue
      if(!Number.isFinite(w.start_time)||!Number.isFinite(w.end_time)||w.start_time<last||w.end_time<=w.start_time)throw Error('Waktu kata tidak valid pada VO '+c.id)
      start??=w.start_time
      last=w.end_time
      text+=clean(w.text)
      if(!target.startsWith(text))break
    }
    if(!target||text!==target)throw Error('Periksa kata VO '+c.id+' atau gunakan ranges')
    return {id:c.id,start,end:last}
  })
  if(words.slice(i).some(w=>clean(w.text)))throw Error('Ada kata tambahan setelah VO terakhir')
  return ranges
}

function align(source,timing,cues,pcm,samples){
  const raw=execFileSync('ffmpeg',['-v','error','-nostdin','-i',source,'-ac','1','-ar','48000','-f','s16le','pipe:1'],{maxBuffer:pcm.length*3})
  const ranges=sourceRanges(cues,timing)
  if(ranges.length!==cues.length)throw Error('Jumlah ranges berbeda dari SRT')
  for(const [i,r] of ranges.entries()){
    if(r.id!==cues[i].id||!Number.isFinite(r.start)||!Number.isFinite(r.end)||r.start<(ranges[i-1]?.end??0)||r.end<=r.start||samples(r.end)*2>raw.length)
      throw Error('Periksa rentang sumber VO '+cues[i].id)
  }
  for(const [i,c] of cues.entries()){
    const {start,end}=ranges[i]
    const a=start-Math.min(.08,(start-(ranges[i-1]?.end??0))/2)
    const b=end+Math.min(.12,((ranges[i+1]?.start??raw.length/96000)-end)/2)
    const input=raw.subarray(samples(a)*2,samples(b)*2)
    const slot=2*(samples(c.end)-samples(c.start))
    let data=input,tempo=1
    if(!input.some(Boolean))throw Error('Audio kosong VO '+c.id)
    const minTempo=timing.minimumTempo??1
    if(!Number.isFinite(minTempo)||minTempo<.8||minTempo>1)throw Error('Tempo minimum tidak valid')
    if(input.length>slot||minTempo<1){
      tempo=Math.max(minTempo,input.length/slot)
      for(let n=0;n<5&&(n===0||data.length>slot);n++){
        if(tempo>2)throw Error('Tempo terlalu cepat untuk VO '+c.id)
        data=execFileSync('ffmpeg',['-v','error','-f','s16le','-ar','48000','-ac','1','-i','pipe:0',
          '-af','atempo='+tempo,'-f','s16le','pipe:1'],{input,maxBuffer:input.length*2})
        if(data.length>slot)tempo*=1.01*data.length/slot
      }
    }
    if(!data.some(Boolean)||data.length>slot)throw Error('Periksa tempo VO '+c.id)
    data.copy(pcm,2*samples(c.start))
    Object.assign(c,{sourceStart:a,sourceEnd:b,tempo})
  }
}

export function prepareAudio(dir,plan,voiceId,planOnly=false){
  const work=path.join(dir,'work')
  const rate=48000
  const samples=t=>Math.round(t*rate)
  const cues=plan.cues.map(c=>({...c,file:'input/assets/vo-'+String(c.id).padStart(2,'0')+'.wav'}))
  const clips=avatarClips(plan).map(({clip,start,end,cueIds})=>({clip,start,end,cueIds}))
  const source='input/assets/vo-master.wav',timing='input/vo-timing.json'
  const exists=f=>fs.existsSync(path.join(dir,f))
  const single=exists(source)||exists(timing)||!cues.some(c=>exists(c.file))
  if(single)for(const c of cues)c.file=source
  const missing=(single?[source,timing]:cues.map(c=>c.file)).filter(f=>!exists(f))
  const schedule={voiceId,duration:plan.duration,sampleRate:rate,channels:1,clips,cues,missing}
  const save=()=>fs.writeFileSync(path.join(work,'audio-plan.json'),JSON.stringify(schedule,null,2)+'\n')
  fs.writeFileSync(path.join(work,'vo-script.txt'),cues.map(c=>c.text).join('\n'))
  if(missing.length||planOnly){save();return {missing}}
  const master=path.join(work,'master.wav')
  if(fs.existsSync(master))throw Error('master.wav sudah ada')
  const pcm=Buffer.alloc(samples(plan.duration)*2)
  if(single){
    for(const {start,end} of clips)if(cues.some(c=>[start,end].some(t=>c.start<t&&t<c.end)))throw Error('Batas avatar memotong VO')
    align(path.join(dir,source),JSON.parse(fs.readFileSync(path.join(dir,timing),'utf8').replace(/^\uFEFF/,'')),cues,pcm,samples)
    const folder=path.join(work,'avatar-audio')
    fs.mkdirSync(folder,{recursive:true})
    const files=clips.map(c=>path.join(folder,c.clip.replace(/\.mp4$/,'.wav')))
    if(files.some(f=>fs.existsSync(f)))throw Error('Potongan avatar sudah ada')
    clips.forEach(({start,end},i)=>writeWave(files[i],pcm.subarray(samples(start)*2,samples(end)*2),rate))
  }else for(const c of cues){
    const data=execFileSync('ffmpeg',['-v','error','-nostdin','-i',path.join(dir,c.file),
      '-map','0:a:0','-ac','1','-ar',String(rate),'-f','s16le','pipe:1'],{maxBuffer:pcm.length+rate*2})
    if(!data.some(Boolean))throw Error('Audio kosong '+c.file)
    if(data.length>2*(samples(c.end)-samples(c.start)))throw Error('Audio melebihi slot '+c.file)
    data.copy(pcm,2*samples(c.start))
  }
  writeWave(master,pcm,rate)
  save()
  return {master}
}

function writeWave(master,pcm,rate){
  const wav=execFileSync('ffmpeg',['-v','error','-f','s16le','-ac','1','-ar',String(rate),'-i','pipe:0',
    '-f','wav','pipe:1'],{input:pcm,maxBuffer:pcm.length+4096})
  // FFmpeg tidak dapat mengisi panjang RIFF pada pipe.
  wav.writeUInt32LE(wav.length-8,4)
  wav.writeUInt32LE(pcm.length,wav.length-pcm.length-4)
  fs.writeFileSync(master,wav,{flag:'wx'})
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {folder}=setup(process.cwd(),process.argv[2])
  const read=name=>JSON.parse(fs.readFileSync(path.join(folder,'work',name+'.json')))
  console.log(prepareAudio(folder,read('storyboard'),read('report').voiceId,process.argv.includes('--plan')))
}
