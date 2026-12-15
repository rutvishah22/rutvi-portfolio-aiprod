import Study from './Study'
const key=new URLSearchParams(location.search).get('project')
const project=key==='contextflow'||key==='signal'||key==='offstack'?key:null
import React,{useLayoutEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource-variable/dm-sans'
import Scene,{Ru} from './Scene'
import './style.css'
import About from './About'
import Playground from './Playground'
const play=new URLSearchParams(location.search).get('page')==='playground'
const about=new URLSearchParams(location.search).get('page')==='about'

function useJourney(){
useLayoutEffect(()=>{
if(project||about||play)return
const select=(s:string)=>document.querySelector<HTMLElement>(s)!
const ru=select('.ru'),stage=select('.stage'),intro=select('.intro')
const calm=matchMedia('(prefers-reduced-motion: reduce)')
const footer=select('footer')
const clamp=(x:number)=>Math.max(0,Math.min(1,x))
const smooth=(x:number)=>x*x*(3-2*x)
function update(){
const rect=stage.getBoundingClientRect(),s=rect.width/1200
ru.style.opacity="1"
let x=rect.left+886*s,y=rect.top+360*s,w=s*75,angle=0,stretch=1
if(!calm.matches){
const progress=clamp(scrollY/Math.min(innerHeight*.45,rect.height*.83))
const t=clamp((progress-.19)/.81),jump=smooth(t)
const lean=Math.sin(Math.PI*clamp(progress/.24))
const bounce=Math.sin(Math.PI*clamp((t-.81)/.19))
angle=lean*14-15*Math.sin(t*Math.PI*2)
stretch=1-lean*.14-bounce*.13
const width=document.documentElement.clientWidth
const target=intro.getBoundingClientRect()
const end=Math.min(width<720?42:74,width-target.right-5)
const destX=(target.right+width)/2
const destY=Math.min(footer.getBoundingClientRect().top+96,innerHeight*.68+Math.sin(scrollY/160)*13)
ru.style.setProperty('--step',Math.sin(scrollY/16)*27+'deg')
ru.style.setProperty('--look',Math.cos(scrollY/130)*2-2+'px')
ru.classList.toggle('inviting',progress>.92 && target.bottom>innerHeight*.55 && width>=1100)
stage.style.setProperty('--shift',-Math.min(scrollY,rect.height)*.045+'px')
x+=(destX-x)*jump+lean*6
y+=(destY-y)*jump-Math.sin(Math.PI*t)*Math.min(125,rect.height*.34)
w+=(end-w)*jump
}
ru.style.width=w+'px'
ru.style.transform='translate3d('+(x-w/2)+'px,'+(y-w*1.4)+'px,0) rotate('+angle+'deg) scaleY('+stretch+')'
ru.classList.toggle('flying',angle!==0)
}
update()
window.addEventListener('scroll',update,{passive:true})
window.addEventListener('resize',update)
calm.addEventListener('change',update)
const observer=new ResizeObserver(update); observer.observe(document.body)
return ()=>{observer.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update);calm.removeEventListener('change',update)}
},[])
}
function App(){
const [night,toggle]=useState(()=>sessionStorage.getItem('night')==='yes')
const [modal,show]=useState('')
useJourney()
return <div className={night?'night':''} id="home">
<header><a href="./#home" className="signature">rutvi shah<span>.</span></a>
<nav>{['Work','Playground','About','Résumé','Contact'].map(n=>n==='Playground'?<a href='?page=playground' key={n} aria-current={play?'page':undefined}>{n}</a>:n==='About'?<a key={n} href="?page=about" aria-current={about?'page':undefined}>About</a>:['Work','Contact'].includes(n)?<a key={n} href={about&&n==='Contact'?'#contact':'./#'+n.toLowerCase()}>{n}</a>:<button key={n} onClick={()=>show(n)}>{n}</button>)}</nav>
<button className="mode" title={night?'Switch to day':'Switch to night'} aria-label={night?'Switch to day':'Switch to night'} onClick={()=>{toggle(!night);sessionStorage.setItem('night',night?'no':'yes')}}><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">{night?<><circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>:<path d="M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z"/>}</svg></button></header>
{play?<Playground/>:about?<About/>:project?<Study project={project}/>:<main>
<div className="view"><div className="stage"><Scene/></div></div>
<div className="ru"><Ru/><span>let’s walk through this together!</span></div>
<div className="intro wrap"><strong>hii, i’m rutvi</strong>
<h1>I work where AI, product, and go-to-market meet.</h1>
<p>I build AI tools and automate workflows, with a product mindset and hands-on experience in GTM.</p>
<div className="chips">{["AI-native generalist","GTM","AI products","Automation","0 → 1"].map(tag=><span key={tag}>{tag}</span>)}</div>
<div className="links"><a className="primary" href="#work">Explore my work ↓</a><a href="#contact">Say hello ↗</a></div></div>
<section className="wrap" id="work"><div className="stop"/><h2>Selected work</h2>
{['ContextFlow','Offstack'].map((name,i)=><article key={name}>
<a aria-label={'Read '+name+' case study'} href={'?project='+name.toLowerCase()} className={'preview p'+i}>{i?<><img className="kit" loading="lazy" src="/offstack-kit.jpg" alt=""/><img className="pin" loading="lazy" src="/offstack-pin.jpg" alt=""/></>:<img loading="lazy" src="/contextflow.jpg" alt=""/>}</a>
<h3>{name}</h3><small>{i?'Creator tools · Distribution':'Applied AI · Customer follow-up'}</small>
<p>{i?'Turn a Substack post into assets to share across platforms.':'An AI-assisted workspace for tracking promises and open actions across B2B customer calls.'}</p>
<a className="read-study" href={'?project='+name.toLowerCase()}>Read case study &rarr;</a><a href={i?'https://offstack.lovable.app':'https://github.com/rutvishah22/ContextFlow'}>{i?'Visit Offstack':'View on GitHub'} ↗</a></article>)}
<article>
<a className="preview signal-card" href="?project=signal" aria-label="Read Signal case study">
 <span className="sample"><span>↑ &nbsp; r/customerexperience &nbsp; · &nbsp; Medium signal</span>
 <q>Our tools know the customer separately</q>
 <span>↳ &nbsp; Fragmented customer records · Audience fit unclear</span></span>
</a>
<h3>Signal</h3><small>AI-assisted GTM · MVP</small>
<p>Find relevant Reddit conversations and decide where a reply would help.</p>
<a className="read-study" href="?project=signal">Read case study &rarr;</a>
</article></section>
<footer id="contact" className="wrap"><div className="stop"/>
 <div className="postcard">
 <svg viewBox="0 0 100 80" aria-hidden="true" stroke="#253960" strokeWidth="3" strokeLinejoin="round"><path fill="#ffc6dc" d="M7 32L48 5l42 27v40H7Z"/><path fill="#fff" d="M14 12h69v50H14Z"/><path fill="#bcdfff" d="M7 32l41 26 42-26v40H7Z"/><path fill="#e3f1ff" d="M7 72l41-27 42 27Z"/><path fill="#ff739c" d="M48 40C20 23 43 14 48 24C57 13 75 26 48 40Z"/></svg>
 <h2>I’d love to connect.</h2>
 <p>Have an idea, a project, or just want to say hi?</p>
 <a href="mailto:rutvishah2208@gmail.com">rutvishah2208@gmail.com</a>
 <div className="signoff"><b>Rutvi Shah ✿</b><a href="https://www.linkedin.com/in/rutvishah22/">LinkedIn ↗</a><a href="https://github.com/rutvishah22">GitHub ↗</a><a href="#home">Back to top ↑</a></div>
 </div></footer>
</main>}
{modal&&<dialog ref={d=>{if(d&&!d.open)d.showModal()}} onClose={()=>show('')}><button onClick={()=>show('')} aria-label="Close">×</button><h2>{modal}</h2><p>{modal==='Résumé'?'My résumé isn’t attached to this preview yet.':'I’m collecting smaller experiments for this page.'}</p></dialog>}
</div>}
createRoot(document.getElementById('root')!).render(<App/>)