import React from 'react'
import {AbsoluteFill} from 'remotion'
const navy='#1F3552',cream='#F2DEC4',gold='#D99B52',sage='#6B7A5A'
const ease=x=>1-(1-Math.min(1,Math.max(0,x)))**3
const tag={color:'#ffca85',fontWeight:700,fontSize:32,letterSpacing:2,textTransform:'uppercase'}
const head={fontSize:68,fontWeight:800,lineHeight:1.08,letterSpacing:-1.8,marginTop:16,textWrap:'balance'}
const note={fontSize:40,lineHeight:1.2,color:cream,marginTop:18}
const row={display:'flex',gap:26,alignItems:'center'}
const enter=(f,d)=>({opacity:ease((f-d)/15),transform:'translateY('+32*(1-ease((f-d)/18))+'px)'})
function Cup(){
 return <svg width="145" height="146" viewBox="0 0 140 140" fill="none" stroke="#ffca85" strokeWidth="7" strokeLinecap="round">
 <path d="M15 52 H101 V80 Q101 114 59 114 T15 80 Z" fill={cream} stroke={cream}/>
 <path d="M105 60 Q136 57 128 81 Q124 96 101 93 M12 127 H113 M40 37 C22 20 49 22 36 9 M71 37 C54 23 80 21 67 8"/></svg>
}
export function CoffeeCard({i,f}){
 const t=ease(f/34)
 if(i===1)return <div style={row}><div style={{flex:1}}><div style={tag}>Self-reward</div><div style={{...head,fontSize:60}}>Ke mana uang ngopimu pergi?</div></div><Cup/></div>
 if(i===2||i===6)return <><div style={tag}>Triwulan III 2026　/　BPS</div>
 <div style={{...head,fontSize:i===2?53:49}}>{i===2?'Ekonomi Indonesia':'Transportasi & komunikasi'}</div>
 <div style={{...head,fontSize:104,color:'#d1e9bd'}}>+{((i===2?5.47:5.83)*t).toFixed(2).replace('.',',')}%</div>
 <div style={{...note,fontSize:34}}>dibanding triwulan III 2025</div></>
 if(i===3)return <><div style={tag}>Porsi PDB　/　Triwulan III 2026</div>
 <div style={{...row,marginTop:20}}><svg width="214" height="214" viewBox="0 0 200 200">
 <circle cx="100" cy="100" r="81" stroke="#ffffff29" strokeWidth="29" fill="none"/>
 <circle cx="100" cy="100" r="81" stroke={gold} strokeWidth="29" fill="none" pathLength="100" strokeDasharray={51.97*t+' 100'} transform="rotate(-90 100 100)"/></svg>
 <div style={{flex:1}}><div style={{...head,fontSize:89}}>51,97%</div><div style={note}>Konsumsi rumah tangga</div></div></div></>
 if(i===4)return <><div style={tag}>Belanja rumah tangga</div><div style={{...head,fontSize:49}}>Pertumbuhan tahunan</div>
 {['Restoran & hotel','Transportasi & komunikasi'].map((s,j)=><div key={s} style={{marginTop:26}}>
 <div style={{...row,justifyContent:'space-between',fontWeight:700,fontSize:40}}>{s}<span>{j?'5,83%':'6,59%'}</span></div>
 <div style={{background:'#ffffff26',height:24,borderRadius:9,marginTop:10}}><div style={{height:'100%',borderRadius:9,width:(j?83.29:94.14)*ease((f-j*16)/32)+'%',background:j?'#b7cda4':gold}}/></div></div>)}</>
 if(i===7)return <><div style={tag}>Jajan sesuai kemampuan</div><div style={{...head,fontSize:55}}>Tetap ingat batasnya</div>
 <svg width="100%" viewBox="0 0 800 130"><path fill={cream} d="M400 39 L361 121 H439Z"/>
 <g transform={'rotate('+(-6*(1-ease(f/48)))+' 400 39)'} stroke={gold} strokeWidth="8" fill="none" strokeLinecap="round">
 <path d="M127 39 H673"/>{[127,673].map((x,j)=><g key={j}><path d={'M'+(x-67)+' 98 l67 -59 67 59'} strokeWidth="4"/><path d={'M'+(x-77)+' 98 q77 55 154 0Z'} fill={j?cream:'#b7cda4'} stroke="none"/></g>)}</g></svg>
 <div style={{...row,justifyContent:'space-between',fontSize:34,color:cream}}>Kesenangan<span>Kebutuhan</span></div></>
 if(i===8)return <><div style={tag}>Atur jatah jajan</div>
 {['Sisihkan tabungan','Amankan uang tagihan','Tentukan batas jajan'].map((s,j)=><div key={s} style={{...row,fontSize:45,fontWeight:700,marginTop:22,...enter(f,[5,32,76][j])}}><span style={{color:navy,background:j===2?'#ffca85':cream,borderRadius:12,padding:'7px 15px',fontSize:36}}>0{j+1}</span>{s}</div>)}</>
 return <><div style={tag}>Simpan buat gajian</div><div style={{...head,fontSize:61}}>Nikmati hasil kerja sesuai anggaranmu</div></>
}
export function CoffeeCycle({f}){
 const points=[[440,123],[699,437],[440,751],[181,437]]
 const paths=['M550 123 Q699 123 699 330','M699 544 Q699 751 550 751','M330 751 Q181 751 181 544','M181 330 Q181 123 330 123']
 return <AbsoluteFill style={{background:navy,color:cream,padding:'192px 114px 0 80px'}}>
 <div style={tag}>Ekonomi sehari-hari</div>
 <div style={{...head,fontSize:81,...enter(f,0)}}>Putaran uang dari secangkir kopi</div>
 <div style={{position:'relative',marginTop:68}}>
 <svg width="880" height="884" viewBox="0 0 880 884"><defs><marker id="tip" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M0 0L5 2.5 0 5Z" fill={gold}/></marker></defs>
 {paths.map((p,j)=>{const t=ease((f-[80,139,220,276][j])/34);return <path key={p} d={p} stroke={gold} strokeWidth="9" fill="none" pathLength="1" strokeDasharray={t+' 2'} markerEnd={t>.96?'url(#tip)':undefined}/>})}</svg>
 {['Kamu beli kopi','Omzet kedai','Gaji karyawan','Belanja lagi'].map((s,j)=><div key={s} style={{position:'absolute',top:points[j][1]-90,left:points[j][0]-148,width:296,height:180,borderRadius:34,background:j?cream:gold,color:navy,fontSize:42,fontWeight:800,textAlign:'center',lineHeight:1.07,padding:'20px 16px',...enter(f,[17,106,165,246][j])}}><div style={{fontSize:30,marginBottom:9}}>0{j+1}</div>{s}</div>)}
 <div style={{position:'absolute',top:328,left:332,width:216,height:216,borderRadius:'50%',background:sage,display:'grid',placeItems:'center',...enter(f,4)}}><Cup/></div></div>
 <div style={{...enter(f,291),fontSize:44,textAlign:'center',fontWeight:700,color:'#ffcf94'}}>Uang terus berputar</div>
 </AbsoluteFill>
}
