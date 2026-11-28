// All people, claims and offers below are fictional; no external data is collected.
const gate={visibility:'public',consent:'active',expires:'2099-12-31'};
export const categories={compute:'Compute access',hardware:'Equipment',mentorship:'Mentorship'};
export const builders=[
{id:'b1',name:'Avery Reed',type:'Proven builder',initials:'AR',field:'Local AI & accessibility',skills:['Python','Local inference','Accessible UI'],story:'Building a speech-friendly offline assistant for people with unreliable internet.',evidence:'Offline prototype and reproducibility notes (fictional).',need:{...gate,id:'n1',category:'compute',amount:12,unit:'GPU-hours',mode:'remote'}},
{id:'b2',name:'Sam Rivera',type:'Emerging builder',initials:'SR',field:'Repair & sustainable hardware',skills:['Electronics','Repair','Prototyping'],story:'Learning to repair donated electronics and make them useful again.',evidence:'Practical demonstration proposal; no public portfolio required.',need:{...gate,id:'n2',category:'hardware',amount:1,unit:'kit',mode:'local'}},
{id:'b3',name:'Jordan Chen',type:'Collaborative builder',initials:'JC',field:'Open education',skills:['Design','Documentation','Teaching'],story:'Creating accessible learning tools and looking for an experienced collaborator.',evidence:'Sample learning module and contribution plan (fictional).',need:{...gate,id:'n3',category:'mentorship',amount:3,unit:'hours',mode:'remote'}}
];
export const offers=[
{...gate,id:'o1',name:'Open Compute Collective',category:'compute',amount:24,unit:'GPU-hours',mode:'remote',terms:'Illustrative donated compute; no ownership or exclusivity.'},
{...gate,id:'o2',name:'Community Repair Workshop',category:'hardware',amount:2,unit:'kit',mode:'local',terms:'Illustrative tool loan; local pickup must be confirmed.'},
{...gate,id:'o3',name:'Independent Learning Guild',category:'mentorship',amount:6,unit:'hours',mode:'remote',terms:'Illustrative volunteer guidance; no obligation.'},
{...gate,id:'o4',name:'Small Compute Pool',category:'compute',amount:4,unit:'GPU-hours',mode:'remote',terms:'Illustrative limited compute.'}
];
