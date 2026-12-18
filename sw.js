const root=self.registration.scope
const prefix='astra367:'+root+':'
const name=prefix+'1'
const files=['index.html','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'].map(f=>new URL(f,root).href)
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name)
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 url.search='';url.hash=''
 const key=url.href===root?files[0]:url.href
 if(!files.includes(key))return
 e.respondWith((async()=>{
 const cache=await caches.open(name)
 const saved=await cache.match(key)
 if(saved)return saved
 return fetch(e.request)
 })())
})
