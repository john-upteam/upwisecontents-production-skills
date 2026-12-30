import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'

const root=fileURLToPath(new URL('../',import.meta.url))
const official='https://github.com/john-upteam/upwisecontents-production-skills.git'
function git(...args){
  return execFileSync('git',args,{cwd:root,encoding:'utf8',timeout:90000,
    env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never'},
    stdio:['ignore','pipe','pipe']}).trim()
}

// Only a clean checkout of the official main branch may move forward.
export function sync(run,prepare){
  if(run('rev-parse','--show-prefix')!==''||run('branch','--show-current')!=='main')
    throw Error('Buka akar repo pada cabang main.')
  if(run('remote','get-url','origin').replace(/\.git$/,'')!==official.slice(0,-4))
    throw Error('Origin berbeda. Gunakan clone GitHub resmi.')
  const before=run('rev-parse','HEAD')
  try{run('fetch','--no-tags','origin','refs/heads/main:refs/remotes/origin/main')}
  catch{throw Error('Gagal mengambil main dari GitHub. Periksa koneksi, izin jaringan dan riwayat Git.')}
  const latest=run('rev-parse','refs/remotes/origin/main')
  if(run('status','--porcelain','--untracked-files=no'))
    throw Error('Ada perubahan lokal pada berkas Git. Pertahankan dan tinjau sebelum impor.')
  if(before!==latest){
    try{run('merge-base','--is-ancestor',before,latest)}
    catch{throw Error('Commit lokal belum terkirim atau riwayat bercabang. Sinkronisasi otomatis dihentikan.')}
    if(run('diff','--name-only',before,latest,'--',':(icase)contents',':(icase)bahan'))
      throw Error('Pembaruan menyentuh folder produksi. Perlu pemeriksaan.')
    prepare(latest)
    run('merge','--ff-only','--no-autostash','--no-overwrite-ignore',latest)
  }
  if(run('rev-parse','HEAD')!==latest)throw Error('Versi lokal belum sesuai GitHub.')
  return {before,latest}
}

function main(){
  if(!fs.existsSync(path.join(root,'.git')))throw Error('Folder tanpa .git. Gunakan clone resmi di folder baru.')
  const marker=path.resolve(root,git('rev-parse','--git-path','upwise-validation-pending'))
  const {before,latest}=sync(git,sha=>fs.writeFileSync(marker,sha))
  if(fs.existsSync(marker)){
    // Retry failed validation on the next ZIP even when Git is already current.
    const invoke=(...args)=>execFileSync(process.execPath,args,{cwd:root,stdio:'inherit'})
    invoke('scripts/device.mjs')
    invoke('--test',...fs.readdirSync(path.join(root,'tests')).filter(f=>f.endsWith('.test.mjs')).map(f=>'tests/'+f))
    fs.unlinkSync(marker)
  }
  console.log('GitHub main',before.slice(0,8),'->',latest.slice(0,8))
  if(before!==latest){
    console.log('Versi berubah. Baca ulang AGENTS.md dan SKILL.md terbaru.')
    if(process.argv.includes('--entry'))process.exitCode=42
  }
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{main()}catch(e){
    console.error('Impor ditunda.',e.message)
    process.exitCode=1
  }
}
