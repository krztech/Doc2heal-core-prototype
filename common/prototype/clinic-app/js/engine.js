"use strict";
/* DoctoHeal engine: ClinicConfig -> derive() -> everything the user sees. Visit engine enforces the rules that never move. */
const clone=o=>JSON.parse(JSON.stringify(o));
const gp=(o,p)=>p.split('.').reduce((a,k)=>a==null?a:a[k],o);
const sp=(o,p,v)=>{const ks=p.split('.');let a=o;for(let i=0;i<ks.length-1;i++){if(a[ks[i]]==null)a[ks[i]]={};a=a[ks[i]]}a[ks[ks.length-1]]=v};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let _id=100;const uid=p=>(p||'x')+(++_id);
const nowT=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});

const DUTIES={booking:'Booking',registration:'Registration and check-in',queue:'Queue and calling',fee:'Fee collection',triage:'Vitals and triage',procedures:'Procedures',specimen:'Specimen collection',labbench:'Lab bench',consult:'Consultation',pharmacy:'Pharmacy desk',restricted:'Restricted drug dispensing',stock:'Stock',billing:'Billing and cash',approvals:'Approvals'};
const CLINICAL_ONLY=['consult','restricted','procedures','labbench'];   // never given to a helper
const ROLE_DEFS={admin:'Clinic owner / admin',doctor:'Doctor',nurse:'Nurse',front:'Front desk',pharm:'Pharmacist',billing:'Billing',lab:'Lab technician'};
const DEFAULT_MATRIX=()=>({admin:['approvals'],doctor:['consult','restricted'],nurse:['triage','procedures','specimen'],front:['booking','registration','queue','fee'],pharm:['pharmacy','restricted','stock'],billing:['billing','fee'],lab:['labbench','specimen']});

const STAGES=[
{n:1,k:'home',name:'Setup home',phase:'Identity',needs:[]},
{n:2,k:'profile',name:'Clinic profile',phase:'Identity',needs:[]},
{n:3,k:'template',name:'Template',phase:'Identity',needs:[2]},
{n:4,k:'switches',name:'Feature switches',phase:'Identity',needs:[3]},
{n:5,k:'legal',name:'Legal details',phase:'Operations',needs:[3,4]},
{n:6,k:'team',name:'Team plan',phase:'Operations',needs:[3,4],skip:c=>c.template==='solo'},
{n:7,k:'roles',name:'Roles and access',phase:'Operations',needs:[4]},
{n:8,k:'catalogue',name:'Catalogue',phase:'Operations',needs:[4]},
{n:9,k:'staff',name:'Add staff',phase:'Execution',needs:[7,2]},
{n:10,k:'forms',name:'Forms setup',phase:'Execution',needs:[4]},
{n:11,k:'signoff',name:'Clinical sign-off',phase:'Execution',needs:[8,10,9]},
{n:12,k:'compliance',name:'Compliance',phase:'Execution',needs:[]},
{n:13,k:'ready',name:'Readiness and go live',phase:'Validation',needs:[2,3,4,5,6,7,8,9,10,11,12]}];

function baseCfg(){return{
 name:'',template:'',templateLocked:false,access:'open',lifecycle:'setup',
 profile:{phone:'',emergency:'',support:'',email:'',inquiry:'',street:'',city:'',district:'',state:'Tamil Nadu',pincode:'',landmark:'',open:'09:00',close:'20:00',languages:['English','Tamil'],holidays:[],shiftsOn:false,shifts:[{name:'Morning',start:'09:00',end:'14:00',min:2},{name:'Evening',start:'14:00',end:'20:00',min:2}],doctors:[]},
 sw:{
  arrival:{mode:'walkin',channels:['call'],queue:'token',grace:15,standby:false,hold:5},
  reg:{depth:'lean',dupKey:'mobile',tiers:[],idMode:'auto',idPattern:'CLN/{YYYY}/{SEQ6}',privacy:true,share:true,guardian:true,abdm:false,abdmMode:'scan',fee:'none'},
  triage:{on:false,owner:'nurse',vitals:['bp','pulse','temp','spo2'],custom:[],complaint:true,screening:true,standing:['Fingerstick blood sugar','12-lead ECG if chest discomfort'],spo2:94,temp:100.4,sys:140,dia:90,alert:'fast'},
  consult:{icdGate:true,templates:true},
  proc:{on:false,type:'standard',consent:true,billing:'fixed'},
  inv:{level:'off',modality:['lab'],routing:['print'],collection:'station',ranges:'standard',equip:'manual',intake:['text','pdf']},
  post:{follow:'alert',handout:'consolidated',pharmRoute:'queue',billRoute:'auto',order:'pharmacy-first'},
  pharm:{on:false,restricted:true},
  bill:{on:false,timing:'after',partial:true,credit:false,tax:'inclusive',methods:['cash'],prefix:'INV',cap:{front:5,billing:10,doctor:20}}},
 legal:{},team:{perDay:60,peak:12,consultMin:10,target:40,doctors:1,nurses:0,front:1,billing:0,pharm:0,lab:0,fixed:true},
 matrix:DEFAULT_MATRIX(),customRoles:[],
 staff:[],catalogue:null,
 forms:{letter:'',rx:'Standard (generic + brand + dose + duration)',consents:{},ops:[]},
 signoff:{items:{thr:false,so:false,tpl:false,dose:false},by:'',at:''},
 compliance:{owner:false,privacy:false,terms:false,name:''},
 safety:{allergy:true,dose:true,weight:true,critical:'Potassium above 6'},stages:{1:'done'},order:[1,2,3,4,5,6,7,8,9,10,11,12,13],audit:[],goLive:{checks:{fin:false,ops:false,tech:false,sec:false},note:''}}}

