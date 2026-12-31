/*
COPYRIGHT (c) 2026 Rev. Dr. Chris Johnson, Ph.D. - Chris Ministries Online Community (CEAM).
ALL RIGHTS RESERVED. PROPRIETARY AND CONFIDENTIAL.
WARNING: No part of this software or its teachings may be copied, cloned, modified,
hosted, shared as source, sold or republished without the owner's written permission.
Unauthorised use may lead to legal action.
*/
const SHELL='shell-v25',MEDIA='media-v1';
const FILES=['./','index.html','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==SHELL&&n!==MEDIA).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
const r=e.request;if(r.method!=='GET')return;
const m=new URL(r.url).pathname.match(/\/p\/([^/]+)/);if(r.mode==='navigate'&&m){e.respondWith(Response.redirect('/?p='+m[1]));return}
if(r.destination==='image'){e.respondWith(caches.open(MEDIA).then(async c=>{const hit=await c.match(r);if(hit)return hit;const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}));return}
if(new URL(r.url).origin!==location.origin||r.url.includes('admin'))return;
e.respondWith(fetch(r).then(n=>{if(n.ok){const k=n.clone();caches.open(SHELL).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
});
