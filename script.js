/* ==========================================================
   T3 · Tic Tac Toe — game logic
   ========================================================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const LN=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let pref=store.get('t3p',{sound:true,calm:false,name:'',na:'',nb:'',theme:'ember'}),stats=store.get('t3s',{g:0,w:0,l:0,d:0,c:0,ow:0});
let cfg={diff:'medium',side:'X'},G=null,O=null,LB=null,Q={seeking:false,paired:false,init:false,ts:0};
const other=s=>s==='X'?'O':'X';

/* ---------- art ---------- */
function octo(sz,mood){
  const mouth={happy:'<path d="M50 62q10 12 20 0z" fill="#352315"/>',sad:'<path d="M51 68q9-8 18 0" fill="none" stroke="#352315" stroke-width="3" stroke-linecap="round"/>',think:'<circle cx="60" cy="66" r="3.5" fill="#352315"/>',ok:'<path d="M51 64q9 7 18 0" fill="none" stroke="#352315" stroke-width="3" stroke-linecap="round"/>'}[mood||'ok'];
  return `<svg class="oct" width="${sz}" height="${sz}" viewBox="0 0 120 120" aria-hidden="true"><path d="M24 74c-8 10-4 24-14 28M40 82c-4 12 2 20-6 26M60 84v26M80 82c4 12-2 20 6 26M96 74c8 10 4 24 14 28" stroke="var(--oct)" stroke-width="8" stroke-linecap="round" fill="none"/><ellipse cx="60" cy="52" rx="38" ry="36" fill="var(--oct)" stroke="var(--oct-stroke)" stroke-width="2"/><g class="eye"><circle cx="45" cy="50" r="8" fill="#fff"/><circle cx="75" cy="50" r="8" fill="#fff"/><circle cx="47" cy="52" r="4.5" fill="var(--oct-eye)"/><circle cx="77" cy="52" r="4.5" fill="var(--oct-eye)"/></g>${mouth}</svg>`}
const MARK={X:`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M18 18L82 82M82 18L18 82" fill="none" stroke="var(--star)" stroke-width="11" stroke-linecap="round"/></svg>`,
 O:`<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="34" fill="none" stroke="var(--pearl)" stroke-width="11"/></svg>`};
const artOnline=`<svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true"><path d="M18 34h32" stroke="var(--muted)" stroke-width="2" stroke-linecap="round"/><g transform="translate(1 12) scale(.34)">${MARK.X.replace(/<svg[^>]*>|<\/svg>/g,'')}</g><g transform="translate(34 12) scale(.34)">${MARK.O.replace(/<svg[^>]*>|<\/svg>/g,'')}</g></svg>`;
const artLocal=`<svg width="68" height="68" viewBox="0 0 68 68" aria-hidden="true"><rect x="8" y="8" width="52" height="52" rx="10" fill="none" stroke="var(--line)" stroke-width="2"/><g transform="translate(3 9) scale(.31)">${MARK.X.replace(/<svg[^>]*>|<\/svg>/g,'')}</g><g transform="translate(34 25) scale(.31)">${MARK.O.replace(/<svg[^>]*>|<\/svg>/g,'')}</g></svg>`;
$('#sOct').innerHTML=octo(110);$('#hav').innerHTML=octo(40);$('#hOct').innerHTML=octo(60);$('#a1').innerHTML=artOnline;$('#a2').innerHTML=octo(66,'happy');$('#a3').innerHTML=artLocal;
$('#bg').innerHTML=Array.from({length:9},(_,i)=>{const s=18+(i*13)%34;return `<i style="left:${(i*11+6)%96}%;width:${s}px;height:${s}px;animation-duration:${16+(i*5)%14}s;animation-delay:${-(i*3)}s"></i>`}).join('');

