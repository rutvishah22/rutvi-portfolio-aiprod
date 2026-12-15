import React from 'react'
const many=(n:number,fn:(i:number)=>React.ReactNode)=>Array.from({length:n},(_,i)=><React.Fragment key={i}>{fn(i)}</React.Fragment>)
const rand=(i:number)=>Math.abs(Math.sin(i*769.9+45)*173.623)%1
function Bridge(){
return <g stroke="var(--stone)" fill="none">
{[-85,269,623].map((x,i)=><g key={i} transform={'translate('+x+' 0)'}>
{[0,13].map(dx=><g key={dx} transform={'translate('+dx+' 0)'}>
<path d="M0 99 Q177 263 354 99" strokeWidth="2.4"/>
{many(28,j=>{let t=j/28;return <path strokeWidth=".7" d={'M'+354*t+' '+(99+328*t*(1-t))+'V189'}/>})}
{many(9,j=><path strokeWidth=".75" d={'M0 99 L'+(j*15+17)+' 189 M354 99 L'+(337-j*15)+' 189'}/>)}
</g>)}
<path strokeWidth="6" d="M0 190H354"/><path d="M0 184H354 M0 196H354"/>
{many(35,j=><path d={'M'+10*j+' 184l5 6 5-6'} />)}
{i>0&&<g fill="var(--stone)">
<path fillRule="evenodd" d="M-19 239V211H-15V91H28V211H32V239Z M-10 186H2V127Q2 118-4 111Q-10 118-10 127Z M10 186H22V127Q22 118 16 111Q10 118 10 127Z"/>
<path stroke="var(--lit)" strokeWidth="3" d="M-17 93H30M-16 101H29M-18 210H31M-13 106V182M6 108V182M25 106V182"/>
{many(14,j=><path stroke="var(--lit)" opacity=".55" d={'M-14 '+(110+j*5)+'h4m14 0h4m15 0h4'}/>)}
<path d="M6 91V71"/><path fill="#ee535c" stroke="none" d="M6 71q8 3 17 0v8q-8 3-17 0Z"/>
</g>}
</g>)}
{many(42,i=><circle className="lights" cx={i*20+120} cy={190} r="1.7" fill="#fff598" stroke="none"/>)}
</g>}
function Water(){
return <>
<rect width="1200" height="320" fill="url(#sky)"/>
<circle cx="753" cy="119" r="61" fill="#fffac0" opacity=".19"/>
<circle cx="753" cy="119" r="41" fill="var(--sun)"/>
<circle className="lights" cx="769" cy="106" r="36" fill="#293466" clipPath="url(#disc)"/>
{many(60,i=><circle className="lights" cx={200+rand(i)*800} cy={rand(i+25)*150} r={rand(i)*1.6} fill="white"/>)}
<g fill="white" opacity=".72" className="cloud">
{[310,498,820].map((x,i)=><path key={i} transform={'translate('+x+' '+[70,125,84][i]+')'} d="M-85 0q20-6 32-5q9-14 30-10q22-34 52 0q22-5 36 8l44 6Z M-45 6h83l-36 3Z"/>)}</g>
{many(73,i=>{let h=18+rand(i+1)*60+(i%12===0?35:0)
return <g transform={'translate('+(100+i*14)+' '+(225-h)+')'} fill="var(--city)" opacity={.38+rand(i+3)*.58}><path d={'M0 '+h+'V0h4v-5h7v5h8v'+h}/>{many(Math.floor(h/8),j=><path stroke="var(--lit)" strokeWidth="2" strokeDasharray="2 3" d={'M3 '+(j*8+5)+'h13'}/>)}</g>})}
<path fill="var(--deep)" d="M0 213Q130 203 280 216T600 212T1000 214L1200 220V330H0Z"/>
<rect y="220" width="1200" height="131" fill="url(#sea)"/>
<Bridge/>
<Ripples/>{many(125,i=>{let x=125+rand(i)*950,y=223+rand(i+515)*113;return <path stroke={i%3?'white':'var(--deep)'} opacity={rand(i+2)*.25} strokeWidth={.6+rand(i+10)*2.7} d={'M'+x+' '+y+'l'+(rand(i+42)*47+3)+' -1'}/>})}
{[[503,258,1],[839,238,.64]].map(([x,y,s])=><g key={x} transform={'translate('+x+' '+y+') scale('+s+')'}><g className="boat"><path fill="#fff" d="M0-43V-5H-22Z M4-35V-5H16Z"/><path fill="#e94e5e" d="M-26-3H21L13 3H-19Z"/><path stroke="#34435b" d="M1-45V0"/></g></g>)}
<path d="M544 60q10-3 16 6q4-10 14-11M585 87q7-2 11 4q3-7 10-8M470 95q7-1 11 5q3-7 10-7" stroke="var(--ink)" fill="none" strokeWidth="2.3"/>
</>}
function Curtain(){return <g className="curtain">
<path fill="url(#fabric)" d="M122 0H339Q323 114 201 221Q241 297 300 328Q240 345 145 333Z"/>
{many(9,i=><path d={'M'+(158+i*21)+' 0 Q'+(161+i*20)+' 112 '+(146+i*7)+' 220Q'+(151+i*10)+' 292 '+(143+i*18)+' 333'} stroke={i%2?'white':'#859dd0'} strokeWidth={i%2?9:4} opacity={i%2?.51:.22} fill="none"/>)}
<path d="M143 209q36 17 64 6l-2 10q-35 6-63-7Z" fill="#7e98ca"/>
</g>}
export default function Scene(){return <svg className="scene" viewBox="0 0 1200 445" role="img" aria-label="A desk overlooking sparkling blue water and the Brooklyn Bridge, with a New York print, coffee and flowers">
<defs><clipPath id="disc"><circle cx="753" cy="119" r="41"/></clipPath>
{[['sky','var(--top)','var(--bottom)'],['sea','var(--deep)','var(--blue)'],['fabric','#ffffffed','#f4f8ff88'],['desk','var(--desk)','var(--paper)']].map(([id,a,b])=><linearGradient key={id} id={id} x2="0" y2="1"><stop stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>)}
<linearGradient id="fade"><stop stopColor="white" stopOpacity="0"/><stop offset=".12" stopColor="white"/><stop offset=".88" stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></linearGradient>
<mask id="edge"><rect width="1200" height="445" fill="url(#fade)"/></mask>
<clipPath id="window"><rect x="166" y="10" width="868" height="318" rx="5"/></clipPath>
</defs>
<g className="room">
<path fill="var(--wall)" d="M0 0H1200V365H0Z"/>
<g clipPath="url(#window)"><g className="outdoors"><Water/></g></g>
{[false,true].map(f=><g key={String(f)} transform={f?'translate(1200) scale(-1 1)':''}>
<path d="M149 0h22v325h-22z" fill="var(--paper)" stroke="#9eb3da" strokeWidth="3"/>
<path d="M171 8l53 12v285l-53 18ZM180 20v284l36-7V30Z" fillRule="evenodd" fill="var(--paper)" stroke="#8ca8d4"/>
<Curtain/></g>)}
<path fill="var(--paper)" stroke="#9cb4da" strokeWidth="2" d="M117 323H1083L1115 338H85Z"/>
<path fill="url(#desk)" d="M0 339H1200V445H0Z"/>
<path fill="#7392c2" opacity=".17" d="M180 340h96L58 439H0ZM500 340h40L270 443h-53ZM963 340h66L822 441H699Z"/>
</g>
<g className="objects"><Desk/></g></svg>}

