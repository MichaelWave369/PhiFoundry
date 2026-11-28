const ledgerUnits={"compute":"GPU-hours","hardware":"kit","mentorship":"hours","collaboration":"hours"};
function bounded(v,max){return typeof v==="string"?v.trim().slice(0,max):""}
function dateOK(v){if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v}
export function readCandidate(text){
 if(typeof text!=="string"||text.length>65536)throw Error("Select a candidate JSON under 64 KiB.");
 let p;try{p=JSON.parse(text)}catch{throw Error("Invalid JSON candidate.")}
 const b=p?.builder,o=p?.offer;
 if(p?.schema!=="phifoundry.match.v1"||p.status!=="unsigned-local-candidate"||p.publication!=="not-published"||p.bilateralConsent!=="not-authenticated"||p.comparison?.state!=="review"||typeof p.fixture!=="boolean"||!dateOK(p.asOf)||!b||!o||!Object.hasOwn(ledgerUnits,b.category)||b.category!==o.category||b.unit!==ledgerUnits[b.category]||o.unit!==b.unit||!Number.isSafeInteger(b.amount)||!Number.isSafeInteger(o.amount)||b.amount<1||o.amount<b.amount||o.amount>999999||!dateOK(o.expires)||o.expires<p.asOf||!["remote","local","either"].includes(b.mode)||!["remote","local","either"].includes(o.mode)||(b.mode!==o.mode&&b.mode!=="either"&&o.mode!=="either"))throw Error("Expected an unpublished, structurally compatible candidate draft.");
 const builder=bounded(b.alias,80),backer=bounded(o.alias,80),terms=bounded(o.terms,1000),safety=bounded(o.safety,500);
 if(!builder||!backer||!terms||!safety)throw Error("Candidate aliases, terms and safety limitations are required.");
 return {builder,backer,category:b.category,unit:b.unit,requested:b.amount,offered:o.amount,expires:o.expires,asOf:p.asOf,fixture:p.fixture,terms,safety,verification:"unverified"};
}
export function ledgerState(candidate,events){
 const active=events.filter(e=>["commitment","delivery","milestone"].includes(e.kind)&&!events.some(c=>c.kind==="correction"&&c.target===e.id));
 return {withdrawn:events.some(e=>e.kind==="withdrawal"),committed:active.filter(e=>e.kind==="commitment").reduce((n,e)=>n+e.amount,0),delivered:active.filter(e=>e.kind==="delivery").reduce((n,e)=>n+e.amount,0),milestones:active.filter(e=>e.kind==="milestone").length,active};
}
export function appendEvent(candidate,events,input,permission,at){
 if(!candidate||permission!==true)throw Error("Load a candidate and declare permission to record local claims.");
 if(!Array.isArray(events)||events.length>=99)throw Error("The local ledger supports at most 99 events.");
 if(typeof at!=="string"||!Number.isFinite(Date.parse(at))||new Date(at).toISOString()!==at)throw Error("Invalid event time.");
 const state=ledgerState(candidate,events);
 if(state.withdrawn)throw Error("Withdrawn ledger is closed; clear it to start a new worksheet.");
 const kind=input.kind,actor=input.actor,note=bounded(input.note,600);
 if(!["commitment","delivery","milestone","correction","withdrawal"].includes(kind)||!["builder","backer","observer"].includes(actor)||!note)throw Error("Select an event, reporting role and explanation.");
 const event={id:"event-"+(events.length+1),kind,actor,note,recordedAt:at,status:"self-reported-unverified"};
 if(kind==="commitment"||kind==="delivery"){
  if(typeof input.amount!=="string"||!/^\d{1,6}$/.test(input.amount)||Number(input.amount)<1)throw Error("Enter a positive whole resource quantity.");
  event.amount=Number(input.amount);event.unit=candidate.unit;
  if(kind==="commitment"&&(actor!=="backer"||at.slice(0,10)>candidate.expires||state.committed+event.amount>candidate.requested))throw Error("Commitment claims require the backer role, unexpired offer and capacity within the requested quantity.");
  if(kind==="delivery"&&state.delivered+event.amount>state.committed)throw Error("Claimed delivery cannot exceed active claimed commitments.");
 }
 if(kind==="correction"){
  const target=state.active.find(e=>e.id===input.target);
  if(!target)throw Error("Choose an active claim to retract.");
  if(target.kind==="commitment"&&state.committed-target.amount<state.delivered)throw Error("Retract dependent delivery claims first.");
  event.target=target.id;
 }
 return [...events,event];
}
export function exportLedger(candidate,events,permission,approved){
 if(!candidate||permission!==true||approved!==true||!events.length)throw Error("Record at least one event and explicitly approve export.");
 const summary=ledgerState(candidate,events);
 return {schema:"phifoundry.ledger.v1",status:"unsigned-local-claims",publication:"not-published",fixture:candidate.fixture,candidate:{builder:candidate.builder,backer:candidate.backer,category:candidate.category,unit:candidate.unit,requested:candidate.requested,offered:candidate.offered,asOf:candidate.asOf,expires:candidate.expires,terms:candidate.terms,safety:candidate.safety,verification:"unverified"},events:events.map(e=>({...e})),summary:{claimedCommitment:summary.committed,claimedDelivery:summary.delivered,claimedMilestones:summary.milestones,withdrawn:summary.withdrawn},permission:"local-operator-attestation-only",notice:"Unsigned, editable local claims; no authenticated identity, delivery, consent, commitment or tamper-proof audit. Withdrawal closes this worksheet, not external copies."};
}
