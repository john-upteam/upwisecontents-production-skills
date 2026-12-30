import React from 'react'
import {AbsoluteFill,Img,Sequence,staticFile,useCurrentFrame} from 'remotion'
const gold='#ffcf7b',mint='#88ebce',navy='#071d2e'
const ease=x=>1-(1-Math.max(0,Math.min(1,x)))**3
const label={fontSize:31,fontWeight:700,letterSpacing:3,color:gold,textTransform:'uppercase'}
const panel={position:'absolute',left:70,right:108,borderRadius:34,background:'#061e30ef',padding:'38px 44px',boxShadow:'0 15px 45px #00101d35'}
const rise=(f,d=0)=>({opacity:ease((f-d)/17),transform:'translateY('+42*(1-ease((f-d)/20))+'px)'})
function Frame({plan,s}){
 const f=useCurrentFrame(),i=+s.id,u=f/s.durationInFrames
 const photo=plan.layers.find(l=>l.src&&l.start===s.start),av=plan.avatarClips.find(c=>c.from===s.from)
 const move={2:[1.1,4-8*u,0],3:[1.1,0,4*u-2],4:[1.1,8*u-4,0],6:[1.1,3-6*u,3-6*u],7:[1.1-.1*u,0,0],8:[1+.1*u,0,0]}[i]||[1+.03*u,0,0]
 const media={width:'100%',height:'100%',objectFit:'cover',transform:'scale('+move[0]+') translate('+move[1]+'%,'+move[2]+'%)'}
 const [tag,big,note]=({
 1:['Simpanan di bawah Rp100 juta','6,86%','Pertumbuhan Oktober 2026 • LPS'],
 2:['Simpanan di bawah Rp100 juta','Pertumbuhan 2026',''],
 3:['Dana siap pakai','Berapa yang perlu disimpan di tabungan?',''],
 4:['Inflasi tahunan   /   November 2026','3,01%','Daya beli uang berkurang'],
 6:['BI-Rate   /   Desember 2026',(6+.25*ease((f-9)/27)).toFixed(2).replace('.',',')+'%','Suku bunga acuan Bank Indonesia'],
 7:['Penjaminan LPS   /   Bank umum','4,25%','Batas bunga simpanan rupiah'],
 8:['Jaminan LPS   /   Syarat 3T','Maks. Rp2 miliar','Per nasabah per bank'],
 9:['Sebelum buka deposito','Cek bunga dan tenor','Kapan dananya akan dipakai?']
 })[i]||[]
 return <AbsoluteFill style={{overflow:'hidden'}}>
 {photo&&<Img style={media} src={staticFile(photo.src)}/>}
 {av&&<Img style={media} src={staticFile(plan.production?av.prefix+f+'.jpg':'sari.jpg')}/>}
 <AbsoluteFill style={{background:'linear-gradient(#05142399,transparent 28%,transparent 53%,#051423ee 86%)'}}/>
 <div style={{position:'absolute',top:146,right:110,...label,color:'white'}}>WEALTH　/　0{i}</div>
 {i===5&&<AbsoluteFill style={{background:'#1F3552',top:215}}/>}
 {i===5?<div style={{position:'absolute',top:310,left:76,right:110,color:'#F2DEC4'}}>
 <div style={label}>Mengatur saldo</div><div style={{fontSize:89,fontWeight:800,marginTop:24,lineHeight:1.08}}>Dua kantong,<br/>dua kebutuhan.</div>
 <svg width="115" height="738" style={{position:'absolute',left:0,top:300}}><path d="M110 648 H32 V162 H95 M69 136 L95 162 69 188" fill="none" stroke="#D99B52" strokeWidth="9" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease((f-188)/51)}/></svg>
 {['Deposito','Tabungan'].map((name,k)=>{const j=1-k;return <div key={name} style={{...rise(f,j?215:90),marginTop:50,marginLeft:110,borderRadius:38,padding:44,background:j?'#dce5cd':'#F2DEC4',color:navy,borderLeft:j?'18px solid #6B7A5A':'18px solid #D99B52'}}>
 <div style={{...label,color:navy}}>0{j+1}　/　{j?'Dana berjangka':'Dana darurat'}</div>
 <div style={{fontSize:82,fontWeight:800,margin:'24px 0'}}>{name}</div>
 <div style={{fontSize:40}}>{j?'Pilih tenor sesuai kebutuhan.':'Mudah diambil saat dibutuhkan.'}</div></div>})}
 </div>:<div style={{...panel,top:av?1080:246,...rise(f,3),borderLeft:'8px solid '+gold}}>
 {i===8&&<svg width="124" height="144" viewBox="0 0 100 116" style={{position:'absolute',right:34,top:45}} fill="none" stroke={mint} strokeWidth="6" strokeLinecap="round"><path d="M50 5 L91 21 V52 Q90 88 50 110 Q10 88 9 52 V21 Z" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease(f/31)}/><path d="M29 55 L44 70 L72 39" pathLength="1" strokeDasharray="1" strokeDashoffset={1-ease((f-16)/15)}/></svg>}
 {i===3&&<svg width="140" height="134" viewBox="0 0 140 134" style={{float:'right',marginLeft:20}}><path d="M14 24 L29 118 H111 L126 24" fill="none" stroke={mint} strokeWidth="7" strokeLinejoin="round"/><path d="M32 112 H108 L118 42 H22 Z" fill={gold} style={{transformOrigin:'70px 112px',transform:'scaleY('+ease((f-7)/50)+')'}}/></svg>}
 <div style={{...label,color:i===4?'#ffae87':gold}}>{tag}</div>
 <div style={{fontSize:big.endsWith('%')?130:i===3?64:69,fontWeight:800,lineHeight:1.09,letterSpacing:-2,marginTop:16,color:big.endsWith('%')?mint:'white'}}>{big}</div>
 {note&&<div style={{fontSize:42,lineHeight:1.17,marginTop:14}}>{note}</div>}
 {i===2&&['Januari','Oktober'].map((m,j)=><div key={m} style={{marginTop:32,fontSize:43,display:'flex',alignItems:'center'}}><span style={{width:180}}>{m}</span><div style={{height:45,width:(j?410:213)*ease((f-10-j*20)/34),borderRadius:8,background:j?mint:gold}}/><b style={{marginLeft:22}}>{j?'6,86%':'3,57%'}</b></div>)}
 {i===7&&<div style={{fontSize:34,marginTop:20,color:mint}}>1 Des 2026 – 31 Jan 2027</div>}
 {i===8&&<div style={{fontSize:35,marginTop:22,lineHeight:1.42,color:mint}}>✓ Tercatat di pembukuan bank<br/>✓ Bunga tidak melebihi batas LPS<br/>✓ Tidak merugikan bank</div>}
 </div>}
 </AbsoluteFill>
}
export function Deposit({plan}){
 const f=useCurrentFrame(),t=f/30
 const sub=plan.displayCues?.find(x=>t>=x.start&&t<x.end)?.text||''
 return <AbsoluteFill style={{background:'radial-gradient(circle at 100% 45%,#134958,'+navy+' 72%)',color:'white',fontFamily:'Arial'}}>
 {plan.scenes.map(s=><Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames}><Frame plan={plan} s={s}/></Sequence>)}
 <div style={{position:'absolute',top:1480,left:68,right:105,textAlign:'center',fontSize:60,lineHeight:1.14,fontWeight:700,textShadow:'0 3px 8px black',textWrap:'balance'}}>{sub}</div>
 <div style={{position:'absolute',top:1650,left:80,width:880,height:6,background:'#ffffff44'}}><div style={{width:100*t/60+'%',height:6,background:mint}}/></div>
 </AbsoluteFill>
}