/* ---------- helpers ---------- */
function show(id){$$('.app>section').forEach(s=>{s.hidden=s.id!==id});scrollTo(0,0)}
function toast(t){sfx('tap');const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}
let ac;
function tone(f,t0,d,ty,v,sl){const T=ac.currentTime+t0,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,T);if(sl)o.frequency.exponentialRampToValueAtTime(sl,T+d);g.gain.setValueAtTime(v,T);g.gain.exponentialRampToValueAtTime(.0001,T+d);o.connect(g);g.connect(ac.destination);o.start(T);o.stop(T+d+.02)}
let lastTapAt=0;
function sfx(n){if(!pref.sound)return;if(n==='tap'){const now=Date.now();if(now-lastTapAt<90)return;lastTapAt=now}try{ac=ac||new AudioContext();if(ac.state==='suspended')ac.resume();
 const S={X:[[620,0,.12,'triangle',.14,880]],O:[[420,0,.14,'sine',.15,300]],win:[523,659,784,1047].map((f,i)=>[f,i*.1,.25,'triangle',.1]),lose:[[330,0,.3,'sine',.1,200],[247,.25,.4,'sine',.1,150]],draw:[[440,0,.2,'sine',.1],[392,.2,.3,'sine',.1]],tap:[[700,0,.05,'sine',.06]],join:[[520,0,.12,'sine',.1],[780,.1,.18,'sine',.1]]};
 (S[n]||[]).forEach(a=>tone(...a))}catch(e){}}
// One shared click listener covers every button, switch, and disclosure control.
// Board squares keep their distinct X/O move sounds instead of an extra tap.
document.addEventListener('click',e=>{const control=e.target.closest('button,summary,[role="button"],[role="switch"]');if(!control||control.disabled||control.classList.contains('cell'))return;sfx('tap')},true);
function bubbles(){if(pref.calm)return;for(let i=0;i<26;i++){const e=document.createElement('i'),s=10+Math.random()*26;e.className='bub';e.style.cssText=`left:${Math.random()*100}vw;width:${s}px;height:${s}px;--dx:${Math.random()*80-40}px;animation-duration:${2.2+Math.random()*2}s;animation-delay:${Math.random()*.5}s`;document.body.appendChild(e);setTimeout(()=>e.remove(),5200)}}
const RANKS=[[0,'Rookie'],[3,'Regular'],[10,'Challenger'],[25,'Expert'],[50,'Champion']];
function renderStats(){
  const pc=stats.g?Math.round(stats.w/stats.g*100):0;
  $('#stats').innerHTML=[['Played',stats.g],['Won',stats.w],['Lost',stats.l],['Drawn',stats.d],['Win rate',pc+'%']].map(a=>`<div><b>${a[1]}</b><span>${a[0]}</span></div>`).join('');
  $('#coins').textContent=stats.c;
  let ri=0;RANKS.forEach((r,i)=>{if(stats.w>=r[0])ri=i});const nx=RANKS[ri+1];
  $('#rankName').textContent=RANKS[ri][1];
  $('#rankNext').textContent=nx?(nx[0]-stats.w)+' more wins to '+nx[1]:'Top of the tide. Nothing left to climb.';
  $('#rankBar').style.width=(nx?Math.round((stats.w-RANKS[ri][0])/(nx[0]-RANKS[ri][0])*100):100)+'%';
  $('#rOctM').innerHTML=octo(56,'happy')}
const GREET=['Ready for a game?','Pick a mode and let us play.','I have been practising my corners.','Your move.'];

