/* ================= CALLSHEET CLEAN: views, sheets, actions =================
   Reads and writes the shared store S. Home shows one thing per section; Calendar is a month grid plus a day agenda. */
Object.assign(IC,{
search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
phone:'<path d="M5 4h4l1.5 4.5-2.3 1.4a11 11 0 0 0 5.9 5.9l1.4-2.3L20 15v4a1.5 1.5 0 0 1-1.6 1.5A16 16 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/>',
chat:'<path d="M4.5 19.5 6 15.8A7.5 7.5 0 1 1 9 18.6l-4.5.9Z"/>',
nav:'<path d="M12 3 21 12l-9 9-9-9 9-9Z"/><path d="M9.5 14v-2.5h5M12.5 9l2 2.5-2 2.5"/>',
bell:'<path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15l1.5-2ZM10 20.5a2 2 0 0 0 4 0"/>',
rupee:'<path d="M7 5h10M7 9h10M9.5 5c5 0 5 8 0 8H7l8 7"/>',
moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>',
img:'<rect x="3.5" y="5.5" width="17" height="13" rx="3"/><path d="m3.5 15 4.5-4.5 4 4 2.5-2.5 6 6"/><circle cx="15.5" cy="9.5" r="1.5"/>',
});
const appC=$('#appC'), clScr=$('#clScr');
const C={tab:'home',sheet:null,parsed:null,seg:'active',month:new Date(T0.getFullYear(),T0.getMonth(),1),sel:new Date(T0),pay:null};
const METHODS=['UPI','Cash','Bank transfer','Card'];
function seedPayments(){
  S.payments=[];
  moneyItems().forEach((i,n)=>{if(i.paid>0)S.payments.push({id:uid(),ref:i.id,client:i.client,label:i.label,amount:i.paid,date:dAt(-3-n*4),method:METHODS[n%3]})});
}
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
const bar=(title,sub)=>`<div class="cl-bar"><div class="cl-bar-t">${sub?`<small>${sub}</small>`:''}<h2>${title}</h2></div>
  ${themeBtn()}${meBtn()}</div>`;
/* light/dark is a Clean-only choice, saved on this device. Light is the default: it reads in daylight on set. */
const TKEY='callsheet.clean.theme';
let clDark=(()=>{try{return localStorage.getItem(TKEY)==='dark'}catch(e){return false}})();
function applyTheme(){appC.classList.toggle('dark',clDark)}
const themeBtn=()=>`<button class="cl-theme ${clDark?'on':''}" data-c="theme" role="switch" aria-checked="${clDark}" aria-label="Dark mode"><span class="cl-theme-k">${ic(clDark?'moon':'sun')}</span></button>`;
const meBtn=()=>{const p=me();return `<button class="cl-me ${p.photo?'ph':''}" data-c="profile" aria-label="Profile" style="${p.photo?`background-image:url(${p.photo})`:''}">${esc(p.ini)}</button>`};
const editRow=e=>{const l=leftFix(e),t=e.fixes.length,done=e.stage===5;
  return `<button class="cl-row" data-c="edit" data-id="${e.id}"><span class="cl-ico ${done?'money':'edit'}">${ic(done?'check':'img')}</span>
  <span class="cl-m"><b>${esc(e.title)}</b><span>${esc(e.client)} · ${done?'Delivered':STAGES[e.stage]}${t&&!done?` · ${l} of ${t} fixes left`:''}</span></span>
  ${done?'':`<span class="cl-tag ${dueCls(e.due)==='red'?'red':dueCls(e.due)==='orange'?'warn':''}">${dueShort(e.due)}</span>`}</button>`};
