/* HARTA (Leaflet + OpenStreetMap / satelit Esri) */
let MAP=null,MY=null;
const OSM='https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',SAT='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',STR='https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png';
const CHK='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-3px"><path d="M4 12.5l5 5L20 6.5"/></svg>';

function startGeo(){if(S.watch||!navigator.geolocation)return;
 S.watch=navigator.geolocation.watchPosition(p=>{S.loc={lat:p.coords.latitude,lng:p.coords.longitude,acc:p.coords.accuracy};
  if(MAP){drawMe();if(S.center){MAP.setView([S.loc.lat,S.loc.lng],17);S.center=false}}
  if(!S.lr||dist(S.lr,S.loc)>60){S.lr={...S.loc};if(S.tab=='home'||S.tab=='day')render()}},
  ()=>{S.watch=null;toast('Nu am acces la locație. Permite-l în setările browserului.')},{enableHighAccuracy:true,maximumAge:10000})}
function killMap(){try{if(MAP)MAP.remove()}catch(e){}MAP=null;MY=null}

function mapV(){const ds=ydays(),nop=S.houses.filter(h=>!hasC(h)).length,rt=S.day?route(plan(S.day).out.map(s=>s.v)):'';
 return `<div class="chips">${ds.map(d=>`<button class="b ${d.day==S.day?'on':''}" data-a="mday" data-v="${d.day}">${dl(d.day)}</button>`).join('')}<button class="b" data-a="dayform">${ic('plus')}Zi nouă</button></div>
 <div class="mapbar"><button class="b" data-a="loc">${ic('target')}Locația mea</button><button class="b ${S.showAll?'on':''}" data-a="mapall">Toate casele</button><button class="b ${S.bld===false?'':'on'}" data-a="bld">Clădiri</button>${rt?`<a class="b" target="_blank" href="${rt}">${ic('route')}Ruta Google</a>`:''}${nop?`<button class="b" data-a="nopin">${nop} fără pin</button>`:''}<span class="sub" id="bhint"></span></div>
 ${S.pin?`<div class="pinbar">${ic('pin')}<span>Atinge pe hartă locul exact al casei <b>${esc(H(S.pin).name)}</b>. Folosește satelitul pentru precizie.</span><button class="b" data-a="pincancel">Renunță</button></div>`:''}<div id="lmap"></div>`}

const ico=(n,t,c)=>L.divIcon({className:'',iconSize:[44,44],iconAnchor:[22,17],popupAnchor:[0,-14],html:`<div class="mk ${c}"><i>${c=='d'?CHK:n}</i><span>${t}</span></div>`});
const pop=(h,v,s,day)=>`<b>${esc(h.name)}</b><div class="sub">${v?(v.time?'Ora fixă '+hm(v.time):s?'Sosire ~'+m2t(s.arr):''):''}${h.address?' · '+esc(h.address):''}</div>${h.est_amount?`<div class="sub">estimat ${fmt(h.est_amount,h.est_currency)}</div>`:''}
 <div class="lk">${h.phone?`<a class="b" href="tel:${h.phone.replace(/[^\d+]/g,'')}">${ic('phone')}Sună</a>`:''}<a class="b" target="_blank" href="${navUrl(h)}">${ic('nav')}Navighează</a>${v&&pend(v)?`<button class="b ok" data-a="done" data-id="${v.id}">${ic('check')}Am fost</button>`:''}${day?`<button class="b" data-a="addto" data-id="${h.id}" data-v="${day}">${ic('plus')}Adaugă în ${dl(day)}</button>`:''}<button class="b" data-a="pinset" data-id="${h.id}">${ic('pin')}Mută pinul</button></div>`;
function drawMe(){if(!MAP||!S.loc)return;if(MY)MY.remove();
 MY=L.layerGroup([L.circle([S.loc.lat,S.loc.lng],{radius:S.loc.acc||20,color:'#2563eb',weight:1,fillOpacity:.12}),L.circleMarker([S.loc.lat,S.loc.lng],{radius:8,color:'#fff',weight:3,fillColor:'#2563eb',fillOpacity:1})]).addTo(MAP)}

function loadLeaflet(cb){if(window.L)return cb();
 const c=document.createElement('link');c.rel='stylesheet';c.href='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';document.head.appendChild(c);
 const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';s.onload=cb;
 s.onerror=()=>{const e=$('#lmap');if(e)e.innerHTML='<div class="mapmsg">Harta nu se poate încărca. Verifică internetul și reîncarcă pagina.</div>'};document.head.appendChild(s)}
function initMap(){killMap();const el=$('#lmap');if(!el)return;
 el.innerHTML='<div class="mapmsg">Se încarcă harta...</div>';
 loadLeaflet(()=>{if($('#lmap')!==el)return;el.innerHTML='';try{buildMap(el)}catch(e){console.error(e);el.innerHTML='<div class="mapmsg">Eroare la hartă: '+esc(e.message)+'</div>'}})}
