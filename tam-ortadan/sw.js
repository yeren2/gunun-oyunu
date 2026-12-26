/* Bildirim alıcısı. Gelen itme boştur; yazıyı sunucudan yalnızca bu cihazın adresiyle alır. */
const U='https://awlgfkixwdrowxfteejs.supabase.co',A='sb_publishable_5u8Ibf3DTLqoFrmxHuQouQ_lKM1Wu2Z';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{
 let L=[];
 try{const s=await self.registration.pushManager.getSubscription(),r=await fetch(U+'/rest/v1/rpc/bildirim_al',{method:'POST',headers:{'Content-Type':'application/json',apikey:A},body:JSON.stringify({p_uc:s.endpoint})});if(r.ok)L=await r.json()}catch(_){}
 if(!L.length)L=[{tur:'genel',metin:'Arkadaşlarından haber var, bugünkü sıralamaya bak.'}];
 for(const b of L.slice(-4))await self.registration.showNotification('Tam Ortadan',{body:b.metin,icon:'ikon-192.png',tag:b.tur==='gunluk'||b.tur==='genel'?b.tur:b.metin});
})()));
/* öteki oyun da açık olabilir; yalnızca bu uygulamanın penceresini öne getir */
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{for(const c of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(c.url.startsWith(self.registration.scope)&&'focus'in c)return c.focus();return self.clients.openWindow('./')})())});