function attention(){
  const out=[]; const seen=new Set();
  upcoming().forEach(s=>{const c=clashesOn(s.date,s.id);const k=s.date.toDateString();if(c.length&&!seen.has(k)){seen.add(k);out.push(`<button class="cl-row" data-c="day" data-t="${s.date.getTime()}"><span class="cl-ico red">${ic('alert')}</span><span class="cl-m"><b>Double booking · ${WD[s.date.getDay()]} ${s.date.getDate()} ${MON[s.date.getMonth()]}</b><span>${[s,...c].map(x=>esc(x.client)).join(' and ')}</span></span>${ic('chev','cl-chev')}</button>`)}});
  activeEdits().filter(e=>daysFrom(e.due)<=1).forEach(e=>out.push(`<button class="cl-row" data-c="edit" data-id="${e.id}"><span class="cl-ico ${daysFrom(e.due)<0?'red':'warn'}">${ic('clock')}</span><span class="cl-m"><b>${esc(e.title)} ${daysFrom(e.due)<0?'is late':'due '+dueShort(e.due).toLowerCase()}</b><span>${esc(e.client)}${leftFix(e)?` · ${leftFix(e)} correction${leftFix(e)>1?"s":""} left`:''}</span></span>${ic('chev','cl-chev')}</button>`));
  return out;
}
const VIEWS_C={
  home(){
    const n=upcoming()[0], act=activeEdits(), att=attention();
    const wk=upcoming().filter(s=>daysFrom(s.date)<7).length, ed=act.filter(e=>daysFrom(e.due)<7).length;
    const owed=moneyItems().reduce((a,b)=>a+b.fee-b.paid,0);
    const mon=dAt(-((T0.getDay()+6)%7));
    const week=[...Array(7)].map((_,i)=>{const d=new Date(mon.getTime()+i*DAY),sh=S.shoots.filter(s=>sameDay(s.date,d)).length,de=S.edits.some(e=>e.stage<5&&sameDay(e.due,d));
      return `<button class="cl-wk ${sameDay(d,T0)?'today':d<T0?'past':''}" data-c="day" data-t="${d.getTime()}" aria-label="${WDL[d.getDay()]} ${d.getDate()}"><small>${WD[d.getDay()].slice(0,1)}</small><b>${d.getDate()}</b><i class="cl-dots">${sh?'<b></b>':''}${de?'<b class="e"></b>':''}</i></button>`}).join('');
    const first=me().name&&me().name!=='You'?me().name.split(' ')[0]:'';
    const soon=act.slice().sort((a,b)=>a.due-b.due).slice(0,3);
    return `${bar(first?`Hi, ${esc(first)}`:greet(),`${wk} shoot${wk===1?'':'s'} and ${ed} edit${ed===1?'':'s'} due this week`)}<div class="cl-pad">
    <div class="cl-week">${week}</div>
    ${n?`<button class="cl-next" data-c="shoot" data-id="${n.id}"><span class="hd"><span class="ty">Next · ${esc(n.type)}</span><span class="cd">in ${countdown(n.date)}</span></span>
      <h3>${esc(n.client)}</h3><span class="mm">${ic('clock')}${fmtD(n.date)} · call time ${fmtT(n.date)}</span><span class="mm">${ic('pin')}${esc(n.place)}</span>
      <span class="ft">${avs(n.crew)}<span>${n.fee>n.paid?`${inrS(n.fee-n.paid)} balance`:'Paid in full'}</span></span></button>`:`<div class="cl-empty">No shoots booked yet.<button class="cl-mini" data-c="cap">Add a booking</button></div>`}
    ${att.length?`<div class="cl-h">Needs attention <small>${att.length}</small></div><div class="cl-list">${att.join('')}</div>`:''}
    <div class="cl-h">Edits due soon <button data-c="tab" data-t="edits">See all</button></div>
    ${soon.length?`<div class="cl-list">${soon.map(editRow).join('')}</div>`:'<div class="cl-empty">Edit queue is clear.</div>'}
    ${owed?`<button class="cl-quiet" data-c="tab" data-t="money"><span class="cl-ico money">${ic('rupee')}</span><span class="cl-m"><b>${inr(owed)} to collect</b><span>${moneyItems().filter(i=>i.fee>i.paid).length} clients</span></span>${ic('chev','cl-chev')}</button>`:''}
    </div>`;
  },
  calendar(){
    const m=C.month,y=m.getFullYear(),mo=m.getMonth(),first=(new Date(y,mo,1).getDay()+6)%7,dim=new Date(y,mo+1,0).getDate();
    let cells='';for(let i=0;i<first;i++)cells+='<span></span>';
    for(let d=1;d<=dim;d++){const dt=new Date(y,mo,d),sh=S.shoots.filter(s=>sameDay(s.date,dt)),ed=S.edits.some(e=>e.stage<5&&sameDay(e.due,dt)),clash=sh.length>1&&dt>=dAt(0);
      cells+=`<button class="cl-day ${sameDay(dt,T0)?'today':''} ${sameDay(dt,C.sel)?'sel':''} ${dt<dAt(0)?'past':''}" data-c="day" data-t="${dt.getTime()}" aria-label="${d} ${MONL[mo]}"><span>${d}</span><i class="cl-dots">${clash?'<b class="x"></b>':sh.length?'<b></b>':''}${ed?'<b class="e"></b>':''}</i></button>`}
    const sel=C.sel,sh=S.shoots.filter(s=>sameDay(s.date,sel)).sort((a,b)=>a.date-b.date),ed=S.edits.filter(e=>sameDay(e.due,sel));
    const clash=sh.length>1;
    const nextAfter=[...S.shoots].filter(s=>s.date>sel&&!sameDay(s.date,sel)).sort((a,b)=>a.date-b.date)[0];
    const onThisMonth=y===T0.getFullYear()&&mo===T0.getMonth();
    return `${bar('Calendar')}<div class="cl-pad">
      <div class="cl-mon"><b>${MONL[mo]} ${y}</b>${onThisMonth&&sameDay(sel,T0)?'':`<button class="txt" data-c="day" data-t="${dAt(0).getTime()}">Today</button>`}<button data-c="mon" data-d="-1" aria-label="Previous month">${ic('chevl')}</button><button data-c="mon" data-d="1" aria-label="Next month">${ic('chev')}</button></div>
      <div class="cl-cal"><div class="cl-wd">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div><div class="cl-grid">${cells}</div></div>
      <div class="cl-legend"><span><i style="background:var(--c-pri)"></i>Shoot</span><span><i style="background:var(--c-edit)"></i>Edit due</span><span><i style="background:var(--c-red)"></i>Double booked</span></div>
      <div class="cl-h">${sameDay(sel,T0)?'Today':`${WDL[sel.getDay()]}, ${sel.getDate()} ${MON[sel.getMonth()]}`} <button data-c="cap">Add</button></div>
      ${clash?`<div class="cl-alert">${ic('alert')}<span><b>${sh.length} shoots this day.</b> Check each one has its own crew.</span></div>`:''}
      ${sh.length||ed.length?`<div class="cl-agenda">${sh.map(s=>`<button class="cl-ag ${clash?'x':''}" data-c="shoot" data-id="${s.id}"><span class="cl-ag-t">${fmtT(s.date)}</span><span class="cl-ag-b"><span class="cl-m"><b>${esc(s.client)}</b><span>${esc(s.type)} · ${esc(s.place)}</span></span>${avs(s.crew)}</span></button>`).join('')}${ed.map(e=>`<button class="cl-ag e" data-c="edit" data-id="${e.id}"><span class="cl-ag-t">Due</span><span class="cl-ag-b"><span class="cl-m"><b>${esc(e.title)}</b><span>${esc(e.client)} · ${e.stage<5?STAGES[e.stage]:'Delivered'}</span></span>${ic('chev','cl-chev')}</span></button>`).join('')}</div>`
        :`<div class="cl-empty">Nothing booked. You're free this day.${nextAfter?`<button class="cl-mini ghost" data-c="day" data-t="${nextAfter.date.getTime()}">Next: ${esc(nextAfter.client)}, ${nextAfter.date.getDate()} ${MON[nextAfter.date.getMonth()]}</button>`:''}</div>`}
    </div>`;
  },
  edits(){
    const act=activeEdits(),done=S.edits.filter(e=>e.stage===5);
    const list=C.seg==='active'?act:done;
    const late=list.filter(e=>e.stage<5&&daysFrom(e.due)<0),soon=list.filter(e=>e.stage<5&&daysFrom(e.due)>=0&&daysFrom(e.due)<=3),later=list.filter(e=>e.stage<5&&daysFrom(e.due)>3);
    const grp=(t,l)=>l.length?`<div class="cl-h">${t} <small>${l.length}</small></div><div class="cl-list">${l.map(editRow).join('')}</div>`:'';
    return `${bar('Edits')}<div class="cl-pad">
      <div class="cl-seg"><button class="${C.seg==='active'?'on':''}" data-c="seg" data-t="active">In progress · ${act.length}</button><button class="${C.seg==='done'?'on':''}" data-c="seg" data-t="done">Delivered · ${done.length}</button></div>
      ${C.seg==='active'?grp('Late',late)+grp('Due in the next 3 days',soon)+grp('Later',later):(done.length?`<div class="cl-list" style="margin-top:6px">${done.map(editRow).join('')}</div>`:'<div class="cl-empty">Nothing delivered yet.</div>')}
      ${!list.length&&C.seg==='active'?'<div class="cl-empty">Edit queue is clear.</div>':''}
    </div>`;
  },
  money(){
    const items=moneyItems(),tot=items.reduce((a,b)=>a+b.fee,0),got=items.reduce((a,b)=>a+b.paid,0);
    const open=items.filter(i=>i.fee>i.paid).sort((a,b)=>a.date-b.date);
    const overdue=open.filter(i=>daysFrom(i.date)<0).reduce((a,b)=>a+b.fee-b.paid,0);
    const pays=[...S.payments].sort((a,b)=>b.date-a.date);
    return `${bar('Money','This season')}<div class="cl-pad">
      <div class="cl-card"><span class="cl-sub"><span class="cl-k">To collect</span>${overdue?`<span class="cl-tag red">${inrS(overdue)} overdue</span>`:''}</span><span class="cl-big">${inr(tot-got)}</span>
        <div class="cl-prog money"><i style="width:${tot?got/tot*100:0}%"></i></div>
        <span class="cl-sub"><span>Received <b>${inr(got)}</b> of ${inr(tot)}</span></span></div>
      <div class="cl-h">To collect <small>${open.length} job${open.length===1?'':'s'}</small></div>
      <div class="cl-list">${open.map(i=>`<div class="cl-pay"><div class="cl-pay-top"><span class="cl-m"><b>${esc(i.client)}</b><span>${esc(i.label)} · ${fmtD(i.date)}</span></span><span class="cl-amt" style="color:${daysFrom(i.date)<0?'var(--c-red)':'inherit'}">${inr(i.fee-i.paid)}</span></div>
        <div class="cl-pay-bot"><span class="cl-prog money"><i style="width:${i.paid/i.fee*100}%"></i></span><button class="cl-mini ghost" data-c="remind" data-id="${i.id}">Remind</button><button class="cl-mini" data-c="pay" data-id="${i.id}">Got it</button></div></div>`).join('')||'<div class="cl-row"><span class="cl-m"><span>Everyone has paid.</span></span></div>'}</div>
      <div class="cl-h">Received</div>
      <div class="cl-list">${pays.slice(0,8).map(p=>`<div class="cl-row"><span class="cl-ico money">${ic('rupee')}</span><span class="cl-m"><b>${esc(p.client)}</b><span>${esc(p.label)} · ${fmtD(p.date)} · ${esc(p.method)}</span></span><span class="cl-amt" style="color:var(--c-money)">+${inr(p.amount)}</span></div>`).join('')}</div>
    </div>`;
  },
};
function navC(){
  const T=[['home','home','Home'],['calendar','cal','Calendar'],null,['edits','film','Edits'],['money','wallet','Money']];
  $('#clNav').innerHTML=T.map(t=>t?`<button class="cl-tab ${C.tab===t[0]?'on':''}" data-c="tab" data-t="${t[0]}"><i>${ic(t[1])}</i>${t[2]}</button>`:`<button class="cl-fab" data-c="cap" aria-label="Add">${ic('plus')}</button>`).join('');
}
function renderC(keep){syncPayments();ensureExtras();applyTheme();const y=clScr.scrollTop;clScr.innerHTML=VIEWS_C[C.tab]();navC();if(keep)clScr.scrollTop=y;if(C.sheet&&C.sheet.type!=='cap'&&C.sheet.type!=='pay')renderSheetC()}
function openSheetC(s){C.sheet=s;$('#clSheet').hidden=false;renderSheetC(true)}
function closeSheetC(){C.sheet=null;$('#clSheet').hidden=true}
function payBlock(x){return `<div class="cl-h">Payment</div><div class="cl-list"><div class="cl-kv"><span>Fee</span><b>${inr(x.fee)}</b></div><div class="cl-kv"><span>Received</span><b>${inr(x.paid)}</b></div><div class="cl-kv"><span>Balance</span><b style="color:${x.fee>x.paid?'var(--c-red)':'var(--c-money)'}">${x.fee>x.paid?inr(x.fee-x.paid):'Paid in full'}</b></div></div>`}
function renderSheetC(first){
  const b=$('#clSheetBody'),s=C.sheet;if(!s)return;
  if(s.type==='settings'){b.innerHTML=settingsC();return}
  if(s.type==='appearance'){b.innerHTML=appearanceC();return}
  if(s.type==='profile'){b.innerHTML=profileC();return}
  if(s.type==='team'){b.innerHTML=teamC();return}
  if(s.type==='clients'){b.innerHTML=clientsC();return}
  if(s.type==='cap'){if(first){b.innerHTML=`<div class="grab"></div><div class="cl-sh"><small>Quick add</small><h3>Type it or say it</h3></div>
      <div class="cl-cap"><textarea id="capC" rows="3" placeholder="e.g. Yes to Kavya wedding on 3 Dec at Grand Banquet, 60k, 20k advance"></textarea><button class="cl-mic" data-c="mic" aria-label="Speak">${ic('mic')}</button></div>
      <div class="cl-sugg">${suggestions().map(x=>`<button data-c="sugg" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div><div id="capCOut"></div>`;C.parsed=null}capOutC();return}
  if(s.type==='pay'){const x=findItem(s.id);if(first){C.pay={amt:x.fee-x.paid,method:'UPI'};b.innerHTML=`<div class="grab"></div><div class="cl-sh"><small>Record payment</small><h3>${esc(x.client)}</h3></div><div id="payOut"></div>`}payOutC(x);return}
  if(s.type==='remind'){const x=findItem(s.id);const msg=`Hi ${x.client.split(/\s|&/)[0]}, a gentle reminder that ${inr(x.fee-x.paid)} is pending for the ${(x.type||x.title||'').toLowerCase()} on ${fmtD(x.date||x.due)}. You can pay by UPI to studio@upi. Thank you!`;
    b.innerHTML=`<div class="grab"></div><div class="cl-sh"><small>Payment reminder</small><h3>${esc(x.client)}</h3></div>
    <div class="cl-cap"><textarea id="remC" rows="5">${esc(msg)}</textarea></div>
    <div class="cl-btns two"><button class="cl-btn sec" data-c="toast" data-t="Message copied">Copy</button><button class="cl-btn money" data-c="toast" data-t="WhatsApp opens on a real phone">WhatsApp</button></div>`;return}
  if(s.type==='edit'){const e=findItem(s.id);if(!e)return closeSheetC();const l=leftFix(e),t=e.fixes.length;
    b.innerHTML=`<div class="grab"></div>
      <div class="cl-sh"><small>${e.src==='Your shoot'?'Your client':'Editing for'} · ${esc(e.client)}</small><h3>${esc(e.title)}</h3><span class="cl-sub"><span>${e.stage<5?`Due ${fmtD(e.due)} · ${rel(e.due)}`:'Delivered'} · ${esc(e.count)}</span><span>${avs([e.editor])}</span></span></div>
      <div class="cl-stage">${STAGES.map((x,i)=>`<span class="${i<e.stage?'done':i===e.stage?'now':''}">${x}</span>`).join('')}</div>
      <div class="cl-h">Corrections <small>${t?`${t-l} of ${t} done`:'none yet'}</small></div>
      ${t?`<div class="cl-prog" style="margin-bottom:10px"><i style="width:${(t-l)/t*100}%"></i></div>`:''}
      <div class="cl-list">${e.fixes.map((f,i)=>`<button class="cl-fix ${f.d?'done':''}" data-c="fix" data-id="${e.id}" data-i="${i}"><span class="cl-box">${ic('check')}</span>${esc(f.t)}</button>`).join('')}
        <div class="cl-fixin"><input id="clFixIn" placeholder="Add a correction from the client" autocomplete="off"><button class="cl-mini" data-c="addfix" data-id="${e.id}">Add</button></div></div>
      ${e.fee?payBlock(e):''}
      ${e.stage<5?`<div class="cl-btns ${e.stage<4?'two':''}">${e.stage<4?`<button class="cl-btn sec" data-c="stage" data-id="${e.id}">Next: ${STAGES[e.stage+1]}</button>`:''}<button class="cl-btn" data-c="deliver" data-id="${e.id}" ${l?'disabled':''}>${l?`${l} fix${l>1?"es":""} left`:'Mark delivered'}</button></div>`:`<p class="cl-foot" style="margin-top:12px">Delivered.${e.fee>e.paid?' A balance reminder is waiting in Money.':''}</p>`}`;return}
  if(s.type==='shoot'){const x=findItem(s.id);if(!x)return closeSheetC();const c=clashesOn(x.date,x.id);
    b.innerHTML=`<div class="grab"></div>
      <div class="cl-sh"><span style="display:flex;gap:6px"><span class="cl-tag pri">${esc(x.type)}</span>${x.date>=T0?`<span class="cl-tag">in ${countdown(x.date)}</span>`:'<span class="cl-tag money">Shot</span>'}</span><h3>${esc(x.client)}</h3></div>
      ${c.length?`<div class="cl-alert" style="margin-bottom:12px">${ic('alert')}<span><b>Double booking.</b> Same day as ${c.map(o=>`${esc(o.client)} at ${fmtT(o.date)}`).join(' and ')}.</span></div>`:''}
      <div class="cl-acts"><button class="cl-act" data-c="toast" data-t="Calls the client on a real phone">${ic('phone')}Call</button><button class="cl-act" data-c="toast" data-t="Opens WhatsApp on a real phone">${ic('chat')}WhatsApp</button><button class="cl-act" data-c="toast" data-t="Opens Maps on a real phone">${ic('nav')}Directions</button><button class="cl-act" data-c="toast" data-t="Adds a Google Calendar event">${ic('cal')}Calendar</button></div>
      <div class="cl-list" style="margin-top:12px"><div class="cl-kv"><span>Date</span><b>${fmtD(x.date)}</b></div><div class="cl-kv"><span>Call time</span><b>${fmtT(x.date)}</b></div><div class="cl-kv"><span>Venue</span><b>${esc(x.place)}</b></div><div class="cl-kv"><span>Crew</span><b>${x.crew.map(id=>esc(person(id).name)).join(', ')}</b></div></div>
      ${payBlock(x)}
      ${x.note?`<div class="cl-h">Notes</div><div class="cl-card"><span>${esc(x.note)}</span></div>`:''}
      ${x.fee>x.paid?`<div class="cl-btns two"><button class="cl-btn sec" data-c="remind" data-id="${x.id}">Remind</button><button class="cl-btn" data-c="pay" data-id="${x.id}">Record payment</button></div>`:''}`}
}
/* ---------- profile: about you, stats, then one button per area ---------- */
function profileC(){
  const p=me(),since=S.profile.since;
  const shoots=S.shoots.filter(s=>s.crew.includes('me')&&s.date<new Date()&&s.date>=since).length;
  const edits=S.edits.filter(e=>e.editor==='me'&&e.stage===5).length;
  const mine=S.shoots.filter(s=>s.crew.includes('me')&&s.fee),rate=mine.length?Math.round(mine.reduce((a,s)=>a+s.fee,0)/mine.length):0;
  return `<div class="grab"></div>
  <div class="cl-prof"><label class="cl-photo" style="${p.photo?`background-image:url(${p.photo});color:transparent`:''}" aria-label="Change photo">${esc(p.ini)}<span class="cam">${ic('camera')}</span><input type="file" accept="image/*" id="clPhotoIn"></label>
    <input class="cl-namein" id="clNameIn" value="${esc(p.name==='You'?'':p.name)}" placeholder="Your name" maxlength="30" aria-label="Your name"><span class="cl-k">${esc(p.role||'Photographer')} · since ${MON[since.getMonth()]} ${since.getFullYear()}</span></div>
  <div class="cl-stats3"><div><b>${shoots}</b><span>Shoots done</span></div><div><b>${edits}</b><span>Edits delivered</span></div><div><b>${rate?inrS(rate):'–'}</b><span>Avg. rate</span></div></div>
  <div class="cl-list">
    <button class="cl-row" data-c="team"><span class="cl-ico shoot">${ic('users')}</span><span class="cl-m"><b>Team</b><span>${S.team.length-1} people you work with</span></span>${ic('chev','cl-chev')}</button>
    <button class="cl-row" data-c="clients"><span class="cl-ico edit">${ic('star')}</span><span class="cl-m"><b>Clients</b><span>${allClients().length} clients</span></span>${ic('chev','cl-chev')}</button>
    <button class="cl-row" data-c="settings"><span class="cl-ico money">${ic('gear')}</span><span class="cl-m"><b>Settings</b><span>Appearance and data</span></span>${ic('chev','cl-chev')}</button>
  </div>`;
}
function teamC(){
  const nextFor=id=>{const s=upcoming().find(x=>x.crew.includes(id));const e=activeEdits().find(x=>x.editor===id);
    return s?`Next: ${s.client}, ${s.date.getDate()} ${MON[s.date.getMonth()]}`:e?`Editing ${e.title}`:'Nothing assigned'};
  return `<div class="grab"></div><button class="cl-back" data-c="profile">${ic('chevl')}Profile</button><div class="cl-sh"><h3>Team</h3></div>
  <div class="cl-list">${S.team.filter(t=>t.id!=='me').map(p=>`<div class="cl-row"><span class="av" style="--h:${p.h};width:36px;height:36px;font-size:12px">${esc(p.ini)}</span><span class="cl-m"><b>${esc(p.name)}</b><span>${esc(p.role)} · ${esc(nextFor(p.id))}</span></span><button class="cl-mini ghost" data-c="delp" data-id="${p.id}" aria-label="Remove ${esc(p.name)}">${ic('x')}</button></div>`).join('')||'<div class="cl-row"><span class="cl-m"><span>No one yet.</span></span></div>'}</div>
  <div class="cl-h">Add someone</div>
  <div class="cl-form"><input id="cpName" placeholder="Name" maxlength="30" autocomplete="off"><select id="cpRole" aria-label="Role">${ROLES.map(r=>`<option>${r}</option>`).join('')}</select><button class="cl-btn" data-c="addp">Add to team</button></div>`;
}
function clientsC(){
  const list=allClients();
  return `<div class="grab"></div><button class="cl-back" data-c="profile">${ic('chevl')}Profile</button><div class="cl-sh"><h3>Clients</h3><small>${list.length} clients</small></div>
  <div class="cl-list">${list.map(c=>`<div class="cl-row"><span class="av" style="--h:${(c.name.length*47)%360};width:36px;height:36px;font-size:12px">${esc(initialsOf(c.name))}</span><span class="cl-m"><b>${esc(c.name)}</b><span>${c.jobs?`${c.jobs} job${c.jobs>1?'s':''}`:'No jobs yet'}${c.phone?' · '+esc(c.phone):''}</span></span>${c.manual?`<button class="cl-mini ghost" data-c="delc" data-n="${esc(c.name)}" aria-label="Remove ${esc(c.name)}">${ic('x')}</button>`:''}</div>`).join('')}</div>
  <div class="cl-h">Add a client</div>
  <div class="cl-form"><input id="ccName" placeholder="Name" maxlength="40" autocomplete="off"><input id="ccPhone" placeholder="Phone" inputmode="tel" autocomplete="off"><button class="cl-btn" data-c="addc">Add client</button></div>`;
}
appC.addEventListener('change',e=>{
  if(e.target.id==='clPhotoIn'&&e.target.files[0]){const rd=new FileReader();
    rd.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),z=240,k=Math.max(z/img.width,z/img.height);c.width=c.height=z;c.getContext('2d').drawImage(img,(z-img.width*k)/2,(z-img.height*k)/2,img.width*k,img.height*k);
      me().photo=c.toDataURL('image/jpeg',.82);renderSheetC();renderC(true);save();toast(appC,'Photo updated')};img.src=rd.result};rd.readAsDataURL(e.target.files[0])}
});
appC.addEventListener('input',e=>{if(e.target.id==='clNameIn'){const p=me(),v=e.target.value.trim();p.name=v||'You';p.ini=v?initialsOf(v):'YO';const b=$('.cl-me',appC);if(b&&!p.photo)b.textContent=p.ini}});
function payOutC(x){
  const o=$('#payOut');if(!o)return;const bal=x.fee-x.paid,p=C.pay;
  o.innerHTML=`<div class="cl-amtin">₹<input id="payAmt" inputmode="numeric" value="${p.amt}" aria-label="Amount"></div>
    <div class="cl-pick"><button class="${p.amt===bal?'on':''}" data-c="payset" data-v="${bal}">Full balance ${inrS(bal)}</button><button class="${p.amt===Math.round(bal/2)?'on':''}" data-c="payset" data-v="${Math.round(bal/2)}">Half ${inrS(Math.round(bal/2))}</button></div>
    <div class="cl-h" style="margin-top:6px">Method</div><div class="cl-pick">${METHODS.map(m=>`<button class="${p.method===m?'on':''}" data-c="paym" data-v="${m}">${m}</button>`).join('')}</div>
    <p class="cl-foot" style="margin-top:8px">${esc(x.type||x.title)} · ${inr(x.paid)} of ${inr(x.fee)} received so far</p>
    <div class="cl-btns"><button class="cl-btn money" data-c="paysave" data-id="${x.id}" ${p.amt>0?'':'disabled'}>Save ${p.amt>0?inr(Math.min(p.amt,bal)):''}</button></div>`;
}
function capOutC(){
  const o=$('#capCOut');if(!o)return;const r=C.parsed;
  if(!r){o.innerHTML=`<p class="cl-hint">Write it the way you'd text it: who, what, when, where, fee and advance. Missing pieces can be added later.</p>`;return}
  const isE=r.kind==='edit';
  const f=[[isE?'Kind':'Type',isE?'Edit job':(r.type||'Shoot')],['Client',r.client],[isE?'Due':'Date',r.date&&fmtD(r.date)+(r.hasTime?' · '+fmtT(r.date):'')],...(isE?[['Size',r.count]]:[['Venue',r.place]]),['Fee',r.fee&&inr(r.fee)],...(isE?[]:[['Advance',r.adv&&inr(r.adv)]])];
  const c=!isE&&r.date?clashesOn(r.date):[];
  o.innerHTML=`<div class="cl-card" style="gap:12px"><span class="cl-k">Understood</span>
    <div class="cl-chips">${f.map(([k,v])=>v?`<span><em>${k}</em>${esc(v)}</span>`:`<span class="miss"><em>${k}</em>missing</span>`).join('')}</div>
    ${c.length?`<div class="cl-alert">${ic('alert')}<span><b>Double booking.</b> You already have ${c.map(x=>`${esc(x.client)} at ${fmtT(x.date)}`).join(' and ')} that day.</span></div>`:''}
    <button class="cl-btn" data-c="save" ${r.date?'':'disabled'}>${r.date?(c.length?'Save anyway':`Save ${isE?'edit':'shoot'}`):'Add a date to save'}</button></div>`;
}
appC.addEventListener('input',e=>{if(e.target.id==='capC'){C.parsed=parse(e.target.value);capOutC()}if(e.target.id==='payAmt'){C.pay.amt=+e.target.value.replace(/\D/g,'')||0;const x=findItem(C.sheet.id);const btn=$('[data-c="paysave"]',appC);btn.disabled=!(C.pay.amt>0);btn.textContent=C.pay.amt>0?`Save ${inr(Math.min(C.pay.amt,x.fee-x.paid))}`:'Save'}});
appC.addEventListener('keydown',e=>{if(e.target.id==='clFixIn'&&e.key==='Enter'){e.preventDefault();$('[data-c="addfix"]',appC)?.click()}if(e.key==='Escape'&&C.sheet)closeSheetC()});
appC.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-c]');if(!el)return;const a=el.dataset.c,id=el.dataset.id;
  if(a==='tab'){C.tab=el.dataset.t;closeSheetC();renderC();clScr.scrollTop=0}
  else if(a==='close')closeSheetC();
  else if(a==='cap')openSheetC({type:'cap'});
  else if(a==='settings'||a==='profile'||a==='team'||a==='clients'||a==='appearance'){C.sheet?(C.sheet={type:a},renderSheetC(true),$('#clSheetBody').scrollTop=0):openSheetC({type:a})}
  else if(a==='theme'){clDark=!clDark;try{localStorage.setItem(TKEY,clDark?'dark':'light')}catch(e){}renderC(true)}
  else if(a==='addp'){const n=$('#cpName').value.trim();if(!n)return $('#cpName').focus();S.team.push({id:uid(),name:n,role:$('#cpRole').value,ini:initialsOf(n),h:Math.floor(Math.random()*360),wk:0,xp:0,phone:''});renderSheetC();toast(appC,`${n} added to your team`)}
  else if(a==='delp'||a==='delc'){if(el.dataset.sure!=='1'){el.dataset.sure='1';el.textContent='Remove?';el.classList.add('sure');return}
    if(a==='delp')S.team=S.team.filter(t=>t.id!==id);else S.clients=S.clients.filter(c=>c.name!==el.dataset.n);renderSheetC()}
  else if(a==='addc'){const n=$('#ccName').value.trim();if(!n)return $('#ccName').focus();if(!allClients().some(c=>c.name.toLowerCase()===n.toLowerCase()))S.clients.push({name:n,phone:$('#ccPhone').value.trim()});renderSheetC();toast(appC,`${n} added`)}
  else if(a==='shoot'||a==='edit'||a==='pay'||a==='remind')openSheetC({type:a,id});
  else if(a==='sugg'){const ta=$('#capC');ta.value=el.dataset.t;C.parsed=parse(ta.value);capOutC()}
  else if(a==='mic')simulateVoice($('#capC'),el);
  else if(a==='save'&&C.parsed&&C.parsed.date){const r=C.parsed,x=saveParsed(r);closeSheetC();
    if(r.kind==='edit'){C.tab='edits';C.seg='active'}else{C.tab='calendar';C.month=new Date(x.date.getFullYear(),x.date.getMonth(),1);C.sel=new Date(x.date);if(x.paid)S.payments.push({id:uid(),ref:x.id,client:x.client,label:x.type,amount:x.paid,date:new Date(T0),method:'UPI'})}
    renderC();toast(appC,r.kind==='edit'?'Added to Edits':'Added to Calendar')}
  else if(a==='day'){const d=new Date(+el.dataset.t);C.sel=d;C.month=new Date(d.getFullYear(),d.getMonth(),1);if(C.tab!=='calendar'){C.tab='calendar';renderC();clScr.scrollTop=0}else renderC(true)}
  else if(a==='mon'){C.month=new Date(C.month.getFullYear(),C.month.getMonth()+ +el.dataset.d,1);renderC(true)}
  else if(a==='seg'){C.seg=el.dataset.t;renderC(true)}
  else if(a==='fix'){const e=findItem(id),f=e.fixes[+el.dataset.i];f.d=!f.d;renderC(true);if(!leftFix(e)&&f.d)toast(appC,'All corrections done. Ready to deliver.')}
  else if(a==='addfix'){const inp=$('#clFixIn'),v=inp.value.trim();if(!v)return inp.focus();const e=findItem(id);e.fixes.push({t:v,d:false});if(e.stage<4)e.stage=4;renderC(true);$('#clFixIn')?.focus()}
  else if(a==='stage'){const e=findItem(id);if(e.stage<4){e.stage++;renderC(true)}}
  else if(a==='deliver'){const e=findItem(id);e.stage=5;closeSheetC();renderC(true);toast(appC,'Delivered')}
  else if(a==='payset'){C.pay.amt=+el.dataset.v;payOutC(findItem(C.sheet.id))}
  else if(a==='paym'){C.pay.method=el.dataset.v;payOutC(findItem(C.sheet.id))}
  else if(a==='paysave'){const x=findItem(id),amt=Math.min(C.pay.amt,x.fee-x.paid);x.paid+=amt;S.payments.push({id:uid(),ref:x.id,client:x.client,label:x.type||x.title,amount:amt,date:new Date(T0),method:C.pay.method});closeSheetC();renderC(true);toast(appC,`${inr(amt)} recorded`)}
  else if(a==='toast')toast(appC,el.dataset.t);
});
