// Scenario runner: each check returns a list of [label, boolean] sub-checks (or {gap:'text'}).
// Verdict: all true = PASS, none true = FAIL, some = PARTIAL, gap = GAP (documented as not built).
const http=require('http'),fs=require('fs'),path=require('path');
const ROOT='C:/Users/USER/OneDrive - KRZ Technologies/Madhu Bala V/Clinical Application/DoctoHeal-App/common/prototype/clinic-app';
const PORT=5110;
const srv=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p==='/')p='/index.html';fs.readFile(path.join(ROOT,p),(e,d)=>{if(e){r.statusCode=404;return r.end()}r.setHeader('Content-Type',{'.js':'text/javascript','.html':'text/html','.css':'text/css'}[path.extname(p)]||'text/plain');r.end(d)})}).listen(PORT);
const PRELUDE=`window.H={
 go(r){location.hash='#'+r;render();return document.querySelector('#app').innerText},
 set(o){for(const k in o){const e=document.getElementById(k);if(e){if(e.type==='checkbox')e.checked=!!o[k];else e.value=o[k]}}},
 tt(){const e=document.getElementById('toast');return e&&!e.hidden?e.textContent:''},
 async src(){if(!H._s){H._s=(await Promise.all(['engine','data','ui','ds','setup','daily','patient','fhir','extras','extras2','extras3','extras4','extras5'].map(f=>fetch('js/'+f+'.js').then(r=>r.text())))).join('\\n')}return H._s},
 vis(stage,o,pi){const C=APP.C;const p=C.pats[pi||0];const v=C.newVisit(p.id,Object.assign({consent:true},o||{}));v.stage=stage;return v},
 pat(o){const C=APP.C;const p=Object.assign({id:'pt'+Math.random().toString(36).slice(2,6),name:'Test Patient',age:40,sex:'M',mobile:'9840000000',uhid:'T/'+(C.pats.length+1),allergy:'None'},o||{});C.pats.push(p);return p},
 txt(){return document.querySelector('#app').innerText},
 reg(o){H.go('/clinic/'+APP.C.id+'/front/register');H.set(Object.assign({rn:'Reg Test',rm:'9840011100',ra:'35',rg:'M',rall:'None'},o));const n=APP.C.pats.length;ACT.register();return APP.C.pats.length>n?APP.C.pats[APP.C.pats.length-1]:null},
 audit(){return APP.C.cfg.audit.map(a=>a.what+' '+a.detail).join(' | ')}
};`;
const verdict=subs=>{if(subs&&subs.gap)return{s:'GAP',n:subs.gap};const ok=subs.filter(x=>x[1]).length;const bad=subs.filter(x=>!x[1]).map(x=>x[0]);if(ok===subs.length)return{s:'PASS',n:subs.map(x=>x[0]).join('; ')};if(ok===0)return{s:'FAIL',n:'Missing: '+bad.join('; ')};return{s:'PARTIAL',n:'Works: '+subs.filter(x=>x[1]).map(x=>x[0]).join('; ')+'. Missing: '+bad.join('; ')}};

const P2=fs.readFileSync(__dirname+'/p2.js','utf8');
module.exports={PORT,srv,PRELUDE:PRELUDE+'\n'+P2,verdict};