function Desk(){return <g stroke="#2c3958" strokeWidth="1.7" strokeLinejoin="round">
<g transform="translate(41 62) rotate(-7 58 70)">
<path fill="#304b86" opacity=".15" stroke="none" d="M4 7h121v153H4Z"/>
<path fill="white" stroke="#bdc9de" d="M0 0h120v155H0z"/>
<path fill="#ffafc5" stroke="none" d="M6 6h108v143H6z"/>
<circle cx="85" cy="57" r="16" fill="#fff48f" stroke="none"/>
{many(8,i=><g transform={'translate('+(7+i*13)+' '+(85-rand(i)*27)+')'}><rect width="13" height="56" fill={['#cee2ff','#cba2c8','#ffe6f6'][i%3]}/>{many(7,j=><path strokeDasharray="2 2" d={'M2 '+(4+6*j)+'h10'}/>)}</g>)}
<path fill="#ecf7ff" d="M39 121V70h4V57h4l3-20 3 20h4v13h4v51Z"/>
<path d="M46 72v43m5-48v47m5-42v43M7 112h106v36H7Z" fill="#717ead"/>
<path fill="#ffcf38" d="M16 134v-9l19-3 10-12h30l10 11 18 4v10Z"/><path fill="white" d="M43 121l6-8h10v8ZM64 113h9l7 8H64Z"/>
<circle cx="36" cy="134" r="6"/><circle cx="85" cy="134" r="6"/>
<path d="M35-8h51v17H35Z" fill="#aacbf4" opacity=".84" stroke="none"/></g>
<g fill="#5472ad" opacity=".21" stroke="none"><ellipse cx="362" cy="390" rx="194" ry="10"/><ellipse cx="148" cy="382" rx="61" ry="7"/><ellipse cx="638" cy="405" rx="136" ry="10"/><ellipse cx="924" cy="384" rx="189" ry="11"/></g>
<g transform="translate(205 231)">
<path fill="#b4c7ed" d="M20 142L0 11Q-1 0 10 0H222Q234 0 235 12L253 142Z"/>
<path fill="#dbe5ff" d="M23 138L5 12Q4 4 14 4H221Q230 4 231 14L248 138Z"/>
<path fill="#bac9e9" d="M20 141H253L328 148Q328 156 314 156H37Q21 156 20 141Z"/>
<path d="M47 145H265" stroke="white"/>
<path fill="#fff" stroke="none" d="M122 55Q123 70 140 71Q125 74 125 89Q122 74 107 72Q122 69 122 55"/>
</g><g transform="translate(115 313)">
<path fill="none" strokeWidth="9" stroke="#ce364a" d="M10 14Q-29 7-19 35Q-12 49 14 45"/>
<path fill="#fff" d="M0 3Q2 62 14 66Q35 72 55 65Q65 60 66 3Z"/>
{many(5,i=><path stroke="#e94557" strokeWidth="6" d={'M'+(6+i*13)+' 6l'+(7-i*3.5)+' 56'}/>)}
<ellipse cx="33" cy="4" rx="33" ry="7" fill="#572838" stroke="#e94557" strokeWidth="4"/>
<path className="steam" fill="none" stroke="#93a7ce" strokeWidth="3" d="M23-7q9-9 0-17t0-20M40-9q8-7 0-13t0-15"/></g>
<g transform="translate(531 359) rotate(4)">
<path fill="#294584" d="M31 0L214-5L242 42L0 51Z"/><path fill="#fff" d="M31-5L210-9L238 36L2 45Z"/>
<path fill="#fff" d="M32-9Q105-16 122-6Q151-16 208-13L235 30Q165 30 120 39Q90 31 4 39Z"/>
<path d="M122-6l-2 45"/>{many(5,i=><path fill="none" stroke="#adc2e3" strokeWidth="1" d={'M'+(35-i*4)+' '+(i*7)+'q48-5 75 1m24-1l68-6'}/>)}
<path stroke="#e54d60" strokeWidth="6" strokeLinecap="round" d="M159 35l51-39"/><path d="M157 35l-7 6" strokeWidth="3"/></g>
<g transform="translate(827 231)">
<path fill="#813445" d="M101 66l41 81h-26l-33-54Z"/>
<rect width="120" height="148" rx="5" fill="#bb374a"/>
<rect x="4" y="3" width="111" height="140" rx="3" fill="#ff6874"/>
<rect x="11" y="10" width="97" height="126" fill="#fff"/>
<rect x="17" y="16" width="85" height="114" fill="#ffc9d8" stroke="none"/>
<path fill="white" stroke="none" d="M29 27l2 7 6 1-6 2-2 7-2-7-6-2 6-1ZM90 65l2 6 5 1-5 2-2 6-2-6-5-2 5-1Z"/></g>
<g transform="translate(1053 320)">
{[[0,-119],[-51,-87],[45,-101],[9,-65],[60,-50]].map(([x,y],i)=><g key={i}>
<path stroke="#357656" strokeWidth="3" fill="none" d={'M0 48Q0-35 '+x+' '+y}/>
<g transform={'translate('+x+' '+y+') rotate('+(i*43)+')'}>{many(8,j=><ellipse transform={'rotate('+j*45+')'} cy="-13" rx="6" ry="13" strokeWidth="1" fill={i%2?'#fff':'#ff829e'}/>)}<circle r="7" fill="#ffcd37"/></g></g>)}
<path fill="#468a62" d="M0-8Q-12-57-64-55Q-42-15 0-8Q14-54 52-45Q39-11 0-8"/>
<path fill="#548ef4" fillOpacity=".82" d="M-16-13H16V2C16 18 43 23 34 54Q29 68 0 66Q-31 67-34 53C-43 23-16 18-16 2Z"/>
<path stroke="white" strokeWidth="4" fill="none" d="M-10-8v14M-16 22q-15 15-8 29"/></g>
</g>}

