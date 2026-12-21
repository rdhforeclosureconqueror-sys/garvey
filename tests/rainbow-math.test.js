"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const {validateEvent} = require("../learning-science/garveyActivityEvidenceRepository");
const bridge = require("../public/garvey-learning/garvey-activity-bridge");
const html = fs.readFileSync(__dirname+"/../public/garvey-learning/rainbow-math-academy.html","utf8");

function openGame(events, granted=true) {
  const elements = {};
  const noop = ()=>{};
  function element() {
    return {value:0,hidden:true,style:{},append:noop,add:noop,prepend:noop,replaceChildren:noop,
      insertRow:element,insertCell:element,addEventListener:noop,focus:noop,scrollIntoView:noop};
  }
  const context = vm.createContext({
    document:{getElementById:id=>elements[id]??=element(),createElement:element,querySelectorAll:()=>[]},
    Option:function(){},setTimeout:noop,confirm:()=>true,AbortSignal,
    fetch:async()=>({ok:true,json:async()=>({ok:true,events})}),
    window:{GarveyActivityBridge:bridge,GarveyActivityRuntime:{
      ready:Promise.resolve(granted?{event_endpoint:'/events'}:null),childId:'22',
      transport:async event=>{
        const item=validateEvent(event);
        if(!item) throw Error("invalid event");
        events.unshift({...item,observed_event_type:item.event_type});
        return {ok:true,saved:true};
      }
    }}
  });
  const run = code=>vm.runInContext(code,context);
  for(const [,source] of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) run(source);
  return run;
}
test("math restores complete checks, practice and arcade stars without raw responses",async()=>{
  const events=[],run=openGame(events);
  await run('queue');
  run(`for(let j=0;j<6;j++){
    selectWorld(j);
    for(const type of ['quiz','learn']){
      switchMode(type);
      while(!$('play').hidden){
        if(i===0)submit(true);
        else{$('answer').value=String(qs[i][1]);check();check()}
        advance();
      }
    }
  }
  begin('arcade',10);observe('answer_submitted',0,'correct');`);
  await run('queue');
  assert.equal(run('failed'),false);
  assert.doesNotMatch(JSON.stringify(events),/"question"|"answer"|"score"|Nia/);
  const again=openGame(events);
  await again('queue');
  assert.equal(again('arcadeStars'),1);
  assert.equal(again('records.length'),12);
  assert.equal(again('records.every(r=>r.score===r.total-1 && r.attempts[0].skipped)'),true);
});
test("no consent means practice without profile reads or writes",async()=>{
  const events=[],run=openGame(events,false);
  run("switchMode('learn');submit(true)");
  await run("queue");
  assert.equal(events.length,0);
  assert.match(run("$('sync').textContent"),/Practice only/);
});
