const fs=require('fs');
const file=process.argv[2]||'res_a1_a2_a3_e16.json';
let r0=JSON.parse(fs.readFileSync(__dirname+'/'+file,'utf8'));const mp=new Map();r0.forEach(x=>mp.set(x.id,x));const ord=id=>id.startsWith('RT-')?+id.slice(3):1000+ +id.slice(4);const r=[...mp.values()].sort((a,b)=>ord(a.id)-ord(b.id));
const out=process.argv[3];
const cnt=a=>{const c={PASS:0,PARTIAL:0,FAIL:0,GAP:0,ERROR:0};a.forEach(x=>c[x.s]=(c[x.s]||0)+1);return c};
const rt=r.filter(x=>x.id.startsWith('RT-')),e2=r.filter(x=>x.id.startsWith('E2E-'));
const c1=cnt(rt),c2=cnt(e2);
const sect=[['A. Arrival, identity and queue',1,5],['B. Clinical',6,10],['C. Tests and results',11,12],['D. Pharmacy',13,14],['E. Billing and money',15,18],['F. Emergency and exceptions',19,22],['G. Clinic admin and setup',23,26],['H. Platform owner',27,28],['I. Whole-day simulation',29,29],['K. Registration and identity corners',30,43],['L. Appointments and queue corners',44,57],['M. Triage and nursing corners',58,70],['N. Doctor consultation corners',71,92],['O. Lab and diagnostics corners',93,102],['P. Pharmacy and stock corners',103,116],['Q. Billing and finance corners',117,132],['R. Admin, compliance and operations corners',133,148],['S. Platform and security corners',149,158],['T. Technical and interface corners',159,172]];
const n=id=>+id.replace('RT-','');
let md=`# Scenario run results: RT-01 to RT-172 and E2E-01 to E2E-16

Run against the updated prototype (branch \`v2-review-fixes\`). Each scenario was played by an automated browser script that does the mistake or exception and then looks for the record the scenario asks for ("System must capture"). A scenario passes only when every check inside it passes.

**How to read the verdicts**
- **PASS**: every check in the scenario passed.
- **PARTIAL**: some checks passed; the missing ones are listed.
- **FAIL**: none of the checks passed.
- **GAP**: the build notes already list this as not built (AI scribe, OCR, telemedicine, support access, data import). Not counted as a failure.
- **Method**: "Behaviour tested" means the script performed the actions in the running app. "Code or screen check" means the script confirmed the screen or feature exists; it did not exercise every path.

## Summary

| | PASS | PARTIAL | FAIL | GAP | ERROR |
|---|---|---|---|---|---|
| RT-01 to RT-172 (${rt.length}) | ${c1.PASS} | ${c1.PARTIAL} | ${c1.FAIL} | ${c1.GAP} | ${c1.ERROR} |
| E2E-01 to E2E-16 (${e2.length}) | ${c2.PASS} | ${c2.PARTIAL} | ${c2.FAIL} | ${c2.GAP} | ${c2.ERROR} |

`;
md+=`## By section\n\n| Section | PASS | PARTIAL | FAIL | GAP |\n|---|---|---|---|---|\n`;
for(const [t,a,b] of sect){const x=rt.filter(q=>n(q.id)>=a&&n(q.id)<=b);const c=cnt(x);md+=`| ${t} | ${c.PASS} | ${c.PARTIAL} | ${c.FAIL} | ${c.GAP} |\n`}
md+=`\n## Every scenario\n\n| ID | Scenario | Result | Method | What was found |\n|---|---|---|---|---|\n`;
for(const x of r){md+=`| ${x.id} | ${x.title.replace(/\|/g,'/')} | ${x.s} | ${x.method||''} | ${String(x.n||'').replace(/\|/g,'/').replace(/\n/g,' ')} |\n`}
md+=`\n## Limits of this run\n\n- The prototype keeps data in browser memory only, so a refresh clears it. The refresh and back-button scenarios (RT-161) cannot pass until the real build stores data on a server.\n- There is no sign-in, so role separation, cross-clinic access (RT-149) and password or OTP scenarios (RT-137) are checked only as far as the prototype allows.\n- Several corner scenarios (vaccination, pregnancy drug rules beyond three drugs, paediatric formulary, outsourced lab tracking, cheque clearance, OTC counter sales, price-change history, split packs, notices with acknowledgement and platform role levels) are listed as missing where they appear as FAIL or PARTIAL. They are the next build items.\n- The E2E journeys combine live steps with capability checks; a journey is PASS only when every step in it passed.\n`;
fs.writeFileSync(out||'SCENARIO_RESULTS.md',md);console.log(c1,c2);
