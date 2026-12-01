/* ================= QUEST MODE v2 ================= */
const appA=$('#appA'), qaScr=$('#qaScr');
const A={tab:'base',sheet:null,parsed:null,mapFly:true};
const LV=250;
const lvl=xp=>Math.floor(xp/LV)+1;
const rank=l=>l<5?'Rookie':l<10?'Shutterbug':l<15?'Frame Hunter':l<20?'Lens Master':'Legend';
const INK='#1B2157';
function floatA(txt,sub){const el=document.createElement('div');el.className='qa-float';el.innerHTML=`${esc(txt)}${sub?`<small>${esc(sub)}</small>`:''}`;$('#qaFx').appendChild(el);setTimeout(()=>el.remove(),1400)}
function confetti(fx){const cols=['#FFC531','#FF5C93','#4BD866','#3E86FF','#9466FF','#FFFFFF'];for(let i=0;i<40;i++){const c=document.createElement('span');c.className='confetti';c.style.left=Math.random()*100+'%';c.style.background=cols[i%6];c.style.setProperty('--dx',(Math.random()*160-80)+'px');c.style.setProperty('--r',(Math.random()*720-360)+'deg');c.style.animationDelay=(Math.random()*.3)+'s';fx.appendChild(c);setTimeout(()=>c.remove(),2300)}}
function gainXP(n,label){const before=lvl(S.xp);S.xp+=n;S.team[0].wk+=n;S.team[0].xp=S.xp;floatA(`+${n} XP`,label);if(lvl(S.xp)>before)setTimeout(()=>{toast(appA,`Level up! Lv ${lvl(S.xp)} · ${rank(lvl(S.xp))}`);confetti($('#qaFx'))},700)}

/* ---------- drawings ---------- */
function monster(hue,size,dizzy){
  const body=`hsl(${hue} 78% 58%)`,dark=`hsl(${hue} 70% 42%)`;
  const eyes=dizzy?`<path d="M31 43l14 14M45 43L31 57M55 43l14 14M69 43L55 57" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`
    :`<circle cx="38" cy="50" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="62" cy="50" r="11" fill="#fff" stroke="${INK}" stroke-width="3.5"/><circle cx="40" cy="53" r="5" fill="${INK}"/><circle cx="60" cy="53" r="5" fill="${INK}"/><path d="M27 36l17 7M73 36l-17 7" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`;
  return `<svg class="mon ${dizzy?'':'bob'}" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <path d="M27 32L19 7l22 17z" fill="#FFF1CF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M73 32l8-25-22 17z" fill="#FFF1CF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M12 62C12 33 29 20 50 20s38 13 38 42c0 20-15 31-38 31S12 82 12 62z" fill="${body}" stroke="${INK}" stroke-width="4.5"/>
    <path d="M20 66c4 14 16 21 30 21s26-7 30-21c-6 9-17 13-30 13s-24-4-30-13z" fill="${dark}"/>
    <ellipse cx="34" cy="31" rx="8" ry="4" fill="#fff" opacity=".45" transform="rotate(-25 34 31)"/>
    ${eyes}
    <path d="M37 71q13 10 26 0" fill="#7A1F3D" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M42 72l3 5 3-4zM52 73l3 4 3-5z" fill="#fff"/>
  </svg>`;
}
function chest(size){
  return `<svg width="${size}" height="${size*.9}" viewBox="0 0 100 90" aria-hidden="true">
    <circle cx="36" cy="16" r="9" fill="#FFC531" stroke="${INK}" stroke-width="3"/><circle cx="58" cy="12" r="9" fill="#FFD95A" stroke="${INK}" stroke-width="3"/>
    <path d="M10 40h80v38a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="#C8682A" stroke="${INK}" stroke-width="4.5"/>
    <path d="M10 42V32c0-12 14-18 40-18s40 6 40 18v10z" fill="#E98B3A" stroke="${INK}" stroke-width="4.5"/>
    <rect x="23" y="15" width="11" height="70" fill="#FFC531" stroke="${INK}" stroke-width="3.5"/><rect x="66" y="15" width="11" height="70" fill="#FFC531" stroke="${INK}" stroke-width="3.5"/>
    <rect x="41" y="33" width="18" height="22" rx="5" fill="#FFE07A" stroke="${INK}" stroke-width="3.5"/><circle cx="50" cy="44" r="3" fill="${INK}"/>
  </svg>`;
}
const editHue=e=>[265,330,200,20,150][S.edits.indexOf(e)%5];
function cdTiles(d){const ms=Math.max(0,d-Date.now()),dd=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5),m=Math.floor(ms%36e5/6e4);
  const a=dd>0?[[dd,dd===1?'day':'days'],[h,'hrs']]:[[h,'hrs'],[m,'min']];return `<span class="q-cd">${a.map(([v,l])=>`<span><b>${v}</b><small>${l}</small></span>`).join('')}</span>`}

