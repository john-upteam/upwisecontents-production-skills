import React from 'react'
import {registerRoot,Composition,AbsoluteFill,Img,staticFile,useCurrentFrame} from 'remotion'
import {lerp,spring,smoothstep} from '../vendor/explainer-video/motion.js'
const navy='#112844',gold='#ffca80',paper='#fff6e8',mint='#a6daca'
const serif={fontFamily:'Georgia',fontStyle:'italic',fontWeight:700,color:gold}
const copy={
1:['PESANGON & JHT','Berapa potongan','pajaknya?'],
2:['PP 68 TAHUN 2009','PPh 21 final','jika dibayar sekaligus'],
3:['SIAPA YANG MEMOTONG?','Pihak pembayar','pesangon atau JHT'],
5:['SETELAH DANA CAIR','Simpan bukti potong','dari Coretax'],
6:['DANA PENSIUN','Sisihkan dananya','untuk masa pensiun'],
7:['SIMPAN VIDEO INI','Cek dulu sebelum','dana cair!']}
function Heading({n,t}){
 const [tag,a,b]=copy[n],av=n===1||n===7,p=spring(t+.06)
 return <div style={{position:'absolute',top:av?1040:170,left:72,right:82,transform:'translateY('+(1-p)*70+'px)',opacity:Math.min(1,p),textShadow:'0 3px 14px #00142c88',fontWeight:700}}>
 <div style={{display:'inline-block',background:n===5?mint:gold,color:navy,fontSize:31,letterSpacing:2,padding:'12px 22px',borderRadius:10,textShadow:'none'}}>{tag}</div>
 <div style={{fontSize:n===5?78:84,marginTop:22,letterSpacing:-2}}>{a}</div>
 <div style={{...serif,fontSize:n===2?73:78,lineHeight:1.2,transform:'translateX('+45*(1-spring(t-.08))+'px)'}}>{b}</div>
 {n===3&&<div style={{background:'#0c223bf5',borderLeft:'10px solid '+mint,padding:'22px 28px',fontSize:43,lineHeight:1.3,marginTop:25}}>Untuk JHT, pemotongnya bisa berupa badan penyelenggara jaminan sosial.<div style={{fontSize:31,marginTop:10,color:mint}}>PP 68/2009 • Pasal 1 angka 9</div></div>}
 {n===5&&<div style={{opacity:smoothstep(2.3,3,t),fontSize:48,marginTop:32,display:'inline-block',background:mint,color:navy,borderRadius:15,padding:20,textShadow:'none'}}>✓ Laporkan di SPT Tahunan</div>}
 {n===6&&<div style={{display:'flex',alignItems:'end',gap:12,height:130,marginTop:18}}>{[0,1,2].map(i=><div key={i} style={{background:[mint,paper,gold][i],height:(42+i*40)*smoothstep(i*.55,i*.55+.8,t),width:148,borderRadius:10}}/>)}</div>}
 </div>
}
const fade=(start,t)=>({opacity:smoothstep(start,start+.3,t),transform:'translateY('+56*(1-spring(t-start))+'px)'})
function Tax({t}){
 const phase=smoothstep(14.2,15.15,t),jht=smoothstep(9.25,9.87,t),coin=smoothstep(16.6,21.9,t)
 const steps=[['Sampai Rp50 juta','0%',1.85],['> Rp50–100 juta','5%',4.08],['> Rp100–500 juta','15%',5.78],['Di atas Rp500 juta','25%',7.7]]
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 15% 8%,#2b487c,transparent 65%),#112844',fontWeight:700,textAlign:'center'}}>
 <AbsoluteFill style={{background:'radial-gradient(ellipse at 80% 20%,#794c31,transparent 65%),#152237',opacity:phase}}/>
 <AbsoluteFill style={{backgroundImage:'linear-gradient(#ffffff09 2px,transparent 2px),linear-gradient(90deg,#ffffff09 2px,transparent 2px)',backgroundSize:'82px 82px',backgroundPosition:t*4+'px '+t*6+'px'}}/>
 <div style={{position:'absolute',top:176,left:76,right:92,opacity:1-phase,transform:'translateY('+(-phase*800)+'px)'}}>
 <div style={{...fade(0,t),fontSize:34,color:mint,letterSpacing:4}}>PPh 21 FINAL  /  PP 68 TAHUN 2009</div>
 <div style={{...serif,fontSize:86,marginTop:30}}>Pesangon vs JHT</div>
 <div style={{...fade(.65,t),fontSize:41,marginTop:24}}>Tarif per lapisan penghasilan bruto</div>
 <div style={{marginTop:49,transform:'translateY('+(-88*jht)+'px) scale('+(1-.16*jht)+')'}}>
 <div style={{textAlign:'left',fontSize:37,letterSpacing:4,color:gold,marginBottom:20}}>PESANGON</div>
 {steps.map(([label,rate,start],i)=><div key={i} style={{...fade(start,t),marginLeft:i*32,marginBottom:16,background:[mint,paper,gold,'#ad6439'][i],color:i===3?paper:navy,borderRadius:23,display:'flex',padding:'22px 37px',alignItems:'center',justifyContent:'space-between',fontSize:53}}>
 <span>{label}</span><span style={{fontSize:71}}>{rate}</span></div>)}
 </div>
 <div style={{...fade(9.56,t),marginTop:-125,borderRadius:30,padding:'27px 38px',background:mint,color:navy}}>
 <div style={{fontSize:46,marginBottom:20}}>JHT SEKALIGUS</div>
 <div style={{display:'flex',justifyContent:'space-around',fontSize:36}}>{['Sampai Rp50 juta','Di atas Rp50 juta'].map((v,i)=><div key={i} style={fade(10+i*.45,t)}>{v}<div style={{fontSize:71}}>{i?5:0}%</div></div>)}</div>
 </div>
 </div>
 <div style={{position:'absolute',top:185,left:78,right:94,opacity:phase,transform:'translateY('+800*(1-phase)+'px)'}}>
 <div style={{fontSize:35,color:gold,letterSpacing:4}}>PESANGON DICICIL</div>
 <div style={{...serif,fontSize:79,marginTop:25,color:paper}}>Batas dua tahun<br/>kalender</div>
 <svg width="900" height="154">
 <path d="M135 82H765" stroke="#ffffff60" strokeWidth="10"/>
 <path d="M135 82H765" stroke={gold} strokeWidth="10" pathLength="1" strokeDasharray="1" strokeDashoffset={1-coin}/>
 <path d="M605 22V145" stroke="#ff9363" strokeDasharray="14 9" strokeWidth="9"/>
 {[135,450,765].map((x,i)=><circle key={i} cx={x} cy="82" r="15" fill={paper}/>)}
 <g transform={'translate('+(135+630*coin)+' 82)'}><circle r="52" fill={gold} stroke={paper} strokeWidth="6"/><text y="14" textAnchor="middle" fill={navy} fontSize="41">Rp</text></g></svg>
 <div style={{display:'flex',gap:18}}>{[1,2,3].map((j,i)=><div key={j} style={{...fade(15.3+i*.4,t),flex:1,borderRadius:24,background:i===2?'#ffc797':mint,color:navy,padding:'28px 0',fontSize:42}}>Tahun {j}<div style={{fontSize:38,marginTop:14}}>{i===2?'Nonfinal':'Final ✓'}</div></div>)}</div>
 <div style={{...fade(21.3,t),background:paper,color:navy,marginTop:57,padding:'43px 30px',borderRadius:30,fontSize:45}}>Sisa pembayaran mulai tahun ke-3
 <div style={{fontSize:66,marginTop:26,color:'#8b411f'}}>Tarif progresif</div><div style={{fontSize:50,marginTop:5}}>Pasal 17 UU PPh</div>
 <div style={{...fade(23.7,t),fontSize:37,marginTop:33}}>Pajak yang dipotong dapat dikreditkan.</div></div>
 <div style={{...fade(24.8,t),fontSize:38,marginTop:37,color:gold}}>PP 68/2009 • Pasal 6</div>
 </div></AbsoluteFill>
}

