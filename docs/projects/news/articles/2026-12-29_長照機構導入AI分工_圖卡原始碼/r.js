const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const [,,...f]=process.argv;
for(const x of f){const p=await b.newPage({viewport:{width:x=='cover'?2400:1600,height:1350}});await p.goto('file://'+process.cwd()+'/'+x+'.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
const o=await p.evaluate(()=>[...document.querySelectorAll('.cv *')].filter(e=>!e.closest('svg')&&!e.closest('.ui')&&(e.scrollWidth>e.clientWidth+2||e.scrollHeight>e.clientHeight+6)&&getComputedStyle(e).display!='inline').map(e=>e.className+':'+e.textContent.trim().slice(0,14)));
console.log(x,JSON.stringify(o));await (await p.$('.cv')).screenshot({path:x+'.png'})}await b.close()})()