/* ---------- HUD ---------- */
function hudA(){
  const l=lvl(S.xp),into=S.xp%LV;
  return `<div class="qh">
    <span class="qh-lvl" aria-label="Level ${l}"><small>LV</small>${l}</span>
    <div class="qh-mid"><div class="qh-top"><span class="qh-rank q-out">${rank(l)}</span><span class="qh-fl" title="Daily edit streak">${ic('flame','fill')}${S.streak}</span></div>
      <div class="q-bar"><i style="width:${into/LV*100}%"></i><span>${into} / ${LV} XP</span></div></div>
    <button class="q-ib" data-a="tab" data-t="guild" aria-label="Guild">${ic('trophy')}</button>
    <button class="q-ib qh-me ${me().photo?'ph':''}" data-a="profile" aria-label="My profile" style="${me().photo?`background-image:url(${me().photo})`:''}">${esc(me().ini)}</button>
  </div>`;
}
function bossCard(e){
  const l=leftFix(e),t=e.fixes.length,hot=daysFrom(e.due)<=2;
  return `<button class="q-card q-boss tap" data-a="edit" data-id="${e.id}">
    <span class="mon-wrap" style="grid-row:span 2">${monster(editHue(e),96,!l&&t)}</span>
    <span style="display:grid;gap:6px;min-width:0"><span class="q-row"><span class="q-chip red">Boss</span><span class="q-chip ${hot?'gold':''}">${ic('clock')}${dueShort(e.due)}</span></span>
      <span class="q-t" style="font-size:21px">${esc(e.title)}</span><span class="q-s"><span>${esc(e.client)}</span></span></span>
    <span class="wide" style="display:grid;gap:8px">${t?`<span class="q-bar hp xl"><i style="width:${l/t*100}%"></i><span>${l} / ${t} HP</span></span>`:`<span class="q-bar go xl"><i style="width:${e.stage/5*100}%"></i><span>${STAGES[e.stage]}</span></span>`}
      <span class="q-row"><span class="q-s" style="color:#C9CCF5"><span>${l?'Each fix is one hit':'Boss is down!'}</span></span><span class="q-btn pink sm" style="box-shadow:0 3px 0 ${INK},inset 0 -4px 0 #C21E5B">${l?'Fight!':'Deliver'}</span></span></span>
  </button>`;
}
function missionCard(e){
  const l=leftFix(e),t=e.fixes.length,hot=daysFrom(e.due)<=1;
  return `<button class="q-card q-mis tap" data-a="edit" data-id="${e.id}">
    ${monster(editHue(e),64,!l&&t)}
    <span style="display:grid;gap:5px;min-width:0"><span class="q-row"><span class="q-chip ${e.src==='Your shoot'?'blue':'gold'}">${e.src==='Your shoot'?'Own client':'Paid edit'}</span><span class="q-chip ${hot?'red':''}">${ic('clock')}${dueShort(e.due)}</span></span>
      <span class="q-t" style="font-size:19px">${esc(e.title)}</span><span class="q-s"><span>${esc(e.client)} · ${esc(e.count)}</span>${avs([e.editor])}</span></span>
    <span class="wide" style="display:grid;gap:8px"><span class="q-stars">${[0,1,2,3,4,5].map(i=>`<b class="${i<e.stage?'on':i===e.stage?'now':''}"></b>`).join('')}</span>
      ${t?`<span class="q-bar hp"><i style="width:${l/t*100}%"></i><span>${l} / ${t} HP left</span></span>`:`<span class="q-bar go"><i style="width:${e.stage/5*100}%"></i><span>${STAGES[e.stage]}</span></span>`}</span>
  </button>`;
}