export function Ru(){return <svg viewBox="0 0 90 126" aria-hidden="true">
<g stroke="#252039" strokeWidth="3.1" fill="none" strokeLinecap="round" strokeLinejoin="round">
<g className="legs">
<path className="left" d="M35 73L31 106L19 111L36 113L37 105"/>
<path className="right" d="M54 74L57 112L72 109L58 104"/>
</g>
<g className="flower">
<path fill="#ffd34e" strokeWidth="1.5" d="M43 24C48-5 78 5 70 32C96 24 96 57 72 60C92 82 63 95 47 74C36 98 5 85 19 62C-6 62-2 30 21 35C11 11 34 3 43 24Z"/>
<g className="eyes" stroke="none" fill="white">
<ellipse cx="36" cy="43" rx="8.2" ry="10"/><ellipse cx="55" cy="43" rx="8.2" ry="10"/>
<g fill="#211d32" className="pupils"><ellipse cx="36" cy="44" rx="5.2" ry="7"/><ellipse cx="55" cy="44" rx="5.2" ry="7"/></g></g>
<path d="M36 59q9 9 19-1"/><path fill="#ed7991" stroke="none" d="M46 47l-4 7h8Z"/>
<path stroke="#ed8291" d="M24 54l5-1m33 0 5 1"/>
<path d="M65 63Q91 65 81 77l-4-2m4 2 3 2"/>
<g className="hello"><path d="M22 61Q3 62 6 42m0 1-4-4m4 4 2-7m-2 7 6-3"/></g>
</g></g></svg>}