/* ---------- game logic ---------- */
function result(b){for(const l of LN){const[a,c,d]=l;if(b[a]&&b[a]===b[c]&&b[a]===b[d])return{w:b[a],l}}return b.includes(null)?null:{w:'D',l:[]}}
function mm(b,t,ai,dp){const r=result(b);if(r)return r.w===ai?10-dp:r.w==='D'?0:dp-10;let best=t===ai?-99:99;for(let i=0;i<9;i++)if(!b[i]){b[i]=t;const s=mm(b,other(t),ai,dp+1);b[i]=null;best=t===ai?Math.max(best,s):Math.min(best,s)}return best}
function bestMove(b,ai){let bs=-99,bm=[];for(let i=0;i<9;i++)if(!b[i]){b[i]=ai;const s=mm(b,other(ai),ai,1);b[i]=null;if(s>bs){bs=s;bm=[i]}else if(s===bs)bm.push(i)}return bm[Math.floor(Math.random()*bm.length)]}
function pick(){const b=G.b,ai=G.turn,hu=other(ai),e=[];b.forEach((v,i)=>{if(!v)e.push(i)});const rnd=()=>e[Math.floor(Math.random()*e.length)];
 if(cfg.diff==='easy')return rnd();if(cfg.diff==='hard')return bestMove(b,ai);if(Math.random()<.22)return rnd();
 for(const s of[ai,hu])for(const i of e){b[i]=s;const r=result(b);b[i]=null;if(r&&r.w===s)return i}
 if(!b[4])return 4;const c=[0,2,6,8].filter(i=>!b[i]);return c.length?c[Math.floor(Math.random()*c.length)]:rnd()}
const who=s=>G.p.find(p=>p.s===s);
const isCpu=s=>G.mode==='cpu'&&who(s).cpu;
const bstr=b=>b.map(v=>v||'-').join('');

function say(t,m){$('#say').textContent=t;$('#gOct').innerHTML=octo(56,m||'ok')}
function hideRes(){$('#res').hidden=true}
function showRes(t,m){$('#rt').textContent=t;$('#rOct').innerHTML=octo(72,m||'ok');$('#res').hidden=false}
function render(){
  const bd=$('#board');
  if(bd.children.length!==9){bd.innerHTML='';for(let i=0;i<9;i++){const c=document.createElement('button');c.className='cell';c.onclick=()=>tap(i);bd.appendChild(c)}}
  const onl=G.mode==='online',locked=onl&&(!O||!O.mine||!O.opp||G.turn!==O.mine||G.left);
  G.b.forEach((v,i)=>{const c=bd.children[i];if(c.dataset.v!==(v||'')){c.dataset.v=v||'';c.innerHTML=v?MARK[v]:''}
    c.classList.toggle('win',G.line.includes(i));
    c.setAttribute('aria-label','Square '+(i+1)+': '+(v?(v==='X'?'X':'O'):'empty'));
    c.disabled=G.over||!!v||isCpu(G.turn)||locked});
  G.p.forEach((p,k)=>{$('#n'+k).textContent=p.n;$('#s'+k).textContent=p.sc;$('#m'+k).innerHTML=MARK[p.s];$('#w'+k).classList.toggle('turn',!G.over&&G.turn===p.s&&!(onl&&!O.opp))});
  $('#sd').textContent=G.draws;
  $('#again').textContent=G.over?(onl?'Rematch':'Play Again'):'Restart';
  $('#again').hidden=onl&&(!G.over||G.left);
  $('#swp').hidden=G.mode!=='local';$('#zero').hidden=onl;
  $('#leave').textContent='Back';
  $('#codeBox').hidden=!(onl&&O&&O.priv);
  if(onl&&O)$('#codeTxt').textContent=O.code}

function enterGame(){hideRes();show('game');render()}
function startCpu(){
  Object.assign(cfg,{});const me=cfg.side;
  G={mode:'cpu',b:Array(9).fill(null),turn:'X',over:false,line:[],draws:0,round:0,scored:-1,first:'X',p:[{n:'You',s:me,sc:0,cpu:false},{n:'Ollo',s:other(me),sc:0,cpu:true}]};
  newRound();show('game')}
function startLocal(){
  const a=$('#na').value.trim()||'Player 1',b=$('#nb').value.trim()||'Player 2';
  if(a.toLowerCase()===b.toLowerCase())return toast('Use two different names');
  pref.na=$('#na').value.trim();pref.nb=$('#nb').value.trim();store.set('t3p',pref);
  G={mode:'local',b:Array(9).fill(null),turn:'X',over:false,line:[],draws:0,round:0,scored:-1,first:'X',p:[{n:a,s:'X',sc:0},{n:b,s:'O',sc:0}]};
  newRound();show('game')}
