// JOS Fit PWA — estrategia de actualización segura
const CACHE_NAME='josfit-pwa-v1-25-1';
const APP_SHELL=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./foods-mx.json','./exercises-visuals.json'];
const BARCODE_LIB='https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js';
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await Promise.all(APP_SHELL.map(async resource=>{try{await cache.add(resource)}catch(error){console.warn('No se pudo cachear',resource,error)}}));try{await cache.add(BARCODE_LIB)}catch(error){console.warn('Lector de código no pudo pre-cachearse',error)}await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(key=>key.startsWith('josfit-pwa-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));await self.clients.claim()})()));
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(request.mode==='navigate'||url.pathname.endsWith('/index.html')){event.respondWith((async()=>{try{const fresh=await fetch(request,{cache:'no-store'});if(fresh&&fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put('./index.html',fresh.clone());return fresh}}catch(error){}const cache=await caches.open(CACHE_NAME);return(await cache.match('./index.html'))||(await cache.match('./'))||Response.error()})());return}
 event.respondWith((async()=>{const cache=await caches.open(CACHE_NAME),cached=await cache.match(request);if(cached)return cached;try{const response=await fetch(request);if(response&&response.ok)cache.put(request,response.clone());return response}catch(error){return Response.error()}})())
});
self.addEventListener('notificationclick',event=>{if(!event.notification.data||!event.notification.data.josLocal)return;event.notification.close();event.waitUntil((async()=>{const all=await clients.matchAll({type:'window',includeUncontrolled:true});for(const c of all){if('focus'in c)return c.focus()}return clients.openWindow('./index.html')})())});
