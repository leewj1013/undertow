const root=new URL(self.registration.scope)
const prefix='undertow-'+root.pathname+'-'
const cacheName=prefix+'45'
const files=["01-neoul.webp","01-old-town.webp","02-jipgedeung.webp","02-wind-farm.webp","03-floodgate.webp","03-imugi.webp","boss0.webp","boss1.webp","boss2.webp","boss3.webp","boss4.webp","boss5.webp","boss6.webp","cover.webp","enemy-mine.webp","enemy-scout.webp","enemy-turret.webp","enemy4-main.webp","enemy4.webp","enemy5-main.webp","enemy5.webp","enemy6-main.webp","enemy6.webp","enemyFx21.webp","fleet1.webp","fleet2.webp","fleet3.webp","fx20.webp","game.css","game.js?v=45","haejin18-ship.webp","haejin18.webp","icon-180.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","narin-ship.webp","narin.webp","rin27-ship.webp","rin27.webp","route1.webp","route2.webp","route3.webp","sea0.webp","sea1.webp","sea2.webp","sea3.webp","sea4.webp","sea5.webp","sea6.webp","seoha-ship.webp","seoha.webp","seraph26.webp","sol18-ship.webp","sol18.webp","taeo-ship.webp","taeo.webp","u30.webp","u31.webp","u32.webp","u33.webp","u34.webp","u35.webp","u36.webp","u37.webp","u38.webp","u39.webp","u40.webp","u41.webp","u42.webp","u43.webp","u44.webp","u45.webp","u46.webp","u47.webp","u48.webp","u49.webp","u50.webp","u51.webp","u52.webp","u53.webp","u54.webp","u55.webp","u56.webp","u57.webp","u58.webp","u59.webp","u60.webp","u61.webp","u62.webp","u63.webp","u64.webp","u65.webp","wing26.webp","yul18-ship.webp","yul18.webp","zone4-main.webp","zone4.webp","zone5-main.webp","zone5.webp","zone6-main.webp","zone6.webp"]
const paths=new Map(files.map(name=>[new URL(name,root).pathname,name]))
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName)
 // Only activate a complete release. Keep the prior release intact on failure.
 await cache.addAll(files.map(name=>new Request(new URL(name,root),{cache:name.endsWith('.webp')?'default':'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 if(e.data==='version'&&e.ports[0])e.ports[0].postMessage(45)
})
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url)
 if(req.method!=='GET'||url.origin!==root.origin||req.headers.has('range'))return
 const name=url.pathname===root.pathname?'index.html':paths.get(url.pathname)
 if(!name||name==='game.js?v=45'&&url.search!=='?v=45')return
 event.respondWith((async()=>{
 const key=new URL(name,root).href
 const cache=await caches.open(cacheName)
 const hit=await cache.match(key)
 if(name==='index.html'&&req.mode==='navigate'){
  try{
   const response=await fetch(req,{cache:'no-cache'})
   if(response.ok)return response
   if(!hit)return response
  }catch(err){if(!hit)throw err}
 }
 if(hit)return hit
 const res=await fetch(req)
 if(res.ok&&url.href===key)await cache.put(key,res.clone())
 return res
 })())
})