function newRound(){
  G.b=Array(9).fill(null);G.over=false;G.line=[];G.round++;G.turn=G.first;hideRes();
  const p=who(G.turn);
  if(G.mode==='cpu')say(isCpu(G.turn)?'I will start. Let me think.':'Your move.',isCpu(G.turn)?'think':'ok');
  else say(p.n+', you start.','ok');
  render();cpuMove()}
function cpuMove(){if(G.over||!isCpu(G.turn))return;const tok=G.round;setTimeout(()=>{if(G&&G.mode==='cpu'&&G.round===tok&&!G.over&&isCpu(G.turn))place(pick())},cfg.diff==='easy'?450:750)}
function tap(i){
  if(G.over||G.b[i])return;
  if(G.mode==='online')return olMove(i);
  if(isCpu(G.turn))return;
  place(i)}
function place(i){
  if(G.over||G.b[i])return;G.b[i]=G.turn;sfx(G.turn);
  const r=result(G.b);if(r)return finish(r);
  G.turn=other(G.turn);
  if(G.mode==='cpu')say(isCpu(G.turn)?'Hmm, thinking…':'Your move.',isCpu(G.turn)?'think':'ok');
  else say(who(G.turn).n+"'s move.",'ok');
  render();cpuMove()}
function finish(r){
  if(G.scored===G.round&&G.over)return;
  const fresh=G.scored!==G.round;G.over=true;G.line=r.l;G.scored=G.round;
  let t,m='ok';const cnt=G.mode!=='local';
  if(r.w==='D'){
    t=G.mode==='cpu'?'A draw. A draw. Well played.':G.mode==='online'?'A draw. Well played both.':"It's a draw.";
    if(fresh){G.draws++;if(cnt){stats.g++;stats.d++;stats.c+=G.mode==='online'?5:3}sfx('draw')}
  }else{
    const p=who(r.w),mine=G.mode==='cpu'?!p.cpu:G.mode==='online'?!!p.me:false;
    if(G.mode==='cpu'){t=mine?'You win! +10 coins':'Ollo takes this round.';m=mine?'sad':'happy'}
    else if(G.mode==='online'){t=mine?'You win! +15 coins':p.n+' wins this round.';m='happy'}
    else{t=p.n+' wins!';m='happy'}
    if(fresh){p.sc++;if(cnt){stats.g++;if(mine){stats.w++;stats.c+=G.mode==='online'?15:10;if(G.mode==='online')stats.ow++}else stats.l++}
      const good=mine||G.mode==='local';sfx(good?'win':'lose');if(good)bubbles()}
  }
  if(fresh){store.set('t3s',stats);renderStats()}
  say(t,m);showRes(t,m);if(G.mode!=='online')G.first=other(G.first);render()}

/* ---------- online ---------- */
const CODE=/^[A-HJ-NP-Z2-9]{4}$/;
const genCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';let s='';for(let i=0;i<4;i++)s+=a[Math.floor(Math.random()*a.length)];return s};
const myName=()=>((pref.name||'').trim()||'Player').slice(0,14);
const myPeer=()=>{const p=LB&&LB.peers().find(x=>x.isMe&&x.sameTab);return p?p.peer:null};
function setOnlineUi(){
  const ok=!!LB;
  ['#qm','#mk','#jn'].forEach(s=>{$(s).disabled=!ok});
  $('#olNote').textContent=ok?'You are in the lobby. Quick match pairs you with the next free player. A private room is for a friend with the code.':'Online play needs someone signed in with Contributor access or above on this page. People on a public link can still play Ollo or pass and play.';
  lbCount()}
function lbCount(){
  if(!LB){$('#onl').textContent='Unavailable here';return}
  const n=LB.peers().filter(p=>p.kind==='viewer').length;
  $('#onl').textContent=n>1?(n-1)+' other'+(n>2?'s':'')+' here now':'You are here. Invite a friend';
  $('#olCount').textContent=n>1?(n-1)+' other player'+(n>2?'s are':' is')+' in the lobby':'You are the only one here for now'}
