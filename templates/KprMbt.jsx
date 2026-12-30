import React from 'react'
import {registerRoot,Composition,AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion'
import {lerp,spring,smoothstep} from '../vendor/explainer-video/motion.js'
const navy='#112844',gold='#ffca80',paper='#fff6e8',mint='#a6daca'
const serif={fontFamily:'Georgia',fontStyle:'italic',fontWeight:700,color:gold}
const copy={
1:['RANCANGAN KPR MBT 2027','KPR 6% untuk','rumah tapak?'],
2:['KEMENTERIAN PKP & BP TAPERA','KPR untuk','kelas menengah'],
3:['USULAN BATAS PENGHASILAN','Maksimal per bulan',''],
4:['RENCANA 2027','Kuota 50 ribu unit','belum final'],
6:['TULIS DI KOMENTAR','Tim KPR 6%','atau ngekos?']}
const pop=(t,s=0)=>({opacity:smoothstep(s,s+.29,t),transform:'translateY('+55*(1-spring(t-s))+'px)'})
function Heading({n,t}){
 const [tag,a,b]=copy[n],av=n===1||n===6,p=spring(t+.08)
 return <div style={{position:'absolute',top:n===1?951:av?1098:166,left:70,right:88,transform:'translateY('+(1-p)*66+'px)',opacity:Math.min(1,p),textShadow:'0 3px 14px #00142c88',fontWeight:700}}>
 <div style={{display:'inline-block',background:n===4?'#ffc992':gold,color:navy,fontSize:31,letterSpacing:2,padding:'12px 22px',borderRadius:10,textShadow:'none'}}>{tag}</div>
 <div style={{fontSize:n===3?76:84,marginTop:21,letterSpacing:-2}}>{a}</div>
 <div style={{...serif,fontSize:81,lineHeight:1.12,transform:'translateX('+45*(1-spring(t-.08))+'px)'}}>{b}</div>
 {n===2&&<div style={{...pop(t,.7),fontSize:42,color:mint,marginTop:26}}>Skema masih dibahas</div>}
 {n===3&&['Lajang','Gabungan pasangan'].map((v,i)=><div key={v} style={{...pop(t,i?3.85:.7),display:'flex',alignItems:'center',justifyContent:'space-between',background:i?paper:mint,color:navy,padding:'22px 29px',fontSize:43,borderRadius:21,marginTop:22,textShadow:'none'}}>{v}<span style={{fontSize:56}}>Rp{20+i*5} juta</span></div>)}
 {n===4&&<div style={{...pop(t,1.3),fontSize:42,marginTop:30,background:'#112844ed',borderLeft:'10px solid '+mint,padding:'23px 28px'}}>Usulan plafon pembiayaan<div style={{color:gold,fontSize:61}}>hingga Rp1 miliar</div></div>}
 </div>
}
const card={borderRadius:28,padding:'31px 34px',background:'#0b2039e8',border:'2px solid #ffffff42',marginTop:25}
function Icon({n,u}){
 const path=['M12 81L94 15 176 81M34 66V162H154V66M78 162V103H111V162','M20 57H168V153H20ZM64 57V30H124V57M20 99H168M85 91H103V111H85Z','M94 12A82 82 0 1 0 94 176A82 82 0 1 0 94 12M56 132L78 78 132 56 110 110Z'][n]
 return <svg width="190" height="190" viewBox="0 0 190 190"><path d={path} fill="none" stroke={gold} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-smoothstep(-.1,.86,u)}/></svg>
}
function Section({n,u}){
 const title=['Tim KPR','Tim sewa','Siap ambil KPR?'][n]
 const subtitles=['RANCANGAN 2027  /  RUMAH TAPAK','SEWA  /  NGEKOS','SEBELUM AKAD'][n]
 const rows=[
 [['Bunga tetap','6%',1.7],['Tenor','Hingga 30 tahun',7.7]],
 [['Mobilitas','Lebih mudah pindah',1.45],['Cicilan KPR','Tidak ada',3.4],['Pilihan kas','Deposito atau emas',5.5]],
 [['Lokasi kerja','Stabil',1.24],['Total cicilan','Maks. 30% gaji',4.2],['Dana darurat','Tetap utuh',7.32]]
 ][n]
 return <><div style={{fontSize:34,letterSpacing:3,color:mint,marginBottom:22}}>{subtitles}</div>
 <Icon n={n} u={u}/>
 <div style={{...serif,fontSize:87,margin:'10px 0 32px'}}>{title}</div>
 {rows.map(([k,v,s],i)=><div key={i} style={{...card,...pop(u,s),background:i%2?paper:mint,color:navy,textAlign:'left',display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:41}}>
 <div>{n===2?'✓  ':''}{k}</div><div style={{fontSize:n===1?47:54,letterSpacing:-1}}>{v}</div></div>)}
 {n===0&&<div style={{...card,...pop(u,3.25),borderLeft:'10px solid '+gold,textAlign:'left',fontSize:44,lineHeight:1.28}}>
 <div style={{color:gold,marginBottom:12,fontSize:35,letterSpacing:2}}>BELUM DIKONFIRMASI PKP</div>
 DP 1% dan masa bunga tetap 15 tahun belum tercantum dalam rilis.</div>}
 {n===1&&<div style={{...pop(u,6.5),fontSize:40,marginTop:34,lineHeight:1.35}}>Penjaminan deposito mengikuti<br/>syarat dan batas LPS.</div>}
 {n===2&&<div style={{...pop(u,4.52),fontSize:38,marginTop:33}}>Patokan anggaran pribadi</div>}
 </>
}
function Fees({t}){
 const starts=[0,11,21],colors=['#416556','#785132','#304f80']
 return <AbsoluteFill style={{background:navy,fontWeight:700,textAlign:'center'}}>
 {colors.map((c,i)=><AbsoluteFill key={c} style={{opacity:smoothstep(starts[i]-.4,starts[i]+.4,t),background:'radial-gradient(ellipse at 68% 20%,'+c+',#112844 75%)'}}/>)}
 <AbsoluteFill style={{backgroundImage:'radial-gradient(#ffffff19 2px,transparent 2px)',backgroundSize:'54px 54px',backgroundPosition:t*3+'px '+t*4+'px'}}/>
 {starts.map((a,i)=>{
 const u=t-a,v=starts[i+1]??33
 if(u<-.25||t>v+.25)return null
 const p=smoothstep(-.25,.25,u),end=smoothstep(v-.25,v+.25,t)
 return <div key={i} style={{position:'absolute',left:80,right:95,top:188,opacity:p*(1-end),transform:'translateX('+(1-p-end)*620+'px) scale('+(1+.024*smoothstep(0,5,u))+')'}}><Section n={i} u={u}/></div>
 })}
 <div style={{position:'absolute',left:85,right:100,top:1364,display:'flex',gap:14}}>{starts.map((a,i)=><div key={a} style={{flex:1,height:8,borderRadius:6,background:'#ffffff30'}}><div style={{height:8,borderRadius:6,background:gold,width:100*Math.min(1,Math.max(0,(t-a)/((starts[i+1]??32)-a)))+'%'}}/></div>)}</div>
 </AbsoluteFill>
}

