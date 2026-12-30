import React from 'react'
import {AbsoluteFill,Img,Sequence,staticFile,useCurrentFrame} from 'remotion'
const navy='#1F3552',cream='#F2DEC4',gold='#D99B52',sage='#6B7A5A',pale='#c9dfba'
const ease=t=>1-(1-Math.min(1,Math.max(0,t)))**3
const reveal=(f,d=0)=>({opacity:ease((f-d)/14),transform:'translateY('+(1-ease((f-d)/22))*38+'px)'})
const tag={fontSize:32,letterSpacing:2.5,color:'#ffcc86',fontWeight:700,textTransform:'uppercase'}
const headline={fontWeight:800,fontSize:76,lineHeight:1.07,letterSpacing:-2,marginTop:16,textWrap:'balance'}
const small={fontSize:42,lineHeight:1.22,marginTop:18,color:cream}
const data=(n,f)=>(n*ease(f/34)).toFixed(1).replace('.',',')
function Amount({n,f}){
 return <div style={{...headline,fontSize:104,letterSpacing:-4,whiteSpace:'nowrap'}}>Rp{data(n,f)} <span style={{fontSize:61,letterSpacing:-1,color:cream}}>triliun</span></div>
}
function Chain({f}){
 return <AbsoluteFill style={{background:navy,color:cream,padding:'215px 115px 0 82px'}}>
 <div style={tag}>APBN　 /　 Subsidi energi</div>
 <div style={{...headline,fontSize:85,...reveal(f)}}>Siapa menutup selisih harga?</div>
 {['Pajak masuk ke kas negara','Negara menanggung sebagian biaya energi','Daya beli masyarakat lebih terjaga'].map((t,j)=>{
 const d=[28,101,224][j],p=ease((f-d)/24)
 return <div key={t} style={{marginTop:j?96:65,position:'relative',opacity:p,transform:'translateX('+(-65*(1-p))+'px)'}}>
 {j>0&&<svg width="100" height="96" style={{position:'absolute',top:-96,left:60}}><path d="M40 7 V78 M20 56 L40 78 L60 56" fill="none" stroke={gold} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/></svg>}
 <div style={{height:223,background:j===2?sage:cream,color:j===2?'white':navy,borderRadius:28,display:'flex',alignItems:'center',padding:'0 38px',gap:35}}>
 <strong style={{fontSize:76,letterSpacing:-4,color:j===2?cream:'#8a5a27'}}>0{j+1}</strong>
 <div style={{fontWeight:700,fontSize:52,lineHeight:1.12}}>{t}</div></div></div>
 })}
 </AbsoluteFill>
}
function Chart({i,f}){
 if(i===1)return <><div style={tag}>Bensin bersubsidi dan gas melon</div><div style={headline}>Siapa yang ikut bayar?</div></>
 if(i===2)return <><div style={tag}>Hingga 30 November 2026</div><Amount n={475.3} f={f}/><div style={small}>Subsidi dan kompensasi</div></>
 if(i===3)return <><div style={tag}>Realisasi terhadap pagu APBN</div><div style={{...headline,fontSize:105}}>{data(106.3,f)}%</div>
 <div style={{background:'#ffffff25',height:38,marginTop:37,borderRadius:10,position:'relative'}}><div style={{width:94.91*ease(f/34)+'%',background:'linear-gradient(90deg,#adcca2 94%,#ffc66a 94%)',height:'100%',borderRadius:10}}/><div style={{position:'absolute',top:-13,left:'89.29%',height:64,borderLeft:'5px solid white'}}/></div>
 <div style={{...small,textAlign:'right',marginRight:14}}>Pagu awal 100%</div></>
 if(i===4)return <><div style={tag}>Kenaikan volume</div>
 {['BBM bersubsidi','LPG 3 kg'].map((s,j)=><div key={s} style={{marginTop:32,fontWeight:700,fontSize:45}}><div style={{display:'flex',justifyContent:'space-between'}}>{s}<span style={{color:j?pale:cream}}>{j?'+2,2%':'+9,5%'}</span></div><div style={{height:25,borderRadius:9,background:j?pale:gold,width:(j?22:95)*ease((f-j*26)/34)+'%',marginTop:12}}/></div>)}
 <div style={{...small,fontSize:33}}>Jan–Nov 2026 dibanding Jan–Nov 2025</div></>
 if(i===6||i===7)return <><div style={tag}>{i===6?'Subsidi':'Kompensasi listrik dan BBM'}</div><Amount f={f} n={i===6?295.9:179.4}/>
 <div style={{display:'flex',gap:9,height:42,marginTop:29}}>{[62.25,37.75].map((x,j)=><div key={j} style={{width:x*ease(f/27)+'%',background:j===i-6?gold:'#ffffff42',borderRadius:7}}/>)}</div>
 <div style={{...small,fontSize:38}}>{i===6?'62%':'38%'} dari total pembayaran</div></>
 if(i===8)return <><div style={tag}>Jika belanja subsidi naik</div>
 <svg width="100%" viewBox="0 0 800 210">
 <path d="M400 70 L370 188 H430 Z" fill={cream}/>
 <g transform={'rotate('+(-5*ease(f/35))+' 400 70)'} stroke={gold} strokeWidth="9" fill="none" strokeLinecap="round">
 <path d="M140 70 H660"/>{[140,660].map((x,j)=><g key={j} transform={'rotate('+(5*ease(f/35))+' '+x+' 70)'}><path d={'M'+(x-74)+' 142 l74 -72 74 72'} strokeWidth="5"/><path d={'M'+(x-85)+' 142 q85 69 170 0Z'} fill={j?pale:cream} stroke="none"/></g>)}</g>
 </svg><div style={{display:'flex',justifyContent:'space-between',fontSize:35,color:cream,fontWeight:700}}><span>Subsidi</span><span>Pendidikan & kesehatan</span></div>
 <div style={{...headline,fontSize:49}}>Ruang belanja lain bisa menyempit</div></>
 return <><div style={tag}>Makin paham APBN</div><div style={{...headline,fontSize:67}}>Simpan video ini untuk ditonton lagi</div></>
}
function Scene({plan,scene:s,Info,Diagram}){
 const f=useCurrentFrame(),i=+s.id,t=f/s.durationInFrames
 if(s.mode.startsWith('Full Motion'))return <Diagram f={f}/>
 const photo=plan.layers.find(l=>l.src&&l.start===s.start),av=plan.avatarClips.find(c=>c.from===s.from)
 const motion=plan.id==='2026-12-22-02-paylater-kpr'&&i>=7?i-1:i
 const [zoom,x,y]={2:[1.1,4-8*t,0],3:[1.09,0,6*t-3],4:[1.1,8*t-4,0],6:[1.1,3-6*t,3-6*t],7:[1.1-.1*t,0,0],8:[1+.09*t,0,0]}[av?0:motion]||[1+.03*t,0,0]
 const src=av?(plan.production?av.prefix+f+'.jpg':plan.portrait||'sari.jpg'):photo.src
 return <AbsoluteFill style={{overflow:'hidden'}}>
 <Img src={staticFile(src)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'scale('+zoom+') translate('+x+'%,'+y+'%)'}}/>
 <AbsoluteFill style={{background:'linear-gradient(#081c352b,transparent 48%,#04152525 60%,#07192bed 91%)'}}/>
 <div style={{position:'absolute',top:av?1095:206,left:74,right:112,padding:'38px 45px',background:'#142c49f5',borderRadius:32,borderTop:'7px solid '+gold,boxShadow:'0 15px 46px #0002',...reveal(f,1)}}>
 <Info i={i} f={f}/>
 </div>
 </AbsoluteFill>
}
export function EditorialReel({plan,Info=Chart,Diagram=Chain}){
 const t=useCurrentFrame()/30
 const caption=(plan.displayCues||plan.cues).find(c=>t>=c.start&&t<c.end)?.text
 return <AbsoluteFill style={{background:navy,fontFamily:'Arial',color:'white'}}>
 {plan.scenes.map(s=><Sequence key={s.id} from={s.from} durationInFrames={s.durationInFrames}><Scene plan={plan} scene={s} Info={Info} Diagram={Diagram}/></Sequence>)}
 <div style={{position:'absolute',left:70,right:109,top:1450,height:165,display:'flex',justifyContent:'center',alignItems:'center'}}>
 {caption&&<div style={{fontSize:57,fontWeight:700,lineHeight:1.13,textAlign:'center',textWrap:'balance',textShadow:'0 2px 9px #000',padding:'12px 23px',borderRadius:18,background:'#081625a8'}}>{caption}</div>}
 </div>
 <div style={{position:'absolute',left:85,right:120,top:1655,height:6,background:'#ffffff55'}}><div style={{height:6,background:gold,width:100*t/60+'%'}}/></div>
 </AbsoluteFill>
}
