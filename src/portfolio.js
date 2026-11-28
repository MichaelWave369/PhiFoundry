import {evidenceRecord,githubObservation} from './evidence.js';
function clean(value,max){return typeof value==="string"?value.trim().slice(0,max):""}
export function publicPacket(draft){
 const name=clean(draft.name,80),field=clean(draft.field,120),goal=clean(draft.goal,1000),skills=clean(draft.skills,400).split(",").map(s=>s.trim()).filter(Boolean).slice(0,12);
 const paths=["prototype","practical","collaboration","learning"];
 if(!name||!field||!goal||!paths.includes(draft.path))throw new Error("Display name, field, goal and evidence pathway are required.");
 const category=draft.category;
 if(!["compute","hardware","mentorship","collaboration","other"].includes(category))throw new Error("Choose a resource category.");
 const evidence=clean(draft.evidence,800);
 const records=draft.records??[];
 if(!Array.isArray(records)||records.length>9)throw Error("Invalid evidence entries.");
 const sources=records.map(item=>{
  const record=evidenceRecord(item);
  if(item.observation){
   const o=item.observation;
   if(record.kind!=="github"||o.status!=="public-metadata-observed"||typeof o.repository!=="string")throw Error("Invalid metadata observation.");
   record.observation=githubObservation(record.source,{private:false,html_url:o.repository,full_name:o.repository.replace("https://github.com/",""),fork:o.fork,archived:o.archived,language:o.language},o.observedAt);
  }
  return record;
 });
 return {schema:"phifoundry.portfolio.v2",status:"self-reported",publication:"not-published",builder:{displayName:name,field,goal,skills},evidence:{pathway:draft.path,description:evidence,verification:"unverified",sources},need:{category,description:clean(draft.need,500)}};
}
export function exportPacket(draft,consent){if(consent!==true)throw new Error("Explicit export consent is required.");return JSON.stringify(publicPacket(draft),null,2)+"\n"}
