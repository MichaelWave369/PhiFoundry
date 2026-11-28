import React,{useState,useRef,useEffect} from 'react';
import {evidenceRecord,githubRepo,githubObservation} from './evidence.js';
const blank={kind:'practical',title:'',claim:'',source:''};
export default function Evidence({records,onChange}){
 const [draft,setDraft]=useState(blank),[error,setError]=useState(''),[observation,setObservation]=useState(null),[busy,setBusy]=useState(false);
 const pending=useRef(null);
 useEffect(()=>()=>{const c=pending.current;pending.current=null;c?.abort()},[]);
 function change(key,value){pending.current?.abort();pending.current=null;setBusy(false);setObservation(null);setError('');setDraft(old=>({...old,[key]:value}));}
 async function inspect(){
  let url;try{url=githubRepo(draft.source).api}catch(e){setError(e.message);return}
  pending.current?.abort();const controller=new AbortController();pending.current=controller;setBusy(true);setError('');setObservation(null);
  const timer=setTimeout(()=>controller.abort(),10000);
  try{
   const res=await fetch(url,{signal:controller.signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',headers:{Accept:'application/vnd.github+json'}});
   if(!res.ok)throw Error(res.status===403||res.status===429?'GitHub rate limit or access restriction; attach the link without metadata.':'GitHub did not return public metadata. Check the URL or attach without metadata.');
   const result=githubObservation(draft.source,await res.json(),new Date().toISOString());
   if(pending.current===controller&&!controller.signal.aborted)setObservation(result);
  }catch(e){if(pending.current===controller)setError(controller.signal.aborted?'Lookup timed out. You can attach without metadata.':e.message)}
  finally{clearTimeout(timer);if(pending.current===controller){pending.current=null;setBusy(false)}}
 }
 function add(){try{if(records.length>=9)throw Error('Up to nine evidence entries per packet.');const record=evidenceRecord(draft);onChange([...records,{...record,...(observation?{observation}: {})}]);change('kind','practical');setDraft({...blank});}catch(e){setError(e.message)}}
 return <div className="evidence-editor"><h3>Source-linked work samples</h3><p className="muted">Optional. Add up to nine claims about your own contributions. No repository is required. A link or metadata observation never verifies authorship or quality.</p>
 <label>Evidence type<select value={draft.kind} onChange={e=>change('kind',e.target.value)}>{[['practical','Practical demonstration'],['github','GitHub repository'],['work-sample','Work sample / portfolio'],['collaboration','Collaborative contribution'],['learning','Learning or experiment']].map(([v,t])=><option key={v} value={v}>{t}</option>)}</select></label>
 <label>Title<input maxLength={120} value={draft.title} onChange={e=>change('title',e.target.value)}/></label>
 <label>Your contribution (self-reported)<textarea rows={3} maxLength={600} value={draft.claim} onChange={e=>change('claim',e.target.value)}/></label>
 <label>Public HTTPS source {draft.kind==='github'?'(required)':'(optional)'}<input maxLength={500} value={draft.source} onChange={e=>change('source',e.target.value)} placeholder="https://..."/></label>
 {draft.kind==='github'&&<><p className="muted">Optional lookup sends the repository owner/name and ordinary connection information to GitHub, never your portfolio text. No token or sign-in. A failed lookup does not block attaching a valid link.</p><button className="secondary" disabled={busy} onClick={inspect}>{busy?'Checking public metadata…':'Request public GitHub metadata'}</button></>}
 {observation&&<p role="status">Public metadata observed: {observation.repository} · {observation.language||'Language unspecified'} · {observation.fork?'Fork':'Not marked as fork'} · {observation.archived?'Archived':'Not archived'}. Contribution remains unverified.</p>}
 <p role="status">{error}</p><button disabled={busy||records.length>=9} onClick={add}>Attach work sample</button>
 <div className="evidence-records">{records.map((r,i)=><article key={i}><strong>{r.title}</strong><small>{r.kind} · unverified contribution</small><p>{r.claim}</p>{r.source&&<small>{r.source}</small>}{r.observation&&<small>Public metadata observed · {r.observation.observedAt}</small>}<button className="secondary" onClick={()=>onChange(records.filter((_,j)=>i!==j))}>Remove {r.title}</button></article>)}</div></div>
}
