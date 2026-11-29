/* ADRESE (Photon / Nominatim, date OpenStreetMap) + CLĂDIRI (Overpass) */
async function geocode(q,n=5){
 const c=S.loc?[S.loc.lat,S.loc.lng]:S.mv?S.mv.c:[47.7617,27.9289];
 try{
  const r=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=${n}&lat=${c[0]}&lon=${c[1]}&bbox=26.6,45.4,30.2,48.6`);
  const j=await r.json();
  return j.features.map(f=>{const p=f.properties,[lng,lat]=f.geometry.coordinates,st=p.street||p.name||'',a=[st,p.housenumber].filter(Boolean).join(' '),pl=p.city||p.town||p.village||p.locality||p.district||p.county||'',t=[a,pl].filter(Boolean).join(', ');
   return{label:t||p.name||'Fără nume',addr:t,lat,lng,exact:!!p.housenumber}});
 }catch(e){
  const r=await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=${n}&countrycodes=md&q=${encodeURIComponent(q)}`);
  const j=await r.json();
  return j.map(x=>{const a=x.address||{},st=[a.road||a.pedestrian||'',a.house_number].filter(Boolean).join(' '),t=[st,a.city||a.town||a.village||''].filter(Boolean).join(', ')||x.display_name;
   return{label:t,addr:t,lat:+x.lat,lng:+x.lon,exact:!!a.house_number}});
 }}

let sgT=null;
document.addEventListener('input',e=>{const t=e.target;if(t.name!='address'||!t.closest('form[data-a=hsave]'))return;
 clearTimeout(sgT);const q=t.value.trim(),box=$('#sug');if(q.length<3){if(box)box.innerHTML='';return}
 sgT=setTimeout(async()=>{try{S.sug=await geocode(q,5);const b=$('#sug');if(!b)return;
  b.innerHTML=S.sug.length?S.sug.map((r,i)=>`<button type="button" class="sg" data-a="pick" data-i="${i}"><span>${esc(r.label)}</span><em class="${r.exact?'ex':''}">${r.exact?'număr exact':'doar strada'}</em></button>`).join(''):'<div class="sub" style="padding:8px 2px">Nu am găsit. Poți pune pinul pe hartă.</div>'}catch(_){}},450)});

function autopin(id){const h=H(id);if(!h.address)return Promise.resolve();
 return geocode(h.address,1).then(r=>{if(!r[0])return false;w('houses','ins',{...H(id),lat:+r[0].lat.toFixed(6),lng:+r[0].lng.toFixed(6)});return r[0].exact}).catch(()=>null)}

/* clădiri */
const BD={};let BL=null,BB=null;
const BT={house:'Casă',detached:'Casă',semidetached_house:'Casă',residential:'Clădire de locuit',apartments:'Bloc',garage:'Garaj',garages:'Garaje',commercial:'Comercial',retail:'Magazin',school:'Școală',church:'Biserică',industrial:'Industrial',yes:'Clădire'};
const bpop=(id,t,bloc)=>{const a=[t['addr:street'],t['addr:housenumber']].filter(Boolean).join(' ');
 return `<b>${esc(a||t.name||'Clădire fără adresă în hartă')}</b><div class="sub">${bloc?'Bloc':(BT[t.building]||'Clădire')}${t['building:levels']?' · '+esc(t['building:levels'])+' etaje':''}</div><div class="lk"><button class="b ok" data-a="bsel" data-id="${id}">${ic('pin')}Pune pinul unei case aici</button><button class="b" data-a="bnew" data-id="${id}">${ic('plus')}Casă nouă aici</button></div>`};
