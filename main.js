if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
navigator.permissions?.query({name:'geolocation'}).then(p=>{if(p.state=='granted')startGeo()}).catch(()=>{});
(async()=>{const{data:{session}}=await sb.auth.getSession();if(!session)return loginView();S.uid=session.user.id;start()})();
