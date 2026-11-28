H.journey=function(o){o=o||{};const C=APP.C,id=C.id;
 const p=H.reg(Object.assign({rn:'Journey Pat',rm:'984'+String(Math.floor(1000000+Math.random()*8999999)),ra:'42',rg:'F',rall:'None',rrs:'Fever and cough',rc:true},o.reg||{}));
 if(!p)return {err:'register failed: '+JSON.stringify(APP.errs)};
 const v=C.visits[C.visits.length-1];const W=(role)=>H.go('/clinic/'+id+'/'+role+'/ws/'+v.id);const log=[v.stage];
 for(let i=0;i<24&&v.stage!=='closed';i++){const st=v.stage;
  if(st==='reg'||st==='verify'){W('front');H.set({cs1:true,cs2:true,cs3:true});ACT.consent()}
  else if(st==='fee'){W('front');H.set({fa:'100',fm:'cash'});ACT.feePay()}
  else if(st==='checkin'){W('front');ACT.go()}
  else if(st==='triage'){W('nurse');H.set(Object.assign({v_bp:'120/80',v_pulse:'80',v_temp:'100.2',v_spo2:'97',v_wt:'60',vcomp:'Fever and cough'},o.vitals||{}));ACT.triageSave()}
  else if(st==='called'){W('doctor');ACT.go()}
  else if(st==='consult'){W('doctor');H.set({dx:'Viral fever (B34.9)'});ACT.addDx();if(!o.noRx){const s=document.getElementById('rd');if(s){s.selectedIndex=o.drugIndex||1;H.set({rdo:'1 tab',rdu:'3'});ACT.addRx()}}H.set({pin:'4821'});ACT.sign2()}
  else if(st==='signed'||st==='orders'){W('doctor');ACT.go()}
  else if(st==='results'){W('doctor');ACT.go()}
  else if(st==='pharmacy'){W('pharm');H.set({rpin:'4821',rco:true});ACT.dispense()}
  else if(st==='billing'){W('billing');const n=net(v)-paid(v);if(n>0){H.set({pa:String(n),pm:'upi',pr:'UPI'+Math.random().toString(36).slice(2,10)});ACT.pay()}ACT.go()}
  else if(st==='checkout'){W('front');ACT.go()}
  else break;
  if(v.stage===st){log.push('stuck@'+st);break}log.push(v.stage)}
 return {v,log};
};