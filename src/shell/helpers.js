(()=>{
/* ---------- helpers ---------- */
const $=(s,r=document)=>r.querySelector(s);
const DAY=864e5;
const T0=(()=>{const t=new Date();t.setHours(0,0,0,0);return t})();
const dAt=(n,h=0,m=0)=>{const x=new Date(T0.getFullYear(),T0.getMonth(),T0.getDate()+n);x.setHours(h,m,0,0);return x};
const sameDay=(a,b)=>a&&b&&a.getFullYear()===b.getFullYear()&&a.getMonth()===b.getMonth()&&a.getDate()===b.getDate();
const daysFrom=x=>{const y=new Date(x);y.setHours(0,0,0,0);return Math.round((y-T0)/DAY)};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WD=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const WDL=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const fmtD=x=>`${WD[x.getDay()]}, ${x.getDate()} ${MON[x.getMonth()]}`;
const fmtT=x=>{let h=x.getHours(),m=x.getMinutes();const ap=h>=12?'PM':'AM';h=h%12||12;return `${h}${m?':'+String(m).padStart(2,'0'):''} ${ap}`};
const rel=x=>{const n=daysFrom(x);return n===0?'Today':n===1?'Tomorrow':n===-1?'Yesterday':n>0?`In ${n} days`:`${-n} days ago`};
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const inrS=n=>n>=1e5?'₹'+(Math.round(n/1e4)/10)+'L':n>=1000?'₹'+Math.round(n/1000)+'k':'₹'+n;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const capFirst=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;

const IC={
home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/>',
film:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M7.5 4v16M16.5 4v16M3 9h4.5M3 15h4.5M16.5 9H21M16.5 15H21"/>',
wallet:'<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18"/><circle cx="16.5" cy="15" r="1.2"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3a6.3 6.3 0 0 1 3.5 5.7"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
chev:'<path d="M9 5l7 7-7 7"/>',
chevl:'<path d="M15 5l-7 7 7 7"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
flame:'<path d="M12 2.5c1.2 3.6 6 5.8 6 11a6 6 0 0 1-12 0c0-3 1.7-4.6 3-6 .3 1.9 1.1 3 2.3 3.5 0-3.3.4-5.8.7-8.5z"/>',
coin:'<circle cx="12" cy="12" r="9"/><path d="M8.5 8h7M8.5 11h7M11 8c3.2 0 3.2 6-1.8 6l4.8 3.5"/>',
map:'<path d="M9 4L3 6.5v13.5L9 17.5l6 2.5 6-2.5V4l-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
alert:'<path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.4v.2"/>',
chest:'<path d="M3 10a6 6 0 0 1 6-6h6a6 6 0 0 1 6 6v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 11h18"/><rect x="10" y="9" width="4" height="5" rx="1"/>',
trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3.2 3.2 0 0 0 3.8 4.2M16 6h3.5a3.2 3.2 0 0 1-3.8 4.2M12 13v4M8 20.5h8M9.5 17h5"/>',
sword:'<path d="M14 4h6v6L9 21l-6-6z"/><path d="M5.5 18.5L3 21M7 12l5 5"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
bolt:'<path d="M13 2.5L4.5 13.5H12l-1 8 8.5-11H12z"/>',
shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- demo data (example only) ---------- */
const STAGES=['Waiting for files','Culling','Editing','Client review','Corrections','Delivered'];
let S;
function seed(){
  S={
    xp:2340, streak:6,
    team:[
      {id:'me',name:'You',role:'Lead photographer',ini:'YO',h:38,wk:340,xp:2340},
      {id:'ar',name:'Arjun',role:'Second shooter',ini:'AR',h:205,wk:410,xp:1720},
      {id:'mr',name:'Meera',role:'Assistant',ini:'ME',h:330,wk:260,xp:980},
      {id:'dv',name:'Dev',role:'Video editor',ini:'DV',h:150,wk:380,xp:1450},
      {id:'pr',name:'Priya',role:'Photo editor',ini:'PR',h:265,wk:190,xp:760},
    ],
    shoots:[
      {id:'s1',client:'Ananya & Rohan',type:'Wedding',date:dAt(2,6,0),place:'Lakeview Resort',fee:85000,paid:25000,crew:['me','ar','mr'],note:'Haldi at 6 AM, pheras at 7 PM. Drone allowed after 4 PM.'},
      {id:'s2',client:'Sneha Rao',type:'Maternity',date:dAt(4,16,30),place:'City Botanical Garden',fee:15000,paid:15000,crew:['me'],note:'Golden hour. She is bringing two outfits.'},
      {id:'s3',client:'Kapoor family',type:'Engagement',date:dAt(4,19,0),place:'The Grand Banquet',fee:45000,paid:10000,crew:['ar','mr'],note:'Stage lights are warm, carry the gels.'},
      {id:'s4',client:'Divya & Karthik',type:'Pre-wedding',date:dAt(9,5,0),place:'Hilltop Sunrise Point',fee:30000,paid:10000,crew:['me','mr'],note:'Leave at 3:30 AM.'},
      {id:'s5',client:'Zara turns 1',type:'Birthday',date:dAt(12,17,0),place:'Bloom Cafe',fee:20000,paid:0,crew:['ar'],note:''},
      {id:'s6',client:'Riya & Kabir',type:'Wedding',date:dAt(-10,8,0),place:'Sunset Lawns',fee:120000,paid:80000,crew:['me','ar','mr'],note:''},
      {id:'s7',client:'Mehta family',type:'Wedding',date:dAt(-21,9,0),place:'Royal Orchid Hall',fee:150000,paid:150000,crew:['me','ar'],note:''},
    ],
    edits:[
      {id:'e1',title:'Wedding album',client:'Mehta family',src:'Your shoot',count:'320 photos',due:dAt(6,20),stage:4,fee:0,paid:0,editor:'me',fixes:[
        {t:'Brighten haldi shots, pages 3–6',d:true},{t:'Remove uncle in background, #212',d:true},{t:'Swap cover to couple on the stairs',d:true},{t:'Warmer skin tones in reception set',d:true},{t:'Add family group photo on page 14',d:true},{t:'Crop ring close-up tighter',d:false},{t:'Match colours across pages 18–20',d:false},{t:'Replace blurry varmala shot',d:false},{t:'Add couple names on title page',d:false},{t:'Fix horizon tilt, page 22',d:false},{t:'Lighten mehendi hands close-up',d:false},{t:'Send low-res preview on WhatsApp',d:false}]},
      {id:'e3',title:'Colour grade',client:'Studio Lumen',src:'Sharma reception',count:'450 photos',due:dAt(1,18),stage:3,fee:6000,paid:0,editor:'me',fixes:[{t:'Softer, filmic look like their sample',d:true},{t:'Skip duplicates in the stage set',d:false}]},
      {id:'e2',title:'Highlight film, 4 min',client:'Riya & Kabir',src:'Your shoot',count:'4 min film',due:dAt(3,23),stage:2,fee:0,paid:0,editor:'dv',fixes:[]},
      {id:'e4',title:'Teaser reel, 60 s',client:'Ananya & Rohan',src:'Your shoot',count:'60 s reel',due:dAt(5,12),stage:0,fee:0,paid:0,editor:'dv',fixes:[]},
      {id:'e5',title:'Newborn set',client:'Pooja Nair',src:'Your shoot',count:'40 photos',due:dAt(-2,18),stage:5,fee:0,paid:0,editor:'pr',fixes:[{t:'Remove the scratch on the crib',d:true}]},
    ],
    dailies:[
      {t:'Cut 1 minute of the Riya & Kabir film',xp:15,d:false},
      {t:'Back up Mehta raw files to the drive',xp:10,d:false},
      {t:'Chase one pending payment',xp:10,d:true},
    ],
    badges:[
      {n:'Never late',d:'5 deliveries on time',ic:'shield',got:true},
      {n:'Early bird',d:'A shoot before 6 AM',ic:'sun',got:true},
      {n:'Quick draw',d:'10 bookings logged within an hour',ic:'bolt',got:true},
      {n:'Clean ledger',d:'Every payment collected in a month',ic:'coin',got:false},
      {n:'Season grinder',d:'10 shoots in 30 days',ic:'camera',got:false},
      {n:'Boss slayer',d:'50 corrections cleared',ic:'sword',got:false},
    ],
  };
}
seed();
/* A real install starts empty: just you, no demo shoots. Badges start locked. */
function freshStore(){
  const badges=S.badges.map(b=>({...b,got:false}));
  S={xp:0,streak:0,
    team:[{id:'me',name:'You',role:'',ini:'YO',h:38,wk:0,xp:0}],
    shoots:[],edits:[],payments:[],clients:[],profile:null,badges,
    dailies:[
      {t:'Back up today\'s cards to the drive',xp:10,d:false},
      {t:'Reply to one client message',xp:10,d:false},
      {t:'Chase one pending payment',xp:10,d:false},
    ]};
}
const uid=()=>'x'+Math.random().toString(36).slice(2,8);
const person=id=>S.team.find(t=>t.id===id);
const upcoming=()=>S.shoots.filter(s=>s.date>=T0).sort((a,b)=>a.date-b.date);
const activeEdits=()=>S.edits.filter(e=>e.stage<5).sort((a,b)=>a.due-b.due);
const leftFix=e=>e.fixes.filter(f=>!f.d).length;
const clashesOn=(date,except)=>S.shoots.filter(s=>s.id!==except&&sameDay(s.date,date));
const moneyItems=()=>[
  ...S.shoots.map(s=>({id:s.id,kind:'shoot',client:s.client,label:s.type,date:s.date,fee:s.fee,paid:s.paid})),
  ...S.edits.filter(e=>e.fee).map(e=>({id:e.id,kind:'edit',client:e.client,label:e.title,date:e.due,fee:e.fee,paid:e.paid}))];
const findItem=id=>S.shoots.find(s=>s.id===id)||S.edits.find(e=>e.id===id);
const avs=ids=>`<span class="avs">${ids.map(id=>{const p=person(id);return p?`<span class="av" style="--h:${p.h}" title="${esc(p.name)}">${p.ini}</span>`:''}).join('')}</span>`;
const dueShort=d=>{const n=daysFrom(d);return n<0?'Overdue':n===0?'Today':n===1?'Tomorrow':`${n} days`};
const dueCls=d=>{const n=daysFrom(d);return n<=1?'red':n<=3?'orange':''};
const countdown=d=>{const ms=d-Date.now();if(ms<=0)return 'Now';const dd=Math.floor(ms/DAY),h=Math.floor(ms%DAY/36e5),m=Math.floor(ms%36e5/6e4);return dd>0?`${dd}d ${h}h`:`${h}h ${m}m`};

/* ---------- quick-add parser (shared by A and B) ---------- */
const MONTHS=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const TYPE_RE='pre-?wedding|wedding|engagement|maternity|newborn|birthday|reception|haldi|portrait|corporate|event|baby shower';
function parse(text){
  if(!text||!text.trim())return null;
  const t=text, lower=t.toLowerCase();
  const r={kind:'shoot',type:null,client:null,date:null,hasTime:false,place:null,fee:null,adv:null,count:null};
  if((/^\s*edit/i.test(t)||/\b(edit|editing|grade|grading|retouch|album)\b/i.test(t))&&!/\bshoot\b/i.test(t))r.kind='edit';
  let m=t.match(new RegExp(`\\b(${TYPE_RE})\\b`,'i'));
  if(m)r.type=capFirst(m[1].toLowerCase().replace(/^prewedding$/,'pre-wedding'));
  m=t.match(new RegExp(`yes to\\s+(.+?)(?:'s)?\\s+(?:${TYPE_RE}|shoot)\\b`,'i'))
    ||t.match(/\bfor\s+([A-Za-z][\w&' ]*?)(?=\s+(?:by|on|at|tomorrow|today|next|this)\b|\s*,|\.|$)/i)
    ||t.match(new RegExp(`^\\s*([A-Za-z]+(?:\\s+(?:&|and)\\s+[A-Za-z]+)?)\\s+(?:${TYPE_RE}|shoot)\\b`,'i'));
  if(m)r.client=m[1].trim().replace(/^(the|a)\s+/i,'').split(' ').map(capFirst).join(' ');
  let d=null;
  if(/\btoday\b|\btonight\b/.test(lower))d=dAt(0);
  else if(/\btomorrow\b|\btmrw\b/.test(lower))d=dAt(1);
  else if((m=lower.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s*(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/))||(m=lower.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\s+(\d{1,2})\b/))){
    const day=+(/\d/.test(m[1])?m[1]:m[2]), mon=MONTHS.indexOf(/\d/.test(m[1])?m[2]:m[1]);
    let x=new Date(T0.getFullYear(),mon,day); if(x<T0)x=new Date(T0.getFullYear()+1,mon,day); d=x;
  } else if((m=lower.match(/\b(sunday|monday|tuesday|wednesday|thursday|friday|saturday|sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat)\b/))){
    const wd=['sun','mon','tue','wed','thu','fri','sat'].indexOf(m[1].slice(0,3));
    d=dAt(((wd-T0.getDay()+7)%7)||7);
  }
  if(d&&(m=lower.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/))){let h=+m[1]%12;if(m[3]==='pm')h+=12;d.setHours(h,+(m[2]||0));r.hasTime=true}
  r.date=d;
  const re=/(₹|rs\.?\s*|inr\s*)?(\d[\d,]*(?:\.\d+)?)\s*(k|lakhs?|l)?\b(\s*(?:advance|adv|paid|received|token))?/gi; let am; const amts=[];
  while((am=re.exec(t))){
    const raw=parseFloat(am[2].replace(/,/g,''));
    const v=raw*(am[3]?(/^k/i.test(am[3])?1e3:1e5):1);
    const after=t.slice(re.lastIndex,re.lastIndex+9).toLowerCase();
    if(/^\s*(photos?|pics?|images?|min|sec|am|pm|st|nd|rd|th)\b/.test(after))continue;
    if(!am[1]&&!am[3]&&v<1000)continue;
    amts.push({v,adv:!!am[4]});
  }
  r.adv=(amts.find(a=>a.adv)||{}).v||null;
  r.fee=(amts.find(a=>!a.adv)||{}).v||null;
  m=t.match(/\bat\s+([A-Za-z][\w'&\- ]*?)(?=\s*,|\s+on\b|\s+for\b|\s+by\b|\s+from\b|\s+\d|\.|$)/i);
  if(m)r.place=m[1].trim().split(' ').map(capFirst).join(' ');
  m=t.match(/(\d+)\s*(photos|pics|images)/i); if(m)r.count=`${m[1]} photos`;
  return r;
}
function suggestions(){
  const c=S.shoots.find(s=>s.id==='s2')?.date||dAt(4);
  return [
    `Yes to Kavya wedding on ${c.getDate()} ${MON[c.getMonth()]} at Grand Banquet, 60k, 20k advance`,
    `Edit 200 photos for Studio Lumen by Friday, 5k`,
    `Priya maternity shoot tomorrow 5pm at Lake Park, 12k`,
  ];
}
function saveParsed(r){
  if(r.kind==='edit'){
    const e={id:uid(),title:r.count?`Edit, ${r.count}`:'Edit job',client:r.client||'New client',src:'Freelance edit',count:r.count||'',due:r.date,stage:1,fee:r.fee||0,paid:r.adv||0,editor:'me',fixes:[]};
    S.edits.push(e); return e;
  }
  const d=r.date; if(!r.hasTime)d.setHours(10,0);
  const s={id:uid(),client:r.client||'New client',type:r.type||'Shoot',date:d,place:r.place||'Venue to confirm',fee:r.fee||0,paid:r.adv||0,crew:['me'],note:''};
  S.shoots.push(s); return s;
}

/* ---------- shared UI utils ---------- */
function toast(app,msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;app.appendChild(el);setTimeout(()=>el.remove(),2700)}
function simulateVoice(ta,btn,onDone){
  if(btn.classList.contains('live'))return;
  btn.classList.add('live'); ta.value=''; ta.placeholder='Listening… (simulated)';
  const text=suggestions()[0]; let i=0;
  setTimeout(function step(){ta.value=text.slice(0,++i);ta.dispatchEvent(new Event('input',{bubbles:true}));if(i<text.length)setTimeout(step,22);else{btn.classList.remove('live');onDone&&onDone()}},700);
}
IC.gear='<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M21.2 12h-2.4M5.2 12H2.8M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7M18.5 18.5l-1.7-1.7M7.2 7.2 5.5 5.5"/>';
