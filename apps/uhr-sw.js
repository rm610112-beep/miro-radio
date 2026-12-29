var C='miro-uhr-v3';
var ASSETS=['./uhr.html','./uhr.webmanifest','./uhr-icon-192.png','./uhr-icon-512.png','./keepawake.mp4','./keepawake.webm'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(ASSETS);}).catch(function(){}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.map(function(k){if(k!==C)return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var req=e.request;
  // HTML/Seite immer frisch holen (damit Updates ankommen), sonst Cache zuerst
  if(req.mode==='navigate' || (req.destination==='document')){
    e.respondWith(fetch(req).then(function(r){var cp=r.clone();caches.open(C).then(function(c){c.put(req,cp);});return r;}).catch(function(){return caches.match(req).then(function(r){return r||caches.match('./uhr.html');});}));
    return;
  }
  e.respondWith(caches.match(req).then(function(r){return r||fetch(req);}));
});
