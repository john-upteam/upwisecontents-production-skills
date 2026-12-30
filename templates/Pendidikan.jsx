import React from 'react'
import {registerRoot,Composition,AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion'
import {lerp,spring,smoothstep} from '../vendor/explainer-video/motion.js'
const navy='#112844',gold='#ffca80',paper='#fff6e8',mint='#a6daca'
const serif={fontFamily:'Georgia',fontStyle:'italic',fontWeight:700,color:gold}
const copy={
1:['APBN 2027','Rp823,9 triliun','untuk pendidikan'],
2:['ANGGARAN PENDIDIKAN','Dari total','belanja negara'],
4:['UU APBN 2027  /  KEMENKEU','Apa artinya bagi','dompet orang tua?'],
5:['✓  AKSES PENDIDIKAN','Sekolah negeri','dan bantuan siswa'],
6:['POS KELUARGA','Biaya pendidikan',''],
7:['BIAYA PENDIDIKAN','Naik tiap tahun',''],
8:['DANA PENDIDIKAN','Pisahkan dananya','sejak dini'],
9:['TULIS DI KOMENTAR','Sudah menabung','untuk sekolah anak?']}
function Heading({n,t}){
 const [tag,a,b]=copy[n],av=[1,4,9].includes(n),p=spring(t+.07),q=smoothstep(.5,3.9,t)
 return <div style={{position:'absolute',top:av?1040:170,left:72,right:88,transform:'translateY('+(1-p)*75+'px)',opacity:Math.min(1,p),textShadow:'0 3px 14px #00142c88',fontWeight:700}}>
 <div style={{display:'inline-block',background:n===5?mint:gold,color:navy,fontSize:31,letterSpacing:2,padding:'12px 22px',borderRadius:10,textShadow:'none'}}>{tag}</div>
 <div style={{fontSize:85,marginTop:22,letterSpacing:-2}}>{a}</div>
 <div style={{...serif,fontSize:78,lineHeight:1.2,transform:'translateX('+45*(1-spring(t-.08))+'px)'}}>{b}</div>
 {n===2&&<svg width="320" height="320" style={{marginTop:28}}>
 <circle cx="155" cy="155" r="132" fill={navy} stroke="#ffffff55" strokeWidth="23"/>
 <circle cx="155" cy="155" r="132" fill="none" stroke={gold} strokeWidth="23" pathLength="100" strokeDasharray={20*q+' 100'} transform="rotate(-90 155 155)"/>
 <text x="155" y="183" textAnchor="middle" fontSize="85" fill={paper}>20%</text></svg>}
 {n===6&&<div style={{display:'flex',flexWrap:'wrap',gap:16,marginTop:32}}>{['Sekolah swasta','Les','Buku','Seragam','Kuliah'].map((w,i)=><div key={i} style={{background:paper,color:navy,fontSize:43,textShadow:'none',borderRadius:16,padding:'14px 24px',opacity:smoothstep(i*.82,i*.82+.4,t),transform:'translateY('+40*(1-spring(t-i*.82))+'px)'}}>{w}</div>)}</div>}
 {n===7&&<svg width="855" height="250" style={{marginTop:30}}>
 {[60,140,220].map(y=><path key={y} d={'M0 '+y+'h845'} stroke="#ffffff60" strokeWidth="2" strokeDasharray="9 12"/>)}
 <path d="M10 210Q170 210 320 134T550 106Q705 103 807 23" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-q} stroke={gold} strokeWidth="13"/>
 <path d="M739 22L811 19 796 89" fill="none" stroke={gold} strokeWidth="13" opacity={smoothstep(3.6,4,t)}/></svg>}
 {n===8&&<svg width="260" height="220" style={{marginTop:30}}><rect x="22" y="22" width="195" height="180" rx="24" fill={navy} stroke={gold} strokeWidth="9"/><rect x="34" y={190-150*q} width="171" height={150*q} rx="14" fill={mint}/><text x="118" y="142" textAnchor="middle" fill={q>.6?navy:paper} fontSize="75">Rp</text></svg>}
 </div>
}
function Education({t}){
 const pop=start=>({opacity:smoothstep(start,start+.34,t),transform:'translateY('+55*(1-spring(t-start))+'px)'})
 const focus=smoothstep(1.8,3,t)-smoothstep(6.5,7.6,t)
 const rows=[['BOS','54,2','juta siswa',2.55],['PIP','22,1','juta siswa',4.95],['KIP Kuliah','1,1','juta mahasiswa',7.25],['Tunjangan','3','juta guru',9.35]]
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 15% 8%,#2c4483,transparent 60%),radial-gradient(ellipse at 90% 78%,#445d55,transparent 48%),#142944',fontWeight:700,textAlign:'center'}}>
 <AbsoluteFill style={{backgroundImage:'linear-gradient(#ffffff09 2px,transparent 2px),linear-gradient(90deg,#ffffff09 2px,transparent 2px)',backgroundSize:'82px 82px',backgroundPosition:t*4+'px '+t*5+'px'}}/>
 <div style={{position:'absolute',top:175,left:80,right:96,transform:'scale('+(1+.06*focus)+') translateY('+36*focus+'px)'}}>
 <div style={{...pop(0),color:mint,fontSize:34,letterSpacing:4}}>PENDIDIKAN   /   APBN 2027</div>
 <div style={{...pop(.12),...serif,fontSize:97,margin:'26px 0 8px'}}>Rp823,9 triliun</div>
 <svg width="870" height="116">
 <path d="M435 0V48H210V114M435 48H660V114" stroke={gold} strokeWidth="7" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-smoothstep(.5,2.5,t)}/>
 <circle cx="435" cy="48" r="13" fill={paper}/></svg>
 <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
 {rows.map(([k,v,unit,start],j)=><div key={k} style={{...pop(start),background:j%3?paper:mint,color:navy,borderRadius:28,padding:'30px 0',borderTop:'12px solid '+(j%3?gold:'#609f94')}}>
 <div style={{fontSize:48}}>{k}</div>
 <div style={{fontSize:99,letterSpacing:-3,margin:'8px 0'}}>{v}</div>
 <div style={{fontSize:39,fontWeight:400}}>{unit}</div></div>)}
 </div>
 <div style={{...pop(11.2),fontSize:47,background:gold,color:navy,borderRadius:23,padding:'24px 0',marginTop:25}}>Renovasi sekolah dan LPDP</div>
 <div style={{...pop(12.2),fontSize:38,marginTop:30}}>Akses pendidikan, guru, dan fasilitas</div>
 </div></AbsoluteFill>
}

