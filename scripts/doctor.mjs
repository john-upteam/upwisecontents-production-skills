import {browserExecutable} from './chrome.mjs'
import {execFileSync} from 'node:child_process'
import fs from 'node:fs'
console.log('Chrome',browserExecutable,'Node',process.version)
const [major,minor]=process.versions.node.split('.').map(Number)
if(major<22||major===22&&minor<18)throw Error('Gunakan Node 22.18+')
for(const bin of ['ffmpeg','ffprobe','pwsh'])console.log(execFileSync(bin,[bin==='pwsh'?'-Version':'-version'],{encoding:'utf8'}).split('\n')[0])
for(const p of ['react','react-dom','remotion','@remotion/bundler','@remotion/renderer']){
 const version=JSON.parse(fs.readFileSync('node_modules/'+p+'/package.json')).version
 if(version!==JSON.parse(fs.readFileSync('package-lock.json')).packages['node_modules/'+p].version)throw Error('Jalankan npm ci')
 console.log(p,version)
}
const src=fs.readFileSync('vendor/remotion-finance-50/src/registry/assetRegistry.ts','utf8')
for(let i=1;i<=50;i++)if(!src.includes("'"+String(i).padStart(2,'0')+"': Asset"))throw Error('Registry '+i)
console.log('50 komponen terdaftar')
