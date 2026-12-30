import './doctor.mjs'
import fs from 'node:fs'
import {execFileSync as run} from 'node:child_process'
const id='smoke-'+Date.now(),base='contents/'+id
const node=(...args)=>run(process.execPath,args,{stdio:'inherit'})
node('scripts/konten.mjs',id)
const put=(n,data)=>fs.writeFileSync(base+'/input/'+n,data,{flag:'wx'})
put('brief.md','# Uji Remotion\n**Target Durasi:** 2 detik\n\n## Visual otomatis\n| Waktu | Media | ID | Teks |\n| --- | --- | --- | --- |\n| 00:00–00:02 | Grafis | 19 | Siap berkarya ; UJI LOKAL |\n')
put('vo.srt','1\n00:00:00,000 --> 00:00:02,000\nUji render lokal.\n')
put('mapping.json',JSON.stringify({version:1,components:{},finance50:true}))
run('ffmpeg',['-v','error','-f','lavfi','-i','sine=frequency=440:sample_rate=48000','-t','1',base+'/input/assets/vo-01.wav'])
node('scripts/audio.mjs',id)
node('scripts/stickman/mix.mjs',id,'--tanpa-bgm')
node('scripts/final.mjs',id)
const file=base+'/output/final_video.mp4'
const {streams}=JSON.parse(run('ffprobe',['-v','error','-show_streams','-of','json',file]))
const v=streams.find(s=>s.codec_type==='video')
if(v.width!==1080||v.height!==1920||v.r_frame_rate!=='30/1'||+v.nb_frames!==60||!streams.some(s=>s.codec_name==='aac'))throw Error('Periksa hasil render')
run('ffmpeg',['-v','error','-xerror','-i',file,'-f','null','-'])
console.log('Lulus',file)
