import React,{useLayoutEffect,useRef} from 'react'
import {Ru} from './Scene'
import './about.css'

export function Companion({hello=false}){
  const ref=useRef<HTMLDivElement>(null)
  useLayoutEffect(()=>{
    const flower=ref.current!
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    function walk(){
      const distance=motion.matches?0:scrollY
      const fraction=distance/Math.max(1,document.documentElement.scrollHeight-innerHeight)
      const stride=Math.sin(distance/19)
      flower.style.setProperty('--step',stride*26+'deg')
      flower.style.setProperty('--look',(-2+stride)+'px')
      flower.style.setProperty('--greet',String(Math.max(0,1-scrollY/85)))
      flower.style.top=hello && innerWidth<=800 ? (207+fraction*Math.max(0,innerHeight*.74-207))+'px' : (21+fraction*53)+'%'
      flower.style.transform='translateY('+(-4*Math.abs(stride))+'px) rotate('+stride*4+'deg)'
    }
    walk()
    window.addEventListener('scroll',walk,{passive:true})
    window.addEventListener('resize',walk)
    motion.addEventListener('change',walk)
    return ()=>{
      window.removeEventListener('scroll',walk)
      window.removeEventListener('resize',walk)
      motion.removeEventListener('change',walk)
    }
  },[])
  return <div aria-hidden="true" className="trail"><div className="ru walker" ref={ref}>{hello&&<span className="hello">hi, welcome!</span>}<Ru/></div></div>
}

export default function About(){
  useLayoutEffect(()=>{document.title='About Rutvi Shah | AI, product & GTM'},[])
  return <main className="about">
    <Companion/>
    <div className="letter">
      <section>
        <h1>Hi, I’m Rutvi.</h1>
        <p className="opening">I’m an <em>AI-native generalist</em> with a background in computer engineering and experience across applied AI, automation and go-to-market.</p>
      </section>
      <section className="experience">
        <h2>Experience</h2>
        <article><div className="employer">Techolution<span>Jun 2026 – Present</span></div><h3>GTM · AI Automation &amp; Content</h3><p>Building AI-assisted workflows and automations and creating technical and GTM content.</p></article>
        <article><div className="employer">Appendo Consulting and Services<span>Sep 2025 – May 2026</span></div><h3>GenAI &amp; Backend Engineer Intern</h3><p>Developed RAG pipelines, data ingestion systems and backend APIs for client applications.</p></article>
        <article><div className="employer">IBM SkillsBuild × CSRBOX<span>Jun 2025 – Jul 2025</span></div><h3>ML Engineer Intern</h3><p>Built machine learning workflows and experimented with LLM prompting and evaluation.</p></article>
      </section>
      <section>
        <h2>My path brought engineering and GTM together.</h2>
        <p>I like being involved from the point where a problem is still being figured out: understanding what someone needs, deciding what’s worth building and turning it into something they can try. I’m equally interested in how a system works, how people experience it and how it reaches them.</p>
        <p>Computer engineering gave me a foundation for building software. Moving into GTM introduced another set of questions: how people understand a product, what makes its value clear and what helps them decide to use it.</p>
        <p>My work has taken me across writing, research, workflow design and automation. I’ve built automations for recurring team processes, explored AI-assisted workflows and developed independent products to test ideas of my own.</p>
        <p>Working across these areas has shaped what I want to do next. I enjoy roles where I can investigate a problem, work through the technical and business considerations, build an approach and learn from what happens when people use it.</p>
      </section>
      <section>
        <h2>AI-native, with a product mindset.</h2>
        <p>AI is part of my working process, from exploring unfamiliar subjects to prototyping, coding and testing ideas. It lets me move between disciplines and put an early version of an idea in front of someone sooner.</p>
        <p>That speed makes product judgment more important. I want to know whose problem I’m solving, what they currently do and whether the thing I’m building makes their next step easier.</p>
        <p>Across my projects, I keep returning to those questions. The subject might be research, customer relationships, distribution or finding ways for people to connect. What interests me is turning a need into a useful experience, then figuring out what deserves another iteration.</p>
      </section>
      
      <section id="contact">
        <h2>Let’s connect.</h2>
        <p>I’m interested in opportunities where I can bring technical curiosity, product thinking and an understanding of GTM to the same table.</p>
        <p>For work, collaborations or a good conversation:</p>
        <div className="contact-links"><a href="mailto:rutvishah2208@gmail.com">rutvishah2208@gmail.com</a><a href="https://www.linkedin.com/in/rutvishah22/">LinkedIn ↗</a></div>
      </section>
    </div>
  </main>
}
