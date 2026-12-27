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
  window.assembly?.progress(Math.floor(pct*.93));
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
  if(!window.WebGL2RenderingContext){window.assembly?.stop();el('loading').textContent=label('Open in Chrome or Safari with WebGL 2 enabled.','请在开启 WebGL 2 的 Chrome 或 Safari 中打开。');el('progress').hidden=true;return}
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
  window.assembly?.progress(94,el('loading').textContent);
  await getScript();
 }catch{
  failed=true;window.assembly?.stop();
  el('progress').hidden=true;
  const retry=document.createElement('button');
  retry.className='primary';retry.style.marginTop='18px';
  retry.textContent=label('Retry','重试');retry.onclick=()=>location.reload();
  el('loading').textContent=label('Download interrupted. Check your connection.','资源下载中断，请检查网络。');
  el('load').firstElementChild.append(retry);
 }
})({"entry":"./lot/eb9bfa0945b72db555ed.js","parts":[{"size":4601985,"files":[["city.hdr",0,4601985,1]],"url":"./lot/7fd31acd487baaa3aa1a.bin"},{"size":2596991,"files":[["car0.bin",0,2461509,1],["dash.webp",2461509,129702,0],["tire.webp",2591211,3802,0],["car2.json",2595013,311,1],["car5.json",2595324,310,1],["car3.json",2595634,308,1],["car6.json",2595942,305,1],["car4.json",2596247,300,1],["car0.json",2596547,230,1],["car1.json",2596777,214,1]],"url":"./lot/baa93447bfeeab54f14e.bin"},{"size":2584693,"files":[["car1.bin",0,2370307,1],["car2.lod.bin",2370307,214386,1]],"url":"./lot/917f02b8fc4e81d5b983.bin"},{"size":2597943,"files":[["road-n.jpg",0,1240122,0],["score.wav",1240122,1175178,0],["crown.bin",2415300,182643,1]],"url":"./lot/5dcab9ec0098d4e0705f.bin"},{"size":2576116,"files":[["car2.bin",0,993284,1],["car5.bin",993284,965882,1],["twigs.png",1959166,616950,0]],"url":"./lot/752c885958e44a2e1e36.bin"},{"size":2585620,"files":[["grass.jpg",0,955945,0],["car3.bin",955945,926066,1],["voiceGuide.mp3",1882011,493322,0],["car6.lod.bin",2375333,210287,1]],"url":"./lot/2667287aece6b4ef4f09.bin"},{"size":2592906,"files":[["car6.bin",0,921180,1],["car4.bin",921180,913416,1],["road.jpg",1834596,731707,0],["sfx.wav",2566303,26603,1]],"url":"./lot/7230c5e7d92e3f5a8d87.bin"},{"size":2598999,"files":[["bark.jpg",0,863246,0],["armory.glb",863246,485480,1],["salute.mp3",1348726,384813,0],["car0.lod.bin",1733539,346821,1],["car1.lod.bin",2080360,337071,1],["cityfx.wav",2417431,181568,1]],"url":"./lot/f97f76dcdf09e3b3c61f.bin"},{"size":2598951,"files":[["branches.glb",0,328647,1],["seatAO.webp",328647,265668,0],["cabin.webp",594315,258696,0],["park.wav",853011,249145,0],["car5.lod.bin",1102156,203100,1],["radiance.bin",1305256,201218,1],["car3.lod.bin",1506474,199129,1],["car4.lod.bin",1705603,198332,1],["voice17.mp3",1903935,167277,0],["seatN.webp",2071212,144796,0],["voice13.mp3",2216008,142893,0],["voice1.mp3",2358901,142125,0],["guns.wav",2501026,97925,1]],"url":"./lot/1595ff7b0f51cc0a6ff2.bin"},{"size":2265297,"files":[["voice16.mp3",0,140781,0],["voice18.mp3",140781,129069,0],["voice34.mp3",269850,126381,0],["voice4.mp3",396231,119853,0],["voice31.mp3",516084,117357,0],["voice2.mp3",633441,112749,0],["voice35.mp3",746190,111597,0],["car1.ao.bin",857787,111494,1],["car0.ao.bin",969281,110094,1],["voice5.mp3",1079375,110061,0],["voice32.mp3",1189436,107757,0],["voice14.mp3",1297193,105453,0],["voice3.mp3",1402646,101997,0],["voice20.mp3",1504643,95661,0],["voice21.mp3",1600304,90477,0],["win.wav",1690781,84116,0],["stance.bin",1774897,79073,1],["trunk.glb",1853970,74816,1],["bursts.wav",1928786,70894,1],["car2.ao.bin",1999680,47380,1],["car5.ao.bin",2047060,45335,1],["car4.ao.bin",2092395,44571,1],["car3.ao.bin",2136966,44396,1],["car6.ao.bin",2181362,42083,1],["theft.wav",2223445,41852,0]],"url":"./lot/2d4f5a3e3ab3d67918e9.bin"}]});