/* ---------- map ---------- */
const ZONES=[['#9BE68A','#62C95E'],['#FFC2DA','#FF94BD'],['#FFE7A6','#FFC960'],['#B5ECFF','#7FD3F5']];
function deco(kind,s){
  if(kind===0)return `<svg width="${s}" height="${s*1.2}" viewBox="0 0 40 48"><rect x="17" y="30" width="6" height="16" rx="2" fill="#8A5A2B" stroke="${INK}" stroke-width="2.5"/><circle cx="20" cy="20" r="16" fill="#2FB24C" stroke="${INK}" stroke-width="3"/><circle cx="14" cy="14" r="4" fill="#fff" opacity=".35"/></svg>`;
  if(kind===1)return `<svg width="${s}" height="${s*1.3}" viewBox="0 0 40 52"><rect x="18" y="26" width="4" height="24" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="20" cy="18" r="15" fill="#FF5C93" stroke="${INK}" stroke-width="3"/><path d="M20 18m-9 0a9 9 0 1 0 9-9a5 5 0 1 1-5 5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;
  if(kind===2)return `<svg width="${s*1.4}" height="${s*.8}" viewBox="0 0 56 32"><path d="M4 28c0-10 6-16 14-16 2-7 8-10 14-8 6-4 16-1 18 8 4 2 6 8 4 16z" fill="#4CC75E" stroke="${INK}" stroke-width="3"/></svg>`;
  return `<svg width="${s}" height="${s*.75}" viewBox="0 0 40 30"><path d="M4 27l6-14 10-9 12 5 5 18z" fill="#B9BEDB" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M12 14l8-6 5 3" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6"/></svg>`;
}
function mapA(){
  const W=Math.max(300,qaScr.clientWidth||368);
  const rows=[];let seedN=7;const rnd=()=>(seedN=seedN*16807%2147483647)/2147483647;
  for(let n=60;n>=-21;n--){
    const d=dAt(n),sh=S.shoots.filter(s=>sameDay(s.date,d)).sort((a,b)=>a.date-b.date),ed=S.edits.filter(e=>sameDay(e.due,d));
    const kind=n===0?'today':sh.length?'shoot':ed.length?'edit':'plain';
    rows.push({n,d,sh,ed,kind,h:kind==='today'?210:kind==='shoot'?124:kind==='edit'?100:76});
    if(d.getDate()===1)rows.push({banner:true,d,h:96});
  }
  let y=150,i=0;const pts=[];
  rows.forEach(r=>{r.y=y+r.h/2;y+=r.h;if(!r.banner){r.x=W/2+Math.sin(i*.6)*W*.27;i++;pts.push([r.x,r.y])}else r.x=W/2});
  const H=y+150;
  // zones per month (bands)
  let zones='',zStart=0,zi=0;
  rows.forEach((r,k)=>{if(r.banner){const end=r.y;zones+=`<div class="qm-zone" style="top:${zStart}px;height:${end-zStart}px;background:linear-gradient(${ZONES[zi%4][0]},${ZONES[zi%4][1]})"></div>`;zStart=end;zi++}});
  zones+=`<div class="qm-zone" style="top:${zStart}px;height:${H-zStart}px;background:linear-gradient(${ZONES[zi%4][0]},${ZONES[zi%4][1]})"></div>`;
  // road
  let p=`M${pts[0][0]} ${pts[0][1]-120}L${pts[0][0]} ${pts[0][1]}`;
  for(let k=0;k<pts.length-1;k++){const p0=pts[k-1]||pts[k],p1=pts[k],p2=pts[k+1],p3=pts[k+2]||p2;
    p+=`C${p1[0]+(p2[0]-p0[0])/6} ${p1[1]+(p2[1]-p0[1])/6},${p2[0]-(p3[0]-p1[0])/6} ${p2[1]-(p3[1]-p1[1])/6},${p2[0]} ${p2[1]}`}
  const last=pts[pts.length-1];p+=`L${last[0]} ${last[1]+120}`;
  const svg=`<svg class="qm-svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${p}" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#FFF1CF" stroke-width="26" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#F4D9A6" stroke-width="26" stroke-dasharray="2 22" stroke-linecap="round"/><path d="${p}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="10 12" opacity=".9"/></svg>`;
  let decos='',nodes='';
  rows.forEach((r,k)=>{
    if(r.banner){nodes+=`<div class="qm-banner" data-y="${r.y}" data-x="${r.x}" style="top:${r.y}px">${MONL[r.d.getMonth()].toUpperCase()} WORLD</div>`;return}
    const right=r.x<W/2; // label side
    const dx=right?W*(.08+rnd()*.12):W*(.80+rnd()*.12);
    if(rnd()>.25&&Math.abs(dx-r.x)>64)decos+=`<div class="qm-deco" data-y="${r.y+ (rnd()*30-15)}" data-x="${dx}" style="left:${dx-18}px;top:${r.y-20}px">${deco(Math.floor(rnd()*4),30+rnd()*18)}</div>`;
    const past=r.n<0, clash=!past&&r.sh.length>1;
    const cls=`qm-node ${r.kind} ${past?'past':''} ${clash?'clash':''}`;
    const side=right?'r':'l';
    const labW=Math.round(Math.max(96,Math.min(160,(right?W-r.x:r.x)-44-14))); // keep labels inside the screen
    let lab='',extra='',act='',idAttr='';
    if(r.kind==='shoot'){const s=r.sh[0];act='shoot';idAttr=s.id;
      lab=`<span class="qm-lab ${side}" style="max-width:${labW}px"><b>${esc(s.client)}${r.sh.length>1?` +${r.sh.length-1}`:''}</b><span>${past?'Cleared':`${esc(s.type)} · ${fmtT(s.date)}`}</span>${clash?`<span class="q-chip red">${ic('alert')}Same day</span>`:''}</span>`;
      if(past){const st=s.fee?Math.max(1,Math.min(3,Math.floor(s.paid/s.fee*3)||1)):3;extra=`<span class="qm-stars">${[0,1,2].map(j=>`<svg class="ic ${j<st?'on':''}" viewBox="0 0 24 24">${IC.star}</svg>`).join('')}</span>`}}
    else if(r.kind==='edit'){const e=r.ed[0];act='edit';idAttr=e.id;lab=`<span class="qm-lab ${side}" style="max-width:${labW}px"><b>${esc(e.title)}</b><span>${e.stage===5?'Boss beaten':`Boss due · ${esc(e.client)}`}</span></span>`}
    else if(r.kind==='today'){extra=`<span class="qm-pin"><span style="${me().photo?`background:url(${me().photo}) center/cover;color:transparent`:''}">${esc(me().ini)}</span></span>`;lab=`<span class="qm-lab ${side}" style="max-width:${labW}px"><b>You are here</b><span>${fmtD(r.d)}</span></span>`;
      if(r.ed.length){act='edit';idAttr=r.ed[0].id}}
    const mon=r.d.getDate()===1||r.kind!=='plain'?`<span class="qm-mon">${MON[r.d.getMonth()]}</span>`:'';
    nodes+=`<button class="${cls}" ${act?`data-a="${act}" data-id="${idAttr}"`:''} data-y="${r.y}" data-x="${r.x}" style="left:${r.x}px;top:${r.y}px" aria-label="${fmtD(r.d)}">${extra}<span class="qm-dot">${r.d.getDate()}</span>${r.kind==='plain'?'':mon}${lab}</button>`;
  });
  A.todayY=rows.find(r=>r.n===0).y;
  const ahead=S.shoots.filter(s=>s.date>=T0).length;
  return `<div class="qm-head"><span>Season map · ${ahead} quests ahead</span></div><div class="qm" id="qm" style="height:${H}px;width:${W}px">${zones}${svg}${decos}${nodes}</div>`;
}
function curveMap(){
  const m=$('#qm');if(!m)return;const st=qaScr.scrollTop,h=qaScr.clientHeight,c=st+h/2,top=m.offsetTop;
  m.querySelectorAll('[data-y]').forEach(el=>{
    const y=+el.dataset.y+top,d=Math.max(-1.5,Math.min(1.5,(y-c)/(h*.62)));
    const s=1-.24*d*d,rot=-d*26,par=el.classList.contains('qm-deco')?-(y-c)*.06:0;
    const base=el.classList.contains('qm-banner')?'translate(-50%,-50%) ':'';
    el.style.transform=`${base}translateY(${par}px) perspective(520px) rotateX(${rot}deg) scale(${s})`;
    el.style.opacity=Math.max(.15,1-.45*d*d*d*d);
  });
}
let curveRAF=0;
qaScr.addEventListener('scroll',()=>{if(A.tab!=='map'||curveRAF)return;curveRAF=requestAnimationFrame(()=>{curveRAF=0;curveMap()})},{passive:true});
function flyToToday(smooth){const m=$('#qm');if(!m)return;const target=A.todayY+m.offsetTop-qaScr.clientHeight/2+40;
  if(smooth){qaScr.scrollTop=target+520;curveMap();setTimeout(()=>qaScr.scrollTo({top:target,behavior:'smooth'}),60)}else qaScr.scrollTop=target;curveMap()}