function buildMap(el){
 MAP=L.map(el,{zoomControl:false}).setView(S.mv?S.mv.c:[47.7617,27.9289],S.mv?S.mv.z:13);
 const osm=L.tileLayer(OSM,{maxZoom:19,maxNativeZoom:18,attribution:'© Esri, HERE, Garmin, OpenStreetMap'}),sat=L.tileLayer(SAT,{maxZoom:19,maxNativeZoom:18,attribution:'© Esri, Maxar, Earthstar Geographics'}),str=L.tileLayer(STR,{maxZoom:19,subdomains:'abc',attribution:'© OpenStreetMap, OSM France'});
 [osm,sat,str].forEach(t=>t.on('tileerror',()=>{if(!S.te){S.te=1;toast('Imaginile hărții nu se încarcă. Încearcă varianta Satelit sau verifică internetul.')}}));
 (S.base=='Satelit'?sat:S.base=='Hartă OSM'?str:osm).addTo(MAP);L.control.layers({'Hartă':osm,'Hartă OSM':str,'Satelit':sat},null,{position:'topright'}).addTo(MAP);L.control.zoom({position:'bottomright'}).addTo(MAP);
 MAP.on('baselayerchange',e=>S.base=e.name);
 const pl=S.day?plan(S.day):{out:[]},pts=[];
 pl.out.forEach((s,i)=>{if(!hasC(s.h))return;pts.push([s.h.lat,s.h.lng]);L.marker([s.h.lat,s.h.lng],{icon:ico(i+1,s.v.time?hm(s.v.time):'~'+m2t(s.arr),s.v.urgent?'u':'')}).addTo(MAP).bindPopup(pop(s.h,s.v,s))});
 S.visits.filter(v=>v.day==S.day&&!pend(v)).forEach(v=>{const h=H(v.house_id);if(hasC(h))L.marker([h.lat,h.lng],{icon:ico('',v.status=='done'?'gata':'sărită','d')}).addTo(MAP).bindPopup(pop(h,v))});
 if(S.showAll){const inDay=new Set(S.visits.filter(v=>v.day==S.day).map(v=>v.house_id));
  S.houses.filter(h=>hasC(h)&&!inDay.has(h.id)).forEach(h=>L.circleMarker([h.lat,h.lng],{radius:7,color:'#fff',weight:2,fillColor:'#667085',fillOpacity:.9}).addTo(MAP).bindPopup(pop(h,null,null,S.day)))}
 const line=[...(S.loc&&S.day==today()?[[S.loc.lat,S.loc.lng]]:[]),...pts];
 if(line.length>1)L.polyline(line,{color:'#1d5c47',weight:4,opacity:.75,dashArray:'9 9'}).addTo(MAP);
 drawMe();
 if(!pts.length&&S.day&&!S.mhint){S.mhint=1;toast('Casele din această zi nu au pin. Folosește butonul „fără pin” ca să le pui pe hartă.')}
 if(S.mapDay!=S.day||!S.mv){S.mapDay=S.day;const b=[...pts,...(S.loc?[[S.loc.lat,S.loc.lng]]:[])];if(b.length)MAP.fitBounds(b,{padding:[50,50],maxZoom:17})}
 MAP.on('moveend',()=>{const c=MAP.getCenter();S.mv={c:[c.lat,c.lng],z:MAP.getZoom()}});
 BL=L.layerGroup().addTo(MAP);BB=null;MAP.on('moveend',()=>{clearTimeout(window.bt);window.bt=setTimeout(loadB,500)});const zc=()=>el.classList.toggle('zh',MAP.getZoom()>=18);MAP.on('zoomend',zc);zc();setTimeout(loadB,300);
 MAP.on('click',e=>{if(!S.pin)return;const h=H(S.pin);w('houses','ins',{...h,lat:+e.latlng.lat.toFixed(6),lng:+e.latlng.lng.toFixed(6)});S.pin=null;toast('Pin salvat pentru '+h.name+'.');render()});
 setTimeout(()=>MAP&&MAP.invalidateSize(),60)}

Object.assign(A,{
 loc:()=>{S.center=true;if(S.loc&&MAP){MAP.setView([S.loc.lat,S.loc.lng],17);S.center=false}startGeo();toast(S.loc?'Locația ta e activă.':'Se caută locația...')},
 mday:e=>{S.day=e.dataset.v;render()},
 mapday:e=>{S.day=e.dataset.v;S.tab='map';render()},
 mapall:()=>{S.showAll=!S.showAll;render()},
 pinset:e=>{close();S.pin=e.dataset.id;S.tab='map';render();startGeo();toast('Atinge harta pe locul exact al casei.')},
 pincancel:()=>{S.pin=null;render()},
 nopin:()=>modal(`<h2>Case fără pin</h2><p class="sub">Fără pin, casa nu poate fi pusă pe hartă și nici în calculul distanțelor.</p><button class="btn w" data-a="autoall" style="margin-bottom:12px">Caută automat toate pe adresă</button>${S.houses.filter(h=>!hasC(h)).map(h=>`<div class="row sp card"><div><b>${esc(h.name)}</b><div class="sub">${esc(h.address||'')}</div></div><button class="b" data-a="pinset" data-id="${h.id}">${ic('pin')}Pune pin</button></div>`).join('')}`),
 qa:e=>{document.querySelector('[name=a]').value=e.dataset.v}
});