function Subtitles({cue,time}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={1:[0,2,4,6],3:[0,2,4,6,8],4:[0,2,4],5:[0,2,4,6,8],6:[0,3,5],7:[0,2,5],8:[0,2,5],9:[0,2,4],10:[0,2,4,6,8,10],11:[0,3,6,9],12:[0,2,4,6,8,10],13:[0,3,6,8],15:[0,2,4],16:[0,2,5],17:[0,3,5,7],18:[0,2,4,7,9]}
 const boundary=k=>groups[cue.id]?.[k]??Math.round(k*words.length/count)
 let k=0
 while(k+1<(groups[cue.id]?.length-1||count)&&time>=cue.starts[boundary(k+1)])k++
 const first=boundary(k),group=words.slice(first,boundary(k+1)),active=cue.starts.findLastIndex(t=>time>=t)
 return <div style={{position:'absolute',top:time<5?1294:1472,left:65,right:96,textAlign:'center'}}><div style={{display:'inline-block',padding:'13px 28px 17px',borderRadius:20,background:'#081828e8',fontSize:Math.min(61,1420/group.join(' ').length),fontWeight:700,whiteSpace:'nowrap'}}>
 {group.map((w,i)=><span key={i} style={{color:active===i+first?gold:'white'}}>{i?' ':''}{w}</span>)}</div></div>
}
function Film({plan}){
 const f=useCurrentFrame(),time=f/30,s=plan.scenes.find(v=>time>=v.start&&time<v.end)
 const n=Number(s.id),t=time-s.start,u=t/(s.end-s.start)
 const avatar=plan.avatarClips.find(v=>v.id===s.id),photo=plan.layers.find(v=>v.src&&v.start===s.start)
 const x=({2:1,4:-1}[n]||0)*(0.5-u)*98,y=({3:1}[n]||0)*(0.5-u)*140
 const scale=avatar?1:1.12+.025*u
 const file=avatar?(avatar.prefix?avatar.prefix+(f-s.from)+'.jpg':null):photo?.src
 return <AbsoluteFill style={{background:navy,color:paper,fontFamily:'Arial',overflow:'hidden'}}>
 {n===5?<Fees t={t}/>:<>
 {file&&<Img src={staticFile(file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}}/>}
 <AbsoluteFill style={{background:n===1?'linear-gradient(transparent 40%,#08182aab 51%,#08182ab0 65%,transparent 75%)':avatar?'linear-gradient(transparent 49%,#08182adb 66%,#08182a77)':'linear-gradient(#06162aeb,#091e35e8 35%,transparent 53%,#0616280d 63%,#071829bb 100%)'}}/>
 <Heading n={n} t={t}/></>}
 <Subtitles time={time} cue={plan.cues.find(c=>time>=c.start&&time<c.end)}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Reel" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800}/>)