function Subtitles({cue,time}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={1:[0,2,4,6],3:[0,2,4,6,7],4:[0,2,5],5:[0,2,4],6:[0,2,4,7,8,11],7:[0,2,5],8:[0,2,4,7],10:[0,3,5,7],11:[0,2,4,6,8],13:[0,2,5,8],14:[0,2,5],15:[0,3,6],16:[0,3,6],17:[0,2,4,7],19:[0,2,4,6,8]}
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
 const x=({2:1,6:-1,7:1}[n]||0)*(0.5-u)*98,y=({5:1,7:1}[n]||0)*(0.5-u)*140
 const scale=avatar?1+.032*u:n===8?lerp(1.16,1.01,u):1.12+.025*u
 const file=avatar?(avatar.prefix?avatar.prefix+(f-s.from)+'.jpg':null):photo?.src
 return <AbsoluteFill style={{background:navy,color:paper,fontFamily:'Arial',overflow:'hidden'}}>
 {n===3?<Education t={t}/>:<>
 {file&&<Img src={staticFile(file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}}/>}
 <AbsoluteFill style={{background:avatar?'linear-gradient(transparent 44%,#08182adc 65%,#08182ac9)':'linear-gradient(#06162aeb,#091e35e8 35%,transparent 53%,#0616280d 63%,#071829bb 100%)'}}/>
 <Heading n={n} t={t}/></>}
 <Subtitles time={time} cue={plan.cues.find(c=>time>=c.start&&time<c.end)}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Reel" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800}/>)

