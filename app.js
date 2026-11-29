const sb=supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>`<svg class="i"><use href="#${n}"/></svg>`;
const PW=p=>p+'##urat26';
const EM=u=>'uratul+'+u.trim().toLowerCase().replace(/[^a-z0-9._-]/g,'')+'@gmail.com';
const MON=['ian','feb','mar','apr','mai','iun','iul','aug','sep','oct','nov','dec'];
const CT={de_sunat:'De sunat',sunat:'Sunat',confirmat:'Confirmat',refuzat:'Refuzat'};
const K={houses:'id',days:'day',visits:'id',expenses:'id'};
const TABS=[['home','Acasă','home'],['day','Ziua','cal'],['map','Harta','map'],['houses','Case','houses'],['money','Bani','coin'],['team','Echipa','users']];
const LOGO=`<svg viewBox="0 0 48 48"><rect width="48" height="48" rx="13" fill="#1d5c47"/><polygon fill="#e8bd5a" points="44,24 31.4,27.1 38.1,38.1 27.1,31.4 24,44 20.9,31.4 9.9,38.1 16.6,27.1 4,24 16.6,20.9 9.9,9.9 20.9,16.6 24,4 27.1,16.6 38.1,9.9 31.4,20.9" transform="translate(6.5 6.5) scale(.73)"/></svg>`;
const ILL={
house:`<svg viewBox="0 0 160 120"><path d="M20 110h120" stroke="#e1e6e3" stroke-width="3" stroke-linecap="round"/><path d="M40 108V62l40-30 40 30v46z" fill="#eaf4ef" stroke="#1d5c47" stroke-width="3" stroke-linejoin="round"/><rect x="68" y="76" width="24" height="32" rx="4" fill="#fff" stroke="#1d5c47" stroke-width="3"/><circle cx="87" cy="93" r="1.8" fill="#1d5c47"/><polygon fill="#d9a43a" points="80,6 83,15 92,15 85,21 88,30 80,24 72,30 75,21 68,15 77,15"/></svg>`,
tree:`<svg viewBox="0 0 160 120"><path d="M20 110h120" stroke="#e1e6e3" stroke-width="3" stroke-linecap="round"/><rect x="74" y="96" width="12" height="14" rx="2" fill="#8a5a3a"/><path d="M80 26l30 32H50z" fill="#2f8a5b"/><path d="M80 44l38 36H42z" fill="#247a4e"/><path d="M80 62l46 36H34z" fill="#1d5c47"/><polygon fill="#e8bd5a" points="80,4 83,13 92,13 85,19 88,28 80,22 72,28 75,19 68,13 77,13"/><circle cx="66" cy="78" r="4" fill="#c4372c"/><circle cx="94" cy="66" r="4" fill="#e8bd5a"/><circle cx="82" cy="90" r="4" fill="#fff"/><circle cx="62" cy="56" r="3" fill="#fff"/></svg>`,
bell:`<svg viewBox="0 0 160 120"><path d="M20 110h120" stroke="#e1e6e3" stroke-width="3" stroke-linecap="round"/><circle cx="80" cy="14" r="5" fill="#b57d1a"/><path d="M80 20c-22 0-34 16-34 38 0 14-6 20-12 28h92c-6-8-12-14-12-28 0-22-12-38-34-38z" fill="#d9a43a"/><path d="M62 40c-6 6-9 14-9 24" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="80" cy="95" r="8" fill="#b57d1a"/><path d="M52 30c10-10 22-6 24 4-10 4-20 4-24-4z" fill="#2f8a5b"/><path d="M108 30c-10-10-22-6-24 4 10 4 20 4 24-4z" fill="#1d5c47"/><circle cx="80" cy="33" r="4" fill="#c4372c"/></svg>`,
coin:`<svg viewBox="0 0 160 120"><path d="M20 110h120" stroke="#e1e6e3" stroke-width="3" stroke-linecap="round"/><ellipse cx="80" cy="100" rx="38" ry="9" fill="#c9922e"/><rect x="42" y="84" width="76" height="16" fill="#d9a43a"/><ellipse cx="80" cy="84" rx="38" ry="9" fill="#e8bd5a"/><ellipse cx="80" cy="70" rx="38" ry="9" fill="#d9a43a"/><rect x="42" y="56" width="76" height="14" fill="#d9a43a"/><ellipse cx="80" cy="56" rx="38" ry="9" fill="#e8bd5a"/><ellipse cx="80" cy="56" rx="26" ry="5.5" fill="none" stroke="#c9922e" stroke-width="2"/></svg>`};
const ART=ILL.house;
const BAND='<svg class="band"><rect width="100%" height="100%" fill="url(#fp)"/></svg>';
const S={me:null,uid:null,profiles:[],houses:[],days:[],visits:[],expenses:[],tab:'home',day:null,year:null,q:'',f:'',group:'time',off:!navigator.onLine};
let OB=JSON.parse(localStorage.ob||'[]'),busy=false;

