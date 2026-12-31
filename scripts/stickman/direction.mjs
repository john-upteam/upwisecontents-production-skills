// Mapper 1.1.0 extension. Never resolve a file name supplied in a storyboard.
export const beats = {
 ST01:'calendar', ST07:'trend', ST13:'celebrate', ST15:'checklist',
 ST17:'choice', ST19:'milestones', ST20:'pressure', ST25:'notification', ST26:'drain'
}
export const sounds = {
 up:'kenney-digital/highUp.ogg', down:'kenney-digital/highDown.ogg',
 tap:'kenney-interface/click_001.ogg', tick:'kenney-interface/tick_002.ogg',
 coin:'kenney-rpg/handleCoins.ogg', swish:'artisticdude-swishes/swish-1.wav'
}
const norm = s => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu,'')
function check(ok,why){
 if(!ok) throw Error('visualDirection — '+why)
}
function fields(obj,allowed,where){
 check(obj && typeof obj==='object' && !Array.isArray(obj) &&
   Object.keys(obj).every(k=>allowed.split(' ').includes(k)),where+' kolom tidak dikenal')
}

export function direction(book,starts){
 if(!Object.hasOwn(book,'visualDirection')) return null
 const d=book.visualDirection
 fields(d,'version style audio scenes','root')
 check(!book.director && book.catalogVersion?.animations==='1.1.0' &&
   d.version===1 && d.style==='Stickman Mapper 1.1.0','versi atau gaya')
 check(['none','bgm-1.MP3'].includes(d.audio),'audio')
 check(Array.isArray(d.scenes) && d.scenes.length===book.scenes.length,'jumlah adegan')
 const effects=[]
 const scenes=book.scenes.map((s,i)=>{
   const row=d.scenes[i],id=s.id,a=s.actions[0]
   fields(row,'scene component beat environment zoom transition fx calendar promo',id)
   check(row.scene===id && row.component===a.componentId && /^ST(0[1-9]|1\d|2[0-6])$/.test(row.component),id+' komponen')
   check(row.beat==='none'||(Object.hasOwn(beats,row.component)&&row.beat===beats[row.component]),id+' beat')
   check(['office','home','city','paper'].includes(row.environment),id+' latar')
   check(Number.isFinite(row.zoom)&&row.zoom>=1&&row.zoom<=1.11,id+' zoom')
   check(['cut','coin','page','hold'].includes(row.transition),id+' transisi')
   const next=d.scenes[i+1]
   if(row.transition==='coin')check(next?.beat==='drain',id+' coin harus menuju drain')
   if(row.transition==='page')check(next?.beat==='trend',id+' page harus menuju trend')
   if(row.transition==='hold')check(!next,id+' hold khusus akhir')
   if('calendar' in row)check(row.beat==='calendar'&&Array.isArray(row.calendar)&&row.calendar.length===2&&row.calendar.every(x=>typeof x==='string'&&/^[A-Z0-9]{1,3}$/.test(x)),id+' calendar')
   if('promo' in row)check(row.beat==='notification'&&typeof row.promo==='string'&&/^[\p{L}0-9 .%!]{1,6}$/u.test(row.promo),id+' promo')
   check(Array.isArray(row.fx)&&row.fx.length<=4,id+' fx')
   const cue=book.cues[a.cueId-1],words=cue.text.split(/\s+/).map(norm)
   const seen=new Set()
   for(const f of row.fx){
     fields(f,'word sound',id)
     check(typeof f.sound==='string'&&Object.hasOwn(sounds,f.sound),id+' sound')
     check(typeof f.word==='string'&&/^\S+$/u.test(f.word),id+' word')
     const key=norm(f.word),k=words.indexOf(key)
     check(key&&k>=0&&k===words.lastIndexOf(key)&&!seen.has(key),id+' pemicu tidak unik atau hilang '+f.word)
     seen.add(key)
     const at=starts?.[cue.cueId]?.[k]
     if(starts)check(Number.isFinite(at)&&at>=Math.max(s.start,cue.start)&&at<Math.min(s.end,cue.end),id+' waktu efek')
     effects.push({...f,scene:id,at})
   }
   const months=words.filter(w=>/^(januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember)$/.test(w))
   return {...row,incoming:d.scenes[i-1]?.transition??'cut',
     calendar:row.calendar??(months.length>=2?months.slice(0,2).map(m=>m.slice(0,3).toUpperCase()):['01','02']),
     promo:row.promo??'SALE'}
 })
 return {audio:d.audio,scenes,effects}
}
