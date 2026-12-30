import React from 'react'
import {AbsoluteFill} from 'remotion'

const navy='#1F3552', cream='#F2DEC4', gold='#D99B52', sage='#6B7A5A'
const ease=t=>1-(1-Math.min(1,Math.max(0,t)))**3
const enter=(f,d=0)=>({opacity:ease((f-d)/16),transform:'translateY('+30*(1-ease((f-d)/19))+'px)'})
const label={fontSize:32,letterSpacing:2,color:'#ffca85',fontWeight:700,textTransform:'uppercase'}
const title={fontWeight:800,fontSize:70,lineHeight:1.09,letterSpacing:-2,marginTop:16,textWrap:'balance'}
const note={fontSize:42,lineHeight:1.18,marginTop:15,color:cream}
const row={display:'flex',alignItems:'center',justifyContent:'space-between',gap:20}
const rupiah=n=>'Rp'+Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.')

export function PayrollCard({i,f}){
 if(i===1)return <><div style={label}>Cek slip gaji</div><div style={title}>Potongan BPJS itu untuk apa?</div></>
 if(i===2)return <div style={row}><div><div style={label}>Jaminan Pensiun</div><div style={{...title,fontSize:62}}>Batas upah JP berubah</div></div>
 <div style={{...enter(f,8),flex:'0 0 210px',textAlign:'center',background:cream,color:navy,borderRadius:19,overflow:'hidden',fontWeight:800}}>
 <div style={{fontSize:36,background:gold,padding:10}}>MARET</div><div style={{fontSize:69,padding:'14px 0'}}>2026</div></div></div>
 if(i===3)return <><div style={label}>Batas upah per bulan</div><div style={{...title,fontSize:96}}>{rupiah(11086300*ease(f/29))}</div><div style={note}>Dasar hitung iuran JP sejak Maret 2026</div></>
 if(i===4)return <><div style={label}>Perlindungan saat pensiun</div><div style={{...title,fontSize:61}}>Kantor membayar dua pertiga iuran JP</div>
 <div style={{...row,marginTop:28,gap:9}}>{[0,1,2].map(j=><div key={j} style={{flex:1,height:32,borderRadius:8,background:j===2?gold:'#b8d5a4',...enter(f,8+j*8)}}/>)}</div></>
 if(i===6)return <><div style={label}>Dua program yang berbeda</div>
 {['Jaminan Pensiun','Jaminan Hari Tua'].map((s,j)=><div key={s} style={{...row,...enter(f,j*20+4),marginTop:20,justifyContent:'flex-start',fontSize:49,fontWeight:700}}><b style={{textAlign:'center',borderRadius:15,padding:12,width:145,color:navy,background:j?cream:'#b8d5a4'}}>{j?'JHT':'JP'}</b>{s}</div>)}</>
 if(i===7)return <><div style={label}>JHT cair sekaligus</div><div style={{...title,fontSize:63}}>Rp50 juta pertama</div>
 <div style={{...row,...enter(f,15),borderTop:'3px dashed #fff7',marginTop:24,paddingTop:16}}><span style={{...note,marginTop:0}}>PPh 21 final</span><b style={{fontSize:84,color:'#c7e1b7'}}>0%</b></div></>
 if(i===8)return <><div style={label}>Contoh pencairan JHT sekaligus</div>
 <div style={{...title,fontSize:63}}>Cair Rp60 juta</div>
 <div style={{...note,...enter(f,8)}}>5% × (Rp60 juta − Rp50 juta)</div>
 <div style={{...row,...enter(f,26),marginTop:24,padding:'16px 24px',background:cream,color:navy,borderRadius:16,fontSize:44}}>Pajak <b style={{fontSize:56}}>Rp500.000</b></div></>
 return <><div style={label}>Simpan untuk gajian berikutnya</div><div style={{...title,fontSize:64}}>Cek slip gaji dan saldo JHT kamu</div></>
}

export function Contribution({f}){
 const left=ease((f-93)/38),right=ease((f-220)/38)
 return <AbsoluteFill style={{background:navy,color:cream,padding:'208px 116px 0 84px'}}>
 <div style={label}>Jaminan Pensiun</div>
 <div style={{...title,...enter(f),fontSize:84}}>Berapa bagianmu?</div>
 <div style={{...row,...enter(f,20),justifyContent:'flex-start',gap:36,marginTop:46}}><strong style={{fontSize:158,lineHeight:1}}>3%</strong><div style={{fontSize:43,lineHeight:1.18}}>dari upah dasar<br/>perhitungan JP</div></div>
 <div style={{marginTop:60,position:'relative'}}>
 <div style={{height:146,display:'flex',border:'4px solid '+cream,borderRadius:26,overflow:'hidden',background:'#102844'}}>
 {['2%','1%'].map((s,j)=><div key={s} style={{width:(j?1:2)*100/3+'%',background:j?gold:sage,clipPath:'inset(0 '+100*(1-(j?right:left))+'% 0 0)',display:'grid',placeItems:'center',fontWeight:800,color:j?navy:'white',fontSize:82}}>{s}</div>)}
 </div>
 <svg width="100%" viewBox="0 0 880 135">{[left,right].map((p,j)=><path key={j} d={j?'M732 5 V108 M715 91 L732 108 749 91':'M293 5 V108 M276 91 L293 108 310 91'} fill="none" stroke={j?gold:cream} strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>)}</svg>
 <div style={{display:'flex',fontWeight:700,fontSize:45,textAlign:'center'}}>
 <div style={{width:'66.67%',...enter(f,105)}}>Perusahaan</div><div style={{width:'33.33%',color:'#ffca85',...enter(f,228)}}>Kamu</div></div>
 </div>
 <div style={{...enter(f,130),background:cream,color:navy,padding:37,borderRadius:27,marginTop:80}}>
 <div style={{fontSize:40}}>Contoh upah Rp5 juta per bulan</div>
 <div style={{...row,marginTop:27,fontSize:42}}>Perusahaan <b>Rp100.000</b></div>
 <div style={{...row,...enter(f,241),borderTop:'2px solid #1f355255',marginTop:19,paddingTop:18,fontSize:42}}>Potongan gajimu <b>Rp50.000</b></div>
 </div>
 </AbsoluteFill>
}