/* utilitare */
const today=()=>new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
const seas=d=>{const x=new Date(d+'T12:00');return x.getMonth()<6?x.getFullYear()-1:x.getFullYear()};
const dl=d=>{const x=new Date(d+'T12:00');return x.getDate()+' '+MON[x.getMonth()]};
const hm=t=>t?t.slice(0,5):'';
const fmt=(n,c)=>(+n||0).toLocaleString('ro-RO',{maximumFractionDigits:2})+' '+(c||'MDL');
const sumBy=(a,fa,fc)=>{const o={};a.forEach(x=>{const v=+fa(x)||0;if(v){const c=fc(x)||'MDL';o[c]=(o[c]||0)+v}});return o};
const mny=o=>Object.keys(o).length?Object.entries(o).map(([c,v])=>fmt(v,c)).join(' + '):'0';
const uid=()=>crypto.randomUUID();
const H=id=>S.houses.find(h=>h.id==id)||{};
const toast=m=>{const t=$('#toast');t.textContent=m;t.className='show';setTimeout(()=>t.className='',2800)};
const dist=(a,b)=>{const r=x=>x*Math.PI/180,R=6371e3,dp=r(b.lat-a.lat),dg=r(b.lng-a.lng);const q=Math.sin(dp/2)**2+Math.cos(r(a.lat))*Math.cos(r(b.lat))*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(q))};
const fd=m=>m<1000?Math.max(10,Math.round(m/10)*10)+' m':(m/1000).toFixed(1)+' km';
const hasC=h=>h.lat!=null&&h.lng!=null;
const intl=p=>{let d=(p||'').replace(/\D/g,'');if(/^0\d{8}$/.test(d))d='373'+d.slice(1);return d};
const soc=(v,b)=>/^https?:/.test(v)?v:'https://'+b+v.replace(/^@/,'');
const mapUrl=h=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(hasC(h)?h.lat+','+h.lng:h.address||h.name);
const add=(t,m)=>{const[h,i]=t.split(':').map(Number),x=(h*60+i+m+1440)%1440;return String(x/60|0).padStart(2,'0')+':'+String(x%60).padStart(2,'0')};
const parseMap=s=>{const m=(s||'').match(/@(-?\d+\.\d+),(-?\d+\.\d+)/)||(s||'').match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/)||(s||'').match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);return m?[+m[1],+m[2]]:null};
const ydays=()=>S.days.filter(d=>seas(d.day)==S.year).sort((a,b)=>a.day<b.day?-1:1);
const yv=()=>S.visits.filter(v=>seas(v.day)==S.year);
const pend=v=>v.status!='done'&&v.status!='skipped';
const tk=v=>v.time||'99:99';

/* date: scriere locală + coadă offline */
function local(t,op,row){const a=S[t],k=K[t],i=a.findIndex(x=>x[k]==row[k]);
 if(op=='del'){if(i>=0)a.splice(i,1);if(t=='houses')S.visits=S.visits.filter(v=>v.house_id!=row.id);if(t=='days')S.visits=S.visits.filter(v=>v.day!=row.day)}
 else if(i>=0)Object.assign(a[i],row);else a.push({...row})}
function w(t,op,row){local(t,op,row);OB.push([t,op,row]);localStorage.ob=JSON.stringify(OB);cache();flush()}
function cache(){const{profiles,houses,days,visits,expenses}=S;localStorage.cache=JSON.stringify({profiles,houses,days,visits,expenses})}
async function flush(){if(busy)return;busy=true;
 while(OB.length&&navigator.onLine){const[t,op,row]=OB[0];const q=sb.from(t);
  const{error}=op=='del'?await q.delete().eq(K[t],row[K[t]]):await q.upsert(row);
  if(error&&/fetch|network/i.test(error.message))break;
  if(error)toast(error.message);OB.shift();localStorage.ob=JSON.stringify(OB)}
 busy=false;render()}
