function nextStop(){const t=today(),ds=[...new Set(yv().filter(pend).map(v=>v.day))].sort(),d=ds.find(x=>x>=t)||ds[0];
 if(!d)return null;const p=plan(d);return p.out[0]?{...p.out[0],day:d}:null}

function home(){const V=yv(),done=V.filter(v=>v.status=='done'),pd=V.filter(pend),ns=nextStop();
 const rec=sumBy(done,v=>v.amount,v=>v.currency),est=sumBy(pd,v=>H(v.house_id).est_amount,v=>H(v.house_id).est_currency);
 const pc=V.length?Math.round(done.length/V.length*100):0;
 const nm=(S.me.full_name||S.me.username).split(' ')[0],hello=`<div class="hello"><div><h2>Bună, ${esc(nm)}!</h2><p class="sub">${pd.length?`Mai aveți ${pd.length} ${pd.length==1?'casă':'case'} de vizitat. Spor la colindat!`:done.length?'Ați vizitat toate casele. Felicitări!':'Hai să pregătim lista de case.'}</p></div>${ILL.tree}</div>`;
 let hero='';
 if(ns){const{v,h}=ns,ref=S.loc||(hasC(h)?h:null);
  hero=`<div class="card hero"><div class="row sp"><span class="sub">Următoarea casă</span>${v.urgent?'<span class="pill r">URGENT, așteaptă</span>':''}</div><div class="big">${esc(h.name)}</div>
  <div class="row" style="margin-top:4px">${ic('clock')}<b>${v.time?'Ora fixă '+hm(v.time):'Sosire ~'+m2t(ns.arr)}</b><span class="sub">${dl(ns.day)}</span></div><div class="sub" style="margin-top:4px">${esc(h.address||'')}</div>
  ${ns.d!=null?`<div class="sub">${fd(ns.d)} · ~${mins(ns.d)} min</div>`:''}${h.notes?`<div class="sub" style="margin-top:6px">${esc(h.notes)}</div>`:''}${links(h,v.id)}
  <div class="row"><a class="btn" target="_blank" href="${navUrl(h)}">${ic('nav')}Navighează</a><button class="btn g" data-a="done" data-id="${v.id}">${ic('check')}Am fost</button><button class="btn l" data-a="goday" data-v="${ns.day}">Vezi ziua</button></div></div>`;
  const cand=[...pd.filter(x=>x.id!=v.id&&x.day==ns.day).map(x=>({h:H(x.house_id),v:x})),...S.houses.filter(x=>x.contact!='refuzat'&&!V.some(y=>y.house_id==x.id)).map(x=>({h:x}))]
   .map(c=>({...c,d:ref&&hasC(c.h)?dist(ref,c.h):null})).sort((a,b)=>(a.d??1e12)-(b.d??1e12)).slice(0,3);
  hero+=`<h3>Dacă nu merge, cele mai apropiate</h3><p class="sub" style="margin:-4px 0 10px">${S.loc?'Calculat de la locația ta.':'Calculat de la casa următoare.'}</p>${S.loc?'':`<button class="b" style="margin-bottom:10px" data-a="loc">${ic('target')}Folosește locația mea</button>`}`
  +cand.map((c,i)=>`<div class="card"><div class="row sp"><div><b>${esc(c.h.name)}</b>${i==0&&c.d!=null?' <span class="pill g">Cea mai apropiată</span>':''}<div class="sub">${esc(c.h.address||'')}</div></div><div style="text-align:right">${c.d!=null?`<b>${fd(c.d)}</b><div class="sub">~${mins(c.d)} min</div>`:'<div class="sub">fără pin</div>'}</div></div>
   <div class="row" style="margin-top:8px"><span class="pill">${c.v?(c.v.time?'la '+hm(c.v.time):'fără oră fixă'):'neprogramată'}</span>${c.v?'':`<button class="b" data-a="addto" data-id="${c.h.id}" data-v="${ns.day}">${ic('plus')}Adaugă în ${dl(ns.day)}</button>`}<a class="b" target="_blank" href="${navUrl(c.h)}">${ic('nav')}Navighează</a></div></div>`).join('')}
 else hero=empty('Încă nu ai nimic programat. Adaugă casele, apoi pune-le într-o zi.',`<button class="btn" data-a="tab" data-v="houses">Adaugă prima casă</button>`);
 return `${hello}<div class="grid"><div class="stat g"><b>${done.length}</b><span>case vizitate</span></div><div class="stat"><b>${pd.length}</b><span>case rămase</span></div><div class="stat r" style="grid-column:span 2"><span>Bani adunați</span><b>${mny(rec)}</b><span>mai estimat: ${mny(est)}</span></div></div>
 <div class="row sp"><span class="sub">Progres</span><span class="sub">${pc}%</span></div><div class="bar"><i style="width:${pc}%"></i></div>${hero}`}

