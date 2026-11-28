"use strict";
/* Mock data: four sample clinics (different templates and switches) and the platform. Nothing here is real. */
const NAMES=[['Rajendran P',71,'M'],['Nila Karthikeyan',35,'F'],['Murugan Selvam',58,'M'],['Baby Harini',3,'F'],['Kavitha Raman',29,'F'],['Fathima Begum',44,'F'],['Selvam K',66,'M'],['Divya Mohan',27,'F'],['Arjun Prasad',12,'M'],['Lakshmi Devi',62,'F']];
const DEF_CAT=()=>({
 consult:[{name:'General consultation',code:'999311',price:300,tax:0},{name:'Follow-up consultation',code:'999311',price:150,tax:0}],
 vitals:[{name:'Vitals check',code:'999312',price:0,tax:0}],
 proc:[{name:'Injection (IM or IV)',code:'999313',price:100,tax:0},{name:'Dressing',code:'999313',price:150,tax:0},{name:'Nebulisation',code:'999313',price:200,tax:0},{name:'ECG 12-lead',code:'999313',price:350,tax:0}],
 lab:[{name:'Complete blood count',code:'999316',price:350,tax:0,loinc:'58410-2'},{name:'HbA1c',code:'999316',price:500,tax:0,loinc:'4548-4'},{name:'Fasting blood sugar',code:'999316',price:120,tax:0,loinc:'1558-6'},{name:'Lipid profile',code:'999316',price:600,tax:0,loinc:'57698-3'},{name:'Potassium',code:'999316',price:150,tax:0,loinc:'2823-3'}],
 img:[{name:'X-ray chest',code:'999317',price:400,tax:0},{name:'Ultrasound abdomen',code:'999317',price:800,tax:0}],
 med:[{name:'Paracetamol 650 mg tab',code:'3004',price:3,tax:12,generic:'Paracetamol'},{name:'Amoxicillin 500 mg cap',code:'3004',price:9,tax:12,generic:'Amoxicillin'},{name:'Metformin 500 mg tab',code:'3004',price:2.5,tax:12,generic:'Metformin'},{name:'Amlodipine 5 mg tab',code:'3004',price:3,tax:12,generic:'Amlodipine'},{name:'Azithromycin 500 mg tab',code:'3004',price:24,tax:12,generic:'Azithromycin',restricted:true},{name:'Paracetamol 500 mg tab',code:'3004',price:2,tax:12,generic:'Paracetamol'},{name:'Cetirizine 10 mg tab',code:'3004',price:2,tax:12,generic:'Cetirizine'},{name:'Pantoprazole 40 mg tab',code:'3004',price:5,tax:12,generic:'Pantoprazole'},{name:'Ibuprofen 400 mg tab',code:'3004',price:3,tax:12,generic:'Ibuprofen'},{name:'ORS sachet',code:'3004',price:12,tax:12,generic:'Oral rehydration salts'},{name:'Losartan 50 mg tab',code:'3004',price:4,tax:12,generic:'Losartan'},{name:'Atorvastatin 10 mg tab',code:'3004',price:5,tax:12,generic:'Atorvastatin'},{name:'Cefixime 200 mg tab',code:'3004',price:14,tax:12,generic:'Cefixime'},{name:'Salbutamol inhaler 100 mcg',code:'3004',price:95,tax:12,generic:'Salbutamol'}],
 regfee:[{name:'Registration fee',code:'999399',price:50,tax:0}]});
const legalFor=(D,c)=>{const o={};D.licences.forEach((l,i)=>{o[l.k]={no:l.k.toUpperCase().slice(0,4)+'-'+(4100+i*7),exp:'2027-0'+(3+i%6)+'-30',doc:l.k+'-certificate.pdf'}});return o};

