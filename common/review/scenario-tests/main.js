const {PORT,srv,PRELUDE,verdict}=require('./run.js');
const fs=require('fs');
const groups=process.argv.slice(2);
(async()=>{
 const {chromium}=require('C:/Users/USER/OneDrive - KRZ Technologies/Madhu Bala V/Clinical Application/DoctoHeal-Review/tools/browser-test/node_modules/playwright-core');
 const b=await chromium.connectOverCDP('http://127.0.0.1:9333');const ctx=b.contexts()[0];
 const out=[];
 for(const g of groups){
  const checks=require('./'+g+'.js');
  for(const [id,title,clinic,fn] of checks){
   if(typeof fn!=='function'){const r={s:'GAP',n:fn.gap,method:'Documented gap'};out.push({id,title,clinic,...r});console.log(id,'GAP');continue}
   const method=/ACT.|H.reg|H.journey/.test(fn.toString())?'Behaviour tested':'Code or screen check';
   const page=await ctx.newPage();page.setDefaultTimeout(4000);
   await page.addInitScript(PRELUDE);
   const errs=[];page.on('pageerror',e=>errs.push(e.message));page.on('dialog',d=>d.accept('test reason text'));
   let r;
   try{await page.goto('http://127.0.0.1:'+PORT+'/#/clinic/'+clinic+'/admin/home');await page.waitForTimeout(450);
    const subs=await page.evaluate(fn);r=verdict(subs)}catch(e){r={s:'ERROR',n:String(e.message).split('\n')[0].slice(0,160)}}
   if(errs.length)r.n+=' [script error: '+errs[0].slice(0,80)+']';
   out.push({id,title,clinic,method,...r});
   console.log(id,r.s,'|',r.n.slice(0,150));
   await page.close();
  }
 }
 fs.writeFileSync(__dirname+'/res_'+groups.join('_')+'.json',JSON.stringify(out,null,1));
 srv.close();process.exit(0)})();
