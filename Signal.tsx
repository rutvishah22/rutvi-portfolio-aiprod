import React,{useState} from 'react'
import './signal.css'

const posts=[
 {community:'r/customerexperience',title:'Our tools know the customer separately',
 excerpt:'having one customer represented five different ways feels worse at this point',
 context:'Support had the last issue, the CRM had account history and feedback lived elsewhere. Someone had to piece the story together while the customer waited.',
 pain:'Customer history is split across tools. Staff reconstruct it at every handoff.',
 intent:'The author is considering consolidation. They haven’t asked for a vendor recommendation.',
 action:'Research whether a unified CRM would help, or whether existing tools just need to share context.'},
 {community:'r/CRMSoftware',title:'What’s the most frustrating thing about your CRM?',
 excerpt:'What CRM are you using, and what have been your biggest problems with it?',
 context:'The team moved from spreadsheets to a CRM. Inconsistent updates, duplicate contacts and too many notifications have made the records harder to trust.',
 pain:'The team spends time maintaining a CRM that people use inconsistently.',
 intent:'The author wants to compare experiences. A decision to switch is still uncertain.',
 action:'Compare similar complaints across teams. Check whether the friction comes from the tool or how people use it.'}
]
const queries=['People unhappy with their CRM and asking for alternatives','Teams struggling with fragmented customer history','CRM users dealing with duplicate contacts']
export function Demo(){
 const [query,setQuery]=useState(0)
 const [results,show]=useState(false)
 const [strong,filter]=useState(false)
 const [opened,inspect]=useState(-1)
 const [choice,choose]=useState('')
 const matches=posts.filter((_,i)=>!query||i===query-1)
 return <div className="sim">
 <div className="simtop"><b>MVP demo · Example data</b><span>Reddit research</span></div>
 <div className="simbody">
 <h2>Find conversations that signal real demand.</h2>
 <p>Explore the CRM search with two example posts. This walkthrough uses saved examples and prewritten analysis.</p>
 <label>Who or what are you looking for?
 <select value={query} onChange={e=>{setQuery(+e.target.value);show(false)}}>{queries.map((q,i)=><option key={q} value={i}>{q}</option>)}</select></label>
 <div className="simnav"><span>Posted within 30 days</span><button className="search12" onClick={()=>{show(true);inspect(-1);filter(false);choose('')}}>Find signals →</button></div>
 {results&&<div className="research">
 <p>Interpret search → Search Reddit → Filter noise → Analyse intent → Rank signals</p>
 <h3>{matches.length} {matches.length===1?'conversation':'conversations'} worth a closer look</h3>
 <details><summary>Search scope &amp; coverage</summary><p>The original CRM search analysed 24 of 52 eligible posts to limit API usage. A narrower query can help focus the review. This demo filters only the two examples below.</p></details>
 <div className="filters">{['All signals','Strong only'].map((v,i)=><button key={v} aria-pressed={strong===!!i} onClick={()=>filter(!!i)}>{v}</button>)}</div>
 {strong?<p role="status">No strong signals in this set. Choose All signals to review the medium matches.</p>:matches.map(post=>{
 const i=posts.indexOf(post),open=opened===i
 return <div className="thread" key={post.title}>
 <small>{post.community} · Medium signal</small>
 <h3>{post.title}</h3><q>{post.excerpt}</q>
 <button aria-expanded={open} onClick={()=>{inspect(open?-1:i);choose('')}}>{open?'Less detail −':'Inspect signal +'}</button>
 {open&&<div className="analysis12">
 <details><summary>Read post context</summary><p>{post.context}</p></details>
 <div className="pair"><div><b>Pain point</b><p>{post.pain}</p></div><div><b>Potential opportunity · AI interpretation</b><p>{post.action}</p></div></div>
 <b>Intent</b><p>{post.intent}</p>
 <b>Audience evidence</b><p>The post does not establish that the author fits the requested audience.</p>
 <div className="filters">{['Research further','Consider a reply','Skip'].map(v=><button key={v} aria-pressed={choice===v} onClick={()=>choose(v)}>{v}</button>)}</div>
 <p role="status">{choice&&'Your choice: '+choice+'. '}Nothing is sent or posted.</p>
 </div>}</div>})}
 </div>}
 </div></div>
}
export function SignalStory({Rows}:{Rows:React.ComponentType<{items:string[][],numbered?:boolean}>}){
 return <>
 <section><h2>Finding a thread is only the beginning.</h2>
 <p>One person wants an alternative to a tool. Another describes a frustrating workaround. A third has the same problem and no interest in changing how they work.</p>
 <p>The same keywords could surface all three. For a founder looking for early customers, the harder question is whether a response would be welcome.</p></section>
 <section id="workflow"><h2>Start with a research question.</h2>
 <p>Imagine a founder exploring alternatives to existing CRM tools. Searching for “CRM” surfaces everything from setup advice to complaints. Signal lets the founder describe who they want to hear from and what those people are trying to do.</p>
 <aside><b>Example search · Past 30 days</b>{queries[0]}</aside>
 <Rows numbered items={[
 ['Interpret the search','Identify the audience, the problem and the behaviour that would make a conversation relevant.'],
 ['Search Reddit','Look for public discussions within the chosen time window and filter out unrelated posts.'],
 ['Analyse and rank','Compare the language in each post with the request. Rank the results by relevance and show the strength of the evidence.'],
 ['Inspect the signal','Read the original wording, check the audience evidence and decide whether to research further or respond.']
 ]}/></section>
 <section><h2>Two CRM complaints. Is either a buying signal?</h2>
 <p>In one thread, support, sales and feedback tools each hold a different part of a customer’s history. The author is considering consolidating tools. That gives a founder a specific problem to investigate. Would a single CRM help, or would better information sharing be enough?</p>
 <p>In the other, duplicate contacts and inconsistent updates make the CRM hard to trust. The author asks other teams about their experiences. That question leaves room for a useful conversation, but it doesn’t establish a plan to switch.</p>
 <p>Both posts received a medium rating. Selecting “Strong only” leaves the list empty. That’s useful information for someone deciding whether to pursue a lead.</p></section>
 <section id="ai"><h2>How AI explains the match</h2><p>Signal compares each conversation with the search request. It identifies the problem, points to the words behind its interpretation and suggests what to investigate next.</p>
 <p>The founder can check whether the person is exploring options, asking for help or simply discussing a topic. The walkthrough uses prewritten explanations to show how that review would work.</p></section>
 <section id="decisions"><h2>The decisions behind the experience</h2><Rows items={[
 ['Keep evidence in view','Place the conversation beside the analysis so founders can challenge the interpretation.'],
 ['Separate fit from buying intent','A recurring problem can be relevant even when someone is happy with their workaround.'],
 ['Suggest a specific action','A question, a resource or more research may help. Sometimes the best choice is to move on.'],
 ['Leave outreach to the founder','The founder decides whether to respond and what to say. Signal never posts on their behalf.'],
 ['Show the limits of the search','The CRM search analysed a subset of eligible posts to limit API usage. Showing that coverage helps founders interpret an empty result.']
 ]}/></section>
 <section><h2>Current stage and next questions</h2><p>Signal is an MVP exploring how public conversations can support GTM research. The next step is to evaluate live retrieval and analysis across different products.</p>
 <p>Do the threads describe relevant problems? Do intent labels reflect the actual wording? Would the suggested action help a founder decide what to do?</p>
 <p>Success would mean finding a worthwhile conversation and understanding why it deserves attention.</p></section>
 </>
}
