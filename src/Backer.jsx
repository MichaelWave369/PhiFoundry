import React,{useState} from 'react';
import {units,offerPacket,exportOffer} from './backer.js';
const blank={alias:'',category:'compute',amount:'',mode:'remote',arrangement:'loan',description:'',terms:'',conditions:'',safety:'',expires:'',noFinancialTerms:false,noCoercion:false,privateNotes:''};
export default function Backer(){
 const [draft,setDraft]=useState(blank),[approved,setApproved]=useState(false),[message,setMessage]=useState('');
 const today=new Date().toISOString().slice(0,10);
 let preview=null,error='';try{preview=offerPacket(draft,today)}catch(e){error=e.message}
 function change(key,value){setDraft(old=>({...old,[key]:value,...(key==='category'?{arrangement:['mentorship','collaboration'].includes(value)?'volunteer':'loan'}:{})}));setApproved(false);setMessage('')}
 function clear(){setDraft({...blank});setApproved(false);setMessage('Worksheet cleared. Downloaded files remain on your device.')}
 function download(){try{const json=exportOffer(draft,approved,new Date().toISOString().slice(0,10));const url=URL.createObjectURL(new Blob([json],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='phifoundry-offer-draft.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);setMessage('Download requested. No offer was published or sent.')}catch(e){setMessage(e.message)}}
 const field=(key,label,max,multi=false)=><label>{label}{multi?<textarea rows={3} maxLength={max} value={draft[key]} onChange={e=>change(key,e.target.value)}/>:<input maxLength={max} value={draft[key]} onChange={e=>change(key,e.target.value)}/>}</label>;
 const arrangements=['mentorship','collaboration'].includes(draft.category)?[['volunteer','Volunteer time']]:[['gift','Gift / donated access'],['loan','Loan / temporary access']];
 return <section><h2>Offer resources to builders</h2><p className="muted">Private in-memory worksheet. Draft a nonbinding, nonfinancial resource offer; no registration, publication, upload, payment or actual commitment. Use an alias and omit contact information, private locations, credentials and confidential terms. Leaving the tab clears it.</p>
 <div className="portfolio-layout"><div className="portfolio-form"><h3>01 · Who is offering?</h3>{field('alias','Backer alias (required)',80)}<p className="muted">Identity is unverified. An offer declaration is not proof of capacity.</p>
 <h3>02 · What can you provide?</h3><label>Resource category<select value={draft.category} onChange={e=>change('category',e.target.value)}>{[['compute','Compute access'],['hardware','Equipment'],['mentorship','Mentorship'],['collaboration','Collaboration']].map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
 <label>Quantity ({units[draft.category]})<input inputMode="numeric" maxLength={6} value={draft.amount} onChange={e=>change('amount',e.target.value)}/></label>
 <label>Delivery mode<select value={draft.mode} onChange={e=>change('mode',e.target.value)}>{[['remote','Remote'],['local','Local (location confirmed later)'],['either','Either']].map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
 <label>Arrangement<select value={draft.arrangement} onChange={e=>change('arrangement',e.target.value)}>{arrangements.map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
 {field('description','Describe the resource (required)',800,true)}<label>Offer expiration (UTC date)<input type="date" min={today} value={draft.expires} onChange={e=>change('expires',e.target.value)}/></label>
 <h3>03 · Terms and accountability</h3>{field('terms','Plain-language terms (required)',1000,true)}{field('conditions','Eligibility or scheduling constraints',500,true)}{field('safety','Safety, access and capacity limitations (required)',500,true)}
 <label className="review-check"><input type="checkbox" checked={draft.noFinancialTerms} onChange={e=>change('noFinancialTerms',e.target.checked)}/> No payment, fee, equity, investment return or compulsory purchase is requested.</label>
 <label className="review-check"><input type="checkbox" checked={draft.noCoercion} onChange={e=>change('noCoercion',e.target.checked)}/> No compulsory IP transfer, exclusivity or labor; participation is voluntary.</label>
 {field('privateNotes','Private notes (not exported)',1000,true)}<button className="secondary" onClick={clear}>Clear worksheet</button></div>
 <div className="portfolio-preview"><h3>Offer draft preview</h3><p className="muted">Identity and availability remain unverified. Declarations are self-reported, not enforced contract terms. No draft enters matching or the public directory.</p>{preview?<pre tabIndex={0}>{JSON.stringify(preview,null,2)}</pre>:<p>{error}</p>}
 <label className="export-consent"><input type="checkbox" checked={approved} disabled={!preview} onChange={e=>{setApproved(e.target.checked);setMessage('')}}/> I reviewed the contents and choose to download this draft.</label><button disabled={!preview||!approved} onClick={download}>Download offer draft</button><p role="status">{message}</p></div></div></section>
}