function dayV(){const ds=ydays();
 const chips=`<div class="chips">${ds.map(d=>`<button class="b ${d.day==S.day?'on':''}" data-a="goday" data-v="${d.day}">${dl(d.day)}</button>`).join('')}<button class="b" data-a="dayform">${ic('plus')}Zi nouă</button></div>`;
 if(!ds.length)return chips+empty('Nu ai nicio zi pentru acest sezon.',`<button class="btn" data-a="presets">Adaugă 25 dec, 31 dec, 1 ian, 7 ian</button>`,'tree');
 const d=ds.find(x=>x.day==S.day)||ds[0];S.day=d.day;
 const vs=S.visits.filter(v=>v.day==d.day),z=zones(vs),Dn=vs.filter(v=>!pend(v)),pl=plan(d.day),team=d.team||[];
 let L=pl.out;if(S.group=='zone')L=[...L].sort((a,b)=>(z[a.v.id]-z[b.v.id])||(a.arr-b.arr));
 const urg=L.filter(s=>s.v.urgent),km=pl.out.reduce((a,s)=>a+(s.d||0),0),endT=pl.out.length?m2t(pl.out[pl.out.length-1].arr+SET.stay):'',rt=route(L.map(s=>s.v)),nx=pl.out[0];
 const card=(s,n)=>{const{v,h}=s,fx=!!v.time,o=S.visits.filter(x=>x.house_id==v.house_id&&x.id!=v.id&&seas(x.day)==S.year);
  return `<div class="card ${v.urgent?'urgent':''}"><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="step">${n}</div><div style="flex:1;min-width:0">
  <div class="row sp" style="flex-wrap:nowrap"><b>${esc(h.name)}</b><span class="eta ${fx?'fx':''}">${fx?hm(v.time):'~'+m2t(s.arr)}</span></div><div class="sub">${esc(h.address||'')}</div>
  <div class="row" style="margin-top:6px">${v.urgent?'<span class="pill r">URGENT</span>':''}${z[v.id]?`<span class="pill z${z[v.id]%6}">Zona ${z[v.id]}</span>`:''}${!hasC(h)?'<span class="pill w">fără pin</span>':''}${h.est_amount?`<span class="pill">~${fmt(h.est_amount,h.est_currency)}</span>`:''}${o.map(x=>`<span class="pill w">${x.status=='done'?'Vizitată pe':'Și pe'} ${dl(x.day)}</span>`).join('')}</div>
  ${s.d!=null?`<div class="sub" style="margin-top:6px">${fd(s.d)} · ~${mins(s.d)} min ${n==1&&S.loc&&S.group!='zone'?'de la tine':'de la precedenta'}</div>`:''}${s.late>1?`<div class="warn">Ajungeți cu ~${Math.round(s.late)} min după ora fixă</div>`:''}</div></div>
  ${h.notes?`<div class="sub" style="margin-top:8px">${esc(h.notes)}</div>`:''}${links(h,v.id)}
  <div class="row"><button class="b ok" data-a="done" data-id="${v.id}">${ic('check')}Am fost</button><a class="b" target="_blank" href="${navUrl(h)}">${ic('nav')}Navighează</a><button class="b" data-a="urg" data-id="${v.id}">${ic('alert')}${v.urgent?'Nu e urgent':'Urgent'}</button><button class="b" data-a="skip" data-id="${v.id}">${ic('skip')}Sari</button><button class="b" data-a="vtime" data-id="${v.id}">${ic('clock')}Ora</button><button class="b rd" data-a="vdel" data-id="${v.id}">${ic('x')}</button></div></div>`};
 const dcard=v=>`<div class="card done"><div class="row sp"><div><b>${esc(H(v.house_id).name)}</b><div class="sub">${v.status=='done'?'Primit '+fmt(v.amount,v.currency):'Sărită'}</div></div><div class="row"><button class="b" data-a="undo" data-id="${v.id}">Anulează</button><button class="b rd" data-a="vdel" data-id="${v.id}">${ic('x')}</button></div></div></div>`;
 return chips+`<div class="card"><div class="row sp"><h2 style="margin:0">${esc(d.label||dl(d.day))}</h2><button class="b" data-a="dayform" data-v="${d.day}">${ic('edit')}</button></div>
 <div class="sub">${dl(d.day)} · ${Dn.filter(v=>v.status=='done').length} din ${vs.length} vizitate · ${mny(sumBy(vs.filter(v=>v.status=='done'),v=>v.amount,v=>v.currency))}</div>
 ${pl.out.length?`<div class="row" style="margin-top:10px"><span class="pill g">${pl.out.length} de vizitat</span><span class="pill">gata pe la ${endT}</span>${km?`<span class="pill">${fd(km)} de mers</span>`:''}</div>`:''}
 <label>Cine merge</label><div class="row">${S.profiles.filter(p=>p.active).map(p=>`<button class="b ${team.includes(p.id)?'on':''}" data-a="team" data-id="${p.id}">${esc(p.full_name||p.username)}</button>`).join('')}</div>
 <div class="row" style="margin-top:14px"><button class="btn" data-a="mapday" data-v="${d.day}">${ic('pin')}Vezi pe hartă</button>${rt?`<a class="btn l" target="_blank" href="${rt}">${ic('route')}Ruta Google</a>`:''}<button class="btn l" data-a="late">${ic('clock')}Suntem în urmă</button></div>
 <div class="row" style="margin-top:10px"><button class="b ${S.group=='time'?'on':''}" data-a="group" data-v="time">Ordine optimă</button><button class="b ${S.group=='zone'?'on':''}" data-a="group" data-v="zone">Pe zone</button><button class="b" data-a="addv">${ic('plus')}Adaugă casă</button></div></div>
 ${urg.length?`<div class="note">${ic('alert')}<span><b>${urg.length} urgent${urg.length>1?'e':''}, așteaptă:</b> ${urg.map(s=>esc(s.h.name)).join(', ')}</span></div>`:''}
 ${L.length?`<h3>De vizitat, în ordinea cea mai apropiată</h3>${L.map((s,i)=>card(s,i+1)).join('')}`:''}${!vs.length?empty('Nicio casă în această zi. Adaug-o cu butonul de mai sus.','','bell'):''}${Dn.length?`<h3>Am fost / sărite</h3>${Dn.map(dcard).join('')}`:''}
 ${nx?`<div style="height:76px"></div><div class="dock"><div style="min-width:0"><small>Următoarea · ${nx.v.time?hm(nx.v.time):'~'+m2t(nx.arr)}</small><b>${esc(nx.h.name)}</b></div><a class="btn" target="_blank" href="${navUrl(nx.h)}">${ic('nav')}Mergi</a><button class="btn g" data-a="done" data-id="${nx.v.id}">${ic('check')}Am fost</button></div>`:''}`}

function setCard(){return `<form data-a="setsave" class="card"><b>Setări program</b><p class="sub">Folosite la calculul orelor și al ordinii celei mai apropiate.</p><div class="two"><div><label>Minute la o casă</label><input name="stay" type="number" min="3" value="${SET.stay}"></div><div><label>Viteză medie (km/h)</label><input name="speed" type="number" min="3" value="${SET.speed}"></div><div><label>Începem la</label><input name="start" type="time" value="${SET.start}"></div></div><button class="btn l w" style="margin-top:12px">Salvează setările</button></form>`}
F.setsave=f=>{SET={stay:+f.stay.value||15,speed:+f.speed.value||20,start:f.start.value||'17:00'};localStorage.set=JSON.stringify(SET);toast('Setări salvate.');render()};
