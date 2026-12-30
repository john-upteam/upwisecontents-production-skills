import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {execFileSync} from 'node:child_process'
import {root,installed,syncDirector,references} from './upstream.mjs'
export const guides=Object.fromEntries([
  ...['a1-prompt-structure','style-catalog','prehistoric-dark-comedy','cozy-storytelling','historical-cartoon','amber-noir','rubber-hose','a8-production-guide','a9-voxel-sandbox','a10-paper-stop-motion'].map((v,i)=>['A'+(i+1),v]),
  ...['b1-minimal-handdrawn','b2-colorful-handdrawn','b3-television','b4-survival-storytelling','b5-character-explainer','b6-studio','b7-pixel-theater','b8-installed-workflow','b9-live-sketch','b10-installed-workflow','b11-run','b12-run','b13-run','b14-run','b15-run'].map((v,i)=>['B'+(i+1),v])
])
export function select(book,override){
  const d=book.director
  if(d!==undefined&&(!d||typeof d!=='object'||Object.keys(d).length!==1||typeof d.style!=='string'))throw Error('Gunakan director dengan satu properti style.')
  const style=override||d?.style
  if(style===undefined)return null
  if(typeof style!=='string'||!Object.hasOwn(guides,style))throw Error('Gaya Director tidak tersedia. Pilih A1–A10 atau B1–B15.')
  if(style==='B12'&&book.duration>120)throw Error('B12 maksimal 120 detik')
  return style
}
const read=p=>JSON.parse(fs.readFileSync(p,'utf8').replace(/^\uFEFF/,''))
function run(info,args,quiet=false){
  const python=path.join(root,'.cache/director-python',process.platform==='win32'?'Scripts/python.exe':'bin/python')
  const style=args[args.indexOf('--style')+1]
  if(args.includes('--style')&&/^B(3|7|8|9|10|11|12|13|14|15)$/.test(style)&&!args.includes('--python')&&fs.existsSync(python))args=[...args,'--python',python]
  return execFileSync(process.execPath,['scripts/autopilot.mjs',...args],{cwd:info.dir,encoding:'utf8',maxBuffer:20e6,stdio:quiet?'pipe':'inherit'})
}
function episode(id){
  if(!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id||''))throw Error('ID tidak valid')
  const base=path.join(root,'contents',id)
  for(const dir of [base,path.join(base,'work'),path.join(base,'input')])if(!fs.lstatSync(dir).isDirectory())throw Error('Folder tidak valid')
  return base
}
export function route(info,book,style){
  const meta=info.styles[style]
  if(!meta||!Object.hasOwn(guides,style))throw Error('Gaya tidak terpasang')
  const model=style.startsWith('A')
  const docs=[model?'a-production-and-review':'autopilot',guides[style]]
  if(/^A[1-5]$/.test(style))docs.push('a1-a5-direction')
  if(/^B1[1-5]$/.test(style))docs.push('b-plus')
  const shots=book.scenes.map(s=>({
    ...s,lines:book.cues.filter(c=>s.cueIds.includes(c.cueId)).map(c=>c.text),
    direction:[meta.name,meta.visual.replace(/[.]$/,''),'9:16',s.visibleCharacters.join(', '),s.setting?.environmentId,
      ...s.actions.map(a=>a.character+' — '+a.startAction+' @ '+a.triggerWord),s.camera.movement,
      'Original characters. No logos. Leave caption space.'].join('. ')
  }))
  return {sha:info.sha,style,...meta,engine:model?'model':'code',guides:docs.map(n=>'references/'+n+'.md'),
    ratio:'9:16',fps:book.fps,seconds:book.duration,spoken:style!=='B12',voiceId:book.voiceId,
    shots,cues:book.cues,needsReview:true}
}
function prepare(id){
  const base=episode(id),book=read(path.join(base,'input/storyboard.json'))
  const style=select(book,read(path.join(base,'input/mapping.json')).directorStyle)
  if(!style)return console.log('AGY klasik · Remotion ST01–ST26')
  const info=installed(),plan=route(info,book,style),out=path.join(base,'work/director')
  for(const guide of plan.guides)if(!fs.existsSync(path.join(info.dir,guide)))throw Error('Panduan hilang '+guide)
  fs.mkdirSync(out)
  const put=(n,data)=>fs.writeFileSync(path.join(out,n),typeof data==='string'?data:JSON.stringify(data,null,2),{flag:'wx'})
  put('plan.json',plan)
  put('story.txt',book.cues.map(c=>c.text).join('\n'))
  put('cues.json',book.cues.map(({start,end,text})=>({start,end,text})))
  put('shots.json',plan.shots)
  console.log(style,plan.name,info.dir,plan.guides,out)
  if(plan.engine==='model'){
    put('prompts.md',plan.shots.map(s=>'## '+s.id+' ('+s.start+'–'+s.end+'s)\n\n'+s.direction+'\n\n'+s.lines.join(' ')).join('\n\n'))
    return
  }
  if(!plan.spoken)console.warn('B12 biasanya tanpa narasi. Selesaikan konflik VO/SRT sebelum produksi.')
  const project=path.join(out,'project')
  if(/^B1[1-5]$/.test(style)){
    fs.mkdirSync(project)
    put('project/request.json',{style,ratio:plan.ratio,seconds:book.duration,story:book.cues.map(c=>c.text).join('\n')})
    if(plan.spoken&&style!=='B14')fs.copyFileSync(path.join(out,'cues.json'),path.join(project,'cues.json'))
  }
}
function main([cmd,...args]){
  if(cmd==='sync'){
    if(args.length&&(args.length!==2||args[0]!=='--reviewed'))throw Error('sync [--reviewed SHA]')
    return syncDirector(args[1])
  }
  if(cmd==='prepare')return prepare(...args)
  if(cmd==='voice'){
    const base=episode(args[0]),folder=path.join(base,'work/director')
    const plan=read(path.join(folder,'plan.json')),master=path.join(base,'work/master.wav')
    if(!['B11','B13','B14','B15'].includes(plan.style)||!fs.existsSync(master))throw Error('Periksa gaya B11/B13/B14/B15 dan master VO')
    const cues=read(path.join(folder,'project/cues.json'))
    if(cues.length!==plan.cues.length||cues.some((c,i)=>['start','end','text'].some(k=>c[k]!==plan.cues[i][k])))throw Error('Jadwal native berbeda dari SRT. Tinjau sebelum memotong VO.')
    const voice=path.join(folder,'project/voice')
    const stage=fs.mkdtempSync(path.join(folder,'takes-'))
    if(fs.existsSync(voice))throw Error('Folder voice sudah ada')
    for(const [i,c] of cues.entries())execFileSync('ffmpeg',['-v','error','-n','-i',master,'-ss',String(c.start),'-t',String(c.end-c.start),'-ar','48000','-ac','1',path.join(stage,String(i).padStart(2,'0')+'.wav')])
    fs.renameSync(stage,voice)
    return console.log(voice)
  }
  if(cmd==='episode'){
    const base=episode(args.shift()),dir=path.join(base,'work/director'),plan=read(path.join(dir,'plan.json'))
    const info=installed(plan.sha),style=plan.style,project=path.join(dir,'project')
    if(plan.engine!=='code')throw Error('Gunakan prompts.md dan panduan A')
    const action=args.shift()
    if(!['check','init','setup','render','verify','finish','preview','study','style-check','doctor','workflow'].includes(action))throw Error('Periksa perintah atau gunakan cli')
    let opts=['--style',style]
    if(['style-check','study','workflow','init'].includes(action)&&!(style==='B5'&&action==='init'))opts.push('--ratio','9:16')
    if(action==='init'&&!/^B(?:[1-6]|8)$/.test(style))throw Error('Ikuti panduan project-local untuk '+style)
    if(['check','render','verify','preview','finish','init'].includes(action))opts.unshift(project)
    if(['render','preview'].includes(action)&&/^B[1-5]$/.test(style))opts=[project]
    if(action==='workflow')opts.push('--project',project)
    if(args.some(v=>['--style','--ratio','--project'].includes(v)))throw Error('Gunakan gaya dan format episode')
    return run(info,[action,...opts,...args])
  }
  const info=installed()
  if(cmd==='references')return references(info)
  if(cmd==='cli')return run(info,args)
  if(cmd==='check'){
    let failures=0
    for(const [id,guide] of Object.entries(guides)){
      try{
        if(!info.styles[id]||!fs.existsSync(path.join(info.dir,'references',guide+'.md')))throw Error('Panduan tidak tersedia')
        if(id.startsWith('B'))run(info,['style-check','--style',id,'--ratio','9:16'],true)
        console.log('OK',id,info.styles[id].name)
      }catch(e){failures++;console.error(id,String(e.stderr||e.message).slice(0,240))}
    }
    if(failures)process.exitCode=1
    return
  }
  if(cmd&&cmd!=='list')throw Error('Gunakan sync, references, list, check, prepare, voice, episode atau cli')
  console.log(info.dir,info.sha)
  for(const [id,s] of Object.entries(info.styles))console.log(id,s.name,guides[id]||'Baca SKILL.md terbaru')
}
if(path.resolve(process.argv[1]||'')===fileURLToPath(import.meta.url)){
  try{main(process.argv.slice(2))}catch(e){console.error(e.message);process.exitCode=1}
}
