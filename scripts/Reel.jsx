import {ASSET_REGISTRY} from '../vendor/remotion-finance-50/src/registry/assetRegistry'
import {CatalogCard} from './CatalogCard.jsx'





import React from 'react'
import {AbsoluteFill,Composition,Img,Sequence,registerRoot,useCurrentFrame,OffthreadVideo,staticFile} from 'remotion'
const gold='#ffcd72',mint='#a7ecd3',ink='#0a2029'
const small={fontSize:32,fontWeight:700,letterSpacing:3,textTransform:'uppercase',color:gold}
function Graphic({layer:l}){
  const f=useCurrentFrame(),p=l.props
  if(l.finance50){
    const Asset=ASSET_REGISTRY[l.assetId]
    if(!Asset)throw Error('Periksa komponen '+l.assetId)
    return <AbsoluteFill style={{justifyContent:'center',alignItems:'center'}}><Asset {...p}/></AbsoluteFill>
  }
  const a=Math.min(1,f/9,(l.durationInFrames-f)/7)
  let body
  switch(l.assetId){
    case '19':body=<><div style={small}>{p.badge}</div><div style={{fontSize:p.titleSize??96,lineHeight:1.04,marginTop:20}}>{p.title}</div></>;break
    case '41':body=<><div style={small}>{p.topText}</div>{p.label}</>;break
    case '20':body=p.text;break
    case '02':body=<><div style={small}>{p.subtitle}</div><span style={{color:mint,fontSize:102}}>{p.value}</span></>;break
    case '48':body=<div style={{display:'flex',justifyContent:'space-around'}}>{['before','after'].map((k,i)=><div key={k} style={{opacity:i&&f<116?.3:1}}><div style={small}>{p[k+'Label']}</div>{p[k+'Value']}</div>)}</div>;break
    case '22':body=<div style={{textAlign:'left',fontSize:50,lineHeight:1.4}}><div style={small}>{p.title}</div>{p.items.map((s,i)=><div key={i} style={{opacity:f>=i*47?1:0}}><span style={{color:mint}}>✓ </span>{s}</div>)}</div>;break
    case '30':body=<>{p.headline}<div style={{...small,color:mint,marginTop:20,opacity:f>92?1:0}}>{p.buttonText}</div></>;break
    case '12':
      if(!Number.isFinite(p.limitPercent)||!p.label){body=<CatalogCard layer={l} frame={f}/>;break}
      body=<><div style={small}>{p.label}</div><svg width="480" height="205" viewBox="0 0 400 205">
        <path d="M30 185 A170 170 0 0 1 370 185" stroke="#ee847f" strokeWidth="24" fill="none"/>
        <path d="M30 185 A170 170 0 0 1 370 185" stroke={mint} pathLength="100" strokeDasharray={p.limitPercent+' '+(100-p.limitPercent)} strokeWidth="24" fill="none"/>
        <g transform={'rotate('+1.8*p.limitPercent*Math.min(1,f/30)+' 200 185)'}><path d="M42 185 L200 176 V194 Z" fill={gold}/></g>
        <circle cx="200" cy="185" r="13" fill={gold}/></svg></>;break
    case '09':
    case '11':{
      if(!p.labels||!p.shares){body=<CatalogCard layer={l} frame={f}/>;break}
      const colors=['#75caff',gold,mint],stack=l.assetId==='09'
      const labels=stack?p.labels:p.labels.slice(1)
      const grow=i=>Math.max(0,Math.min(1,(f-i*(stack?12:55))/24))
      body=<div style={{textAlign:'left'}}><div style={small}>Simulasi gaji bulanan</div>
        <div style={{fontSize:89,margin:'24px 0 56px'}}>{p.total}</div>
        {stack&&<div style={{display:'flex',height:64,borderRadius:16,overflow:'hidden'}}>{p.shares.map((n,i)=><div key={i} style={{width:n*grow(i)+'%',background:colors[i]}}/>)}</div>}
        {labels.map((label,i)=><div key={i} style={{marginTop:45,fontSize:54,opacity:Math.min(1,grow(i)*4),color:colors[i]}}>{label}
          {!stack&&<div style={{background:'#ffffff20',height:22,marginTop:16,borderRadius:12}}><div style={{background:colors[i],height:'100%',borderRadius:12,width:p.shares[i]*grow(i)+'%'}}/></div>}
        </div>)}</div>;break
    }
    default:body=<CatalogCard layer={l} frame={f}/>
  }
  return <div style={{position:'absolute',...(l.onAvatar?{bottom:610}:{top:232}),left:76,right:90,padding:42,fontWeight:800,fontSize:63,textAlign:'center',background:'#081c25ed',borderTop:'6px solid '+gold,borderRadius:29,opacity:a,transform:'translateY('+24*(1-a)+'px)'}}>{body}</div>
}
function Photo({layer}){
  const t=useCurrentFrame()
  if(layer.video)return <OffthreadVideo muted src={staticFile(layer.video)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
  return <Img src={staticFile(layer.src)} style={{width:'100%',height:'100%',objectFit:'cover',opacity:Math.min(1,(t+1)/6,(layer.durationInFrames-t)/6),transform:'scale('+(1+.055*t/layer.durationInFrames)+')'}}/>
}
function FinanceReels({plan}){
  const f=useCurrentFrame(),sec=f/plan.fps





  const cue=plan.cues.find(c=>sec>=c.start&&sec<c.end)
  const shortSubs=plan.audit.subtitleWords>0

  let subtitle=cue?.text
  if(shortSubs&&cue){
    const words=cue.text.split(' '),n=Math.ceil(words.length/plan.audit.subtitleWords)
    const starts=plan.wordStarts?.[cue.id]
    let i=Math.floor((sec-cue.start)/(cue.end-cue.start)*n)
    if(starts?.length===words.length){
      i=0
      while(i+1<n&&sec>=starts[Math.round((i+1)*words.length/n)])i++
    }
    subtitle=words.slice(Math.round(i*words.length/n),Math.round((i+1)*words.length/n)).join(' ')
  }
  const avatar=plan.avatarClips.find(s=>f>=s.from&&f<s.from+s.durationInFrames)
  return <AbsoluteFill style={{background:'radial-gradient(circle at 45% 30%,#24545b,'+ink+' 65%)',color:'white',fontFamily:'Arial'}}>
    {avatar&&(plan.production?<Sequence from={avatar.from} durationInFrames={avatar.durationInFrames}><OffthreadVideo muted src={staticFile(avatar.clip)} style={{width:'100%',height:'100%',objectFit:'cover',transform:'scale('+(plan.audit.profile?.zoom??1)+')',transformOrigin:'center bottom'}}/></Sequence>:<div style={{position:'absolute',top:360,width:'100%',textAlign:'center'}}><div style={{margin:'0 auto 45px',border:'3px dashed '+mint,borderRadius:'50%',width:330,lineHeight:'330px',fontSize:145,color:mint}}>D</div><div style={small}>Slot avatar · Devlin</div></div>)}
    {[true,false].map(photo=>plan.layers.filter(l=>!!l.src===photo).map((l,i)=><Sequence key={String(photo)+i} from={l.from} durationInFrames={l.durationInFrames}>{photo?<Photo layer={l}/>:<Graphic layer={l}/>}</Sequence>))}
    <AbsoluteFill style={{background:'linear-gradient(#03141ca6,transparent 15%,transparent 55%,#04141df5 90%)'}}/>
    {!plan.production&&<div style={{position:'absolute',top:102,right:90,fontSize:25,fontWeight:700,letterSpacing:3,color:mint}}>PRATINJAU • TANPA VO</div>}

    {cue&&<div style={{position:'absolute',bottom:325,left:76,right:106,fontSize:shortSubs?68:54,lineHeight:1.2,textAlign:'center',fontWeight:700,textShadow:'0 3px 10px black',textWrap:'balance'}}>{subtitle}</div>}
    <div style={{position:'absolute',bottom:265,left:92,right:112,height:6,background:'#ffffff44'}}><div style={{height:6,width:100*(f+1)/plan.durationInFrames+'%',background:mint}}/></div>
  </AbsoluteFill>
}
registerRoot(()=> <Composition id="Reel" component={FinanceReels} width={1080} height={1920} fps={30} durationInFrames={1500} calculateMetadata={({props})=>({durationInFrames:props.plan.durationInFrames,fps:props.plan.fps})}/>)
