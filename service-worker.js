// HEART RATE 공개 페이지용 오프라인 캐시. 암호화된 페이지·암호화 음원(.bin)만 저장한다(평문·암호·세이브는 다루지 않음).
const V='980329d2fa50',C='hr-pages-'+V;
const CORE=['./','./index.html','./manifest.webmanifest','./assets/icon.svg','./assets/icon-180.png','./assets/icon-192.png','./assets/icon-512.png'];
const AUDIO=["./assets/audio/heart-rate-intro.bin?v=980329d2fa50","./assets/audio/heart-rate-in-game.bin?v=980329d2fa50"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE).then(()=>Promise.all(AUDIO.map(u=>c.add(u).catch(()=>{}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('hr-pages-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const timeout=(p,ms)=>new Promise((res,rej)=>{const t=setTimeout(()=>rej(new Error('timeout')),ms);p.then(r=>{clearTimeout(t);res(r)},e=>{clearTimeout(t);rej(e)})});
self.addEventListener('message',e=>{if(e.data==='hr-status')caches.open(C).then(async c=>{const miss=[];for(const u of [...CORE,...AUDIO])if(!await c.match(u))miss.push(u);e.source&&e.source.postMessage({type:'hr-status',build:V,ready:!miss.length,missing:miss.length})})});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const url=new URL(r.url);if(url.origin!==location.origin)return;
 const page=r.mode==='navigate'||/\/(index\.html)?$/.test(url.pathname);
 if(page){e.respondWith(timeout(fetch(r,{cache:'no-cache'}),5000).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put('./index.html',cp))}return res}).catch(()=>caches.open(C).then(c=>c.match('./index.html')).then(m=>m||caches.match(r)).then(m=>m||new Response('오프라인입니다. 인터넷에 연결된 상태로 한 번 열어 주세요.',{status:503,headers:{'content-type':'text/plain; charset=utf-8'}}))));return}
 e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&res.status===200)c.put(r,res.clone());return res}))))});