/* ---------- derivation: the whole application from one config ---------- */
function derive(c){
 const sw=c.sw,solo=c.template==='solo';
 const labRoute=sw.inv.level==='routing'||sw.inv.level==='inhouse',inhouse=sw.inv.level==='inhouse';
 const P=[],add=(k,label,duty,extra)=>P.push(Object.assign({k,label,duty},extra||{}));
 add('reg','Registered','registration');
 if(sw.reg.privacy) add('verify','Verification and consent','registration');
 if(sw.bill.on&&(sw.bill.timing==='advance'||sw.reg.fee!=='none')) add('fee','Fee collected','fee');
 add('checkin','Checked in','queue');
 if(sw.triage.on) add('triage','Triage','triage');
 if(sw.bill.on&&sw.bill.timing==='before') add('billing','Billing','billing');
 add('called','With doctor','consult');add('consult','In consultation','consult');add('signed','Signed','consult');
 if(sw.proc.on||labRoute) add('orders','Orders in progress',sw.proc.on?'procedures':'specimen');
 if(inhouse) add('results','Results review','consult');
 const tail=[];
 if(sw.pharm.on&&sw.post.pharmRoute==='queue') tail.push(['pharmacy','Pharmacy','pharmacy']);
 if(sw.bill.on&&sw.bill.timing!=='before') tail.push(['billing','Billing','billing']);
 if(sw.post.order==='billing-first') tail.reverse();
 tail.forEach(t=>add(t[0],t[1],t[2]));
 add('checkout','Check-out','registration');add('closed','Closed','registration');
 // roles
 const active={admin:true,doctor:true,front:!solo||c.customRoles.length>0||c.staff.some(s=>s.role==='front'),nurse:false,pharm:sw.pharm.on,billing:sw.bill.on&&!solo,lab:inhouse};
 if(solo){active.front=c.staff.some(s=>s.role==='front');active.nurse=c.staff.some(s=>s.role==='nurse');active.billing=sw.bill.on&&c.staff.some(s=>s.role==='billing');active.pharm=sw.pharm.on&&c.staff.some(s=>s.role==='pharm')}
 else{active.nurse=sw.triage.on||sw.proc.on||labRoute;active.front=true}
 const roles=Object.keys(ROLE_DEFS).filter(r=>active[r]).map(r=>({id:r,name:ROLE_DEFS[r],duties:(c.matrix[r]||[]).slice()}));
 c.customRoles.forEach(cr=>roles.push({id:cr.id,name:cr.name,custom:true,duties:(c.matrix[cr.id]||[]).slice()}));
 const need=new Set(['registration','queue','consult','approvals']);
 if(sw.arrival.mode!=='walkin') need.add('booking');
 if(sw.triage.on) need.add('triage'); if(sw.proc.on) need.add('procedures');
 if(labRoute) need.add('specimen'); if(inhouse) need.add('labbench');
 if(sw.pharm.on){need.add('pharmacy');if(sw.pharm.restricted)need.add('restricted')}
 if(sw.bill.on){need.add('billing');if(sw.reg.fee!=='none'||sw.bill.timing==='advance')need.add('fee')}
 const holder={},gaps=[];
 need.forEach(d=>{let r=roles.find(x=>x.duties.includes(d)&&!(CLINICAL_ONLY.includes(d)&&x.custom));if(!r&&solo&&d!=='approvals')r=roles.find(x=>x.id==='doctor');if(!r&&d==='approvals')r=roles.find(x=>x.id==='admin');if(r)holder[d]=r.id;else gaps.push(d)});
 // doctor in a solo clinic holds whatever nobody else holds
 const hold=r=>[...need].filter(d=>holder[d]===r);
 // navigation per role (only enabled modules and held duties)
 const S=[
  {id:'home',label:'Home',duty:null},
  {id:'register',label:'Register patient',duty:'registration'},
  {id:'bookings',label:'Bookings',duty:'booking',ok:sw.arrival.mode!=='walkin'},
  {id:'online',label:'Online bookings',duty:'booking',ok:sw.arrival.mode!=='walkin'&&(sw.arrival.channels.includes('website')||sw.arrival.channels.includes('whatsapp'))},
  {id:'queue',label:'Queue board',duty:'queue'},
  {id:'fees',label:'Fees',duty:'fee',ok:sw.reg.fee!=='none'},
  {id:'requests',label:'Requests',duty:'billing',ok:sw.bill.on},
  {id:'stock',label:'Stock',duty:'stock',ok:sw.pharm.on},
  {id:'returns',label:'Returns',duty:'pharmacy',ok:sw.pharm.on},
  {id:'counter',label:'Counter sale',duty:'pharmacy',ok:sw.pharm.on},
  {id:'requests',label:'Requests',duty:'fee',ok:sw.bill.on},
  {id:'triage',label:'Triage',duty:'triage',ok:sw.triage.on},
  {id:'orders',label:'Nurse orders',duty:sw.proc.on?'procedures':'specimen',ok:sw.proc.on||(labRoute&&sw.inv.collection==='station')},
  {id:'consult',label:'Consultations',duty:'consult'},
  {id:'results',label:'Results',duty:'consult',ok:labRoute},
  {id:'lab',label:'Lab bench',duty:'labbench',ok:inhouse},
  {id:'pharmacy',label:'Pharmacy',duty:'pharmacy',ok:sw.pharm.on},
  {id:'billing',label:'Billing',duty:'billing',ok:sw.bill.on},
  {id:'checkout',label:'Check-out',duty:'registration'},
  {id:'phone',label:'Phone bookings',duty:'registration'},
  {id:'files',label:'Patient files',duty:'registration'},
  {id:'files',label:'Patient files',duty:'consult'},
  {id:'observe',label:'Observation',duty:'triage'},
  {id:'crash',label:'Emergency cart',duty:'triage'},
  {id:'handover',label:'Handover',duty:null,ok:!!c.profile.shiftsOn}];
 const nav={};
 roles.forEach(r=>{const hs=hold(r.id).concat(r.duties);nav[r.id]=S.filter(s=>s.id==='home'||((s.ok===undefined||s.ok)&&s.duty&&hs.includes(s.duty)&&(s.id!=='queue'||true))||(s.id==='handover'&&c.profile.shiftsOn&&r.id!=='admin'));
  nav[r.id]=nav[r.id].filter((s,i,a)=>a.findIndex(q=>q.id===s.id)===i);
  if(r.id==='admin')nav[r.id]=[]});
 if(nav.doctor&&!nav.doctor.find(s=>s.id==='results')&&labRoute)nav.doctor.push(S.find(s=>s.id==='results'));
 // catalogue sections
 const cat=[{k:'consult',n:'Consultations'}];
 if(sw.triage.on)cat.push({k:'vitals',n:'Vitals and screening'});
 if(sw.proc.on)cat.push({k:'proc',n:'Procedures'});
 if(labRoute||sw.inv.level==='0'){if(sw.inv.modality.includes('lab'))cat.push({k:'lab',n:'Lab tests'});if(sw.inv.modality.includes('imaging'))cat.push({k:'img',n:'Imaging'})}
 if(sw.pharm.on)cat.push({k:'med',n:'Medicines'});
 if(sw.reg.fee!=='none')cat.push({k:'regfee',n:'Registration fee'});
 // licences
 const L=[{k:'tnce',n:'Tamil Nadu Clinical Establishments registration',g:'B',why:'Always asked'},{k:'council',n:'Medical council registration (each doctor)',g:'D',why:'Always asked'},{k:'insure',n:'Medical malpractice insurance policy',g:'C',why:'Always asked'}];
 if(sw.proc.on){L.push({k:'bmw',n:'Biomedical waste authorisation',g:'B',why:'Procedures on'},{k:'pcb',n:'Pollution control board authorisation',g:'B',why:'Procedures on'})}
 if(sw.pharm.on){L.push({k:'drug',n:'Retail drug licence',g:'B',why:'Pharmacy on'},{k:'pharmreg',n:"Supervising pharmacist's registration",g:'B',why:'Pharmacy on'})}
 if(inhouse)L.push({k:'cea',n:'Laboratory registration (CEA)',g:'B',why:'In-house lab on'});
 if(sw.inv.modality.includes('imaging')&&labRoute){L.push({k:'pcpndt',n:'PCPNDT registration',g:'B',why:'Ultrasound in house'},{k:'aerb',n:'AERB equipment licence',g:'B',why:'X-ray or CT in house'})}
 L.push({k:'pan',n:'PAN of the clinic or owner',g:'C',why:'Always asked (tax and payouts)'});
 if(c.template==='group'||c.template==='multi'||sw.proc.on)L.push({k:'fire',n:'Fire safety no-objection certificate',g:'B',why:'Group, multi-branch or procedures'});
 if(sw.bill.on){L.push({k:'gstin',n:'Clinic GSTIN'+(c.template==='multi'?' (per branch)':''),g:'C',why:'Billing on with GST'})}
 if(sw.reg.abdm)L.push({k:'hfr',n:'ABDM Health Facility Registry details',g:'B',why:'ABDM enabled'});
 // documents the clinic prints or collects
 const docs=[{k:'rx',n:'Prescription'},{k:'consent_priv',n:'Privacy and treatment consent',on:sw.reg.privacy},{k:'consent_share',n:'Data-sharing opt-in',on:sw.reg.share},{k:'consent_guard',n:'Guardian consent (minor)',on:sw.reg.guardian},{k:'consent_proc',n:'Procedure consent',on:sw.proc.on&&sw.proc.consent},{k:'consent_abdm',n:'ABDM consent',on:sw.reg.abdm},{k:'slip',n:'Lab order slip',on:sw.inv.level==='routing'&&sw.inv.routing.includes('print')||sw.inv.level==='0'},{k:'handout',n:sw.post.handout==='consolidated'?'Consolidated prescription and invoice':'Discharge summary',on:true},{k:'invoice',n:'Invoice and receipt',on:sw.bill.on},{k:'token',n:'Token slip',on:sw.arrival.queue==='token'}].filter(d=>d.on===undefined||d.on);
 const queues=[{k:'waiting',n:'Waiting room'},sw.triage.on&&{k:'triage',n:'Triage queue'},{k:'doctor',n:'Doctor lineup'},(sw.proc.on||labRoute)&&{k:'orders',n:'Nurse orders feed'},inhouse&&{k:'lab',n:'Lab specimen queue'},sw.pharm.on&&sw.post.pharmRoute==='queue'&&{k:'pharmacy',n:'Pharmacy queue'},sw.bill.on&&{k:'billing',n:'To Billing queue'}].filter(Boolean);
 return{pipeline:P,roles,holder,gaps,hold,nav,catalogue:cat,licences:L,docs,queues,labRoute,inhouse,solo,need:[...need]}}

