import React from 'react'
import {registerRoot,Composition,AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion'
import {lerp,spring,smoothstep} from '../vendor/explainer-video/motion.js'
const navy='#112844',gold='#ffca80',paper='#fff6e8',mint='#a6daca'
const serif={fontFamily:'Georgia',fontStyle:'italic',fontWeight:700,color:gold}
const copy={
1:['BPJS KESEHATAN','Kelas 1–3 dihapus!','Iuran ikut naik?'],
2:['PERPRES 117/2026','Berlaku sejak','1 Desember 2026'],
3:['RAWAT INAP','Kelas 1, 2, 3','→ KRIS A, B, C'],
4:['MASA TRANSISI RS','12 bulan',''],
6:['STANDAR RUANG','Maksimal','tempat tidur per kamar'],
7:['BAYI BARU LAHIR','Sanksi tagihan','gulungan dihapus'],
8:['PINDAH SEGMEN','Tunggakan lama','wajib dilunasi'],
9:['TULIS DI KOMENTAR','Sudah cek status','BPJS keluargamu?']}
function Heading({n,t}){
 const [tag,a,b]=copy[n],av=n===1||n===9,p=spring(t+.07),q=smoothstep(.4,2.7,t)
 return <div style={{position:'absolute',top:av?1030:172,left:70,right:84,transform:'translateY('+(1-p)*80+'px)',opacity:Math.min(1,p),textShadow:'0 3px 14px #00142c66',fontWeight:700}}>
 <div style={{display:'inline-block',background:n===7?mint:gold,color:navy,fontSize:32,letterSpacing:2,padding:'12px 22px',borderRadius:10,textShadow:'none',transform:'translateX('+(-500*(1-p))+'px)'}}>{n===8?'⚠  ':n===7?'✓  ':''}{tag}</div>
 <div style={{fontSize:88,marginTop:22,letterSpacing:-2}}>{a}{n===6&&<span style={{color:gold,fontSize:136}}> {Math.round(4*smoothstep(0.5,2.9,t))}</span>}</div>
 <div style={{...serif,fontSize:n===6?70:82,lineHeight:1.2,clipPath:'inset(0 '+100*(1-smoothstep(.25,n===3?2:.9,t))+'% 0 0)'}}>{b}</div>
 {n===4&&<svg width="880" height="146">
 <path d="M30 44H830" stroke="#fff5" strokeWidth="7"/>
 <path d="M30 44H830" stroke={gold} strokeWidth="8" pathLength="1" strokeDasharray="1" strokeDashoffset={1-q}/>
 {[0,1].map(i=><g key={i} opacity={i?q:1}><circle cx={30+800*i} cy="44" r="19" fill={gold}/><text x={i?850:8} textAnchor={i?'end':'start'} y="121" fill={paper} fontSize="46">Des {2026+i}</text></g>)}</svg>}
 </div>
}
function Fees({t}){
 const pop=(start)=>({opacity:smoothstep(start,start+.32,t),transform:'translateY('+60*(1-spring(t-start))+'px)'})
 const focus=smoothstep(3.6,5,t)-smoothstep(8.1,9,t),sub=smoothstep(11.55,12.5,t)
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 20% 15%,#2c3c80,transparent 60%),radial-gradient(ellipse at 75% 70%,#536957,transparent 45%),#1F3552',textAlign:'center',fontWeight:700}}>
 <AbsoluteFill style={{backgroundImage:'linear-gradient(#ffffff0b 2px,transparent 2px),linear-gradient(90deg,#ffffff0b 2px,transparent 2px)',backgroundSize:'82px 82px',backgroundPosition:t*3+'px '+t*6+'px'}}/>
 <div style={{position:'absolute',top:195,left:80,right:90,transform:'scale('+(1+.065*focus)+') translateY('+(-24*focus)+'px)'}}>
 <div style={{...pop(0),fontSize:36,letterSpacing:5,color:mint}}>BPJS KESEHATAN  /  2027</div>
 <div style={{...serif,fontSize:83,marginTop:26}}>{t<2.1?'Bagaimana iurannya?':'Iuran tidak naik'}</div>
 <div style={{...pop(2.1),fontSize:32,letterSpacing:4,marginTop:28}} >TARIF MANDIRI PER BULAN</div>
 <div style={{display:'flex',gap:24,marginTop:58}}>
 {['A','B'].map((k,i)=><div key={k} style={{...pop(3.5+i*.5),background:paper,color:navy,flex:1,borderRadius:32,padding:'42px 0',borderTop:'12px solid '+(i?mint:gold)}}>
 <div style={{fontSize:52}}>KRIS {k}</div><div style={{fontSize:33,margin:'8px 0 32px',fontWeight:400}}>Dulu Kelas {i+1}</div>
 <div style={{fontSize:65,letterSpacing:-2}}>Rp{Math.round((150-50*i)*smoothstep(4+i*.7,5.2+i*.7,t))}.000</div></div>)}
 </div>
 <div style={{...pop(7.55),marginTop:30,borderRadius:32,background:'#0d223ded',padding:'38px 40px',border:'3px solid #a6daca88'}}>
 <div style={{fontSize:48}}>KRIS C <span style={{fontSize:34,fontWeight:400}}> / Dulu Kelas 3</span></div>
 <div style={{fontSize:76,color:mint,margin:'22px 0'}}>Bayar Rp35.000</div>
 <div style={{fontSize:39,opacity:smoothstep(9.3,10,t)}}>Rp42.000 <span style={{color:gold,opacity:sub}}>− subsidi Rp7.000</span></div>
 <svg width="720" height="25"><path d="M700 18H20" stroke={gold} strokeWidth="6" pathLength="1" strokeDasharray="1" strokeDashoffset={1-sub}/></svg>
 </div>
 <div style={{...pop(12.65),fontSize:43,background:'#f2dec4',color:navy,padding:24,borderRadius:22,marginTop:28}}>Standar ruang naik, iuran tetap</div>
 </div></AbsoluteFill>
}

function Subtitles({cue,time}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={3:[0,3,4,6],4:[0,3,6],5:[0,4,6,8],6:[0,2,5],8:[0,3,5,7,10],11:[0,2,4,6,8],12:[0,2,4,6],13:[0,3,5],18:[0,3,5,8]}
 const boundary=k=>groups[cue.id]?.[k]??Math.round(k*words.length/count)
 let k=0
 while(k+1<(groups[cue.id]?.length-1||count)&&time>=cue.starts[boundary(k+1)])k++
 const first=boundary(k),group=words.slice(first,boundary(k+1)),active=cue.starts.findLastIndex(t=>time>=t)
 return <div style={{position:'absolute',top:1472,left:65,right:96,textAlign:'center'}}><div style={{display:'inline-block',padding:'13px 28px 17px',borderRadius:20,background:'#081828e8',fontSize:Math.min(61,1460/group.join(' ').length),fontWeight:700,whiteSpace:'nowrap'}}>
 {group.map((w,i)=><span key={i} style={{color:active===i+first?gold:'white'}}>{i?' ':''}{w}</span>)}</div></div>
}
function Film({plan}){
 const f=useCurrentFrame(),time=f/30,s=plan.scenes.find(v=>time>=v.start&&time<v.end)
 const n=Number(s.id),t=time-s.start,u=t/(s.end-s.start)
 const avatar=plan.avatarClips.find(v=>v.id===s.id),photo=plan.layers.find(v=>v.src&&v.start===s.start)
 const x=({2:1,4:-1,6:1}[n]||0)*(0.5-u)*98,y=({3:1,6:1}[n]||0)*(0.5-u)*140
 const scale=avatar?1+.032*u:n===7?lerp(1.16,1.01,u):n===8?1+.15*u:1.12+.025*u
 const file=avatar?(avatar.prefix?avatar.prefix+(f-s.from)+'.jpg':null):photo?.src
 return <AbsoluteFill style={{background:navy,color:paper,fontFamily:'Arial',overflow:'hidden'}}>
 {n===5?<Fees t={t}/>:<>
 {file&&<Img src={staticFile(file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}}/>}
 <AbsoluteFill style={{background:avatar?'linear-gradient(transparent 44%,#08182adc 65%,#08182ac9)':'linear-gradient(#06162aeb,#091e35e8 35%,transparent 53%,#0616280d 63%,#071829bb 100%)'}}/>
 <Heading n={n} t={t}/></>}
 <Subtitles time={time} cue={plan.cues.find(c=>time>=c.start&&time<c.end)}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Reel" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800}/>)
