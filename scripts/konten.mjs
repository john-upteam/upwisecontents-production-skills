import fs from 'node:fs'
import path from 'node:path'
import {compactRows,propsFor,report} from './finance.mjs'
import {createHash} from 'node:crypto'
import {pathToFileURL} from 'node:url'

function check(ok,message){if(!ok)throw Error(message)}
const read=p=>fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n')
const hash=s=>createHash('sha256').update(s).digest('hex')
const json=v=>JSON.stringify(v,null,2)+'\n'
const number=s=>Number(s.replace(',','.'))
const frame=t=>Math.round(t*30)
function parseSrt(s,duration){
  let prev=0
  return s.trim().split(/\n[ \t]*\n/).map((block,i)=>{
    const [index,timing,...lines]=block.split('\n')
    const bad='Periksa segmen VO '+(i+1)+'. Nomor, waktu, teks atau urutan tidak valid.'
    const pair=(timing||'').split(/\s*-->\s*/)
    check(pair.length===2&&Number(index)===i+1,bad)
    const [start,end]=pair.map(t=>{
      const m=/^(\d{2}):([0-5]\d):([0-5]\d)[,.](\d{3})$/.exec(t.trim())
      check(m,bad)
      return (+m[1]*3600 + +m[2]*60 + +m[3])+Number(m[4])/1000
    })
    const text=lines.join(' ').replace(/\s+/g,' ').trim()
    check(text&&prev<=start&&start<end&&end<=duration,bad)
    prev=end
    return {id:i+1,start,end,text}
  })
}
function parseBrief(md,assets){
  const title=md.match(/^#\s+(.+)$/m)?.[1]?.trim()
  const duration=number(md.match(/Target Durasi(?: VO)?[^\d\n]*(\d+(?:[.,]\d+)?)/i)?.[1]||'')
  check(title&&duration>0,'Brief harus memiliki judul # dan Target Durasi VO dalam detik.')
  const sections=Object.create(null)
  for(const part of md.split(/^##[ \t]+/m).slice(1)){
    const [name,...lines]=part.split('\n')
    sections[name.trim()]=lines.join('\n').replace(/\n---\s*$/,'').trim()
  }
  const section=prefix=>Object.entries(sections).find(([n])=>n.replace(/^\d+[.)]\s*/,'').toLowerCase().startsWith(prefix))?.[1]||''
  const timeline=section('timeline & mapping visual')||section('storyboard & visual mapping')
  const compact=section('visual otomatis')
  const mapping=compact?compactRows(compact,assets):timeline||section('mapping visual')||section('pemetaan visual brief')
  const cap=md.match(/^## .*Avatar.*Maks\.?\s*(\d+(?:[.,]\d+)?)/im)?.[1]??md.match(/Alokasi (?:Talking-Head \/ Avatar|Avatar \/ Talking-Head):[* \t]*(\d+(?:[.,]\d+)?)/i)?.[1]
  const scenes=[]
  let cursor=0,avatar=0
  for(const row of mapping.split('\n').map(s=>s.trim()).filter(s=>s.startsWith('|'))){
    const cols=row.slice(1).replace(/\|$/,'').split(/(?<!\\)\|/).map(s=>s.replace(/\\\|/g,'|').replace(/[*\x60]/g,'').trim())
    if(/^Scene\s*\/|^:?-{2}|^(Waktu|Timecode)$/i.test(cols[0]))continue
    if(timeline){
      const [range,length,layer,script,direction]=cols
      const time=/^(\d+):([0-5]\d)\s*[-–—]\s*(\d+):([0-5]\d)$/.exec(range)
      check(cols.length===5&&cols.every(Boolean)&&time,'Periksa lima kolom timeline pada '+range)
      const from=60*Number(time[1])+Number(time[2]),to=60*Number(time[3])+Number(time[4])
      check(length===String(to-from)+'s','Durasi berbeda pada '+range)
      const id=String(scenes.length+1).padStart(2,'0')
      cols.splice(0,5,id+' ('+from+'–'+to+'s)',layer,script.replace(/^"|"$/g,''),null,null,null,direction)
    }
    if(section('pemetaan visual brief')&&!compact&&!timeline&&cols.length===7){
      const [label,mode,media,beat,component,text,hint]=cols
      const a=/^(\d+\s+\w+)\s*\((HTML|SVG)\)$/i.exec(component)
      const file=/^([\w-]+\.(?:png|jpe?g|mp4))\b/i.exec(media)?.[1]
      if(a)cols.splice(0,7,label,/avatar|talking.head/i.test(mode)?mode:file||mode,beat,a[1],a[2],text,media+' / '+hint)
    }
    const [label,mode,beat,asset,format,text,animation]=cols
    const m=/^(?:Scene\s*)?(\d+)\s*\(\s*([\d.,]+)\s*s?\s*[-–—]\s*([\d.,]+)\s*s?\s*\)$/i.exec(label)
    const a=/^(\d+)\s+(.+)$/.exec(asset)
    check(m&&(timeline||(cols.length===7&&cols.every(Boolean)&&a)),'Periksa tujuh kolom pemetaan visual pada '+label)
    const start=number(m[2]),end=number(m[3])
    check(+m[1]===scenes.length+1&&start===cursor&&end>start&&frame(end)>frame(start)&&end<=duration,'Urutan atau waktu adegan tidak valid pada '+label)
    const isAvatar=compact?/^avatar$/i.test(mode):/avatar|talking[- ]head/i.test(mode)
    if(isAvatar)avatar+=end-start
    scenes.push({id:m[1],start,end,from:frame(start),durationInFrames:frame(end)-frame(start),mode,isAvatar,beat,assetId:a?.[1]??null,assetName:a?.[2]??null,format,text,animation})
    cursor=end
  }
  check(scenes.length&&cursor===duration,'Tabel Mapping Visual harus mencakup seluruh durasi tanpa celah.')
  check(!cap||avatar<=number(cap)+1e-6,'Durasi avatar melampaui batas brief.')
  return {title,duration,subtitle:md.match(/^\**Subtitle:\**\s*(.+)$/im)?.[1]||'',sections,palette:[...new Set(mapping.match(/#[\da-f]{6}\b/ig)||[])],avatarSeconds:+avatar.toFixed(3),avatarLimit:cap?number(cap):null,scenes}
}
function registry(p){
  const r=JSON.parse(read(p))
  check(r.version===1&&r.components&&typeof r.components==='object'&&!Array.isArray(r.components),'Periksa versi dan daftar komponen '+p)
  for(const [id,c] of Object.entries(r.components)){
    check(/^\d+$/.test(id)&&c&&typeof c.component==='string'&&/^[A-Z][A-Za-z0-9_]*$/.test(c.component)&&['SVG','HTML'].includes(c.format)&&(!c.props||(typeof c.props==='object'&&!Array.isArray(c.props))),'Pemetaan aset '+id+' tidak valid.')
  }
  return r.components
}
export function setup(root,id,mdFile,voFile){
  check(id&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)&&id.length<=100&&!/^(con|prn|nul|aux|com\d|lpt\d)$/.test(id),'Gunakan ID unik huruf kecil, angka dan tanda hubung.')
  check(!!mdFile===!!voFile,'Berikan brief dan SRT bersama atau hanya ID.')
  const dir=path.join(root,'contents',id)
  for(const p of ['contents','contents/'+id,...['input','input/assets','output','work'].map(s=>'contents/'+id+'/'+s)]){
    const target=path.join(root,p)
    fs.mkdirSync(target,{recursive:true})
    check(!fs.lstatSync(target).isSymbolicLink(),'Folder konten tidak boleh berupa tautan.')
  }
  const md=path.join(dir,'input/brief.md'),vo=path.join(dir,'input/vo.srt')
  if(!mdFile&&!fs.existsSync(md)&&!fs.existsSync(vo))return {id,status:'Folder siap. Isi input/brief.md dan input/vo.srt, lalu ulangi perintah.'}
  if(mdFile)check(/\.md$/i.test(mdFile)&&/\.(txt|srt)$/i.test(voFile),'Gunakan brief .md dan VO .srt atau .txt berformat SRT.')
  const files=[[mdFile||md,md],[voFile||vo,vo]]
  for(const [source,dest] of files){
    check(fs.existsSync(source),'Berkas tidak ditemukan: '+source)
    if(fs.existsSync(dest))check(!fs.lstatSync(dest).isSymbolicLink()&&fs.readFileSync(source).equals(fs.readFileSync(dest)),'Input berbeda. Pakai ID lain atau sunting salinan konten secara langsung.')
  }
  const brief=read(mdFile||md),srt=read(voFile||vo)
  const mapping=path.join(dir,'input/mapping.json')
  const assets={...registry(path.join(root,'config/remotion-assets.json')),...(fs.existsSync(mapping)?registry(mapping):{})}
  const plan=parseBrief(brief,assets),cues=parseSrt(srt,plan.duration)
  const warnings=[],missing=new Set()
  const briefWithoutIds=plan.scenes.some(s=>s.assetId===null)
  const local=fs.existsSync(mapping)?JSON.parse(read(mapping)):{}
  const avatar=local.avatar
  let layers=local.layers
  if(!layers&&plan.scenes.every(s=>s.assetId&&assets[s.assetId])){
    layers=plan.scenes.flatMap(({start,end,mode,assetId,text})=>{
      const items=[{start,end,assetId,props:propsFor(assetId,text,assets[assetId].props)}]
      if(/^[\w-]+\.(jpg|jpeg|png|mp4)$/i.test(mode)){
        if(fs.existsSync(path.join(dir,'input/assets',mode)))items.unshift({start,end,file:mode})
        else warnings.push('Media belum ada: '+mode)
      }
      return items
    })
  }
  if(avatar&&(avatar.openingEnd!==undefined||avatar.closingStart!==undefined)){
    const {openingEnd:a,closingStart:b}=avatar
    const s=plan.scenes
    check(s.length>=3&&s[0].isAvatar&&s.at(-1).isAvatar&&s.slice(1,-1).every(x=>!x.isAvatar)&&
      Number.isFinite(a)&&Number.isFinite(b)&&a>0&&a<s[1].end&&b>s.at(-2).start&&b<plan.duration&&
      Math.abs(a+plan.duration-b-plan.avatarSeconds)<1e-6,'Periksa batas avatar.')
    check(!cues.some(c=>[a,b].some(t=>c.start<t&&t<c.end)),'Batas avatar memotong VO.')
    plan.avatar=avatar
    s[0].end=s[1].start=a
    s.at(-2).end=s.at(-1).start=b
    for(const scene of s){
      scene.from=Math.round(scene.start*30)
      scene.durationInFrames=Math.round(scene.end*30)-scene.from
    }
  }
  if(layers!==undefined){
    check(Array.isArray(layers),'Daftar layer tidak valid.')
    for(const {start,end,assetId,file} of layers){
      check(Number.isFinite(start)&&Number.isFinite(end)&&start>=0&&start<end&&end<=plan.duration,'Waktu layer tidak valid.')
      if(file!==undefined){
        check(assetId===undefined&&typeof file==='string'&&/^[\w-]+\.(jpe?g|png|mp4)$/i.test(file)&&fs.lstatSync(path.join(dir,'input/assets',file)).isFile(),'Media tidak valid.')
      }else check(typeof assetId==='string'&&Object.hasOwn(assets,assetId),'ID layer tidak tersedia.')
    }
    plan.layers=layers.map(({start,end,file,assetId,props})=>({
      start,end,from:Math.round(start*30),durationInFrames:Math.round(end*30)-Math.round(start*30),
      ...(file?{file:'input/assets/'+file}:{assetId,...assets[assetId],props:props??assets[assetId].props??{}})
    }))
    for(const scene of plan.scenes){
      if(scene.assetId!==null)continue
      const first=plan.layers.find(l=>l.assetId&&l.start<scene.end&&l.end>scene.start)
      if(first)Object.assign(scene,{assetId:first.assetId,format:first.format,assetName:first.component})
    }
  }
  const withoutIds=plan.scenes.filter(s=>s.assetId===null).map(s=>s.id)
  if(withoutIds.length)warnings.push('Belum ada ID komponen Remotion untuk adegan '+withoutIds.join(', ')+'.')
  const narration=briefWithoutIds?plan.scenes.map(s=>s.beat).join(' '):Object.entries(plan.sections).find(([k])=>/^narasi/i.test(k))?.[1]
  if(narration&&narration.replace(/\[jeda[^\]]*\]/gi,'').replace(/\s+/g,' ').trim()!==cues.map(c=>c.text).join(' '))warnings.push('Teks narasi berbeda dari VO. Tinjau sebelum produksi.')
  for(const scene of plan.scenes){
    const c=assets[scene.assetId]
    if(c)check(c.format===scene.format,'Format tidak cocok untuk aset '+scene.assetId)
    else if(scene.assetId)missing.add(scene.assetId)
    scene.component=c?.component??null
    scene.props={...c?.props,text:scene.text??c?.props?.text??null}
    scene.cueIds=cues.filter(v=>v.end>scene.start&&v.start<scene.end).map(v=>v.id)
    const cross=cues.find(v=>v.start<scene.end&&v.end>scene.end)
    if(cross)warnings.push('VO '+cross.id+' melintasi akhir adegan '+scene.id+' pada '+scene.end+' detik.')
  }
  for(const [source,dest] of files)if(!fs.existsSync(dest))fs.copyFileSync(source,dest,fs.constants.COPYFILE_EXCL)
  const manifest={version:1,id,...plan,fps:30,width:720,height:1280,durationInFrames:frame(plan.duration),cues,missing:[...missing],warnings,
    hashes:{brief:hash(brief),vo:hash(srt),mapping:hash(json(layers||avatar?{assets,layers,avatar}:assets))},output:'output/final_video.mp4'}
  const audit=report(plan,cues,dir,avatar)
  const outputs={'work/report.json':json(audit),'work/storyboard.json':json(manifest),'work/narration.json':json(cues.map(({start,end,text})=>({start,end,text}))),
    'work/asset-requests.json':json(plan.scenes.map(({id,assetId,assetName,format,animation,text,component})=>({scene:id,assetId,assetName,format,animation,text,component})))}
  for(const [file,data] of Object.entries(outputs)){
    const p=path.join(dir,file)
    const temp=p+'.'+process.pid+'.tmp'
    fs.writeFileSync(temp,data,{flag:'wx'})
    fs.renameSync(temp,p)
  }
  return {id,folder:dir,adegan:plan.scenes.length,segmen:cues.length,detik:plan.duration,avatar:plan.avatarSeconds,belumDipetakan:manifest.missing,catatan:warnings,validasi:audit.issues,kredit:audit.credits}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  try{console.log(JSON.stringify(setup(process.cwd(),...process.argv.slice(2)),null,2))}
  catch(e){console.error('Gagal:',e.code?'Periksa berkas dan izin folder ('+e.code+').':e instanceof SyntaxError?'Periksa sintaks JSON pemetaan.':e.message);process.exitCode=1}
}
