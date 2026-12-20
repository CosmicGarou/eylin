// Keep the GitHub Pages catalogue current. Leave audio streaming and byte ranges to the browser.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request;
 if(r.mode==='navigate'&&r.method==='GET'&&r.url.startsWith(self.registration.scope))
  event.respondWith(fetch(r,{cache:'no-cache'}));
});
