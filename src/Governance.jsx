import React,{useState} from 'react';
import {gates,evaluateReadiness,readinessDraft} from './readiness.js';
const repo='https://github.com/MichaelWave369/PhiFoundry/blob/main/docs/';
export default function Governance(){
 const [states,setStates]=useState({}),[approved,setApproved]=useState(false),[message,setMessage]=useState('');
 const records=gates.map(g=>({id:g.id,state:states[g.id]||'missing',...(states[g.id]==='reviewed'?{evidence:'Fictional evidence reference',reviewer:'Fictional reviewer'}:{})}));
 const result=evaluateReadiness(records);
 function change(id,value){setStates(old=>({...old,[id]:value}));setApproved(false);setMessage('')}
 function reset(){setStates({});setApproved(false);setMessage('Rehearsal reset. Previously downloaded copies remain.')}
 function download(){try{const data=readinessDraft(records,approved);const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='phifoundry-readiness-rehearsal.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);setMessage('Rehearsal export requested. No launch authorized or data uploaded.')}catch(e){setMessage(e.message)}}
 return <section><h2>Governance and pilot readiness</h2><div className="notice" role="status"><strong>REAL PILOT HELD.</strong> This site is a prototype, not an operating cooperative, investment marketplace or resource exchange. No accountable pilot operators or independent gate approvals are established in this release.</div>
 <p>Our proposed governance protects voluntary participation, attribution, privacy, appeals and the ability to decline or withdraw. The founding maintainer remains responsible for repository stewardship; community representation is not yet ratified.</p>
 <p><a href={repo+'GOVERNANCE.md'}>Proposed governance</a> · <a href={repo+'PILOT.md'}>Pilot requirements</a> · <a href={repo+'ADAPTERS.md'}>Optional integration contracts</a></p>
 <h3>Readiness rehearsal (fictional)</h3><p className="muted">Explore the nine gates using simulated states. No real evidence is collected. Even nine simulated reviews cannot enable onboarding. All actual gates remain unapproved here. Leaving clears the rehearsal.</p>
 <div className="stats"><div><strong>{result.reviewedCount}/9</strong><span>Simulated reviewed declarations</span></div><div><strong>{result.remaining.length}</strong><span>Remaining simulated gates</span></div><div><strong>HELD</strong><span>Actual pilot status</span></div></div>
 <div className="readiness-grid">{gates.map(g=><article key={g.id}><h3>{g.title}</h3><p>{g.requirement}</p><small>Proposed responsible role: {g.owner} (unassigned)</small><label>Fictional gate state<select value={states[g.id]||'missing'} onChange={e=>change(g.id,e.target.value)}><option value="missing">Missing</option><option value="proposed">Proposed</option><option value="reviewed">Simulated reviewed</option></select></label></article>)}</div>
 <p role="status">{result.reason}</p><label className="export-consent"><input type="checkbox" checked={approved} onChange={e=>{setApproved(e.target.checked);setMessage('')}}/> I understand this is a fictional rehearsal and choose to download it.</label><div className="hero-actions"><button disabled={!approved} onClick={download}>Download rehearsal JSON</button><button className="secondary" onClick={reset}>Reset rehearsal</button></div><p role="status">{message}</p></section>
}
