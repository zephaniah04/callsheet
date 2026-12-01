/* ================= FIRST OPEN: appearance, then your name and role ================= */
let pendingMode=null;
function showPicker(step,m){
  pendingMode=m||pendingMode;
  closeSheetA();closeSheetC();$('#appA').hidden=true;$('#appC').hidden=true;
  $('#pkStep1').hidden=step!==1;$('#pkStep2').hidden=step!==2;$('#picker').hidden=false;$('#picker').scrollTop=0;
  if(step===1){document.querySelectorAll('.pk-opt').forEach(b=>b.classList.toggle('on',b.dataset.pick===pendingMode));$('#pkGo').disabled=!pendingMode;if(pendingMode)$('#pkGo').dataset.m=pendingMode;else delete $('#pkGo').dataset.m}
  if(step===2){const p=me();$('#pkName').value=S.profile&&S.profile.name||(p.name!=='You'?p.name:'');$('#pkRole').value=S.profile&&S.profile.role||p.role||'';pkCheck()}
}
const onboarded=()=>!!(S.profile&&S.profile.onboarded);
function pkCheck(){$('#pkStart').disabled=!($('#pkName').value.trim()&&$('#pkRole').value.trim())}
function finishOnboarding(){
  const name=$('#pkName').value.trim(),role=$('#pkRole').value.trim();if(!name||!role)return;
  const p=me();p.name=name;p.ini=initialsOf(name);p.role=role;
  // the first-open date is kept forever: stats count from it
  const since=S.profile&&S.profile.onboarded&&S.profile.since?S.profile.since:new Date();
  S.profile={...(S.profile||{}),since,firstOpen:since,name,role,onboarded:true};
  save();setMode(pendingMode||'clean',false);
  toast(mode==='quest'?appA:appC,`Welcome, ${name.split(' ')[0]}`);
}
$('#pkStep2').addEventListener('input',pkCheck);
$('#pkStep2').addEventListener('submit',e=>{e.preventDefault();
  if(document.activeElement===$('#pkName')&&!$('#pkRole').value.trim()){$('#pkRole').focus();return}
  finishOnboarding()});
$('#pkBack').addEventListener('click',()=>showPicker(1));

/* ================= YOUR STATS (Profile, both modes) ================= */
function myStats(){
  ensureExtras();
  const since=S.profile.since,now=new Date(),d0=new Date(since);d0.setHours(0,0,0,0);
  const today=new Date();today.setHours(0,0,0,0);
  return {
    since,
    days:Math.max(1,Math.round((today-d0)/DAY)+1),
    shoots:S.shoots.filter(s=>s.date<now).length,
    upcoming:S.shoots.filter(s=>s.date>=now).length,
    edits:S.edits.filter(e=>e.stage===5).length,
    editing:S.edits.filter(e=>e.stage<5).length,
  };
}
const fmtLong=x=>`${x.getDate()} ${MON[x.getMonth()]} ${x.getFullYear()}`;
// role is free text, typed by you; saved as you type
function setRole(v){const p=me();p.role=v.trim();ensureExtras();S.profile.role=p.role}
function setName(v){ensureExtras();const t=v.trim();if(t)S.profile.name=t}
