export function githubRepo(value){
 const m=typeof value==="string"&&/^https:\/\/github\.com\/([A-Za-z0-9-]{1,39})\/([A-Za-z0-9_.-]{1,100})\/?$/.exec(value.trim());
 if(!m||[".",".."].includes(m[2])||/\.git$/i.test(m[2]))throw Error("Use a public GitHub repository web URL (owner/repository), without query or fragment.");
 return {url:"https://github.com/"+m[1]+"/"+m[2],api:"https://api.github.com/repos/"+m[1]+"/"+m[2]};
}
export function evidenceRecord(input){
 if(!input||!["github","work-sample","practical","collaboration","learning"].includes(input.kind))throw Error("Select an evidence type.");
 const title=typeof input.title==="string"?input.title.trim().slice(0,120):"";
 const claim=typeof input.claim==="string"?input.claim.trim().slice(0,600):"";
 if(!title||!claim)throw Error("Title and contribution description are required.");
 const ref=typeof input.source==="string"?input.source.trim():"";
 let source=null;
 if(input.kind==="github")source=githubRepo(ref).url;
 else if(ref){if(ref.length>500||!/^https:\/\/[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:\/[^\s?#\\]*)?$/.test(ref)||/[\x00-\x1f\x7f]/.test(ref))throw Error("Use a public HTTPS reference without credentials, query or fragment.");source=ref}
 return {kind:input.kind,title,claim,source,verification:"unverified"};
}
export function githubObservation(source,data,observedAt){
 const expected=githubRepo(source).url;
 if(!data||data.private!==false||typeof data.html_url!=="string"||typeof data.full_name!=="string"||typeof data.fork!=="boolean"||typeof data.archived!=="boolean")throw Error("Expected public repository metadata was not returned.");
 const actual=githubRepo(data.html_url).url;
 if(actual.toLowerCase()!==expected.toLowerCase()||actual.toLowerCase()!==("https://github.com/"+data.full_name).toLowerCase())throw Error("Repository identity mismatch.");
 if(typeof observedAt!=="string"||!Number.isFinite(Date.parse(observedAt)))throw Error("Invalid observation time.");
 return {status:"public-metadata-observed",repository:actual,observedAt,fork:data.fork,archived:data.archived,language:typeof data.language==="string"?data.language.slice(0,80):null,limitation:"Public metadata does not verify authorship, contribution or quality."};
}