function presetCfg(key){const c=baseCfg();const S=(id,role,name,council)=>c.staff.push({id,role,name,council:council||'',verified:true,shift:'Morning',status:'Active'});
 const sw=c.sw;
 if(key==='group'){c.name='Annai Family Clinic, Vellore';c.template='group';c.templateLocked=true;
  Object.assign(sw.arrival,{mode:'hybrid',channels:['call','website','whatsapp'],queue:'token',standby:true});
  Object.assign(sw.reg,{depth:'comprehensive',idPattern:'AFC/{YYYY}/{SEQ6}',tiers:['Standard','Senior citizen (10% off)'],fee:'advance'});
  Object.assign(sw.triage,{on:true});Object.assign(sw.proc,{on:true});Object.assign(sw.inv,{level:'routing',routing:['print','whatsapp']});
  Object.assign(sw.pharm,{on:true});Object.assign(sw.bill,{on:true,partial:true,credit:true,methods:['cash','upi','card'],prefix:'AFC'});c.profile.shiftsOn=true;
  c.profile.doctors=[{name:'Dr Arun Kumar',council:'TN-48291',dept:'General medicine'},{name:'Dr Meena Rao',council:'TN-51904',dept:'General medicine'}];
  S('u1','doctor','Dr Arun Kumar','TN-48291');S('u2','doctor','Dr Meena Rao','TN-51904');S('u3','nurse','Lakshmi S','TNNC-22914');S('u4','nurse','Priya N','TNNC-22915');S('u5','front','Divya M');S('u6','front','Karthik V');S('u7','pharm','Gopal R','TNPC-90112');S('u8','billing','Revathi K');S('u9','admin','Anitha (owner)');
  c.team=Object.assign(c.team,{perDay:90,peak:16,consultMin:10,target:45,doctors:2,nurses:2,front:2,billing:1,pharm:1});}
 if(key==='solo'){c.name='Dr Karthik Solo Practice, Katpadi';c.template='solo';c.templateLocked=true;Object.assign(sw.arrival,{mode:'walkin',channels:['call']});
  Object.assign(sw.proc,{on:true});Object.assign(sw.inv,{level:'0'});Object.assign(sw.bill,{on:true,timing:'after',methods:['cash','upi'],prefix:'KSP'});sw.reg.idPattern='KSP/{YYYY}/{SEQ6}';
  c.profile.doctors=[{name:'Dr Karthik V',council:'TN-39012',dept:'General medicine'}];S('u1','doctor','Dr Karthik V','TN-39012');S('u2','admin','Dr Karthik V (owner)');c.team.fixed=false;}
 if(key==='poly'){c.name='Vellore Care Network (Katpadi and Sathuvachari)';c.template='multi';c.templateLocked=true;c.access='restricted';
  Object.assign(sw.arrival,{mode:'hybrid',channels:['call','website','whatsapp'],queue:'slot',standby:true,hold:5});
  Object.assign(sw.reg,{depth:'comprehensive',abdm:true,idPattern:'VCN/{YYYY}/{SEQ6}',tiers:['Standard','Staff family'],fee:'mandatory'});
  Object.assign(sw.triage,{on:true,vitals:['bp','pulse','temp','spo2','wt','ht']});Object.assign(sw.proc,{on:true,billing:'onuse'});
  Object.assign(sw.inv,{level:'inhouse',modality:['lab','imaging'],routing:['print','whatsapp'],ranges:'segmented',collection:'station'});Object.assign(sw.pharm,{on:true});
  Object.assign(sw.bill,{on:true,timing:'after',methods:['cash','upi','card'],credit:true,prefix:'VCN'});c.profile.shiftsOn=true;
  c.profile.doctors=[{name:'Dr Anand R',council:'TN-40011',dept:'Medicine'},{name:'Dr Sumathi',council:'TN-40876',dept:'Paediatrics'},{name:'Dr Ravi T',council:'TN-41230',dept:'Medicine'}];
  S('u1','doctor','Dr Anand R','TN-40011');S('u2','doctor','Dr Sumathi','TN-40876');S('u3','doctor','Dr Ravi T','TN-41230');S('u4','nurse','Meena P','TNNC-30111');S('u5','nurse','Sangeetha','TNNC-30112');S('u6','nurse','Jency','TNNC-30113');S('u7','front','Hari');S('u8','front','Sudha');S('u9','pharm','Mohan R','TNPC-70155');S('u10','billing','Bala');S('u11','lab','Deepak K','TNLT-1043');S('u12','admin','Dr Anand (owner)');
  c.team=Object.assign(c.team,{perDay:220,peak:34,consultMin:9,target:55,doctors:3,nurses:3,front:2,billing:1,pharm:1,lab:1});}
 if(key==='minimal'){c.name='Anbu Clinic, Gudiyatham';c.template='solo';c.templateLocked=true;Object.assign(sw.arrival,{mode:'walkin'});
  c.profile.doctors=[{name:'Dr Selvi M',council:'TN-28800',dept:'General medicine'}];S('u1','doctor','Dr Selvi M','TN-28800');S('u2','admin','Dr Selvi M (owner)');c.team.fixed=false;}
 c.profile=Object.assign(c.profile,{phone:'0416 2201122',emergency:'98940 11122',email:'care@clinic.example',street:'12 Gandhi Road',city:'Vellore',district:'Vellore',pincode:'632001'});
 const D=derive(c);c.legal=legalFor(D,c);
 c.catalogue=DEF_CAT();c.forms.letter=c.name+' - Reg. no. on file';c.signoff={items:{thr:true,so:true,tpl:true,dose:true},by:c.staff.find(s=>s.role==='doctor').name,at:'12 Nov 2026'};
 c.compliance={owner:true,privacy:true,terms:true,name:'Owner'};STAGES.forEach(s=>c.stages[s.n]='done');c.lifecycle='live';
 audit(c,'Clinic went live','Approved by Doctoheal super admin (4 gates passed)');audit(c,'Feature switches committed','Template '+c.template);return c}

