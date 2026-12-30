import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'

// Only accept the reviewed, fully mixed encode. Never substitute a generic reel.
export function deliver(dir,style,frames){
  const folder=path.join(dir,'work/director'),source=path.join(folder,'approved.mp4')
  const plan=JSON.parse(fs.readFileSync(path.join(folder,'plan.json')))
  if(plan.style!==style||Math.round(plan.seconds*30)!==frames)throw Error('Gaya atau durasi Director berubah')
  if(!fs.existsSync(source)||!fs.lstatSync(source).isFile())throw Error('Periksa hasil native lalu simpan salinan di work/director/approved.mp4')
  const {streams}=JSON.parse(execFileSync('ffprobe',['-v','error','-count_frames','-show_streams','-of','json',source]))
  const video=streams.filter(s=>s.codec_type==='video'),audio=streams.filter(s=>s.codec_type==='audio')
  const [v]=video,[a]=audio
  if(video.length!==1||v.width!==1080||v.height!==1920||v.codec_name!=='h264'||v.avg_frame_rate!=='30/1'||v.r_frame_rate!=='30/1'||Number(v.nb_read_frames)!==frames)
    throw Error('Periksa resolusi, codec dan jumlah frame Director')
  if(audio.length!==1||a.codec_name!=='aac'||a.channels!==2||Number(a.sample_rate)!==48000||!(Math.abs(Number(a.duration)-frames/30)<.06))
    throw Error('Periksa AAC stereo 48 kHz dan durasi')
  execFileSync('ffmpeg',['-v','error','-xerror','-i',source,'-f','null','-'])
  const output=path.join(dir,'output/final_video.mp4')
  fs.copyFileSync(source,output,fs.constants.COPYFILE_EXCL)
  console.log(output)
}