function lbPeers(){lbCount();if(Q.seeking){clearTimeout(lbPeers.t);lbPeers.t=setTimeout(mmCheck,600)}}
function startSeek(){
  if(!LB)return;Q.seeking=true;Q.paired=false;Q.init=false;Q.ts=Date.now();
  $('#olMenu').hidden=true;$('#olWait').hidden=false;$('#olLong').hidden=true;show('online');
  LB.presence({seek:1,ts:Q.ts,name:myName()}).catch(()=>{});
  clearTimeout(startSeek.t);startSeek.t=setTimeout(()=>{if(Q.seeking)$('#olLong').hidden=false},25000);
  setTimeout(mmCheck,700)}
function stopSeek(){Q.seeking=false;clearTimeout(startSeek.t);if(LB)LB.presence({seek:null}).catch(()=>{});$('#olMenu').hidden=false;$('#olWait').hidden=true}
function mmCheck(){
  if(!LB||!Q.seeking||Q.paired||Q.init)return;
  const ps=LB.peers().filter(p=>p.kind==='viewer'&&p.presence&&p.presence.seek===1&&typeof p.presence.ts==='number').sort((a,b)=>a.presence.ts-b.presence.ts||(a.peer<b.peer?-1:1));
  const i=ps.findIndex(p=>p.isMe&&p.sameTab);if(i<0||i%2===1)return;const partner=ps[i+1];if(!partner)return;
  Q.init=true;const code=genCode();
  enterRoom('qm-'+code.toLowerCase(),code,false).then(ok=>{
    if(!ok){Q.init=false;return}
    const send=()=>LB.emit('offer',{to:partner.peer,code}).catch(()=>{});
    send();setTimeout(()=>{if(O&&O.code===code&&!O.opp)send()},2500);
    setTimeout(()=>{if(O&&O.code===code&&!O.had)leaveRoom().then(()=>startSeek())},9000)})}
function onOffer(m){
  if(m.isMe||!Q.seeking||Q.paired)return;const d=m.data||{},me=myPeer();
  if(!me||d.to!==me||!CODE.test(String(d.code||'')))return;
  Q.paired=true;Q.seeking=false;LB.presence({seek:null}).catch(()=>{});
  enterRoom('qm-'+d.code.toLowerCase(),d.code,false).then(ok=>{if(!ok){Q.paired=false;toast('Could not join that match');show('online');$('#olMenu').hidden=false;$('#olWait').hidden=true}})}
async function enterRoom(name,code,priv){
  if(!LB)return false;
  try{
    const room=await LB.join(name);
    O={room,code,priv,mine:null,q:0,r:0,had:false,opp:null,unsubs:[]};
    await room.presence({name:myName(),ts:Date.now(),b:'---------',q:0,r:0});
    G={mode:'online',b:Array(9).fill(null),turn:'X',over:false,line:[],draws:0,round:0,scored:-1,first:'X',left:false,p:[{n:myName(),s:'X',sc:0,me:true},{n:'Waiting…',s:'O',sc:0}]};
    O.unsubs.push(room.onPeers(olSync,()=>{}));
    say(priv?'Share the code and wait for your friend.':'Found a match. Waiting for them to arrive…','think');
    enterGame();olSync();return true
  }catch(e){O=null;return false}}
async function leaveRoom(){
  const o=O;O=null;
  if(o){o.unsubs.forEach(f=>{try{f()}catch(e){}});try{await o.room.leave()}catch(e){}}
  Q.seeking=false;Q.paired=false;Q.init=false;
  if(LB)LB.presence({seek:null}).catch(()=>{})}
