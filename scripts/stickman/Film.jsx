import {Shopping,shopping,Spark} from './Shopping.jsx'
import React from 'react'
import {registerRoot,Composition,AbsoluteFill,useCurrentFrame} from 'remotion'
import {twoBoneIK} from '../../config/stickman/ik.mjs'
import {spring,smoothstep as S,lerp as L} from './motion.js'
const I='#172f49',G='#ffbf4e',M='#8fc6aa',D='#23695c',P='#fffaf0',R='#ea7959',ink='#25425a',font='Comic Sans MS',sin=Math.sin
const step=(t,start,d=.48)=>S(start,start+d,t),pop=(t,start=0)=>Math.max(0,spring(t-start))
const tr=(x,y,k=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+k+')'
const mix=(a,b,k)=>a.map((v,i)=>L(v,b[i],k))
const Directed=React.createContext(false)
const Palette=React.createContext(false)
const Cast=React.createContext('devlin')
function Tx({x=510,y,size=45,color=I,children,align='middle',rotate=0}){return <text x={x} y={y} textAnchor={align} fill={color} stroke="none" fontFamily={font} fontWeight="bold" fontSize={size} transform={'rotate('+rotate+' '+x+' '+y+')'}>{children}</text>}
function Lines({x,y,k=1,r=0}){return <path transform={tr(x,y,k,r)} d="M0 0l10 -53M26 10l43 -41M39 34l52 -7" stroke={ink} strokeWidth="10" fill="none"/>}
function Coin({x,y,k=1,r=0}){return <g transform={tr(x,y,k,r)} strokeWidth="7"><circle r="52" cy="5" fill="#c5822d"/><circle r="52" fill={G}/><circle r="40" fill="none" stroke="#ffe4a1" strokeWidth="4"/><Tx x={0} y={13} size={37}>Rp</Tx></g>}
function Lock({x,y,k=1}){return <g transform={tr(x,y,k)} strokeWidth="9"><path d="M-26 -5v-22a26 26 0 0 1 52 0v22" fill="none"/><rect x="-42" y="-9" width="84" height="61" rx="11" fill={G}/><path d="M0 15v14" strokeWidth="13"/></g>}
function Arm({side,hand,point}){
 const a=twoBoneIK(0,144,...hand,119,119,-side)
 return <g strokeWidth="20" fill="none"><path d={'M0 144L'+a.midX+' '+a.midY+' '+a.endX+' '+a.endY}/>
 <g transform={tr(a.endX,a.endY,1,point||0)}><circle r="15" fill={I} strokeWidth="6"/>{point!=null&&<path d="M0 0h40" strokeWidth="15"/>}</g></g>
}
function Actor({alias,t,x,y,k=1,look=0,tilt=0,mood='happy',l=[-105,320],r=[110,323],lp,rp,walk=0,sit=0}){
 const I=React.useContext(Palette)?'#1F3552':'#172f49',lead=React.useContext(Cast),kind=alias||lead,sari=kind==='sari-dewi',anya=kind==='anya-geraldine'
 const directed=React.useContext(Directed),blink=sin(t*2.53)>(directed ? .977 : .99),shock=mood==='shock',sad=mood==='sad',a=sin(t*8)*walk
 return <g transform={tr(x,y,k)} stroke={I} strokeWidth="10">
 {sari&&<path transform={directed?tr(0,0,1,4*sin(t*4)):undefined} d="M-111 -18Q-140 97 -150 149Q0 197 150 149L111 -18Z" fill={I}/>}
 {anya&&<circle cx={-96+(directed?sin(t*4)*4:0)} cy={-113+(directed?6*sin(t*5):0)} r="58" fill={I}/>}
 {[-1,1].map(i=>{const fx=80*i+84*a*i+sit*103,fy=510-48*Math.max(0,i*Math.cos(t*8))*walk-30*sit
 return <g key={i}><path d={'M0 306L'+(42*i+sit*103+a*i*34+walk*32)+' '+(407-87*sit)+' '+fx+' '+fy} fill="none" strokeWidth="22"/><path d="M-14 0Q-15 -25 6 -24L40 -10Q53 3 37 4H-12Z" transform={'translate('+fx+' '+fy+') scale('+(sit?1:i)+' 1)'} fill={I}/></g>})}
 <path d="M0 83V307" strokeWidth="24"/><Arm side={-1} hand={l} point={lp}/><Arm side={1} hand={r} point={rp}/>
 {sari||anya?<g><path d="M-37 126H37L55 298H-55Z" fill={sari?ink:M}/><path d="M-24 126L0 212 24 126" fill={P}/><circle cy="253" r="9" fill={G} stroke="none"/></g>:<g><path d="M-24 124L0 147 22 124M-7 140L-29 249 -5 274 14 251 5 140Z" fill={ink} strokeWidth="8"/><path d="M-19 226L6 206" stroke={G} strokeWidth="8"/></g>}
 <g transform={tr(0,sin(t*4)*4-(directed?12*Math.abs(a):0),1,tilt+sin(t*3)*2)}>
 <ellipse rx="119" ry="110" fill={P}/>
 <path d="M-110 23Q-150 -21 -116 -76L-132 -92 -83 -93Q-76 -117 -23 -127L-38 -145Q-4 -145 24 -129Q130 -139 124 -57L112 -16 86 -63Q35 -17 -46 -34L-32 -56Q-101 -48 -110 23Z" fill={I}/>
 <path d="M-79 -83Q-35 -116 20 -103M39 -103l21 5" stroke="#426077" fill="none" strokeWidth="7"/>
 <g transform={'translate('+look*23+' 0)'}>
 {[-1,1].map(i=><g key={i}><ellipse cx={i*66} cy="47" rx="17" ry="9" fill="#f6b294" stroke="none"/>{mood==='stars'?<Spark x={i*42} y={20} k={.53+.06*sin(t*7)} r={sin(t*4)*12}/>:<ellipse cx={i*42} cy={shock?15:22} rx={shock?13:10} ry={blink?2:shock?23:17} fill={I} stroke="none"/>}{(shock||sad)&&<path d={'M'+(i*24)+' -14l'+(i*30)+' '+(sad?13:-3)} strokeWidth="8"/>}</g>)}
 {anya&&<g fill="none" strokeWidth="7"><circle cx="-44" cy="19" r="38"/><circle cx="44" cy="19" r="38"/><path d="M-6 17H6M-82 17H-99M82 17H99"/></g>}
 {shock?<ellipse cy="65" rx="17" ry="20" fill={I}/>:<path d={sad?'M-19 73Q0 47 22 73':'M-25 58Q1 89 26 54'} strokeWidth="9" fill="none"/>}
 </g>{shock&&<path transform={tr(135,16+12*sin(t*8))} d="M0 -26Q-37 28 -2 29Q28 26 0 -26Z" fill="#81c5d4" strokeWidth="6"/>}
 </g></g>
}
function Floor({y=1360}){return <g><ellipse cx="502" cy={y+5} rx="366" ry="29" fill="#dec7a6" opacity=".5" stroke="none"/><path d={'M44 '+y+'q450 -6 912 0'} fill="none" strokeWidth="7"/></g>}
function Card({x,y,w=350,h=115,c=P,label,k=1,r=0,size=40}){return <g transform={tr(x,y,k,r)} strokeWidth="7"><rect x={-w/2+7} y={-h/2+9} width={w} height={h} rx="23" fill={I}/><rect x={-w/2} y={-h/2} width={w} height={h} rx="23" fill={c}/><Tx x={0} y={size*.33} size={Math.min(size,(w-22)*1.54/label.length)}>{label}</Tx></g>}
function Work({t,u,busy,labels}){
 const flip=step(u,-.16,.53),fall=step(u,.44,.6),roll=step(u,1,1.1),hand=mix([128,267+sin(21*t)*10],[202,126],flip)
 return <g transform={tr(-45*fall,-115*fall,1+fall*.105)}>
 <rect x="110" y="856" width="202" height="380" rx="65" fill={M}/>
 <Actor t={t} x={340} y={751} k={1.19} sit={1} r={hand} l={[-23,274+sin(t*23)*8]} tilt={-8+flip*19} look={1} mood={flip>.45?'shock':'happy'}/>
 <path d="M92 1126H949V1187H92ZM153 1187v175M886 1187v175" fill="#e2ae78"/>
 <path d="M173 1108L120 927Q115 909 136 909H397L455 1106H505V1123H174Z" fill="#afc6d3"/><circle cx="295" cy="1017" r="20" fill={P} strokeWidth="5"/>
 <g transform="translate(842 1025) rotate(8)"><rect x="-56" y="-100" width="112" height="190" rx="20" fill={I}/><rect x="-46" y="-83" width="92" height="144" fill={M}/><path d="M-23 -18l18 18 33 -37" stroke={P} fill="none"/></g>
 {[0,1,2].map(i=><Card key={i} x={753-i*34} y={823-i*120} w={304} h={87} size={36} c={i===2?G:M} label={labels[0]||"+ Order baru"} r={-5} k={pop(busy,-.52+.63*i)*(1-step(u,-.05,.17))}/>)}
 <g transform={tr(649,892,flip,172*step(u,.05,.37))}><rect x="-90" y="-57" width="180" height="120" rx="18" fill="#bd774d"/><path d="M-78 -36H77M-78 43H77" strokeDasharray="8 12" strokeWidth="4"/><rect x="12" y="-22" width="86" height="49" rx="12" fill={G}/></g>
 {u>.42&&<Coin x={659-146*roll} y={944+138*fall-47*Math.sin(Math.PI*roll)} k={.75} r={roll*-220}/>}
 {u>.95&&<Lines x={592} y={1056} k={.64*(1-roll)}/>}</g>
}
function Graph({t,u,labels,values,beat}){
 const pts=values.map((v,i)=>[422+88*i,885-261*(v-Math.min(...values))/(Math.max(...values)-Math.min(...values)||1)])
 const shrug=step(t,4,.55),q=step(u,-.58,3.33)
 return <g><Floor/><rect x="326" y="552" width="608" height="465" rx="24" fill={P}/><path d="M400 624V934H876" strokeWidth="6" fill="none"/>
 <path d={'M'+pts.map(p=>p.join(' ')).join('L')} stroke={beat==='trend'?R:D} strokeWidth="14" pathLength="1" strokeDasharray="1" strokeDashoffset={1-q} fill="none"/>
 {pts.map(([x,y],i)=><circle key={x} cx={x} cy={y} r={15*step(q,i*.18,.05)} fill={G} strokeWidth="5"/>)}
 <Actor t={t} x={266} y={939-51*step(t,0,.5)} k={.92} look={1-shrug} tilt={-10+22*shrug} mood={shrug>.4?'sad':'happy'} l={mix([-85,301],[-201,115],shrug)} r={mix([206,54-28*sin(t*3)],[201,115],shrug)} rp={shrug>.5?null:-40}/>
 <Tx x={706} y={1103} size={36} color={D}>{labels[0]}</Tx></g>
}
function Shop({t,u,rise}){
 const p=step(u,-.81,.41),drop=step(u,-.76,.45),x=394+111*step(t,0,3.65),bob=9*sin(t*16)*(1-p)
 return <g><Floor/>
 <g transform={tr(818,706,.88,-6)}><rect x="-125" y="-139" width="250" height="248" rx="23" fill={P}/><path d="M-125 -71H125" strokeWidth="12"/><path d="M-64 -160v48M64 -160v48" strokeWidth="17"/><Tx x={0} y={34} size={74}>0</Tx><g transform={'translate(0 -65) scale(1 '+(1-step(u,-1,.48))+')'}><rect x="-114" width="228" height="165" fill={P} stroke="none"/>{Array.from({length:6},(_,i)=><circle key={i} cx={-65+i%3*65} cy={48+70*Math.floor(i/3)} r="18" fill={M} strokeWidth="4"/>)}</g></g>
 <Actor t={t} x={x} y={849+bob} k={1} walk={1-p} tilt={-8+12*p} mood={p>.3?'shock':'happy'} l={mix([-194,183],[-124,1],p)} r={mix([156,287], [123,2],p)}/>
 <g transform={tr(x-207,1000+bob+302*drop,1,drop*-76)}><path d="M-59 -72H54L38 70H-38Z" fill={P}/><path d="M-66 -72v-25H62v25ZM-47 -23h94l-7 55h-80Z" fill={M}/></g>
 <g transform={tr(x+186,1208+bob+51*drop,1,6*sin(t*6)*(1-p)+15*p)}><path d="M-64 0Q-64 -156 49 0" fill="none"/><path d="M-113 -5H79L110 117H-117Z" fill={G}/><path d="M-47 40Q-5 99 37 40" fill="none"/></g>
 {p>.1?<Lines x={613} y={745} k={p}/>:<path d="M145 791L233 704 287 739 384 591M310 596L384 591 389 668" stroke={R} strokeWidth="18" fill="none" opacity={step(rise,-1.25)}/>}
 </g>
}
function Box({x,y,label,color,lock=0,k=1}){
 return <g transform={tr(x,y,k)}><rect x="-183" y="-101" width="366" height="203" rx="26" fill={color}/><rect x="-193" y="-108" width="386" height="54" rx="14" fill={P}/><path d="M-56 -81H56" strokeWidth="15"/><Tx x={0} y={42} size={Math.min(41,495/label.length)}>{label}</Tx>{lock>0&&<Lock x={132} y={-73} k={lock*.81}/>}</g>
}
function Divide({t,u,liquid,labels}){
 const o=step(u,-.6,.62),q=step(liquid,-.9,1.08),r=step(t,4.45,.66)
 return <g><Actor x={512} y={799} t={t} k={.92} look={-1+2*r-o} tilt={sin(t*4)*6} l={mix([-180,220+71*q],[-215,74],o)} r={mix([188,272], [216,74],o)} lp={o>.8?-142:null} rp={o>.8?-38:null}/>
 <Box x={285} y={1242} color={M} label={labels[0]} k={pop(t,.25)}/><Box x={740} y={1242} color={G} label={labels[1]} k={pop(t,1.23)} lock={pop(t,4.1)}/>
 {q<1&&<Coin x={362-77*q} y={1000+156*q-65*sin(q*Math.PI)} k={pop(t,.6)*(1-step(q,.83,.17))} r={q*170}/>}
 {[0,1].map(i=><g key={i} transform={tr(i?751:273,770,o)}><path d="M0 0V-134M-30 -99L0 -134 30 -99" fill="none"/><Tx x={0} y={-170} size={51}>{i?'B':'A'}</Tx></g>)}</g>
}
function Vault({t,u,labels}){
 const catchP=step(u,-.18,.86),drop=step(u,1,1.12),lock=pop(u,2.2),grow=step(u,2.35,1.45)
 return <g><Actor x={519} y={809} t={t} look={2*drop-1} tilt={10*sin(t*2)} l={[-197,145]} r={[195,146]}/>
 <Box x={279} y={1233} color={M} label={labels[0]}/><Box x={751} y={1233} color={G} label={labels[1]} lock={lock}/>
 {drop<1&&<Coin x={274+50*catchP+421*drop} y={1110-162*catchP-142*sin(catchP*Math.PI)+178*drop-508*sin(drop*Math.PI)} r={drop*360} k={.94*(1-step(drop,.9,.1))}/>}
 <g transform={tr(797,1108,grow)}><path d="M0 0Q32 -94 -6 -201" fill="none"/><path d="M16 -86Q-96 -80 -97 -170Q-1 -173 16 -86M5 -147Q15 -247 119 -235Q110 -143 5 -147" fill={M}/></g></g>
}
function Vote({t,u,labels}){
 const a=step(t,1.74,.52),p=step(u,-.25,.42)
 return <g><Floor/><Actor x={508} y={820} t={t} k={1.04} look={(2*a-1)*(1-p)} tilt={-10+18*a-5*p} l={mix([-217,71],[-166,290],Math.max(a,p))} r={mix(mix([129,305],[216,69],a),[166,291],p)} lp={-143-118*p} rp={-37+132*p}/>
 <Card x={296} y={562} w={384} label={labels[0]} c={a<.5?G:P} k={pop(t,.2)} r={-4}/><Card x={742} y={562} w={386} label={labels[1]} c={a>.5?M:P} k={pop(t,1.7)} r={4}/>
 <Card x={510} y={1260} w={555} label={labels[2]} c={G} k={pop(u,0)} r={-2} size={48}/></g>
}
function Tank({x,y,w,h,v,t}){
 const top=y+h*(1-v),wave=Array.from({length:41},(_,i)=>[x+i*w/40,top+8*sin(i*.28+t*5)].join(' ')).join('L')
 return <g><clipPath id="inside"><rect x={x} y={y} width={w} height={h} rx="36"/></clipPath><rect x={x} y={y} width={w} height={h} fill={P} rx="36"/>
 <g clipPath="url(#inside)"><path d={'M'+wave+'V'+(y+h+10)+'H'+x+'Z'} fill={M} stroke={D} strokeWidth="6"/>
 {[0,1,2,3,4,5].map(i=><circle key={i} cx={x+50+((i*141)%(w-90))} cy={y+h-(t*48+56*i)%(h*v+1)} r={6+i} stroke="none" fill={P} opacity=".56"/>)}</g>
 <rect x={x} y={y} width={w} height={h} fill="none" rx="36"/></g>
}
function Flow({t:a,phase,labels,values,u:splitAt}){
 const t=a,u=splitAt
 const fill=step(a,.4,2.2),spin=step(u,0,.82),split=step(u,-.2,.65)
 const lift=step(a,.6,1.4),level=phase===2?values[0]*step(u,0,1.1)+(values[1]-values[0])*step(u,1.15,1.1):0
 return <g transform={tr((phase===1?970*(1-step(a,0,.38)):0),0)}>
 {phase===0?<g>
 <Actor x={272} y={901} t={t} k={.84} look={1} tilt={-7+15*spin} r={[194+40*sin(spin*3.14),161-43*Math.cos(spin*3.14)]}/>
 <path d="M158 660Q270 456 399 642T711 620" stroke={D} strokeDasharray="12 22" fill="none" strokeWidth="7"/>
 {[0,1,2].map(i=>{const u=(a*.37+i/3)%1;return <Coin key={i} x={158+548*u} y={647-86*sin(6.28*u)+205*step(u,.8,.2)} k={Math.min(1,u*11,(1-u)*8)} r={u*255}/>})}
 <Tank x={496} y={769} w={432} h={337} t={t} v={.14+.53*fill-.19*spin}/>
 <Tx x={713} y={910} size={44}>{labels[0]}</Tx><Tx x={713} y={966} size={44}>penampung</Tx>
 <path d="M493 1037H447V1238H898" strokeWidth="36" fill="none"/><path d="M447 1040V1238H898" strokeWidth="17" fill="none" stroke={G} pathLength="1" strokeDasharray="1" strokeDashoffset={1-step(u,.35,.66)}/>
 <g transform={tr(446,1037,1,spin*180)}><circle r="57" fill={G}/><path d="M-40 0H40M0 -40V40"/></g>
 <Tx x={694} y={1198} size={40}>Tanggal 1</Tx>
 <g opacity={step(u,.4)}><Tx x={718} y={1341} size={46} color={D}>{labels[1]}</Tx></g>
 </g>:phase===1?<g>
 <Actor x={250} y={761} t={t} k={.65} tilt={10} look={1} r={[218,74]} rp={-26}/>
 <Coin x={411+156*step(splitAt,-2.3,1.5)} y={772-189*sin(Math.PI*step(splitAt,-2.3,1.5))+117*step(splitAt,-.8,.85)} k={1-split} r={a*90}/>
 {[209,510,810].map((x,i)=>{const u=step(splitAt,[0,.6,1.14][i],.5)
 return <g key={x}><path d={'M554 966 Q554 1068 '+x+' 1168'} stroke={[I,D,'#ce7a20'][i]} strokeWidth="12" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-u}/>
 <g transform={tr(x,1240,u)}><path d="M-123 -80H123L105 76Q0 144 -105 76Z" fill={[I,M,G][i]}/><path d="M-105 -46H105" stroke={P} strokeWidth="5" strokeDasharray="10 10"/><Tx x={0} y={33} color={i?I:P} size={Math.min(39,315/labels[i].length)}>{labels[i]}</Tx></g></g>})}
 <path d="M555 748L410 986H700Z" fill={G}/><path d="M555 748L581 986H700Z" fill={M}/><Tx x={532} y={939} size={92}>%</Tx>
 {split>.2&&<Lines x={693} y={810} k={.72}/>}</g>:<g>
 <Card x={280} y={590} w={363} label="Dana rutin" c={G} k={pop(a)}/><Card x={744} y={590} w={375} label="Surplus" c={M} k={pop(a,.27)}/>
 <path d="M280 653Q280 761 619 809M744 653Q744 760 619 809V866" strokeWidth="12" fill="none" stroke={D} pathLength="1" strokeDasharray="1" strokeDashoffset={1-lift}/>
 <Actor x={228} y={972} k={.73} t={t} look={1} r={[210,134-54*lift]} tilt={-10+14*lift}/>
 <Tank x={402} y={841} w={491} h={371} v={.05+.9*level/values[1]} t={t}/>
 <Tx x={650} y={1044} size={72}>{level<.5?'Likuid':Math.round(level)+' bulan'}</Tx><Tx x={650} y={1120} size={38}>{level<.5?'Mudah dicairkan':'biaya hidup'}</Tx>
 <g transform={tr(407,1016,pop(a,3.4))}><path d="M0 -77L64 -54V3Q60 56 0 84Q-62 56 -64 3V-54Z" fill={G}/><path d="M-28 -1L-5 24 33 -24" fill="none" strokeWidth="14"/></g>
 <g opacity={step(a,3.1)}><Tx y={1345} x={605} size={40} color={D}>Contoh target {values[0]}–{values[1]} bulan</Tx></g>
 </g>}</g>
}
function Solo({id,t,u,labels}){
 const v=pop(u),spark=step(u,0,.32),thinking=id==='ST03',panic=id==='ST20',walk=id==='ST19',cheer=id==='ST18',talk=id==='ST02'
 const k=cheer?Math.max(0,1-((u-.36)/.36)**2):0
 const lift=cheer||panic||id==='ST01'
 return <g><Floor/>
 <Actor t={t} x={walk?225+t*82:510} y={851-109*k} walk={walk?1:0} mood={panic||id==='ST01'&&spark>.5?'shock':thinking?'sad':'happy'} tilt={thinking?-12:7*sin(t*3)} look={walk||thinking?1:0}
  r={thinking?mix([148,287],[45,112],spark):walk?[114+80*sin(t*8),292]:mix([123,310],lift?[207,52]:[175,4],spark)}
  l={walk?[-106-79*sin(t*8),280]:mix([-125,305],lift?[-193,40]:[-205,170],spark)}
  rp={talk?-80:null}/>
 {thinking?<g transform={tr(735,679,v,-12)}><Tx x={0} y={20} size={166} color={D}>?</Tx></g>:labels.length?<Card x={510} y={590} w={729} label={labels[0]} c={panic?R:cheer?M:G} k={v} size={52}/>:<Lines x={650} y={770} k={v}/>}
 {cheer&&Array.from({length:26},(_,i)=><rect key={i} transform={tr(115+i*32,730+((i*179+t*220)%556),spark,145*t+i*30)} width="14" height="32" fill={[R,G,M][i%3]} stroke="none"/>)}</g>
}
function Board({t,id,u,labels,values,partner,beat}){
 const q=step(u,0,1.45),two=id==='ST17'
 const hi=Math.max(...values,1)
 return <g><Floor/>
 <Actor t={t} x={two?274:248} y={two?922:972} k={two?.84:.74} r={[196,63+sin(t*4)*30]} rp={-28} tilt={8*sin(t*2)} look={1}/>
 {two?<><Actor alias={partner} t={t+.3} x={753} y={922} k={.84} l={[-197,56+24*sin(t*4)]} lp={-132} look={-1} tilt={-9}/>
 {labels.map((l,i)=><Card key={i} x={288+i*447} y={649} c={i?M:G} label={l} w={397} r={i?5:-5} k={beat==='choice'?pop(t,1.2+i*1.5):pop(u,.5*i)}/>)}</>:
 id==='ST14'?<g transform={tr(644,872,pop(u),-4)}><rect x="-275" y="-175" width="550" height="337" rx="55" fill={G}/><Tx x={0} y={-10} size={Math.min(118,700/labels[0].length)}>{labels[0]}</Tx><Tx x={0} y={80} size={48}>{labels[1]}</Tx></g>:
 id==='ST15'?labels.map((l,i)=><g key={i} transform={tr(638,689+175*i,beat==='checklist'?pop(t,[.55,2.58,4.13][i]):pop(u,i*.62))}><rect x="-256" y="-64" width="536" height="128" rx="20" fill={P}/><path d="M-218 0l20 19 37 -47" stroke={D} strokeWidth="14" fill="none"/><Tx x={-134} align="start" y={14} size={Math.min(42,555/l.length)}>{l}</Tx></g>):
 labels.map((l,i)=>{const h=values[i]/hi*401*q;return <g key={i} transform={tr(469+i*184,1155)}><rect x="-63" y={-h} width="126" height={h} rx="12" fill={[M,G,R][i]}/><Tx x={0} y={-h-31} size={37}>{values[i]}</Tx><Tx x={0} y={72} size={37}>{l}</Tx></g>})}</g>
}
function Backdrop({env}){
 return <g stroke="#ac9976" opacity=".22" strokeWidth="6" fill="none">
 {env==='city'?Array.from({length:9},(_,i)=><g key={i} transform={tr(i*134-35,900+sin(i*2)*170)}><rect width="120" height={480-170*sin(i*2)}/><path d="M36 50h14m24 0h14M36 100h14m24 0h14M36 150h14m24 0h14" strokeWidth="18"/></g>):env==='office'?<path d="M0 610H256V941H0M132 610V941M0 781H256M875 535V1300M875 763H1080M875 963H1080M924 757V602M950 758V641M965 753L1022 609" />:env==='home'?<path d="M31 1370L16 1200H146L126 1370ZM85 1200Q-24 956 9 931Q97 940 85 1200Q86 930 170 920Q189 1049 85 1200M950 1298V733M866 733L910 599H994L1038 733Z"/>:null}
 </g>
}
function Atmos({cfg,t}){
 const x=-45*step(t,0,5)
 if(cfg.environment==='paper')return null
 return <g transform={tr(x,0)} strokeWidth="5" opacity=".37" stroke="#9c8f72">
 <path d="M-60 1300H1190V1430H-60Z" fill="#e7cd9f" stroke="none"/>
 <g transform={tr(70,610)}><rect width="282" height="492" rx="115" fill="#bcdad4"/><circle cx="143" cy={148-t*8} r="72" fill="#ffcd6e" stroke="none"/><path d="M0 262H282M141 0V492" fill="none"/><path d="M-25 496H308" strokeWidth="16"/></g>
 <g transform={tr(980,1315,1,4*sin(t*1.5))}><path d="M0 -92Q-149 -304 -94 -315Q2 -290 0 -92Q40 -360 112 -329Q138 -259 0 -92" fill="#77a988"/><path d="M-68 -120H68L46 0H-46Z" fill="#e39974"/></g>
 {cfg.environment==='office'&&<g fill="#e5b474"><path d="M730 776H1090M716 922H1090" strokeWidth="15"/>{[0,1,2,3,4].map(i=><rect key={i} x={770+43*i} y={656+12*(i%3)} width="36" height={115-12*(i%3)} fill={i%2?M:G}/>)}</g>}
 </g>
}
function Accent({cfg,t,u}){
 const {beat}=cfg,q=step(t,2.85,.4)
 if(beat==='calendar')return <g>
 <g transform={tr(246,840,0.9,-7+2*sin(t*3))} strokeWidth="8"><rect x="-126" y="-156" width="252" height="304" rx="32" fill={I}/><rect x="-135" y="-169" width="252" height="304" rx="32" fill={P}/><path d="M-135 -79v-56q0 -34 34 -34H83q34 0 34 34v56Z" fill={q<.5?M:R}/><path d="M-71 -195v56M54 -195v56" strokeWidth="19"/><g transform={'scale(1 '+Math.abs(1-2*q)+')'}><Tx x={-9} y={31} size={77}>{cfg.calendar[q<.5?0:1]}</Tx><path d={q<.5?'M-57 73l28 26 63 -51':'M-34 57l54 45M20 57l-54 45'} stroke={q<.5?D:R} fill="none" strokeWidth="14"/></g></g>
 <g transform={tr(812,1050,1,6)} strokeWidth="8"><rect x="-112" y="-86" width="224" height="300" rx="40" fill={P}/><rect x="-115" y="-106" width="230" height="48" rx="15" fill={M}/>{Array.from({length:6},(_,j)=><Coin key={j} x={j%2?43:-43} y={155-Math.floor(j/2)*68-410*step(t,3.04+j*.09,.55)} k={.68*(1-step(t,3.24+j*.09,.33))} r={j*17}/>)}</g></g>
 if(beat==='pressure')return <g transform={tr(813,973,pop(t,.24),8)} strokeWidth="8"><rect x="-56" y="-202" width="112" height="404" rx="50" fill={P}/><rect x="-37" y={178-351*step(t,.2,2.2)} width="74" height={351*step(t,.2,2.2)+1} rx="34" fill={u>0?R:G}/><Tx x={0} y={-229} size={88} color={R}>!</Tx></g>
 if(beat==='notification'&&t<2.05)return <g transform={tr(665+530*step(t,1.63,.42),915,pop(t,.01),6+sin(t*28)*2)} strokeWidth="10">
 <rect x="-181" y="-320" width="362" height="640" rx="54" fill={I}/><rect x="-161" y="-297" width="322" height="586" rx="42" fill="#ffedcb"/><path d="M-50 -271H50" strokeWidth="20"/><Tx x={0} y={-142} size={52}>{cfg.promo}</Tx>
 <circle r="104" cy="12" fill={R}/><Tx x={0} y={56} size={131} color={P}>%</Tx><Card x={0} y={194} w={395} h={94} c={G} label="Promo kilat!" k={pop(t,.4)} r={-9}/></g>
 if(beat==='milestones')return <g>{[0,1,2,3].map(j=><g key={j} transform={tr(145+j*154,1280,pop(t,.58+j*1.36))}><Coin x={0} y={-55*Math.abs(sin(t*4))} k={.67} r={-10}/></g>)}</g>
 if(beat==='celebrate')return <g>{Array.from({length:32},(_,i)=>{let z=step(t,3.62+(i%4)*.045,1.28);return <rect key={i} transform={tr(516+Math.cos(i*4)*540*z,1200-(420+i%6*85)*sin(z*2.7)+125*z,step(z,0,.08),i*31+z*260)} width="16" height="39" rx="5" stroke="none" fill={[R,M,G,D][i%4]}/>})}</g>
 return null
}
function Bridge({cfg,t}){
 const p=step(t,4.72,.28)
 if(cfg.transition==='coin'&&t>4.48||cfg.incoming==='coin'&&t<.42){
 const z=t>4.48?t-5:t
 return <Coin x={z<0?L(710,540,step(z,-.52,.52)):L(540,230,step(z,0,.42))} y={z<0?L(1060,940,step(z,-.52,.52)):L(940,1040,step(z,0,.42))} k={z<0?step(z,-.52,.52)**3*24:(1-step(z,0,.42))**3*24} r={z*240}/>
 }
 return <g>{cfg.transition==='page'&&<path d={'M'+(1340-p*1380)+' 0h1400v1920H'+(1100-p*1380)+'Z'} fill={G} stroke="none"/>}{cfg.incoming==='page'&&t<.3&&<rect width="1180" height="1920" x={-1180*step(t,0,.3)} fill={G} stroke="none"/>}</g>
}