/* ---------- views ---------- */
const VIEWS_A={
  base(){
    const n=upcoming()[0],act=activeEdits(),boss=act.find(e=>e.fixes.length&&leftFix(e))||act[0];
    const items=moneyItems(),out=items.reduce((a,b)=>a+b.fee-b.paid,0),doneD=S.dailies.filter(q=>q.d).length;
    return `<div class="q-pad">
      ${n?`<button class="q-card q-next tap" data-a="shoot" data-id="${n.id}"><span class="q-ribbon">Next quest</span>
        <span class="q-row"><span class="q-chip pink">${esc(n.type)}</span>${cdTiles(n.date)}</span>
        <span class="q-t">${esc(n.client)}</span>
        <span style="display:grid;gap:4px"><span class="q-s">${ic('cal')}<span>${fmtD(n.date)} · call time ${fmtT(n.date)}</span></span><span class="q-s">${ic('pin')}<span>${esc(n.place)}</span></span></span>
        <span class="q-foot">${avs(n.crew)}<span class="q-s" style="flex:1"><span>Party of ${n.crew.length}</span></span><span class="q-coin"><i></i>${inrS(n.fee-n.paid)}</span></span></button>`:''}
      <div class="q-h"><b class="q-out">Daily quests</b><small>Resets at midnight</small></div>
      <div class="q-card" style="gap:8px">
        ${S.dailies.map((q,i)=>`<button class="q-daily ${q.d?'done':''}" data-a="daily" data-i="${i}"><span class="box">${ic('check')}</span><span class="tx">${esc(q.t)}</span><span class="q-coin"><i></i>+${q.xp}</span></button>`).join('')}
        <span class="q-chestbar"><span class="q-bar go"><i style="width:${doneD/S.dailies.length*100}%"></i><span>${doneD} / ${S.dailies.length} done</span></span><span style="width:40px">${chest(40)}</span></span>
      </div>
      ${boss?`<div class="q-h"><b class="q-out">Boss fight</b><small>Nearest deadline</small></div>${bossCard(boss)}`:''}
      <div class="q-h"><b class="q-out">Season loot</b></div>
      <button class="q-card tap" data-a="tab" data-t="loot"><span class="q-vault">${chest(84)}<span style="display:grid;gap:4px;min-width:0"><span class="qa-k">Bounties waiting</span><span class="q-big">${inr(out)}</span><span class="q-s"><span>from ${items.filter(i=>i.fee>i.paid).length} clients</span></span></span></span>
        <span class="q-btn green" style="width:100%">Collect loot</span></button>
    </div>`;
  },
  map(){return mapA()},
  missions(){
    const act=activeEdits(),done=S.edits.filter(e=>e.stage===5);
    return `<div class="q-pad"><div class="q-h"><b class="q-out">Missions</b><small>${act.length} bosses to beat</small></div>
      ${act.map(missionCard).join('')}
      ${done.length?`<div class="q-h"><b class="q-out">Beaten</b></div>${done.map(e=>`<div class="q-bounty paid"><span>${monster(editHue(e),40,true)}</span><span class="m"><b>${esc(e.title)}</b><span>${esc(e.client)} · delivered</span></span><span class="q-chip green">${ic('check')}Done</span></div>`).join('')}`:''}
    </div>`;
  },
  loot(){
    const items=moneyItems(),tot=items.reduce((a,b)=>a+b.fee,0),got=items.reduce((a,b)=>a+b.paid,0);
    const open=items.filter(i=>i.fee>i.paid).sort((a,b)=>a.date-b.date),paid=items.filter(i=>i.fee&&i.fee<=i.paid);
    return `<div class="q-pad">
      <div class="q-card q-next" style="margin-top:18px"><span class="q-ribbon gold">The vault</span><span class="q-vault">${chest(84)}<span style="display:grid;gap:4px;min-width:0"><span class="qa-k">Collected this season</span><span class="q-big">${inr(got)}</span><span class="q-s"><span>of ${inr(tot)} earned</span></span></span></span>
        <span class="q-bar xl"><i style="width:${tot?got/tot*100:0}%"></i><span>${tot?Math.round(got/tot*100):0}% collected</span></span></div>
      <div class="q-h"><b class="q-out">Bounties</b><small>${inr(tot-got)} to collect</small></div>
      ${open.map(i=>`<div class="q-bounty"><span class="q-bigcoin">₹</span><span class="m"><b>${esc(i.client)}</b><span>${esc(i.label)} · ${fmtD(i.date)}</span></span><span class="r"><span class="amt">${inr(i.fee-i.paid)}</span><button class="q-btn sm green" data-a="collect" data-id="${i.id}">Collect</button></span></div>`).join('')||'<p class="q-note">Every bounty collected. Nice.</p>'}
      ${paid.length?`<div class="q-h"><b class="q-out">Collected</b></div>${paid.map(i=>`<div class="q-bounty paid"><span class="q-bigcoin">✓</span><span class="m"><b>${esc(i.client)}</b><span>${esc(i.label)}</span></span><span class="amt">${inr(i.fee)}</span></div>`).join('')}`:''}
    </div>`;
  },
  guild(){
    const t=[...S.team].sort((a,b)=>b.wk-a.wk),max=t[0].wk,pod=[t[1],t[0],t[2]],cols=['#D7DCF2','#FFC531','#F0A46A'],hs=[86,116,70];
    return `<div class="q-pad">
      <div class="q-h"><b class="q-out">Guild</b><small>This week</small></div>
      <div class="q-podium">${pod.map((p,i)=>`<div class="q-pod"><span class="av" style="--h:${p.h}">${p.ini}</span><b>${esc(p.name)}</b><span class="blk" style="height:${hs[i]}px;background:${cols[i]}"><i>${[2,1,3][i]}</i><small>${p.wk} XP</small></span></div>`).join('')}</div>
      ${t.slice(3).map((p,i)=>`<div class="q-lb"><span class="rk">${i+4}</span><span class="av" style="--h:${p.h}">${p.ini}</span><span class="m"><b>${esc(p.name)} · Lv ${lvl(p.xp)}</b><span>${esc(p.role)}</span><span class="q-bar" style="height:12px"><i style="width:${p.wk/max*100}%"></i></span></span><span class="wk">${p.wk} XP</span></div>`).join('')}
      <button class="q-btn white" style="width:100%;box-shadow:0 4px 0 ${INK}" data-a="team">${ic('users')}Manage team</button>
      <p class="q-note">Points come from on-time deliveries, cleared corrections and logged work. Hours don't count.</p>
      <div class="q-h"><b class="q-out">Badges</b><small>${S.badges.filter(b=>b.got).length} of ${S.badges.length}</small></div>
      <div class="q-badges">${S.badges.map(b=>`<div class="q-badge ${b.got?'':'lock'}"><i>${ic(b.ic)}</i><b>${esc(b.n)}</b><span>${esc(b.d)}</span></div>`).join('')}</div>
    </div>`;
  },
};
function tabsA(){
  const T=[['base','home','Base'],['map','map','Map'],null,['missions','sword','Missions'],['loot','chest','Loot']];
  $('#qaTabs').className='qt';
  $('#qaTabs').innerHTML=T.map(t=>t?`<button class="qt-tab ${A.tab===t[0]?'on':''}" data-a="tab" data-t="${t[0]}"><i>${ic(t[1])}</i>${t[2]}</button>`:`<button class="qt-plus" data-a="cap" aria-label="New quest">${ic('plus')}</button>`).join('');
}
function mapChrome(){
  let c=$('#qmCurve');if(!c){c=document.createElement('div');c.id='qmCurve';c.className='qm-curve';appA.appendChild(c);
    const j=document.createElement('button');j.id='qmJump';j.className='q-btn white sm qm-jump';j.dataset.a='today';j.textContent='Today';j.style.boxShadow=`0 3px 0 ${INK}`;appA.appendChild(j)}
  const on=A.tab==='map';c.hidden=!on;$('#qmJump').hidden=!on;
}
function renderA(keepScroll){
  syncPayments();ensureExtras();
  const y=qaScr.scrollTop;qaScr.innerHTML=hudA()+VIEWS_A[A.tab]();tabsA();mapChrome();
  if(A.tab==='map'){if(keepScroll){qaScr.scrollTop=y;curveMap()}else{flyToToday(A.mapFly);A.mapFly=false}}
  else if(keepScroll)qaScr.scrollTop=y;
  if(A.sheet)renderSheetA();
}
function openSheetA(s){A.sheet=s;$('#qaSheet').hidden=false;renderSheetA(true)}
function closeSheetA(){A.sheet=null;$('#qaSheet').hidden=true}
function renderSheetA(first){
  const b=$('#qaSheetBody'),s=A.sheet;if(!s)return;
  if(s.type==='settings'){b.innerHTML=settingsA();return}
  if(s.type==='appearance'){b.innerHTML=appearanceA();return}
  if(s.type==='profile'){b.innerHTML=profileA();return}
  if(s.type==='team'){b.innerHTML=teamA();return}
  if(s.type==='clients'){b.innerHTML=clientsA();return}
  if(s.type==='cap'){if(first){b.innerHTML=`<div class="grab"></div>
      <div class="qa-sh"><div class="qa-k">New quest</div><div class="qa-title">Type it or say it</div></div>
      <div class="q-cap"><textarea id="capA" rows="3" placeholder="e.g. Yes to Kavya wedding on 3 Dec at Grand Banquet, 60k, 20k advance"></textarea><button class="q-mic" data-a="mic" aria-label="Speak">${ic('mic')}</button></div>
      <div class="q-sugg">${suggestions().map(x=>`<button data-a="sugg" data-t="${esc(x)}">${esc(x)}</button>`).join('')}</div>
      <div id="capAOut"></div>`;A.parsed=null}capOutA();return}
  if(s.type==='edit'){const e=findItem(s.id);if(!e)return closeSheetA();const l=leftFix(e),t=e.fixes.length;
    b.innerHTML=`<div class="grab"></div>
      <div class="q-sheethero">${monster(editHue(e),110,!l&&t)}<div class="qa-sh" style="margin:0"><div class="qa-k">${e.src==='Your shoot'?'Your client':'Editing for'} · ${esc(e.client)}</div><div class="qa-title">${esc(e.title)}</div><div class="q-s">${ic('clock')}<span>Due ${fmtD(e.due)} · ${rel(e.due)}</span></div><div class="q-s"><span>${esc(e.count)}</span>${avs([e.editor])}</div></div></div>
      ${t?`<span class="q-bar hp xl" style="display:block;margin-bottom:12px"><i style="width:${l/t*100}%"></i><span>Boss HP ${l} / ${t}</span></span>`:''}
      <div class="q-stages">${STAGES.map((x,i)=>`<span class="${i<e.stage?'done':i===e.stage?'now':''}">${x}</span>`).join('')}</div>
      <div class="q-h" style="margin-top:0"><b>Corrections</b><small style="background:${INK}">${t?`${t-l} fixed`:'none yet'}</small></div>
      <ul class="q-fixes">${e.fixes.map((f,i)=>`<li><button class="q-fix ${f.d?'done':''}" data-a="fix" data-id="${e.id}" data-i="${i}"><span class="box">${ic('check')}</span>${esc(f.t)}</button></li>`).join('')||'<li class="qa-foot">Client feedback lands here as a checklist.</li>'}</ul>
      <div class="q-input"><input id="qaFixIn" placeholder="Add a correction from the client" autocomplete="off"><button class="q-btn white sm" style="box-shadow:0 3px 0 ${INK}" data-a="addfix" data-id="${e.id}">Add</button></div>
      ${e.stage<5?`<div class="q-btns"><button class="q-btn white" data-a="stage" data-id="${e.id}" ${e.stage>=4?'disabled':''}>${e.stage<4?`Next: ${STAGES[e.stage+1]}`:'In corrections'}</button><button class="q-btn green" data-a="deliver" data-id="${e.id}" ${l?'disabled':''}>Deliver +100</button></div>`:`<p class="qa-foot">Delivered. Balance reminder created.</p>`}`;
    return}
  if(s.type==='shoot'){const x=findItem(s.id);if(!x)return closeSheetA();const c=clashesOn(x.date,x.id);
    b.innerHTML=`<div class="grab"></div>
      <div class="qa-sh"><div class="q-row"><span class="q-chip pink">${esc(x.type)}</span>${x.date>=T0?cdTiles(x.date):'<span class="q-chip green">Cleared</span>'}</div><div class="qa-title">${esc(x.client)}</div></div>
      ${c.length?`<div class="q-alert" style="margin-bottom:12px">${ic('alert')}<span>Same day as ${c.map(o=>`${esc(o.client)} (${fmtT(o.date)})`).join(', ')}. Check your party.</span></div>`:''}
      <div class="q-card" style="box-shadow:0 4px 0 ${INK}">
        <div class="q-s">${ic('cal')}<span>${fmtD(x.date)} · call time ${fmtT(x.date)}</span></div>
        <div class="q-s">${ic('pin')}<span>${esc(x.place)}</span></div>
        <div class="q-s">${avs(x.crew)}<span>${x.crew.map(id=>esc(person(id).name)).join(', ')}</span></div>
      </div>
      <div class="q-h"><b>Bounty</b></div>
      <div class="q-card q-kv" style="box-shadow:0 4px 0 ${INK}"><div><span>Fee</span><b>${inr(x.fee)}</b></div><div><span>Collected</span><b>${inr(x.paid)}</b></div><div><span>Left to collect</span><b style="color:#C21E5B">${inr(x.fee-x.paid)}</b></div></div>
      ${x.note?`<div class="q-h"><b>Notes</b></div><p class="qa-foot" style="font-size:14px;color:${INK}">${esc(x.note)}</p>`:''}
      ${x.fee>x.paid?`<div style="margin-top:16px"><button class="q-btn green" style="width:100%" data-a="collect" data-id="${x.id}">Collect ${inr(x.fee-x.paid)}</button></div>`:''}`;
  }
}
function capOutA(){
  const out=$('#capAOut');if(!out)return;const r=A.parsed;
  if(!r){out.innerHTML=`<p class="qa-foot">Write it the way you'd text it. Name, type, date, place, fee, advance. Missing pieces can be added later.</p>`;return}
  const isE=r.kind==='edit';
  const f=[[isE?'Job':'Type',isE?'Edit job':(r.type||'Shoot')],['Client',r.client],[isE?'Due':'Date',r.date&&fmtD(r.date)+(r.hasTime?' · '+fmtT(r.date):'')],...(isE?[['Size',r.count]]:[['Place',r.place]]),['Fee',r.fee&&inr(r.fee)],...(isE?[]:[['Advance',r.adv&&inr(r.adv)]])];
  const c=!isE&&r.date?clashesOn(r.date):[];
  out.innerHTML=`<div class="q-card" style="box-shadow:0 4px 0 ${INK};gap:12px">
    <div class="qa-k">I understood</div>
    <div class="q-parsed">${f.map(([k,v])=>v?`<span><em>${k}</em>${esc(v)}</span>`:`<span class="miss"><em>${k}</em>missing</span>`).join('')}</div>
    ${c.length?`<div class="q-alert">${ic('alert')}<span><b>Double booking.</b> You already have ${c.map(o=>`${esc(o.client)} at ${fmtT(o.date)}`).join(' and ')} that day.</span></div>`:''}
    <div class="q-reward"><span>Reward</span><span class="q-coin"><i></i>+20 XP · +10 quick draw</span></div>
    <button class="q-btn ${c.length?'pink':'green'}" data-a="save" ${r.date?'':'disabled'}>${r.date?(c.length?'Accept anyway':'Accept quest'):'Add a date to save'}</button>
  </div>`;
}
appA.addEventListener('input',e=>{if(e.target.id==='capA'){A.parsed=parse(e.target.value);capOutA()}});
appA.addEventListener('keydown',e=>{if(e.target.id==='qaFixIn'&&e.key==='Enter'){e.preventDefault();$('[data-a="addfix"]',appA)?.click()}if(e.key==='Escape'&&A.sheet)closeSheetA()});
appA.addEventListener('click',ev=>{
  const el=ev.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,id=el.dataset.id;
  if(a==='tab'){const t=el.dataset.t;if(t==='map')A.mapFly=true;A.tab=t;closeSheetA();qaScr.scrollTop=0;renderA()}
  else if(a==='today')flyToToday(true);
  else if(a==='profile'||a==='team'||a==='clients'||a==='settings'||a==='appearance')openSheetA({type:a});
  else if(a==='addp'){const n=$('#qpName').value.trim();if(!n)return $('#qpName').focus();const r=$('#qpRole').value;S.team.push({id:uid(),name:n,role:r,ini:initialsOf(n),h:Math.floor(Math.random()*360),wk:0,xp:0,phone:$('#qpPhone').value.trim()});renderSheetA();renderA(true);toast(appA,`${n} joined the guild`)}
  else if(a==='delp'){const p=person(id);if(!p||id==='me')return;if(el.dataset.sure!=='1'){el.dataset.sure='1';el.classList.add('ok');el.innerHTML=ic('check');el.title='Tap again to remove';return}
    S.team=S.team.filter(t=>t.id!==id);S.shoots.forEach(s=>s.crew=s.crew.filter(c=>c!==id));S.edits.forEach(e=>{if(e.editor===id)e.editor='me'});renderSheetA();renderA(true);toast(appA,`${p.name} removed`)}
  else if(a==='addc'){const n=$('#qcName').value.trim();if(!n)return $('#qcName').focus();if(!allClients().some(c=>c.name.toLowerCase()===n.toLowerCase()))S.clients.push({name:n,phone:$('#qcPhone').value.trim()});renderSheetA();toast(appA,`${n} added`)}
  else if(a==='delc'){if(el.dataset.sure!=='1'){el.dataset.sure='1';el.classList.add('ok');el.innerHTML=ic('check');return}S.clients=S.clients.filter(c=>c.name!==el.dataset.n);renderSheetA()}
  else if(a==='close')closeSheetA();
  else if(a==='cap')openSheetA({type:'cap'});
  else if(a==='shoot')openSheetA({type:'shoot',id});
  else if(a==='edit')openSheetA({type:'edit',id});
  else if(a==='sugg'){const ta=$('#capA');ta.value=el.dataset.t;A.parsed=parse(ta.value);capOutA()}
  else if(a==='mic')simulateVoice($('#capA'),el);
  else if(a==='save'&&A.parsed&&A.parsed.date){const r=A.parsed;saveParsed(r);closeSheetA();A.tab=r.kind==='edit'?'missions':'map';A.mapFly=true;renderA();gainXP(30,r.kind==='edit'?'Mission accepted':'Quest accepted')}
  else if(a==='daily'){const q=S.dailies[+el.dataset.i];q.d=!q.d;if(q.d)gainXP(q.xp,'Daily quest');else S.xp-=q.xp;renderA(true)}
  else if(a==='fix'){const e=findItem(id),f=e.fixes[+el.dataset.i];f.d=!f.d;if(f.d){gainXP(5,leftFix(e)?'Hit! '+leftFix(e)+' HP left':'Boss down!');if(!leftFix(e))confetti($('#qaFx'))}else S.xp-=5;renderA(true)}
  else if(a==='addfix'){const inp=$('#qaFixIn'),v=inp.value.trim();if(!v)return inp.focus();const e=findItem(id);e.fixes.push({t:v,d:false});if(e.stage<4)e.stage=4;renderA(true);toast(appA,'Boss healed +1 HP');$('#qaFixIn')?.focus()}
  else if(a==='stage'){const e=findItem(id);if(e.stage<4){e.stage++;gainXP(10,'Stage cleared');renderA(true)}}
  else if(a==='deliver'){const e=findItem(id);e.stage=5;const early=daysFrom(e.due)>=0;closeSheetA();renderA(true);gainXP(early?100:40,early?'Delivered on time':'Delivered');confetti($('#qaFx'))}
  else if(a==='collect'){const x=findItem(id),amt=x.fee-x.paid;x.paid=x.fee;closeSheetA();renderA(true);gainXP(Math.max(1,Math.round(amt/1000)),`${inr(amt)} collected`);confetti($('#qaFx'))}
});

