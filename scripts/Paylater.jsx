import React from 'react'
import {AbsoluteFill} from 'remotion'
const navy='#1F3552',cream='#F2DEC4',gold='#D99B52',brown='#6E472B'
const ease=t=>1-(1-Math.max(0,Math.min(1,t)))**3
const enter=(f,d=0)=>({opacity:ease((f-d)/16),transform:'translateY('+30*(1-ease((f-d)/19))+'px)'})
const label={fontSize:32,fontWeight:700,letterSpacing:2.5,textTransform:'uppercase',color:'#ffce90'}
const head={fontSize:66,fontWeight:800,lineHeight:1.09,letterSpacing:-1.8,marginTop:16,textWrap:'balance'}
const note={fontSize:40,lineHeight:1.2,marginTop:18,color:cream}
const row={display:'flex',alignItems:'center',gap:30}
function Icon({type,progress=1}){
 const marks={
  date:'M9 18H71V69H9Z M9 33H71 M24 10V24 M56 10V24 M40 42V51 M40 59V60',
  doc:'M15 8H51L65 22V72H15Z M50 10V24H63 M27 36H51 M27 48H51 M27 60H40',
  home:'M5 37L40 8L75 37 M14 31V70H66V31 M32 70V47H48V70',
  shield:'M40 6L70 18V37Q70 59 40 74Q10 59 10 37V18Z M25 39L36 50L56 27',
  cart:'M5 13H17L27 53H62L72 25H21 M31 65A3 3 0 1 1 30.9 65 M59 65A3 3 0 1 1 58.9 65'
 }
 return <svg width="106" height="106" viewBox="0 0 80 80" style={{flexShrink:0}}><path d={marks[type]} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray={progress+' 2'}/></svg>
}
export function CreditCard({i,f}){
 if(i===1)return <><div style={label}>Telat bayar paylater</div><div style={head}>KPR langsung ditolak?</div></>
 if(i===2)return <div style={{...row,color:'#ffce90'}}><Icon type="cart" progress={ease(f/24)}/><div style={{flex:1}}><div style={label}>Promo perlengkapan dapur</div><div style={{...head,fontSize:55,color:'white'}}>Bayar sekarang atau cicil?</div></div></div>
 if(i===3)return <><div style={label}>OJK　/　Oktober 2026</div><div style={{...head,fontSize:86}}>Rp{(32.13*ease(f/35)).toFixed(2).replace('.',',')} triliun</div><div style={note}>Total utang paylater perbankan</div></>
 if(i===4)return <><div style={label}>SLIK OJK　/　Oktober 2026</div><div style={{...head,fontSize:81}}>35,5 juta rekening</div><div style={note}>paylater bank tercatat di SLIK</div></>
 if(i===5)return <div style={{...row,color:'#ffce90'}}><Icon type="date" progress={ease(f/23)}/><div style={{...head,fontSize:59,flex:1,color:'white',marginTop:0}}>Kapan cicilanmu jatuh tempo?</div></div>
 if(i===7)return <><div style={label}>Tiga langkah praktis</div>
 {['Batasi total cicilan','Bayar sebelum jatuh tempo','Belanja tanpa utang jika bisa'].map((s,j)=><div key={s} style={{...row,...enter(f,[4,58,115][j]),fontSize:43,fontWeight:700,marginTop:23,gap:22}}><b style={{color:navy,background:cream,borderRadius:12,padding:'6px 13px'}}>✓</b>{s}</div>)}</>
 if(i===8)return <><div style={{...row,color:'#ffce90'}}><Icon type="shield" progress={ease(f/38)}/><div style={{flex:1}}><div style={label}>Sebelum ajukan KPR</div><div style={{...head,color:'white',fontSize:53}}>Cek riwayat kredit</div></div></div>
 <div style={{...note,fontWeight:700,background:cream,color:navy,borderRadius:16,fontSize:50,padding:18,textAlign:'center'}}>idebku.ojk.go.id</div></>
 return <><div style={label}>Rencana beli rumah</div><div style={{...head,fontSize:59}}>Simpan dan bagikan ke pasanganmu</div></>
}
export function CreditDecision({f}){
 return <AbsoluteFill style={{background:navy,color:cream,padding:'200px 114px 0 78px'}}>
 <div style={label}>Paylater dan KPR</div>
 <div style={{...head,fontSize:80,...enter(f)}}>Apa yang dilihat bank?</div>
 {['Cicilan menunggak','Bank bisa memeriksa SLIK','KPR tidak otomatis ditolak'].map((s,j)=>{
 const d=[8,117,229][j],p=ease((f-d)/23),fall=ease((f-d-79)/32)
 return <div key={s} style={{position:'relative',marginTop:j?77:52,...enter(f,d)}}>
 {j>0&&<svg width="86" height="77" style={{position:'absolute',top:-77,left:46}}><path d="M42 6V62 M23 43L42 62 61 43" fill="none" stroke={gold} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray={p+' 2'}/></svg>}
 <div style={{...row,background:j===1?brown:cream,color:j===1?'white':navy,borderRadius:28,padding:30,height:226,gap:34}}>
 <div style={{display:'grid',placeItems:'center',height:150,width:127,background:j===1?cream:gold,color:navy,borderRadius:18,transformOrigin:'bottom right',transform:'rotate('+(j===2?0:8*fall)+'deg)'}}><Icon type={['date','doc','home'][j]} progress={p}/></div>
 <div style={{flex:1}}><div style={{...label,color:j===1?'#ffdcad':brown,fontSize:30}}>0{j+1}　/　{['Pembayaran','Riwayat kredit','Keputusan bank'][j]}</div>
 <div style={{...head,fontSize:54,letterSpacing:-1}}>{s}</div></div>
 </div></div>})}
 <div style={{fontSize:38,textAlign:'center',marginTop:45,...enter(f,264)}}>SLIK hanya satu pertimbangan.</div>
 </AbsoluteFill>
}