function setTurn(){const st=O.r%2===0?'X':'O',cnt=G.b.filter(Boolean).length;G.turn=cnt%2===0?st:other(st)}
function onlineStatus(){say(G.turn===O.mine?'Your move.':G.p[1].n+"'s move.",G.turn===O.mine?'ok':'think')}
function olSync(){
  if(!O||!G||G.mode!=='online')return;
  const ps=O.room.peers(),me=ps.find(p=>p.isMe&&p.sameTab),opp=ps.find(p=>!p.isMe&&p.kind==='viewer');
  if(!me)return;
  if(!opp){
    if(O.had&&!G.left){G.left=true;G.over=true;O.opp=null;showRes('Your opponent left the room.','sad');say('Opponent left.','sad')}
    render();return}
  if(G.left)return;
  O.opp=opp;
  const a=me.presence.ts,b=opp.presence.ts;
  if(typeof a!=='number'||typeof b!=='number'){render();return}
  if(!O.mine){
    O.had=true;const first=a<b||(a===b&&me.peer<opp.peer);
    O.mine=first?'X':'O';G.p[0].s=O.mine;G.p[1].s=other(O.mine);
    if(Q.seeking){Q.seeking=false;LB.presence({seek:null}).catch(()=>{})}
    sfx('join');setTurn();toast('Opponent joined');onlineStatus()}
  G.p[1].n=String(opp.presence.name||'Player').slice(0,14);
  const pq=Number(opp.presence.q)||0,s=String(opp.presence.b||'');
  if(Number.isInteger(pq)&&pq>O.q&&/^[XO-]{9}$/.test(s)){
    const nr=Math.max(0,Math.min(1e6,Math.floor(Number(opp.presence.r)||0)));
    const nw=nr!==O.r;O.q=pq;O.r=nr;G.round=nr;G.b=[...s].map(c=>c==='-'?null:c);
    O.room.presence({b:s,q:pq,r:nr}).catch(()=>{});
    if(nw){G.over=false;G.line=[];hideRes()}
    setTurn();const r=result(G.b);
    if(r)return finish(r);
    G.over=false;onlineStatus()}
  render()}
function olMove(i){
  if(!O||!O.mine||!O.opp||G.over||G.left||G.turn!==O.mine||G.b[i])return;
  G.b[i]=O.mine;sfx(O.mine);O.q++;
  O.room.presence({b:bstr(G.b),q:O.q,r:O.r}).catch(()=>{});
  const r=result(G.b);if(r)return finish(r);
  G.turn=other(O.mine);onlineStatus();render()}
function olRematch(){
  if(!O||!O.opp||!G.over||G.left)return;
  O.q++;O.r++;G.round=O.r;G.b=Array(9).fill(null);G.over=false;G.line=[];hideRes();setTurn();
  O.room.presence({b:'---------',q:O.q,r:O.r}).catch(()=>{});onlineStatus();render()}

/* ---------- wiring ---------- */
function goHome(){$('#greet').textContent=GREET[Math.floor(Math.random()*GREET.length)];show('home')}
$$('[data-go]').forEach(b=>b.onclick=()=>{
  const m=b.dataset.go;sfx('tap');
  if(m==='cpu'){show('cpu')}
  else if(m==='local'){$('#na').value=pref.na||'';$('#nb').value=pref.nb||'';show('local')}
  else{$('#olName').value=pref.name||'';$('#olMenu').hidden=false;$('#olWait').hidden=true;setOnlineUi();show('online')}});
