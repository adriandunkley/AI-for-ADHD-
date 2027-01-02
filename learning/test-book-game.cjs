// Author: Adrian Dunkley
'use strict';
// Dependency-free simulated-DOM smoke test. This does not render or verify browser accessibility.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'book-game.html'),'utf8');
const code=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class Node{
 constructor(tag='div',text=''){this.tag=tag;this.textContent=text;this.children=[];this.value='';this.disabled=false;this.checked=false;this.dataset={};this.events={};this.attrs={};this.className='';this.classList={add:x=>{this.className+=' '+x;}};}
 append(...nodes){this.children.push(...nodes);}prepend(...nodes){this.children.unshift(...nodes);}replaceChildren(...nodes){this.children=[...nodes];}
 setAttribute(k,v){this.attrs[k]=v;}addEventListener(type,fn){this.events[type]=fn;}click(){if(!this.disabled&&this.events.click)this.events.click();}focus(){this.focused=true;}
 flat(){return this.children.flatMap(x=>[x,...(x.flat?.()||[])]);}
 querySelector(selector){let a=this.flat().filter(x=>x.tag==='button');if(selector==='button:not(:disabled)')a=a.filter(x=>!x.disabled);if(selector==='button:last-of-type')return a.at(-1)||null;return a[0]||null;}
}
const nodes=new Map(['arena','deck-summary','level-1-count','level-2-count','level-3-count','setup-status','start','count','import','deck-input','import-status','sample','export'].map(x=>[x,new Node()]));nodes.get('count').value='4';
const radios={mode:['recall','choice','match'].map((v,i)=>Object.assign(new Node('input'),{value:v,checked:i===0})),level:['1','2','3'].map((v,i)=>Object.assign(new Node('input'),{value:v,checked:i===0}))};
const doc={getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id);},createElement:t=>new Node(t),querySelectorAll:s=>radios[s.match(/name="([^\"]+)"/)[1]],querySelector:s=>{const group=radios[s.match(/name="([^\"]+)"/)[1]];if(s.includes(':checked'))return group.find(x=>x.checked)||null;return group.find(x=>x.value===s.match(/value="([^\"]+)"/)[1])||null;}};
let exported;const ctx=vm.createContext({document:doc,URL:{createObjectURL:b=>(exported=b,'blob:mock'),revokeObjectURL:()=>{}},Blob,setTimeout:f=>f(),console,Math,JSON});vm.runInContext(code,ctx);
const run=s=>vm.runInContext(s,ctx),arena=nodes.get('arena'),find=(label)=>arena.flat().find(n=>n.tag==='button'&&n.textContent===label),click=label=>{const b=find(label);assert.ok(b,'Missing '+label);b.click();};
const radio=(group,value)=>radios[group].forEach(x=>{x.checked=x.value===value;});
assert.equal(run('deck.length'),12);assert.equal(run('deck.filter(c=>c.level===3).length'),4);
assert.throws(()=>run('parseDeck([])'));assert.throws(()=>run('parseDeck([{level:4,question:"Q",answer:"A"}])'));assert.throws(()=>run('parseDeck([{level:1,question:"Q",answer:"A"},{level:1,question:"Q",answer:"B"}])'));
let invalid=nodes.get('deck-input');invalid.value='not json';nodes.get('import').click();assert.match(nodes.get('import-status').textContent,/Could not load/);assert.equal(run('deck.length'),12);
// Recall: reveal, self-rate, next, then skip and finish.
radio('mode','recall');nodes.get('start').click();assert.equal(run('session.queue.length'),4);click('Reveal answer');click('I recalled it');assert.equal(run('session.correct'),1);assert.equal(run('session.attempted'),1);click('Next card');click('Skip for now');assert.equal(run('session.skipped'),1);click('Finish early');assert.equal(run('session.ended'),true);assert.equal(run('session.review.length'),1);click('Review these cards');assert.equal(run('session.queue.length'),1);assert.equal(run('session.mode'),'recall');
// Choice: choose an incorrect answer (then next) and a correct answer.
radio('mode','choice');radio('level','2');nodes.get('start').click();
let answer=run('session.queue[0].answer');let choices=arena.flat().filter(n=>n.tag==='button'&&n.className==='answer');assert.ok(choices.length>=2);choices.find(n=>n.textContent!==answer).click();assert.equal(run('session.attempted'),1);assert.equal(run('session.correct'),0);click('Next card');answer=run('session.queue[1].answer');choices=arena.flat().filter(n=>n.tag==='button'&&n.className==='answer');choices.find(n=>n.textContent===answer).click();assert.equal(run('session.correct'),1);assert.equal(run('session.review.length'),1);click('Finish early');
// Match: an incorrect attempt doesn't pair, then correctly pair all four.
radio('mode','match');radio('level','3');nodes.get('start').click();const first=run('session.round.cards[0].id'),second=run('session.round.cards[1].id');
const question=id=>arena.flat().find(n=>Number(n.dataset.questionId)===id),ans=id=>arena.flat().find(n=>Number(n.dataset.answerId)===id);
question(first).click();ans(second).click();assert.equal(run('session.round.matched.size'),0);ans(first).click();assert.equal(run('session.round.matched.size'),1);
while(run('session.round.matched.size')<4){const id=run('session.round.cards.find(c=>!session.round.matched.has(c.id)).id');question(id).click();ans(id).click();}
assert.equal(run('session.correct'),4);click('Continue');assert.equal(run('session.ended'),true);
// Import only levels 1 and 3; disable missing level; preserve text as text.
invalid.value=JSON.stringify([{level:1,question:'<script>not code</script>',answer:'Plain text',source:'My notes'},{level:3,question:'Apply it?',answer:'Example',source:'My notes'}]);nodes.get('import').click();assert.equal(run('deck.length'),2);assert.equal(radios.level[1].disabled,true);assert.equal(run('deck[0].question'),'<script>not code</script>');
radio('mode','choice');radio('level','1');nodes.get('start').click();assert.equal(run('session.queue.length'),1);nodes.get('sample').click();assert.equal(run('deck.length'),12);assert.equal(run('session'),null);nodes.get('export').click();
exported.text().then(t=>{assert.equal(JSON.parse(t).length,12);console.log('PASS: JSON validation, import and export, three levels, Recall, Choice, Match, skip, review and sample reset (simulated DOM).');}).catch(error=>{console.error(error);process.exitCode=1;});
