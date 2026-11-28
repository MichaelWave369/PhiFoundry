export const matchUnits={"compute":"GPU-hours","hardware":"kit","mentorship":"hours","collaboration":"hours"};
function textField(v,max){return typeof v==="string"?v.trim().slice(0,max):""}
function dateOK(v){if(typeof v!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(v))return false;const d=new Date(v+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===v}
function parsePacket(text){if(typeof text!=="string"||text.length>65536)throw Error("Choose a JSON packet under 64 KiB.");let p;try{p=JSON.parse(text)}catch{throw Error("Invalid JSON packet.")}if(!p||typeof p!=="object"||Array.isArray(p))throw Error("Invalid packet.");return p}
export function readBuilder(text){
 const p=parsePacket(text),alias=textField(p.builder?.displayName,80),category=p.need?.category;
 if(!["phifoundry.portfolio.v1","phifoundry.portfolio.v2"].includes(p.schema)||p.status!=="self-reported"||p.publication!=="not-published"||!alias||![...Object.keys(matchUnits),"other"].includes(category))throw Error("Expected a valid unpublished builder portfolio.");
 return {alias,category,description:textField(p.need.description,500),verification:"unverified"};
}
export function readOffer(text){
 const p=parsePacket(text),o=p.offer,alias=textField(p.backer?.alias,80);
 if(p.schema!=="phifoundry.offer.v1"||p.status!=="self-reported-nonbinding"||p.publication!=="not-published"||!alias||!o||!Object.hasOwn(matchUnits,o.category)||o.unit!==matchUnits[o.category]||!Number.isSafeInteger(o.amount)||o.amount<1||o.amount>999999||!["remote","local","either"].includes(o.mode)||!dateOK(o.expires)||p.declarations?.noFinancialTerms!==true||p.declarations?.noCoercion!==true)throw Error("Expected a valid unpublished nonfinancial resource offer.");
 if((["mentorship","collaboration"].includes(o.category)?o.arrangement!=="volunteer":!["gift","loan"].includes(o.arrangement)))throw Error("Invalid resource arrangement.");
 const description=textField(o.description,800),terms=textField(o.terms,1000),safety=textField(o.safety,500);
 if(!description||!terms||!safety)throw Error("Offer terms, description and safety limitations are required.");
 return {alias,category:o.category,unit:o.unit,amount:o.amount,mode:o.mode,arrangement:o.arrangement,description,terms,conditions:textField(o.conditions,500),safety,expires:o.expires,identity:"unverified",availability:"unverified"};
}
export function compareLocal(builder,offer,form,today){
 const result=(state,reasons)=>({state,reasons});
 if(!builder||!offer)return result("blocked",["Load both local packets."]);
 if(form.builderPermission!==true||form.backerPermission!==true)return result("blocked",["Declare permission to use each packet for this local comparison."]);
 if(!dateOK(today)||!dateOK(offer.expires)||offer.expires<today)return result("blocked",["Offer expired or date invalid."]);
 if(!Object.hasOwn(matchUnits,builder.category))return result("blocked",["This category requires a separate manual pathway."]);
 if(builder.category!==offer.category||matchUnits[builder.category]!==offer.unit)return result("incompatible",["Resource categories or units differ."]);
 if(typeof form.amount!=="string"||!/^\d{1,6}$/.test(form.amount)||Number(form.amount)<1||!["remote","local","either"].includes(form.mode))return result("blocked",["Supply a positive whole quantity and delivery preference; these are not inferred from the portfolio."]);
 if(Number(form.amount)>offer.amount)return result("incompatible",["Declared capacity is below the requested quantity."]);
 if(form.mode!=="either"&&offer.mode!=="either"&&form.mode!==offer.mode)return result("incompatible",["Declared delivery preferences do not overlap."]);
 return result("review",["Resource category and unit align.","Declared capacity meets the entered quantity.","Delivery preferences overlap; actual location, scheduling and access remain unconfirmed.","Terms, safety, eligibility, identity, availability and genuine bilateral consent still require human confirmation."]);
}
export function matchDraft(builder,offer,form,today,approved,fixture=false){
 if(approved!==true)throw Error("Explicit export consent is required.");
 const result=compareLocal(builder,offer,form,today);
 if(result.state!=="review")throw Error("Only review candidates can be exported.");
 return {schema:"phifoundry.match.v1",status:"unsigned-local-candidate",publication:"not-published",fixture:fixture===true,asOf:today,builder:{alias:builder.alias,category:builder.category,description:builder.description,amount:Number(form.amount),unit:matchUnits[builder.category],mode:form.mode,verification:"unverified"},offer:{alias:offer.alias,category:offer.category,unit:offer.unit,amount:offer.amount,mode:offer.mode,arrangement:offer.arrangement,description:offer.description,terms:offer.terms,conditions:offer.conditions,safety:offer.safety,expires:offer.expires,identity:"unverified",availability:"unverified"},comparison:result,permission:"local-operator-attestation-only",bilateralConsent:"not-authenticated",notice:"No introduction, commitment, reservation, verification or funding decision. Free text is not independently screened."};
}