/* ---------- stages: dependencies, status, readiness ---------- */
function stageSkipped(c,s){return s.skip&&s.skip(c)}
const ALLERGY_CLASS={penicillin:['amoxicillin','amoxycillin','ampicillin','penicillin','cloxacillin','piperacillin','co-amoxiclav','amoxiclav','augmentin'],sulfa:['sulfamethoxazole','cotrimoxazole','co-trimoxazole','sulfasalazine'],sulpha:['sulfamethoxazole','cotrimoxazole','co-trimoxazole','sulfasalazine'],aspirin:['aspirin','acetylsalicylic'],nsaid:['ibuprofen','diclofenac','naproxen','aspirin','ketorolac'],cephalosporin:['cefixime','ceftriaxone','cefuroxime','cephalexin','cefpodoxime'],macrolide:['azithromycin','clarithromycin','erythromycin']};
function allergyConflict(allergy,drug,generic){if(!allergy||/^(none|unknown|nil|not recorded)$/i.test(allergy.trim()))return null;const hay=((drug||'')+' '+(generic||'')).toLowerCase();for(const a of allergy.toLowerCase().split(/[,;/]+/).map(x=>x.trim()).filter(Boolean)){if(hay.includes(a))return a;for(const k in ALLERGY_CLASS){if(a.includes(k)&&ALLERGY_CLASS[k].some(d=>hay.includes(d)))return a}}return null}
const isCash=p=>String((p||{}).mode||'').toLowerCase()==='cash';
function stageDone(c,n){const s=STAGES.find(x=>x.n===n);return stageSkipped(c,s)||c.stages[n]==='done'}
function stageBlockers(c,n){const s=STAGES.find(x=>x.n===n);return s.needs.filter(m=>!stageDone(c,m)).map(m=>STAGES.find(x=>x.n===m).name)}
function markReview(c,list){list.forEach(n=>{if(c.stages[n]==='done')c.stages[n]='review'})}
function readiness(c,D){D=D||derive(c);const items=[];
 STAGES.filter(s=>s.n>1&&s.n<13).forEach(s=>{if(!stageSkipped(c,s))items.push({ok:c.stages[s.n]==='done',n:s.n,t:'Stage '+s.n+': '+s.name+(c.stages[s.n]==='review'?' (needs review)':'')})});
 D.need.forEach(d=>items.push({ok:!!D.holder[d],n:7,t:'Duty has a holder: '+DUTIES[d]}));
 items.push({ok:c.profile.doctors.length>0&&c.staff.some(s=>s.role==='doctor'),n:9,t:'At least one doctor added as staff'});
 items.push({ok:c.staff.filter(s=>['doctor','nurse','pharm'].includes(s.role)).every(s=>s.verified),n:9,t:'Doctors, nurses and pharmacists verified'});
 items.push({ok:D.licences.every(l=>c.legal[l.k]&&c.legal[l.k].no&&c.legal[l.k].exp&&!c.legal[l.k].pending),n:5,t:'Every licence has a number, a document and a validity date'});
 items.push({ok:c.compliance.owner&&c.compliance.privacy&&c.compliance.terms,n:12,t:'Owner accepted responsibility, privacy and platform terms'});
 const cat=c.catalogue||{},badCat=Object.keys(cat).flatMap(k=>cat[k].map(i=>({k,i}))).filter(x=>!String(x.i.name||'').trim()||x.i.name==='New item'||!(Number(x.i.price)>=0)||Number(x.i.price)>100000);
 items.push({ok:badCat.length===0,n:8,t:'Catalogue: every item has a real name and a price of 0 or more'+(badCat.length?' ('+badCat.length+' to fix)':'')});
 items.push({ok:c.staff.filter(s=>['doctor','nurse','pharm'].includes(s.role)).every(s=>String(s.council||'').trim().length>2),n:9,t:'Doctors, nurses and pharmacists have a council registration number'});
 items.push({ok:!!(c.profile.phone&&/^\d{6}$/.test(String(c.profile.pincode||''))&&c.profile.city),n:2,t:'Clinic profile has a phone, a city and a 6-digit pincode'});
 if(c.template==='multi'){items.push({ok:(c.branches||[]).length>=2,n:3,t:'Branches: at least two are listed'});items.push({ok:c.staff.every(s=>s.branch||s.role==='admin'),n:9,t:'Every staff member is assigned to a branch'})}
 items.push({ok:String(c.compliance.name||'').trim().length>2,n:12,t:'Compliance signer name is recorded'});
 return items}
