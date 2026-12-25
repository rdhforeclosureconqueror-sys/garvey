/* Garvey Gate of Attention — Adinkra Symbol Cascade. Standalone, no voice interference. */
(()=>{
'use strict';
const host=document.getElementById('stage');
if(!host)return;
/* Owner confirmed monochrome symbols share the reference poster's exact order. Names are displayed only after a match. */
/* Numeric identities are hidden on tiles; names are shown only on successful matches. */
const adinkraNames=["Gye Nyame","Sankofa (bird)","Sankofa (heart)","Adinkrahene","Dwennimmen","Funtumfunefu Denkyemfunefu","Nkyinkyim","Odo Nnyew Fie Kwan","Denkyem","Nea Onnim","Nsoromma","Aban","Abe Dua","Adwo","Agyin Dawuru","Akoben","Akofena","Akoko Nan","Akoma Ntoaso","Akoma","Ananse Ntentan","Ani Bere A Enso Gya","Asase Ye Duru","Aya","Bese Saka","Bi Nka Bi","Dame Dame","Dono Ntoaso","Dono","Duafe","Eban","Epa","Ese ne Tekrema","Fafanto","Fihankra","Fofo","Gyawu Atiko","Hwehwemudua","Hye Wo Nhye","Kramo Bone Amma Yeanhu Kramo Pa","Kuronti ne Akwamu","Kwatakye Atiko","Mako","Menso Wo Kenten","Mframadan","Mmere Dane","Mpatapo","Mpuannum","Nkonsonkonson","Nsaa","Nteasee","Nyame Biribi Wo Soro","Nyame Dua","Nyame Nwu Na Mawu","Okuafo Pa","Osram ne Nsoromma","Owuo Atwedee","Sepow","Tamfo Bebre","UAC Nkanea","Wawa Aba","Woforo Dua Pa A"];
const kwanzaa=host.dataset.cascade==='kwanzaa';
const cards=[{"name":"Umoja","meaning":"Unity","src":"/kwanzaa/images/puzzles/IMG_6735.jpeg"},{"name":"Kujichagulia","meaning":"Self-Determination","src":"/kwanzaa/images/puzzles/IMG_6729.jpeg"},{"name":"Ujima","meaning":"Collective Work and Responsibility","src":"/kwanzaa/images/puzzles/IMG_6730.webp"},{"name":"Ujamaa","meaning":"Cooperative Economics","src":"/kwanzaa/images/puzzles/IMG_6731.jpeg"},{"name":"Nia","meaning":"Purpose","src":"/kwanzaa/images/puzzles/IMG_6732.jpeg"},{"name":"Kuumba","meaning":"Creativity","src":"/kwanzaa/images/puzzles/IMG_6733.jpeg"},{"name":"Imani","meaning":"Faith","src":"/kwanzaa/images/puzzles/IMG_6734.jpeg"}];
const names=kwanzaa?cards.map(c=>c.name):adinkraNames;
const gameTitle=kwanzaa?'Kwanzaa Cascade':'Adinkra Symbol Cascade';
const matchName=i=>kwanzaa?cards[i].name+' — '+cards[i].meaning:names[i];
/* Poster cells are ordered exactly like the numbered 62-entry PDF catalog. */
const POSTER='/adinkra-library/newadksymbols.jpg?v=black62-20261027b';
function symbolArt(symbol){const el=document.createElement('span');el.className='cascade-symbol-art';if(kwanzaa){el.style.backgroundImage='url("'+cards[symbol].src+'")';el.style.backgroundSize='cover';el.style.backgroundPosition='center';}else el.style.backgroundPosition=((symbol%8)/7*100)+'% '+(Math.floor(symbol/8)/7*100)+'%';el.setAttribute('aria-hidden','true');return el}
const SPEEDS=[{name:'Gentle',ms:1550},{name:'Steady',ms:1000},{name:'Rapid',ms:650}];
const W=6,H=14,START_ROWS=4,storage=kwanzaa?'garvey-kwanzaa-cascade-best-v1':'garvey-adinkra-cascade-best-v1';
let speedIndex=0,lastDropAt=0;
let resolving=false,epoch=0;let fresh=new Set(),board=Array(W*H).fill(null),selected=-1,seconds=0,score=0,matches=0,level=1,playing=false,over=false,timer=null,best=0,round=0;
try{best=Math.max(0,Number(localStorage.getItem(storage))||0)}catch(_){}
const panel=document.createElement('section');panel.className='cascade';panel.id='symbolCascade';panel.setAttribute('aria-label','Adinkra Symbol Cascade game');
panel.innerHTML='<div class="cascade-head"><div><div class="eyebrow">Play while you listen</div><h3>Adinkra Symbol Cascade</h3></div><div class="cascade-score"><strong id="cascadeScore">0</strong><small>Points</small></div></div><p class="cascade-help">Four rows are already filled, with ten empty rows above. Watch new symbols tumble into the lowest open spaces like colorful sand. Tap two identical symbols anywhere in the tank to clear that pair, reveal its name and earn 20 points. Falling symbols never score automatically. Tap two different symbols to swap their positions. Keep the tank from filling while you listen to the Keeper.</p><div class="cascade-stats"><span id="cascadeTime">Time 0s</span><span id="cascadeLevel">Level 1 · gentle pace</span><span id="cascadeBest">Best 0s</span></div><div class="cascade-tank-wrap"><div class="cascade-tank" id="cascadeTank" role="group" aria-label="Symbol tank"></div><div id="cascadeBurst" class="cascade-burst" aria-hidden="true"></div></div><div id="cascadeStatus" class="cascade-status" role="status" aria-live="polite">Ready to play?</div><div class="cascade-controls"><button type="button" id="cascadeStart" class="gold">Start game</button><button type="button" id="cascadeReset" class="outline">New game</button></div><p class="cascade-help">Choose Gentle, Steady, or Rapid speed at any time. Matches pause briefly so you can recognize each symbol. Your longest survival time is saved in this browser. This practice game does not determine gate advancement.</p>';
if(kwanzaa){panel.setAttribute('aria-label',gameTitle+' game');panel.querySelector('h3').textContent=gameTitle;panel.querySelector('.eyebrow').textContent='Learn the seven principles';panel.querySelector('.cascade-help').textContent='Tap two identical Kwanzaa pictures to reveal their principle and earn 20 points. Natural matches never score. Tap different pictures to swap them.';panel.querySelectorAll('.cascade-help')[1].textContent='Choose your speed. Your longest survival time is saved separately in this browser.';}
host.insertAdjacentElement('afterend',panel);
const speedControl=document.createElement('div');speedControl.className='cascade-speed-control';speedControl.style.cssText='display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;margin:12px 0;color:#f5d78b';speedControl.innerHTML='<label for="cascadeSpeed">Drop speed</label><select id="cascadeSpeed" aria-label="Choose falling symbol speed" style="font:inherit;padding:9px 12px;border:2px solid #d5ac60;border-radius:10px;background:#fff;color:#173e32"><option value="0">1 · Gentle (1.55s)</option><option value="1">2 · Steady (1.0s)</option><option value="2">3 · Rapid (0.65s)</option></select>';panel.querySelector('.cascade-controls').before(speedControl);
const el=id=>document.getElementById(id),tank=el('cascadeTank'),status=el('cascadeStatus'),start=el('cascadeStart');
/* Poster is user-uploaded. The 62 tile positions are indexed left-to-right, top-to-bottom. */
if(kwanzaa){start.disabled=true;Promise.all(cards.map(c=>new Promise((resolve,reject)=>{const img=new Image();img.onload=resolve;img.onerror=reject;img.src=c.src}))).then(()=>{start.disabled=false;status.textContent='7 Kwanzaa cards ready. Start when you are ready!'}).catch(()=>{status.textContent='Kwanzaa artwork could not load. Please refresh.'})}else{
const posterCheck=new Image();posterCheck.src=POSTER;posterCheck.onload=()=>{status.textContent='62 Adinkra designs ready. Start when you are ready!'};
posterCheck.onerror=()=>{status.textContent='Adinkra artwork could not load. Please refresh.';start.disabled=true};}
function index(x,y){return y*W+x}
function empty(){return board.every(v=>v===null)}
function persistBest(){if(seconds>best){best=seconds;try{localStorage.setItem(storage,String(best))}catch(_){}}el('cascadeBest').textContent='Best '+best+'s'}
function draw(){
 tank.replaceChildren();
 board.forEach((symbol,i)=>{
  const cell=document.createElement('button');cell.type='button';cell.className='cascade-cell';cell.disabled=over||!playing||symbol===null;cell.setAttribute('aria-label',symbol===null?'Empty position':(kwanzaa?'Kwanzaa card ':'Adinkra symbol ')+(symbol+1)+', row '+(Math.floor(i/W)+1)+', column '+(i%W+1));cell.setAttribute('aria-pressed',String(selected===i));
  if(symbol!==null){if(fresh.has(i)){cell.classList.add('cascade-falling');cell.style.setProperty('--cascade-fall',Math.max(350,(Math.floor(i/W)+1)*64)+'px')}cell.append(symbolArt(symbol))}
  cell.onclick=()=>swap(i);tank.append(cell)
 });
 fresh.clear();
 el('cascadeScore').textContent=score;el('cascadeTime').textContent='Time '+Math.floor(seconds)+'s';el('cascadeLevel').textContent='Level '+level+' · '+SPEEDS[speedIndex].name+' · '+(SPEEDS[speedIndex].ms/1000)+'s/drop';persistBest();
}
function gravity(){
 for(let x=0;x<W;x++){const pieces=[];for(let y=H-1;y>=0;y--){const v=board[index(x,y)];if(v!==null)pieces.push(v)}for(let y=H-1;y>=0;y--)board[index(x,y)]=pieces[H-1-y]??null}
}
function swap(i){if(!playing||over||resolving||board[i]===null)return;if(selected<0){selected=i;draw();return}if(selected===i){selected=-1;draw();return}const a=selected;selected=-1;if(board[a]===board[i]){resolveMatch(a,i);return}[board[a],board[i]]=[board[i],board[a]];draw()}
function seedTank(){
 // Four complete bottom rows; avoid automatic neighboring matches on the starting board.
 for(let y=H-START_ROWS;y<H;y++)for(let x=0;x<W;x++){
  const forbidden=new Set();
  if(x>0)forbidden.add(board[index(x-1,y)]);
  if(y>H-START_ROWS)forbidden.add(board[index(x,y-1)]);
  const options=names.map((_,i)=>i).filter(i=>!forbidden.has(i));
  board[index(x,y)]=options[Math.floor(Math.random()*options.length)];
 }
}
function drop(){
 const available=[];
 for(let x=0;x<W;x++)if(board[index(x,0)]===null){
  let height=0;for(let y=0;y<H;y++)if(board[index(x,y)]!==null)height++;
  available.push({x,height});
 }
 if(!available.length){finish();return false}
 // Flow toward lower stacks, while keeping enough variation to look like sand.
 available.sort((a,b)=>a.height-b.height);
 const candidates=available.filter(c=>c.height<=available[0].height+1);
 const x=candidates[Math.floor(Math.random()*candidates.length)].x;
 let y=H-1;while(y>=0&&board[index(x,y)]!==null)y--;
 if(y<0){finish();return false}
 // Adaptive difficulty: preserve randomness, but offer swap opportunities before the tank fills.
 const neighbors=[];
 for(const [dx,dy] of [[0,1],[-1,0],[1,0]]){
  const nx=x+dx,ny=y+dy;
  if(nx>=0&&nx<W&&ny<H){const v=board[index(nx,ny)];if(v!==null)neighbors.push(v)}
 }
 const occupied=board.filter(v=>v!==null).length;
 const fill=occupied/(W*H);
 // Natural matches grow modestly as the tank fills, without creating giant clusters.
 const pairChance=fill<0.45?0.16:fill<0.70?0.23:0.32;
 const makePair=neighbors.length>0&&Math.random()<pairChance;
 const options=names.map((_,i)=>i).filter(i=>!neighbors.includes(i));
 // Reuse a symbol within two cells of the landing spot: a single swap can connect it.
 // This makes the board solvable rather than drawing independently from 62 symbols.
 const near=[];
 for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
  if(Math.abs(dx)+Math.abs(dy)<2||Math.abs(dx)+Math.abs(dy)>3)continue;
  const nx=x+dx,ny=y+dy;
  if(nx<0||nx>=W||ny<0||ny>=H)continue;
  const v=board[index(nx,ny)];
  if(v!==null&&!neighbors.includes(v))near.push(v);
 }
 const reuseNearby=near.length>0&&Math.random()<0.72;
 board[index(x,y)]=makePair?neighbors[Math.floor(Math.random()*neighbors.length)]:reuseNearby?near[Math.floor(Math.random()*near.length)]:options[Math.floor(Math.random()*options.length)];

 fresh.add(index(x,y));
 return true
}
function resolveMatch(a,b){
 if(resolving||over||a===b||board[a]===null||board[a]!==board[b])return;
 const symbol=board[a],version=epoch;resolving=true;draw();
 for(const i of [a,b])tank.children[i]?.classList.add('cascade-matching');
 const effect=el('cascadeBurst');effect.replaceChildren();
 const preview=symbolArt(symbol),label=document.createElement('strong');
 label.textContent=matchName(symbol)+' · +20 points';effect.append(preview,label);effect.classList.add('cascade-preview');
 status.textContent='Match found: '+matchName(symbol)+'! +20 points.';
 setTimeout(()=>{if(version!==epoch||over)return;board[a]=null;board[b]=null;score+=20;matches++;gravity();resolving=false;effect.classList.remove('cascade-preview');effect.replaceChildren();draw()},1250);
}
function tick(){
 if(!playing||over||resolving||document.hidden)return;
 seconds+=(SPEEDS[speedIndex].ms/1000);level=Math.min(3,1+Math.floor(seconds/35));
 if(drop()){draw()}
 else draw();
}
function finish(){over=true;playing=false;clearInterval(timer);timer=null;persistBest();status.textContent='Tank full! You lasted '+seconds+' seconds and earned '+score+' points. Try again to beat your record.';start.textContent='Play again'}
function setTimer(){clearInterval(timer);timer=null;if(playing&&!document.hidden&&panel.hidden===false)timer=setInterval(tick,SPEEDS[speedIndex].ms)}
function startGame(){if(over){newGame()}playing=!playing;start.textContent=playing?'Pause game':'Resume game';status.textContent=playing?'Keep the tank clear. Tap two matching symbols!':'Paused — your board is safe.';setTimer();draw()}
function newGame(){clearInterval(timer);timer=null;epoch++;resolving=false;el('cascadeBurst').classList.remove('cascade-preview');el('cascadeBurst').replaceChildren();board=Array(W*H).fill(null);fresh.clear();selected=-1;seconds=0;score=0;matches=0;level=1;playing=false;over=false;round++;seedTank();start.textContent='Start game';status.textContent='Four rows ready. Start when you are ready!';draw()}
function syncVisibility(){const story=kwanzaa||document.getElementById('step')?.textContent.includes('The story')===true;panel.hidden=!story;if(!story){clearInterval(timer);timer=null}else if(playing)setTimer()}
el('cascadeSpeed').addEventListener('change',event=>{speedIndex=Number(event.target.value);setTimer();draw();status.textContent='Speed set to '+SPEEDS[speedIndex].name+' — '+(SPEEDS[speedIndex].ms/1000)+' seconds per drop.'});
start.addEventListener('click',startGame);el('cascadeReset').addEventListener('click',newGame);document.addEventListener('visibilitychange',setTimer);
const step=document.getElementById('step');if(step)new MutationObserver(syncVisibility).observe(step,{childList:true,characterData:true,subtree:true});
newGame();syncVisibility();
})();