/* ---------- a running clinic: config + live data ---------- */
function makeClinic(key,cfgIn,seed){const C={id:uid('c'),key,cfg:cfgIn||presetCfg(key),pats:[],visits:[],dayClosed:false,tokenSeq:10,bookings:[],feed:[],specimens:[]};
 C.refresh=()=>{C.D=derive(C.cfg);return C.D};C.refresh();
 C.pat=id=>C.pats.find(p=>p.id===id)||{name:'Unknown',age:0,sex:'?'};
 C.cat=sec=>((C.cfg.catalogue||{})[sec]||[]);
 C.doctors=()=>C.cfg.staff.filter(s=>s.role==='doctor'&&s.verified);
 C.tok=()=>{C.tokenSeq++;return 'T-'+String(C.tokenSeq).padStart(3,'0')};
 C.newVisit=(pid,o)=>{const v=Object.assign({id:uid('v'),pid,tok:C.tok(),stage:'reg',doctor:(C.doctors()[0]||{}).name,consent:false,emergency:false,vitals:null,note:{s:'',o:'',a:'',p:''},dx:[],rx:[],tests:[],procs:[],lines:[],pay:[],disc:0,signed:false,hold:false,log:[{t:nowT(),w:'Visit created'}],arr:nowT()},o||{});C.visits.push(v);return v};
 if(C.cfg.template==='multi'&&!(C.cfg.branches||[]).length){C.cfg.branches=[{id:'br1',name:'Katpadi',city:'Vellore'},{id:'br2',name:'Sathuvachari',city:'Vellore'}]}if(C.cfg.template==='multi')(C.cfg.staff||[]).forEach((x,i)=>{if(!x.branch&&x.role!=='admin')x.branch=C.cfg.branches[i%C.cfg.branches.length].name});if(seed!==false&&C.cfg.lifecycle==='live')seedData(C);if(C.cfg.template==='multi')C.pats.forEach((p,i)=>{if(!p.branch)p.branch=C.cfg.branches[i%C.cfg.branches.length].name});return C}

