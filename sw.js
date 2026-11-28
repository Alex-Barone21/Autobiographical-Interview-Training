/* Offline cache for the Adapted AI Scoring Trainer. Cache name changes with every build. */
var CACHE="ai-trainer-03db2e01b2";
var FILES=["./", "index.html", "app.enc", "manifest.webmanifest", "apple-touch-icon.png", "atkinson-hyperlegible-latin-400-normal.woff2", "atkinson-hyperlegible-latin-700-normal.woff2", "bricolage-grotesque-latin-600-normal.woff2", "bricolage-grotesque-latin-800-normal.woff2", "ibm-plex-mono-latin-400-normal.woff2", "ibm-plex-mono-latin-600-normal.woff2", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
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