function Subtitles({cue,time}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={1:[0,2,5],2:[0,2,4],3:[0,3,5],4:[0,3,4,7],5:[0,2,5],6:[0,2,4,7],8:[0,2,4,6,9,11],9:[0,3,5,8],10:[0,2,4,6,8],11:[0,3,6],12:[0,2,4,6],13:[0,2,4],14:[0,2,4,6,8],15:[0,3,4,7],16:[0,2,5],17:[0,2,4,7],19:[0,2,4,7]}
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
 const x=({2:1,5:-1}[n]||0)*(0.5-u)*98,y=({3:1}[n]||0)*(0.5-u)*140
 const scale=avatar?1+.032*u:n===6?lerp(1.16,1.01,u):1.12+.025*u
 const file=avatar?(avatar.prefix?avatar.prefix+(f-s.from)+'.jpg':null):photo?.src
 return <AbsoluteFill style={{background:navy,color:paper,fontFamily:'Arial',overflow:'hidden'}}>
 {n===4?<Tax t={t}/>:<>
 {file&&<Img src={staticFile(file)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'translate('+x+'px,'+y+'px) scale('+scale+')'}}/>}
 <AbsoluteFill style={{background:avatar?'linear-gradient(transparent 44%,#08182adc 65%,#08182ac9)':'linear-gradient(#06162aeb,#091e35e8 35%,transparent 53%,#0616280d 63%,#071829bb 100%)'}}/>
 <Heading n={n} t={t}/></>}
 <Subtitles time={time} cue={plan.cues.find(c=>time>=c.start&&time<c.end)}/>
 </AbsoluteFill>
}
registerRoot(()=> <Composition id="Reel" component={Film} width={1080} height={1920} fps={30} durationInFrames={1800}/>)

