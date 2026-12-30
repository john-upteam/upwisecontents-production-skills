import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import fs from 'node:fs'
import process from 'node:process'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const hash=createHash('sha256').update([process.platform,process.arch,process.version].join('/'))
for(const f of ['package.json','package-lock.json','scripts/doctor.mjs','scripts/device.mjs','scripts/smoke.mjs'])hash.update(fs.readFileSync(f))
const key=hash.digest('hex'), stamp='node_modules/.device-ready'
const run=(cmd,args)=>execFileSync(cmd,args,{stdio:'inherit'})
const npm=(...args)=>process.platform==='win32'?run('cmd.exe',['/d','/c','npm.cmd',...args]):run('npm',args)
let ready=fs.existsSync(stamp)&&fs.readFileSync(stamp,'utf8')===key
if(ready){
  try{run(process.execPath,['scripts/doctor.mjs'])}catch{ready=false}
}
if(!ready||process.argv.includes('--full')){
  npm('ci','--no-audit','--no-fund')
  npm('run','test')
  npm('run','smoke')
  fs.writeFileSync(stamp,key)
}
console.log('Renderer lokal siap. Kirim ZIP, avatar ID dan voice ID. Akses HeyGen diperiksa terpisah.')