function Stage({s,time,cfg}){
 const {componentId:id,character,labels=[],values=[],at}=s.actions[0]
 const d=s.end-s.start,p=(time-s.start)/d,t=p*6,u=(time-at)*6/d
 const cam=s.camera.movement,zoom=cfg?1+(cfg.zoom-1)*step(cam==='pull'?1-p:p,0,.96):cam==='push'?1+p*.045:cam==='pull'?1.045-.045*p:1
 const x=(cam==='pan-left'?-1:cam==='pan-right'?1:0)*(p-.5)*72
 const args={id,t,u,beat:cfg?.beat,labels,values,partner:s.visibleCharacters[1]}
 return <Cast.Provider value={character}><g transform={tr(x+510*(1-zoom),950*(1-zoom),zoom)}>
 <Backdrop env={cfg?.environment??s.setting.environmentId}/>
 {shopping[id]?<Shopping id={id} time={time} scene={s} Actor={Actor} labels={labels}/>:id==='ST04'||id==='ST05'?<Work {...args} busy={u} u={id==='ST04'?-10:u}/>:
 id==='ST06'?<Shop {...args} rise={u-1}/>:
 id==='ST07'?<Graph {...args}/>:
 id==='ST08'?<Divide {...args} liquid={u} u={t-4.7}/>:
 ['ST09','ST10','ST11'].includes(id)?<Flow {...args} phase={Number(id.slice(2))-9}/>:
 id==='ST12'?<Vault {...args}/>:
 id==='ST13'?<Vote {...args}/>:
 ['ST14','ST15','ST16','ST17'].includes(id)?<Board {...args}/>:<Solo {...args}/>}
 {cfg&&<Accent cfg={cfg} t={5*p} u={u}/>}
 </g></Cast.Provider>
}
function Subtitles({cue,time,caption,safe}){
 if(!cue)return null
 const words=cue.text.split(' '),count=Math.ceil(words.length/3)
 const groups={}
 const boundary=k=>groups[cue.id]?.[k]??Math.round(k*words.length/count)
 let k=0
 while(k+1<(groups[cue.id]?.length-1||count)&&time>=cue.starts[boundary(k+1)])k++
 const first=boundary(k),group=words.slice(first,boundary(k+1)),active=cue.starts.findLastIndex(t=>time>=t)
 return <div style={{position:'absolute',top:caption.y*.84375-56,left:safe.x*.84375,right:1080-(safe.x+safe.w)*.84375,textAlign:'center'}}><div style={{display:'inline-block',padding:'13px 28px 17px',borderRadius:20,background:'#172f49',fontSize:Math.min(caption.font_size*.84375,1360/group.join(' ').length),fontWeight:700,whiteSpace:'nowrap'}}>
 {group.map((w,i)=><span key={i} style={{color:active===i+first?G:'white'}}>{i?' ':''}{w}</span>)}</div></div>
}
export function MapperFrame({plan,clock}){
 const {book,anchors:at,caption,safe}=plan.director
 const sc=book.scenes.find(s=>clock>=s.start&&clock<s.end),n=book.scenes.indexOf(sc)+1,t=clock-sc.start
 const rows=plan.director.visual?.scenes,cfg=rows?.[n-1],phase=5*t/(sc.end-sc.start)
 const cue=plan.cues.find(c=>clock>=c.start&&clock<c.end)
 const {tag,title:a,subtitle:b}=sc.overlay
 const titleT=t,modern=!!shopping[sc.actions[0].componentId],I=modern?'#1F3552':'#172f49',G=modern?'#D99B52':'#ffbf4e',D=modern?'#6E472B':'#23695c'
 return <AbsoluteFill style={{background:modern?'#F2DEC4':'#fff4df',color:P,fontFamily:font}}>
 <svg width="1080" height="1920" viewBox="0 0 1080 1920" stroke={I} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
 <defs><radialGradient id="shade" r="71%"><stop offset="23%" stopColor="#965326" stopOpacity="0"/><stop offset="75%" stopColor="#955420" stopOpacity=".09"/><stop offset="100%" stopColor="#633518" stopOpacity=".29"/></radialGradient><pattern id="grid" width="52" height="52" patternUnits="userSpaceOnUse"><path d="M0 52V0H52" stroke="#987849" strokeWidth="2" opacity=".115" fill="none"/></pattern></defs>
 <rect width="1080" height="1920" fill="url(#grid)" stroke="none"/>
 {cfg&&<>
   <rect width="1080" height="1920" fill="url(#shade)" stroke="none"/>
   <Atmos cfg={cfg} t={phase}/>
   <g stroke="none">{rows.length<=32?rows.map((r,i)=><rect key={r.scene} x={96+888*i/rows.length} y="119" width={888/rows.length-10} height="10" rx="5" fill={i<n?D:'#decbad'}/>):<rect x="96" y="119" width={888*n/rows.length} height="10" rx="5" fill={D}/>}</g>
 </>}
 <g transform={tr(0,30*(1-pop(titleT+.09)))} opacity={step(titleT,-.08,.28)}>
 <path d="M95 168Q283 151 494 164L489 218Q249 213 93 226Z" fill={G} stroke="none"/>
 <Tx x={104} y={204} align="start" color={I} size={Math.min(32,556/tag.length)}>{tag}</Tx>
 <Tx x={90} y={333} color={I} size={Math.min(85,1180/a.length)} align="start">{a}</Tx>
 <Tx x={88} y={432} align="start" size={Math.min(82,1180/b.length)} color={D}>{b}</Tx>
 <path d="M100 461Q388 444 674 458" fill="none" stroke={G} strokeWidth="11" pathLength="1" strokeDasharray="1" strokeDashoffset={1-step(titleT,.06,.5)}/>
 </g>
 <Directed.Provider value={!!cfg}><Palette.Provider value={modern}><Stage s={sc} time={clock} cfg={cfg}/></Palette.Provider></Directed.Provider>
 {cfg&&<Bridge cfg={cfg} t={phase}/>}
 </svg>
 <Subtitles cue={cue} time={clock} caption={caption} safe={safe}/>
 </AbsoluteFill>
}
function Film({plan}){return <MapperFrame plan={plan} clock={useCurrentFrame()/30}/>}
registerRoot(()=> <Composition id="Reel" component={Film} width={1080} height={1920} fps={30} durationInFrames={30} calculateMetadata={({props})=>({durationInFrames:Math.round(props.plan.duration*30)})}/>)
