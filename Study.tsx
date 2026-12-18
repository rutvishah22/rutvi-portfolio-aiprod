import React from 'react'
import './study.css'

import {Demo,SignalStory} from './Signal'
const cases = {
  signal:{
    name:'Signal', title:'Find the conversation before writing the pitch.',
    summary:'Signal is an AI-assisted GTM MVP for founders. It explores how to find relevant Reddit conversations, understand the need behind them and decide where to contribute.',
    facts:[['Project type','MVP'],['For','Founders looking for early customers'],['Focus','Customer discovery, intent analysis and contextual engagement']],
    link:'#demo',action:'Try the MVP demo'
  },
  contextflow: {
    name:'ContextFlow', title:'The next customer call shouldn’t start from memory.',
    summary:'ContextFlow connects dated notes and transcripts to the promises made in B2B customer conversations. AI suggests what changed. The account owner checks the evidence and confirms what still needs doing.',
    facts:[['Project','Single-user product prototype'],['For','Founders and account owners managing ongoing B2B relationships'],['Built with','Python, FastAPI, SQLite, JavaScript and a Groq LLM integration']],
    link:'https://github.com/rutvishah22/ContextFlow', action:'Explore the code'
  },
  offstack: {
    name:'Offstack', title:'Your article deserves a life beyond the publish button.',
    summary:'Offstack turns a Substack article into promotional hooks, social copy and visuals for sharing across channels, including LinkedIn, Instagram, X, Pinterest and Substack Notes.',
    facts:[['Built during','Lovable SheBuilds: Learning Edition'],['For','Creators who publish on Substack'],['Workflow','Article → Hooks → Distribution kit']],
    link:'https://offstack.lovable.app/', action:'Visit Offstack'
  }
}
export type Project = keyof typeof cases

export function Rows({items,numbered=false}:{items:string[][],numbered?:boolean}){
  return <dl className="rows">{items.map(([title,detail],index)=><div key={title}>
    <dt>{numbered&&<i>0{index+1}</i>}{title}</dt><dd>{detail}</dd>
  </div>)}</dl>
}

const moments=[
  ['An outstanding promise','The account owner promises to deploy and verify an API fix. The deadline passes. Before the next call, the owner can see the overdue action, its due date and the original excerpt.'],
  ['A new conversation raises the stakes','Shipment delays continue. The customer is evaluating another vendor, and the account owner promises a call with the engineering lead. ContextFlow surfaces the escalation and proposes the call as a new commitment. The owner can check the quote and correct the details. The API fix stays open because arranging a call and fixing the issue are separate responsibilities.'],
  ['Recovery closes one commitment','The customer confirms that the fix is deployed and shipments are processing normally. The account owner accepts the proposed completion. The engineering call stays open because nobody confirmed it happened. A new monitoring proposal needs clarification because it lacks an owner and a review date.']
]
function Context(){
  return <>
    <section><h2>A conversation ends. The responsibility continues.</h2>
      <p>A customer asks about an integration. The account owner promises to check with engineering. Pricing takes over the next call, and the integration question goes unanswered.</p>
      <p>Both calls are in the notes. To prepare for the next one, someone still has to reconstruct the promise, check what changed and work out what remains unfinished. At a small B2B company, that person is often the founder or account owner coordinating the follow-up.</p>
    </section>
    <section id="workflow"><h2>From a conversation to a confirmed action</h2>
      <p>Live analysis is designed to consider each new conversation alongside recent history and open commitments. It suggests a summary, key concerns, next steps and commitments to add or close. The confirmed action list changes only after review.</p>
      <Rows numbered items={[
        ['Capture','Add a dated note or import a TXT, VTT or SRT transcript under the customer. The conversation stays tied to the right account and date.'],
        ['Review','Inspect each excerpt, then accept, correct or dismiss the suggestion before it becomes a responsibility.'],
        ['Follow through','Revisit confirmed actions, owners, due dates and overdue items before the next call.']
      ]}/>
    </section>
    <section id="walkthrough"><h2>One customer, three conversations</h2>
      <p>Follow a logistics customer from a missed deadline through an escalation and recovery.</p>
      {moments.map(([title,body],i)=><div className="moment" key={title}><h3><i>0{i+1}</i>{title}</h3><p>{body}</p></div>)}
    </section>
    <section id="ai"><h2>AI proposes. The user confirms.</h2>
      <p>A sentence can be quoted accurately and still be interpreted incorrectly. ContextFlow separates proposed changes from confirmed commitments so the user can inspect the source, edit details and decide whether to accept.</p>
      <p>The app checks that the cited excerpt appears in the submitted note. For a completion, it also checks that the target is an open commitment belonging to that customer. These checks trace a proposal to its source. The user judges whether the evidence supports it.</p>
      <p>Clarification flags keep missing owners and dates visible.</p>
    </section>
    <section id="decisions"><h2>Decisions behind the workflow</h2><Rows items={[
      ['Separate promises from summaries','A summary describes one conversation. A commitment has its own status, owner and deadline so it can stay open across many calls.'],
      ['Close one promise at a time','Each completion targets a specific commitment. Resolving an API issue leaves any other promises intact.'],
      ['Explain what needs attention','Confirmed dates drive overdue indicators. Relationship-risk assessments include a reason and the conversation date so users can inspect the context.'],
      ['Keep the original evidence','Edits to a description, owner or deadline leave the source excerpt untouched.'],
      ['Limit the analysis window','The prototype uses SQLite and a bounded window of recent conversations for live analysis. Older details can fall outside that window. Users can still inspect the full saved timeline.']
    ]}/></section>
    <section><h2>What the prototype demonstrates</h2>
      <p>Capture, proposal review, editing, targeted completion and overdue tracking work together in a persistent customer history. The record shows what was promised, what the user confirmed and what remains unfinished.</p>
      <h3>What I’d test next</h3><p>I’d test live analysis on ambiguous promises, partial completions, contradictory updates and missing details. I’d track which suggestions users accept, what they correct and whether each proposed completion targets the right commitment.</p>
    </section>
  </>
}

