import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'

export const root=fileURLToPath(new URL('../../',import.meta.url))
export const source='https://github.com/doorlessai/stickman-video-director.git'
export const baseline='758c938b79fd0a03be614f926d134d12db1e76ef'
const skill='skills/directing-stickman-videos'
const cache=path.join(root,'.cache','doorlessai')
const pointer=path.join(cache,'active.json')
const shaOK=s=>/^[a-f0-9]{40}$/.test(s)
const git=(cwd,...args)=>execFileSync('git',['-c','core.longpaths=true','-c','core.autocrlf=false',...args],{
  cwd,encoding:'utf8',maxBuffer:12e6,timeout:900000,env:{...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never'}
}).trim()
export const patterns=['/LICENSE','/README.md','/'+skill+'/','!*.mp4','!*.ogg','!*.wav','!*.mp3','!*.m4a','!*.flac','!*.log',
  '/'+skill+'/scripts/b12/field/*.mp3',
  ...'aeva-boing antoine-nature antum-bicycle-horn antum-fire artisticdude-swishes bart-squeak-toys bf-cartoon-bounce expl0it3r-applause ez-boings fupi-erase horse-gallop horse-trotting isaiah-birds joedeshon-slide-whistle kenney-digital kenney-impact kenney-interface kenney-rpg kerzoven-cat kevin-rimshot kresiek-amb-outside looneybits-car-door looneybits-engine-start owlish-home-202 pauliuw-dog record-scratch rubberduck-general-100-2 rubberduck-water-40 starninjas-crowd supergeek-laughter the-shop venn-evil-laugh yaroslav-car-pass ylmir-rain'.split(' ').map(x=>'/'+skill+'/assets/b-audio-library/audio/'+x+'/*')]
export function readStyles(dir){
  const lines=fs.readFileSync(path.join(dir,'references/style-selection.md'),'utf8').split('\n')
  const rows=lines.filter(s=>/^\| [AB]\d+ \|/.test(s)).map(s=>s.split('|').map(x=>x.trim()))
  const styles=Object.fromEntries(rows.map(([,id,name,,visual])=>[id,{name,visual}]))
  for(const group of ['A','B'])for(let i=1;i<=(group==='A'?10:15);i++)if(!styles[group+i]?.name)throw Error('Katalog tidak lengkap '+group+i)
  return styles
}
export function installed(sha){
  if(!sha)sha=JSON.parse(fs.readFileSync(pointer)).sha
  if(!shaOK(sha))throw Error('Revisi DoorlessAI tidak valid')
  const repo=path.join(cache,sha),dir=path.join(repo,skill)
  if(git(repo,'rev-parse','HEAD')!==sha||git(repo,'remote','get-url','origin')!==source)throw Error('Cache DoorlessAI tidak sesuai')
  for(const f of ['SKILL.md','scripts/autopilot.mjs','scripts/b-plus.mjs','references/a-production-and-review.md','package-lock.json'])if(!fs.existsSync(path.join(dir,f)))throw Error('Komponen hilang '+f)
  return {sha,dir,styles:readStyles(dir)}
}
function provision(sha){
  if(!shaOK(sha))throw Error('SHA sumber tidak valid')
  const repo=path.join(cache,sha)
  if(!fs.existsSync(repo)){
    const stage=fs.mkdtempSync(path.join(cache,'stage-'))
    git(stage,'init','-q')
    git(stage,'remote','add','origin',source)
    git(stage,'config','remote.origin.promisor','true')
    git(stage,'config','remote.origin.partialclonefilter','blob:none')
    git(stage,'config','core.sparseCheckout','true')
    git(stage,'config','core.sparseCheckoutCone','false')
    fs.writeFileSync(path.join(stage,'.git/info/sparse-checkout'),patterns.join('\n')+'\n')
    git(stage,'fetch','--no-tags','--depth=1','--filter=blob:none','origin',sha)
    if(/^120000 |^160000 /m.test(git(stage,'ls-tree','-r',sha,'--',skill)))throw Error('Tautan eksternal perlu ditinjau')
    git(stage,'checkout','-q','--detach',sha)
    fs.renameSync(stage,repo)
  }
  return installed(sha)
}
// Only reuse reference video from the owner's local library at an exact Git blob match.
export function references(info){
  const repo=path.join(cache,info.sha)
  const libraries=[process.env.DOORLESSAI_LIBRARY,path.join(root,'bahan/doorlessai'),path.resolve(root,'../vendor/stickman-video-director')].filter(Boolean)
  let ready=0,total=0
  for(const line of git(repo,'ls-tree','-r',info.sha,'--',skill).split('\n')){
    const match=/^100\d+ blob ([a-f0-9]{40})\t([\w./-]+\.(?:mp4|m4a|wav|mp3|flac))$/.exec(line)
    if(!match||!(/\.mp4$/.test(match[2])||match[2].includes('/b8/midas-replay-v1/audio/')||match[2].includes('/b10/')||match[2].includes('/b10-window/')))continue
    total++
    const [,oid,name]=match,out=path.join(repo,name)
    if(!fs.existsSync(out))for(const lib of libraries){
      const file=path.join(lib,name)
      if(!fs.existsSync(file)||!fs.lstatSync(file).isFile())continue
      const data=fs.readFileSync(file)
      if(createHash('sha1').update('blob '+data.length+'\0').update(data).digest('hex')!==oid)continue
      fs.mkdirSync(path.dirname(out),{recursive:true})
      fs.writeFileSync(out,data,{flag:'wx'})
      break
    }
    if(fs.existsSync(out))ready++
  }
  console.log('Referensi lokal',ready,'/',total)
}
export function syncDirector(reviewed){
  fs.mkdirSync(cache,{recursive:true})
  const latest=git(root,'ls-remote','--exit-code',source,'refs/heads/main').split(/\s/)[0]
  const old=fs.existsSync(pointer)?installed():null
  const next=provision(latest)
  if(old?.sha===latest){console.log('DoorlessAI terbaru',latest);return next}
  if(latest!==baseline&&reviewed!==latest){
    const prev=old||provision(baseline)
    for(const f of ['scripts','package.json','package-lock.json','assets','examples','SKILL.md','references']){
      const tree=i=>git(path.join(cache,i.sha),'rev-parse',i.sha+':'+skill+'/'+f)
      if(tree(prev)!==tree(next))throw Error('Kandidat DoorlessAI '+latest+' tersedia di '+next.dir+'. Codex perlu meninjau perbedaan dengan '+prev.dir+' lalu menjalankan director sync --reviewed '+latest+'. Versi sebelumnya dipertahankan.')
    }
  }
  references(next)
  const tmp=pointer+'.'+process.pid
  fs.writeFileSync(tmp,JSON.stringify({sha:latest}),{flag:'wx'})
  fs.renameSync(tmp,pointer)
  console.log('DoorlessAI aktif',latest,Object.keys(next.styles).length,'gaya')
  return next
}
if(path.resolve(process.argv[1]||'')===fileURLToPath(import.meta.url))syncDirector()
