import React,{useState} from 'react';
import {publicPacket,exportPacket} from './portfolio.js';
import Evidence from './Evidence.jsx';
const blank={name:'',field:'',goal:'',skills:'',path:'practical',category:'hardware',evidence:'',need:'',privateNotes:'',records:[]};
export default function Portfolio(){
 const [epoch,setEpoch]=useState(0);
 const [draft,setDraft]=useState(blank),[consent,setConsent]=useState(false),[status,setStatus]=useState('');
 let packet=null;try{packet=publicPacket(draft)}catch{}
 function change(key,value){setDraft(old=>({...old,[key]:value}));setConsent(false);setStatus('')}
 function download(){try{const content=exportPacket(draft,consent);const url=URL.createObjectURL(new Blob([content],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='phifoundry-portfolio.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);setStatus('Export requested. Nothing was uploaded or published.')}catch(e){setStatus(e.message)}}
 function reset(){setEpoch(e=>e+1);setDraft({...blank});setConsent(false);setStatus('Workspace cleared. Previously downloaded files are not deleted.')}
 const field=(key,label,max,multi=false)=><label>{label}{multi?<textarea maxLength={max} rows={3} value={draft[key]} onChange={e=>change(key,e.target.value)}/>:<input maxLength={max} value={draft[key]} onChange={e=>change(key,e.target.value)}/>}</label>;
 return <section><h2>Build your portfolio</h2><p className="muted">A private, in-memory worksheet. Nothing is uploaded, saved by the app or added to the directory. An optional GitHub lookup contacts GitHub. Leaving this tab or refreshing clears it. Use a pseudonym; avoid secrets, contact details and unpublished IP in exportable fields.</p>
 <div className="portfolio-layout"><div className="portfolio-form">
 <h3>01 · Your direction</h3>{field('name','Display name or alias (required)',80)}{field('field','Field or area of interest (required)',120)}{field('goal','What would you like to build? (required)',1000,true)}{field('skills','Skills (comma separated)',400)}
 <h3>02 · Your evidence</h3><label>Evidence pathway<select value={draft.path} onChange={e=>change('path',e.target.value)}><option value="prototype">Existing prototype or project</option><option value="practical">Practical demonstration</option><option value="collaboration">Collaborative contribution</option><option value="learning">Learning and experimentation</option></select></label>{field('evidence','Evidence summary (optional, self-reported)',800,true)}
 <Evidence key={epoch} records={draft.records} onChange={value=>change('records',value)}/>
 <h3>03 · What would help?</h3><label>Resource category<select value={draft.category} onChange={e=>change('category',e.target.value)}>{[['compute','Compute'],['hardware','Equipment'],['mentorship','Mentorship'],['collaboration','Collaboration'],['other','Other resources']].map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>{field('need','Describe the resources you need (optional)',500,true)}
 <h3>Private scratchpad</h3>{field('privateNotes','Notes excluded from export (avoid sensitive information)',1000,true)}
 <button className="secondary" onClick={reset}>Clear workspace</button></div>
 <div className="portfolio-preview"><h3>Export preview</h3><p className="muted">Only the fields shown below are included. No verification, publication or funding is implied.</p>{packet?<pre tabIndex={0}>{JSON.stringify(packet,null,2)}</pre>:<p>Complete the required fields to preview your packet.</p>}
 <label className="export-consent"><input type="checkbox" checked={consent} disabled={!packet} onChange={e=>{setConsent(e.target.checked);setStatus('')}}/> I reviewed this export and choose to download it to my device.</label>
 <button disabled={!packet||!consent} onClick={download}>Download portfolio JSON</button><p role="status">{status}</p></div></div></section>
}
