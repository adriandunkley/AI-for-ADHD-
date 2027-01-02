// Author: Adrian Dunkley
'use strict';
// Minimal simulated-DOM smoke test; does not test browser rendering or notification delivery.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'focus-desk.html'),'utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class El{constructor(){this.value='';this.textContent='';this.children=[];this.disabled=false;} append(...args){this.children.push(...args);} replaceChildren(){this.children=[];} setAttribute(){} focus(){} click(){if(this.onclick)this.onclick();}}
const el=new Map(); const $=id=>{if(!el.has(id))el.set(id,new El());return el.get(id);};
$('minutes').value='15';let callback,clock=100000,blob;
const ctx={document:{getElementById:$,createElement:()=>new El()},Date:{now:()=>clock},setInterval:f=>(callback=f,1),clearInterval:()=>{callback=null;},setTimeout:f=>f(),Blob,URL:{createObjectURL:b=>(blob=b,'blob:mock'),revokeObjectURL:()=>{}},console};
vm.runInNewContext(js,ctx);
$('outcome').value='Draft report'; $('next').value='Write heading'; $('finished').onclick();
if(!$('status').textContent.includes('finished'))throw Error('mark finished');
$('thought').value='Order stationery';$('park').onclick();if($('ideas').children.length!==1)throw Error('park');
$('start').onclick();clock+=2000;callback();if($('clock').textContent!=='14:58')throw Error('timer');
$('pause').onclick();if(!$('pause').disabled)throw Error('pause');
$('export').onclick();blob.text().then(t=>{if(!t.includes('Order stationery')||!t.includes('Draft report'))throw Error('export');$('ideas').children[0].children[1].onclick();if($('ideas').children.length)throw Error('remove');console.log('Pass: outcome, timer countdown, pause, parking, export, remove (simulated DOM).');}).catch(e=>{console.error(e);process.exitCode=1;});
