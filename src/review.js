function bounded(value,max){return typeof value==="string"?value.trim().slice(0,max):""}
export function readPortfolio(text){
 if(typeof text!=="string"||text.length>65536)throw Error("Portfolio must be a JSON file under 64 KiB.");
 let p;try{p=JSON.parse(text)}catch{throw Error("Invalid JSON portfolio.")}
 if(!p||!["phifoundry.portfolio.v1","phifoundry.portfolio.v2"].includes(p.schema)||p.status!=="self-reported"||p.publication!=="not-published")throw Error("Expected an unpublished PhiFoundry self-report portfolio.");
 const name=bounded(p.builder?.displayName,80),goal=bounded(p.builder?.goal,1000);
 if(!name||!goal)throw Error("Portfolio is missing required builder fields.");
 const entries=p.schema.endsWith(".v1")?[]:p.evidence?.sources;
 if(!Array.isArray(entries)||entries.length>9)throw Error("Invalid evidence collection.");
 const claims=entries.map((e,i)=>{
  if(!e||!["github","work-sample","practical","collaboration","learning"].includes(e.kind))throw Error("Invalid evidence type.");
  const title=bounded(e.title,120),claim=bounded(e.claim,600);
  if(!title||!claim)throw Error("Evidence title and claim are required.");
  const source=bounded(e.source,500);
  return {id:"source-"+(i+1),kind:e.kind,title,claim,source:source||null,verification:"unverified"};
 });
 const summary=bounded(p.evidence?.description,800);
 if(summary)claims.unshift({id:"summary",kind:"summary",title:"Portfolio evidence summary",claim:summary,source:null,verification:"unverified"});
 return {schema:p.schema,builder:name,goal,claims};
}
export function createReview(packet,form,consent,at){
 if(consent!==true)throw Error("Review export requires explicit consent.");
 const claim=packet?.claims?.find(c=>c.id===form.claimId);
 if(!claim)throw Error("Choose a claim.");
 if(form.sharePermission!==true)throw Error("Confirm permission to review this packet.");
 const reviewer=bounded(form.reviewer,80),method=bounded(form.method,500),reason=bounded(form.reason,1000),limitations=bounded(form.limitations,800),attribution=bounded(form.attribution,500);
 if(!reviewer||!method||!reason||!limitations)throw Error("Reviewer alias, method, rationale and limitations are required.");
 if(!["none-declared","declared","unknown"].includes(form.conflict))throw Error("Disclose potential conflicts.");
 const outcomes=["supports","challenges","inconclusive"];
 if(!outcomes.includes(form.outcome))throw Error("Select an outcome.");
 if(form.conflict!=="none-declared"&&form.outcome!=="inconclusive")throw Error("A declared or unknown conflict permits only an inconclusive draft.");
 if(typeof at!=="string"||!Number.isFinite(Date.parse(at)))throw Error("Invalid review time.");
 return {schema:"phifoundry.review.v1",status:"unsigned-local-draft",publication:"not-published",portfolioSchema:packet.schema,subject:{builder:bounded(packet.builder,80),claim:{id:claim.id,kind:claim.kind,title:bounded(claim.title,120),claim:bounded(claim.claim,800),source:bounded(claim.source,500)||null}},reviewer:{alias:reviewer,conflict:form.conflict,identity:"unverified"},assessment:{method,outcome:form.outcome,rationale:reason,limitations,attribution},recordedAt:at,verification:"unverified",notice:"Self-declared review draft; not a signed receipt, independent verification, reputation score or funding decision."};
}