function seedData(C){const c=C.cfg,D=C.D;const doc=C.doctors();const fit=k=>{if(D.pipeline.find(p=>p.k===k))return k;const order=['reg','verify','fee','checkin','triage','called','consult','signed','orders','results','pharmacy','billing','checkout','closed'];for(let i=order.indexOf(k);i<order.length;i++)if(D.pipeline.find(p=>p.k===order[i]))return order[i];return 'closed'};
 NAMES.forEach((n,i)=>{C.pats.push({id:'p'+i,name:n[0],age:n[1],sex:n[2],mobile:'98765'+(10000+i*137),uhid:(c.sw.reg.idPattern.split('/')[0]||'CLN')+'/2026/'+String(i+1).padStart(6,'0'),allergy:i===1?'Penicillin':i===0?'Sulfa':'None',tier:'Standard',consentAt:'2026-11-'+(10+i)})});
 const plan=[[0,'consult',{emergency:true}],[1,'consult',{}],[2,'triage',{}],[3,'verify',{minor:true}],[4,'checkin',{}],[5,'pharmacy',{signed:true}],[6,'billing',{signed:true}],[7,'called',{}],[8,'closed',{signed:true}],[9,'orders',{signed:true}]];
 plan.forEach(([pi,stg,o],k)=>{const key=fit(stg);const v=C.newVisit('p'+pi,Object.assign({doctor:doc[k%Math.max(1,doc.length)]?.name,consent:stg!=='verify',stage:key,arr:(8+Math.floor(k/3))+':'+String(10+k*6).padStart(2,'0')},o));
  if(!D.pipeline.find(p=>p.k==='triage')&&v.emergency===false){}
  if(['checkin','triage','called','consult','signed','orders','pharmacy','billing','closed','results'].includes(key)||key==='consult'){v.consent=true}
  if(['called','consult','signed','orders','pharmacy','billing','closed','results'].includes(key)&&D.pipeline.find(p=>p.k==='triage'))v.vitals=pi===0?{bp:'190/118',pulse:128,temp:99,spo2:88,wt:70}:{bp:'124/80',pulse:84,temp:99.4,spo2:98,wt:64};
  if(pi===0){v.hold=true;v.note.s='Chest discomfort since morning';v.alerts=['SpO2 88% below 94%','BP 190/118 above 140/90']}
  if(pi===1){v.note.s='Fever for 3 days, body ache';}
  if(['pharmacy','billing','closed','orders','results'].includes(key)){v.signed=true;v.dx=[{d:'Viral fever',icd:'B34.9'}];v.rx=[{drug:'Paracetamol 650 mg tab',dose:'1 tab',freq:'Three times a day',dur:'3 days',price:18}];if(D.pipeline.find(p=>p.k==='orders')&&c.sw.proc.on)v.procs=[{id:uid('o'),name:'Injection (IM or IV)',price:100,st:key==='orders'?'Ordered':'Done'}];fanOut(C,v)}
  if(key==='closed'){v.pay=[{amt:net(v),mode:'Cash',t:'10:20'}];v.closed=true}
 });
 if(c.sw.arrival.mode!=='walkin'){C.bookings.push({id:uid('b'),pid:'p4',time:'11:30',ch:'whatsapp',st:'Confirmed',reg:'Completed online'},{id:uid('b'),name:'Gopinath S',time:'12:00',ch:'website',st:'Provisional',reg:'Pending verification'},{id:uid('b'),name:'Shanthi',time:'12:15',ch:'call',st:'Confirmed',reg:'Pending'})}
 return C}

const PLATFORM={leads:[{id:'l1',name:'Dr Prakash S',mobile:'98400 11111',clinic:'Prakash Clinic',city:'Ranipet',type:'Clinic',doctors:1,st:'Demo done',src:'Website',new:false},{id:'l2',name:'Dr Anitha',mobile:'98400 22222',clinic:'Anitha Family Care',city:'Arcot',type:'Clinic',doctors:2,st:'New',src:'Referral',new:true}],
 states:{},tickets:[{id:'t1',clinic:'Annai Family Clinic',txt:'WhatsApp template re-test',sla:'420 min',pri:'P3'},{id:'t2',clinic:'Vellore Care Network',txt:'GSTIN state code check, second branch',sla:'140 min',pri:'P2'}],
 newClinic:null};
