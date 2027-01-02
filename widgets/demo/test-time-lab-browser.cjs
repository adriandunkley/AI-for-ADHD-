// Author: Adrian Dunkley
'use strict';
const {chromium}=require('playwright');const fs=require('node:fs'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const file=path.join(__dirname,'time-lab.html');
const screenshots=process.env.TEST_SCREENSHOT_DIR;
if(screenshots) fs.mkdirSync(screenshots,{recursive:true});
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
try {
for(const [name,vp] of Object.entries({desktop:{width:1366,height:900},mobile:{width:375,height:812}})){
 const page=await browser.newPage({viewport:vp,acceptDownloads:true});const errors=[],external=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('request',x=>{if(/^https?:/i.test(x.url()))external.push(x.url())});
 await page.clock.install({time:new Date('2026-12-31T08:00:00Z')});
 await page.goto(pathToFileURL(file).href);
 if(screenshots) await page.screenshot({path:path.join(screenshots,'time-lab-'+name+'-initial.png'),fullPage:true});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow: '+name);
 await page.getByRole('textbox',{name:'Task name'}).fill('Prepare a report');
 await page.getByRole('spinbutton',{name:'Your estimate (minutes)'}).fill('10');
 await page.getByRole('button',{name:'Start task'}).click();
 await page.clock.fastForward(6*60000);
 assert.match(await page.locator('#clock').textContent(),/^06:0[01]$/);
 await page.getByRole('button',{name:'Pause',exact:true}).click();
 await page.clock.fastForward(120000);
 assert.match(await page.locator('#clock').textContent(),/^06:0[01]$/);
 await page.getByRole('button',{name:'Resume'}).click();
 await page.clock.fastForward(420000);
 await page.getByRole('button',{name:'Finish',exact:true}).click();
 const diff=await page.locator('#difference').textContent();
 assert.match(diff,/3\.0 minutes longer/);
 if(screenshots) await page.screenshot({path:path.join(screenshots,'time-lab-'+name+'-result.png'),fullPage:true});
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal overflow after result');
 await page.getByRole('textbox',{name:'Anything you noticed? (optional)'}).fill('Needed earlier notes.');
 await page.getByRole('button',{name:'Save comparison'}).click();
 await page.getByText('Prepare a report',{exact:true}).waitFor();
 assert.equal(await page.locator('#history li').count(),1);
 const dl=page.waitForEvent('download');await page.getByRole('button',{name:'Export session'}).click();const download=await dl;
 const data=JSON.parse(fs.readFileSync(await download.path(),'utf-8'));
 assert.equal(data.length,1);assert.equal(data[0].name,'Prepare a report');assert.equal(Math.round(data[0].difference),3);
 if(screenshots) await page.screenshot({path:path.join(screenshots,'time-lab-'+name+'-history.png'),fullPage:true});
 page.on('dialog',d=>d.accept());await page.getByRole('button',{name:'Clear history'}).click();assert.equal(await page.locator('#history li').count(),0);
 await page.reload();assert.equal(await page.locator('#history li').count(),0);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
 await page.close();
 console.log(name+' pass: no overflow, estimate and pause/resume, result, save/export/clear, reload, labels, no JS errors or external requests');
}
} finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
