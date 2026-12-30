import React from 'react'
import catalog from '../config/remotion-assets.json'

const accent='#a7ecd3'
const titles=['','Statistik','','Perbandingan','Progres','Ringkasan pasar','Tahapan','Tren','Perbandingan','Komposisi','Pertumbuhan','Arus kas','Risiko','Keseimbangan','Siklus ekonomi','Efek domino','Likuiditas','Alokasi dana','Ketahanan dana','','','Mitos dan fakta','','Sumber','Langkah','Perbandingan','Plus dan minus','Hasil bersih','Perhatian','Skor','','Candlestick','Komposisi','Pergerakan','Profil risiko','Peringkat','Indikator','Alur dampak','Rincian biaya','Cicilan','Piramida aset','','Kurs','Perlindungan','Kabar terbaru','Transaksi','Tahun','Sorotan','','Tahap','Selanjutnya']

export function CatalogCard({layer,frame}){
  const id=layer.assetId,meta=catalog.components[id],p=layer.props
  if(!meta)throw Error('ID tidak tersedia '+id)
  const parts=p.text?.split(/\s*;\s*/).filter(Boolean)??[]
  const title=parts[0]||p.title||titles[Number(id)]
  const rows=parts.length?parts.slice(1):Object.entries(p).filter(([k])=>!['title','accentColor','positive'].includes(k)).flatMap(([,v])=>Array.isArray(v)?v:[v]).map(v=>typeof v==='object'&&v?Object.values(v).join(' · '):String(v))
  const progress=Math.min(1,frame/22)
  const values=rows.map(x=>Number(x.replace(/%$/,'')))
  const numeric=values.length>0&&values.every(x=>Number.isFinite(x)&&x>=0)&&Math.max(...values)>0
  const total=values.reduce((a,b)=>a+b,0)
  const ring=numeric&&['04','32','14'].includes(id)
  const paired=['21','25','26','42','13','03','39'].includes(id)
  const symbol=({'28':'!','43':'✓','45':p.positive?'↗':'↘','47':'◎','44':'●','15':'↘','23':'ⓘ','50':'→'})[id]
  return <>
    <div style={{fontSize:36,color:accent,textTransform:'uppercase',letterSpacing:2}}>{symbol} {title}</div>
    {ring&&<svg width="230" height="230" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="49" stroke="#ffffff30" strokeWidth="12" fill="none"/>
      {values.map((v,i)=>{
        const scale=values.length===1?100:total
        return <circle key={i} cx="60" cy="60" r="49" fill="none" stroke={[accent,'#ffcd72','#ee847f','#bdadff'][i%4]} strokeWidth="12" pathLength="100" strokeDasharray={Math.min(100,v*100/scale)*progress+' 100'} strokeDashoffset={-values.slice(0,i).reduce((a,b)=>a+b,0)*100/scale} transform="rotate(-90 60 60)"/>
      })}
    </svg>}
    <div style={{display:'grid',gridTemplateColumns:paired?'1fr 1fr':'1fr',gap:12,fontSize:rows.length>3?42:57,marginTop:18}}>
      {rows.map((s,i)=><div key={i} style={{opacity:Math.max(0,Math.min(1,(frame-4*i)/8)),padding:10,background:paired?'#ffffff12':undefined,borderRadius:14}}>
        {id==='21'&&(i?'Fakta · ':'Mitos · ')}{['06','24','35','37'].includes(id)&&String(i+1)+'. '}{s}
        {numeric&&!ring&&<div style={{height:10,borderRadius:5,background:accent,width:(values[i]/Math.max(...values)*100*progress)+'%'}}/>}
      </div>)}
    </div>
  </>
}