async function load(){await flush();
 const r=await Promise.all(['profiles','houses','days','visits','expenses'].map(t=>sb.from(t).select('*')));
 const e=r.find(x=>x.error);if(e)throw e.error;
 [S.profiles,S.houses,S.days,S.visits,S.expenses]=r.map(x=>x.data);cache()}

/* autentificare */
async function login(u,p){u=u.trim().toLowerCase();const email=EM(u);
 let r=await sb.auth.signInWithPassword({email,password:PW(p)});
 if(r.error&&u=='admin'){const{data:ok}=await sb.rpc('has_admin');
  if(!ok){const s=await sb.auth.signUp({email,password:PW(p),options:{data:{full_name:'Administrator'}}});
   if(s.error)return s.error.message;r=await sb.auth.signInWithPassword({email,password:PW(p)})}}
 if(r.error){const m=r.error.message||'';return /confirm/i.test(m)?'Contul nu e confirmat. În Supabase dezactivează Confirm email (Authentication > Providers > Email), apoi șterge utilizatorul din Authentication > Users și încearcă din nou.':/invalid login/i.test(m)?'Utilizator sau parolă greșită.':'Eroare: '+m}
 S.uid=r.data.user.id;await start();return ''}
function loginView(){$('#app').innerHTML=`<div class="login">${BAND}${LOGO.replace('<svg','<svg class="lg"')}<h2>Uratul</h2><p class="sub">Lista, ruta și banii pentru urat și colindat, într-un singur loc.</p>
<form data-a="login"><label>Utilizator</label><input name="u" autocomplete="username" autocapitalize="none" required><label>Parolă</label><input name="p" type="password" autocomplete="current-password" required>
<button class="btn w" style="margin-top:18px">Intră</button><div class="err" id="err"></div><p class="sub" style="text-align:center;margin-top:14px">Prima dată: utilizator admin, parola admin</p></form></div>`}
async function start(){
 try{await load()}catch(e){const c=JSON.parse(localStorage.cache||'null');if(!c){toast('Nu m-am putut conecta. Verifică config.js și internetul.');return loginView()}Object.assign(S,c)}
 S.me=S.profiles.find(p=>p.id==S.uid);
 if(!S.me||!S.me.active){$('#app').innerHTML=`<div class="login">${ART}<h2>Cont în așteptare</h2><p class="sub">Un administrator trebuie să activeze contul tău.</p><button class="btn l" style="margin-top:16px" data-a="logout">Ieși</button></div>`;return}
 S.year=seas(today());const t=today(),ds=ydays();S.day=(ds.find(d=>d.day>=t)||ds[ds.length-1]||{}).day||null;
 sb.channel('r').on('postgres_changes',{event:'*',schema:'public'},()=>{clearTimeout(window.rt);window.rt=setTimeout(async()=>{if(!OB.length){await load();render()}},500)}).subscribe();
 render()}

/* componente */
const head=()=>`<header><div class="brand">${LOGO}<b>Uratul</b></div><div class="hr">${OB.length?`<span class="pill w">${OB.length} de trimis</span>`:S.off?'<span class="pill w">Offline</span>':''}<select data-c="year">${[...new Set([...S.days.map(d=>seas(d.day)),seas(today())])].sort().map(y=>`<option value="${y}" ${y==S.year?'selected':''}>${y}/${String(y+1).slice(2)}</option>`).join('')}</select></div></header>`;
const nav=()=>`<nav class="nav">${TABS.map(t=>`<button data-a="tab" data-v="${t[0]}" class="${S.tab==t[0]?'on':''}">${ic(t[2])}${t[1]}</button>`).join('')}</nav>`;
const empty=(t,b,k='house')=>`<div class="empty">${ILL[k]}<p>${t}</p>${b||''}</div>`;
function links(h,vid){const p=(h.phone||'').replace(/[^\d+]/g,'');
 return `<div class="lk">${p?`<a class="b" href="tel:${p}">${ic('phone')}Sună</a>`:''}${h.phone?`<button class="b" data-a="msg" data-id="${h.id}" data-v="${vid||''}">${ic('msg')}Mesaj</button>`:''}${h.instagram?`<a class="b" target="_blank" href="${soc(h.instagram,'instagram.com/')}">${ic('ig')}Instagram</a>`:''}${h.facebook?`<a class="b" target="_blank" href="${soc(h.facebook,'facebook.com/')}">${ic('fb')}Facebook</a>`:''}<a class="b" target="_blank" href="${mapUrl(h)}">${ic('pin')}Harta</a></div>`}
