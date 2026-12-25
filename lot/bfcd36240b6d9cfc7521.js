// Multi-file launch for the hosted edition. The offline build has no network path.
(async function boot(manifest){
 const el=id=>document.getElementById(id);
 let cn=false;
 try{cn=localStorage.getItem('anchor17.language')==='zh'}catch{}
 document.documentElement.lang=cn?'zh-CN':'en';
 const label=(en,zh)=>cn?zh:en;
 if(cn)el('load').querySelector('h1').textContent='白昼锚点';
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
})({"entry":"./lot/52b5b2c2bb3aa23d3dcc.js","parts":[{"size":4601985,"files":[["city.hdr",0,4601985,1]],"url":"./lot/7fd31acd487baaa3aa1a.bin"},{"size":2596920,"files":[["car0.bin",0,2461509,1],["dash.webp",2461509,129702,0],["tire.webp",2591211,3802,0],["car6.json",2595013,303,1],["car2.json",2595316,296,1],["car3.json",2595612,290,1],["car4.json",2595902,289,1],["car5.json",2596191,285,1],["car0.json",2596476,230,1],["car1.json",2596706,214,1]],"url":"./lot/ef89495a1f6502894a9a.bin"},{"size":2594802,"files":[["car1.bin",0,2370307,1],["crown.bin",2370307,182643,1],["theft.wav",2552950,41852,0]],"url":"./lot/4905a4a45cb6bb707c4c.bin"},{"size":2600000,"files":[["car2.bin",0,1248281,1],["road-n.jpg",1248281,1240122,0],["voice35.mp3",2488403,111597,0]],"url":"./lot/78ec21e73f8b7cf2809f.bin"},{"size":2586665,"files":[["car4.bin",0,1229919,1],["score.wav",1229919,1175178,0],["cityfx.wav",2405097,181568,1]],"url":"./lot/fdcac26973c4e8321b92.bin"},{"size":2590802,"files":[["car5.bin",0,1151347,1],["car3.bin",1151347,1147184,1],["seatAO.webp",2298531,265668,0],["sfx.wav",2564199,26603,1]],"url":"./lot/c95760e779d44bd11fb8.bin"},{"size":2598056,"files":[["car6.bin",0,1088175,1],["grass.jpg",1088175,955945,0],["armory.glb",2044120,485480,1],["car3.ao.bin",2529600,68456,1]],"url":"./lot/c06c521ef51a3c8fbf45.bin"},{"size":2558724,"files":[["bark.jpg",0,863246,0],["road.jpg",863246,731707,0],["twigs.png",1594953,616950,0],["car0.lod.bin",2211903,346821,1]],"url":"./lot/ef5e145c091067bb9acb.bin"},{"size":2598474,"files":[["car1.lod.bin",0,337071,1],["branches.glb",337071,328647,1],["cabin.webp",665718,258696,0],["park.wav",924414,249145,0],["car4.lod.bin",1173559,176052,1],["car2.lod.bin",1349611,172462,1],["car5.lod.bin",1522073,171278,1],["car6.lod.bin",1693351,167519,1],["voice17.mp3",1860870,167277,0],["car3.lod.bin",2028147,156257,1],["seatN.webp",2184404,144796,0],["voice13.mp3",2329200,142893,0],["voice34.mp3",2472093,126381,0]],"url":"./lot/4b0b80801501cf543630.bin"},{"size":2209926,"files":[["voice1.mp3",0,142125,0],["voice16.mp3",142125,140781,0],["voice18.mp3",282906,129069,0],["voice4.mp3",411975,119853,0],["voice31.mp3",531828,117357,0],["voice2.mp3",649185,112749,0],["car1.ao.bin",761934,111494,1],["car0.ao.bin",873428,110094,1],["voice5.mp3",983522,110061,0],["voice32.mp3",1093583,107757,0],["voice14.mp3",1201340,105453,0],["voice3.mp3",1306793,101997,0],["guns.wav",1408790,97925,1],["voice20.mp3",1506715,95661,0],["voice21.mp3",1602376,90477,0],["win.wav",1692853,84116,0],["car4.ao.bin",1776969,77111,1],["car2.ao.bin",1854080,76230,1],["trunk.glb",1930310,74816,1],["bursts.wav",2005126,70894,1],["car5.ao.bin",2076020,68156,1],["car6.ao.bin",2144176,65750,1]],"url":"./lot/d13c09c687d90c98e544.bin"}]});
