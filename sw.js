/* Burrowbrook: keeps a copy of the game so it opens with no signal. The network always comes first, so a new version shows up
   as soon as there is one; the kept copy is only used when the network can't be reached. Saves and reports are never touched. */
var CACHE='burrowbrook-page-v1';
self.addEventListener('install',function(e){self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'){return;}var u;try{u=new URL(r.url);}catch(x){return;}if(u.origin!==self.location.origin){return;}
  e.respondWith(fetch(r).then(function(resp){if(resp&&resp.ok&&resp.type==='basic'){var c=resp.clone();caches.open(CACHE).then(function(ch){ch.put(u.origin+u.pathname,c);});}return resp;})
    .catch(function(){return caches.match(u.origin+u.pathname).then(function(m){return m||caches.match(u.origin+u.pathname.replace(/[^\/]*$/,'')+'index.html');});}));});
