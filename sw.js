// Lets the site open without internet. FILES and V are written by tools/release.mjs.
const V=30,FILES=["./","./assets/icon.svg","./assets/icon-192.png","./manifest.webmanifest","./assets/app.css?v=30","./subjects.js?v=30","./assets/camel.js?v=30","./assets/map.js?v=30","./assets/app.js?v=30","./english/","./english/data.js?v=30","./arabic/","./arabic/data.js?v=30","./assets/fonts/baloo-arabic.woff2","./assets/fonts/baloo-latin.woff2","./assets/fonts/cairo-arabic.woff2","./assets/fonts/plex-latin-400.woff2","./assets/fonts/plex-latin-600.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open('g5-'+V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('g5-')&&n!='g5-'+V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 // pages: newest first, the saved copy when offline or slow. Files: saved copy first (their address changes with every release).
 if(r.mode=='navigate')e.respondWith((async()=>{const old=await caches.match(r,{ignoreSearch:true}),t=new AbortController(),k=old&&setTimeout(()=>t.abort(),4000);
  try{const n=await fetch(r.url,{cache:'no-cache',signal:t.signal});clearTimeout(k);if(n.ok)return n;return old||n}catch(x){return old||Response.error()}})());
 else e.respondWith(caches.match(r).then(c=>c||fetch(r)))});