const hooks=['The real fantasy was the apartment','Nobody asked how she paid rent','Career girl, but make it cinematic']
function Offstack(){
  return <>
    <section><h2>The work that starts after publishing</h2>
      <p>Creating my Substack publication gave me a reason to think about what happens after an article goes live.</p>
      <p>For each channel, I still need an angle, a caption and a visual. The ideas are already in the essay. I built Offstack to give writers a starting point for sharing them.</p>
    </section>
    <section><h2>One article, several ways to promote it</h2>
      <p>After publishing an article, a writer can promote it through different ideas within the piece. Each angle gives potential readers a different reason to click through and read the full article. Offstack helps turn those angles into hooks: short opening lines for promotional posts.</p>
      <p>For example, an article about 2000s romcom heroines might explore their dream apartments, their unrealistic finances and their career ambitions. The examples on Offstack’s homepage show how each theme can become a hook for sharing that same article:</p>
      <div className="quotes">{hooks.map((hook,i)=><blockquote key={hook}><small>{['Apartments','Money','Ambition'][i]}</small>“{hook}”</blockquote>)}</div>
      <p>A post about the apartments could appeal to readers drawn to the films’ settings, while a post about rent could spark curiosity about how those lifestyles added up. Writers can choose the angle that suits their audience, then adapt it for each channel while staying true to the original article.</p>
    </section>
    <section id="workflow"><h2>From article to distribution kit</h2>
      <p>The distribution kit brings together copy and visuals for promoting the article across channels such as LinkedIn, Instagram, X, Pinterest and Substack Notes. Writers can use different hooks across those posts, with the wording and presentation adapted to each channel.</p>
      <Rows numbered items={[
        ['Add the article','Paste a Substack link or the article text to start with the writer’s own ideas.'],
        ['Choose the hooks','Compare suggested angles and select the introduction that best represents the piece.'],
        ['Choose the presentation','Pick a channel and visual style to suit the place the asset will appear.'],
        ['Prepare to publish','Download the visual and copy the accompanying text into the writer’s publishing workflow.']
      ]}/>
    </section>
    <section id="ai"><h2>How AI works with a writer’s voice</h2>
      <p>AI identifies possible hooks in the article and drafts shorter introductions for different channels. Writers can ask Offstack to match the essay, pick a tone like warm and personal or dry and witty, or share hooks they’ve used or liked.</p>
      <p>Those inputs are optional. The writer decides which suggestions sound right and what to edit.</p>
    </section>
    <section><h2>Copy and design belong together</h2>
      <p>Once the writer chooses a hook, they can turn it into a visual in the same workflow. Bold type, colourful graphics and quieter editorial layouts give different pieces room to sound and look like themselves.</p>
    </section>
    <section id="decisions"><h2>Product decisions</h2><Rows items={[
      ['Start with the article','The writer’s existing work supplies the subject, substance and perspective. The task is to introduce it to new readers.'],
      ['Offer several angles','Comparing hooks helps writers spot which interpretation feels closest to the piece.'],
      ['Keep voice guidance optional','Writers can start with the article alone and add tone preferences or examples when they want more control.'],
      ['Connect pins to the post','When writers paste text, a separate post-link field lets them point Pinterest readers back to the original publication.'],
      ['Show the result early','Examples on the homepage show how an article becomes promotional assets before a writer starts.']
    ]}/></section>
    <section><h2>What would writers actually publish?</h2>
      <p>I’d look at which hooks writers select, how much they rewrite, which assets they download and whether the finished posts accurately represent the article. That feedback would guide changes to both generation and editing.</p>
    </section>
  </>
}

export default function Study({project}:{project:Project}){
  const data=cases[project], context=project==='contextflow'
  const signal=project==='signal'
  const next=context?'offstack':signal?'contextflow':'signal'
  React.useEffect(()=>{document.title=data.name+' | Rutvi Shah'},[data])
  return <main className={'study '+project}>
    <a href="./#work" className="return">← Selected work</a>
    <div className="lead">
      <strong>{data.name}</strong><h1>{data.title}</h1><p>{data.summary}</p>
      <div className="links"><a className="primary" href={data.link}>{data.action} ↗</a><a href={context?'#walkthrough':'#workflow'}>{context?'Read the walkthrough':'See the workflow'} ↓</a></div>
    </div>
    <dl className="facts">{data.facts.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    <div className="cover" id="demo">
      {signal?<Demo/>:<video controls playsInline preload="metadata" poster={'/'+project+'.jpg'}
        aria-label={data.name+' product walkthrough'} src={'/'+project+'.mp4'}>
        <a href={'/'+project+'.mp4'}>Open the {data.name} video</a>
      </video>}
    </div>
    <div className="story">
      <nav aria-label="Case study sections"><a href="#workflow">Workflow</a>{context&&<a href="#walkthrough">Walkthrough</a>}<a href="#ai">Role of AI</a><a href="#decisions">Decisions</a></nav>
      <div>{signal?<SignalStory Rows={Rows}/>:context?<Context/>:<Offstack/>}</div>
    </div>
    <div className="finish"><a href={data.link}>{data.action} ↗</a><a href={'?project='+next}>Next case study · {cases[next].name} →</a></div>
  </main>
}
