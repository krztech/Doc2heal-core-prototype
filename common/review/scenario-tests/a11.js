const tAgo=h=>"new Date(Date.now()-"+h+"*3600000).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})";
module.exports=[
['RT-54','Long wait escalation','c101',async()=>{const v=H.vis('checkin',{});v.arr=new Date(Date.now()-3*3600000).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});H.go('/clinic/c101/admin/home');return[['alert for patients waiting past the limit on the owner home',/waiting longer than/.test(H.txt())],['the limit can be set',/waitLimit/.test(await H.src())]]}],
['RT-102','Turnaround delay','c134',async()=>{const v=H.vis('orders',{});v.tests=[{id:'to1',name:'CBC',price:350,st:'Collected',inhouse:true,collectedAt:new Date(Date.now()-5*3600000).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}];H.go('/clinic/c134/lab/lab');return[['overdue alert with an owner',/result\(s\) overdue/.test(H.txt())&&/owner: lab/.test(H.txt())]]}]
];
