// 本地截圖：T='{"1":[1000,2300,...],"2":[...]}' OUT=<dir> node shots.js（輸出不進 git）
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const q=await b.newPage({viewport:{width:1600,height:1100},deviceScaleFactor:1});
await q.goto('file://'+process.cwd()+'/preview.html');await q.waitForTimeout(300);
const T=JSON.parse(process.env.T||'{}');const out=process.env.OUT||'.';
for(const [c,ts] of Object.entries(T)){for(const t of ts){await q.evaluate(([c,t])=>seek(+c,t),[c,t]);const el=await q.$('#p'+c);await el.screenshot({path:`${out}/shot_${c}_${t}.png`});}}
await q.evaluate(()=>rest());for(const c of [1,2]){const el=await q.$('#p'+c);await el.screenshot({path:`${out}/rest_${c}.png`});}
await b.close();})();
