import React from 'react'
import {registerRoot,Composition,AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion'
import {lerp,spring,smoothstep} from '../vendor/explainer-video/motion.js'
const navy='#112844',gold='#ffca80',paper='#fff6e8',mint='#a6daca'
const serif={fontFamily:'Georgia',fontStyle:'italic',fontWeight:700,color:gold}
const copy={
1:['DANA DARURAT BISNIS','Kalau usaha sepi,','tahan berapa bulan?'],
2:['BIAYA TETAP  /  2027','Saat UMP naik,','cek anggaran gaji'],
3:['OJK  /  JUNI 2026','Rasio kredit bermasalah','UMKM'],
4:['RISIKO ARUS KAS','Penjualan sepi,','cadangan kosong'],
6:['PEMBAYARAN TUNAI','Uang masuk harian','3 bulan bisa cukup'],
7:['PEMBAYARAN TEMPO','Klien bayar nanti?','Siapkan 6–12 bulan'],
8:['TULIS DI KOMENTAR','Kas bisnismu kuat','berapa bulan?']}
const pop=(t,s=0)=>({opacity:smoothstep(s,s+.28,t),transform:'translateY('+56*(1-spring(t-s))+'px)'})
function Heading({n,t}){
 const [tag,a,b]=copy[n],q=smoothstep(0.3,2.7,t)
 return <div style={{position:'absolute',top:n===1?1040:n===8?997:166,left:69,right:83,...pop(t+.09),textShadow:'0 3px 14px #00142c88',fontWeight:700}}>
 <div style={{display:'inline-block',background:n===7?mint:n===4?'#ffb798':gold,color:navy,fontSize:31,letterSpacing:2,padding:'12px 22px',borderRadius:10,textShadow:'none'}}>{tag}</div>
 <div style={{fontSize:n===3?69:82,marginTop:21,letterSpacing:-2}}>{a}</div>
 {n===3?<><div style={{fontSize:68}}>UMKM <span style={{...serif,fontSize:123}}>{(4.54*q).toFixed(2).replace('.',',')}%</span></div>
 <div style={{...pop(t,1.25),fontSize:39,background:'#10233bea',borderLeft:'9px solid '+gold,padding:'20px 29px',lineHeight:1.35}}>Juni 2025 sebesar 4,41%<br/>Rasio berdasarkan nilai kredit.</div></>:<div style={{...serif,fontSize:76,lineHeight:1.15,transform:'translateX('+45*(1-spring(t-.08))+'px)'}}>{b}</div>}
 {n===2&&<div style={{...pop(t,.62),color:mint,fontSize:41,marginTop:20}}>UMP DKI Jakarta naik 7,1%</div>}
 {n===6&&<svg width="420" height="97" style={{marginTop:29}}>{[0,1,2].map(i=><g key={i}><rect x={i*137} y="5" width="123" height="72" rx="12" fill={navy} stroke={gold} strokeWidth="5"/><rect x={i*137+7} y={70-58*smoothstep(.5+i*.8,1.3+i*.8,t)} width="109" height={58*smoothstep(.5+i*.8,1.3+i*.8,t)} rx="6" fill={gold}/></g>)}</svg>}
 {n===7&&<svg width="160" height="170" style={{marginTop:26}}><path d="M74 7L140 33V82Q140 130 74 159Q8 130 8 82V33Z" fill={navy} stroke={mint} strokeWidth="8"/><path d="M39 80l23 23 47-51" stroke={mint} fill="none" strokeWidth="13" pathLength="1" strokeDasharray="1" strokeDashoffset={1-q}/></svg>}
 </div>
}
function Bridge({long,t}){
 const c=long?mint:gold,progress=smoothstep(0,2.4,t),len=long?12:3
 return <svg width="824" height="287" viewBox="0 0 824 287">
 <g stroke={c} strokeWidth="4" opacity=".45" fill="none">
 <path d="M20 212 Q122 202 165 54 Q412 298 659 54 Q700 202 804 212"/>
 {[165,659].map(x=><path key={x} d={'M'+x+' 30V255'} strokeWidth="14"/>)}
 {Array.from({length:11},(_,i)=>{const r=(i+1)/12;return <path key={i} d={'M'+(165+494*r)+' '+(54+488*r*(1-r))+'V211'}/>})}
 </g>
 <path d="M18 215H806" stroke="#ffffff30" strokeWidth="10"/>
 <path d="M18 215H806" stroke={c} strokeWidth="10" pathLength="1" strokeDasharray="1" strokeDashoffset={1-progress}/>
 {Array.from({length:len},(_,i)=><rect key={i} x={18+788*i/len} y="242" width={788/len-6} height="18" rx="6" fill={c} opacity={.16+.84*smoothstep(i/len,(i+1)/len,progress)}/>)}
 <g transform={'translate('+(48+728*progress)+' 161)'}><circle r="47" fill={c} stroke={paper} strokeWidth="5"/><text y="14" fill={navy} fontSize="38" textAnchor="middle">Rp</text></g>
 </svg>
}
function Option({long,t}){
 const c=long?mint:gold,k=long?'6–12 bulan':'3 bulan'
 const labels=long?['Klien telat bayar','Cadangan gaji']:['Tambah stok','Pasang iklan']
 return <div style={{padding:'34px 29px',background:'#091d37e8',border:'3px solid '+c,borderRadius:37}}>
 <div style={{fontSize:101,color:c,letterSpacing:-4}}>{k}</div>
 <div style={{fontSize:46,marginTop:4}}>biaya rutin</div>
 <Bridge long={long} t={t-.5}/>
 <div style={{fontSize:40,color:c,...pop(t,2.9)}}>{long?'Cadangan untuk membayar gaji':'Sisa kas bisa dipakai untuk'}</div>
 <div style={{display:'flex',gap:15,marginTop:30}}>{labels.map((a,i)=><div key={i} style={{...pop(t,4+i*.84),flex:1,background:i?c:paper,color:navy,fontSize:long?39:47,padding:'27px 8px',borderRadius:22}}>{a}</div>)}</div>
 </div>
}
function Reserve({t}){
 const shift=smoothstep(9.65,10.38,t),out=smoothstep(17.6,18.18,t)
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 17% 18%,#67472e,transparent 62%),#132943',fontWeight:700,textAlign:'center'}}>
 <AbsoluteFill style={{background:'radial-gradient(ellipse at 80% 29%,#526853,transparent 70%),#122845',opacity:shift}}/>
 <AbsoluteFill style={{backgroundImage:'radial-gradient(#ffffff1a 2px,transparent 2px)',backgroundSize:'54px 54px',backgroundPosition:t*4+'px '+t*6+'px'}}/>
 <div style={{position:'absolute',left:76,right:90,top:195}}>
 <div style={{...pop(t),fontSize:34,letterSpacing:4,color:paper}}>DANA DARURAT BISNIS</div>
 <div style={{...serif,fontSize:73,marginTop:24}}>3 atau 6–12 bulan?</div>
 <div style={{fontSize:37,marginTop:22,marginBottom:54}}>Dua pilihan untuk arus kas berbeda</div>
 <div style={{position:'relative',height:800}}>
 {[false,true].map((long,i)=>{const x=i?1-shift:-shift;return <div key={i} style={{position:'absolute',width:'100%',opacity:(i?shift:1-shift)*(1-out)*smoothstep(.6,1.16,t),transform:'translateX('+1050*x+'px) scale('+(1-.18*out-.055*Math.abs(x))+')'}}><Option long={long} t={t-(i?10:2)}/></div>})}
 <div style={{position:'absolute',width:'100%',opacity:out,transform:'scale('+(.76+.24*out)+')'}}>
 {['3 bulan','6–12 bulan'].map((v,i)=><div key={i} style={{background:i?mint:gold,color:navy,marginBottom:28,borderRadius:30,padding:43,fontSize:67}}>{v}<div style={{fontSize:44,marginTop:15}}>{i?'Lebih siap jika tagihan terlambat':'Lebih banyak kas untuk usaha'}</div></div>)}
 <div style={{fontSize:44,marginTop:42}}>Sesuaikan dengan waktu pembayaran</div></div>
 </div></div></AbsoluteFill>
}

function Subtitles({cue,time}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={1:[0,2,4],2:[0,2,5],3:[0,2,4,6],4:[0,3,5],5:[0,2,4],6:[0,2,4,6,8],8:[0,2,4,6],9:[0,2,5],10:[0,2,4,6,8,10],11:[0,3,5,7,9],12:[0,2,4,6,8],13:[0,3,5,7,9],14:[0,3,5,7],15:[0,2,4],16:[0,3,5,7],17:[0,3,5],18:[0,2,4,6,8]}
 const boundary=k=>groups[cue.id]?.[k]??Math.round(k*words.length/count)
 let k=0
 while(k+1<(groups[cue.id]?.length-1||count)&&time>=cue.starts[boundary(k+1)])k++
 const first=boundary(k),group=words.slice(first,boundary(k+1)),active=cue.starts.findLastIndex(t=>time>=t)
 return <div style={{position:'absolute',top:1472,left:65,right:96,textAlign:'center'}}><div style={{display:'inline-block',padding:'13px 28px 17px',borderRadius:20,background:'#081828e8',fontSize:Math.min(61,1420/group.join(' ').length),fontWeight:700,whiteSpace:'nowrap'}}>
 {group.map((w,i)=><span key={i} style={{color:active===i+first?gold:'white'}}>{i?' ':''}{w}</span>)}</div></div>
}
function Film({plan}){
 const f=useCurrentFrame(),time=f/30,s=plan.scenes.find(v=>time>=v.start&&time<v.end)
 const n=Number(s.id),t=time-s.start,u=t/(s.end-s.start)
 const avatar=plan.avatarClips.find(v=>v.id===s.id),photo=plan.layers.find(v=>v.src&&v.start===s.start)
 const x=({2:1,4:-1,6:1}[n]||0)*(0.5-u)*98,y=({3:1,6:1}[n]||0)*(0.5-u)*140
 const scale=avatar?1:n===7?lerp(1.16,1.01,u):1.12+.025*u
 const file=avatar?(avatar.prefix?avatar.prefix+(f-s.from)+'.jpg':null):photo?.src
 return <AbsoluteFill style={{background:navy,color:paper,fontFamily:'Arial',overflow:'hidden'}}>
 {n===5?<Reserve t={t}/>:<>
 {file&&<Img src={staticFile(file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}}/>}
 <AbsoluteFill style={{background:n===1?'linear-gradient(transparent 42%,#08182abf 57%,#08182adb 68%,#08182a55 94%)':avatar?'linear-gradient(transparent 42%,#08182abb 59%,#08182a44 73%,#08182a77)':'linear-gradient(#06162aeb,#091e35e8 35%,transparent 53%,#0616280d 63%,#071829bb 100%)'}}/>
 <Heading n={n} t={t}/></>}
 <Subtitles time={time} cue={plan.cues.find(c=>time>=c.start&&time<c.end)}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Reel" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800}/>)