async function loadB(){if(!MAP||S.bld===false)return;const z=MAP.getZoom(),hint=$('#bhint');
 if(z<17){if(BL)BL.clearLayers();BB=null;if(hint)hint.textContent='Apropie harta pentru clădiri';return}
 const b=MAP.getBounds();if(BB&&BB.contains(b))return;
 const p=b.pad(.3),bb=`${p.getSouth()},${p.getWest()},${p.getNorth()},${p.getEast()}`;
 if(hint)hint.textContent='Se încarcă clădirile...';
 try{const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'data='+encodeURIComponent(`[out:json][timeout:25];(way["building"](${bb});node["addr:housenumber"](${bb}););out tags geom 2500;`)});
  const j=await r.json();if(!MAP||!BL)return;BL.clearLayers();BB=p;let n=0;
  for(const el of j.elements){const t=el.tags||{},num=t['addr:housenumber'],key=el.type[0]+el.id,addr=[t['addr:street'],num].filter(Boolean).join(' '),city=t['addr:city']||'';
   const bloc=t.building=='apartments'||(t.building=='residential'&&+t['building:levels']>=3)||+t['building:levels']>=4;
   if(el.type=='way'&&el.geometry){const ll=el.geometry.map(q=>[q.lat,q.lon]),c=L.polygon(ll).getBounds().getCenter();BD[key]={lat:c.lat,lng:c.lng,addr:[addr,city].filter(Boolean).join(', ')};
    L.polygon(ll,{color:bloc?'#2563eb':'#1d5c47',weight:1.5,fillColor:bloc?'#2563eb':'#1d5c47',fillOpacity:.15}).addTo(BL).bindPopup(bpop(key,t,bloc));
    if(num)L.marker(c,{interactive:false,icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="bn ${bloc?'bl':''}">${esc(num)}</div>`})}).addTo(BL);n++}
   else if(el.type=='node'&&num){BD[key]={lat:el.lat,lng:el.lon,addr:[addr,city].filter(Boolean).join(', ')};
    L.marker([el.lat,el.lon],{icon:L.divIcon({className:'',iconSize:[0,0],html:`<div class="bn">${esc(num)}</div>`})}).addTo(BL).bindPopup(bpop(key,t,false))}}
  if(hint)hint.textContent=n?n+' clădiri':'Nicio clădire în hartă aici'}
 catch(e){if(hint)hint.textContent='Clădirile nu se pot încărca acum'}}

Object.assign(A,{
 pick:e=>{const r=S.sug[+e.dataset.i];document.querySelector('[name=address]').value=r.addr;document.querySelector('[name=maps]').value=r.lat.toFixed(6)+','+r.lng.toFixed(6);$('#sug').innerHTML='';toast(r.exact?'Pin pus pe adresă.':'Pin pus pe stradă. Ajustează-l pe hartă.')},
 autoall:async()=>{const L2=S.houses.filter(h=>!hasC(h)&&h.address);if(!L2.length)return toast('Nicio casă fără pin nu are adresă scrisă.');
  let ok=0,ap=0;for(let i=0;i<L2.length;i++){toast(`Caut adresele... ${i+1} din ${L2.length}`);const r=await autopin(L2[i].id);if(r===true)ok++;else if(r===false)ap++;await new Promise(x=>setTimeout(x,1100))}
  close();render();toast(`Gata: ${ok} cu număr exact, ${ap} doar pe stradă. Verifică pe hartă.`)},
 bld:()=>{S.bld=S.bld===false;render()},
 bsel:e=>{const hs=[...S.houses].sort((a,b)=>hasC(a)-hasC(b));modal(`<h2>Care casă e aici?</h2><p class="sub">Pinul casei se mută pe această clădire.</p>${hs.map(h=>`<div class="row sp card"><div><b>${esc(h.name)}</b><div class="sub">${esc(h.address||'')}${hasC(h)?'':' · fără pin'}</div></div><button class="b" data-a="bset" data-h="${h.id}" data-id="${e.dataset.id}">Alege</button></div>`).join('')||'<p class="sub">Nu ai nicio casă încă.</p>'}`)},
 bset:e=>{const b=BD[e.dataset.id],h=H(e.dataset.h);w('houses','ins',{...h,lat:+b.lat.toFixed(6),lng:+b.lng.toFixed(6),address:h.address||b.addr||null});close();render();toast('Pin mutat pe clădire: '+h.name+'.')},
 bnew:e=>{const b=BD[e.dataset.id],name=prompt('Numele familiei:');if(!name)return;w('houses','ins',{id:uid(),name:name.trim(),address:b.addr||null,lat:+b.lat.toFixed(6),lng:+b.lng.toFixed(6),contact:'de_sunat',est_currency:'MDL'});render();toast('Casă adăugată pe hartă.')}
});
