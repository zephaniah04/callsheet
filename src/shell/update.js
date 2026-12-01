/* ================= UPDATES: compare with the latest GitHub release ================= */
const CS=window.CALLSHEET||{version:'0.0.0',repo:'zephaniah04/callsheet',native:false};
const RELEASES=`https://github.com/${CS.repo}/releases/latest`;
const UPD={state:'idle',latest:null};
const verParts=v=>String(v||'').trim().replace(/^v/i,'').split(/[.\-+]/).slice(0,3).map(n=>parseInt(n,10)||0);
function isNewer(a,b){const x=verParts(a),y=verParts(b);for(let i=0;i<3;i++){if((x[i]||0)!==(y[i]||0))return (x[i]||0)>(y[i]||0)}return false}
function openUrl(u){
  const B=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Browser;
  if(CS.native&&B)B.open({url:u}).catch(()=>{location.href=u});
  else window.open(u,'_blank','noopener');
}
async function checkUpdate(manual){
  UPD.state='checking';refreshUpdRow();
  try{
    const r=await fetch(`https://api.github.com/repos/${CS.repo}/releases/latest`,{headers:{Accept:'application/vnd.github+json'},cache:'no-store'});
    if(!r.ok)throw new Error(r.status);
    const j=await r.json();
    UPD.latest={tag:j.tag_name,url:j.html_url||RELEASES,name:j.name||j.tag_name};
    UPD.state=isNewer(j.tag_name,CS.version)?'new':'same';
  }catch(e){UPD.state='offline'}
  refreshUpdRow();
  if(UPD.state==='new')showUpdate();
  else if(manual)toast(mode==='quest'?appA:appC,UPD.state==='same'?'You have the latest version':'Could not check. Are you online?');
}
function showUpdate(){
  if($('#updBox'))return;
  const v=String(UPD.latest.tag).replace(/^v/i,'');
  const el=document.createElement('div');el.id='updBox';el.className=`upd ${mode==='quest'?'q':''}`;
  el.innerHTML=`<div class="upd-card" role="dialog" aria-modal="true" aria-labelledby="updT">
    <span class="upd-ico">${ic('bolt')}</span>
    <b id="updT">Update available</b>
    <p>Callsheet ${esc(v)} is ready. You have ${esc(CS.version)}. Download the new APK and install it over this one. Your shoots, edits and payments stay on your phone.</p>
    <button class="upd-go" data-upd="go">Update</button>
    <button class="upd-later" data-upd="later">Later</button></div>`;
  $('#host').appendChild(el);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-upd]');if(!b)return;
  const a=b.dataset.upd;
  if(a==='go'){openUrl(UPD.latest&&UPD.latest.url||RELEASES);$('#updBox')&&$('#updBox').remove()}
  else if(a==='later')$('#updBox')&&$('#updBox').remove();
  else if(a==='check'){if(UPD.state==='new')showUpdate();else checkUpdate(true)}
});
const updLabel=()=>UPD.state==='checking'?'Checking…':UPD.state==='new'&&UPD.latest?`Version ${String(UPD.latest.tag).replace(/^v/i,'')} is ready`:UPD.state==='same'?'Up to date':'Tap to check';
function refreshUpdRow(){document.querySelectorAll('.upd-state').forEach(e=>e.textContent=updLabel())}
