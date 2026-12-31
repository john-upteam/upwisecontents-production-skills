import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import {installed} from './upstream.mjs'
import {sounds} from './direction.mjs'

// Decode each distinct local effect once. Memory stays bounded by episode length.
export function effectTrack(events,seconds,dir=installed().dir){
 const samples=new Float32Array(Math.ceil(seconds*48000)),cache=new Map()
 for(const {sound,at} of events){
   if(!Object.hasOwn(sounds,sound)||!Number.isFinite(at)||at<0||at>=seconds)throw Error('Efek suara tidak valid')
   if(!cache.has(sound)){
     const file=path.join(dir,'assets/b-audio-library/audio',sounds[sound])
     if(!fs.existsSync(file))throw Error('Efek lokal belum tersedia. Periksa director sync untuk '+sound)
     const pcm=execFileSync('ffmpeg',['-nostdin','-v','error','-i',file,'-t','0.85','-af',
       'afade=t=out:st=0.62:d=0.23,volume=-21dB','-ac','1','-ar','48000','-f','f32le','pipe:1'])
     cache.set(sound,pcm)
   }
   const pcm=cache.get(sound),start=Math.round(at*48000)
   for(let j=0;j<pcm.length/4 && j+start<samples.length;j++)samples[j+start]+=pcm.readFloatLE(4*j)
 }
 return Buffer.from(samples.buffer)
}
