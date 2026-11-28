export const gates=[
  {
    "id": "governance",
    "title": "Governance and accountable operators",
    "requirement": "Ratified charter, named operators, conflict and decision procedures",
    "owner": "Maintainer and participant representatives"
  },
  {
    "id": "scope",
    "title": "Pilot scope and legal review",
    "requirement": "Written eligibility, jurisdiction, nonfinancial scope and specialist review",
    "owner": "Pilot coordinator and qualified adviser"
  },
  {
    "id": "identity",
    "title": "Identity and bilateral consent",
    "requirement": "Authenticated accounts, authorization and separate revocable consent",
    "owner": "Security and privacy leads"
  },
  {
    "id": "privacy",
    "title": "Privacy and data lifecycle",
    "requirement": "Notice, retention, deletion, backups and minimal data collection tested",
    "owner": "Privacy lead"
  },
  {
    "id": "security",
    "title": "Security and reliability",
    "requirement": "Threat model, access isolation, abuse tests, reproducible builds and browser checks",
    "owner": "Independent security reviewer"
  },
  {
    "id": "moderation",
    "title": "Moderation and participant protection",
    "requirement": "Staffed confidential reporting, incident response, blocking and appeal channel",
    "owner": "Moderation lead"
  },
  {
    "id": "resources",
    "title": "Resource and terms assurance",
    "requirement": "Human review of capacity, safety, terms, conflicts and fulfillment claims",
    "owner": "Resource review lead"
  },
  {
    "id": "accessibility",
    "title": "Accessibility and equitable participation",
    "requirement": "Keyboard, mobile, assistive technology and non-software participation checks",
    "owner": "Accessibility reviewer"
  },
  {
    "id": "operations",
    "title": "Operational readiness and stop controls",
    "requirement": "Rehearsed incident pause, recovery, withdrawal and independent launch approval",
    "owner": "Pilot coordinator and independent reviewer"
  }
];
export function evaluateReadiness(records){
 const known=new Set(gates.map(g=>g.id));
 if(!Array.isArray(records)||records.length>gates.length)throw Error("Invalid readiness records.");
 const seen=new Map();
 for(const r of records){
  if(!r||!known.has(r.id)||seen.has(r.id)||!["missing","proposed","reviewed"].includes(r.state))throw Error("Unknown, duplicate or invalid readiness record.");
  if(r.state==="reviewed"&&(typeof r.evidence!=="string"||!r.evidence.trim()||r.evidence.length>500||typeof r.reviewer!=="string"||!r.reviewer.trim()||r.reviewer.length>80))throw Error("Reviewed declarations need an evidence reference and reviewer alias.");
  seen.set(r.id,r.state);
 }
 const items=gates.map(g=>({id:g.id,state:seen.get(g.id)||"missing"}));
 return {items,reviewedCount:items.filter(g=>g.state==="reviewed").length,remaining:items.filter(g=>g.state!=="reviewed").map(g=>g.id),launch:"held",reason:"Local declarations never authorize onboarding. Independent ratification and operational launch approval are required."};
}
export function readinessDraft(records,approved){
 if(approved!==true)throw Error("Explicit export approval required.");
 const assessment=evaluateReadiness(records);
 return {schema:"phifoundry.readiness.v1",status:"unsigned-local-rehearsal",publication:"not-published",fixture:true,gates:assessment.items,reviewedCount:assessment.reviewedCount,remaining:assessment.remaining,launch:"held",notice:"Synthetic readiness exercise only; no authenticated evidence or launch approval."};
}
