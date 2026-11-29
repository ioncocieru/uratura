/* PLANIFICATOR
   - casele cu oră fixă sunt "ancore" și nu se mișcă
   - casele fără oră se așază automat acolo unde costă cel mai puțin drum
     (inserție cea mai ieftină + îmbunătățire), doar dacă ancorele nu întârzie
   - urgentele sunt trase spre începutul programului
   - punctul de start: locația ta live sau ultima casă bifată */
let SET=Object.assign({stay:15,speed:20,start:'17:00'},JSON.parse(localStorage.set||'{}'));
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const t2m=t=>{const[h,i]=t.split(':');return +h*60+ +i};
const m2t=m=>{m=((Math.round(m)%1440)+1440)%1440;return String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const dd=(p,h)=>!p?0:(hasC(p)&&hasC(h)?dist(p,h):1500);
const tr=d=>d*1.3/(SET.speed*1000/60);
const mins=d=>Math.max(1,Math.round(tr(d)));
const navUrl=h=>'https://www.google.com/maps/dir/?api=1&travelmode=driving&destination='+encodeURIComponent(hasC(h)?h.lat+','+h.lng:(h.address||h.name||''));

function sim(r,t0,p0){let t=t0,p=p0,ok=true,len=0;const out=[];
 for(const v of r){const h=H(v.house_id),d=p?dd(p,h):null,tv=d?tr(d):0;let arr=t+tv,late=0;
  if(v.time){const f=t2m(v.time);late=Math.max(0,arr-f);if(late>10)ok=false;arr=Math.max(arr,f)}
  len+=d||0;out.push({v,h,arr,tv,late,d:p&&hasC(p)&&hasC(h)?d:null});t=arr+SET.stay;p=h}
 return{out,ok,len}}

function plan(day){
 const vs=S.visits.filter(v=>v.day==day&&pend(v)),fx=vs.filter(v=>v.time).sort((a,b)=>tk(a)<tk(b)?-1:1),fl=vs.filter(v=>!v.time),live=day==today();
 let p0=null;
 if(live){p0=S.loc||null;if(!p0){const l=S.visits.filter(v=>v.day==day&&v.status=='done').sort((a,b)=>tk(a)<tk(b)?1:-1)[0];if(l&&hasC(H(l.house_id)))p0=H(l.house_id)}}
 const t0=live?nowMin():Math.min(t2m(SET.start),fx.length?t2m(fx[0].time):1e4);
 const ev=r=>{const s=sim(r,t0,p0);return{s,c:s.len+(s.ok?0:1e7)+s.out.reduce((a,x)=>a+(x.v.urgent&&!x.v.time?(x.arr-t0)*40:0),0)}};
 let route=[...fx],rest=[...fl];
 while(rest.length){let b=null;
  for(const x of rest)for(let i=0;i<=route.length;i++){const r=[...route.slice(0,i),x,...route.slice(i)],e=ev(r);if(!b||e.c<b.c-1e-6)b={c:e.c,r,x}}
  route=b.r;rest=rest.filter(y=>y!==b.x)}
 for(let k=0;k<4;k++){let ch=false;
  for(const x of fl){const base=ev(route).c,o=route.filter(y=>y!==x);let b={c:base,r:route};
   for(let j=0;j<=o.length;j++){const r=[...o.slice(0,j),x,...o.slice(j)],e=ev(r);if(e.c<b.c-1)b={c:e.c,r}}
   if(b.r!==route){route=b.r;ch=true}}
  if(!ch)break}
 return{...ev(route).s,t0,p0}}
