export const units={"compute":"GPU-hours","hardware":"kit","mentorship":"hours","collaboration":"hours"};
function bounded(v,max){return typeof v==="string"?v.trim().slice(0,max):""}
export function validDate(v){if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v}
export function offerPacket(draft,today){
 if(!draft||!validDate(today))throw Error("Invalid worksheet or current date.");
 const alias=bounded(draft.alias,80),description=bounded(draft.description,800),terms=bounded(draft.terms,1000),conditions=bounded(draft.conditions,500),safety=bounded(draft.safety,500);
 if(!alias||!description||!terms||!safety)throw Error("Alias, resource description, terms and safety limitations are required.");
 if(!Object.hasOwn(units,draft.category)||!["remote","local","either"].includes(draft.mode))throw Error("Choose a supported resource and delivery mode.");
 if(!["gift","loan","volunteer"].includes(draft.arrangement))throw Error("Only nonfinancial gift, loan or volunteer arrangements are supported.");
 if(draft.category==="hardware"&&!["gift","loan"].includes(draft.arrangement)||["mentorship","collaboration"].includes(draft.category)&&draft.arrangement!=="volunteer"||draft.category==="compute"&&draft.arrangement!=="loan"&&draft.arrangement!=="gift")throw Error("Choose an arrangement appropriate to the resource.");
 if(typeof draft.amount!=="string"||!/^\d{1,6}$/.test(draft.amount)||Number(draft.amount)<1)throw Error("Enter a whole quantity from 1 to 999999.");
 if(!validDate(draft.expires)||draft.expires<today)throw Error("Choose a valid expiration date today or later (UTC).");
 if(draft.noFinancialTerms!==true||draft.noCoercion!==true)throw Error("Confirm nonfinancial terms and voluntary participation.");
 return {schema:"phifoundry.offer.v1",status:"self-reported-nonbinding",publication:"not-published",backer:{alias,identity:"unverified"},offer:{category:draft.category,unit:units[draft.category],amount:Number(draft.amount),mode:draft.mode,arrangement:draft.arrangement,description,terms,conditions,safety,expires:draft.expires,availability:"unverified"},declarations:{noFinancialTerms:true,noCoercion:true},notice:"Unsigned local draft; not a verified offer, commitment, funding decision or public listing."};
}
export function exportOffer(draft,consent,today){if(consent!==true)throw Error("Explicit export consent is required.");return JSON.stringify(offerPacket(draft,today),null,2)+"\n"}
