/* ================= ONE APP: shared store, modes, settings ================= */
const KEY='callsheet.one.v1', MKEY='callsheet.mode';
function syncPayments(){
  if(!S.payments)S.payments=[];
  moneyItems().forEach(i=>{const logged=S.payments.filter(p=>p.ref===i.id).reduce((a,p)=>a+p.amount,0);
    if(i.paid>logged)S.payments.push({id:uid(),ref:i.id,client:i.client,label:i.label,amount:i.paid-logged,date:new Date(T0),method:'UPI'})});
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S,function(k,v){return this[k] instanceof Date?{__d:this[k].getTime()}:v}))}catch(e){}}
function loadSaved(){try{const raw=localStorage.getItem(KEY);if(!raw)return false;const x=JSON.parse(raw,(k,v)=>v&&typeof v==='object'&&'__d' in v?new Date(v.__d):v);if(!x||!x.shoots)return false;S=x;return true}catch(e){return false}}
const getMode=()=>{try{return localStorage.getItem(MKEY)}catch(e){return null}};
const putMode=m=>{try{localStorage.setItem(MKEY,m)}catch(e){}};
let mode=null;
function setMode(m,announce){
  mode=m;putMode(m);
  closeSheetA();closeSheetC();
  $('#appA').hidden=m!=='quest';$('#appC').hidden=m!=='clean';$('#picker').hidden=true;
  if(m==='quest'){A.tab='base';renderA();qaScr.scrollTop=0}else{C.tab='home';renderC();clScr.scrollTop=0}
  if(announce)toast(m==='quest'?appA:appC,m==='quest'?'Quest mode on':'Clean mode on');
}
const MODES=[['clean','Clean','Calm lists and a calendar','c'],['quest','Quest','XP, bosses and bounties','q']];
/* Appearance switch: one pill, Clean on the left, Quest on the right. Tap a side or swipe the thumb. */
const modeSwitch=()=>`<div class="ms ${mode==='quest'?'right':''}" id="modeSwitch" role="switch" aria-checked="${mode==='quest'}" aria-label="Quest mode"><span class="ms-thumb"></span>${MODES.map(([k,n])=>`<button data-mode="${k}" class="${mode===k?'on':''}">${n}</button>`).join('')}</div>`;
const modePreviews=()=>`<div class="ms-prev">${MODES.map(([k,n,d,c])=>`<button class="ms-card ${mode===k?'on':''}" data-mode="${k}"><span class="pk-mini ${c}"><i></i><i></i><i></i></span><b>${n}</b><span>${d}</span></button>`).join('')}</div>`;
function switchMode(m){
  if(m===mode)return;const sw=$('#modeSwitch');
  if(sw){sw.classList.toggle('right',m==='quest');sw.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('on',b.dataset.mode===m))}
  document.querySelectorAll('.ms-card').forEach(b=>b.classList.toggle('on',b.dataset.mode===m));
  setTimeout(()=>{setMode(m,true);save()},340);
}
// Clean pages inside Profile → Settings
function settingsC(){
  return `<div class="grab"></div><button class="cl-back" data-c="profile">${ic('chevl')}Profile</button><div class="cl-sh"><h3>Settings</h3></div>
  <div class="cl-list"><button class="cl-row" data-c="appearance"><span class="cl-ico shoot">${ic('sun')}</span><span class="cl-m"><b>Appearance</b><span>${mode==='quest'?'Quest':'Clean'}</span></span>${ic('chev','cl-chev')}</button></div>
  <div class="cl-h">Data</div><div class="cl-list"><div class="cl-kv"><span>Saved</span><b>On this device</b></div><div class="cl-kv"><span>Cloud sync</span><b>Comes with logins</b></div></div>`;
}
function appearanceC(){
  return `<div class="grab"></div><button class="cl-back" data-c="settings">${ic('chevl')}Settings</button><div class="cl-sh"><h3>Appearance</h3><small>Slide to switch. Your shoots, edits and payments stay the same.</small></div>
  ${modePreviews()}${modeSwitch()}`;
}
// Quest pages inside Profile → Settings
function settingsA(){
  return `<div class="grab"></div><button class="q-back" data-a="profile">${ic('chevl')}Profile</button><div class="qa-sh"><div class="qa-k">Profile</div><div class="qa-title">Settings</div></div>
  <button class="q-link" data-a="appearance"><span class="ico" style="background:var(--q-violet);color:#fff">${ic('sun')}</span><span><b>Appearance</b><span>${mode==='quest'?'Quest':'Clean'}</span></span>${ic('chev')}</button>
  <p class="qa-foot" style="margin-top:12px">Saved on this device. Cloud sync comes with logins.</p>`;
}
function appearanceA(){
  return `<div class="grab"></div><button class="q-back" data-a="settings">${ic('chevl')}Settings</button><div class="qa-sh"><div class="qa-k">Settings</div><div class="qa-title">Appearance</div></div>
  ${modePreviews()}${modeSwitch()}<p class="qa-foot" style="margin-top:12px;text-align:center">Slide to switch. Same quests, missions and bounties in both.</p>`;
}
// swipe on the switch
let swX=null;
$('#host').addEventListener('pointerdown',e=>{if(e.target.closest('#modeSwitch'))swX=e.clientX});
$('#host').addEventListener('pointerup',e=>{if(swX===null)return;const dx=e.clientX-swX;swX=null;if(Math.abs(dx)>24){switchMode(dx>0?'quest':'clean');swipeEnd=Date.now()}});
let swipeEnd=0;
$('#host').addEventListener('click',ev=>{
  const m=ev.target.closest('[data-mode]');if(m&&Date.now()-swipeEnd>300)switchMode(m.dataset.mode);
  const p=ev.target.closest('[data-pick]');if(p){document.querySelectorAll('.pk-opt').forEach(b=>b.classList.toggle('on',b===p));$('#pkGo').disabled=false;$('#pkGo').dataset.m=p.dataset.pick}
  if(ev.target.closest('#pkGo')&&$('#pkGo').dataset.m)setMode($('#pkGo').dataset.m,false);
  setTimeout(save,0);
});
$('#host').addEventListener('input',()=>setTimeout(save,0));
$('#startOver').addEventListener('click',()=>{try{localStorage.removeItem(KEY);localStorage.removeItem(MKEY)}catch(e){}seed();seedPayments();mode=null;closeSheetA();closeSheetC();
  $('#appA').hidden=true;$('#appC').hidden=true;document.querySelectorAll('.pk-opt').forEach(b=>b.classList.remove('on'));$('#pkGo').disabled=true;delete $('#pkGo').dataset.m;$('#picker').hidden=false});
const tick=()=>{const n=new Date(),s=`${n.getHours()%12||12}:${String(n.getMinutes()).padStart(2,'0')}`;document.querySelectorAll('.clk').forEach(e=>e.textContent=s)};
tick();setInterval(tick,30000);
if(!loadSaved()){seed();seedPayments()}
const m0=getMode();
if(m0==='quest'||m0==='clean')setMode(m0,false);else $('#picker').hidden=false;
})();
