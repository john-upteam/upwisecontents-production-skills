import fs from 'node:fs'
import path from 'node:path'
import {execFileSync,spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const check=spawnSync(process.execPath,[fileURLToPath(new URL('./update.mjs',import.meta.url)),'--entry'],{stdio:'inherit'})
if(check.status===42){
  const retry=spawnSync(process.execPath,process.argv.slice(1),{stdio:'inherit'})
  process.exit(retry.status??1)
}
if(check.status!==0)process.exit(1)
const [archive,lookId,voiceId,givenId]=process.argv.slice(2)
if(!archive||![lookId,voiceId].every(v=>v&&/^[a-zA-Z0-9_-]{1,128}$/.test(v)))throw Error('Gunakan ZIP, avatar ID, voice ID dan opsional ID episode.')
const zip=path.resolve(archive)
if(!/\.zip$/i.test(zip)||!fs.statSync(zip).isFile())throw Error('Periksa ZIP')
process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const now=new Date(),pad=i=>String(i).padStart(2,'0')
const date=[now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-')
const slug=path.basename(zip,'.zip').toLowerCase().replace(/^konten-ig-(diskusi-|fiskal-)?/,'').replace(/-assets$/,'').replace(/[^a-z0-9]+/g,'-').slice(0,68).replace(/^-|-$/g,'')||'episode'
const used=fs.existsSync('contents')?fs.readdirSync('contents'):[]
let i=1
while(used.some(n=>n.startsWith(date+'-'+pad(i)+'-')))i++
const id=givenId||date+'-'+pad(i)+'-'+slug
if(!/^\d{4}-\d\d-\d\d-\d\d-[a-z0-9]+(-[a-z0-9]+)*$/.test(id)||id.length>100||fs.existsSync('contents/'+id))throw Error('Gunakan ID episode baru')
const run=(exe,...args)=>execFileSync(exe,args,{stdio:'inherit'})
console.log('Episode',id)
execFileSync('pwsh',['-NoProfile','-File','scripts/input.ps1','-Id',id,'-Zip',zip],{stdio:'inherit',env:{...process.env,UPWISE_PARENT_CHECKED:'1'}})
const dir='contents/'+id
fs.writeFileSync(dir+'/input/mapping.json',JSON.stringify({version:1,components:{},avatar:{lookId,voiceId}},null,2),{flag:'wx'})
const music=process.env.UPWISE_BGM||'bahan/bgm-1.MP3'
if(fs.existsSync(music))fs.copyFileSync(music,dir+'/input/assets/bgm-1.MP3',fs.constants.COPYFILE_EXCL)
else console.log('BGM belum tersedia di perangkat ini.')
run(process.execPath,'scripts/konten.mjs',id)
run(process.execPath,'scripts/audio.mjs',id,'--plan')
const audit=JSON.parse(fs.readFileSync(dir+'/work/report.json'))
if(audit.lookId!==lookId||audit.voiceId!==voiceId)throw Error('ID tidak cocok')
console.log('Input dan rencana VO siap. Periksa catatan, identitas HeyGen dan izin sebelum produksi.')