function Ripples(){
 const ref=React.useRef<HTMLCanvasElement>(null)
 React.useEffect(()=>{
 const canvas=ref.current!,ctx=canvas.getContext('2d')!
 ctx.scale(2,2)
 const calm=matchMedia('(prefers-reduced-motion: reduce)')
 let id=0,prev=-100,visible=true
 function draw(ms:number){
 if(!visible)return
 if(!calm.matches)id=requestAnimationFrame(draw)
 if(ms-prev<33)return
 prev=ms
 const time=ms*.001
 ctx.clearRect(0,0,868,108)
 const glow=ctx.createRadialGradient(587,53,0,587,53,110)
 glow.addColorStop(0,'#fffddc66');glow.addColorStop(1,'#fffef000')
 ctx.fillStyle=glow;ctx.fillRect(0,0,868,108)
 for(let i=0;i<2100;i++){
 const depth=rand(i+233),phase=rand(i+471)*16
 const x=(i<1200?rand(i)*868:587+(rand(i)-.5)*(80+depth*209))+Math.sin(time+phase)*5
 const y=depth*108+Math.sin(time*1.8+phase)*1.3
 const wave=Math.sin(x*.054+y*.54+time*2.1)+Math.sin(phase+time*3.3)+Math.sin(y*.89-time*2)
 const strength=Math.exp(-(((x-587)/(26+depth*83))**2))
 const light=Math.max(0,(wave+1.6*strength-1.4)/3)
 ctx.fillStyle=light>.1?'#fffef7':i%2?'#daffff':'#234e7d'
 ctx.globalAlpha=Math.min(1,.07+light*1.45)
 ctx.fillRect(x,y,(2+depth*12)*(.3+rand(i+39)),.45+depth*.7+light)
 if(light>.84){ctx.fillRect(x+3,y-2,1,6)}
 }
 ctx.globalAlpha=1
 }
 function start(){cancelAnimationFrame(id);prev=-100;draw(performance.now())}
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start()})
 observer.observe(canvas);calm.addEventListener('change',start)
 return ()=>{observer.disconnect();cancelAnimationFrame(id);calm.removeEventListener('change',start)}
 },[])
 return <foreignObject x="166" y="220" width="868" height="108"><canvas ref={ref} width="1736" height="216" style={{width:'100%',height:'100%'}}/></foreignObject>
}