import React from 'react'
import {registerRoot,Composition,AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion'
import {lerp,spring,smoothstep} from '../vendor/explainer-video/motion.js'
const navy='#112844',gold='#ffca80',paper='#fff6e8',mint='#a6daca'
const serif={fontFamily:'Georgia',fontStyle:'italic',fontWeight:700,color:gold}
const copy={
1:['PILIHAN 2027','Deposito atau','P2P lending?'],
2:['UANG MENGANGGUR','Ke mana dana','akan dialokasikan?'],
3:['OJK  /  OKTOBER 2026','TWP90 P2P lending','5,93%'],
4:['DEPOSITO  /  P2P','Dua pilihan,','dua profil risiko'],
6:['TULIS DI KOMENTAR','Tim deposito','atau tim P2P?']}
function Heading({n,t}){
 const [tag,a,b]=copy[n],av=[1,4,6].includes(n),p=spring(t+.08)
 return <div style={{position:'absolute',top:av?1032:173,left:72,right:90,transform:'translateY('+(1-p)*65+'px)',opacity:Math.min(1,p),textShadow:'0 3px 14px #00142c88',fontWeight:700}}>
 <div style={{display:'inline-block',background:n===3?'#ffb68c':gold,color:navy,fontSize:32,letterSpacing:2,padding:'13px 22px',borderRadius:10,textShadow:'none'}}>{tag}</div>
 <div style={{fontSize:86,marginTop:22,letterSpacing:-2}}>{a}</div>
 <div style={{...serif,fontSize:n===3?152:81,lineHeight:1.15,transform:'translateX('+45*(1-spring(t-.08))+'px)'}}>{n===3?(5.93*smoothstep(.25,2.6,t)).toFixed(2).replace('.',',')+'%':b}</div>
 {n===3&&<div style={{display:'inline-block',fontSize:41,background:'#102742ed',padding:'16px 25px',borderRadius:17}}>Pendanaan macet lebih dari 90 hari</div>}
 </div>
}
const orange='#ffb688'
const panel={borderRadius:32,padding:'35px 40px',background:'#0b2039e8',border:'2px solid #ffffff42',marginTop:26}
const pop=(t,s=0)=>({opacity:smoothstep(s,s+.32,t),transform:'translateY('+50*(1-spring(t-s))+'px)'})
function Title({tag,kids}){
 return <><div style={{fontSize:33,letterSpacing:4,color:mint,marginBottom:30}}>{tag}</div>
 <div style={{...serif,fontSize:83,lineHeight:1.12,marginBottom:44}}>{kids}</div></>
}
function Deposit({t}){
 return <><Title tag="01   /   DEPOSITO RUPIAH" kids="Tim deposito"/>
 <div style={{fontSize:45}}>Tingkat bunga penjaminan LPS</div>
 <div style={{fontSize:36,fontWeight:400,marginTop:13,marginBottom:36}}>1 Desember 2026 – 31 Januari 2027</div>
 {['Bank umum','BPR'].map((k,i)=><div key={k} style={{...panel,...pop(t,i?4.12:1.43),display:'flex',alignItems:'center',justifyContent:'space-between',background:i?paper:mint,color:navy,fontSize:55}}>{k}<span style={{fontSize:83}}>{i?'6,5%':'4,25%'}</span></div>)}
 <div style={{...panel,...pop(t,5.43),display:'flex',alignItems:'center',gap:28,textAlign:'left'}}>
 <svg width="155" height="180" viewBox="0 0 155 180"><path d="M77 8L144 33V85Q144 135 77 170Q11 135 11 85V33Z" fill="#264966" stroke={gold} strokeWidth="8"/><path d="M40 85l24 24 50-54" stroke={mint} fill="none" strokeWidth="12" strokeLinecap="round"/></svg>
 <div><div style={{color:gold,fontSize:59}}>Hingga Rp2 miliar</div><div style={{fontSize:40,marginTop:14}}>per nasabah per bank</div><div style={{fontSize:38,marginTop:8,fontWeight:400}}>jika memenuhi syarat 3T</div></div></div>
 </>
}
function Risk({t}){
 const q=smoothstep(1.7,4.5,t)
 return <><Title tag="01   /   P2P LENDING" kids="Tim P2P"/>
 <div style={{fontSize:52}}>Mengejar bunga dua digit</div>
 <div style={{...panel,paddingTop:50}}>
 <svg width="774" height="383" viewBox="0 0 774 383">
 {[mint,gold,orange].map((c,i)=><path key={c} d="M87 326A300 300 0 0 1 687 326" fill="none" stroke={c} strokeWidth="48" pathLength="300" strokeDasharray="97 300" strokeDashoffset={-i*101}/>)}
 <g transform={'rotate('+(-72+129*q)+' 387 326)'}><path d="M365 326L387 71 409 326Z" fill={paper}/></g>
 <circle cx="387" cy="326" r="33" fill={gold}/></svg>
 <div style={{fontSize:39,letterSpacing:3,color:orange}}>RISIKO GAGAL BAYAR</div></div>
 <div style={{...pop(t,3.7),background:orange,color:navy,fontSize:58,borderRadius:23,marginTop:35,padding:28}}>Tanpa jaminan LPS</div>
 <div style={{...pop(t,4.25),fontSize:37,marginTop:26}}>TWP90 industri 5,93% • Oktober 2026</div></>
}
function Split({t}){
 return <><Title tag="02   /   ALOKASI DANA" kids="Pisahkan dananya"/>
 <div style={{fontSize:44}}>Sesuaikan dengan kebutuhan</div>
 <div style={{display:'flex',height:55,borderRadius:50,overflow:'hidden',background:'#11233e',margin:'59px 0 20px'}}>
 <div style={{width:72*smoothstep(.5,2.2,t)+'%',background:mint}}/><div style={{width:28*smoothstep(3.7,5,t)+'%',background:orange}}/></div>
 <div style={{fontSize:32,fontWeight:400}}>Ilustrasi pembagian dana</div>
 {[['Kas inti','Deposito','Cek syarat penjaminan LPS'],['Uang dingin','Risiko lebih tinggi','Gunakan dana yang siap hilang']].map(([a,b,c],i)=><div key={i} style={{...panel,...pop(t,i?4.05:1.55),textAlign:'left',borderLeft:'13px solid '+(i?orange:mint)}}>
 <div style={{fontSize:40,color:i?orange:mint}}>{a}</div><div style={{fontSize:62,margin:'12px 0'}}>{b}</div><div style={{fontSize:39,fontWeight:400}}>{c}</div></div>)}</>
}
function Radar({t}){
 return <><Title tag="03   /   CEK RISIKO" kids="Bunga tinggi?"/>
 <svg width="660" height="600" viewBox="-330 -300 660 600">
 {[85,175,265].map(r=><circle key={r} r={r} fill="none" stroke="#ffca8088" strokeWidth="4"/>)}
 <path d="M-290 0H290M0 -290V290" stroke="#ffca8066" strokeWidth="4"/>
 <g transform={'rotate('+t*112+')'}><path d="M0 0L0 -265A265 265 0 0 1 230 -132Z" fill="#ffca8038"/><path d="M0 0L230 -132" stroke={gold} strokeWidth="8"/></g>
 <circle cx="132" cy="-100" r={26+9*Math.sin(t*7)} fill={orange}/>
 <circle r="80" fill={orange}/><text y="42" fontSize="115" textAnchor="middle" fill={navy}>!</text></svg>
 <div style={{...pop(t,1),fontSize:66,color:paper}}>Pahami risiko<br/><span style={{color:orange}}>gagal bayar</span></div></>
}
function Check({t}){
 return <><Title tag="03   /   SEBELUM MENARUH DANA" kids="Cek dua hal ini"/>
 {[['P2P lending','Pastikan penyelenggara berizin OJK.'],['Deposito','Cek batas bunga dan syarat penjaminan LPS.']].map(([a,b],i)=><div key={i} style={{...panel,...pop(t,i?1.75:0),background:i?paper:mint,color:navy,display:'flex',alignItems:'center',gap:30,textAlign:'left',padding:'46px 37px'}}>
 <div style={{fontSize:78,transform:'scale('+spring(t-i*1.75-.2)+')'}}>✓</div>
 <div><div style={{fontSize:58,marginBottom:16}}>{a}</div><div style={{fontSize:46,lineHeight:1.23,fontWeight:400}}>{b}</div></div></div>)}
 <div style={{...pop(t,3.2),fontSize:42,marginTop:44}}>Cek langsung di OJK dan LPS</div></>
}
function Fees({t}){
 const starts=[0,8,14.5,22,27],bg=['#486558','#774c35','#334793','#804126','#3e6b63']

 return <AbsoluteFill style={{background:navy,fontWeight:700,textAlign:'center'}}>
 {bg.map((c,i)=><AbsoluteFill key={c} style={{opacity:smoothstep(starts[i]-.4,starts[i]+.4,t),background:'radial-gradient(ellipse at 68% 20%,'+c+',#112844 75%)'}}/>)}
 <AbsoluteFill style={{backgroundImage:'radial-gradient(#ffffff19 2px,transparent 2px)',backgroundSize:'54px 54px',backgroundPosition:t*3+'px '+t*4+'px'}}/>
 {[Deposit,Risk,Split,Radar,Check].map((Comp,i)=>{
 const u=t-starts[i],v=starts[i+1]??33
 if(u<-.26||t>v+.26)return null
 const p=smoothstep(-.26,.26,u),end=smoothstep(v-.26,v+.26,t)
 return <div key={i} style={{position:'absolute',left:80,right:95,top:215,opacity:p*(1-end),transform:'translateX('+(1-p-end)*640+'px) scale('+(1+.025*smoothstep(0,5,u))+')'}}><Comp t={u}/></div>
 })}
 <div style={{position:'absolute',left:85,right:100,top:1355,display:'flex',gap:12}}>{starts.map((a,i)=><div key={a} style={{flex:1,height:8,borderRadius:6,background:'#ffffff30'}}><div style={{height:8,borderRadius:6,background:gold,width:100*Math.min(1,Math.max(0,(t-a)/((starts[i+1]??32)-a)))+'%'}}/></div>)}</div>
 </AbsoluteFill>
}

function Subtitles({cue,time}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={1:[0,2,4],2:[0,2,5],3:[0,2,4,6,8],4:[0,2,4],5:[0,3,6],6:[0,3,5,8],7:[0,3,5,7,9],8:[0,2,4,6,8,10],9:[0,3,5,7],10:[0,2,4,6,8],11:[0,2,4],13:[0,3,5],14:[0,3,6],15:[0,2,4],16:[0,3,6],17:[0,2,4],18:[0,3,6],19:[0,2,4,6,8]}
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
 const x=({2:1,}[n]||0)*(0.5-u)*98,y=({3:1}[n]||0)*(0.5-u)*140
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