$$('[data-home]').forEach(b=>b.onclick=goHome);
$('#olBack').onclick=()=>{stopSeek();goHome()};
$('#olCancel').onclick=()=>stopSeek();
function saveName(){pref.name=$('#olName').value.trim();store.set('t3p',pref)}
$('#qm').onclick=()=>{saveName();startSeek()};
$('#mk').onclick=async()=>{saveName();const c=genCode();$('#mk').disabled=true;const ok=await enterRoom('t3-'+c.toLowerCase(),c,true);$('#mk').disabled=!LB;if(!ok)toast('Could not open a room. Try again.')};
$('#jn').onclick=async()=>{saveName();const c=$('#jc').value.trim().toUpperCase();if(!CODE.test(c))return toast('Codes have 4 letters or numbers');$('#jn').disabled=true;const ok=await enterRoom('t3-'+c.toLowerCase(),c,true);$('#jn').disabled=!LB;if(!ok)toast('Could not join that room')};
$('#jc').oninput=e=>{e.target.value=e.target.value.toUpperCase().replace(/[^A-Z0-9]/g,'')};
$$('#diff button').forEach(b=>b.onclick=()=>{cfg.diff=b.dataset.v;$$('#diff button').forEach(x=>x.setAttribute('aria-pressed',x===b));sfx('tap')});
$$('#side button').forEach(b=>b.onclick=()=>{cfg.side=b.dataset.v;$$('#side button').forEach(x=>x.setAttribute('aria-pressed',x===b));sfx('tap')});
$('#goCpu').onclick=startCpu;$('#goLocal').onclick=startLocal;
$('#again').onclick=()=>{if(G.mode==='online')olRematch();else newRound()};
$('#swp').onclick=()=>{G.p.forEach(p=>p.s=other(p.s));G.first='X';newRound();toast('Symbols swapped')};
$('#zero').onclick=()=>{G.p.forEach(p=>p.sc=0);G.draws=0;G.first='X';newRound();toast('Scores reset')};
$('#leave').onclick=async()=>{if(G&&G.mode==='online'){await leaveRoom();$('#olMenu').hidden=false;$('#olWait').hidden=true;G=null;goHome()}else{G=null;goHome()}};
$('#copy').onclick=()=>{const c=O&&O.code;if(!c)return;try{navigator.clipboard.writeText(c).then(()=>toast('Code copied')).catch(()=>toast('Code: '+c))}catch(e){toast('Code: '+c)}};
$('#hav').onclick=$('#lb').onclick=()=>{renderStats();$('#mod').classList.add('on')};
$('#cl').onclick=()=>$('#mod').classList.remove('on');
$('#mod').onclick=e=>{if(e.target.id==='mod')$('#mod').classList.remove('on')};
document.onkeydown=e=>{if(e.key==='Escape')$('#mod').classList.remove('on')};
function applyTheme(theme){
  const allowed=['ember','ocean','sakura'];pref.theme=allowed.includes(theme)?theme:'ember';
  document.body.dataset.theme=pref.theme;
  $$('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeChoice===pref.theme));
  store.set('t3p',pref)
}
$$('[data-theme-choice]').forEach(b=>b.addEventListener('click',()=>applyTheme(b.dataset.themeChoice)));
function sw(id,key){const b=$(id);b.setAttribute('aria-checked',!!pref[key]);b.onclick=()=>{pref[key]=!pref[key];b.setAttribute('aria-checked',pref[key]);document.body.classList.toggle('calm',pref.calm);store.set('t3p',pref);sfx('tap')}}
applyTheme(pref.theme||'ember');
sw('#sw1','sound');sw('#sw2','calm');document.body.classList.toggle('calm',pref.calm);
$('#wipe').onclick=()=>{stats={g:0,w:0,l:0,d:0,c:0,ow:0};store.set('t3s',stats);renderStats();toast('Record cleared')};

/* ---------- boot ---------- */
renderStats();$('#greet').textContent=GREET[0];
(function boot(){
  let p=0;const bar=$('#sBar'),pc=$('#sPct');
  const iv=setInterval(()=>{p=Math.min(100,p+4+Math.random()*9);bar.style.width=p+'%';pc.textContent=Math.floor(p)+'%';
    if(p>=100){clearInterval(iv);setTimeout(()=>{$('#splash').classList.add('off');setTimeout(()=>$('#splash').remove(),600)},250)}},90)})();
try{
  (window.claude&&window.claude.use?window.claude.use('room'):Promise.resolve(null)).then(r=>{
    if(!r){setOnlineUi();return}
    LB=r;r.onPeers(lbPeers,()=>{LB=null;setOnlineUi()});r.on('offer',onOffer,()=>{});setOnlineUi()
  }).catch(()=>setOnlineUi())
}catch(e){setOnlineUi()}
