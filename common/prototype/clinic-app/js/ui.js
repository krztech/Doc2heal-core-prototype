"use strict";
/* App shell, router, landing, new-client journey, super admin. */
const APP={clinics:[],join:{step:1,lead:{},leadId:null,clinicId:null,pw:''},tmp:{},role:'doctor',toast:'',lang:'en'};
const V={};const ACT={};
const $$=s=>document.querySelector(s);
const clinicById=id=>APP.clinics.find(c=>c.id===id);
function toast(m){APP.toast=m;APP.toastAt=Date.now();const e=$$('#toast');if(e){e.textContent=m;e.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>e.hidden=true,3200)}}
function go(p){KEEP=false;if(location.hash==='#'+p)render();else location.hash=p}
const R=()=>{const h=location.hash.replace(/^#/,'')||'/';return h.split('/').filter(Boolean)};
const chip=(t,c)=>`<span class="chip ${c||''}">${esc(t)}</span>`;
const lk=(p,t,c)=>`<a class="${c||''}" href="#${p}">${t}</a>`;
const btn=(a,t,o)=>`<button class="btn ${(o&&o.c)||''}" data-act="${a}" ${Object.entries((o&&o.d)||{}).map(([k,v])=>`data-${k}="${esc(v)}"`).join(' ')} ${o&&o.dis?'disabled':''}>${t}</button>`;
function inp(scope,path,label,type,val,o){o=o||{};const id='f_'+scope+'_'+path.replace(/\./g,'_');
 const base=`id="${id}" data-s="${scope}" data-b="${path}" ${o.dis?'disabled':''}`;
 if(type==='tog')return`<div class="fld tog"><input type="checkbox" ${base} ${val?'checked':''}><label for="${id}">${label}</label>${o.h?`<small>${o.h}</small>`:''}</div>`;
 if(type==='sel')return`<div class="fld"><label for="${id}">${label}</label><select ${base}>${o.o.map(x=>{const v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;return`<option value="${esc(v)}" ${String(val)===String(v)?'selected':''}>${esc(l)}</option>`}).join('')}</select>${o.h?`<small>${o.h}</small>`:''}</div>`;
 if(type==='multi')return`<div class="fld"><label>${label}</label><div class="row">${o.o.map(x=>{const v=Array.isArray(x)?x[0]:x,l=Array.isArray(x)?x[1]:x;return`<label class="chk"><input type="checkbox" data-s="${scope}" data-b="${path}" data-m="1" data-v="${esc(v)}" ${(val||[]).includes(v)?'checked':''} ${o.dis?'disabled':''}> ${esc(l)}</label>`}).join('')}</div>${o.h?`<small>${o.h}</small>`:''}</div>`;
 if(type==='area')return`<div class="fld"><label for="${id}">${label}</label><textarea rows="${o.r||3}" ${base}>${esc(val)}</textarea></div>`;
 if(type==='num')return`<div class="fld"><label for="${id}">${label}</label><input type="number" data-n="1" ${base} value="${esc(val)}">${o.h?`<small>${o.h}</small>`:''}</div>`;
 return`<div class="fld"><label for="${id}">${label}</label><input type="${type||'text'}" ${base} value="${esc(val)}" placeholder="${esc(o.ph||'')}">${o.h?`<small>${o.h}</small>`:''}</div>`}
function setBound(el){const sc=el.dataset.s,path=el.dataset.b;let obj;
 if(sc==='cfg')obj=APP.C.cfg;else if(sc==='join')obj=APP.join.lead;else obj=APP.tmp;
 let v;if(el.type==='checkbox'&&el.dataset.m){const arr=gp(obj,path)||[];v=el.checked?arr.concat([el.dataset.v]):arr.filter(x=>x!==el.dataset.v);v=[...new Set(v)]}
 else if(el.type==='checkbox')v=el.checked;else if(el.dataset.n)v=el.value===''?'':Number(el.value);else v=el.value;
 sp(obj,path,v);if(sc==='cfg'){onCfg(path,v)}KEEP=true;render()}
function onCfg(path,v){const C=APP.C;const c=C.cfg;
 if(path.startsWith('sw.')){C.refresh();if(c.lifecycle==='setup'){markReview(c,[5,6,7,8,9,10,11]);if(c.stages[4]==='done')c.stages[4]='review'}}
 if(path==='profile.shiftsOn'||path==='template'||path.startsWith('matrix'))C.refresh();else C.refresh()}

/* ---------- router and render ---------- */
let KEEP=false;
function render(){const r=R();const root=$$('#app');let h='';const y=window.scrollY||0;const keep=KEEP;KEEP=false;
 try{
 if(!r.length||r[0]==='')h=V.landing();
 else if(r[0]==='join')h=V.join();
 else if(r[0]==='super')h=V.super(r[1]||'home');
 else if(r[0]==='display')h=V.display(clinicById(r[1]));
 else if(r[0]==='ds')h=V.ds();
 else if(r[0]==='patient')h=V.patient(clinicById(r[1]),r[2]||'home');
 else if(r[0]==='clinic'){const C=clinicById(r[1]);if(!C){h='<main class="pad"><p>Clinic not found.</p>'+lk('/','Back')+'</main>'}else{APP.C=C;h=shell(C,r[2]||'admin',r[3]||'home',r[4])}}
 else h=V.landing()}catch(e){h='<main class="pad"><div class="alert red"><b>Something broke on this screen.</b><br>'+esc(e.message)+'</div>'+lk('/','Back to start')+'</main>';console.error(e)}
 root.innerHTML=h+modal()+'<div id="toast" class="toast" role="status" hidden></div>';if(APP.toast&&Date.now()-(APP.toastAt||0)<3500){const te=$$('#toast');if(te){te.textContent=APP.toast;te.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>te.hidden=true,3200)}}window.scrollTo(0,keep?y:0)}
window.addEventListener('hashchange',()=>{KEEP=false;render()});

function shell(C,role,view,param){const c=C.cfg,D=C.D,live=c.lifecycle==='live';
 if(typeof PLATFORM!=='undefined'&&PLATFORM.x&&(PLATFORM.x.frozen||[]).some(f=>f===C.id||f===c.name||(c.name||'').startsWith(f))){return`<main class="pad"><div class="alert red"><b>This clinic is frozen by Doctoheal security.</b> Staff cannot sign in. The owner has been told. Contact Doctoheal support to restore access.</div>${lk('/super/security','Doctoheal staff: Security')}</main>`}
 const roles=D.roles.map(r=>r.id);const adminOnly=!live;
 if(!roles.includes(role)){return`<main class="pad"><div class="alert red"><b>Not allowed.</b> '${esc(role)}' is not a role in this clinic.</div>${lk('/clinic/'+C.id+'/admin/home','Back to the clinic home')}</main>`}
 if(!live&&role!=='admin'){role='admin'}
 APP.role=role;
 const sel=roles.map(r=>`<option value="${r}" ${r===role?'selected':''}>${esc(D.roles.find(x=>x.id===r).name)}</option>`).join('');
 let nav=[];
 if(role==='admin'){nav=live?[{id:'home',label:'Admin home'},{id:'g1',label:'Core patient and clinical'},{id:'g2',label:'Financial and revenue'},{id:'g3',label:'Operational and resource'},{id:'g4',label:'System and oversight'}]:[{id:'setup',label:'Setup'}]}
 else nav=D.nav[role]||[{id:'home',label:'Home'}];
 const here=view==='ws'||view==='patient'?param&&'':view;
 const body=role==='admin'?V.admin(C,view,param):V.daily(C,role,view,param);
 const navH=nav.map(n=>`<a class="nav" href="#/clinic/${C.id}/${role}/${n.id}" ${n.id===view?'aria-current="page"':''}>${esc(n.label)}</a>`).join('');
 const states=`<span class="chip ${live?'grn':'amb'}">${{setup:'Setup in progress',goLiveRequested:'Go-live requested',live:'Live'}[c.lifecycle]||c.lifecycle}</span>`;
 return`<header class="top"><a class="logo" href="#/">docto<b>heal</b></a><div class="who"><b>${esc(c.name||'New clinic')}</b> ${states}</div><div class="tb"><label class="va">View as <select id="roleSel" data-clinic="${C.id}">${sel}</select></label>${lk('/patient/'+C.id+'/home','Patient screens','btn s')}${lk('/display/'+C.id,'Waiting display','btn s')}${lk('/super/home','Doctoheal staff','btn s')}${lk('/','Start','btn s')}</div></header>
 <div class="wrap"><nav class="side" aria-label="Main"><h4>${esc((D.roles.find(r=>r.id===role)||{}).name||'')}</h4>${navH}${C.dayClosed?'<div class="muted pad8">Desk closed for the day</div>':''}</nav><main id="main">${body}</main></div>
 <nav class="bn" aria-label="Main mobile">${nav.slice(0,5).map(n=>`<a href="#/clinic/${C.id}/${role}/${n.id}" ${n.id===view?'aria-current="page"':''}>${esc(n.label.split(' ')[0])}</a>`).join('')}</nav>`}

document.addEventListener('change',e=>{const t=e.target;if(t.id==='roleSel'){go('/clinic/'+t.dataset.clinic+'/'+t.value+'/home');return}if(t.dataset&&t.dataset.b)setBound(t)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const f=ACT[b.dataset.act];if(f){if(b.type!=='radio')e.preventDefault();KEEP=true;f(b.dataset,b)}});

/* ---------- landing: sample clinics and the new-client door ---------- */
V.landing=()=>{const cards=APP.clinics.filter(c=>c.sample).map(C=>{const s=C.cfg.sw;return`<div class="card"><h3>${esc(C.cfg.name)}</h3><div class="row">${chip({solo:'Solo',group:'Group',multi:'Multi-branch'}[C.cfg.template]||'')}${chip('Arrival: '+s.arrival.mode)}${chip(s.triage.on?'Triage on':'Triage off')}${chip(s.pharm.on?'Pharmacy on':'No pharmacy')}${chip({off:'No lab',0:'Lab slip',routing:'Partner lab',inhouse:'In-house lab'}[s.inv.level])}${chip(s.bill.on?'Billing on':'Billing off')}</div><p class="muted">${C.D.pipeline.length} visit steps Â· ${C.D.roles.length} roles Â· ${C.pats.length} patients</p><div class="row">${lk('/clinic/'+C.id+'/'+(C.key==='solo'||C.key==='minimal'?'doctor':'front')+'/home','Open as daily user','btn p')}${lk('/clinic/'+C.id+'/admin/home','Open as admin','btn')}</div></div>`}).join('');
 const mine=APP.clinics.filter(c=>!c.sample).map(C=>`<div class="card"><b>${esc(C.cfg.name)}</b> ${chip(C.cfg.lifecycle)} ${lk('/clinic/'+C.id+'/admin/'+(C.cfg.lifecycle==='live'?'home':'setup'),'Continue','btn s')}</div>`).join('');
 return`<main class="pad land"><div class="hero"><div class="logo big">docto<b>heal</b></div><h1>Every clinic runs its own way. The application follows.</h1><p>Choose what your clinic does in setup, and every screen, role and queue changes to match. Sample data only.</p></div>
 <div class="two"><section><h2>Explore a sample clinic</h2><p class="muted">Four clinics with different choices. Open one and switch a setting to watch the application change.</p><div class="stack">${cards}</div></section>
 <section><h2>A new clinic joins DoctoHeal</h2><div class="card"><p>See what happens from the first contact: the request, Doctoheal support, the owner's invite, the 13 setup stages, go-live approval, then the first patient.</p>${lk('/join','Start as a new client','btn p')}</div>${mine?`<h3>Your new clinics</h3>${mine}`:''}<div class="card"><b>Design system</b><p class="muted">Tokens, components, charts and patterns every screen is built from.</p>${lk('/ds','Open design system','btn')}</div><div class="card"><b>Doctoheal staff</b><p class="muted">Leads, clinics, go-live approval, finance, releases, infrastructure and security.</p>${lk('/super/home','Open staff console','btn')}</div></section></div></main>`};

/* ---------- new client journey ---------- */
const JSTEPS=['Request','Doctoheal support','Owner invite','Set password','Setup'];
V.join=()=>{const j=APP.join,L=j.lead;const strip=`<div class="steps">${JSTEPS.map((s,i)=>`<span class="${i+1<j.step?'done':i+1===j.step?'on':''}">${i+1}. ${s}</span>`).join('')}</div>`;let b='';
 if(j.step===1)b=`<div class="card"><h2>Tell us about your clinic</h2><p class="muted">This is the form on the website. Doctoheal support sees it as a lead.</p><div class="g2">${inp('join','owner','Your name','text',L.owner||'',{ph:'Dr Anitha'})}${inp('join','mobile','Mobile number','text',L.mobile||'',{ph:'98400 22222'})}${inp('join','clinic','Clinic name','text',L.clinic||'',{ph:'Anitha Family Care'})}${inp('join','city','City','text',L.city||'Arcot')}${inp('join','type','Type of facility','sel',L.type||'Clinic',{o:['Clinic','Polyclinic','Hospital (not supported yet)']})}${inp('join','doctors','Number of doctors','num',L.doctors||1)}</div><div class="row">${btn('joinSend','Send request',{c:'p'})}</div></div>`;
 if(j.step===2)b=`<div class="card"><h2>Doctoheal support receives it</h2><p>Lead <b>${esc(L.clinic)}</b> from ${esc(L.owner)} is now in the support console with status New. Support calls the owner, checks fit (a clinic, not a hospital), and, if the client wants to try, creates a trial clinic.</p><div class="row">${lk('/super/leads','See it in the staff console','btn')}${btn('joinTrial','Act as support: create the trial clinic',{c:'p'})}</div><p class="muted">A trial runs 30 days with check-ins on day 10 and 20. The client can never activate the clinic themselves.</p></div>`;
 if(j.step===3)b=`<div class="card"><h2>The owner gets an invite</h2><div class="sms">SMS to ${esc(L.mobile||'')}: Doctoheal: your trial clinic "${esc(L.clinic)}" is ready. Set your password: doctoheal.example/invite/${esc(j.token||'')} (valid 48 hours).</div><div class="row">${btn('joinInvite','Open the invite',{c:'p'})}</div></div>`;
 if(j.step===4)b=`<div class="card"><h2>Set your password</h2>${inp('tmp','pw','New password','password',APP.tmp.pw||'',{h:'At least 10 characters, with a number. Not one of your last 5.'})}<div class="row">${btn('joinPw','Save and sign in',{c:'p'})}</div></div>`;
 if(j.step===5)b=`<div class="card"><h2>Signed in. Setup begins.</h2><p>You are the clinic admin. Until the clinic is live, the only screen is Setup: 13 stages, a checklist, autosave and resume. Staff you invite now cannot work until the clinic is live.</p>${lk('/clinic/'+j.clinicId+'/admin/setup/1','Open Setup home','btn p')}</div>`;
 return`<main class="pad"><a href="#/">Back to start</a><h1>How a new clinic starts</h1>${strip}${b}</main>`};
ACT.joinSend=()=>{const L=APP.join.lead;if(!L.owner||!L.mobile||!L.clinic){toast('Enter your name, mobile number and clinic name.');return}if(String(L.type||'').startsWith('Hospital')){toast('Hospitals are not supported yet. We keep you on the waitlist.')}
 const id=uid('l');PLATFORM.leads.unshift({id,name:L.owner,mobile:L.mobile,clinic:L.clinic,city:L.city||'',type:L.type||'Clinic',doctors:L.doctors||1,st:'New',src:'Website',new:true});APP.join.leadId=id;APP.join.step=2;render()};
function createTrial(leadId){const l=PLATFORM.leads.find(x=>x.id===leadId);if(!l)return null;const c=baseCfg();c.name=l.clinic;c.profile.city=l.city;c.profile.doctors=[{name:l.name,council:'',dept:'General medicine'}];c.staff=[{id:'u0',role:'admin',name:l.name+' (owner)',council:'',verified:true,status:'Active'}];c.stages[1]='todo';
 const C=makeClinic('new',c,false);C.sample=false;C.leadId=leadId;C.trialEnd='30 days';APP.clinics.push(C);l.st='Trial';l.clinicId=C.id;audit(c,'Trial clinic created by Doctoheal support','Lead '+l.clinic);return C}
ACT.joinTrial=()=>{const C=createTrial(APP.join.leadId);APP.join.clinicId=C.id;APP.join.token=Math.random().toString(36).slice(2,8);APP.join.step=3;toast('Trial clinic created (status: setup in progress).');render()};
ACT.joinInvite=()=>{APP.join.step=4;render()};
ACT.joinPw=()=>{const p=APP.tmp.pw||'';if(p.length<10||!/\d/.test(p)){toast('Use at least 10 characters with a number.');return}APP.join.step=5;APP.tmp.pw='';render()};

/* ---------- super admin console ---------- */
const SV=[['home','Home'],['leads','View D: Leads and support'],['clinics','Clinics'],['golive','Go-live approvals'],['finance','View B: Finance'],['releases','View C: Releases'],['devops','View A: DevOps'],['security','View E: Security']];
V.super=view=>{const nav=SV.map(([k,l])=>`<a class="nav" href="#/super/${k}" ${k===view?'aria-current="page"':''}>${l}</a>`).join('');
 const waiting=APP.clinics.filter(c=>c.cfg.lifecycle==='goLiveRequested').length;let b='';
 const stateRow=C=>{const c=C.cfg;return`<div class="row">${chip('Lifecycle: '+({setup:'Setup',goLiveRequested:'Go-live requested',live:'Live'}[c.lifecycle]),c.lifecycle==='live'?'grn':'amb')}${chip('Billing: Current','grn')}${chip('Security: Normal','grn')}${chip('Health: Operational','grn')}${chip('Maintenance: None')}</div>`};
 if(view==='home')b=`<h1>Doctoheal platform</h1><div class="cap">${[['Clinics awaiting go-live',waiting,'/super/golive'],['Open leads',PLATFORM.leads.filter(l=>l.st==='New'||l.st==='Demo done').length,'/super/leads'],['Live clinics',APP.clinics.filter(c=>c.cfg.lifecycle==='live').length,'/super/clinics'],['Open tickets',PLATFORM.tickets.length,'/super/leads'],['Security alerts',1,'/super/security'],['UTR to verify',1,'/super/finance']].map(([t,n,p])=>`<a class="stat" href="#${p}"><b>${n}</b><span>${t}</span></a>`).join('')}</div><p class="muted">Boundaries: DevOps cannot change invoices or lift a security restriction and sees no patient data. Finance cannot approve clinical readiness. Support cannot silently change billing or open patient records.</p>`;
 if(view==='leads')b=`<h1>Leads and support</h1><h3>Leads (LEAD.01 to 06)</h3>${PLATFORM.leads.map(l=>`<div class="card"><div class="row"><b>${esc(l.clinic)}</b>${chip(l.st,l.new?'amb':'')}<span class="muted">${esc(l.name)} Â· ${esc(l.mobile)} Â· ${esc(l.city)} Â· ${l.doctors} doctor(s) Â· ${l.src}</span><span class="sp">${l.st==='New'||l.st==='Demo done'?btn('leadTrial','Fit and wants to try: create trial clinic',{c:'p s',d:{id:l.id}}):l.clinicId?lk('/clinic/'+l.clinicId+'/admin/setup/1','Open the clinic','btn s'):''}${l.st==='New'?btn('leadNurture','Nurture or close',{c:'s',d:{id:l.id}}):''}</span></div></div>`).join('')}<h3>Support tickets (SUP.01 to 05)</h3>${PLATFORM.tickets.map(t=>`<div class="card row"><span>${chip(t.pri,'amb')} <b>${esc(t.clinic)}</b>: ${esc(t.txt)} <span class="muted">SLA ${t.sla}</span></span><span class="sp">${btn('resolve','Resolve',{c:'s',d:{id:t.id}})}</span></div>`).join('')||'<p class="muted">No open tickets.</p>'}`;
 if(view==='clinics')b=`<h1>Clinics</h1>${APP.clinics.map(C=>`<div class="card"><div class="row"><b>${esc(C.cfg.name)}</b><span class="muted">${{solo:'Solo',group:'Group',multi:'Multi-branch'}[C.cfg.template]||'Template not chosen'} Â· setup ${Object.values(C.cfg.stages).filter(x=>x==='done').length} of 13 stages</span><span class="sp">${lk('/clinic/'+C.id+'/admin/'+(C.cfg.lifecycle==='live'?'home':'setup'),'Open clinic','btn s')}</span></div>${stateRow(C)}</div>`).join('')}`;
 if(view==='golive'){const q=APP.clinics.filter(c=>c.cfg.lifecycle==='goLiveRequested');b=`<h1>Go-live approval (LIVE.01 to 06)</h1><p class="muted">Four independent checks. Only Doctoheal staff can activate a clinic.</p>${q.map(C=>{const g=C.cfg.goLive.checks,all=g.fin&&g.ops&&g.sec&&g.tech;return`<div class="card"><h3>${esc(C.cfg.name)}</h3>${[['fin','Finance: subscription or contract eligible, GSTIN valid'],['ops','Clinic operations: licences, council numbers, physician sign-off, responsibility statement'],['tech','Technical: configuration, switches, integrations tested'],['sec','Security: no blocking issue']].map(([k,t])=>`<div class="row"><span>${g[k]?'âœ”':'â—‹'} ${t}</span><span class="sp">${btn('gate','Mark '+(g[k]?'revoked':'passed'),{c:'s',d:{id:C.id,k}})}</span></div>`).join('')}<div class="row" style="margin-top:10px">${btn('approve','Approve and activate',{c:'p',d:{id:C.id},dis:!all})}${btn('sendback','Send back to owner',{d:{id:C.id}})}</div></div>`}).join('')||'<div class="card muted">No clinic is waiting. A clinic appears here when its owner presses Request go-live on the last setup stage.</div>'}`}
 if(view==='finance')b=`<h1>View B: Finance and billing</h1><div class="card"><b>UTR queue</b><p>Vellore Care Network Â· HDFC26321889401 Â· â‚¹14,999 Â· submitted 17 Nov</p>${btn('noop','Verify UTR and set billing Active',{c:'p s'})}</div><div class="card"><b>Grace extension (maker-checker)</b><p class="muted">Proposed by one person, approved by another. A promised transfer never marks an invoice paid.</p></div><div class="card"><b>Reports</b><p class="muted">MRR and ARR are kept apart from cash collected. Prepaid overuse rates: to be decided.</p></div>`;
 if(view==='releases')b=`<h1>View C: Releases and flags</h1><div class="card"><b>ABDM hooks</b> ${chip('Supported, pending confirmation')}</div><div class="card"><b>In-house lab</b> ${chip('Later release','amb')} switch is available for pilot clinics</div><div class="card"><b>Phased rollout</b><p class="muted">First group of 10 clinics, then expand; pause, disable and recover are separate permissions.</p></div>`;
 if(view==='devops')b=`<h1>View A: DevOps and infrastructure</h1><div class="cap">${[['API gateway','99.98% healthy'],['Message queue','12 jobs, 40 ms'],['Backup','Verified 03:00 IST'],['Storage','61% of allowance']].map(([a,b2])=>`<div class="stat"><b>${b2}</b><span>${a}</span></div>`).join('')}</div><p class="muted">Zero patient data is visible here.</p>`;
 if(view==='security')b=`<h1>View E: Security and incidents</h1><div class="card"><b>Medium alert</b>: 3 failed code attempts on a front desk sign-in, account locked. ${btn('noop','Mark resolved',{c:'s'})}</div><div class="card"><b>Security freeze</b><p class="muted">A payment or a grace period can never clear a security block. Restoration needs the security role; after a second "not safe" result the security lead and the platform owner decide together.</p></div>`;
 return`<header class="top"><a class="logo" href="#/">docto<b>heal</b></a><div class="who"><b>Doctoheal staff console</b> ${chip('Signed in: Ananya K, Executive')}</div><div class="tb">${lk('/','Start','btn s')}</div></header><div class="wrap"><nav class="side"><h4>Platform</h4>${nav}</nav><main id="main">${b}</main></div>`};
ACT.leadTrial=d=>{const C=createTrial(d.id);toast('Trial clinic created: '+C.cfg.name);render()};
ACT.leadNurture=d=>{const l=PLATFORM.leads.find(x=>x.id===d.id);l.st='Nurture';l.new=false;toast('Lead moved to nurture, with a reason logged.');render()};
ACT.resolve=d=>{PLATFORM.tickets=PLATFORM.tickets.filter(t=>t.id!==d.id);render()};
ACT.noop=()=>toast('Prototype: this action is described in the blueprint and comes in a later build step.');
ACT.gate=d=>{const C=clinicById(d.id);C.cfg.goLive.checks[d.k]=!C.cfg.goLive.checks[d.k];render()};
ACT.approve=d=>{const C=clinicById(d.id);C.cfg.lifecycle='live';audit(C.cfg,'Clinic went live','Approved by Doctoheal super admin (4 gates passed)');seedData(C);toast(C.cfg.name+' is now Live. Registration and queueing are open.');render()};
ACT.sendback=d=>{const C=clinicById(d.id);C.cfg.lifecycle='setup';C.cfg.stages[13]='todo';toast('Sent back to the owner with the outstanding tasks.');render()};
V.display=C=>{if(!C)return'<main class="pad">Not found</main>';const v=C.visits.filter(x=>!x.closed&&C.D.pipeline.findIndex(p=>p.k===x.stage)>=C.D.pipeline.findIndex(p=>p.k==='checkin')).slice(0,8);return`<main class="disp"><div class="logo big">docto<b>heal</b></div><h1>${esc(C.cfg.name)}</h1><p class="muted">Tokens only. No clinical details are ever shown here.</p><div class="dgrid">${v.map(x=>`<div class="dtok ${x.stage==='called'?'flash':''}"><b>${esc(x.tok)}</b><span>${esc(x.doctor||'')}</span><span>${x.stage==='called'||x.stage==='consult'?'Please go in':'Waiting'}</span></div>`).join('')||'<p>No patients waiting.</p>'}</div>${lk('/clinic/'+C.id+'/front/home','Back','btn')}</main>`};
