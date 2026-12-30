import React from 'react'
import {spring,lerp,smoothstep} from './motion.js'

const navy='#1F3552',sage='#6B7A5A',gold='#D99B52',brown='#6E472B'
const ivory='#FFF9F0', wheat='#F2DEC4', leaf='#C9D5BC', sun='#FFDF99',clay='#D9A07D'
const {sin,cos,PI}=Math
const tr=(x,y,k=1,r=0)=>'translate('+x+' '+y+') rotate('+r+') scale('+k+')'
const pct=(v,a,d=.5)=>smoothstep(a,a+d,v)
const bounce=(v,a=0)=>Math.max(0,spring(v-a,{stiffness:190,damping:15}))
const hand=(a,b,v)=>a.map((p,i)=>lerp(p,b[i],v))
const range=n=>Array.from({length:n},(_,i)=>i)
function Word({x=0,y=0,s=42,w=360,fill=navy,children}){
 const v=String(children)
 return <text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontFamily="Comic Sans MS" fontWeight="bold" fill={fill} stroke="none" fontSize={s} {...(v.length*s*.72>w?{textLength:w,lengthAdjust:'spacingAndGlyphs'}:{})}>{v}</text>
}
function Ribbon({x=0,y=0,w,k=1,c=ivory,r=0,children}){
 return <g transform={tr(x,y,k,r)} strokeWidth="7">
 <rect x={-w/2+6} y="-34" width={w} height="84" rx="17" fill={navy}/>
 <rect x={-w/2} y="-42" width={w} height="84" rx="17" fill={c}/>
 <Word w={w-32} s={42}>{children}</Word></g>
}
export function Spark({x=0,y=0,k=1,r=0,c=gold}){
 return <path transform={tr(x,y,k,r)} d="M0 -45 L12 -14 46 -13 20 9 29 43 0 24 -29 43 -20 9 -46 -13 -12 -14Z" strokeWidth="5" fill={c}/>
}
function Impact({x,y,k=1,r=0}){
 return <path transform={tr(x,y,k,r)} d="M0 -12L8 -71M25 0L68 -47M38 28L93 18" fill="none" strokeWidth="11"/>
}
function Box({x=0,y=0,k=1,r=0,c=gold}){
 return <g transform={tr(x,y,k,r)} strokeWidth="8">
 <path d="M-98 -48L-68 -82H71L98 -48V72H-98Z" fill={c}/>
 <path d="M-98 -48H98L71 -82H-68Z" fill={sun}/>
 <path d="M-19 -80H17L26 -48V-4L0 -15 -25 -4V-48Z" fill={ivory} strokeWidth="5"/>
 <rect x="24" y="20" width="51" height="32" rx="3" fill={ivory} strokeWidth="4"/>
 <path d="M-76 49H-41M-76 32H-54" strokeWidth="6"/></g>
}
function Bag({x=0,y=0,k=1,r=0,c=leaf}){
 return <g transform={tr(x,y,k,r)} strokeWidth="9">
 <path d="M-43 -65Q-43 -183 0 -175Q43 -183 43 -65" fill="none"/>
 <path d="M-81 -91H80L104 88H-103Z" fill={c}/>
 <path d="M58 -88L69 64 102 86H-100" fill="none" strokeWidth="5"/>
 <path d="M-46 -65Q-46 16 0 16Q42 16 42 -65" fill="none"/></g>
}
function Icon({index,x,y,k=1,feed=false}){
 return <g transform={tr(x,y,k)} strokeWidth="8">
 {index===1?<Bag c={clay} k={.85} y={27}/>:index===2?<g transform="rotate(13)">
 <rect x="-60" y="-100" width="120" height="200" rx="20" fill={navy}/><rect x="-48" y="-83" width="96" height="147" fill={leaf}/>
 <path d="M-24 17L20 -31M-4 29L27 -4" stroke={ivory}/><circle cy="83" r="6" fill={ivory} stroke="none"/></g>:feed?<g>
 <path d="M-133 36V-20L-85 -33 -46 -91H41L83 -33 133 -9V36Z" fill={gold}/>
 <path d="M-82 -33H78L37 -88H-43Z" fill={ivory}/><path d="M0 -88V-33"/>
 {[-76,76].map(x=><circle key={x} cx={x} cy="36" r="29" fill={navy} strokeWidth="11" stroke={wheat}/>)}</g>:
 <g transform="rotate(-10)"><path d="M-122 -59Q-76 -26 -44 -69L26 -14Q130 4 124 42V66H-123Z" fill={leaf}/><path d="M-121 35H124V66H-123Z" fill={ivory}/><path d="M-30 -47L-51 -23M-1 -28L-21 -6M27 -9L7 12" fill="none"/></g>}
 </g>
}
function Heart({x,y,k=1,r=0,broken=false}){
 return <g transform={tr(x,y,k,r)} strokeWidth="7">
 <path d="M0 72C-173 -29 -49 -115 0 -49C49 -115 173 -29 0 72Z" fill={broken?brown:sage}/>
 {broken&&<path d="M0 -46L-16 -11 9 -5 -8 20 11 22 0 65" stroke={ivory} strokeWidth="9" fill="none"/>}</g>
}
function Storm({x,y,t,k=1}){
 return <g transform={tr(x,y,k,6*sin(t*5))} fill="none" stroke={brown} strokeWidth="6">
 {range(5).map(i=><ellipse key={i} cx={i*25-50} rx={59+8*cos(t*7+i)} ry={32+6*sin(i+t*5)} transform={'rotate('+(23*sin(2*i+t*5))+')'}/>)} </g>
}
// Ballistic descent up to contact, followed by a damped bounce and squash.
function Drop({v,x,y,r,k=1,bag=false,c,height=674}){
 if(v<=0)return null
 const f=Math.min(1,v/.49),dt=Math.max(0,v-.49),settle=Math.exp(-6*dt)
 const dy=-height*(1-f*f)-Math.abs(sin(15*dt))*77*settle
 const squash=.17*settle*sin(28*dt),Obj=bag?Bag:Box
 return <g transform={tr(x+(x<510?-76:76)*(1-f),y+dy,k,r+30*(1-f)*(x<510?1:-1)+settle*8*sin(dt*19))}>
 <g transform={'scale('+(1+squash)+' '+(1-squash)+')'}><Obj c={c}/></g></g>
}
function PileUp({Actor,t,u,labels}){
 const hit=pct(u,.22,.52),alarm=pct(u,.76,.37)
 const pile=[[195,1288,-4,.89],[817,1282,6,.88],[359,1305,5,.71],[667,1303,-7,.77],[248,1136,-11,.89],[803,1134,7,.92],[737,994,-8,.78],[167,979,9,.8],[260,852,-7,.75],[831,855,9,.75]]
 return <g>
 <Actor x={504} y={904+17*hit*sin(t*8)} k={.88} t={t} tilt={hit*13*sin(t*7)} look={hit*sin(6*t)} mood={hit>.25?'shock':'happy'}
 l={hand([-115,317],[-142,1],alarm)} r={hand([121,320],[142,1],alarm)}/>
 {pile.map(([x,y,r,k],i)=><Drop key={i} x={x} y={y} k={k} v={u-i*.24} bag={i%3===1} r={r} c={[gold,leaf,clay,ivory][i%4]} height={y-462}/>)}
 <Impact x={598} y={765} k={alarm*.8} r={-13}/><Impact x={394} y={760} k={alarm*.7} r={-81}/>
 <Ribbon x={510} y={581} c={sun} w={573} k={bounce(u,1.1)} r={-3}>{labels[0]}</Ribbon></g>
}
function Phone({u,t,feed=false,label}){
 const frame=feed?'feedWindow':'shopWindow',click=pct(u,2.32,.22)-pct(u,2.65,.32)
 const y=feed?897:946,x=feed?714:697
 const advance=feed?142*pct(u,.36,.75)+144*pct(u,1.33,.83)+136*pct(u,2.44,.79):226*pct(u,.18,.82)+226*pct(u,1.26,.85)
 return <g transform={tr(x,y,feed?bounce(u):1,feed?0:sin(t*2)*1.2)} strokeWidth="8">
 <rect x="-198" y="-333" width="396" height="666" rx="56" fill={navy}/>
 <rect x="-180" y="-313" width="360" height="626" rx="44" fill={ivory}/>
 <path d="M-42 -291h84" strokeWidth="13"/>
 {feed&&<Word y={-244} w={306} s={35}>{label}</Word>}
 <clipPath id={frame}><rect x="-161" y={feed?-200:-258} width="322" height={feed?442:430} rx="19"/></clipPath>
 <g clipPath={'url(#'+frame+')'}><g transform={tr(0,-advance)}>
 {range(feed?7:4).map(i=><g key={i} transform={tr(0,feed?-120+151*i:-114+226*i)}>
 <rect x="-153" y={feed?-69:-100} width="306" height={feed?138:200} rx="19" fill={[leaf,wheat,sun][i%3]} strokeWidth="5"/>
 <Icon index={[0,2,1][i%3]} feed={feed} k={feed?.53:.74} x={feed?-53:-26} y={feed?4:0}/>
 <Spark x={100} y={-38} r={sin(t*5+i)*19} k={.4+.07*sin(t*5+i)}/>
 {feed?<Heart x={91} y={23} k={.31+.05*sin(t*4+i)}/>:<path d="M86 53h35M104 35v36"/>}
 </g>)}</g></g>
 {feed?<path d="M-55 274h110" strokeWidth="10"/>:<g transform={tr(0,233,1-.12*click)}>
 <rect x="-158" y="-47" width="316" height="94" rx="23" fill={gold}/><Word s={39} w={288}>{label}</Word>
 </g>}</g>
}
function ScrollShop({Actor,t,u,labels}){
 const tap=pct(u,2.22,.35)-pct(u,2.64,.38),fly=pct(u,2.56,1.17),swipe=sin(PI*pct(u,.21,.66))+sin(PI*pct(u,1.29,.68))
 return <g>
 <rect x="110" y="984" width="203" height="254" fill={leaf} rx="42"/><path d="M143 1220v131M301 1220v131M109 1213h289" strokeWidth="17"/>
 <Actor x={278} y={928+3*sin(t*3)} k={.87} t={t} tilt={-16+18*fly} look={1} sit={1} mood={tap>.5||fly>.1?'happy':'sad'} l={[-71,106]} r={[222,226]}/>
 <g opacity={1-fly} transform={tr(242,694,.9,7*sin(t*4))}><path d="M-80 13C-185 -75 175 -115 108 -16S-103 21 -68 -14S66 -61 57 -16S-27 20 -11 -10" fill="none" stroke={brown} strokeWidth="7"/></g>
 <path d="M78 1166H500L493 1211H79Z" fill={gold}/><path d="M105 1212v140M450 1212v140" strokeWidth="17"/>
 <Phone t={t} u={u} label={labels[0]}/>
 <path d={'M460 1124Q506 1168 534 1107L'+(571+83*tap)+' '+(1035-158*swipe+145*tap)} strokeWidth="39" fill="none"/>
 <circle cx={571+83*tap} cy={1035-158*swipe+145*tap} r="17" fill={wheat} strokeWidth="6"/>
 <circle cx="654" cy="1181" r={16+fly*95} fill="none" stroke={gold} opacity={tap}/>
 <Box x={671-201*fly} y={1062-414*fly-65*sin(PI*fly)+9*sin(4*t)} k={bounce(u,2.58)*.88} r={-12*fly}/>
 <Impact x={566} y={620} k={fly*.66}/></g>
}
function StressCart({Actor,t,u,labels}){
 const relief=pct(u,1.54,.32)-pct(u,2.79,.33),breaks=pct(u,2.72,.25),roll=1-spring(u,{stiffness:122,damping:17})
 return <g>
 <Actor x={278} y={907+9*sin(3*t)} k={.87} t={t} look={.9} tilt={-10+16*relief} mood={relief>.5?'happy':'sad'} l={[-139,72]} r={[208,91]}/>
 <Storm x={247} y={633} t={t} k={1-.88*relief}/>
 <g transform={tr(685+670*roll,1135)}>
 <path d="M-242 -165h53l61 306h293" strokeWidth="16" fill="none"/>
 {[-105,143].map(x=><g key={x} transform={tr(x,185,1,roll*550)}><circle r="39" fill={navy}/><circle r="22" fill={ivory}/><path d="M0 -20V21" strokeWidth="7"/></g>)}
 {range(5).map(i=><Drop key={i} x={[-67,111,14,125,-75][i]} y={[-76,-66,-160,-176,-215][i]} v={u-.53-i*.19} k={.74} c={[clay,sun,leaf,gold,wheat][i]} bag={i===2||i===3} r={i%2?12:-14} height={451}/>)}
 <path d="M-185 -105H226L178 91H-141Z" fill={leaf}/>
 <path d="M-133 -105l39 196M-47 -105l12 196M39 -105L36 91M136 -105L113 91" strokeWidth="6" stroke={sage}/>
 <Ribbon y={0} x={16} w={441} c={ivory}>{labels[0]}</Ribbon>
 </g>
 <Heart x={610+breaks*12*sin(40*t)} y={690-70*pct(u,2.85,1)} k={1.32*bounce(u,1.52)*(1-pct(u,3.24,.69))} broken={breaks>.26}/>
 <Impact x={716} y={630} k={1.02*breaks*(1-pct(u,3.1,.42))}/></g>
}
function SocialFeed({Actor,t,u,labels}){
 const turn=pct(u,0,.55),reach=pct(u,2.1,.68),grab=pct(u,2.74,.74)
 return <g>
 <Phone feed u={u} t={t} label={labels[0]}/>
 <Actor t={t} x={277+23*reach} y={927} k={.83} look={turn} tilt={turn*15-grab*14} mood={turn>.5?'sad':'happy'}
 r={hand([128,310],[218-53*grab,115+58*grab],reach)} l={[-95,282]}/>
 <g transform={tr(249,639,bounce(u,.71)*.9,-5)} strokeWidth="6">
 <circle cx="72" cy="121" r="11" fill={ivory}/><circle cx="56" cy="86" r="17" fill={ivory}/>
 <path d="M-103 35C-160 28 -139 -47 -90 -38Q-45 -115 13 -70Q94 -109 99 -42C188 -20 127 73 83 52Q-2 109 -103 35Z" fill={ivory}/>
 <Word s={67}>…</Word></g>
 <Bag x={665-196*reach-39*grab} y={900+248*reach+57*grab} k={.84*bounce(u,2.14)} r={-10+grab*19} c={gold}/>
 </g>
}
function FlashSale({Actor,t,u,labels}){
 const run=pct(u,.1,2.44),stop=1-pct(u,2.12,.6),leg=stop*pct(u,0,.28)
 const x=163+215*run,y=1013-20*Math.abs(sin(14*t))*leg,shake=sin(t*43)*stop
 const left=Math.max(0,5-Math.floor(Math.max(u,0)/.62))
 return <g>
 <g transform={tr(712,997,bounce(u)*.96)}>
 <path d="M-169 -123V349H172V-123" fill={ivory}/>
 <path d="M-192 123H195V177H-192ZM-167 188H170V354H-167Z" fill={clay}/>
 <path d="M-205 -118L-159 -213H159L205 -118V-76Q167 -9 125 -76Q85 -9 43 -76Q0 -9 -43 -76Q-85 -9 -125 -76Q-167 -9 -205 -76Z" fill={gold}/>
 <path d="M-125 -76L-97 -212H-34L-43 -76Q-85 -9 -125 -76ZM125 -76L97 -212H34L43 -76Q85 -9 125 -76Z" fill={ivory}/>
 <Ribbon y={-213} w={465} c={sun}>{labels[0]}</Ribbon>
 <g transform={tr(0,-367,1,shake*7)}>
 <path d="M-100 -32Q-135 -127 -34 -104ZM100 -32Q135 -127 34 -104ZM-55 65L-79 108M55 65L79 108" fill={gold}/>
 <circle r="91" fill={ivory}/><path d="M0 -67V0L33 29" transform={'rotate('+Math.max(0,u)*243+')'} fill="none"/><circle r="10" fill={navy}/></g>
 <g opacity={left ? .8+.2*cos(u*10) : 1}><Word s={77} y={31} fill={brown}>{'00:0'+left}</Word></g>
 <Word s={94} y={263}>%</Word></g>
 {[0,1,2].map(i=><g key={i} transform={tr(161+i*145,665+71*sin(t*4+i*2),bounce(u,.16+i*.38),12*sin(t*4+i))}><circle r="57" fill={i%2?leaf:sun}/><Word s={61}>%</Word></g>)}
 <Actor x={x} y={y} k={.67} t={t*1.75} tilt={12+leg*7} look={1} walk={leg} mood={u>0?'shock':'sad'} l={[-148,201+78*leg*sin(t*14)]} r={[191,76]}/>
 <g transform={tr(x+151,y+35,1,-24+8*leg*sin(t*14))}><rect x="-62" y="-39" width="124" height="78" rx="10" fill={sun} strokeWidth="7"/><path d="M-58 -16H58M-41 14H-23"/></g>
 </g>
}
function ImpulseJar({Actor,t,u,labels}){
 const run=pct(u,.1,2.64),swing=pct(u,2.38,.49),loss=pct(u,.13,2.75)
 const x=363+249*run,legs=sin(PI*run),y=932-21*legs*Math.abs(sin(12*t))
 return <g>
 <g transform={tr(232-23*loss,1121,1-loss*.085)}>
 <clipPath id="jarMask"><rect x="-125" y="-173" width="250" height="352" rx="60"/></clipPath>
 <rect x="-125" y="-173" width="250" height="352" rx="60" fill={ivory}/>
 <g clipPath="url(#jarMask)">
 <path d={'M-151 200V'+(-118+243*loss)+'q74 '+(35*sin(t*4))+' 151 0t151 0V200Z'} fill={sage} stroke={sage}/>
 {range(3).map(i=><g key={i} transform={tr(i*57-61,30+149*loss+26*sin(t*3+i),.57)}><circle r="59" fill={gold}/><Word s={49}>Rp</Word></g>)}</g>
 <rect x="-125" y="-173" width="250" height="352" rx="60" fill="none"/>
 <rect x="-105" y="-215" width="210" height="57" rx="17" fill={leaf}/><path d="M-48 -185H48"/>
 <Ribbon x={26} y={-498} w={312} c={leaf}>{labels[0]}</Ribbon></g>
 <Actor t={t*1.6} x={x} y={y} k={.81} walk={legs} tilt={10+legs*11} mood={u>0?'stars':'happy'} look={.45}
 l={[-156,209+legs*72*sin(t*12.8)]} r={hand([150,232],[205,68],run)}/>
 {range(5).map(i=>{
  const age=u-.2-i*.47,fall=Math.min(1,Math.max(0,age/.59)),j=363+249*pct(.2+i*.47,.1,2.64)-31
  return age<=0?null:<g key={i} transform={tr(j-32*fall-22*pct(age,.59,.44),1150+179*fall**2-33*Math.abs(sin(age*10))*pct(age,.58,.13)*(1-pct(age,.78,.4)),.96,fall*245)}><circle r="31" fill={gold} strokeWidth="6"/><Word s={23}>Rp</Word></g>
 })}
 <Bag x={837} y={1278} k={.82} c={clay} r={6}/><Bag x={734} y={1260} k={.87} c={leaf} r={-9}/>
 <Bag x={836-69*swing} y={1112-74*swing+7*sin(4*t)} k={.89} c={gold} r={11-swing*22}/>
 <Impact x={841} y={907} k={.73*swing}/>
 <Ribbon x={724} y={658} w={375} k={bounce(u,.32)} r={-4} c={sun}>{labels[1]}</Ribbon>
 </g>
}
export const shopping={ST21:PileUp,ST22:ScrollShop,ST23:StressCart,ST24:SocialFeed,ST25:FlashSale,ST26:ImpulseJar}

export function Shopping({id,time,scene,Actor,labels}){
 const at=scene.actions[0].at
 // Seconds drive body motion. Leave a short hold even on compressed cues.
 const u=4.5*(time-at)/Math.max(.001,scene.end-at)
 const Scene=shopping[id]
 return <g stroke={navy} strokeWidth="9">
 <clipPath id="actionZone"><rect x="60" y="498" width="910" height="912"/></clipPath>
 <g clipPath="url(#actionZone)">
 <ellipse cx="510" cy="1360" rx="354" ry="24" stroke="none" fill="#C7AD8B" opacity=".55"/>
 <path d="M90 1361Q487 1350 934 1360" fill="none" strokeWidth="7"/>
 <Scene Actor={Actor} t={time-scene.start} u={u} labels={labels}/>
 </g></g>
}
