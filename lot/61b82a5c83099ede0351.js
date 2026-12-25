// Multi-file launch for the hosted edition. The offline build has no network path.
(async function boot(manifest){
 const el=id=>document.getElementById(id);
 let cn=false;
 try{cn=localStorage.getItem('anchor17.language')==='zh'}catch{}
 document.documentElement.lang=cn?'zh-CN':'en';
 const label=(en,zh)=>cn?zh:en;
 if(cn)for(const el of document.querySelectorAll('#arrival [data-zh]')){
  el.dataset.original=el.textContent;el.textContent=el.dataset.zh
 }
 const track=el('progress').firstElementChild;
 const total=manifest.parts.reduce((n,p)=>n+p.size,0);
 let done=0;
 function progress(){
  if(failed)return;
  const pct=Math.min(99,Math.floor(100*done/total));
  track.style.animation='none';
  track.style.width=Math.max(2,pct)+'%';
  el('loading').textContent=label('Loading the lot','正在载入停车场')+'　'+pct+'%';
 }
 function getScript(){
  return new Promise((resolve,reject)=>{
   const s=document.createElement('script');
   s.src=manifest.entry;s.async=true;s.onload=resolve;s.onerror=reject;
   document.head.append(s)
  })
 }
 async function fetchPart(p){
  const abort=new AbortController();
  let timer;
  const reset=()=>{clearTimeout(timer);timer=setTimeout(()=>abort.abort(),40000)};
  reset();
  let cursor=0;
  try{
   const response=await fetch(p.url,{signal:abort.signal,cache:'force-cache'});
   if(!response.ok)throw Error('Download '+response.status);
   const raw=new Uint8Array(p.size);
   if(response.body?.getReader){
    const reader=response.body.getReader();
    for(;;){
     const {done:last,value}=await reader.read();
     if(last)break;
     reset();raw.set(value,cursor);cursor+=value.length;done+=value.length;progress()
    }
   }else{
    const buf=await response.arrayBuffer();
    raw.set(new Uint8Array(buf));cursor=buf.byteLength;done+=cursor;progress()
   }
   if(cursor!==p.size)throw Error('Incomplete');
   for(const [name,offset,length,zip] of p.files)window.PACK[name]={bytes:raw.subarray(offset,offset+length),zip};
  }catch(e){done-=cursor;progress();throw e}finally{clearTimeout(timer)}
 }
 let failed=false;
 try{
  if(!window.WebGL2RenderingContext){el('loading').textContent=label('Open in Chrome or Safari with WebGL 2 enabled.','请在开启 WebGL 2 的 Chrome 或 Safari 中打开。');el('progress').hidden=true;return}
  window.PACK=Object.create(null);
  progress();
  const queue=manifest.parts.slice();
  async function take(){
   while(queue.length&&!failed){
    const p=queue.shift();
    try{await fetchPart(p)}catch{if(!failed)await fetchPart(p)}
   }
  }
  await Promise.all(Array.from({length:4},take));
  track.style.width='100%';
  el('loading').textContent=label('Setting up the fleet','正在部署车阵');
  await getScript();
 }catch{
  failed=true;
  el('progress').hidden=true;
  const retry=document.createElement('button');
  retry.className='primary';retry.style.marginTop='18px';
  retry.textContent=label('Retry','重试');retry.onclick=()=>location.reload();
  el('loading').textContent=label('Download interrupted. Check your connection.','资源下载中断，请检查网络。');
  el('load').firstElementChild.append(retry);
 }
})({"entry":"./lot/44f0f44980d80404b160.js","parts":[{"size":4601985,"files":[["city.hdr",0,4601985,1]],"url":"./lot/7fd31acd487baaa3aa1a.bin"},{"size":2599936,"files":[["car0.bin",0,2461509,1],["voiceGuide.mp3",2461509,138427,0]],"url":"./lot/f952257b9af9471ae6a2.bin"},{"size":2590473,"files":[["car1.bin",0,2370307,1],["car2.lod.bin",2370307,214386,1],["tire.webp",2584693,3802,0],["car2.json",2588495,311,1],["car5.json",2588806,310,1],["car3.json",2589116,308,1],["car6.json",2589424,305,1],["car4.json",2589729,300,1],["car0.json",2590029,230,1],["car1.json",2590259,214,1]],"url":"./lot/55e80b4b1ee503f64bb7.bin"},{"size":2597943,"files":[["road-n.jpg",0,1240122,0],["score.wav",1240122,1175178,0],["crown.bin",2415300,182643,1]],"url":"./lot/5dcab9ec0098d4e0705f.bin"},{"size":2576116,"files":[["car2.bin",0,993284,1],["car5.bin",993284,965882,1],["twigs.png",1959166,616950,0]],"url":"./lot/752c885958e44a2e1e36.bin"},{"size":2577778,"files":[["grass.jpg",0,955945,0],["car3.bin",955945,926066,1],["armory.glb",1882011,485480,1],["car6.lod.bin",2367491,210287,1]],"url":"./lot/e029ee05c83dcfeeacdf.bin"},{"size":2592906,"files":[["car6.bin",0,921180,1],["car4.bin",921180,913416,1],["road.jpg",1834596,731707,0],["sfx.wav",2566303,26603,1]],"url":"./lot/7230c5e7d92e3f5a8d87.bin"},{"size":2599278,"files":[["bark.jpg",0,863246,0],["car0.lod.bin",863246,346821,1],["car1.lod.bin",1210067,337071,1],["branches.glb",1547138,328647,1],["seatAO.webp",1875785,265668,0],["cabin.webp",2141453,258696,0],["car3.lod.bin",2400149,199129,1]],"url":"./lot/9d1d119f463d7c04c073.bin"},{"size":2596823,"files":[["park.wav",0,249145,0],["car5.lod.bin",249145,203100,1],["radiance.bin",452245,201218,1],["car4.lod.bin",653463,198332,1],["cityfx.wav",851795,181568,1],["voice17.mp3",1033363,167277,0],["seatN.webp",1200640,144796,0],["voice13.mp3",1345436,142893,0],["voice1.mp3",1488329,142125,0],["voice16.mp3",1630454,140781,0],["dash.webp",1771235,129702,0],["voice18.mp3",1900937,129069,0],["voice34.mp3",2030006,126381,0],["voice4.mp3",2156387,119853,0],["voice31.mp3",2276240,117357,0],["voice2.mp3",2393597,112749,0],["voice21.mp3",2506346,90477,0]],"url":"./lot/9fb052a2e3fd61434e3a.bin"},{"size":1447482,"files":[["voice35.mp3",0,111597,0],["car1.ao.bin",111597,111494,1],["car0.ao.bin",223091,110094,1],["voice5.mp3",333185,110061,0],["voice32.mp3",443246,107757,0],["voice14.mp3",551003,105453,0],["voice3.mp3",656456,101997,0],["guns.wav",758453,97925,1],["voice20.mp3",856378,95661,0],["win.wav",952039,84116,0],["trunk.glb",1036155,74816,1],["bursts.wav",1110971,70894,1],["car2.ao.bin",1181865,47380,1],["car5.ao.bin",1229245,45335,1],["car4.ao.bin",1274580,44571,1],["car3.ao.bin",1319151,44396,1],["car6.ao.bin",1363547,42083,1],["theft.wav",1405630,41852,0]],"url":"./lot/fc07a2170dcf596d2a99.bin"}]});
