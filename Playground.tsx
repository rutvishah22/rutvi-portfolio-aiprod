import React from 'react'
import {Companion} from './About'
import './play.css'
const pieces=[
 'Why Prada Is Bringing the Pencil Back in the Age of AI',
 'Why Did Almost Every 2000s Rom-Com Woman Live in New York and Work at a Magazine?',
 'The Anatomy of a Good Outfit (and a really cute blush)',
 'what if we’re the plot twist?',
 'Dear Future Kid'
]
export default function Playground(){
 const screen=React.useRef<HTMLDivElement>(null)
 const audio=React.useRef<AudioContext|null>(null)
 const [sound,setSound]=React.useState(false)
 React.useEffect(()=>()=>{audio.current?.close()},[])
 function click(){
  if(!window.AudioContext)return
  const ctx=audio.current??=new AudioContext()
  if(ctx.state==='suspended')void ctx.resume()
  const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
  osc.type='triangle'
  osc.frequency.setValueAtTime(840,t)
  osc.frequency.exponentialRampToValueAtTime(190,t+.035)
  gain.gain.setValueAtTime(.055,t)
  gain.gain.exponentialRampToValueAtTime(.0001,t+.045)
  osc.connect(gain).connect(ctx.destination)
  osc.start(t)
  osc.stop(t+.05)
 }
 function browse(direction:number){
  const el=screen.current!
  el.scrollBy({top:direction*el.clientHeight*.88,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
  if(sound)click()
 }
 React.useEffect(()=>{document.title='Playground | Rutvi Shah'},[])
 return <main className="scrap">
  <Companion hello/>
  <h1>Playground</h1>
  <div className="spread">
   <div className="computer">
    <div className="monitor">
     <div className="reader" id="reader" role="region" aria-label="Substack preview, scroll to browse" tabIndex={0} ref={screen}>
      <div className="issue-grid"><img src="/publication.jpg" width="1258" height="710" draggable={false} alt="A selection of essays and podcasts from my Substack"/></div>
      <div className="reading-list">
       <b>From the archive</b>
       {pieces.map((title,i)=><div key={title}><div className={'thumb thumb'+i}/>{title}</div>)}
      </div>
     </div>
     <span aria-hidden="true">♥</span>
    </div>
    <div className="keys">{Array.from({length:35},(_,i)=><i key={i}/>)}</div>
    <span className="spark" aria-hidden="true">✦<sup>✧</sup></span>
   </div>
   <div className="blurb">
    <div className="mug"><svg viewBox="0 0 108 100" aria-hidden="true" fill="none" strokeWidth="3" stroke="#253452" strokeLinecap="round">
          <ellipse cx="52" cy="85" rx="45" ry="9" fill="#bacfff"/>
          <path stroke="#d34457" strokeWidth="8" d="M76 48C106 30 104 74 73 68"/>
          <path fill="white" d="M16 36H80Q80 89 58 86H39Q18 86 16 36Z"/>
          <path stroke="#d34457" strokeWidth="6" d="M24 41Q25 72 37 82M39 42L44 84M55 42L53 84M70 41Q70 66 60 82"/>
          <ellipse cx="48" cy="36" rx="32" ry="8" fill="#562f43" stroke="#d34457"/>
          <path className="steam" stroke="#859bc0" d="M41 23c7-8-7-11 0-19m16 18c7-6-6-9 0-15"/>
        </svg></div>
    <h2>A little of my life on Substack</h2>
    <p>I write a publication exploring culture, technology, fashion and modern life. Through essays and podcasts, I share perspectives on AI, creativity and ambition, while growing a community of curious readers.</p>
    <div className="browse">
     <button aria-label="Scroll preview up" aria-controls="reader" onClick={()=>browse(-1)}>↑</button>
     <button aria-label="Scroll preview down" aria-controls="reader" onClick={()=>browse(1)}>↓</button>
     <span>Scroll to explore</span>
     <button className="audio-toggle" aria-label="Click sounds" aria-pressed={sound} onClick={()=>{if(!sound)click();setSound(!sound)}}>Sound {sound?'on':'off'}</button>
    </div>
    <svg className="swoop" viewBox="0 0 148 66" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3" aria-hidden="true"><path d="M144 8C110 76 46 54 70 30S102 67 6 40m18-9L5 40l13 16"/></svg>
   </div>
  </div>
  <aside><b>still unpacking here…</b><br/>a few favourites, little finds and other bits of me coming soon. ✿
   <svg viewBox="0 0 96 90" aria-hidden="true"><path d="M19 64Q22 25 56 9Q58 39 75 54M56 9Q81 0 91 19Q67 27 56 9" stroke="#226741" strokeWidth="4" fill="#86d994"/><g fill="#fa4964" stroke="#962043" strokeWidth="2"><circle cx="21" cy="65" r="18"/><circle cx="72" cy="58" r="18"/></g><path d="M11 62l5-6m46 0 5-6" stroke="white" strokeWidth="5" strokeLinecap="round"/></svg>
  </aside>
 </main>
}
