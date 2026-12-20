const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message+' '+e.stack));p.on('console',m=>errs.push('c:'+m.text()));
await p.goto('file://'+process.cwd()+'/'+process.argv[2]);await p.waitForTimeout(500);console.log(errs.slice(0,5));await b.close();})();
