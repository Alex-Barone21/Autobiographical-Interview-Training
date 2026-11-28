/* Offline cache for the Adapted AI Scoring Trainer. Cache name changes with every build. */
var CACHE="ai-trainer-e0bd2398f2";
var FILES=["./", "index.html", "app.enc", "manifest.webmanifest", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/bricolage-grotesque-latin-600-normal.woff2", "fonts/bricolage-grotesque-latin-800-normal.woff2", "fonts/ibm-plex-mono-latin-400-normal.woff2", "fonts/ibm-plex-mono-latin-600-normal.woff2", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf("ai-trainer-")===0&&k!==CACHE}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var req=e.request;if(req.method!=="GET")return;
  var url=new URL(req.url);if(url.origin!==self.location.origin)return;
  if(req.mode==="navigate"){
    e.respondWith(caches.match("./",{ignoreSearch:true}).then(function(hit){
      return hit||fetch(req)}).catch(function(){return fetch(req)}));return}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(function(hit){return hit||fetch(req)}));
});