function zones(vs){const z={},c=[];vs.forEach(v=>{const h=H(v.house_id);if(!hasC(h)){z[v.id]=0;return}let k=c.findIndex(p=>dist(p,h)<1200);if(k<0){c.push(h);k=c.length-1}z[v.id]=k+1});return z}
function route(vs){const p=vs.map(v=>H(v.house_id)).map(h=>hasC(h)?h.lat+','+h.lng:h.address).filter(Boolean).slice(0,10);if(!p.length)return'';
 return 'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(p[p.length-1])+(p.length>1?'&waypoints='+p.slice(0,-1).map(encodeURIComponent).join('%7C'):'')}

/* pagini */
function houseList(){const q=S.q.toLowerCase(),L=S.houses.filter(h=>(!S.f||h.contact==S.f)&&(!q||[h.name,h.address,h.phone,h.notes].join(' ').toLowerCase().includes(q))).sort((a,b)=>a.name.localeCompare(b.name));
 if(!L.length)return empty('Nicio casă încă. Adaugă prima cu butonul de mai sus.','','bell');
 return L.map(h=>{const vs=S.visits.filter(v=>v.house_id==h.id&&seas(v.day)==S.year);return `<div class="card"><div class="row sp"><b>${esc(h.name)}</b><span class="pill ${h.contact=='confirmat'?'g':h.contact=='refuzat'?'r':h.contact=='sunat'?'w':''}">${CT[h.contact]||'De sunat'}</span></div><div class="sub">${esc(h.address||'fără adresă')}${hasC(h)?' · pin exact':''}</div>
 <div class="row" style="margin-top:6px">${h.est_amount?`<span class="pill">estimat ${fmt(h.est_amount,h.est_currency)}</span>`:''}${h.last_amount?`<span class="pill">anul trecut ${fmt(h.last_amount,h.est_currency)}</span>`:''}${vs.map(v=>`<span class="pill ${v.status=='done'?'g':'w'}">${dl(v.day)}${v.time?' '+hm(v.time):''}</span>`).join('')}</div>${h.notes?`<div class="sub" style="margin-top:6px">${esc(h.notes)}</div>`:''}${links(h)}
 <button class="b" data-a="hform" data-id="${h.id}">${ic('edit')}Modifică</button></div>`}).join('')}
function housesV(){return `<div class="row sp"><h2 style="margin:0">Case (${S.houses.length})</h2><button class="btn" data-a="hform">${ic('plus')}Casă nouă</button></div>
 <input id="q" placeholder="Caută nume, adresă, telefon" value="${esc(S.q)}" style="margin:14px 0 10px"><div class="chips"><button class="b ${S.f?'':'on'}" data-a="filt" data-v="">Toate</button>${Object.entries(CT).map(([k,v])=>`<button class="b ${S.f==k?'on':''}" data-a="filt" data-v="${k}">${v}</button>`).join('')}</div><div id="list">${houseList()}</div>`}

function money(){const V=yv(),dn=V.filter(v=>v.status=='done'),ex=S.expenses.filter(e=>!e.day||seas(e.day)==S.year),rec=sumBy(dn,v=>v.amount,v=>v.currency),xs=sumBy(ex,e=>e.amount,e=>e.currency);
 const cs=[...new Set([...Object.keys(rec),...Object.keys(xs)])],profit={};cs.forEach(c=>profit[c]=(rec[c]||0)-(xs[c]||0));
 return `<h2>Bani</h2><div class="grid"><div class="stat g"><span>Primit</span><b style="font-size:17px">${mny(rec)}</b></div><div class="stat r"><span>Cheltuieli</span><b style="font-size:17px">${mny(xs)}</b></div><div class="stat" style="grid-column:span 2"><span>Profit (fiecare valută separat, fără conversie)</span><b style="font-size:19px">${mny(profit)}</b></div></div>
 <h3>Pe zile</h3>${ydays().map(d=>{const t=S.visits.filter(v=>v.day==d.day&&v.status=='done'),s=sumBy(t,v=>v.amount,v=>v.currency),n=(d.team||[]).length;return `<div class="card"><div class="row sp"><b>${esc(d.label||dl(d.day))}</b><span class="sub">${dl(d.day)} · ${t.length} case</span></div><div>${mny(s)}</div>${n?`<div class="sub" style="margin-top:4px">Pe cap (${n} persoane): ${mny(Object.fromEntries(Object.entries(s).map(([c,v])=>[c,v/n])))}</div>`:''}</div>`}).join('')||empty('Banii apar aici după prima vizită.','','coin')}
 <h3>Cheltuieli</h3>${ex.map(e=>`<div class="card"><div class="row sp"><span>${esc(e.label)}${e.day?` <span class="sub">${dl(e.day)}</span>`:''}</span><span><b>${fmt(e.amount,e.currency)}</b> <button class="b rd" data-a="xdel" data-id="${e.id}">${ic('x')}</button></span></div></div>`).join('')}
 <form data-a="xadd" class="card"><div class="two"><div><label>Pentru ce</label><input name="label" placeholder="Transport, costume" required></div><div><label>Suma</label><input name="amount" type="number" step="any" required></div><div><label>Valuta</label><input name="cur" list="curs" value="MDL"></div><div><label>Ziua</label><select name="day" style="width:100%"><option value="">General</option>${ydays().map(d=>`<option value="${d.day}">${dl(d.day)}</option>`).join('')}</select></div></div><button class="btn w" style="margin-top:14px">Adaugă cheltuială</button></form>`}

function team(){const a=S.me.role=='admin';
 return `<h2>Echipa</h2><div class="card"><b>${esc(S.me.full_name||S.me.username)}</b><div class="sub">@${esc(S.me.username)} · ${a?'administrator':'membru'}</div><div class="row" style="margin-top:12px"><button class="b" data-a="pass">Schimbă parola</button><button class="b rd" data-a="logout">${ic('out')}Ieși</button></div></div>
 ${setCard()}${a?`<h3>Profiluri</h3>${S.profiles.map(p=>`<div class="card"><div class="row sp"><div><b>${esc(p.full_name||p.username)}</b><div class="sub">@${esc(p.username)}</div></div><div class="row"><button class="b ${p.active?'ok':''}" data-a="pact" data-id="${p.id}">${p.active?'Activ':'Oprit'}</button><button class="b" data-a="prole" data-id="${p.id}">${p.role=='admin'?'Admin':'Membru'}</button></div></div></div>`).join('')}
 <form data-a="padd" class="card"><b>Profil nou</b><div class="two"><div><label>Nume</label><input name="n" required></div><div><label>Utilizator</label><input name="u" autocapitalize="none" required></div></div><label>Parolă</label><input name="p" required minlength="3"><button class="btn w" style="margin-top:14px">Creează profil</button></form>`:''}`}

function render(){if(!S.me||!S.me.active)return;
 const V={home,day:dayV,map:mapV,houses:housesV,money,team}[S.tab];
 const y=window.scrollY;$('#app').innerHTML=head()+`<main class="${S.tab=='map'?'mapm':''}">${S.tab=='map'?'':BAND}${V()}</main>`+nav()+`<datalist id="curs"><option>MDL<option>EUR<option>USD<option>RON<option>UAH</datalist>`; if(S.tab=='map'){document.body.classList.add('mp');initMap()}else{document.body.classList.remove('mp');killMap();window.scrollTo(0,y)}}

/* ferestre */
const modal=h=>{$('#modal').innerHTML=`<div class="sheet">${h}</div>`};
const close=()=>{$('#modal').innerHTML=''};
function schedule(hid,d,time,urg){const o=S.visits.filter(v=>v.house_id==hid&&pend(v)&&v.day!=d&&seas(v.day)==seas(d));
 if(o.length&&confirm(`Casa e deja programată pe ${o.map(x=>dl(x.day)).join(', ')}.\nO mut în ${dl(d)}?\n\nOK = mută\nAnulează = rămâne și pe ziua veche`))o.forEach(x=>w('visits','del',x));
 w('visits','ins',{id:uid(),house_id:hid,day:d,time:time||null,urgent:!!urg,status:'planned'})}

const A={
 tab:e=>{S.tab=e.dataset.v;render();scrollTo(0,0)},
 goday:e=>{S.day=e.dataset.v;S.tab='day';render();scrollTo(0,0)},
 group:e=>{S.group=e.dataset.v;render()},
 filt:e=>{S.f=e.dataset.v;render()},
 logout:async()=>{await sb.auth.signOut();localStorage.clear();location.reload()},
 pass:()=>{const p=prompt('Parola nouă:');if(p&&p.length>=3)sb.auth.updateUser({password:PW(p)}).then(r=>toast(r.error?r.error.message:'Parola a fost schimbată.'))},
 presets:()=>{const y=S.year;[[y+'-12-25','Crăciun'],[y+'-12-31','Anul Nou'],[(y+1)+'-01-01','1 ianuarie'],[(y+1)+'-01-07','7 ianuarie']].forEach(([day,label])=>w('days','ins',{day,label,team:[]}));S.day=y+'-12-25';render()},
 dayform:e=>{const d=S.days.find(x=>x.day==e.dataset.v)||{};modal(`<h2>${d.day?'Modifică ziua':'Zi nouă'}</h2><form data-a="daysave"><label>Data</label><input type="date" name="day" value="${d.day||''}" ${d.day?'readonly':''} required><label>Nume (opțional)</label><input name="label" value="${esc(d.label||'')}" placeholder="Ex: Crăciun"><button class="btn w" style="margin-top:16px">Salvează</button></form>${d.day?`<button class="btn l w" style="margin-top:10px" data-a="daydel" data-v="${d.day}">Șterge ziua și programul ei</button>`:''}`)},
 daydel:e=>{if(confirm('Ștergi ziua cu toate vizitele programate?')){w('days','del',{day:e.dataset.v});S.day=null;close();render()}},
 team:e=>{const d=S.days.find(x=>x.day==S.day),t=d.team||[],id=e.dataset.id;w('days','ins',{...d,team:t.includes(id)?t.filter(x=>x!=id):[...t,id]});render()},
 late:()=>{const m=+prompt('Cu câte minute sunteți în urmă?','20');if(!m)return;const P=S.visits.filter(v=>v.day==S.day&&pend(v)&&v.time).sort((a,b)=>tk(a)<tk(b)?-1:1);P.forEach(v=>w('visits','ins',{...v,time:add(v.time,m)}));const s=[...P].reverse().find(v=>!v.urgent);toast(s?`Orele au fost mutate. Dacă e nevoie, puteți sări: ${H(s.house_id).name}`:'Orele au fost mutate.');render()},
 addv:()=>{const hs=S.houses.filter(h=>!S.visits.some(v=>v.house_id==h.id&&v.day==S.day));modal(`<h2>Adaugă casă în ${dl(S.day)}</h2><form data-a="addvsave"><label>Casa</label><select name="h" style="width:100%">${hs.map(h=>`<option value="${h.id}">${esc(h.name)}</option>`).join('')}</select><label>Ora</label><input type="time" name="t"><label class="chk"><input type="checkbox" name="u">Urgent</label><button class="btn w" style="margin-top:16px">Adaugă</button></form>`)},
 addto:e=>{schedule(e.dataset.id,e.dataset.v,'',false);render()},
 urg:e=>{const v=S.visits.find(x=>x.id==e.dataset.id);w('visits','ins',{...v,urgent:!v.urgent});render()},
 skip:e=>{const v=S.visits.find(x=>x.id==e.dataset.id);w('visits','ins',{...v,status:'skipped'});render()},
 undo:e=>{const v=S.visits.find(x=>x.id==e.dataset.id);w('visits','ins',{...v,status:'planned'});render()},
 vdel:e=>{if(confirm('Scoți casa din această zi?')){w('visits','del',{id:e.dataset.id});render()}},
 vtime:e=>{const v=S.visits.find(x=>x.id==e.dataset.id);modal(`<h2>Ora vizitei</h2><form data-a="vtsave" data-id="${v.id}"><input type="time" name="t" value="${hm(v.time)}"><button class="btn w" style="margin-top:16px">Salvează</button></form>`)},
 done:e=>{const v=S.visits.find(x=>x.id==e.dataset.id),h=H(v.house_id);modal(`<h2>${esc(h.name)}</h2><p class="sub">Cât ați primit?</p><form data-a="donesave" data-id="${v.id}"><div class="two"><div><label>Suma</label><input name="a" type="number" step="any" value="${h.est_amount||''}" autofocus></div><div><label>Valuta</label><input name="c" list="curs" value="${esc(localStorage.cur||h.est_currency||'MDL')}"></div></div><div class="row" style="margin-top:10px">${[50,100,200,500].map(x=>`<button type="button" class="b" data-a="qa" data-v="${x}">${x}</button>`).join('')}</div><button class="btn w" style="margin-top:16px">Salvează vizita</button></form>`)},
 msg:e=>{const h=H(e.dataset.id),v=S.visits.find(x=>x.id==e.dataset.v);const t=`Bună ziua! Dorim să vă vizităm cu urări de sărbători${v?' pe '+dl(v.day)+(v.time?', în jurul orei '+hm(v.time):''):''}. Vă convine? Vă mulțumim!`;
  modal(`<h2>Mesaj pentru ${esc(h.name)}</h2><textarea id="mt">${esc(t)}</textarea><div class="row" style="margin-top:14px"><button class="btn g" data-a="send" data-k="wa" data-id="${h.id}">WhatsApp</button><button class="btn g" data-a="send" data-k="vb" data-id="${h.id}">Viber</button><button class="btn g" data-a="send" data-k="sms" data-id="${h.id}">SMS</button></div>`)},
 send:e=>{const h=H(e.dataset.id),t=encodeURIComponent($('#mt').value),n=intl(h.phone),k=e.dataset.k;
  location.href=k=='wa'?`https://wa.me/${n}?text=${t}`:k=='vb'?`viber://chat?number=%2B${n}`:`sms:+${n}?body=${t}`;if(k=='vb')navigator.clipboard?.writeText($('#mt').value)},
 xdel:e=>{w('expenses','del',{id:e.dataset.id});render()},
 pact:e=>{const p=S.profiles.find(x=>x.id==e.dataset.id);if(p.id==S.uid)return toast('Nu îți poți opri propriul cont.');p.active=!p.active;sb.from('profiles').update({active:p.active}).eq('id',p.id).then(render)},
 prole:e=>{const p=S.profiles.find(x=>x.id==e.dataset.id);if(p.id==S.uid)return toast('Nu îți poți schimba propriul rol.');p.role=p.role=='admin'?'user':'admin';sb.from('profiles').update({role:p.role}).eq('id',p.id).then(render)},
 hform:e=>{const h=S.houses.find(x=>x.id==e.dataset.id)||{},ds=ydays(),ex=S.visits.filter(v=>v.house_id==h.id);
  modal(`<h2>${h.id?'Modifică casa':'Casă nouă'}</h2><form data-a="hsave" data-id="${h.id||''}"><label>Nume (familia)</label><input name="name" value="${esc(h.name||'')}" required>
  <label>Adresă (scrie și alege din listă, pinul se pune singur)</label><input name="address" autocomplete="off" value="${esc(h.address||'')}"><div class="sug" id="sug"></div>
  <label>Pin exact: lipește linkul din Google Maps sau coordonate</label><input name="maps" placeholder="https://maps.app.goo.gl/... sau 47.76,27.92" value="${hasC(h)?h.lat+','+h.lng:''}"><button type="button" class="b" style="margin-top:8px" data-a="geo">${ic('pin')}Folosește locația mea</button>${h.id?`<button type="button" class="b" style="margin:8px 0 0 6px" data-a="pinset" data-id="${h.id}">${ic('pin')}Pune pin pe hartă</button>`:''}
  <div class="two"><div><label>Telefon</label><input name="phone" type="tel" value="${esc(h.phone||'')}"></div><div><label>Stare</label><select name="contact" style="width:100%">${Object.entries(CT).map(([k,v])=>`<option value="${k}" ${h.contact==k?'selected':''}>${v}</option>`).join('')}</select></div>
  <div><label>Instagram</label><input name="instagram" value="${esc(h.instagram||'')}" placeholder="@nume"></div><div><label>Facebook</label><input name="facebook" value="${esc(h.facebook||'')}" placeholder="link sau nume"></div>
  <div><label>Estimat</label><input name="est" type="number" step="any" value="${h.est_amount??''}"></div><div><label>Valuta</label><input name="cur" list="curs" value="${esc(h.est_currency||'MDL')}"></div></div>
  <label>Suma anul trecut</label><input name="last" type="number" step="any" value="${h.last_amount??''}">
  <label>Note (câine, copii, ce primiți, la ce poartă sunați)</label><textarea name="notes">${esc(h.notes||'')}</textarea>
  <label>Zile programate</label>${ds.map(d=>`<label class="chk"><input type="checkbox" name="d" value="${d.day}" ${ex.some(v=>v.day==d.day)?'checked':''}>${esc(d.label||'')} ${dl(d.day)}</label>`).join('')||'<p class="sub">Adaugă mai întâi zile în tabul Ziua.</p>'}
  <div class="two"><div><label>Ora (pentru zilele noi)</label><input type="time" name="time"></div><label class="chk" style="margin-top:30px"><input type="checkbox" name="urg">Urgent</label></div>
  <button class="btn w" style="margin-top:18px">Salvează</button></form>${h.id?`<button class="btn l w" style="margin-top:10px" data-a="hdel" data-id="${h.id}">Șterge casa</button>`:''}`)},
 geo:()=>navigator.geolocation?.getCurrentPosition(p=>{document.querySelector('[name=maps]').value=p.coords.latitude.toFixed(6)+','+p.coords.longitude.toFixed(6);toast('Locația a fost pusă.')},()=>toast('Nu am putut lua locația. Permite accesul în browser.'),{enableHighAccuracy:true}),
 hdel:e=>{if(confirm('Ștergi casa definitiv?')){w('houses','del',{id:e.dataset.id});close();render()}}
};
const F={
 login:async f=>{$('#err').textContent='';$('#err').textContent=await login(f.u.value,f.p.value)},
 daysave:f=>{const d=S.days.find(x=>x.day==f.day.value);w('days','ins',{day:f.day.value,label:f.label.value.trim()||null,team:d?.team||[]});S.day=f.day.value;close();render()},
 addvsave:f=>{if(!f.h.value)return;schedule(f.h.value,S.day,f.t.value,f.u.checked);close();render()},
 vtsave:f=>{const v=S.visits.find(x=>x.id==f.dataset.id);w('visits','ins',{...v,time:f.t.value||null});close();render()},
 donesave:f=>{const v=S.visits.find(x=>x.id==f.dataset.id);localStorage.cur=f.c.value.trim()||'MDL';w('visits','ins',{...v,status:'done',amount:+f.a.value||0,currency:f.c.value.trim()||'MDL'});close();render();toast('Salvat. Mergeți mai departe!')},
 xadd:f=>{w('expenses','ins',{id:uid(),label:f.label.value,amount:+f.amount.value,currency:f.cur.value||'MDL',day:f.day.value||null});render()},
 hsave:f=>{const id=f.dataset.id||uid(),m=parseMap(f.maps.value),n=k=>f[k].value.trim()||null;
  w('houses','ins',{id,name:f.name.value.trim(),address:n('address'),lat:m?m[0]:null,lng:m?m[1]:null,phone:n('phone'),instagram:n('instagram'),facebook:n('facebook'),contact:f.contact.value,est_amount:f.est.value===''?null:+f.est.value,est_currency:f.cur.value.trim()||'MDL',last_amount:f.last.value===''?null:+f.last.value,notes:n('notes')});
  if(!m&&n('address'))autopin(id).then(r=>{if(r===true)toast('Pin pus automat pe adresă.');else if(r===false)toast('Pin pus pe stradă, nu am găsit numărul. Verifică pe hartă.');else toast('Nu am găsit adresa. Pune pinul pe hartă.');render()});
  const ch=[...f.querySelectorAll('[name=d]:checked')].map(x=>x.value);
  S.visits.filter(v=>v.house_id==id&&!ch.includes(v.day)&&pend(v)).forEach(v=>w('visits','del',v));
  ch.filter(d=>!S.visits.some(v=>v.house_id==id&&v.day==d)).forEach(d=>schedule(id,d,f.time.value,f.urg.checked));close();render()},
 padd:async f=>{const u=f.u.value.trim().toLowerCase(),c=supabase.createClient(SUPABASE_URL,SUPABASE_KEY,{auth:{persistSession:false,autoRefreshToken:false,storageKey:'tmp'}});
  const r=await c.auth.signUp({email:EM(u),password:PW(f.p.value),options:{data:{full_name:f.n.value.trim()}}});
  if(r.error)return toast(r.error.message);
  const x=await sb.from('profiles').update({active:true,full_name:f.n.value.trim()}).eq('id',r.data.user.id);
  if(x.error)return toast(x.error.message);await load();render();toast('Profil creat.')}
};

/* evenimente */
document.addEventListener('click',e=>{const t=e.target.closest('[data-a]');if(t&&A[t.dataset.a]&&t.tagName!='FORM')A[t.dataset.a](t);else if(e.target.id=='modal')close()});
document.addEventListener('submit',e=>{e.preventDefault();F[e.target.dataset.a]?.(e.target)});
document.addEventListener('change',e=>{if(e.target.dataset.c=='year'){S.year=+e.target.value;const d=ydays();S.day=d[0]?.day||null;render()}});
document.addEventListener('input',e=>{if(e.target.id=='q'){S.q=e.target.value;$('#list').innerHTML=houseList()}});
window.addEventListener('online',()=>{S.off=false;flush()});
window.addEventListener('offline',()=>{S.off=true;render()});