/* ---------- profile, team, clients ---------- */
const me=()=>S.team.find(t=>t.id==='me')||S.team[0];
const initialsOf=n=>n.replace(/&/g,' ').split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase()||'?';
function ensureExtras(){if(!S.clients)S.clients=[];if(!S.profile)S.profile={since:new Date(T0.getTime()-30*DAY)}}
function allClients(){ensureExtras();const m=new Map();
  [...S.shoots.map(s=>s.client),...S.edits.map(e=>e.client)].forEach(n=>{const k=n.toLowerCase();m.set(k,{name:n,phone:(m.get(k)||{}).phone||'',jobs:((m.get(k)||{}).jobs||0)+1,manual:false})});
  S.clients.forEach(c=>{const k=c.name.toLowerCase();if(m.has(k)){const x=m.get(k);x.phone=x.phone||c.phone}else m.set(k,{name:c.name,phone:c.phone,jobs:0,manual:true})});
  return [...m.values()].sort((a,b)=>a.name.localeCompare(b.name))}
function profileA(){
  ensureExtras();const p=me(),since=S.profile.since;
  const shoots=S.shoots.filter(s=>s.crew.includes('me')&&s.date<new Date()&&s.date>=since).length;
  const edits=S.edits.filter(e=>e.editor==='me'&&e.stage===5).length;
  const mine=S.shoots.filter(s=>s.crew.includes('me')&&s.fee),rate=mine.length?Math.round(mine.reduce((a,s)=>a+s.fee,0)/mine.length):0;
  return `<div class="grab"></div>
  <div class="q-prof">
    <label class="q-photo" style="${p.photo?`background-image:url(${p.photo});color:transparent`:''}" aria-label="Change photo">${esc(p.ini)}<span class="cam">${ic('camera')}</span><input type="file" accept="image/*" id="qPhotoIn"></label>
    <input class="q-namein" id="qNameIn" value="${esc(p.name==='You'?'':p.name)}" placeholder="Your name" aria-label="Your name" maxlength="30">
    <span class="q-chip gold">Lv ${lvl(S.xp)} · ${rank(lvl(S.xp))}</span>
  </div>
  <div class="q-stats">
    <div class="q-stat"><b>${shoots}</b><span>Shoots done</span></div>
    <div class="q-stat"><b>${edits}</b><span>Edits delivered</span></div>
    <div class="q-stat"><b>${rate?inrS(rate):'–'}</b><span>Avg. rate</span></div>
  </div>
  <p class="qa-foot" style="text-align:center;margin:-4px 0 16px">Counting since you joined on ${fmtD(since)}</p>
  <button class="q-link" data-a="team"><span class="ico" style="background:var(--q-blue);color:#fff">${ic('users')}</span><span><b>My team</b><span>${S.team.length-1} people you work with</span></span>${ic('chev')}</button>
  <button class="q-link" data-a="clients"><span class="ico" style="background:var(--q-pink);color:#fff">${ic('star')}</span><span><b>My clients</b><span>${allClients().length} clients</span></span>${ic('chev')}</button>
  <button class="q-link" data-a="settings"><span class="ico" style="background:var(--q-gold);color:var(--q-ink)">${ic('gear')}</span><span><b>Settings</b><span>Appearance and data</span></span>${ic('chev')}</button>`;
}
const ROLES=['Second shooter','Assistant','Photo editor','Video editor','Videographer'];
function teamA(){
  return `<div class="grab"></div><button class="q-back" data-a="profile">${ic('chevl')}Profile</button>
  <div class="qa-sh"><div class="qa-k">My guild</div><div class="qa-title">My team</div></div>
  ${S.team.filter(t=>t.id!=='me').map(t=>`<div class="q-person"><span class="av" style="--h:${t.h}">${esc(t.ini)}</span><span style="min-width:0"><b>${esc(t.name)}</b><span>${esc(t.role)}${t.phone?' · '+esc(t.phone):''}</span></span><button class="q-x" data-a="delp" data-id="${t.id}" aria-label="Remove ${esc(t.name)}">${ic('x')}</button></div>`).join('')||'<p class="qa-foot">No one yet. Add the people you shoot and edit with.</p>'}
  <div class="q-add"><div class="qa-k">Add someone</div>
    <input id="qpName" placeholder="Name" autocomplete="off" maxlength="30">
    <div class="two"><select id="qpRole" aria-label="Role">${ROLES.map(r=>`<option>${r}</option>`).join('')}</select><input id="qpPhone" placeholder="Phone" inputmode="tel" autocomplete="off"></div>
    <button class="q-btn green" data-a="addp">${ic('plus')}Add to team</button></div>`;
}
function clientsA(){
  const list=allClients();
  return `<div class="grab"></div><button class="q-back" data-a="profile">${ic('chevl')}Profile</button>
  <div class="qa-sh"><div class="qa-k">${list.length} clients</div><div class="qa-title">My clients</div></div>
  ${list.map(c=>`<div class="q-person"><span class="av" style="--h:${(c.name.length*47)%360}">${esc(initialsOf(c.name))}</span><span style="min-width:0"><b>${esc(c.name)}</b><span>${c.jobs?`${c.jobs} job${c.jobs>1?'s':''}`:'No jobs yet'}${c.phone?' · '+esc(c.phone):''}</span></span>${c.manual?`<button class="q-x" data-a="delc" data-n="${esc(c.name)}" aria-label="Remove ${esc(c.name)}">${ic('x')}</button>`:'<span></span>'}</div>`).join('')}
  <div class="q-add"><div class="qa-k">Add a client</div>
    <div class="two"><input id="qcName" placeholder="Name" autocomplete="off" maxlength="40"><input id="qcPhone" placeholder="Phone" inputmode="tel" autocomplete="off"></div>
    <button class="q-btn green" data-a="addc">${ic('plus')}Add client</button></div>`;
}
appA.addEventListener('change',e=>{
  if(e.target.id==='qPhotoIn'&&e.target.files[0]){const f=e.target.files[0],rd=new FileReader();
    rd.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas'),s=240,k=Math.max(s/img.width,s/img.height);c.width=c.height=s;const x=c.getContext('2d');x.drawImage(img,(s-img.width*k)/2,(s-img.height*k)/2,img.width*k,img.height*k);
      me().photo=c.toDataURL('image/jpeg',.82);renderSheetA();renderA(true);save();toast(appA,'Photo updated')};img.src=rd.result};rd.readAsDataURL(f)}
});
appA.addEventListener('input',e=>{if(e.target.id==='qNameIn'){const p=me(),v=e.target.value.trim();p.name=v||'You';p.ini=v?initialsOf(v):'YO';const av=$('.qh-me',appA);if(av&&!p.photo)av.textContent=p.ini}});
