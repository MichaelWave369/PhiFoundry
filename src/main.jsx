import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import {builders,offers,categories} from './fixtures.js';
import {matchNeed,eligible} from './matching.js';
import './style.css';
import Portfolio from './Portfolio.jsx';
import Review from './Review.jsx';
import Backer from './Backer.jsx';
import LocalMatch from './LocalMatch.jsx';
import Ledger from './Ledger.jsx';
import Governance from './Governance.jsx';
const today=new Date().toISOString().slice(0,10);
const repo='https://github.com/MichaelWave369/PhiFoundry';
function App(){
 const [tab,setTab]=useState('builders');
 const [filter,setFilter]=useState('all');
 const [query,setQuery]=useState('');
 const [selected,setSelected]=useState('b1');
 const [preview,setPreview]=useState(false);
 const [withdrawn,setWithdrawn]=useState(false);
 const list=builders.filter(b=>(filter==='all'||b.need.category===filter)&&[b.name,b.field,b.type,...b.skills].join(' ').toLowerCase().includes(query.toLowerCase()));
 const b=builders.find(x=>x.id===selected);
 const need={...b.need,...(withdrawn?{consent:'withdrawn',withdrawn:true}:{})};
 const liveOffers=offers.filter(o=>eligible(o,today));
 const results=liveOffers.map(o=>({o,...matchNeed(need,o,today)})).filter(x=>x.state!=='excluded');
 function selectBuilder(id){setSelected(id);setPreview(false);setWithdrawn(false);setTab('matches');}
 return <><a className="skip" href="#main">Skip to content</a><header><a className="brand" href={repo}><span className="mark">Φ</span><span>PHIFOUNDRY<small>Human potential network</small></span></a><a className="repo" href={repo}>Open source ↗</a></header>
 <main id="main"><div className="notice" role="note"><strong>DEMONSTRATION ONLY</strong> Directory profiles and offers are fictional. Private portfolio and resource-offer worksheets are not published. No signups, real introductions, payments or investment services.</div>
 <section className="hero"><p className="eyebrow">OPEN OPPORTUNITY / R0.10</p><h1>Fund the builders.<br/><span>Not the promises.</span></h1><p>Discover talent through demonstrated ability, connect people with resources, and make opportunity less dependent on wealth.</p><div className="hero-actions"><button onClick={()=>setTab('builders')}>Explore builders</button><button className="secondary" onClick={()=>setTab('offers')}>Explore resources</button><button className="secondary" onClick={()=>setTab('portfolio')}>Build my portfolio</button><button className="secondary" onClick={()=>setTab('backer')}>Offer resources</button></div></section>
 <section className="stats" aria-label="Demo inventory"><div><strong>{builders.length}</strong><span>Fictional builders</span></div><div><strong>{liveOffers.length}</strong><span>Illustrative offers</span></div><div><strong>0</strong><span>Financial transactions</span></div></section>
 <nav aria-label="Discovery sections" className="tabs">{[['builders','Builders'],['offers','Resource offers'],['matches','Match explorer'],['portfolio','My portfolio'],['review','Evidence review'],['backer','Offer resources'],['local-match','Compare drafts'],['ledger','Milestone ledger'],['governance','Pilot readiness'],['principles','Our principles']].map(([id,label])=><button key={id} className={tab===id?'active':''} aria-current={tab===id?'page':undefined} onClick={()=>{setTab(id);setPreview(false)}}>{label}</button>)}</nav>
 {tab==='builders'&&<section><h2>Meet the builders</h2><p className="muted">Portfolios, practical demonstrations and collaboration are equally valid starting points.</p><div className="filters"><label>Search profiles<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Skill, name or field"/></label><label>Resource needed<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All resources</option>{Object.entries(categories).map(([id,label])=><option key={id} value={id}>{label}</option>)}</select></label></div><p className="muted" aria-live="polite">{list.length} sample profiles</p><div className="cards">{list.map(x=><article key={x.id}><div className="profile"><span className="avatar" aria-hidden="true">{x.initials}</span><div><p className="eyebrow">{x.type}</p><h3>{x.name}</h3></div></div><p className="field">{x.field}</p><p>{x.story}</p><div className="tags">{x.skills.map(s=><span key={s}>{s}</span>)}</div><div className="detail"><strong>Evidence pathway</strong><p>{x.evidence}</p><small>Not independently verified</small></div><div className="detail"><strong>Needs</strong><p>{x.need.amount} {x.need.unit} · {categories[x.need.category]}</p></div><button onClick={()=>selectBuilder(x.id)}>Explore possible matches</button></article>)}</div>{!list.length&&<p>No sample profiles match. Change the filters to explore other pathways.</p>}</section>}
 {tab==='offers'&&<section><h2>Resources beyond money</h2><p className="muted">Illustrative offers, not actual commitments or verified backers.</p><div className="cards">{liveOffers.map(o=><article key={o.id}><p className="eyebrow">{categories[o.category]}</p><h3>{o.name}</h3><p className="field">{o.amount} {o.unit} · {o.mode}</p><p>{o.terms}</p><small>Fictional · identity and availability unverified</small></article>)}</div></section>}
 {tab==='matches'&&<section><h2>Explore an explainable match</h2><p className="muted">No human-value ranking. A compatible resource is only a candidate for human review.</p><div className="filters"><label>Sample builder<select value={selected} onChange={e=>selectBuilder(e.target.value)}>{builders.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></label><label className="check"><input type="checkbox" checked={withdrawn} onChange={e=>{setWithdrawn(e.target.checked);setPreview(false)}}/> Simulate withdrawal of consent</label></div><p><strong>{b.name}</strong> requests {need.amount} {need.unit} ({categories[need.category]}).</p><div aria-live="polite" className="cards">{results.map(({o,reasons})=><article key={o.id}><p className="eyebrow">Candidate · review required</p><h3>{o.name}</h3><p>{o.amount} {o.unit} available in this fictional scenario.</p><ul>{reasons.map(r=><li key={r}>{r}</li>)}</ul><p>{o.terms}</p><button onClick={()=>setPreview(true)}>Preview introduction safeguards</button></article>)}{!results.length&&<p>{withdrawn?'Consent withdrawn. Matching is disabled for this example.':'No eligible candidates in the demo.'}</p>}</div>{preview&&!withdrawn&&<aside className="notice" role="status"><strong>Introduction preview only.</strong> A future introduction requires mutual consent, disclosed terms and human review. No message was sent and no data was saved. <button className="secondary" onClick={()=>setPreview(false)}>Close preview</button></aside>}</section>}
 {tab==='portfolio'&&<Portfolio/>}
 {tab==='review'&&<Review/>}
 {tab==='backer'&&<Backer/>}
 {tab==='local-match'&&<LocalMatch/>}
 {tab==='ledger'&&<Ledger/>}
 {tab==='governance'&&<Governance/>}
 {tab==='principles'&&<section><h2>Trust travels in both directions</h2><div className="cards">{[['People Above Profit','No paid ranking or compulsory equity.'],['Ledger Above Ego','Evidence, transparent limitations and appeal rights.'],['Prosperity Without Exploitation','Resource access without surrendering dignity or ownership.']].map(([title,body])=><article key={title}><h3>{title}</h3><p>{body}</p></article>)}</div><p><a href={repo+'/blob/main/docs/CHARTER.md'}>Read the charter ↗</a> · <a href={repo+'/blob/main/docs/TRUST.md'}>Trust and safety ↗</a></p></section>}
 </main><footer><strong>Φ PhiFoundry</strong><span>Build for tomorrow. Empower people today.</span><span>Static synthetic demo · no accounts · no tracking · no funds</span></footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