function audit(c,what,detail,x){c.audit.unshift(Object.assign({t:new Date().toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'}),what,detail:detail||'',who:(typeof APP!=='undefined'&&APP.role)||'system'},x||{}))}
function impact(before,after){const b=derive(before),a=derive(after),d=[];const diff=(l,x,y)=>{const add=y.filter(i=>!x.includes(i)),rem=x.filter(i=>!y.includes(i));if(add.length)d.push({l,add});if(rem.length)d.push({l,rem})};
 diff('Visit steps',b.pipeline.map(p=>p.label),a.pipeline.map(p=>p.label));diff('Roles',b.roles.map(r=>r.name),a.roles.map(r=>r.name));diff('Catalogue sections',b.catalogue.map(x=>x.n),a.catalogue.map(x=>x.n));diff('Licences asked',b.licences.map(x=>x.n),a.licences.map(x=>x.n));diff('Documents',b.docs.map(x=>x.n),a.docs.map(x=>x.n));diff('Queues',b.queues.map(x=>x.n),a.queues.map(x=>x.n));
 Object.keys(a.nav).forEach(r=>{const x=(b.nav[r]||[]).map(i=>i.label),y=a.nav[r].map(i=>i.label);const add=y.filter(i=>!x.includes(i)),rem=x.filter(i=>!y.includes(i));if(add.length||rem.length)d.push({l:'Sidebar: '+ROLE_DEFS[r],add,rem})});return d}

/* ---------- visit engine ---------- */
function idx(D,k){return D.pipeline.findIndex(p=>p.k===k)}
function stageObj(D,v){return D.pipeline.find(p=>p.k===v.stage)||D.pipeline[0]}
function blockers(C,v){const D=C.D,c=C.cfg,out=[];const cur=v.stage;
 if(C.dayClosed)out.push('The desk is closed for the day.');
 if(cur==='verify'&&!v.consent&&!v.emergency)out.push('Privacy and treatment consent is not signed.');
 if(cur==='verify'&&v.minor&&!v.guardian&&c.sw.reg.guardian)out.push('Guardian consent is needed for a minor.');
 if(cur==='fee'&&!v.feePaid&&c.sw.reg.fee==='mandatory'&&!v.emergency)out.push('The registration fee is not collected.');
 if(cur==='triage'&&!v.vitals)out.push('Vitals are not recorded.');
 if(['signed','orders','results','pharmacy','billing','checkout'].includes(cur)&&v.hold)out.push('Critical finding: the doctor must record a decision first.');
 if(cur==='consult'&&!v.signed)out.push('The prescription is not signed.');
 if(cur==='pharmacy'&&!v.signed)out.push('An unsigned prescription is never dispensed.');
 if(cur==='billing'&&!c.sw.bill.credit&&paid(v)<net(v)&&!v.billOk)out.push('Payment is pending (credit is not allowed).');
 if(cur==='orders'&&v.procs&&v.procs.some(p=>p.st!=='Done'))out.push('A procedure is still in progress.');
 if(cur==='results'&&v.tests&&v.tests.some(t=>t.st!=='Reviewed'&&t.inhouse))out.push('Results are not yet reviewed by the doctor.');
 return out}
function nextKey(D,v){const i=idx(D,v.stage);let j=i+1;while(j<D.pipeline.length){const k=D.pipeline[j].k;if(v.emergency&&['verify','fee','triage'].includes(k)){j++;continue}if(k==='orders'&&!((v.procs&&v.procs.length)||(v.tests&&v.tests.length&&D.labRoute))){j++;continue}if(k==='results'&&!(v.tests&&v.tests.some(t=>t.inhouse))){j++;continue}if(k==='pharmacy'&&!(v.rx&&v.rx.length)){j++;continue}return k}return null}
function advance(C,v,note){const b=blockers(C,v);if(b.length)return{ok:false,why:b};const k=nextKey(C.D,v);if(!k)return{ok:false,why:['Visit is closed.']};const from=v.stage;v.stage=k;v.log.unshift({t:nowT(),w:stageLabel(C.D,from)+' > '+stageLabel(C.D,k)+(note?' ('+note+')':'')});audit(C.cfg,'Visit '+v.tok+': '+stageLabel(C.D,from)+' to '+stageLabel(C.D,k),C.pat(v.pid).name);if(k==='closed')v.closed=true;return{ok:true}}
const stageLabel=(D,k)=>(D.pipeline.find(p=>p.k===k)||{label:k}).label;
const net=v=>v.void?0:Math.max(0,(v.lines||[]).reduce((a,l)=>a+l.amt*(l.qty||1),0)-(v.disc||0));
const paid=v=>(v.pay||[]).reduce((a,p)=>a+((p.st==='Pending'||p.st==='Failed')?0:p.amt),0);
function fanOut(C,v){const c=C.cfg,D=C.D;
 v.lines=v.lines||[];const cs=C.cat('consult')[0];if(cs&&!v.lines.some(l=>l.src==='consult'))v.lines.push({src:'consult',d:cs.name,amt:cs.price,qty:1});
 (v.procs||[]).forEach(p=>{if(!v.lines.some(l=>l.d===p.name))v.lines.push({src:'proc',d:p.name,amt:p.price,qty:1})});
 (v.tests||[]).forEach(t=>{if(!v.lines.some(l=>l.d===t.name))v.lines.push({src:'test',d:t.name,amt:t.price,qty:1})});
 (v.rx||[]).forEach(r=>{if(r.price&&!r.unavailable&&!v.lines.some(l=>l.d===r.drug))v.lines.push({src:'med',d:r.drug,amt:r.price,qty:(typeof rxQty==='function'?rxQty(r):1)})});
 v.fanned=true;audit(c,'Visit '+v.tok+': orders sent to nurse, lab, pharmacy and billing','Signed by doctor')}
