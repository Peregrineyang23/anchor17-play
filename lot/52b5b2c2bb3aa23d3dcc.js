(function(){let e=`anchor17.language`,t=!0;try{t=localStorage.getItem(e)!==`zh`}catch{}let n=(e,n)=>t?n:e;function r(n){t=!!n;try{localStorage.setItem(e,t?`en`:`zh`)}catch{}o()}let i=[];function a(){for(let e of document.querySelectorAll(`[data-zh],[data-zh-title],[data-zh-label]`)){for(let[t,r]of[[`title`,`zhTitle`],[`aria-label`,`zhLabel`]])if(r in e.dataset){let a=e.getAttribute(t);i.push(()=>e.setAttribute(t,n(e.dataset[r],a)))}if(e.dataset.zh){let t=[...e.childNodes].find(e=>e.nodeType===3&&e.nodeValue.trim());if(!t)throw Error(`Missing text on `+e.id);let r=t.nodeValue;i.push(()=>t.nodeValue=n(e.dataset.zh,r))}}o()}function o(){document.documentElement.lang=t?`en`:`zh-CN`,document.title=n(`白昼锚点 · ANCHOR 17`,`ANCHOR 17 · Parking Lot Defense`);for(let e of i)e();let e=document.getElementById(`language`);e.textContent=n(`EN`,`中文`),e.lang=n(`en`,`zh-CN`),e.title=n(`切换至英文 · B`,`Switch to Chinese · B`),e.setAttribute(`aria-label`,n(`Switch to English`,`切换至中文`))}let s={运动轿车:`Sport sedan`,掀背跑车:`Fastback`,"越野 SUV":`SUV`,短轴两厢车:`Hatchback`,双排皮卡:`Crew cab`,"商务 MPV":`MPV`,高顶厢式车:`High-roof van`,脉冲激光:`Pulse laser`,霜锁炮:`Cryo gun`,电弧炮:`Arc gun`,电磁炮:`Railgun`,动能炮:`Cannon`,追猎导弹:`Missiles`,应急脉冲:`Backup pulse`,"速射 · 近防":`Rapid fire`,"冰结 · 减速":`Freeze`,"连锁 · 清群":`Chain hit`,"蓄能 · 贯穿":`Pierce`,"实弹 · 爆破":`Blast`,"追踪 · 对空":`Homing`,速射增幅:`Faster fire`,双束灼穿:`Twin lasers`,扩大冰域:`Wider field`,深度冻结:`Deep freeze`,连锁三机:`3 targets`,连锁四机:`4 targets`,连锁五机:`5 targets`,贯穿三机:`Triple pierce`,超导贯穿:`Heavy pierce`,冲击扩散:`Shockwave`,重型破片:`Shrapnel`,强化制导:`Guidance`,双弹齐射:`Twin salvo`,巡卫机甲:`Sentry`,探机:`Scout`,疾翼:`Dart`,甲卫:`Guard`,母机:`Carrier`,步行机兵:`Walker`,围猎蛛:`Crawler`,攻城重装:`Siege bot`,晴日下午:`Sunny`,流云:`Clouds`,风起:`Wind`,太阳雨:`Sunshower`,金色斜阳:`Golden hour`,骤雨:`Downpour`,蓝调暮色:`Blue hour`,城市夜幕:`City lights`,凌晨冷雨:`Cold rain`,破晓:`Daybreak`,空车亮灯:`First Light`,两束远光:`High Beams`,反光:`Glare`,沉重来客:`Heavy Metal`,树梢之上:`Above Us`,雨声之下:`Under Cover`,最后一排:`Back Row`,熄灯之后:`Lights Out`,破晓之前:`Before Dawn`,借来的一秒:`One Second`,夜间巡卫:`Night Watch`,西侧车道:`West lane`,东西夹击:`Both gates`,疾翼突袭:`Dart rush`,甲卫压境:`Armor column`,南北增援:`Air raid`,围猎蛛群:`Crawler swarm`,四向合围:`Surrounded`,机械纵队:`Bot convoy`,重装交叉火力:`Crossfire`,母机降临:`Carrier inbound`,"达到 2 连击":`Chain 2 kills`,"达到 3 连击":`Chain 3 kills`,"拦下 3 架疾翼":`Stop 3 Darts`,"在外圈击毁 2 架甲卫":`Kill 2 Guards at range`,"高空拦截 4 架":`Hit 4 high fliers`,"达到 6 连击":`Chain 6 kills`,"本波受损不超过 10":`Take ≤10 damage`,"在外圈击毁 5 台机兵":`Kill 5 Walkers at range`,"在外圈击毁 3 台重装":`Kill 3 siege bots at range`,母机接近前将其击毁:`Kill the Carrier early`,"守住红色 P17。青蓝色机兵会向车阵开火，点它集火。":`Defend red P17. Tap the blue Walker to focus fire.`,"两端同时入侵。电磁炮能贯穿同一车道的目标。":`Both gates! Railguns pierce enemies in a line.`,"金色疾翼冲得很快。用霜锁炮截住它们。":`Golden Darts move fast. Slow them with a cryo gun.`,"紫色甲卫会替后排挡火。电磁炮和动能炮能破甲。":`Purple Guards block the gate. Use railguns or cannons.`,"抬头，树梢上也有。追猎导弹优先拦截高空目标。":`Over the trees! Missiles prioritize high fliers.`,"绿蛛会扑向附近的车。用动能炮压住地面，再用脉冲打断。":`Crawlers leap at cars. Use cannons and interrupt with EMP.`,"攻城重装正架起臼炮。看准红色落点，在发射前击毁它。":`Siege bots are setting up. Watch for red circles and fire first.`,"城市断电，机兵从车道两端列队突进。用反应护板降低车损。":`Blackout. Walkers on both sides. Fit reactive armor.`,"看见橙红光圈就集火重装。六级车辆可展开巡卫机甲。":`Red circles mean incoming shells. Deploy a level 6 Sentry.`,"东侧母机正在校时。用脉冲打断干扰，把这一秒还回来。":`Carrier to the east! Interrupt its jammer with EMP.`},c=e=>t?s[e]??e:e,l=[`All the clocks stopped. Except P17’s. It ticked one second further. Guard the red car until we know who came for that second.`,`An empty car across the aisle called. “Forget about me. More coming from the right.”`,`The windshield saw the Darts before we did. A cryo gun near the lane can slow a whole swarm.`,`Something in the silver car’s mirror is shielding the Scouts. Tag the purple Guard and focus fire.`,`Something tore through the treetops. They’re diving over the far row from two new directions.`,`We moved the good guns to one car and left a lane wide open. Take over an unarmed car and use its backup pulse.`,`A message from your future self lit up every dash. Something heavy landed. Even the air inside the red circles went still.`,`The city went dark, floor by floor. Our lights came on. Two columns of blue Walkers followed our headlights.`,`The doors split open. Wheels rose to shoulder height. Deploy a Sentry where the lanes meet and stop the shelling.`,`The Carrier can turn time back. Defend P17 and finish off its escort. We’re taking that second back.`],u={P1:[`Tow`,`拖钩`,{entry:[`Mortar locking on!`,`迫击炮在瞄准！`,.2,1.995],pilot:[`Ready to haul.`,`随时能干活。`,2.405,1.892],spot:[`Target in sight.`,`目标进入视野。`,4.507,1.895],copy:[`I've got it too.`,`我也锁定了。`,6.612,2.135],hit:[`Might need a tow.`,`我可能也得叫拖车了。`,8.957,2.082],kill:[`Who's next?`,`下一个谁来？`,11.249,1.635],mech:[`No jack required.`,`不用千斤顶了。`,13.094,1.582],danger:[`Watch the impact zone!`,`注意弹着区！`,14.886,2.582]}],P2:[`Relay`,`中继`,{entry:[`Mark it. I'll relay.`,`标记它，我来转发。`,.2,1.98],pilot:[`Channel open.`,`频道已接通。`,2.39,1.032],spot:[`Coordinates sent.`,`坐标已发。`,3.632,1.142],copy:[`Reading you loud and clear.`,`收到，非常清楚。`,4.984,1.887],hit:[`That sounded expensive.`,`听着就很贵。`,7.081,1.517],kill:[`Case closed.`,`结案。`,8.808,1.062],mech:[`I see everything now.`,`现在全看见了。`,10.08,1.607],counter:[`Signal's back. Hit them!`,`信号恢复。开火！`,11.897,1.897]}],P3:[`Coach`,`领队`,{entry:[`Nobody open a door.`,`谁都不许开门。`,.2,1.632],pilot:[`Buckle up, everyone.`,`全员系好安全带。`,2.042,1.372],spot:[`See that? Sending it over.`,`看到了？传给你。`,3.624,2.167],copy:[`I've got your signal.`,`信号收到了。`,6.001,1.632],hit:[`Everyone okay back there?`,`后排都还好吗？`,7.843,1.642],kill:[`Class dismissed.`,`下课。`,9.695,1.167],mech:[`Watch your step.`,`站稳了。`,11.072,1.382]}],P4:[`Parcel`,`包裹`,{entry:[`Incoming from above.`,`空中来袭。`,.2,1.74],pilot:[`Passenger secured.`,`乘员到位。`,2.15,1.495],spot:[`Forwarding location.`,`转发位置。`,3.855,1.415],copy:[`Location received.`,`已收到位置。`,5.48,1.542],hit:[`Contents may have shifted.`,`货物可能移位。`,7.232,2.08],kill:[`Returned to the sender.`,`原路退回。`,9.522,1.707],mech:[`Oversized package.`,`超大件。`,11.439,1.22],east:[`East entrance breached.`,`东入口失守。`,12.869,1.815]}],P5:[`Lookout`,`瞭望`,{entry:[`Stun it before it fires.`,`它开火前先震住它。`,.2,2.245],pilot:[`You take the shot.`,`你来开火。`,2.655,1.552],spot:[`Lock confirmed. Sending.`,`已锁定，发送中。`,4.417,1.637],copy:[`Same target.`,`目标一致。`,6.264,1.287],hit:[`Taking fire!`,`我中弹了！`,7.761,.962],kill:[`Signal gone.`,`信号消失。`,8.933,.957],mech:[`New vantage point.`,`这儿视野真好。`,10.1,1.262],north:[`North. Above the trees!`,`北侧，树梢上！`,11.572,1.897]}],P13:[`Haul`,`大块头`,{entry:[`Great. Night shift.`,`真好，又上夜班。`,.2,1.777],pilot:[`Hop in. Boots clean?`,`上车。鞋底干净吧？`,2.187,2.225],spot:[`Found one. Take a look.`,`逮着一个，看看。`,4.622,2.117],copy:[`Got your back.`,`我掩护你。`,6.949,1.702],hit:[`That's a load-bearing dent.`,`好一个承重坑。`,8.861,1.712],kill:[`Special delivery.`,`快递到了。`,10.783,1.587],mech:[`Factory option.`,`原厂选配。`,12.58,1.407],last:[`Let's clock out.`,`准点下班。`,14.197,1.307],stand:[`Mind the headroom.`,`小心碰头。`,15.714,1.837]}],P14:[`Ridge`,`山脊`,{entry:[`East lane's hot!`,`东侧车道有敌情！`,.2,1.505],pilot:[`High ground. Good choice.`,`挑了个高处，好眼光。`,1.915,1.802],spot:[`Visual. Relaying.`,`看见了，正在转报。`,3.927,1.242],copy:[`Right behind you.`,`我跟着你。`,5.379,1.177],hit:[`That'll buff out. Maybe.`,`抛个光就好。大概。`,6.766,1.657],kill:[`Trail's clear.`,`前面清了。`,8.633,.947],mech:[`Now that's ground clearance.`,`这才叫离地间隙。`,9.79,1.762],west:[`Contact west!`,`西边发现敌人！`,11.762,1.117]}],P16:[`Dash`,`疾驰`,{entry:[`Let's charge them back.`,`那就给他们来点电。`,.2,2.07],pilot:[`Shotgun! Wait, that's you.`,`副驾归我！等等，你才是。`,2.48,1.927],spot:[`Eyes on. Sending coordinates.`,`发现目标，发送坐标。`,4.617,2.042],copy:[`Got it. Nice catch.`,`收到，眼够尖。`,6.869,1.632],hit:[`Hey! Watch the mirrors!`,`喂！当心后视镜！`,8.711,1.872],mech:[`Look who's taller now.`,`看看谁更高了。`,10.793,1.532],west:[`West is worse.`,`西边更糟。`,12.535,1.242],breach:[`One got through!`,`漏了一只！`,13.987,1.397],jam:[`We're jammed! Go manual!`,`自动火控失灵！手动接管！`,15.594,1.707]}],P17:[`Anchor`,`锚点`,{entry:[`They're after my charger.`,`他们盯上我的充电桩了。`,.2,1.682],pilot:[`Welcome back. No pressure.`,`欢迎回来，别紧张。`,2.092,1.852],spot:[`Target marked.`,`已标记目标。`,4.154,1.222],copy:[`Copy. Tracking.`,`收到，跟踪中。`,5.586,1.172],hit:[`That was fresh paint.`,`我刚喷的漆。`,6.968,1.617],kill:[`Parking violation.`,`违停，已处理。`,8.795,1.252],mech:[`Legs online.`,`双腿上线。`,10.257,1.082],final:[`Last wave. Stay sharp.`,`最后一波，打起精神。`,11.549,1.702],boss:[`Mothership!`,`母机！`,13.461,.676],pulse:[`Pulse now!`,`快放脉冲！`,14.347,.962],low:[`Armor critical! Cover me!`,`装甲告急！掩护我！`,15.519,1.762],held:[`Still here. Still parked.`,`我没事，车位也在。`,17.491,1.832],rail:[`Railgun online.`,`电磁炮就绪。`,19.533,1.082]}],P18:[`Frost`,`霜影`,{entry:[`Try a little ice.`,`给他们降降温。`,.2,1.97],pilot:[`Mind the heated seats.`,`小心，座椅加热着呢。`,2.38,1.697],spot:[`Passing the target.`,`正在传递目标。`,4.287,1.422],copy:[`I see it too.`,`我也看到了。`,5.919,1.592],hit:[`My deductible!`,`又得自掏腰包了！`,7.721,1.017],kill:[`Cold as advertised.`,`说冷就冷。`,8.948,1.467],mech:[`New height. Same attitude.`,`个头变了，脾气没变。`,10.625,1.967],ice:[`On ice.`,`冻上了。`,12.802,1.417],hold:[`Hang on, Seventeen.`,`十七号，撑住。`,14.429,1.397]}],P20:[`Flash`,`闪光`,{entry:[`Two lanes. Heavy guns.`,`两路重火力。`,.2,2.03],pilot:[`Try to keep up.`,`跟上我的节奏。`,2.44,2.325],spot:[`Over there. Marking!`,`那边，正在标记！`,4.975,1.66],copy:[`Eyes on it.`,`盯住了。`,6.845,1.457],hit:[`Not the good side!`,`别打我好看这边！`,8.512,1.622],kill:[`Did you get that on video?`,`刚才那下拍了吗？`,10.344,1.322]}],P21:[`Zip`,`小闪电`,{entry:[`Fast movers!`,`高速敌机！`,.2,.967],pilot:[`Small car. Big plans.`,`车小，想法大。`,1.377,1.822],spot:[`Ping! Right there.`,`滴！就在那里。`,3.409,1.442],copy:[`On it!`,`交给我！`,5.061,1.127],hit:[`Hey, I'm compact already!`,`我已经够小了！`,6.398,1.587],kill:[`Size matters. Sometimes.`,`有时，小才好。`,8.195,1.647],mech:[`Growth spurt!`,`长个儿了！`,10.052,.957]}],P31:[`Night`,`夜行`,{entry:[`Spiders! By the wheels!`,`轮子旁边有蜘蛛！`,.2,2.155],pilot:[`You drive. I'll watch.`,`你接管，我放哨。`,2.565,1.807],spot:[`Got one on the feed.`,`画面里有一个。`,4.582,2.282],copy:[`I see it now.`,`现在看见了。`,7.074,1.947],hit:[`That better be rain.`,`希望刚才只是雨。`,9.231,2.002],kill:[`Sleep tight.`,`晚安。`,11.443,1.282],mech:[`Good morning, legs.`,`早安，双腿。`,12.935,1.432]}],P32:[`Granite`,`花岗岩`,{entry:[`Armor up front.`,`前排是装甲。`,.2,1.69],pilot:[`Climb aboard.`,`上来吧。`,2.1,1.227],spot:[`Sending a bearing.`,`发送方位。`,3.537,1.247],copy:[`Bearing confirmed.`,`方位已确认。`,4.994,1.232],hit:[`I've hit bigger rocks.`,`我撞过更大的石头。`,6.436,1.802],kill:[`One less problem.`,`少个麻烦。`,8.448,1.242],mech:[`Higher ground acquired.`,`已占领高地。`,9.9,1.637],watch:[`Heavy unit approaching.`,`重装靠近。`,11.747,1.417]}],P33:[`Pip`,`小脉冲`,{entry:[`Lights out. Robots in.`,`灯灭了，机器人来了。`,0,0],pilot:[`Front row seats!`,`前排看戏！`,0,0],spot:[`Sending you a big red dot.`,`传个大红点给你。`,0,0],copy:[`Found it!`,`找到了！`,0,0],hit:[`Ow! That was my door!`,`哎哟！我的车门！`,0,0],kill:[`Did that count?`,`这算我的吧？`,0,0],mech:[`I can see my roof!`,`我能看见自己的车顶了！`,0,0],legs:[`That truck has knees?`,`那皮卡长膝盖了？`,0,0]}],P34:[`Shuttle`,`班车`,{entry:[`Stick together. Save the pulse.`,`别分散，留好脉冲。`,.2,2.62],pilot:[`All aboard.`,`都上车。`,3.03,1.327],spot:[`Picking one up.`,`发现一个目标。`,4.567,1.732],copy:[`Following your lead.`,`跟着你。`,6.509,1.807],hit:[`Please remain seated.`,`请坐稳。`,8.526,1.602],kill:[`End of the line.`,`终点站到了。`,10.338,1.712],mech:[`Standing room only.`,`只剩站票。`,12.26,1.532],cover:[`Cover the center!`,`掩护中路！`,14.002,1.492]}],P35:[`Post`,`邮差`,{entry:[`So much for covered parking.`,`这可算不上有顶停车场。`,.2,1.912],pilot:[`Please sign here.`,`请在这签收。`,2.322,1.412],spot:[`Sending you the address.`,`把地址发给你。`,3.944,1.782],copy:[`Address confirmed.`,`地址确认。`,5.936,1.217],hit:[`Fragile means fragile!`,`都说了是易碎品！`,7.363,1.517],kill:[`Postage paid.`,`邮费已付。`,9.09,1.137],mech:[`Express service.`,`加急件。`,10.437,1.197],south:[`South side. Look up!`,`南侧，抬头！`,11.844,1.807]}]},d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1012,S=1014,C=1015,w=1016,T=1017,E=1018,D=1020,O=1023,k=1026,A=1027,ee=1028,te=1029,ne=1030,j=1031,re=1033,M=2300,ie=2301,ae=2302,oe=2303,se=2400,ce=2401,le=2402,ue=`srgb`,N=`srgb-linear`,P=`linear`,de=`srgb`,fe=7680,pe=35044,me=35048,he=2e3
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
;function ge(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function _e(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ve(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ye(){let e=ve(`canvas`);return e.style.display=`block`,e}let be={};function xe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Se(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function F(...e){e=Se(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function I(...e){e=Se(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ce(...e){let t=e.join(` `);t in be||(be[t]=!0,F(...e))}function we(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}let Te={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3};var Ee=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}};let De=/* @__PURE__ */ `00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Oe=1234567,ke=Math.PI/180,Ae=180/Math.PI;function je(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(De[e&255]+De[e>>8&255]+De[e>>16&255]+De[e>>24&255]+`-`+De[t&255]+De[t>>8&255]+`-`+De[t>>16&15|64]+De[t>>24&255]+`-`+De[n&63|128]+De[n>>8&255]+`-`+De[n>>16&255]+De[n>>24&255]+De[r&255]+De[r>>8&255]+De[r>>16&255]+De[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function Me(e,t){return(e%t+t)%t}function Ne(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Pe(e,t,n){return e===t?0:(n-e)/(t-e)}function Fe(e,t,n){return(1-n)*e+n*t}function Ie(e,t,n,r){return Fe(e,t,1-Math.exp(-n*r))}function Le(e,t=1){return t-Math.abs(Me(e,t*2)-t)}function Re(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function R(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function ze(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Be(e,t){return e+Math.random()*(t-e)}function Ve(e){return e*(.5-Math.random())}function z(e){e!==void 0&&(Oe=e);let t=Oe+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function He(e){return e*ke}function Ue(e){return e*Ae}function We(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Ge(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ke(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function qe(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:F(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Je(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ye(e,t){if(t.constructor===Float32Array)return e;let n=Je(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Xe(e,t){if(t.constructor===Float32Array)return e;let n=Je(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}let Ze={DEG2RAD:ke,RAD2DEG:Ae,generateUUID:je,clamp:L,euclideanModulo:Me,mapLinear:Ne,inverseLerp:Pe,lerp:Fe,damp:Ie,pingpong:Le,smoothstep:Re,smootherstep:R,randInt:ze,randFloat:Be,randFloatSpread:Ve,seededRandom:z,degToRad:He,radToDeg:Ue,isPowerOfTwo:We,ceilPowerOfTwo:Ge,floorPowerOfTwo:Ke,setQuaternionFromProperEuler:qe,normalize:Xe,denormalize:Ye};var B=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:F(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(et.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(et.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return $e.copy(this).projectOnVector(e),this.sub($e)}reflect(e){return this.sub($e.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};let $e=/*@__PURE__*/ new V,et=/*@__PURE__*/ new Qe;var H=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ce(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(tt.makeScale(e,t)),this}rotate(e){return Ce(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(tt.makeRotation(-e)),this}translate(e,t){return Ce(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(tt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};let tt=/*@__PURE__*/ new H,nt=/*@__PURE__*/ new H().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rt=/*@__PURE__*/ new H().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function it(){let e={enabled:!0,workingColorSpace:N,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ot(e.r),e.g=ot(e.g),e.b=ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=st(e.r),e.g=st(e.g),e.b=st(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?P:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[N]:{primaries:t,whitePoint:r,transfer:P,toXYZ:nt,fromXYZ:rt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ue},outputColorSpaceConfig:{drawingBufferColorSpace:ue}},[ue]:{primaries:t,whitePoint:r,transfer:de,toXYZ:nt,fromXYZ:rt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ue}}}),e}let at=/*@__PURE__*/ it();function ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function st(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}let ct;var lt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ct===void 0&&(ct=ve(`canvas`)),ct.width=e.width,ct.height=e.height;let t=ct.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ct}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=ve(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ot(t[e]/255)*255):t[e]=ot(t[e]);return{data:t,width:e.width,height:e.height}}return F(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}};let ut=0;var dt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ut++}),this.uuid=je(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ft(r[t].image)):e.push(ft(r[t]))}else e=ft(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ft(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?lt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(F(`Texture: Unable to serialize Texture.`),{})}let pt=0,mt=/*@__PURE__*/ new V;var ht=class e extends Ee{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=O,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pt++}),this.uuid=je(),this.name=``,this.source=new dt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new B(0,0),this.repeat=new B(1,1),this.center=new B(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new H,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mt).x}get height(){return this.source.getSize(mt).y}get depth(){return this.source.getSize(mt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){F(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ht.DEFAULT_IMAGE=null,ht.DEFAULT_MAPPING=300,ht.DEFAULT_ANISOTROPY=1;var gt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_t=class extends Ee{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ht({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new dt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},vt=class extends _t{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},yt=class extends ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=/* @__PURE__ */ new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},bt=class extends ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xt=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/St.setFromMatrixColumn(e,0).length(),i=1/St.setFromMatrixColumn(e,1).length(),a=1/St.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wt,e,Tt)}lookAt(e,t,n){let r=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Et.crossVectors(n,Ot),Et.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Et.crossVectors(n,Ot)),Et.normalize(),Dt.crossVectors(Ot,Et),r[0]=Et.x,r[4]=Dt.x,r[8]=Ot.x,r[1]=Et.y,r[5]=Dt.y,r[9]=Ot.y,r[2]=Et.z,r[6]=Dt.z,r[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=St.set(r[0],r[1],r[2]).length(),o=St.set(r[4],r[5],r[6]).length(),s=St.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Ct.copy(this);let c=1/a,l=1/o,u=1/s;return Ct.elements[0]*=c,Ct.elements[1]*=c,Ct.elements[2]*=c,Ct.elements[4]*=l,Ct.elements[5]*=l,Ct.elements[6]*=l,Ct.elements[8]*=u,Ct.elements[9]*=u,Ct.elements[10]*=u,t.setFromRotationMatrix(Ct),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=he,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=he,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};let St=/*@__PURE__*/ new V,Ct=/*@__PURE__*/ new xt,wt=/*@__PURE__*/ new V(0,0,0),Tt=/*@__PURE__*/ new V(1,1,1),Et=/*@__PURE__*/ new V,Dt=/*@__PURE__*/ new V,Ot=/*@__PURE__*/ new V,kt=/*@__PURE__*/ new xt,At=/*@__PURE__*/ new Qe;var jt=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:F(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return kt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return At.setFromEuler(this),this.setFromQuaternion(At,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};jt.DEFAULT_ORDER=`XYZ`;var Mt=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}};let Nt=0,Pt=/*@__PURE__*/ new V,Ft=/*@__PURE__*/ new Qe,It=/*@__PURE__*/ new xt,Lt=/*@__PURE__*/ new V,Rt=/*@__PURE__*/ new V,zt=/*@__PURE__*/ new V,Bt=/*@__PURE__*/ new Qe,Vt=/*@__PURE__*/ new V(1,0,0),Ht=/*@__PURE__*/ new V(0,1,0),Ut=/*@__PURE__*/ new V(0,0,1),Wt={type:`added`},Gt={type:`removed`},Kt={type:`childadded`,child:null},qt={type:`childremoved`,child:null};var Jt=class e extends Ee{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nt++}),this.uuid=je(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new jt,r=new Qe,i=new V(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xt},normalMatrix:{value:new H}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mt,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ft.setFromAxisAngle(e,t),this.quaternion.multiply(Ft),this}rotateOnWorldAxis(e,t){return Ft.setFromAxisAngle(e,t),this.quaternion.premultiply(Ft),this}rotateX(e){return this.rotateOnAxis(Vt,e)}rotateY(e){return this.rotateOnAxis(Ht,e)}rotateZ(e){return this.rotateOnAxis(Ut,e)}translateOnAxis(e,t){return Pt.copy(e).applyQuaternion(this.quaternion),this.position.add(Pt.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vt,e)}translateY(e){return this.translateOnAxis(Ht,e)}translateZ(e){return this.translateOnAxis(Ut,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(It.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lt.copy(e):Lt.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Rt.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?It.lookAt(Rt,Lt,this.up):It.lookAt(Lt,Rt,this.up),this.quaternion.setFromRotationMatrix(It),r&&(It.extractRotation(r.matrixWorld),Ft.setFromRotationMatrix(It),this.quaternion.premultiply(Ft.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(I(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wt),Kt.child=e,this.dispatchEvent(Kt),Kt.child=null):I(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gt),qt.child=e,this.dispatchEvent(qt),qt.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),It.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),It.multiply(e.parent.matrixWorld)),e.applyMatrix4(It),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wt),Kt.child=e,this.dispatchEvent(Kt),Kt.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rt,e,zt),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rt,Bt,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Jt.DEFAULT_UP=/*@__PURE__*/ new V(0,1,0),Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends Jt{constructor(){super(),this.isGroup=!0,this.type=`Group`}};let Xt={type:`move`};var Zt=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xt)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};let Qt={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},$t={h:0,s:0,l:0},en={h:0,s:0,l:0};function tn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ue){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=at.workingColorSpace){if(e=Me(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=tn(i,r,e+1/3),this.g=tn(i,r,e),this.b=tn(i,r,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=ue){function n(t){t!==void 0&&parseFloat(t)<1&&F(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:F(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);F(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ue){let n=Qt[e.toLowerCase()];return n===void 0?F(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ot(e.r),this.g=ot(e.g),this.b=ot(e.b),this}copyLinearToSRGB(e){return this.r=st(e.r),this.g=st(e.g),this.b=st(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ue){return at.workingToColorSpace(nn.copy(this),e),Math.round(L(nn.r*255,0,255))*65536+Math.round(L(nn.g*255,0,255))*256+Math.round(L(nn.b*255,0,255))}getHexString(e=ue){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(nn.copy(this),t);let n=nn.r,r=nn.g,i=nn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=ue){at.workingToColorSpace(nn.copy(this),e);let t=nn.r,n=nn.g,r=nn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL($t),this.setHSL($t.h+e,$t.s+t,$t.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($t),e.getHSL(en);let n=Fe($t.h,en.h,t),r=Fe($t.s,en.s,t),i=Fe($t.l,en.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};let nn=/*@__PURE__*/ new U;U.NAMES=Qt;var rn=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new U(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},an=class extends Jt{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jt,this.environmentIntensity=1,this.environmentRotation=new jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}};let on=/*@__PURE__*/ new V,sn=/*@__PURE__*/ new V,cn=/*@__PURE__*/ new V,ln=/*@__PURE__*/ new V,un=/*@__PURE__*/ new V,dn=/*@__PURE__*/ new V,fn=/*@__PURE__*/ new V,pn=/*@__PURE__*/ new V,mn=/*@__PURE__*/ new V,hn=/*@__PURE__*/ new V,gn=/*@__PURE__*/ new gt,_n=/*@__PURE__*/ new gt,vn=/*@__PURE__*/ new gt;var yn=class e{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),on.subVectors(e,t),r.cross(on);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){on.subVectors(r,t),sn.subVectors(n,t),cn.subVectors(e,t);let a=on.dot(on),o=on.dot(sn),s=on.dot(cn),c=sn.dot(sn),l=sn.dot(cn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ln)!==null&&ln.x>=0&&ln.y>=0&&ln.x+ln.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ln)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ln.x),s.addScaledVector(a,ln.y),s.addScaledVector(o,ln.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gn.setScalar(0),_n.setScalar(0),vn.setScalar(0),gn.fromBufferAttribute(e,t),_n.fromBufferAttribute(e,n),vn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gn,i.x),a.addScaledVector(_n,i.y),a.addScaledVector(vn,i.z),a}static isFrontFacing(e,t,n,r){return on.subVectors(n,t),sn.subVectors(e,t),on.cross(sn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),on.cross(sn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;un.subVectors(r,n),dn.subVectors(i,n),pn.subVectors(e,n);let s=un.dot(pn),c=dn.dot(pn);if(s<=0&&c<=0)return t.copy(n);mn.subVectors(e,r);let l=un.dot(mn),u=dn.dot(mn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(un,a);hn.subVectors(e,i);let f=un.dot(hn),p=dn.dot(hn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(un,a).addScaledVector(dn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sn):Sn.fromBufferAttribute(r,t),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Cn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Cn.copy(e.boundingBox)),Cn.applyMatrix4(e.matrixWorld),this.union(Cn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(An),jn.subVectors(this.max,An),wn.subVectors(e.a,An),Tn.subVectors(e.b,An),En.subVectors(e.c,An),Dn.subVectors(Tn,wn),On.subVectors(En,Tn),kn.subVectors(wn,En);let t=[0,-Dn.z,Dn.y,0,-On.z,On.y,0,-kn.z,kn.y,Dn.z,0,-Dn.x,On.z,0,-On.x,kn.z,0,-kn.x,-Dn.y,Dn.x,0,-On.y,On.x,0,-kn.y,kn.x,0];return!Pn(t,wn,Tn,En,jn)||(t=[1,0,0,0,1,0,0,0,1],!Pn(t,wn,Tn,En,jn))?!1:(Mn.crossVectors(Dn,On),t=[Mn.x,Mn.y,Mn.z],Pn(t,wn,Tn,En,jn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}};let xn=[/*@__PURE__*/ new V,/*@__PURE__*/ new V,/*@__PURE__*/ new V,/*@__PURE__*/ new V,/*@__PURE__*/ new V,/*@__PURE__*/ new V,/*@__PURE__*/ new V,/*@__PURE__*/ new V],Sn=/*@__PURE__*/ new V,Cn=/*@__PURE__*/ new bn,wn=/*@__PURE__*/ new V,Tn=/*@__PURE__*/ new V,En=/*@__PURE__*/ new V,Dn=/*@__PURE__*/ new V,On=/*@__PURE__*/ new V,kn=/*@__PURE__*/ new V,An=/*@__PURE__*/ new V,jn=/*@__PURE__*/ new V,Mn=/*@__PURE__*/ new V,Nn=/*@__PURE__*/ new V;function Pn(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Nn.fromArray(e,a);let o=i.x*Math.abs(Nn.x)+i.y*Math.abs(Nn.y)+i.z*Math.abs(Nn.z),s=t.dot(Nn),c=n.dot(Nn),l=r.dot(Nn);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}let Fn=/*@__PURE__*/ In();function In(){let e=/* @__PURE__ */ new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=/* @__PURE__ */ new Uint32Array(512),i=/* @__PURE__ */ new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=/* @__PURE__ */ new Uint32Array(2048),o=/* @__PURE__ */ new Uint32Array(64),s=/* @__PURE__ */ new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function Ln(e){Math.abs(e)>65504&&F(`DataUtils.toHalfFloat(): Value out of range.`),e=L(e,-65504,65504),Fn.floatView[0]=e;let t=Fn.uint32View[0],n=t>>23&511;return Fn.baseTable[n]+((t&8388607)>>Fn.shiftTable[n])}function Rn(e){let t=e>>10;return Fn.uint32View[0]=Fn.mantissaTable[Fn.offsetTable[t]+(e&1023)]+Fn.exponentTable[t],Fn.floatView[0]}var zn=class{static toHalfFloat(e){return Ln(e)}static fromHalfFloat(e){return Rn(e)}};let Bn=/*@__PURE__*/ new V,Vn=/*@__PURE__*/ new B,Hn=0;var Un=class extends Ee{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hn++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=pe,this.updateRanges=[],this.gpuType=C,this.version=0,this._normalizationScale=e===void 0?void 0:Je(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix3(e),this.setXY(t,Vn.x,Vn.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ye(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Xe(e,this.array):Math.round(e*t)}},Wn=class extends Un{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Gn=class extends Un{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Kn=class extends Un{constructor(e,t,n){super(new Float32Array(e),t,n)}};let qn=/*@__PURE__*/ new bn,Jn=/*@__PURE__*/ new V,Yn=/*@__PURE__*/ new V;var Xn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?qn.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jn.subVectors(e,this.center);let t=Jn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Jn,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yn.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jn.copy(e.center).add(Yn)),this.expandByPoint(Jn.copy(e.center).sub(Yn))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}};let Zn=0,Qn=/*@__PURE__*/ new xt,$n=/*@__PURE__*/ new Jt,er=/*@__PURE__*/ new V,tr=/*@__PURE__*/ new bn,nr=/*@__PURE__*/ new bn,rr=/*@__PURE__*/ new V;var ir=class e extends Ee{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zn++}),this.uuid=je(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ge(e)?Gn:Wn)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new H().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,t,n){return Qn.makeTranslation(e,t,n),this.applyMatrix4(Qn),this}scale(e,t,n){return Qn.makeScale(e,t,n),this.applyMatrix4(Qn),this}lookAt(e){return $n.lookAt(e),$n.updateMatrix(),this.applyMatrix4($n.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Kn(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&F(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];tr.setFromBufferAttribute(n),this.morphTargetsRelative?(rr.addVectors(this.boundingBox.min,tr.min),this.boundingBox.expandByPoint(rr),rr.addVectors(this.boundingBox.max,tr.max),this.boundingBox.expandByPoint(rr)):(this.boundingBox.expandByPoint(tr.min),this.boundingBox.expandByPoint(tr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&I(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)I(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new V,1/0);else if(e){let n=this.boundingSphere.center;if(tr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nr.setFromBufferAttribute(n),this.morphTargetsRelative?(rr.addVectors(tr.min,nr.min),tr.expandByPoint(rr),rr.addVectors(tr.max,nr.max),tr.expandByPoint(rr)):(tr.expandByPoint(nr.min),tr.expandByPoint(nr.max))}tr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)rr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(rr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)rr.fromBufferAttribute(a,t),o&&(er.fromBufferAttribute(e,t),rr.add(er)),r=Math.max(r,n.distanceToSquared(rr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&I(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){I(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Un(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new V,s[e]=new V;let l=new V,u=new V,d=new V,f=new B,p=new B,m=new B,h=new V,g=new V;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new V,b=new V,x=new V,S=new V;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Un(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new V,i=new V,a=new V,o=new V,s=new V,c=new V,l=new V,u=new V;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rr.fromBufferAttribute(e,t),rr.normalize(),e.setXYZ(t,rr.x,rr.y,rr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Un(a,r,i)}if(this.index===null)return F(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=pe,this.updateRanges=[],this.version=0,this.uuid=je()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=or(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=or(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function or(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=je()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}let sr=/*@__PURE__*/ new V;var cr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Je(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix4(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyNormalMatrix(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.transformDirection(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){xe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ye(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Xe(e,this.data.array):Math.round(e*t)}};let lr=/*@__PURE__*/ new V,ur=/*@__PURE__*/ new V,dr=/*@__PURE__*/ new H;var fr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=lr.subVectors(n,t).cross(ur.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(lr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||dr.getNormalMatrix(e),r=this.coplanarPoint(lr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}};let pr=0;var mr=class extends Ee{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=je(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fe,this.stencilZFail=fe,this.stencilZPass=fe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){F(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?F(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new fr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new B().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new B().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},hr=class extends mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};let gr,_r=/*@__PURE__*/ new V,vr=/*@__PURE__*/ new V,yr=/*@__PURE__*/ new V,br=/*@__PURE__*/ new B,xr=/*@__PURE__*/ new B,Sr=/*@__PURE__*/ new xt,Cr=/*@__PURE__*/ new V,wr=/*@__PURE__*/ new V,Tr=/*@__PURE__*/ new V,Er=/*@__PURE__*/ new B,Dr=/*@__PURE__*/ new B,Or=/*@__PURE__*/ new B;var kr=class extends Jt{constructor(e=new hr){if(super(),this.isSprite=!0,this.type=`Sprite`,gr===void 0){gr=new ir;let e=new ar(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);gr.setIndex([0,1,2,0,2,3]),gr.setAttribute(`position`,new cr(e,3,0,!1)),gr.setAttribute(`uv`,new cr(e,2,3,!1))}this.geometry=gr,this.material=e,this.center=new B(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&I(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),vr.setFromMatrixScale(this.matrixWorld),Sr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ar(Cr.set(-.5,-.5,0),yr,a,vr,r,i),Ar(wr.set(.5,-.5,0),yr,a,vr,r,i),Ar(Tr.set(.5,.5,0),yr,a,vr,r,i),Er.set(0,0),Dr.set(1,0),Or.set(1,1);let o=e.ray.intersectTriangle(Cr,wr,Tr,!1,_r);if(o===null&&(Ar(wr.set(-.5,.5,0),yr,a,vr,r,i),Dr.set(0,1),o=e.ray.intersectTriangle(Cr,Tr,wr,!1,_r),o===null))return;let s=e.ray.origin.distanceTo(_r);s<e.near||s>e.far||t.push({distance:s,point:_r.clone(),uv:yn.getInterpolation(_r,Cr,wr,Tr,Er,Dr,Or,new B),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ar(e,t,n,r,i,a){br.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?xr.copy(br):(xr.x=a*br.x-i*br.y,xr.y=i*br.x+a*br.y),e.copy(t),e.x+=xr.x,e.y+=xr.y,e.applyMatrix4(Sr)}let jr=/*@__PURE__*/ new V,Mr=/*@__PURE__*/ new V,Nr=/*@__PURE__*/ new V,Pr=/*@__PURE__*/ new V;var Fr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jr.copy(this.origin).addScaledVector(this.direction,t),jr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mr.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),Pr.copy(this.origin).sub(Mr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=Pr.dot(this.direction),s=-Pr.dot(Nr),c=Pr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Mr).addScaledVector(Nr,d),f}intersectSphere(e,t){if(e.radius<0)return null;jr.subVectors(e.center,this.origin);let n=jr.dot(this.direction),r=jr.dot(jr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,jr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,ue=ce*se-le*oe,N=ie*le-ae*ce,P=oe*ae-se*ie;if(r){if(ue<0||N<0||P<0)return null}else if((ue<0||N<0||P<0)&&(ue>0||N>0||P>0))return null;let de=ue+N+P;if(de===0)return null;let fe=M*(ue*D+N*A+P*ne);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ir=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};let Lr=/*@__PURE__*/ new xt,Rr=/*@__PURE__*/ new Fr,zr=/*@__PURE__*/ new Xn,Br=/*@__PURE__*/ new V,Vr=/*@__PURE__*/ new V,Hr=/*@__PURE__*/ new V,Ur=/*@__PURE__*/ new V,Wr=/*@__PURE__*/ new V,Gr=/*@__PURE__*/ new V,Kr=/*@__PURE__*/ new V,qr=/*@__PURE__*/ new V;var Jr=class extends Jt{constructor(e=new ir,t=new Ir){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Gr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Wr.fromBufferAttribute(s,e),a?Gr.addScaledVector(Wr,r):Gr.addScaledVector(Wr.sub(t),r))}t.add(Gr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(i),Rr.copy(e.ray).recast(e.near),zr.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(zr,Br)===null||Rr.origin.distanceToSquared(Br)>(e.far-e.near)**2)||(Lr.copy(i).invert(),Rr.copy(e.ray).applyMatrix4(Lr),(n.boundingBox===null||Rr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Rr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Xr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Xr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Xr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Xr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Yr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;qr.copy(s),qr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(qr);return l<n.near||l>n.far?null:{distance:l,point:qr.clone(),object:e}}function Xr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Vr),e.getVertexPosition(c,Hr),e.getVertexPosition(l,Ur);let u=Yr(e,t,n,r,Vr,Hr,Ur,Kr);if(u){let e=new V;yn.getBarycoord(Kr,Vr,Hr,Ur,e),i&&(u.uv=yn.getInterpolatedAttribute(i,s,c,l,e,new B)),a&&(u.uv1=yn.getInterpolatedAttribute(a,s,c,l,e,new B)),o&&(u.normal=yn.getInterpolatedAttribute(o,s,c,l,e,new V),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new V,materialIndex:0};yn.getNormal(Vr,Hr,Ur,t.normal),u.face=t,u.barycoord=e}return u}let Zr=/*@__PURE__*/ new gt,Qr=/*@__PURE__*/ new gt,$r=/*@__PURE__*/ new gt,ei=/*@__PURE__*/ new gt,ti=/*@__PURE__*/ new xt,ni=/*@__PURE__*/ new V,ri=/*@__PURE__*/ new Xn,ii=/*@__PURE__*/ new xt,ai=/*@__PURE__*/ new Fr;var oi=class extends Jr{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=`attached`,this.bindMatrix=new xt,this.bindMatrixInverse=new xt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ni),this.boundingBox.expandByPoint(ni)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Xn),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ni),this.boundingSphere.expandByPoint(ni)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ri.copy(this.boundingSphere),ri.applyMatrix4(r),e.ray.intersectsSphere(ri)!==!1&&(ii.copy(r).invert(),ai.copy(e.ray).applyMatrix4(ii),(this.boundingBox===null||ai.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,ai)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():F(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Qr.fromBufferAttribute(r.attributes.skinIndex,e),$r.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Zr.copy(t),t.set(0,0,0,0)):(Zr.set(t.x,t.y,t.z,1),t.set(0,0,0)),Zr.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=$r.getComponent(e);if(r!==0){let i=Qr.getComponent(e);ti.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(ei.copy(Zr).applyMatrix4(ti),r)}}return t.isVector4&&(t.w=Zr.w),t.applyMatrix4(this.bindMatrixInverse)}},si=class extends Jt{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ci=class extends ht{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};let li=/*@__PURE__*/ new xt,ui=/*@__PURE__*/ new xt;var di=class e{constructor(e=[],t=[]){this.uuid=je(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){F(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new xt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new xt;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:ui;li.multiplyMatrices(i,t[r]),li.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ci(t,e,e,O,C);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(F(`Skeleton: No bone found with UUID:`,r),i=new si),this.bones.push(i),this.boneInverses.push(new xt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},fi=class extends Un{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};let pi=/*@__PURE__*/ new xt,mi=/*@__PURE__*/ new xt,hi=[],gi=/*@__PURE__*/ new bn,_i=/*@__PURE__*/ new xt,vi=/*@__PURE__*/ new Jr,yi=/*@__PURE__*/ new Xn;var bi=class extends Jr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_i)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pi),gi.copy(e.boundingBox).applyMatrix4(pi),this.boundingBox.union(gi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pi),yi.copy(e.boundingSphere).applyMatrix4(pi),this.boundingSphere.union(yi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vi.geometry=this.geometry,vi.material=this.material,vi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yi.copy(this.boundingSphere),yi.applyMatrix4(n),e.ray.intersectsSphere(yi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pi),mi.multiplyMatrices(n,pi),vi.matrixWorld=mi,vi.raycast(e,hi);for(let e=0,n=hi.length;e<n;e++){let n=hi[e];n.instanceId=i,n.object=this,t.push(n)}hi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(r*this.count),r,this.count,ee,C));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}};let xi=/*@__PURE__*/ new Xn,Si=/*@__PURE__*/ new B(.5,.5),Ci=/*@__PURE__*/ new V;var wi=class{constructor(e=new fr,t=new fr,n=new fr,r=new fr,i=new fr,a=new fr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=he,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Si.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ci.x=r.normal.x>0?e.max.x:e.min.x,Ci.y=r.normal.y>0?e.max.y:e.min.y,Ci.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ci)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};let Ti=/*@__PURE__*/ new xt;var Ei=class e{constructor(){this.coordinateSystem=he,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ti.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wi),n[e].setFromProjectionMatrix(Ti,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Di=class extends mr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}};let Oi=/*@__PURE__*/ new V,ki=/*@__PURE__*/ new V,Ai=/*@__PURE__*/ new xt,ji=/*@__PURE__*/ new Fr,Mi=/*@__PURE__*/ new Xn,Ni=/*@__PURE__*/ new V,Pi=/*@__PURE__*/ new V;var Fi=class extends Jt{constructor(e=new ir,t=new Di){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Oi.fromBufferAttribute(t,e-1),ki.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Oi.distanceTo(ki);e.setAttribute(`lineDistance`,new Kn(n,1))}else F(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(r),Mi.radius+=i,e.ray.intersectsSphere(Mi)===!1)return;Ai.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Ai);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Ii(this,e,ji,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Ii(this,e,ji,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Ii(this,e,ji,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Ii(this,e,ji,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ii(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Oi.fromBufferAttribute(s,i),ki.fromBufferAttribute(s,a),n.distanceSqToSegment(Oi,ki,Ni,Pi)>r)return;Ni.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Ni);if(!(c<t.near||c>t.far))return{distance:c,point:Pi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}let Li=/*@__PURE__*/ new V,Ri=/*@__PURE__*/ new V;var zi=class extends Fi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Li.fromBufferAttribute(t,e),Ri.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Li.distanceTo(Ri);e.setAttribute(`lineDistance`,new Kn(n,1))}else F(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Bi=class extends Fi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Vi=class extends mr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new U(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}};let Hi=/*@__PURE__*/ new xt,Ui=/*@__PURE__*/ new Fr,Wi=/*@__PURE__*/ new Xn,Gi=/*@__PURE__*/ new V;var Ki=class extends Jt{constructor(e=new ir,t=new Vi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wi.copy(n.boundingSphere),Wi.applyMatrix4(r),Wi.radius+=i,e.ray.intersectsSphere(Wi)===!1)return;Hi.copy(r).invert(),Ui.copy(e.ray).applyMatrix4(Hi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Gi.fromBufferAttribute(l,n),qi(Gi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Gi.fromBufferAttribute(l,a),qi(Gi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function qi(e,t,n,r,i,a,o){let s=Ui.distanceSqToPoint(e);if(s<n){let n=new V;Ui.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ji=class extends ht{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yi=class extends ht{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xi=class extends ht{constructor(e,t,n=S,r,i,a,o=m,s=m,c,l=k,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zi=class extends Xi{constructor(e,t=S,n=301,r,i,a=m,o=m,s,c=k){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qi=class extends ht{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$i=class e extends ir{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Kn(c,3)),this.setAttribute(`normal`,new Kn(l,3)),this.setAttribute(`uv`,new Kn(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new V;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ea=class e extends ir{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new V,l=new B;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Kn(a,3)),this.setAttribute(`normal`,new Kn(o,3)),this.setAttribute(`uv`,new Kn(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ta=class e extends ir{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Kn(u,3)),this.setAttribute(`normal`,new Kn(d,3)),this.setAttribute(`uv`,new Kn(f,2));function _(){let a=new V,_=new V,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new B,m=new V,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},na=class e extends ta{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class e extends ir{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new Kn(i,3)),this.setAttribute(`normal`,new Kn(i.slice(),3)),this.setAttribute(`uv`,new Kn(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new V,r=new V,i=new V;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new V;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new V;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new V,t=new V,n=new V,r=new V,o=new B,s=new B,c=new B;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ia=class e extends ra{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},aa=class e extends ra{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},oa=class e extends ir{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Kn(p,3)),this.setAttribute(`normal`,new Kn(m,3)),this.setAttribute(`uv`,new Kn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sa=class e extends ir{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new V,p=new B;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Kn(s,3)),this.setAttribute(`normal`,new Kn(c,3)),this.setAttribute(`uv`,new Kn(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ca=class e extends ir{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new V,d=new V,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Kn(p,3)),this.setAttribute(`normal`,new Kn(m,3)),this.setAttribute(`uv`,new Kn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function la(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(da(i))i.isRenderTargetTexture?(F(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(da(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ua(e){let t={};for(let n=0;n<e.length;n++){let r=la(e[n]);for(let e in r)t[e]=r[e]}return t}function da(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fa(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function pa(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:at.workingColorSpace}let ma={clone:la,merge:ua};var ha=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ga=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_a=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ha,this.fragmentShader=ga,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=la(e.uniforms),this.uniformsGroups=fa(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new gt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new xt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},va=class extends _a{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ya=class extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ba=class extends ya{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new B(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return L(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new U(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new U(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new U(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ce(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ce(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},xa=class extends mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new B(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jt,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ca=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ta(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ea(e){function t(t,n){return e[t]-e[n]}let n=e.length,r=Array(n);for(let e=0;e!==n;++e)r[e]=e;return r.sort(t),r}function Da(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function Oa(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do o=a[r],o!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do o=a[r],o!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do o=a[r],o!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var ka=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Aa=class extends ka{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:se,endingEnd:se}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ce:i=e,o=2*t-n;break;case le:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ce:a=e,s=2*n-t;break;case le:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ja=class extends ka{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Ma=class extends ka{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends ka{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ia(n,t,g,y,r);i[p]=Pa(x,o,_,b,m)}return i}};function Pa(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Fa(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ia(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Pa(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Fa(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var La=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wa(t,this.TimeBufferType),this.values=wa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wa(e.times,Array),values:wa(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ta(e.settings)&&(n.settings={inTangents:wa(e.settings.inTangents,Array),outTangents:wa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case M:t=this.InterpolantFactoryMethodDiscrete;break;case ie:t=this.InterpolantFactoryMethodLinear;break;case ae:t=this.InterpolantFactoryMethodSmooth;break;case oe:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return F(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return M;case this.InterpolantFactoryMethodLinear:return ie;case this.InterpolantFactoryMethodSmooth:return ae;case this.InterpolantFactoryMethodBezier:return oe}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ta(this.settings)&&(Ra(this.settings.inTangents,e),Ra(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ta(this.settings)&&(za(this.settings.inTangents,e),za(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(I(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(I(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){I(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){I(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&_e(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){I(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ae,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ta(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ra(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function za(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}La.prototype.ValueTypeName=``,La.prototype.TimeBufferType=Float32Array,La.prototype.ValueBufferType=Float32Array,La.prototype.DefaultInterpolation=ie;var Ba=class extends La{constructor(e,t,n){super(e,t,n)}};Ba.prototype.ValueTypeName=`bool`,Ba.prototype.ValueBufferType=Array,Ba.prototype.DefaultInterpolation=M,Ba.prototype.InterpolantFactoryMethodLinear=void 0,Ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends La{constructor(e,t,n,r){super(e,t,n,r)}};Va.prototype.ValueTypeName=`color`;var Ha=class extends La{constructor(e,t,n,r){super(e,t,n,r)}};Ha.prototype.ValueTypeName=`number`;var Ua=class extends ka{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Qe.slerpFlat(i,0,a,c-o,a,c,s);return i}},Wa=class extends La{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ua(this.times,this.values,this.getValueSize(),e)}};Wa.prototype.ValueTypeName=`quaternion`,Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends La{constructor(e,t,n){super(e,t,n)}};Ga.prototype.ValueTypeName=`string`,Ga.prototype.ValueBufferType=Array,Ga.prototype.DefaultInterpolation=M,Ga.prototype.InterpolantFactoryMethodLinear=void 0,Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends La{constructor(e,t,n,r){super(e,t,n,r)}};Ka.prototype.ValueTypeName=`vector`;var qa=class{constructor(e=``,t=-1,n=[],r=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=je(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(Ya(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(La.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=Ea(o);o=Da(o,1,c),s=Da(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new Ha(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Ja(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return Ha;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Ka;case`color`:return Va;case`quaternion`:return Wa;case`bool`:case`boolean`:return Ba;case`string`:return Ga}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function Ya(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=Ja(e.type);if(e.times===void 0){let t=[],n=[];Oa(e.keys,t,n,`value`),e.times=t,e.values=n}let n;return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),Ta(e.settings)&&(n.settings={inTangents:wa(e.settings.inTangents,Float32Array),outTangents:wa(e.settings.outTangents,Float32Array)}),n}let Xa={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Za(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Za(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Za(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}let Qa=/*@__PURE__*/ new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}};var $a=class{constructor(e){this.manager=e===void 0?Qa:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME=`__DEFAULT`;let eo={};var to=class extends Error{constructor(e,t){super(e),this.response=t}},no=class extends $a{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Xa.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(eo[e]!==void 0){eo[e].push({onLoad:t,onProgress:n,onError:r});return}eo[e]=[],eo[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&F(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=eo[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new to(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Xa.add(`file:${e}`,t);let n=eo[e];delete eo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=eo[e];if(n===void 0)throw this.manager.itemError(e),t;delete eo[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};let ro=/* @__PURE__ */ new WeakMap;var io=class extends $a{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Xa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ro.get(a);e===void 0&&(e=[],ro.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=ve(`img`);function s(){l(),t&&t(this);let n=ro.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ro.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Xa.remove(`image:${e}`);let n=ro.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ro.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xa.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ao=class extends $a{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new ci,o=new no(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType(`arraybuffer`),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(i.withCredentials),o.load(e,function(e){let n;try{n=i.parse(e)}catch(e){r===void 0?I(e):r(e);return}i._applyTexData(a,n),t&&t(a,n)},n,r),a}createDataTexture(e){let t=new ci;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image===void 0?t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data):e.image=t.image,e.wrapS=t.wrapS===void 0?f:t.wrapS,e.wrapT=t.wrapT===void 0?f:t.wrapT,e.magFilter=t.magFilter===void 0?_:t.magFilter,e.minFilter=t.minFilter===void 0?_:t.minFilter,e.anisotropy=t.anisotropy===void 0?1:t.anisotropy,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=y),t.mipmapCount===1&&(e.minFilter=_),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},oo=class extends $a{constructor(e){super(e)}load(e,t,n,r){let i=new ht,a=new io(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},so=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},co=class extends so{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}};let lo=/*@__PURE__*/ new xt,uo=/*@__PURE__*/ new V,fo=/*@__PURE__*/ new V;var po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new B(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new B(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uo.setFromMatrixPosition(e.matrixWorld),t.position.copy(uo),fo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lo,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};let mo=/*@__PURE__*/ new V,ho=/*@__PURE__*/ new Qe,go=/*@__PURE__*/ new V;var _o=class extends Jt{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=he,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mo,ho,go),go.x===1&&go.y===1&&go.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,ho,go.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mo,ho,go),go.x===1&&go.y===1&&go.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mo,ho,go.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}};let vo=/*@__PURE__*/ new V,yo=/*@__PURE__*/ new B,bo=/*@__PURE__*/ new B;var xo=class extends _o{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ae*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ke*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ae*2*Math.atan(Math.tan(ke*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vo.x,vo.y).multiplyScalar(-e/vo.z),vo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vo.x,vo.y).multiplyScalar(-e/vo.z)}getViewSize(e,t){return this.getViewBounds(e,yo,bo),t.subVectors(bo,yo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ke*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},So=class extends po{constructor(){super(new xo(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ae*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Co=class extends so{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new So}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wo=class extends po{constructor(){super(new xo(90,1,.5,500)),this.isPointLightShadow=!0}},To=class extends so{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wo}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Eo=class extends _o{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Do=class extends po{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oo=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Do}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ko=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ao=class extends ir{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};let jo=/* @__PURE__ */ new WeakMap;var Mo=class extends $a{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&F(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&F(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Xa.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{jo.has(a)===!0?(r&&r(jo.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Xa.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),jo.set(s,t),Xa.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Xa.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},No=class extends Jt{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xo(-90,1,e,t);r.layers=this.layers,this.add(r);let i=new xo(-90,1,e,t);i.layers=this.layers,this.add(i);let a=new xo(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new xo(-90,1,e,t);o.layers=this.layers,this.add(o);let s=new xo(-90,1,e,t);s.layers=this.layers,this.add(s);let c=new xo(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Po=class extends xo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};let Fo=/* @__PURE__ */ RegExp(`[\\[\\]\\.:\\/]`,`g`),Io=/* @__PURE__ */ RegExp(`^((?:[^\\[\\]\\.:\\/]+[\\/:])*)([^\\[\\]:\\/]+)?(?:\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?)?\\.([^\\[\\]\\.:\\/]+)(?:\\[(.+)\\])?$`),Lo=[`material`,`materials`,`bones`,`map`];var Ro=class{constructor(e,t,n){let r=n||zo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Fo,``)}static parseTrackName(e){let t=Io.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Lo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){F(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){I(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){I(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){I(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){I(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){I(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){I(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){I(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){I(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zo.Composite=Ro,zo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},zo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},zo.prototype.GetterByBindingType=[zo.prototype._getValue_direct,zo.prototype._getValue_array,zo.prototype._getValue_arrayElement,zo.prototype._getValue_toArray],zo.prototype.SetterByBindingTypeAndVersioning=[[zo.prototype._setValue_direct,zo.prototype._setValue_direct_setNeedsUpdate,zo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zo.prototype._setValue_array,zo.prototype._setValue_array_setNeedsUpdate,zo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zo.prototype._setValue_arrayElement,zo.prototype._setValue_arrayElement_setNeedsUpdate,zo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zo.prototype._setValue_fromArray,zo.prototype._setValue_fromArray_setNeedsUpdate,zo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];let Bo=/*@__PURE__*/ new xt;var Vo=class{constructor(e,t,n=0,r=1/0){this.ray=new Fr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Mt,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):I(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Bo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bo),this}intersectObject(e,t=!0,n=[]){return Uo(e,this,n,t),n.sort(Ho),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Uo(e[r],this,n,t);return n.sort(Ho),n}};function Ho(e,t){return e.distance-t.distance}function Uo(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Uo(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});let Wo=/*@__PURE__*/ new V,Go=/*@__PURE__*/ new V,Ko=/*@__PURE__*/ new V,qo=/*@__PURE__*/ new V,Jo=/*@__PURE__*/ new V,Yo=/*@__PURE__*/ new V,Xo=/*@__PURE__*/ new V;var Zo=class{constructor(e=new V,t=new V){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Wo.subVectors(e,this.start),Go.subVectors(this.end,this.start);let n=Go.dot(Go);if(n===0)return 0;let r=Go.dot(Wo)/n;return t&&(r=L(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Yo,n=Xo){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;Ko.subVectors(c,o),qo.subVectors(l,s),Jo.subVectors(o,s);let u=Ko.dot(Ko),d=qo.dot(qo),f=qo.dot(Jo);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=L(a,0,1);else{let e=Ko.dot(Jo);if(d<=r)a=0,i=L(-e/u,0,1);else{let t=Ko.dot(qo),n=u*d-t*t;i=n===0?0:L((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=L(-e/u,0,1)):a>1&&(a=1,i=L((t-e)/u,0,1))}}return t.copy(o).addScaledVector(Ko,i),n.copy(s).addScaledVector(qo,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Qo(e,t,n,r){let i=$o(r);switch(n){case 1021:return e*t;case ee:case te:return e*t/i.components*i.byteLength;case ne:case j:return e*t*2/i.components*i.byteLength;case 1022:return e*t*3/i.components*i.byteLength;case O:case re:return e*t*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function $o(e){switch(e){case b:case 1010:return{byteLength:1,components:1};case x:case 1011:case w:return{byteLength:2,components:1};case T:case E:return{byteLength:2,components:4};case S:case 1013:case C:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?F(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);
/**
* @license
* Copyright 2010-2026 Three.js Authors
* SPDX-License-Identifier: MIT
*/
function es(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ts(e){let t=/* @__PURE__ */ new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}let ns={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},W={common:{diffuse:{value:/*@__PURE__*/ new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:/*@__PURE__*/ new H},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new H},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:/*@__PURE__*/ new H}},envmap:{envMap:{value:null},envMapRotation:{value:/*@__PURE__*/ new H},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:/*@__PURE__*/ new H}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:/*@__PURE__*/ new H}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:/*@__PURE__*/ new H},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:/*@__PURE__*/ new H},normalScale:{value:/*@__PURE__*/ new B(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:/*@__PURE__*/ new H},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:/*@__PURE__*/ new H}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:/*@__PURE__*/ new H}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:/*@__PURE__*/ new H}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:/*@__PURE__*/ new U(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:/*@__PURE__*/ new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new H},alphaTest:{value:0},uvTransform:{value:/*@__PURE__*/ new H}},sprite:{diffuse:{value:/*@__PURE__*/ new U(0xffffff)},opacity:{value:1},center:{value:/*@__PURE__*/ new B(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:/*@__PURE__*/ new H},alphaMap:{value:null},alphaMapTransform:{value:/*@__PURE__*/ new H},alphaTest:{value:0}}},rs={basic:{uniforms:/*@__PURE__*/ ua([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:ns.meshbasic_vert,fragmentShader:ns.meshbasic_frag},lambert:{uniforms:/*@__PURE__*/ ua([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new U(0)},envMapIntensity:{value:1}}]),vertexShader:ns.meshlambert_vert,fragmentShader:ns.meshlambert_frag},phong:{uniforms:/*@__PURE__*/ ua([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new U(0)},specular:{value:/*@__PURE__*/ new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ns.meshphong_vert,fragmentShader:ns.meshphong_frag},standard:{uniforms:/*@__PURE__*/ ua([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ns.meshphysical_vert,fragmentShader:ns.meshphysical_frag},toon:{uniforms:/*@__PURE__*/ ua([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:/*@__PURE__*/ new U(0)}}]),vertexShader:ns.meshtoon_vert,fragmentShader:ns.meshtoon_frag},matcap:{uniforms:/*@__PURE__*/ ua([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:ns.meshmatcap_vert,fragmentShader:ns.meshmatcap_frag},points:{uniforms:/*@__PURE__*/ ua([W.points,W.fog]),vertexShader:ns.points_vert,fragmentShader:ns.points_frag},dashed:{uniforms:/*@__PURE__*/ ua([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ns.linedashed_vert,fragmentShader:ns.linedashed_frag},depth:{uniforms:/*@__PURE__*/ ua([W.common,W.displacementmap]),vertexShader:ns.depth_vert,fragmentShader:ns.depth_frag},normal:{uniforms:/*@__PURE__*/ ua([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:ns.meshnormal_vert,fragmentShader:ns.meshnormal_frag},sprite:{uniforms:/*@__PURE__*/ ua([W.sprite,W.fog]),vertexShader:ns.sprite_vert,fragmentShader:ns.sprite_frag},background:{uniforms:{uvTransform:{value:/*@__PURE__*/ new H},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ns.background_vert,fragmentShader:ns.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:/*@__PURE__*/ new H}},vertexShader:ns.backgroundCube_vert,fragmentShader:ns.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ns.cube_vert,fragmentShader:ns.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ns.equirect_vert,fragmentShader:ns.equirect_frag},distance:{uniforms:/*@__PURE__*/ ua([W.common,W.displacementmap,{referencePosition:{value:/*@__PURE__*/ new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ns.distance_vert,fragmentShader:ns.distance_frag},shadow:{uniforms:/*@__PURE__*/ ua([W.lights,W.fog,{color:{value:/*@__PURE__*/ new U(0)},opacity:{value:1}}]),vertexShader:ns.shadow_vert,fragmentShader:ns.shadow_frag}};rs.physical={uniforms:/*@__PURE__*/ ua([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:/*@__PURE__*/ new H},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:/*@__PURE__*/ new H},clearcoatNormalScale:{value:/*@__PURE__*/ new B(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:/*@__PURE__*/ new H},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:/*@__PURE__*/ new H},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:/*@__PURE__*/ new H},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:/*@__PURE__*/ new H},sheen:{value:0},sheenColor:{value:/*@__PURE__*/ new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:/*@__PURE__*/ new H},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:/*@__PURE__*/ new H},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:/*@__PURE__*/ new H},transmissionSamplerSize:{value:/*@__PURE__*/ new B},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:/*@__PURE__*/ new H},attenuationDistance:{value:0},attenuationColor:{value:/*@__PURE__*/ new U(0)},specularColor:{value:/*@__PURE__*/ new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:/*@__PURE__*/ new H},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:/*@__PURE__*/ new H},anisotropyVector:{value:/*@__PURE__*/ new B},anisotropyMap:{value:null},anisotropyMapTransform:{value:/*@__PURE__*/ new H}}]),vertexShader:ns.meshphysical_vert,fragmentShader:ns.meshphysical_frag};let is={r:0,b:0,g:0},as=/*@__PURE__*/ new xt,os=/*@__PURE__*/ new H;os.set(-1,0,0,0,1,0,0,0,1);function ss(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Jr(new $i(1,1,1),new _a({name:`BackgroundCubeMaterial`,uniforms:la(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(as.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(os),l.material.toneMapped=at.getTransfer(i.colorSpace)!==de,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Jr(new oa(2,2),new _a({name:`BackgroundMaterial`,uniforms:la(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=at.getTransfer(i.colorSpace)!==de,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(is,pa(e)),n.buffers.color.setClear(is.r,is.g,is.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function cs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function ls(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function us(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(F(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&F(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&F(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ds(e){let t=this,n=null,r=0,i=!1,a=!1,o=new fr,s=new H,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fs=class extends vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ji(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new $i(5,5,5),i=new _a({name:`CubemapFromEquirect`,uniforms:la(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Jr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new No(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};let ps=/*@__PURE__*/ new V,ms=/*@__PURE__*/ new U;var hs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new No(1,10,null),this._boxMesh=new Jr(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ps}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ms));let h=new No(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ss(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Ke(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=gs(e,!1,!1),n=Math.log2(e)-3;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=gs(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ss()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xs()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vs(),this._integrationMaterial=ys());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/16);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-3)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(256*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bs());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function gs(e,t,n){return new fs(e,{minFilter:y,generateMipmaps:t,type:w,colorSpace:N,depthBuffer:n})}function _s(e,t,n){return new _a({name:e,uniforms:t,vertexShader:ns.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function vs(){return _s(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ys(){return _s(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function bs(){return _s(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function xs(){return _s(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ss(){return _s(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cs(e){let t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new hs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new hs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=/* @__PURE__ */ new WeakMap,n=/* @__PURE__ */ new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ws(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ce(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ts(e,t,n,r){let i={},a=/* @__PURE__ */ new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Gn:Wn)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Es(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Ds(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:I(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Os(e,t,n){let r=/* @__PURE__ */ new WeakMap,i=new gt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),a===!0&&(p=3);let m=o.attributes.position.count*p,h=1;m>t.maxTextureSize&&(h=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let g=new Float32Array(m*h*4*u),_=new yt(g,m,h,u);_.type=C,_.needsUpdate=!0;let v=p*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=m*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new B(m,h)},r.set(o,d);function f(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,f)}o.addEventListener(`dispose`,f)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function ks(e,t,n,r,i){let a=/* @__PURE__ */ new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=/* @__PURE__ */ new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}let As={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function js(e,t,n,r,i,a){let o=new vt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ir;u.setAttribute(`position`,new Kn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Kn([0,2,0,0,2,0],2));let d=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Jr(u,d),p=new Eo(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new vt(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}),c=new vt(t,n,{type:w,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Xi(t,n),a===!0&&(l.format=A,l.type=D)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},at.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=As[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}let Ms=/*@__PURE__*/ new ht,Ns=/*@__PURE__*/ new Xi(1,1),Ps=/*@__PURE__*/ new Zi(1),Fs=/*@__PURE__*/ new yt,Is=/*@__PURE__*/ new bt,Ls=/*@__PURE__*/ new Ji,Rs=[],zs=[],Bs=/* @__PURE__ */ new Float32Array(16),Vs=/* @__PURE__ */ new Float32Array(9),Hs=/* @__PURE__ */ new Float32Array(4);function Us(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Rs[i];if(a===void 0&&(a=new Float32Array(i),Rs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ws(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Gs(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ks(e,t){let n=zs[t];n===void 0&&(n=new Int32Array(t),zs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2fv(this.addr,t),Gs(n,t)}}function Ys(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ws(n,t))return;e.uniform3fv(this.addr,t),Gs(n,t)}}function Xs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4fv(this.addr,t),Gs(n,t)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Hs.set(r),e.uniformMatrix2fv(this.addr,!1,Hs),Gs(n,r)}}function Qs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Vs.set(r),e.uniformMatrix3fv(this.addr,!1,Vs),Gs(n,r)}}function $s(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ws(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Gs(n,t)}else{if(Ws(n,r))return;Bs.set(r),e.uniformMatrix4fv(this.addr,!1,Bs),Gs(n,r)}}function ec(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2iv(this.addr,t),Gs(n,t)}}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3iv(this.addr,t),Gs(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4iv(this.addr,t),Gs(n,t)}}function ic(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ws(n,t))return;e.uniform2uiv(this.addr,t),Gs(n,t)}}function oc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ws(n,t))return;e.uniform3uiv(this.addr,t),Gs(n,t)}}function sc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ws(n,t))return;e.uniform4uiv(this.addr,t),Gs(n,t)}}function cc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?cc(Ns):Ms,n.setTexture2D(t||a,i)}function uc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Is,i)}function dc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?cc(Ps):Ls,n.setTextureCube(t||a,i)}function fc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Fs,i)}function pc(e){switch(e){case 5126:return qs;case 35664:return Js;case 35665:return Ys;case 35666:return Xs;case 35674:return Zs;case 35675:return Qs;case 35676:return $s;case 5124:case 35670:return ec;case 35667:case 35671:return tc;case 35668:case 35672:return nc;case 35669:case 35673:return rc;case 5125:return ic;case 36294:return ac;case 36295:return oc;case 36296:return sc;case 35678:case 36198:case 36298:case 36306:case 35682:return lc;case 35679:case 36299:case 36307:return uc;case 35680:case 36300:case 36308:case 36293:return dc;case 36289:case 36303:case 36311:case 36292:return fc}}function mc(e,t){e.uniform1fv(this.addr,t)}function hc(e,t){let n=Us(t,this.size,2);e.uniform2fv(this.addr,n)}function gc(e,t){let n=Us(t,this.size,3);e.uniform3fv(this.addr,n)}function _c(e,t){let n=Us(t,this.size,4);e.uniform4fv(this.addr,n)}function vc(e,t){let n=Us(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yc(e,t){let n=Us(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bc(e,t){let n=Us(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xc(e,t){e.uniform1iv(this.addr,t)}function Sc(e,t){e.uniform2iv(this.addr,t)}function Cc(e,t){e.uniform3iv(this.addr,t)}function wc(e,t){e.uniform4iv(this.addr,t)}function Tc(e,t){e.uniform1uiv(this.addr,t)}function Ec(e,t){e.uniform2uiv(this.addr,t)}function Dc(e,t){e.uniform3uiv(this.addr,t)}function Oc(e,t){e.uniform4uiv(this.addr,t)}function kc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?cc(Ns):Ms;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Ac(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Is,a[e])}function jc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?cc(Ps):Ls;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Mc(e,t,n){let r=this.cache,i=t.length,a=Ks(n,i);Ws(r,a)||(e.uniform1iv(this.addr,a),Gs(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Fs,a[e])}function Nc(e){switch(e){case 5126:return mc;case 35664:return hc;case 35665:return gc;case 35666:return _c;case 35674:return vc;case 35675:return yc;case 35676:return bc;case 5124:case 35670:return xc;case 35667:case 35671:return Sc;case 35668:case 35672:return Cc;case 35669:case 35673:return wc;case 5125:return Tc;case 36294:return Ec;case 36295:return Dc;case 36296:return Oc;case 35678:case 36198:case 36298:case 36306:case 35682:return kc;case 35679:case 36299:case 36307:return Ac;case 35680:case 36300:case 36308:case 36293:return jc;case 36289:case 36303:case 36311:case 36292:return Mc}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pc(t.type)}},Fc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nc(t.type)}},Ic=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}};let Lc=/(\w+)(\])?(\[|\.)?/g;function Rc(e,t){e.seq.push(t),e.map[t.id]=t}function zc(e,t,n){let r=e.name,i=r.length;for(Lc.lastIndex=0;;){let a=Lc.exec(r),o=Lc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Rc(n,l===void 0?new Pc(s,e,t):new Fc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ic(s),Rc(n,e)),n=e}}}var Bc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);zc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Vc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}let Hc=0;function Uc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}let Wc=/*@__PURE__*/ new H;function Gc(e){at._getMatrix(Wc,at.workingColorSpace,e);let t=`mat3( ${Wc.elements.map(e=>e.toFixed(4))} )`;switch(at.getTransfer(e)){case P:return[t,`LinearTransferOETF`];case de:return[t,`sRGBTransferOETF`];default:return F(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Kc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Uc(e.getShaderSource(t),r)}return i}function qc(e,t){let n=Gc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}let Jc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Yc(e,t){let n=Jc[t];return n===void 0?(F(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}let Xc=/*@__PURE__*/ new V;function Zc(){return at.getLuminanceCoefficients(Xc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Xc.x.toFixed(4)}, ${Xc.y.toFixed(4)}, ${Xc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Qc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(tl).join(`
`)}function $c(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function el(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function tl(e){return e!==``}function nl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function rl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}let il=/^[ \t]*#include +<([\w\d./]+)>/gm;function al(e){return e.replace(il,ol)}function ol(e,t){let n=ns[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return al(n)}let sl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cl(e){return e.replace(sl,ll)}function ll(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ul(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}let dl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function fl(e){return dl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}let pl={302:`ENVMAP_MODE_REFRACTION`};function ml(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:pl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}let hl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function gl(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:hl[e.combine]||`ENVMAP_BLENDING_NONE`}function _l(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=fl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ml(n),d=gl(n),f=Qc(n),p=$c(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(tl).join(`
`),g.length>0&&(g+=`
`)):(h=[ul(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(tl).join(`
`),g=[ul(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ns.tonemapping_pars_fragment,n.toneMapping===0?``:Yc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ns.colorspace_pars_fragment,qc(`linearToOutputTexel`,n.outputColorSpace),Zc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(tl).join(`
`)),o=al(o),o=nl(o,n),o=rl(o,n),s=al(s),s=nl(s,n),s=rl(s,n),o=cl(o),s=cl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Vc(i,i.VERTEX_SHADER,v),x=Vc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Kc(i,b,`vertex`),n=Kc(i,x,`fragment`);I(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):F(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Bc(i,m),w=el(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,37297)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Hc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}let vl=0;var yl=class{constructor(){this.shaderCache=/* @__PURE__ */ new Map,this.materialCache=/* @__PURE__ */ new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=/* @__PURE__ */ new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bl(e),t.set(e,n)),n}},bl=class{constructor(e){this.id=vl++,this.code=e,this.usedTimes=0}};function xl(e){return e===1030||e===37490||e===36285}function Sl(e,t,n,r,i,a){let o=new Mt,s=new yl,c=/* @__PURE__ */ new Set,l=[],u=/* @__PURE__ */ new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&F(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=rs[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,P=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,I=pe&&!!i.diffuseRoughnessMap,Ce=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=ve&&!!i.transmissionMap,je=ve&&!!i.thicknessMap,L=!!i.gradientMap,Me=!!i.alphaMap,Ne=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Re={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?Le.length-1:null,envMapSize:ie?Le[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&xl(i.normalMap.format),metalnessMap:N,roughnessMap:P,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:I,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:ve,transmissionMap:Ae,thicknessMap:je,gradientMap:L,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:P&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Me&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Me),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&at.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&at.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=rs[t];n=ma.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new _l(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Cl(){let e=/* @__PURE__ */ new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=/* @__PURE__ */ new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function wl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Tl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function El(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||wl),r.length>1&&r.sort(t||Tl),i.length>1&&i.sort(t||Tl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Dl(){let e=/* @__PURE__ */ new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new El,e.set(t,[i])):n>=r.length?(i=new El,r.push(i)):i=r[n],i}function n(){e=/* @__PURE__ */ new WeakMap}return{get:t,dispose:n}}function Ol(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new V,color:new U};break;case`SpotLight`:n={position:new V,direction:new V,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new V,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new V,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new V,halfWidth:new V,halfHeight:new V}}return e[t.id]=n,n}}}function kl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new B,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}let Al=0;function jl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ml(e){let t=new Ol,n=kl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new V);let i=new V,a=new xt,o=new xt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(jl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Al++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Nl(e){let t=new Ml(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Pl(e){let t=/* @__PURE__ */ new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Nl(e),t.set(n,[a])):r>=i.length?(a=new Nl(e),i.push(a)):a=i[r],a}function r(){t=/* @__PURE__ */ new WeakMap}return{get:n,dispose:r}}let Fl=[/*@__PURE__*/ new V(1,0,0),/*@__PURE__*/ new V(-1,0,0),/*@__PURE__*/ new V(0,1,0),/*@__PURE__*/ new V(0,-1,0),/*@__PURE__*/ new V(0,0,1),/*@__PURE__*/ new V(0,0,-1)],Il=[/*@__PURE__*/ new V(0,-1,0),/*@__PURE__*/ new V(0,-1,0),/*@__PURE__*/ new V(0,0,1),/*@__PURE__*/ new V(0,0,-1),/*@__PURE__*/ new V(0,-1,0),/*@__PURE__*/ new V(0,-1,0)],Ll=/*@__PURE__*/ new xt,Rl=/*@__PURE__*/ new V,zl=/*@__PURE__*/ new V;function Bl(e,t,n){let r=new wi,i=new B,a=new B,o=new gt,s=new Sa,c=new Ca,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new _a({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new B},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new ir;h.setAttribute(`position`,new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Jr(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(F(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){F(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){F(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new vt(i.x,i.y,{format:ne,type:w,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Xi(i.x,i.y,C),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=k,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new fs(i.x),d.map.depthTexture=new Zi(i.x,S)):(d.map=new vt(i.x,i.y),d.map.depthTexture=new Xi(i.x,i.y,S)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=k,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Rl.setFromMatrixPosition(l.matrixWorld),e.position.copy(Rl),zl.copy(e.position),zl.add(Fl[t]),e.up.copy(Il[t]),e.lookAt(zl),e.updateMatrixWorld(),n.makeTranslation(-Rl.x,-Rl.y,-Rl.z),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ll,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),T(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new vt(i.x,i.y,{format:ne,type:w}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Vl(e,t){function n(){let t=!1,n=new gt,r=null,i=new gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):P(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Te[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):P(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=/* @__PURE__ */ new WeakMap,u={},d={},f={},p=/* @__PURE__ */ new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new gt().fromArray(ae),ce=new gt().fromArray(oe);function le(t,n,r,i){let a=/* @__PURE__ */ new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),N(e.CULL_FACE),ge(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function P(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(P(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:I(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:I(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:I(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:I(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?P(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):P(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?P(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):P(e.POLYGON_OFFSET_FILL)}function Se(t){t?N(e.SCISSOR_TEST):P(e.SCISSOR_TEST)}function F(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function Ce(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function we(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function L(){try{e.texStorage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){I(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Le(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function Re(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function R(t,n){let r=l.get(n);r===void 0&&(r=/* @__PURE__ */ new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Be(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=/* @__PURE__ */ new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new U(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:P,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:F,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Ne,texImage3D:Pe,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:R,uniformBlockBinding:ze,texStorage2D:L,texStorage3D:Me,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:Le,viewport:Re,reset:Be}}function Hl(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new B,u=/* @__PURE__ */ new WeakMap,b=/* @__PURE__ */ new Set,x,S=/* @__PURE__ */ new WeakMap,C=/* @__PURE__ */ new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):ve(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),F(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&F(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];F(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||F(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?P:at.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,F(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&le(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function le(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ue(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&oe(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,i){let a=r.get(t);if(t.isVideoTexture&&je(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)F(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)F(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?Ce(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let me={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},he={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&F(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ye(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=de(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function be(e,t,n){return Math.floor(Math.floor(e/n)/t)}function xe(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=be(n.start,r.width,4),c=be(t.start,r.width,4);n.start<=i+1&&a===c&&be(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function Se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ye(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=at.getPrimaries(at.workingColorSpace),r=o.colorSpace===``?null:at.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=L(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=te(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);_e(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=j(o,t);if(o.isDepthTexture)p=ne(o.format===A,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&xe(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=Qo(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=Qo(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Me(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function Ce(t,o,s){if(o.image.length!==6)return;let c=ye(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=at.getPrimaries(at.workingColorSpace),r=o.colorSpace===``?null:at.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=L(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=te(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h);_e(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ne(o.format===A,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?F(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function we(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=te(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ke(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Te(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=te(o.internalFormat,c,l,o.normalized,o.colorSpace);Ae(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ke(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ke(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ee(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):fe(i.depthTexture,0);let u=c.__webglTexture,d=ke(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ae(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function De(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ee(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ee(i.__webglFramebuffer[0],t,0):Ee(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Te(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Te(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Oe=[];function ke(e){return Math.min(i.maxSamples,e.samples)}function Ae(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function je(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function L(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(at.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&F(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):I(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&F(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?Se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=pe,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&we(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&De(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,ae),re(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ae(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=te(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ke(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Te(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),_e(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)we(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),_e(c,a),we(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),_e(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)we(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else we(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&De(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=ee(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ae(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Oe.length=0,Oe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Oe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Oe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Ae,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Ul(e,t){function n(n,r=``){let i,a=at.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Qi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _a({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Jr(new oa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gl=class extends Ee{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Wl,g={},_=t.getContextAttributes(),v=null,y=null,x=[],C=[],w=new B,T=null,E=null,ee=new xo;ee.viewport=new gt;let te=new xo;te.viewport=new gt;let ne=[ee,te],j=new Po,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Zt,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Zt,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Zt,x[e]=t),t.getHandSpace()};function ie(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}re=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&F(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?A:k,a=_.stencil?D:S);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new vt(d.textureWidth,d.textureHeight,{format:O,type:b,depthTexture:new Xi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new vt(f.framebufferWidth,f.framebufferHeight,{format:O,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Ae*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=ne[n];o===void 0&&(o=new xo,o.layers.enable(n),o.viewport=new gt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Qi,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let N=new es;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}};let Kl=/*@__PURE__*/ new xt,ql=/*@__PURE__*/ new H;ql.set(-1,0,0,0,1,0,0,0,1);function Jl(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,pa(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Kl.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ql),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Yl(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?F(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):F(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}let Xl=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zl=null;function Ql(){return Zl===null&&(Zl=new ci(Xl,16,16,ne,w),Zl.name=`DFG_LUT`,Zl.minFilter=_,Zl.magFilter=_,Zl.wrapS=f,Zl.wrapT=f,Zl.generateMipmaps=!1,Zl.needsUpdate=!0),Zl}var $l=class{constructor(e={}){let{canvas:t=ye(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=/* @__PURE__ */ new Set([re,j,te]),g=/* @__PURE__ */ new Set([b,S,x,D,T,E]),_=/* @__PURE__ */ new Uint32Array(4),v=/* @__PURE__ */ new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],ee=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=ue;let le=0,N=0,P=null,de=-1,fe=null,pe=new gt,me=new gt,ge=null,_e=new U(0),ve=0,be=t.width,Se=t.height,Ce=1,Te=null,Ee=null,De=new gt(0,0,be,Se),Oe=new gt(0,0,be,Se),ke=!1,Ae=new wi,je=new Ei,L=!1,Me=!1,Ne=new xt,Pe=new V,Fe=new gt,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return P===null?Ce:1}let R=n;function ze(e,n){return t.getContext(e,n)}let Be,Ve,z,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,B,Qe,$e,et,H,tt,nt,rt,it,ot;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,lt,!1),t.addEventListener(`webglcontextrestored`,ut,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),R===null){let t=`webgl2`;if(R=ze(t,e),R===null)throw ze(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}st()}catch(e){throw t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),I(`WebGLRenderer: `+e.message),e}function st(){Be=new ws(R),Be.init(),rt=new Ul(R,Be),Ve=new us(R,Be,e,rt),z=new Vl(R,Be),Ve.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),oe=R.createFramebuffer(),se=R.createFramebuffer(),ce=R.createFramebuffer(),He=new Ds(R),Ue=new Cl,We=new Hl(R,Be,z,Ue,Ve,rt,He),Ge=new Cs(M),Ke=new ts(R),it=new cs(R,Ke),qe=new Ts(R,Ke,He,it),Je=new ks(R,qe,Ke,it,He),H=new Os(R,Ve,We),Qe=new ds(Ue),Ye=new Sl(M,Ge,Be,Ve,it,Qe),Xe=new Jl(M,Ue),Ze=new Dl,B=new Pl(Be),et=new ss(M,Ge,z,Je,p,s),$e=new Bl(M,Je,Ve),ot=new Yl(R,He,Ve,z),tt=new ls(R,Be,He),nt=new Es(R,Be,He),He.programs=Ye.programs,M.capabilities=Ve,M.extensions=Be,M.properties=Ue,M.renderLists=Ze,M.shadowMap=$e,M.state=z,M.info=He}m!==1009&&(ne=new js(m,t.width,t.height,o,r,i));let ct=new Gl(M,R);this.xr=ct,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&(Ce=e,this.setSize(be,Se,!1))},this.getSize=function(e){return e.set(be,Se)},this.setSize=function(e,n,r=!0){ct.isPresenting?F(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)I(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){F(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(De)},this.setViewport=function(e,t,n,r){e.isVector4?De.set(e.x,e.y,e.z,e.w):De.set(e,t,n,r),z.viewport(pe.copy(De).multiplyScalar(Re()).round())},this.getScissor=function(e){return e.copy(Oe)},this.setScissor=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),z.scissor(me.copy(Oe).multiplyScalar(Re()).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(e){z.setScissorTest(ke=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=et.getClearColor(),r=et.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,lt,!1),t.removeEventListener(`webglcontextrestored`,ut,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),et.dispose(),Ze.dispose(),B.dispose(),We.dispose(),Ue.dispose(),Ge.dispose(),Je.dispose(),qe.dispose(),it.dispose(),ot.dispose(),Ye.dispose(),ct.dispose(),ct.removeEventListener(`sessionstart`,bt),ct.removeEventListener(`sessionend`,St),Ct.stop()};function lt(e){e.preventDefault(),xe(`WebGLRenderer: Context Lost.`),ie=!0}function ut(){xe(`WebGLRenderer: Context Restored.`),ie=!1;let e=He.autoReset,t=$e.enabled,n=$e.autoUpdate,r=$e.needsUpdate,i=$e.type;st(),He.autoReset=e,$e.enabled=t,$e.autoUpdate=n,$e.needsUpdate=r,$e.type=i}function dt(e){I(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),Ue.remove(e)}function mt(e){let t=Ue.get(e).programs;t!==void 0&&(t.forEach(function(e){Ye.releaseProgram(e)}),e.isShaderMaterial&&Ye.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ie);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Pt(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=qe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Ke.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*Re()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ke.get(c).bytesPerElement:1,o=Ue.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),L===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,At(e,t,r),e.side=0,e.needsUpdate=!0,At(e,t,r),e.side=2):At(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=B.get(n),k.init(t),ee.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),Me=this.localClippingEnabled,L=Qe.init(this.clippingPlanes,Me),L===!0&&Qe.setGlobalState(this.clippingPlanes,t),ae!==null&&$e.render(k.state.shadowsArray,n,t);let r=/* @__PURE__ */ new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),k=ee.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Ue.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function yt(e){_t&&_t(e)}function bt(){Ct.stop()}function St(){Ct.start()}let Ct=new es;Ct.setAnimationLoop(yt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){_t=e,ct.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},ct.addEventListener(`sessionstart`,bt),ct.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){I(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=ct.enabled===!0&&ct.isPresenting===!0,r=ne!==null&&(P===null||n)&&ne.begin(M,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(t),t=ct.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,P),k=B.get(e,ee.length),k.init(t),k.state.textureUnits=We.getTextureUnits(),ee.push(k),Ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?je.setFromArrayCamera(t):Ae.setFromProjectionMatrix(Ne,he,t.reversedDepth),Me=this.localClippingEnabled,L=Qe.init(this.clippingPlanes,Me),O=Ze.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,M.sortObjects)}wt(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(Te,Ee),Le=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Le&&et.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),L===!0&&Qe.beginShadows();let i=k.state.shadowsArray;if($e.render(i,e,t),L===!0&&Qe.endShadows(),(r&&ne.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Le&&et.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(O,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Le&&et.render(e),Tt(O,e,t)}P!==null&&N===0&&(We.updateMultisampleRenderTarget(P),We.updateRenderTargetMipmap(P)),r&&ne.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),it.resetDefaultState(),de=-1,fe=null,ee.pop(),ee.length>0?(k=ee[ee.length-1],We.setTextureUnits(k.state.textureUnits),L===!0&&Qe.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,ae!==null&&ae.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?je:Ae;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ne);let i=Je.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Fe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?je:Ae;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Je.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Fe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Fe.copy(e.boundingSphere.center)),Fe.applyMatrix4(e.matrixWorld).applyMatrix4(Ne)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Fe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Fe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),L===!0&&Qe.setGlobalState(M.clippingPlanes,n),r&&z.viewport(pe.copy(r)),i.length>0&&Dt(i,t,n),a.length>0&&Dt(a,t,n),o.length>0&&Dt(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Be.has(`EXT_color_buffer_half_float`)||Be.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new vt(1,1,{generateMipmaps:!0,type:e?w:b,minFilter:y,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(_e),ve=M.getClearAlpha(),ve<1&&M.setClearColor(0xffffff,.5),M.clear(),Le&&et.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),L===!0&&Qe.setGlobalState(M.clippingPlanes,r),Dt(e,n,r),We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a),Be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(_e,ve),d!==void 0&&(r.viewport=d),M.toneMapping=u}function Dt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function kt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function At(e,t,n){t.isScene!==!0&&(t=Ie);let r=Ue.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=Ye.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=Ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ge.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=/* @__PURE__ */ new Map,r.programs=l,r.programVariants=/* @__PURE__ */ new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Nt(e,s),d}else s.uniforms=Ye.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=Ye.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Nt(e,s),r.needsLights=It(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=kt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function jt(e,t,n,r,i){let a=Ue.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=At(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Mt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Bc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Nt(e,t){let n=Ue.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Pt(e,t,n,r,i){t.isScene!==!0&&(t=Ie),We.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:at.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ge.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ue.get(r),y=k.state.lights;if(L===!0&&(Me===!0||e!==fe)){let t=e===fe&&r.id===de;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===kt(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?jt(r,t,i,s,h):At(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let w=!1,T=!1,E=!1,D=S.getUniforms(),O=v.uniforms;if(z.useProgram(S.program)&&(w=!0,T=!0,E=!0),r.id!==de&&(de=r.id,T=!0),w||fe!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),D.setValue(R,`projectionMatrix`,e.projectionMatrix),D.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=D.map.cameraPosition;t!==void 0&&t.setValue(R,Pe.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&D.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&D.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&D.setValue(R,`sunShadowMap`,y.state.sunShadowMap,We),y.state.directionalShadowMap.length>0&&D.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,We),y.state.spotShadowMap.length>0&&D.setValue(R,`spotShadowMap`,y.state.spotShadowMap,We),y.state.pointShadowMap.length>0&&D.setValue(R,`pointShadowMap`,y.state.pointShadowMap,We)),i.isSkinnedMesh){D.setOptional(R,i,`bindMatrix`),D.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(R,`boneTexture`,e.boneTexture,We))}i.isBatchedMesh&&(D.setOptional(R,i,`batchingTexture`),D.setValue(R,`batchingTexture`,i._matricesTexture,We),D.setOptional(R,i,`batchingIdTexture`),D.setValue(R,`batchingIdTexture`,i._indirectTexture,We),D.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&D.setValue(R,`batchingColorTexture`,i._colorsTexture,We));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&H.update(i,n,S),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,D.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Ql()),T){if(D.setValue(R,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&Ft(O,E),a&&r.fog===!0&&Xe.refreshFogUniforms(O,a),Xe.refreshMaterialUniforms(O,r,Ce,Se,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=C,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Bc.upload(R,Mt(v),O,We)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Bc.upload(R,Mt(v),O,We),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&D.setValue(R,`center`,i.center),D.setValue(R,`modelViewMatrix`,i.modelViewMatrix),D.setValue(R,`normalMatrix`,i.normalMatrix),D.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,S),ot.bind(n,S)}}return S}function Ft(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function It(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=Ue.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ue.get(e.texture).__webglTexture=t,Ue.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ue.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,le=t,N=n;let r=null,i=!1,a=!1;if(e){let o=Ue.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),ge=e.scissorTest,z.viewport(pe),z.scissor(me),z.setScissorTest(ge),de=-1;return}if(o.__webglFramebuffer===void 0)We.setupRenderTarget(e);else if(o.__hasExternalTextures)We.rebindTextures(e,Ue.get(e.texture).__webglTexture,Ue.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ue.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);We.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ue.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&We.useMultisampledRTT(e)===!1?Ue.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),ge=e.scissorTest}else pe.copy(De).multiplyScalar(Ce).floor(),me.copy(Oe).multiplyScalar(Ce).floor(),ge=ke;if(n!==0&&(r=oe),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(pe),z.scissor(me),z.setScissorTest(ge),i){let r=Ue.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ue.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ue.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}de=-1};function Lt(e){let t=Ue.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ve.textureFormatReadable(e.format),t.__typeReadable=Ve.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Lt(o);if(u.__formatReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){I(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=P===null?null:Ue.get(P).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Lt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=P===null?null:Ue.get(P).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await we(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;We.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(We.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(We.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(We.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ue.get(e),r=Ue.get(t),h=Ue.get(n.__renderTarget),g=Ue.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ue.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ue.has(e)){let n=Ue.get(e),r=Ue.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,se),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){Ue.get(e).__webglFramebuffer===void 0&&We.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?We.setTextureCube(e,0):e.isData3DTexture?We.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?We.setTexture2DArray(e,0):We.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){le=0,N=0,P=null,z.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return he}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}},eu=Uint8Array,tu=Uint16Array,nu=Int32Array,ru=new eu([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),iu=new eu([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),au=new eu([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ou=function(e,t){
/*!
fflate - fast JavaScript compression/decompression
<https://101arrowz.github.io/fflate>
Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
version 0.8.3
*/
for(var n=new tu(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var i=new nu(n[30]),r=1;r<30;++r)for(var a=n[r];a<n[r+1];++a)i[a]=a-n[r]<<5|r;return{b:n,r:i}},su=ou(ru,2),cu=su.b,lu=su.r;cu[28]=258,lu[258]=28;var uu=ou(iu,0),du=uu.b;uu.r;for(var fu=new tu(32768),pu=0;pu<32768;++pu){var mu=(pu&43690)>>1|(pu&21845)<<1;mu=(mu&52428)>>2|(mu&13107)<<2,mu=(mu&61680)>>4|(mu&3855)<<4,fu[pu]=((mu&65280)>>8|(mu&255)<<8)>>1}for(var hu=(function(e,t,n){for(var r=e.length,i=0,a=new tu(t);i<r;++i)e[i]&&++a[e[i]-1];var o=new tu(t);for(i=1;i<t;++i)o[i]=o[i-1]+a[i-1]<<1;var s;if(n){s=new tu(1<<t);var c=15-t;for(i=0;i<r;++i)if(e[i])for(var l=i<<4|e[i],u=t-e[i],d=o[e[i]-1]++<<u,f=d|(1<<u)-1;d<=f;++d)s[fu[d]>>c]=l}else for(s=new tu(r),i=0;i<r;++i)e[i]&&(s[i]=fu[o[e[i]-1]++]>>15-e[i]);return s}),gu=new eu(288),pu=0;pu<144;++pu)gu[pu]=8;for(var pu=144;pu<256;++pu)gu[pu]=9;for(var pu=256;pu<280;++pu)gu[pu]=7;for(var pu=280;pu<288;++pu)gu[pu]=8;for(var _u=new eu(32),pu=0;pu<32;++pu)_u[pu]=5;var vu=/*#__PURE__*/ hu(gu,9,1),yu=/*#__PURE__*/ hu(_u,5,1),bu=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},xu=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},Su=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},Cu=function(e){return(e+7)/8|0},wu=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new eu(e.subarray(t,n))},Tu=[`unexpected EOF`,`invalid block type`,`invalid length/literal`,`invalid distance`,`stream finished`,`no stream handler`,,`no callback`,`invalid UTF-8 data`,`extra field too long`,`date not in range 1980-2099`,`filename too long`,`stream finishing`,`invalid zip data`],Eu=function(e,t,n){var r=Error(t||Tu[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,Eu),!n)throw r;return r},Du=function(e,t,n,r){var i=e.length,a=r?r.length:0;if(!i||t.f&&!t.l)return n||new eu(0);var o=!n,s=o||t.i!=2,c=t.i;o&&(n=new eu(i*3));var l=function(e){var t=n.length;if(e>t){var r=new eu(Math.max(t*2,e));r.set(n),n=r}},u=t.f||0,d=t.p||0,f=t.b||0,p=t.l,m=t.d,h=t.m,g=t.n,_=i*8;do{if(!p){u=xu(e,d,1);var v=xu(e,d+1,3);if(d+=3,!v){var y=Cu(d)+4,b=e[y-4]|e[y-3]<<8,x=y+b;if(x>i){c&&Eu(0);break}s&&l(f+b),n.set(e.subarray(y,x),f),t.b=f+=b,t.p=d=x*8,t.f=u;continue}if(v==1)p=vu,m=yu,h=9,g=5;else if(v==2){var S=xu(e,d,31)+257,C=xu(e,d+10,15)+4,w=S+xu(e,d+5,31)+1;d+=14;for(var T=new eu(w),E=new eu(19),D=0;D<C;++D)E[au[D]]=xu(e,d+D*3,7);d+=C*3;for(var O=bu(E),k=(1<<O)-1,A=hu(E,O,1),D=0;D<w;){var ee=A[xu(e,d,k)];d+=ee&15;var y=ee>>4;if(y<16)T[D++]=y;else{var te=0,ne=0;for(y==16?(ne=3+xu(e,d,3),d+=2,te=T[D-1]):y==17?(ne=3+xu(e,d,7),d+=3):y==18&&(ne=11+xu(e,d,127),d+=7);ne--;)T[D++]=te}}var j=T.subarray(0,S),re=T.subarray(S);h=bu(j),g=bu(re),p=hu(j,h,1),m=hu(re,g,1)}else Eu(1);if(d>_){c&&Eu(0);break}}s&&l(f+131072);for(var M=(1<<h)-1,ie=(1<<g)-1,ae=d;;ae=d){var te=p[Su(e,d)&M],oe=te>>4;if(d+=te&15,d>_){c&&Eu(0);break}if(te||Eu(2),oe<256)n[f++]=oe;else if(oe==256){ae=d,p=null;break}else{var se=oe-254;if(oe>264){var D=oe-257,ce=ru[D];se=xu(e,d,(1<<ce)-1)+cu[D],d+=ce}var le=m[Su(e,d)&ie],ue=le>>4;le||Eu(3),d+=le&15;var re=du[ue];if(ue>3){var ce=iu[ue];re+=Su(e,d)&(1<<ce)-1,d+=ce}if(d>_){c&&Eu(0);break}s&&l(f+131072);var N=f+se;if(f<re){var P=a-re,de=Math.min(re,N);for(P+f<0&&Eu(3);f<de;++f)n[f]=r[P+f]}for(;f<N;++f)n[f]=n[f-re]}}t.l=p,t.p=ae,t.b=f,t.f=u,p&&(u=1,t.m=h,t.d=m,t.n=g)}while(!u);return f!=n.length&&o?wu(n,0,f):n.subarray(0,f)},Ou=/*#__PURE__*/ new eu(0),ku=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&Eu(6,`invalid gzip data`);var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},Au=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0};function ju(e,t){var n=ku(e);return n+8>e.length&&Eu(6,`invalid gzip data`),Du(e.subarray(n,-8),{i:2},t&&t.out||new eu(Au(e)),t&&t.dictionary)}var Mu=typeof TextDecoder<`u`&&/*#__PURE__*/ new TextDecoder;try{Mu.decode(Ou,{stream:!0})}catch{}function Nu(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ir;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Pu(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Pu(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Pu(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Un(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Fu(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function Iu(e){let t=/* @__PURE__ */ new Map,n=/* @__PURE__ */ new Map,r=e.clone();return Lu(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function Lu(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)Lu(e.children[r],t.children[r],n)}var Ru=class extends $a{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Gu(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new nd(e)}),this.register(function(e){return new rd(e)}),this.register(function(e){return new id(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new Wu(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new td(e)}),this.register(function(e){return new ed(e)}),this.register(function(e){return new Hu(e)}),this.register(function(e){return new ad(e,Vu.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ad(e,Vu.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new od(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=ko.extractUrlBase(e);a=ko.resolveURL(t,this.path)}else a=ko.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new no(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===sd){try{a[Vu.KHR_BINARY_GLTF]=new ld(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Vu.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(/* @__PURE__ */ Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new Fd(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Vu.KHR_MATERIALS_UNLIT:a[t]=new Uu;break;case Vu.KHR_DRACO_MESH_COMPRESSION:a[t]=new ud(i,this.dracoLoader);break;case Vu.KHR_TEXTURE_TRANSFORM:a[t]=new dd;break;case Vu.KHR_MESH_QUANTIZATION:a[t]=new fd;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function zu(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Bu(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}let Vu={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`};var Hu=class{constructor(e){this.parser=e,this.name=Vu.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new U(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],N);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:o=new Oo(s),o.target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new To(s),o.distance=c;break;case`spot`:o=new Co(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),Dd(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Uu=class{constructor(){this.name=Vu.KHR_MATERIALS_UNLIT}getMaterialType(){return Ir}extendParams(e,t,n){let r=[];e.color=new U(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],N),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,ue))}return Promise.all(r)}},Wu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Gu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new B(e,e)}return Promise.all(r)}},Ku=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},qu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},Ju=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},Yu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_SHEEN}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new U(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],N)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,ue)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},Xu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},Zu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_VOLUME}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new U().setRGB(i[0],i[1],i[2],N),Promise.all(r)}},Qu=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_IOR}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},$u=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new U().setRGB(i[0],i[1],i[2],N),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,ue)),Promise.all(r)}},ed=class{constructor(e){this.parser=e,this.name=Vu.EXT_MATERIALS_BUMP}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},td=class{constructor(e){this.parser=e,this.name=Vu.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Bu(this.parser,e,this.name)===null?null:ba}extendMaterialParams(e,t){let n=Bu(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},nd=class{constructor(e){this.parser=e,this.name=Vu.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},rd=class{constructor(e){this.parser=e,this.name=Vu.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},id=class{constructor(e){this.parser=e,this.name=Vu.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},ad=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},od=class{constructor(e){this.name=Vu.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==gd.TRIANGLES&&e.mode!==gd.TRIANGLE_STRIP&&e.mode!==gd.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new xt,n=new V,a=new Qe,s=new V(1,1,1),c=new bi(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new fi(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new ir,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new fi(t.array,t.itemSize,t.normalized))}Jt.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}};let sd=`glTF`,cd={JSON:0x4e4f534a,BIN:5130562};var ld=class{constructor(e){this.name=Vu.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,12),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==sd)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-12,i=new DataView(e,12),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===cd.JSON){let r=new Uint8Array(e,12+a,t);this.content=n.decode(r)}else if(r===cd.BIN){let n=12+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},ud=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Vu.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=xd[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=xd[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=_d[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,N,n)})})}},dd=class{constructor(){this.name=Vu.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},fd=class{constructor(){this.name=Vu.KHR_MESH_QUANTIZATION}},pd=class extends ka{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}};let md=new Qe;var hd=class extends pd{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return md.fromArray(i).normalize().toArray(i),i}};let gd={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},_d={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vd={9728:m,9729:_,9984:h,9985:v,9986:g,9987:y},yd={33071:f,33648:p,10497:d},bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},xd={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},Sd={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},Cd={CUBICSPLINE:void 0,LINEAR:ie,STEP:M},wd={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function Td(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new ya({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function Ed(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function Dd(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function Od(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function kd(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function Ad(e){let t,n=e.extensions&&e.extensions[Vu.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+jd(n.attributes):e.indices+`:`+jd(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+jd(e.targets[n]);return t}function jd(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function Md(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function Nd(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}let Pd=new xt;var Fd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new zu,this.associations=/* @__PURE__ */ new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new oo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new no(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return Ed(i,a,r),Dd(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)}),!r)throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Vu.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(ko.resolveURL(t.uri,r.path),e,void 0,function(){i(/* @__PURE__ */ Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=bd[r.type],t=_d[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Un(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=bd[r.type],o=_d[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new ar(f,u/s),t.cache.add(n,c)),p=new cr(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Un(f,a,d);if(r.sparse!==void 0){let t=bd.SCALAR,n=_d[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Un(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=vd[n.magFilter]||1006,t.minFilter=vd[n.minFilter]||1008,t.wrapS=yd[n.wrapS]||1e3,t.wrapT=yd[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t),s});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ht(e);t.needsUpdate=!0,n(t)}),t.load(ko.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),Dd(e,a),e.userData.mimeType=a.mimeType||Nd(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Vu.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Vu.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Vu.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Vi,mr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Di,mr.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return ya}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Vu.KHR_MATERIALS_UNLIT]){let e=r[Vu.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new U(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],N),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,ue)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||wd.OPAQUE;if(l===wd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===wd.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Ir&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new B(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Ir&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Ir){let e=i.emissiveFactor;o.emissive=new U().setRGB(e[0],e[1],e[2],N)}return i.emissiveTexture!==void 0&&a!==Ir&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,ue)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),Dd(n,i),t.associations.set(n,{materials:e}),i.extensions&&Ed(r,n,i),n})}createUniqueName(e){let t=zo.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Vu.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return Ld(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=Ad(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Vu.KHR_DRACO_MESH_COMPRESSION]?i(o):Ld(new ir,o,t),o.mode===gd.TRIANGLE_STRIP?e=e.then(e=>Fu(e,1)):o.mode===gd.TRIANGLE_FAN&&(e=e.then(e=>Fu(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?Td(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===gd.TRIANGLES||u.mode===gd.TRIANGLE_STRIP||u.mode===gd.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new oi(l,f):new Jr(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===gd.LINES)d=new zi(l,f);else if(u.mode===gd.LINE_STRIP)d=new Fi(l,f);else if(u.mode===gd.LINE_LOOP)d=new Bi(l,f);else if(u.mode===gd.POINTS)d=new Ki(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&kd(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),Dd(d,i),u.extensions&&Ed(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&Ed(r,c[0],i),c[0];let l=new Yt;i.extensions&&Ed(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new xo(Ze.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Eo(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Dd(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new xt;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new di(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new qa(i,void 0,l);return Dd(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,Pd)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new V().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if(o=i.isBone===!0?new si:t.length>1?new Yt:t.length===1?t[0]:new Jt,o!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),Dd(o,i),i.extensions&&Ed(n,o,i),i.matrix!==void 0){let e=new xt;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Yt;n.name&&(i.name=r.createUniqueName(n.name)),Dd(i,n),n.extensions&&Ed(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(Iu(n))}return r.associations=(e=>{let t=/* @__PURE__ */ new Map;for(let[e,n]of r.associations)(e instanceof mr||e instanceof ht)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[];function c(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}Sd[i.path]===Sd.weights?(c(e),e.isGroup&&e.children.forEach(c)):s.push(o);let l;switch(Sd[i.path]){case Sd.weights:l=Ha;break;case Sd.rotation:l=Wa;break;case Sd.translation:case Sd.scale:l=Ka;break;default:l=n.itemSize===1?Ha:Ka}let u=r.interpolation===void 0?ie:Cd[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new l(s[e]+`.`+Sd[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=Md(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Wa?hd:pd)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Id(e,t,n){let r=t.attributes,i=new bn;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new V(t[0],t[1],t[2]),new V(a[0],a[1],a[2])),e.normalized){let t=Md(_d[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new V,t=new V;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=Md(_d[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new Xn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function Ld(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=xd[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return at.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),Dd(e,t),Id(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:Od(e,t.targets,n)})}var Rd=class extends ao{constructor(e){super(e),this.type=w}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;)if(c.string+=l+`
`,l.charAt(0)===`#`)c.comments+=l+`
`;else if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break;return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=/* @__PURE__ */ new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=zn.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=zn.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=zn.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=zn.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,u=c.height,d=i(s.subarray(s.pos),l,u),f,p,m;switch(this.type){case C:m=d.length/4;let e=new Float32Array(m*4);for(let t=0;t<m;t++)a(d,t*4,e,t*4);f=e,p=C;break;case w:m=d.length/4;let t=new Uint16Array(m*4);for(let e=0;e<m;e++)o(d,e*4,t,e*4);f=t,p=w;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:u,data:f,header:c.string,gamma:c.gamma,exposure:c.exposure,type:p,colorSpace:N,minFilter:_,magFilter:_,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};function zd(e){let t=window.PACK[e];if(typeof t!=`string`)return t.zip?ju(t.bytes):t.bytes.slice();let n=Uint8Array.from(atob(t.slice(1)),e=>e.charCodeAt(0));return t[0]===`Z`?ju(n):n}function Bd(e){return JSON.parse(new TextDecoder().decode(zd(e)))}async function Vd(e){return(await new Ru().parseAsync(zd(e).buffer,``)).scene}async function Hd(e,t=!0,n=!0){let r=`image/`+e.split(`.`).pop().replace(`jpg`,`jpeg`),i=window.PACK[e],a=typeof i!=`string`,o=a?URL.createObjectURL(new Blob([i.bytes],{type:r})):`data:`+r+`;base64,`+i.slice(1),s;try{s=await new oo().loadAsync(o)}finally{a&&URL.revokeObjectURL(o)}return t&&(s.colorSpace=ue),s.flipY=n,s.wrapS=s.wrapT=d,s.anisotropy=4,s}async function Ud(e){let t=new Rd().parse(zd(e).buffer),n=new ci(t.data,t.width,t.height,O,t.type);return n.colorSpace=N,n.minFilter=n.magFilter=_,n.flipY=!0,n.mapping=303,n.needsUpdate=!0,n}let Wd=[{name:`运动轿车`,length:4.712,width:1.814,roof:1.413,wheel:.336,front:-1.484,rear:1.388,seat:[-.373,1.145,-.055],deck:.81,cowl:-1.429,head:[.612,.642,-2.143],tail:[.646,.831,2.237]},{name:`掀背跑车`,length:4.948,width:1.958,roof:1.395,wheel:.354,front:-1.504,rear:1.416,seat:[-.373,1.158,-.075],deck:.871,cowl:-1.429,head:[.728,.754,-2.072],tail:[.721,.806,2.32]},{name:`越野 SUV`,length:4.78,width:1.944,roof:1.78,wheel:.397,front:-1.475,rear:1.411,skirt:.257,belt:1.126,hood:1.077,lip:1.008,frontGlass:-1.18,aPost:-.496,backGlass:2.112,dPost:1.773,pillar:.225,taper:.142,seat:[-.382,1.444,-.233],head:[.682,.861,-2.276],tail:[.759,.892,2.247]},{name:`短轴两厢车`,length:3.91,width:1.784,roof:1.515,wheel:.323,front:-1.272,rear:1.209,skirt:.15,belt:.976,hood:.865,lip:.751,frontGlass:-1.023,aPost:-.299,backGlass:1.717,dPost:1.201,pillar:.195,taper:.153,seat:[-.359,1.204,-.13],head:[.646,.648,-1.798],tail:[.679,.784,1.874]},{name:`双排皮卡`,length:5.248,width:1.99,roof:1.83,wheel:.413,front:-1.662,rear:1.52,skirt:.282,belt:1.166,hood:1.099,lip:1.019,frontGlass:-1.365,aPost:-.738,backGlass:.99,dPost:.889,pillar:.006,taper:.119,seat:[-.387,1.501,-.367],head:[.688,.848,-2.514],tail:[.769,.905,2.503]},{name:`商务 MPV`,length:5.074,width:1.916,roof:1.868,wheel:.351,front:-1.543,rear:1.526,skirt:.174,belt:1.091,hood:.943,lip:.856,frontGlass:-1.604,aPost:-.621,backGlass:2.274,dPost:2.017,pillar:.074,taper:.124,seat:[-.379,1.417,-.364],head:[.674,.753,-2.418],tail:[.74,.905,2.395]},{name:`高顶厢式车`,length:4.994,width:1.961,roof:2.228,wheel:.347,front:-1.529,rear:1.574,skirt:.228,belt:1.147,hood:1.04,lip:.919,frontGlass:-1.704,aPost:-.948,backGlass:2.304,dPost:2.196,pillar:.014,taper:.078,seat:[-.395,1.565,-.524],head:[.691,.787,-2.392],tail:[.766,.856,2.405]}].map((e,t)=>{let n=e.width/1.84;if(t<2)return{...e,id:t,k:n,mount:.035};let r=e.seat[1]-1.145,i=e.seat[2]+.055,a=e.seat[0]/-.373;return{...e,id:t,k:n,lift:r,shift:i,scale:a,deck:e.hood+.005,cowl:e.frontGlass-.22,mount:t===3?.126:t===4?-.084:.035,mirror:[e.width*.5+.085,e.belt+.105,e.frontGlass+.347]}}),Gd=e=>Wd[e.model],Kd=Math.PI,G=(e,t,n)=>Math.max(t,Math.min(n,e)),qd=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Jd=[{id:`Pulse`,label:`脉冲激光`,note:`速射 · 近防`,cost:55,range:10.5,damage:6,period:.3,color:6942719,detail:[`高频点射`,`速射增幅`,`双束灼穿`],heat:.085},{id:`Frost`,label:`霜锁炮`,note:`冰结 · 减速`,cost:60,range:10.7,damage:8,period:.85,color:7843839,detail:[`冰雾减速`,`扩大冰域`,`深度冻结`],heat:.21},{id:`Arc`,label:`电弧炮`,note:`连锁 · 清群`,cost:75,range:9.8,damage:14,period:.85,color:0xe3adff,detail:[`连锁三机`,`连锁四机`,`连锁五机`],heat:.24},{id:`Rail`,label:`电磁炮`,note:`蓄能 · 贯穿`,cost:95,range:17,damage:44,period:1.87,color:7405498,detail:[`贯穿两机`,`贯穿三机`,`超导贯穿`],heat:.33},{id:`Shell`,label:`动能炮`,note:`实弹 · 爆破`,cost:80,range:13.8,damage:32,period:1.62,color:0xffbc67,detail:[`爆破榴弹`,`冲击扩散`,`重型破片`],heat:.285},{id:`Seeker`,label:`追猎导弹`,note:`追踪 · 对空`,cost:90,range:15.4,damage:27,period:1.39,color:0xff89b6,detail:[`优先防空`,`强化制导`,`双弹齐射`],heat:.25}],Yd=[0,80,125,115,145,185],Xd=[`未改装`,`车顶挂架`,`主动侧裙`,`双联装甲`,`反应护板`,`超导供能`,`巡卫机甲`],Zd=Yd.length,Qd=e=>e.mech?3.951:Gd(e).roof+.508,$d=1.48,ef=[{name:`探机`,speed:1.95,hp:1,dmg:5,loot:4,points:100,scale:.87,radius:.68,hull:0xff4724,trim:0xffc538,rim:`#ff845b`},{name:`疾翼`,speed:3.26,hp:.64,dmg:4,loot:4,points:150,scale:.79,radius:.6,hull:0xffbb06,trim:0xfff476,rim:`#ffda53`},{name:`甲卫`,speed:1.39,hp:2.15,dmg:9,loot:7,points:260,scale:1.12,radius:.87,hull:0xc039eb,trim:0xff6dad,rim:`#f3a3ff`},{name:`母机`,speed:1.04,hp:9.5,dmg:16,loot:40,points:2e3,scale:2.12,radius:1.65,hull:0xe9224a,trim:0xffad28,rim:`#ff6873`},{name:`步行机兵`,speed:1.64,hp:1.38,dmg:7,loot:6,points:220,scale:1.03,radius:.76,hull:1489658,trim:0xb3fbff,rim:`#6adeff`,height:1.12,shot:31},{name:`围猎蛛`,speed:2.77,hp:.86,dmg:6,loot:5,points:190,scale:.92,radius:.77,hull:9889830,trim:0xebff66,rim:`#cdff69`,height:.57},{name:`攻城重装`,speed:1.09,hp:3.08,dmg:12,loot:13,points:480,scale:1.36,radius:1.13,hull:0xf6680c,trim:0xffdf64,rim:`#ff9952`,height:1.41,shot:64}],tf=[[`空车亮灯`,`西侧车道`,`守住红色 P17。青蓝色机兵会向车阵开火，点它集火。`,8,29,1.79],[`两束远光`,`东西夹击`,`两端同时入侵。电磁炮能贯穿同一车道的目标。`,11,35,1.62],[`反光`,`疾翼突袭`,`金色疾翼冲得很快。用霜锁炮截住它们。`,14,43,1.45],[`沉重来客`,`甲卫压境`,`紫色甲卫会替后排挡火。电磁炮和动能炮能破甲。`,16,52,1.52],[`树梢之上`,`南北增援`,`抬头，树梢上也有。追猎导弹优先拦截高空目标。`,18,65,1.34],[`雨声之下`,`围猎蛛群`,`绿蛛会扑向附近的车。用动能炮压住地面，再用脉冲打断。`,21,77,1.28],[`最后一排`,`四向合围`,`攻城重装正架起臼炮。看准红色落点，在发射前击毁它。`,24,92,1.22],[`熄灯之后`,`机械纵队`,`城市断电，机兵从车道两端列队突进。用反应护板降低车损。`,26,104,1.18],[`破晓之前`,`重装交叉火力`,`看见橙红光圈就集火重装。六级车辆可展开巡卫机甲。`,29,117,1.09],[`借来的一秒`,`母机降临`,`东侧母机正在校时。用脉冲打断干扰，把这一秒还回来。`,32,130,1.04]],nf=[[`达到 2 连击`,e=>e.chain>=2],[`达到 3 连击`,e=>e.chain>=3],[`拦下 3 架疾翼`,e=>e.fast>=3],[`在外圈击毁 2 架甲卫`,e=>e.guard>=2],[`高空拦截 4 架`,e=>e.sky>=4],[`达到 6 连击`,e=>e.chain>=6],[`本波受损不超过 10`,e=>e.loss<=10],[`在外圈击毁 5 台机兵`,e=>e.walker>=5],[`在外圈击毁 3 台重装`,e=>e.siege>=3],[`母机接近前将其击毁`,e=>e.boss>0]],rf=[`西`,`东`,`北`,`南`],af=e=>[{x:-19.5,z:-6.05},{x:19.5,z:-6.05},{x:0,z:-22},{x:0,z:22}][e],of=e=>1.98+G((Math.abs(e)-3)/9,0,1)*5.57;function sf(e){let t=Math.sign(e.z),n=e.order%3-1,r=e.lane===0?-1:1;return[{x:e.high?e.x*.6:r*(e.order%3*.68+.12),z:e.high?t*5.6:e.z},{x:n*.88,z:t*(e.type===3?3.2:e.type===6?3.88:e.type>=4?3.24:2.66)}]}function cf(){let e=[];function t(t,n,r,i,a,o=-1){e.push({id:`P`+t,x:n*2.8,z:r,yaw:r<0?Kd:0,model:i,color:a,kind:o,level:o===-1?0:1,cost:o===-1?0:Jd[o].cost,cd:0,heat:0,locked:!1,hull:100,offline:0,mech:!1,fold:0})}t(17,0,0,0,0xab1020),t(16,1,0,1,0x989fa7,0),t(18,-1,0,0,2962501,1),t(14,3,0,2,0xb8ad94),t(13,4,0,4,9980197),t(20,-3,0,1,0xeeeae5),t(21,-4,0,3,0xe3a82b);let n=[3422789,0xe4e4dc,1852997,0x9aabb3,3425624,0xd8d9d1,4014931,3639687,1783383,7632245];for(let e=0;e<5;e++)t(5-e,4-e*2,-12,[1,6,5,0,4][e],n[e]);for(let e=0;e<5;e++)t(35-e,4-e*2,12,[6,5,3,2,1][e],n[e+5]);return e}let lf=e=>e.level?Jd[e.kind].range+[0,0,1.65,3.3,4.35,5.4,6.2][e.level]+(e.mech?2.3:0):0,uf=e=>e.level?Jd[e.kind].damage*[0,1,1.86,3.12,3.78,4.45,5.22][e.level]*(e.mech?1.36:1):5.5,df=e=>Math.round(e.cost*.75),ff=e=>e.level?Jd[e.kind].label:`应急脉冲`,pf=e=>e.level?`Lv.`+e.level:`未改装`;function mf(e){let[,,,t,n,r]=tf[e-1],i=[];for(let a=0;a<t;a++){let o=e===10&&a===t-9?3:e>=4&&(a%6==3||e>6&&a%7==2)?2:+(e>=3&&(a%4==1||e===7&&a%3==0)),s=e===1?0:e<5?a%2:[0,1,2,0,3,1,2,3][a%8];o===3&&(s=1),e===5&&a<2&&(s=2+a),e===6&&(s=[2,3,3,3,0,1,2,2,2,1,0][a%11]),e===7&&(s=[0,1,2,3,0,0,1,1,3,2,2,3][a%12]),e===8&&(s=[0,1,0,1,0,2,1,3,1,0][a%10]),e===9&&(s=[1,0,2,3,1,0,0,1,3,2][a%10]),s<2&&o!==3&&((e===1&&(a===1||a===5)||e===2&&a%4==2||e>=3&&a%7==3)&&(o=4),(e>=3&&a%6==0||e===6)&&(o=5),e===7&&a%6==0&&(o=6),e===8&&(o=[4,4,5,2,4,1,6,2,4,5][a%10]),e===9&&(o=[6,6,1,0,5,4,2,4,1,0][a%10]),e===10&&a%5==0&&(o=6));let c=s>1,l=c?(a%3-1)*4.3:(s===0?-1:1)*(e===1?[1.61,4.32,9.7,15.4,19.5][Math.min(4,a)]:a<2?15.5:19.5),u=c?(s===2?-1:1)*(a<2?a===0?9.8:11.4:22):e===1&&a<2?[-5.51,-7.36][a]:-6.05+(a%3-1)*1.04;i.push({type:o,x:l,z:u,high:c,lane:s,hp:Math.round((1+1.28*e/8)*n*ef[o].hp),at:a<2?0:Math.max(0,(e>=6?Math.floor((a-1)/3)*r*3+(a-1)%3*.48:(a-1)*r-(a%5==4?.54:0))-(e===1?1.58:0)),order:a})}return i}var hf=class{constructor(e=()=>{}){this.notify=e,this.reset()}reset(){this.cars=cf(),this.hero=this.cars[0],this.hp=100,this.coins=125,this.kills=0,this.manualKills=0,this.fusions=0,this.rounds=[],this.score=0,this.medals=0,this.bestChain=0,this.last=null,this.wave=1,this.time=0,this.serial=0,this.emp=0,this.pilot=null,this.mark=null,this.shots=0,this.prepare()}prepare(){this.phase=`prep`,this.jam=0,this.shells=[],this.incoming=[],this.quiet=0,this.mark=null,this.chain=0,this.lastKill=-10,this.metrics={loss:0,manual:0,chain:0,fast:0,guard:0,sky:0,boss:0,walker:0,siege:0,repairs:0,strikes:0,rewards:0,loot:0},this.queue=mf(this.wave),this.aliens=[],this.total=this.queue.length,this.elapsed=0,this.spawn(this.queue.shift()),this.spawn(this.queue.shift()),this.notify(`change`)}spawn(e){let t=e.type===3,n=sf(e),r={...e,id:++this.serial,max:e.hp,hit:0,freeze:0,stun:0,drain:1.42,age:0,stage:0,aim:0,ground:!!ef[e.type].height,stride:0,nextShot:e.type===6?.79:e.type===4?.8+e.order%3*.19:1/0,y:ef[e.type].height??(t?3.55:e.high?of(e.z):1.64+e.order%3*.32),speed:ef[e.type].speed*(1+this.wave*.021),path:n,tx:n[0].x,tz:n[0].z};r.aim=Math.atan2(r.x-r.tx,r.z-r.tz),this.aliens.push(r),this.active&&this.notify(`spawn`,r),t&&this.notify(`carrier`,r)}start(){return this.phase===`prep`&&(this.phase=`fight`,this.elapsed=0,this.rounds[this.wave-1]={hits:[],loss:0,cleared:!1},this.notify(`wave`),!0)}get active(){return this.phase===`fight`}get finished(){return[`won`,`lost`].includes(this.phase)}mod(e,t){if(this.finished||!this.cars.includes(e)||!Jd[t]||e.level>=Zd||e.level&&e.kind!==t)return!1;let n=e.level?Yd[e.level]:Jd[t].cost;return this.coins<n?!1:(this.coins-=n,e.cost+=n,e.kind=t,e.level++,e.cd=0,e.charge=null,e.level===Zd&&(e.mech=!0),this.notify(`mod`,e),!0)}donors(e){return this.cars.filter(t=>t!==e&&e.level>0&&e.level<Zd&&e.level===t.level)}fuse(e,t){return this.finished||!this.cars.includes(e)||!this.donors(e).includes(t)?!1:(e.level++,e.cost+=t.cost,e.cd=0,e.charge=null,this.fusions++,this.strip(t),e.level===Zd&&(e.mech=!0),this.notify(`fuse`,e,t),!0)}strip(e){e.charge=null,e.level=0,e.kind=-1,e.cd=0,e.cost=0,e.mech=!1,e.fold=0}transform(e){return this.finished||!this.cars.includes(e)||e.level!==Zd||e.fold>0?!1:(e.mech=!e.mech,e.charge=null,e.fold=this.active?$d:0,this.notify(`transform`,e),!0)}sell(e){return this.finished||!this.cars.includes(e)||!e.level?!1:(this.coins+=df(e),this.strip(e),this.notify(`sell`,e),!0)}pulse(){if(!this.active||this.emp>0)return!1;this.emp=20,this.jam=0;for(let e of this.aliens)e.warning>0&&qd(e,this.hero)<11.5&&(e.warning=0,e.nextJam=9,this.notify(`counter`,e));for(let e of this.aliens)qd(e,this.hero)<11.5&&(e.stun=e.type===3?1.3:2.7,this.hurt(e,30+this.wave*5,!1));return this.notify(`emp`),!0}hurt(e,t,n,r=-1,i=null){if(e.hp<=0)return;let a=e.type===2&&r!==3&&r!==4&&r>=0?.83:1;if(e.hp-=t*a,e.hit=.105,e.hp>0)return;let{loot:o,points:s}=ef[e.type],c=this.metrics;this.coins+=o,this.kills++,n&&(this.manualKills++,c.manual++),this.chain=this.time-this.lastKill<2.45?this.chain+1:1,this.lastKill=this.time,this.bestChain=Math.max(this.bestChain,this.chain),c.chain=Math.max(c.chain,this.chain);let l=qd(e,this.hero)>5.2,u=!!n|(l?2:0)|(e.high&&e.y>3.2?4:0)|(this.chain>1?8:0);this.rounds[this.wave-1]?.hits.push([e.order,Math.round(this.elapsed*1e3),u]),e.type===1&&l&&c.fast++,e.type===2&&l&&c.guard++,e.high&&e.y>3.2&&c.sky++,e.type===3&&l&&c.boss++,e.type===4&&l&&c.walker++,e.type===6&&l&&c.siege++;let d=s+Math.min(10,this.chain-1)*20+(n?50:0);this.score+=d,c.rewards+=d,c.loot+=o,e.reward=d,e.combo=this.chain,e.source=r,this.mark===e&&(this.mark=null),this.notify(`kill`,e,n,i)}fire(e,t,n=!1,r=null){if(!this.active||!this.cars.includes(e)||e.cd>0||e.offline>0||e.locked||e.charge||!n&&(!e.level||this.jam>0&&qd(e,this.hero)<8.6))return!1;t&&t.hp<=0&&(t=null);let i=Jd[e.kind]||Jd[0],a=e.kind;return n&&(e.heat=Math.min(1,e.heat+i.heat),e.heat>=.999&&(e.locked=!0),this.shots++),e.cd=i.period*(n?.56:1)*(a===0&&e.level>=2?.91:1)*(e.level>=5?.79:1),a===3?(e.charge={a:t,manual:n,point:r||t&&{x:t.x,y:t.y,z:t.z},t:.24},this.notify(`charge`,e,n),!0):(this.launch(e,t,n,r),!0)}launch(e,t,n,r){let i=[],a=uf(e)*(n?1.94:1),o=e.kind,s=e.level,c=Qd(e);if(t&&t.hp<=0&&(t=null),o>=4&&(t||r)){let i=t||r,l=G(qd(e,i)/(o===5?20:31),.16,1.25),u=t&&o===4&&!t.stun?Math.min(qd(t,{x:t.tx,z:t.tz}),t.speed*l*(t.freeze?.5:1)):0,d=i.x-u*Math.sin(t?.aim||0),f=i.z-u*Math.cos(t?.aim||0),p=t?.high?of(f):i.y,m=o===5&&s>=3?2:1;for(let r=0;r<m;r++){let i={kind:o,level:s,c:e,target:t,manual:n,power:a/(m===2?1.68:1),time:l,x:e.x,y:c,z:e.z,from:{x:e.x,y:c,z:e.z},to:{x:d,y:p,z:f},t:0,side:r===0?1:-1,delay:r*.105};this.shells.push(i),this.notify(`launch`,i)}}else{if(t){if(i.push(t),o===3){let l=t.x-e.x,u=t.y-c,d=t.z-e.z,f=Math.hypot(l,u,d)||1,p=[];for(let r of this.aliens)if(r!==t&&r.hp>0){let t=r.x-e.x,i=r.y-c,a=r.z-e.z,o=(t*l+i*u+a*d)/f;o>0&&o<(n?44:lf(e)+4)&&Math.hypot(t-o*l/f,i-o*u/f,a-o*d/f)<ef[r.type].radius+.68+.21*s&&p.push({v:r,s:o})}p.sort((e,t)=>e.s-t.s);for(let{v:t}of p.slice(0,s>=3?6+s:s))i.push(t),this.hurt(t,a*.88,n,o,e);let m=Math.max(f+1.5,Math.min(f+8,n?44:lf(e)+4),...p.map(e=>e.s+1));r={x:e.x+l*m/f,y:c+u*m/f,z:e.z+d*m/f}}if(this.hurt(t,a,n,o,e),o===1)for(let r of this.aliens)qd(r,t)<2.75+s*.55&&Math.abs(r.y-t.y)<3.5&&(r.freeze=1.75+s*.23,s>=3&&r.type!==3&&(r.stun=Math.max(.34,r.stun)),r!==t&&this.hurt(r,a*.57,n,o,e));if(o===2)for(let t=1;t<2+s;t++){let r=i[t-1],s=null,c=5.3;for(let e of this.aliens)!i.includes(e)&&e.hp>0&&qd(e,r)<c&&(s=e,c=qd(e,r));if(!s)break;i.push(s),this.hurt(s,a*.76**t,n,o,e)}}this.notify(`shot`,e,i,r,n)}}fly(e){for(let t=this.shells.length-1;t>=0;t--){let n=this.shells[t];if(n.delay>0){n.delay-=e;continue}let r=n.kind===5;n.t+=e;let i=Math.min(1,n.t/n.time);if(r&&n.target?.hp>0)for(let e of[`x`,`y`,`z`])n.to[e]=n.target[e];for(let e of[`x`,`y`,`z`])n[e]=n.from[e]+(n.to[e]-n.from[e])*i;if(n.y+=4*i*(1-i)*(r?2.25+n.time:1.38*n.time*n.time),r&&(n.x+=n.side*Math.sin(i*Kd)*.83),i<1)continue;let a=r?1.85:2.65+n.level*.55;this.notify(`impact`,n,a);for(let e of this.aliens){let t=Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z);if(e.hp<=0||t>a)continue;let i=r&&(e.high||e.type===1)?1.6:1;if(this.hurt(e,n.power*i*G(1.17-t/a*.82,.34,1),n.manual,n.kind,n.c),!r&&e.hp>0&&e.type!==3){let r=Math.min(.72,(1-t/a)*.44*n.level);e.x+=r*Math.sin(e.aim),e.z+=r*Math.cos(e.aim),e.stun=Math.max(e.stun,.09+.044*n.level),e.feeding=!1}}this.shells.splice(t,1)}}strike(e,t,n,r=null){if(e.offline>0||this.hp<=0)return;let i=e===this.hero,a=e.mech?.52:e.level>=4?.65:1,o=Math.min(i?this.hp:e.hull,Math.max(1,Math.round(t*a)));if(i){this.hp-=o,this.metrics.loss+=o,e.hull=this.hp;let t=this.rounds[this.wave-1];t&&(t.loss=this.metrics.loss)}else e.hull-=o,e.hull||(e.offline=4.6,e.charge=null,this.metrics.repairs++);this.metrics.strikes++;let s=r??this.contact(e,n);this.notify(`strike`,e,{pos:s,loss:o,enemy:n})}contact(e,t){let n=Gd(e),r=t.x-e.x,i=t.z-e.z,a=Math.min((n.width*.5-.092)/(Math.abs(r)||.01),(n.length*.5-.165)/(Math.abs(i)||.01)),o=i*(e.z<0?1:-1)>0;return{x:e.x+(e.mech?.48:a*r),z:e.z+(e.mech?-.4:a*i),y:e.mech?2.423:Math.abs(i*a)<n.length*.31?n.roof*.697:o?n.deck:n.roof*.627}}gunners(e,t){let n=e.type===6;if(e.type!==4&&!n||e.feeding)return;if(e.freeze>0||e.stun>0){e.lock=null,e.windup=0,e.nextShot=Math.max(e.nextShot,.66);return}if(e.lock){if(e.windup-=t,e.windup>0)return;let r=e.lock,i=e.aimAt;if(e.lock=null,e.nextShot=n?4.65:5.37,!r||r.offline>0)return;let a=i.x-e.x,o=i.z-e.z,s=Math.hypot(a,o)||1,c={x:e.x+a/s*.43,y:e.y+(n?.64:.176),z:e.z+o/s*.43},l={...c,from:c,to:i,heavy:n,target:r,e,t:0,span:n?.75+s*.037:.129+s*.047};e.recoil=1,this.incoming.push(l),this.notify(`hostile`,l);return}if(e.nextShot-=t,e.nextShot>0)return;let r=1/0,i=null;for(let t of this.cars){if(t.offline>0)continue;let a=qd(t,e);if(a>(n?14:8.25)||t===this.hero&&(!n||e.order%3!=0))continue;let o=a-(t.level?2.79:0)+(t===this.hero?.45:0)+(t.hull<20?.9:0);o<r&&(r=o,i=t)}i&&(e.lock=i,e.windup=n?1.46:.631,e.aimAt=this.contact(i,e),this.notify(`lock`,e))}attacks(e){for(let t=this.incoming.length-1;t>=0;t--){let n=this.incoming[t];n.t+=e;let r=G(n.t/n.span,0,1);for(let e of[`x`,`y`,`z`])n[e]=n.from[e]+(n.to[e]-n.from[e])*r;if(n.y+=(n.heavy?3.57:.24)*4*r*(1-r),r<1)continue;let i=n.target===this.hero?n.heavy?5:2:ef[n.e.type].shot;this.strike(n.target,i,n.e,n.to),this.incoming.splice(t,1)}}finishWave(){let e=this.wave,t=this.metrics;this.rounds[e-1]&&(this.rounds[e-1].cleared=!0);let n=nf[e-1][1](t),r=!t.loss,i=e===tf.length,a=1+Number(n)+Number(r),o=25+e*3+(n?10:0),s=(r?400:0)+(n?300:0)+e*100;this.medals+=a,this.score+=s,i||(this.coins+=o),this.last={...t,mission:n,perfect:r,wave:e,points:s,bonus:i?0:o,medals:a,kills:this.total,seconds:this.elapsed},this.shells.length=0,this.incoming.length=0;for(let e of this.cars)e.locked=!1,e.heat=0,e.cd=0,e.charge=null,e.fold=0,e.offline=0,e!==this.hero&&(e.hull=100);this.emp=0,i?(this.phase=`won`,this.notify(`end`)):(this.wave++,this.prepare(),this.notify(`clear`,o))}target(e,t=lf(e)){if(this.mark?.hp>0&&qd(e,this.mark)<t)return this.mark;let n=null,r=1/0;for(let i of this.aliens){if(i.hp<=0||qd(e,i)>t)continue;let a=qd(i,this.hero)+(e.kind===1&&i.freeze>.5?6:0)-+(i.type===3)-(e.kind===5&&i.high?12:0)-(e.kind===3&&i.type===2?4:0);a<r&&(r=a,n=i)}return n}move(e,t){if(e.age+=t,e.recoil=Math.max(0,(e.recoil||0)-t*5.5),e.hit=Math.max(0,e.hit-t),e.freeze=Math.max(0,e.freeze-t),e.stun=Math.max(0,e.stun-t),e.hp<=0||(this.gunners(e,t),e.stun>0))return;if(e.type===5&&!e.pounced&&!e.freeze){let t=this.cars.find(t=>t!==this.hero&&t.offline<=0&&qd(t,e)<5.36);t&&(e.pounced=!0,e.jump=.52,e.pounceTarget=t,e.depart={x:e.x,y:e.y,z:e.z},e.pouncePoint=this.contact(t,e),this.notify(`pounce`,e))}if(e.jump>0){e.jump=Math.max(0,e.jump-t);let n=Math.sin(Math.PI*e.jump/.52);e.x=e.depart.x+(e.pouncePoint.x-e.depart.x)*n*.906,e.z=e.depart.z+(e.pouncePoint.z-e.depart.z)*n*.906,e.y=e.depart.y+(e.pouncePoint.y-e.depart.y)*n+.687*n,e.jump<=.26&&!e.landed&&(e.landed=!0,this.strike(e.pounceTarget,28,e,e.pouncePoint));return}e.type===3&&qd(e,this.hero)<11.35&&(e.warning>0?(e.warning-=t,e.warning<=0&&(this.jam=1.72,e.nextJam=10,this.notify(`jam`,e))):(e.nextJam=(e.nextJam??0)-t)<=0&&(e.warning=2.71,this.notify(`warning`,e))),e.dash=e.type===1&&!e.freeze&&qd(e,this.hero)<8.24&&!e.feeding;let n=e.tx-e.x,r=e.tz-e.z,i=Math.hypot(n,r);if(i<.05&&e.stage===0&&(e.stage=1,e.tx=e.path[1].x,e.tz=e.path[1].z,n=e.tx-e.x,r=e.tz-e.z,i=Math.hypot(n,r)),i>.05){let a=Math.min(i,e.speed*t*(e.dash?1.32:1)*(e.freeze>0?e.type===3?.76:.5:1));e.lock&&(a*=e.type===6?.025:.51),e.x+=n/i*a,e.z+=r/i*a,e.stride+=a;let o=Math.atan2(-n,-r)-e.aim;e.aim+=Math.atan2(Math.sin(o),Math.cos(o))*Math.min(1,t*6)}else e.feeding=!0,e.drain-=t,e.drain<=0&&(e.drain=1.63,this.strike(this.hero,ef[e.type].dmg,e),this.notify(`drain`,e));e.high&&(e.y=of(e.z))}step(e){if(this.active){for(this.jam=Math.max(0,this.jam-e),this.time+=e,this.elapsed+=e,this.emp=Math.max(0,this.emp-e);this.queue.length&&this.queue[0].at<=this.elapsed;)this.spawn(this.queue.shift());for(let t of this.aliens)this.move(t,e);this.fly(e),this.attacks(e);for(let t of this.cars){if(t.fold=Math.max(0,t.fold-e),t.offline>0&&(t.offline=Math.max(0,t.offline-e),t.offline||(t.hull=52,this.notify(`repair`,t))),t.cd=Math.max(0,t.cd-e),t.heat=Math.max(0,t.heat-e*(t.locked?.46:.18)),t.heat<.02&&(t.locked=!1),t.charge&&(!this.jam||t.charge.manual||qd(t,this.hero)>=8.6)&&(t.charge.t-=e)<=0){let{a:e,manual:n,point:r}=t.charge;t.charge=null,this.launch(t,e?.hp>0?e:n?null:this.target(t),n,r)}if(t.level&&t!==this.pilot&&t.cd<=0){let e=this.target(t);e&&this.fire(t,e)}}this.aliens=this.aliens.filter(e=>e.hp>0),this.hp<=0?(this.phase=`lost`,this.notify(`end`)):this.aliens.length+this.queue.length+this.incoming.length===0&&(this.quiet+=e)>=1.04&&this.finishWave()}}};let gf=[`sfx`,`guns`,`bursts`,`park`,`score`,`win`,`cityfx`,`theft`],_f=null,vf=null,yf=null,bf=!1,xf=null,Sf={},Cf=``,wf={on:!0,music:.65,effects:.8,ambient:.59,voice:.94};try{let e=JSON.parse(localStorage.getItem(`anchor17.mix.v2`)||`{}`);for(let t of[`music`,`effects`,`ambient`,`voice`])Number.isFinite(e[t])&&(wf[t]=G(e[t],0,1));e.on===!1&&(wf.on=!1)}catch{}function Tf(){try{localStorage.setItem(`anchor17.mix.v2`,JSON.stringify(wf))}catch{}}let Ef={shot:[`sfx`,0,.54,1.18,.32,.096],manual:[`sfx`,0,.53,.98,.59,.08],ice:[`guns`,10.03,.99,.83,1.15,.18],arc:[`guns`,7.49,.78,1.06,.78,.13],charge:[`guns`,.11,.291,.98,1.1,.11],rail:[`guns`,.393,1.33,.97,.75,.094],shell:[`guns`,2.48,1.3,1.02,.9,.081],rocket:[`guns`,4.988,1.11,.96,1.08,.096],metal:[`bursts`,.001,.52,.94,.68,.103],hit:[`bursts`,3,.94,1.09,.62,.094],blast:[`bursts`,5.988,2.4,1,.82,.14],boss:[`bursts`,5.986,2.82,.63,1.16,1],alarm:[`theft`,.122,1.24,1,.48,1.8],horn:[`cityfx`,.12,.688,1,.42,1.37],crash:[`cityfx`,3.515,1.36,1,.75,.22],coin:[`cityfx`,5.985,.58,1.09,.64,.081],coins:[`cityfx`,1.954,.97,1,.6,.38],deploy:[`cityfx`,8.496,1.89,1.17,.97,.41],stomp:[`cityfx`,12.52,.926,.92,.87,.125],detonate:[`cityfx`,15.45,2.793,1,.88,.21],topple:[`cityfx`,19.391,1.518,1,.76,.24],plasma:[`cityfx`,22.461,.864,.93,.58,.149],lock:[`cityfx`,24.353,1.33,1,.83,.165],credit:[`bursts`,11.992,.63,1.15,.63,.149],cab:[`bursts`,14.965,.44,1,1.47,.17],spawn:[`bursts`,18.24,1.02,1.12,.34,.85],mod:[`guns`,14.969,1.08,.96,.7,.12],emp:[`guns`,17.56,2.34,.89,.89,.35],drain:[`sfx`,5.96,1.44,1.34,.64,.26],win:[`win`,.146,5.74,1,.77,2]},Df=(e,t=1)=>{let n=e.createGain();return n.gain.value=t,n};async function Of(e){let t=await Promise.all(gf.map(async t=>[t,await e.decodeAudioData(zd(t+`.wav`).buffer)]));return Object.fromEntries(t)}function kf(e,t){let n=Df(e),r=e.createDynamicsCompressor();r.threshold.value=-8,r.knee.value=9,r.ratio.value=7,r.attack.value=.002,r.release.value=.153,n.connect(r).connect(e.destination);let i={master:n,music:Df(e,wf.music),effects:Df(e,wf.effects),ambient:Df(e,wf.ambient),voice:Df(e,wf.voice)};for(let e of[`music`,`effects`,`ambient`,`voice`])i[e].connect(n);let a={ctx:e,clips:t,buses:i};function o(n,r,a,o,s){let c=t[r],l=c.sampleRate,u=Math.round(s*l),d=Math.round(a*l),f=Math.min(c.length,Math.round(o*l)),p=f-d-u,m=e.createBuffer(c.numberOfChannels,p,l);for(let e=0;e<c.numberOfChannels;e++){let t=c.getChannelData(e),n=m.getChannelData(e);n.set(t.subarray(d+u,f));for(let e=0;e<u;e++){let r=e/u;n[p-u+e]=t[f-u+e]*(1-r)+t[d+e]*r}}let h=e.createBufferSource(),g=Df(e,0);return h.buffer=m,h.loop=!0,h.connect(g).connect(i[n]),h.start(),g}return a.score=o(`music`,`score`,0,55.998,.31),a.day=o(`ambient`,`park`,.22,13.73,.61),a.rain=o(`ambient`,`park`,16.75,28.975,.71),a}function Af(e,t,n,r=.062){e.gain.setTargetAtTime(t,n,r)}let jf=[!1,0,!1,!1,!1];function Mf(e,t,n,r,i,a,o){Af(e.score,o?.021:a?.099:n?.52:.185,t,o?.14:.51),Af(e.day,(a?1.14:6.52)*(1-r)*(i?.56:1),t,.54),Af(e.rain,(a?1.37:8.01)*r*(i?.73:1),t,.3)}function Nf(e,t,n,r,i){jf=[!!e,Math.round(t*10)*.1,!!n,!!r,!!i];let a=jf.join(`.`);xf&&xf.clock()<0?Cf=``:Cf!==a&&(Cf=a,xf?xf.clock()>=0&&xf.levels.push([xf.clock(),...jf]):yf&&Mf(yf,_f.currentTime,...jf))}async function Pf(){if(!(!wf.on||xf||bf))try{_f||=new AudioContext,_f.state!==`running`&&_f.resume().catch(()=>{}),yf||(bf=!0,vf=await Of(_f),yf=kf(_f,vf),Mf(yf,_f.currentTime,...jf),Af(yf.buses.master,+!!wf.on,_f.currentTime))}catch(e){console.warn(`音频未就绪`,e.message)}finally{bf=!1}}function Ff(e,t){[`music`,`effects`,`ambient`,`voice`].includes(e)&&(wf[e]=G(t,0,1),yf&&Af(yf.buses[e],wf[e]*Kf(e),_f.currentTime),e===`voice`&&qf(),Tf())}function If(){return wf.on=!wf.on,wf.on||Jf(),yf&&Af(yf.buses.master,+!!wf.on,_f.currentTime,.018),wf.on&&Pf(),Tf(),wf.on}document.addEventListener(`visibilitychange`,()=>{document.hidden?_f?.suspend().catch(()=>{}):wf.on&&_f&&_f.resume().catch(()=>{})});function Lf(e,t,n,r,i){let{ctx:a,buses:o,clips:s}=e,[c,l,u,d,f]=Ef[n],p=a.createBufferSource(),m=Df(a,f*i),h=a.createStereoPanner();p.buffer=s[c],p.playbackRate.value=d,h.pan.value=G(r,-.96,.96);let g=t+u/d;m.gain.setValueAtTime(f*i,g-Math.min(.09,u*.19)),m.gain.linearRampToValueAtTime(0,g),p.connect(m).connect(h).connect(n===`win`?o.music:o.effects),p.start(t,l,u)}function Rf(e,t=0,n=1,r=0){if(!Ef[e]||!xf&&(!wf.on||!yf))return;let i=xf?xf.clock():_f.currentTime;i<0||Sf[e]>i||(Sf[e]=i+Ef[e][5],xf?xf.events.push([i+r,e,t,n]):Lf(yf,i+r,e,t,n))}function zf(e){Jf(),Sf={},Cf=``,xf={clock:e,events:[],levels:[]}}async function Bf(e){let t=44100,n=Math.round(e*t),r=new OfflineAudioContext(2,n,t),{events:i,levels:a}=xf;xf=null;let o=kf(r,await Of(r));Mf(o,0,!1,0,!1,!1,!1);for(let e of a)Mf(o,...e);for(let e of i)Lf(o,...e);o.buses.master.gain.setValueAtTime(1,e-.49),o.buses.master.gain.linearRampToValueAtTime(0,e);let s=await r.startRendering(),c=new Int16Array(2*n);for(let e=0;e<2;e++){let t=s.getChannelData(e);for(let r=0;r<n;r++)c[2*r+e]=Math.round(G(t[r],-1,1)*32767)}let l=new Uint8Array(c.buffer),u=``;for(let e=0;e<l.length;e+=24576)u+=btoa(String.fromCharCode(...l.subarray(e,e+24576)));return Sf={},Cf=``,{base:u,events:i,levels:a}}let Vf=()=>({ready:!!yf,ctx:_f?.state,clips:Object.keys(vf||{}),mix:wf,voices:{...Uf,cache:Hf.size,active:Gf?.id}}),Hf=/* @__PURE__ */ new Map,Uf={played:0,failed:0},Wf=0,Gf=null;function Kf(e){return!Gf||wf.voice===0?1:e===`music`?.55:e===`effects`?.51:1}function qf(){if(yf)for(let e of[`music`,`effects`])Af(yf.buses[e],wf[e]*Kf(e),_f.currentTime,Gf?.024:.154)}function Jf(){if(Wf++,!Gf)return;let{src:e,g:t}=Gf;Gf=null,e.onended=null,Af(t,0,_f.currentTime,.009),e.stop(_f.currentTime+.05),qf()}async function Yf(e,t,n,r=0){if(Jf(),xf||!wf.on||!wf.voice||e===`P33`||!(n>0))return;let i=Wf,a=performance.now()+550;try{if(_f||Pf(),!_f)return;let o=Hf.get(e);o?Hf.delete(e):o=_f.decodeAudioData(zd(`voice`+e.slice(1)+`.mp3`).buffer),Hf.set(e,o),Hf.size>5&&Hf.delete(Hf.keys().next().value);let s=await o;for(;!yf&&bf&&Wf===i&&performance.now()<a;)await new Promise(e=>setTimeout(e,20));if(i!==Wf||xf||!wf.on||!wf.voice||!yf||_f.state!==`running`||performance.now()>a)return;let c=_f.createBufferSource(),l=_f.createStereoPanner(),u=Df(_f,1.58);l.pan.value=G(r*.39,-.42,.42),c.buffer=s,c.connect(u).connect(l).connect(yf.buses.voice),c.onended=()=>{Wf===i&&(Gf=null,qf())},c.start(_f.currentTime,t,n),Gf={id:e,src:c,g:u},Uf.played++,Uf.last=e,qf()}catch(t){Hf.delete(e),Uf.failed++,console.warn(`Fleet audio unavailable`,e,t.message)}}let Xf=`anchor17.dispatch.v1`,Zf=e=>document.getElementById(e),Qf=[null,[17,`entry`,16,`entry`],[14,`entry`,16,`west`],[21,`entry`,18,`entry`],[32,`entry`,2,`entry`],[4,`entry`,35,`entry`],[31,`entry`,3,`entry`],[32,`watch`,5,`entry`],[33,`entry`,13,`entry`],[20,`entry`,34,`entry`],[17,`final`,13,`last`]],$f=e=>u[e.id]?.[+!t]||e.id;function ep(e,n,r){let i={mode:1,captions:!0},a=Zf(`radio`);try{let e=JSON.parse(localStorage.getItem(Xf));[0,1,2].includes(e?.mode)&&(i.mode=e.mode),typeof e?.captions==`boolean`&&(i.captions=e.captions)}catch{}let o=0,s=null,c=null,l=0,d=/* @__PURE__ */ new Map,f=t=>typeof t==`object`?t:e.cars.find(e=>e.id===`P`+t),p=e=>e&&e.offline<=0,m=()=>i.mode&&!n.photo&&!n.modal&&!n.report;function h(){if(a.hidden=!s||!i.captions||!m(),a.hidden)return;let{who:e,to:n,line:r,priority:o}=s;Zf(`callsign`).textContent=e.id+`  `+$f(e)+(n?`   ›   `+n.id:``),Zf(`speech`).textContent=r[+!t],a.classList.toggle(`urgent`,o>=6),a.classList.toggle(`textOnly`,!r[3])}function g(e=!1){s=c=null,l=o,Jf(),h(),e&&d.clear()}function _(e){Object.assign(i,e),`mode`in e||s?.who.id===`P33`&&!i.captions?g():h();try{localStorage.setItem(Xf,JSON.stringify(i))}catch{}}function v(e,t,n,a,c,l){let d=u[e?.id]?.[2]?.[t];if(!d||!d[3]&&!i.captions)return!1;let f=Math.max(1.28,d[3]+.1,d[0].length*.052);return s={who:e,key:t,to:n,priority:a,tag:c,line:d,mark:l,start:o,end:o+f},Yf(e.id,d[2],d[3],r(e)),h(),!0}function y(e,t,n,[r,a,u,h],g=null){if(!m()||i.mode===2&&t<6||d.get(e)>o||t<3&&o<l)return!1;if(s||c){let e=s||c;if(t<e.priority||t===e.priority&&t!==4&&t!==5&&t!==9)return!1}let _=f(r),y=u?f(u):null;if(!_)return!1;if(y&&!p(y)&&(y=null),!p(_)&&a!==`hit`||_.id===`P33`&&!i.captions){if(!y||!h||a===`spot`)return!1;_=y,a=h,y=null,h=null}return v(_,a,y,t,e,g)?(d.set(e,o+n),l=s.end+2.14,c=y&&h?{who:y,key:h,to:_,priority:t,tag:e,mark:g,at:s.end+.14}:null,!0):!1}function b(t){if(o+=t,!s&&!c)return;if(!m())return g();if(s&&o>=s.end&&(s=null,h()),!c||o<c.at)return;let{who:n,key:r,to:i,priority:a,tag:u,mark:d}=c;c=null,!p(n)||d&&(d.hp<=0||e.mark!==d)||(u!==`morph`||n.mech)&&v(n,r,i,a,u,d)&&(l=s.end+2.1)}function x(t){if(!t){(s||c)?.tag===`mark`&&g();return}let n=e.cars.filter(e=>p(e)&&(e.id!==`P33`||i.captions)).sort((e,n)=>qd(e,t)-qd(n,t)),r=n.find(n=>n!==e.pilot&&n.level&&qd(n,t)<lf(n)&&!(e.jam>0&&qd(n,e.hero)<8.6))||n[1],a=n.find(e=>e!==r);a&&y(`mark`,5,1.05,[a,`spot`,r,`copy`],t)}function S(t,n,r,i){if(m())switch(t){case`wave`:(s||c)?.tag!==`mark`&&y(`wave`,3,0,Qf[e.wave]);break;case`pilot`:y(`seat`,4,.32,[n,`pilot`]);break;case`mark`:x(n);break;case`mod`:case`fuse`:case`transform`:n.mech?y(`morph`,5,.6,n.id===`P13`?[33,`legs`,13,`mech`]:[n,`mech`]):t===`mod`&&n.id===`P17`&&n.kind===3&&n.level===1&&y(`rail`,4,7,[17,`rail`]);break;case`shot`:n.id===`P18`&&n.kind===1&&r.some(e=>e.hp>0&&e.freeze>0)&&y(`ice`,1,28,[18,`ice`]);break;case`strike`:n===e.hero&&e.hp<=35?y(`low`,8,22,[17,`low`,18,`hold`]):r.enemy.feeding&&n===e.hero?y(`breach`,6,18,[16,`breach`,17]):!(d.get(`hit`+n.id)>o)&&y(`dent`,2,8,[n,`hit`])&&d.set(`hit`+n.id,34+o);break;case`kill`:c?.mark===n&&(c=null),i&&!(d.get(`win`+i.id)>o)&&(r||n.combo>=2||n.type>=4)&&y(`quip`,1,9,[i,`kill`])&&d.set(`win`+i.id,33+o);break;case`lock`:n.type===6&&n.lock&&y(`lock`,6,8,n.lock.id===`P1`?[1,`danger`,34]:[1,`entry`,n.lock]);break;case`carrier`:y(`boss`,7,30,[17,`boss`,34,`cover`]);break;case`warning`:e.emp<=0&&qd(n,e.hero)<11.5?y(`interrupt`,9,4,[17,`pulse`]):y(`cover`,8,4,[34,`cover`,17]);break;case`jam`:y(`jam`,9,4,[16,`jam`]);break;case`counter`:y(`counter`,9,3,[2,`counter`]);break;case`emp`:(s||c)?.tag===`interrupt`&&g();break;case`spawn`:n.high&&n.lane===2?y(`sky`,2,18,[5,`north`,35]):n.high&&n.lane===3?y(`sky`,2,18,[35,`south`,5]):n.type===6?y(`heavy`,2,20,[32,`watch`,1]):n.type>=4&&n.lane<2&&e.elapsed>10&&y(`inlet`,2,26,n.lane?[4,`east`,14]:[14,`west`,4])}}function C(t,n){if(!s||!s.to||e.pilot||!i.captions||!m())return;let{who:r,to:a,start:c,end:l,priority:u}=s,d=e=>n.project(e.x,e.mech?4.3:2.25,e.z),f=d(r),p=d(a);if(!f.front||!p.front)return;let h=G((o-c)/.8,0,1),g=(f.x+p.x)*.5,_=Math.min(f.y,p.y)-Math.min(53,Math.abs(p.x-f.x)*.225+17),v=(e,t,n)=>e*(1-h)**2+2*h*(1-h)*t+n*h*h;t.save(),t.globalAlpha=.85*G((l-o)*4,0,1),t.strokeStyle=t.fillStyle=u>=6?`#ffb37a`:`#9ffff0`,t.lineWidth=1.5,t.shadowColor=`#0e2127`,t.shadowBlur=3,t.setLineDash([3,5]),t.beginPath(),t.moveTo(f.x,f.y),t.quadraticCurveTo(g,_,p.x,p.y),t.stroke(),t.beginPath(),t.arc(v(f.x,g,p.x),v(f.y,_,p.y),3.7,0,Math.PI*2),t.fill(),t.restore()}return{event:S,clear:g,configure:_,refresh:h,options:i,draw:C,tick:b,get active(){return s}}}let tp={trophy:`M6 3h12v6a6 6 0 0 1-12 0zM6 5H2v2a5 5 0 0 0 5 5M18 5h4v2a5 5 0 0 1-5 5M12 15v5m-5 1h10`,refresh:`M21 11a9 9 0 1 0-2 7M21 4v7h-7`,Rail:`M3 14 15 2M10 21l12-12M3 20 21 2M13 4l7 7m-12-2 7 7M2 16l6 6`,Shell:`M4 14l9-9q4-3 9-3 0 5-3 9l-9 9ZM4 17l3 3M2 19l3 3m6-14 5 5`,Seeker:`M8 16c1-7 6-12 14-14-2 8-7 13-14 14ZM9 11l-6 1-1 4 6-1m5 0-1 6-4 1 1-6M2 22l4-4m10-9h.01`,sun:`M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 2v1m0 18v1M2 12h1m18 0h1M5 5l1 1m12 12 1 1M19 5l-1 1M6 18l-1 1`,star:`m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z`,expand:`M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5`,cloud:`M5 18a4 4 0 0 1 1-8A6.4 6.4 0 0 1 18.4 9a4.6 4.6 0 0 1 .3 9Z`,rain:`M6 14H5a4 4 0 0 1 1-8A6.5 6.5 0 0 1 18.5 8a3 3 0 0 1 .5 6h-1M9 15l-2 5m6-5-2 6m6-6-2 5`,moon:`M21 15A9 9 0 0 1 9 3a9 9 0 1 0 12 12Z`,shield:`M12 2 21 6V11C21 17 16 20 12 22 8 20 3 17 3 11V6Z M8 12l3 3 5-6`,kit:`m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5`,sound:`M11 4 6 9H3v6h3l5 5ZM15 9q3 3 0 6m3-9q6 6 0 12`,mute:`M11 4 6 9H3v6h3l5 5ZM16 10l5 5m0-5-5 5`,home:`M5 3H3v4m18 0V3h-3M3 17v4h3m12 0h3v-4 M5 12l7-7 7 7-7 7Z`,grid:`M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z`,pause:`M8 5v14m8-14v14`,help:`M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M9 9a3.1 3.1 0 1 1 5 2.4q-2 1-2 2.6m0 3h.01`,layers:`m12 3 10 5-10 5L2 8ZM2 12l10 5 10-5M2 16l10 5 10-5`,wheel:`M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2.5 10q9.5-3 19 0M3 13q7-1 7 8m4 0q0-9 7-8M10.5 12a1.5 1.5 0 1 0 3 0 1.5 1.5 0 1 0-3 0`,forward:`M4 12h16m-7-7 7 7-7 7`,left:`M20 12H4m7-7-7 7 7 7`,close:`m6 6 12 12M18 6 6 18`,target:`M20 12a8 8 0 1 1-16 0 8 8 0 0 1 16 0M12 2v5m0 10v5M2 12h5m10 0h5m-10 0h.01`,camera:`M3 6h4l2-3h6l2 3h4v14H3zM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0`,plus:`M5 12h14m-7-7v14`,up:`m5 12 7-7 7 7m-14 6 7-7 7 7`,pulse:`M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M1 12h6l2-4 4 9 3-8 1 3h6`,Pulse:`m2 10 8-3 12-5-8 11-2 8-3-8ZM9 13 21 3`,Frost:`M12 2v20M3 7l18 10M3 17 21 7M9 3l3 3 3-3M9 21l3-3 3 3M3 10l3-1V5m12 0v4l3 1M3 14l3 1v4m12 0v-4l3-1`,Arc:`M14 2 4 14h7l-1 8 10-13h-7Z`,fuse:`M4 5h2c5 0 5 7 10 7h5M4 19h2c5 0 5-7 10-7m0-5 5 5-5 5`,eye:`M2 12q10-15 20 0-10 15-20 0ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0`,diamond:`M12 2 21 12 12 22 3 12ZM12 10v4m-2-2h4`,mouse:`M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0zM12 6v4`};function np(e){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="`+(e===`pause`?3.1:1.8)+`" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="`+tp[e]+`"/></svg>`}let rp=(e,t)=>Number.isInteger(e)&&e>=0&&e<=t,ip=tf.map((e,t)=>mf(t+1));function ap(e){if(typeof e!=`string`||e.length>60)return``;let t=e.normalize(`NFKC`).trim().replace(/ +/g,` `);return Array.from(t).length<=14&&/^[\p{L}\p{N}][\p{L}\p{M}\p{N} _-]*$/u.test(t)?t:``}function op(e){if(!Array.isArray(e)||e.length===0||e.length>tf.length)return null;let t=0,n=0,r=0,i=100,a=0;for(let o=0;o<e.length;o++){let s=e[o],c=ip[o];if(!s||!rp(s.loss,i)||!Array.isArray(s.hits)||s.hits.length>c.length||(i-=s.loss,s.cleared!==!0&&s.cleared!==!1)||(s.cleared?i===0||s.hits.length!==c.length:o!==e.length-1||i!==0))return null;let l=/* @__PURE__ */ new Set,u={fast:0,guard:0,sky:0,boss:0,walker:0,siege:0,chain:0,loss:s.loss},d=-1e4,f=0;for(let e of s.hits){if(!Array.isArray(e)||e.length!==3)return null;let[n,i,o]=e;if(!rp(n,c.length-1)||l.has(n)||!rp(i,36e5)||i<d||!rp(o,15))return null;l.add(n);let s=c[n],p=s.type;if(i+.51<s.at*1e3||o&4&&!s.high)return null;let m=i-d,h=!!(o&8);if(h?m>2450:m<2450)return null;if(f=h?f+1:1,d=i,u.chain=Math.max(u.chain,f),o&2){let e=[null,`fast`,`guard`,`boss`,`walker`,null,`siege`][p];e&&u[e]++}o&4&&u.sky++,a+=o&1,r+=ef[p].points+Math.min(f-1,10)*20+(o&1)*50,t++}if(s.cleared){let e=nf[o][1](u);n+=1+Number(!s.loss)+Number(e),r+=(o+1)*100+(s.loss?0:400)+(e?300:0)}}return t?{wave:e.length,kills:t,manual:a,stars:n,score:r,won:e.length===tf.length&&i>0}:null}function sp(e,t){return!!e&&(!t||e.score>t.score||e.score===t.score&&(e.wave>t.wave||e.wave===t.wave&&e.stars>t.stars))}let cp=e=>document.getElementById(e),lp=e=>e.toLocaleString(`en-US`),up=`anchor17.pilot.v1`,dp=document.querySelector(`meta[name="anchor-online"]`)?.content,fp=dp===`1`?`/api/scores`:dp,pp=!!fp&&fp!==`device`,mp=()=>Array.from(crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(32)),e=>e.toString(16).padStart(2,`0`)).join(``);function hp(e,t,n){let r=document.createElement(e);return r.textContent=t,n&&(r.className=n),r}let gp=e=>e.toLowerCase(),_p=e=>new Date(e).toLocaleDateString(t?`en-US`:`zh-CN`,{month:`numeric`,day:`numeric`});function vp(e){let t=ap(e?.name);return t&&Number.isInteger(e.score)&&e.score>0&&e.score<1e6&&Number.isInteger(e.wave)&&e.wave>0&&e.wave<=10&&Number.isInteger(e.stars)&&e.stars>=0&&e.stars<=30?{name:t,score:e.score,wave:e.wave,stars:e.stars,won:!!e.won}:null}function yp(e,t,r,i,a){let o={key:``,name:``,confirmed:``,best:null,recent:[],queued:!1,local:[]},s=!0,c=[],l=!1,u=!1,d=``,f=!1,p=0,m=null,h=`top`;try{let e=JSON.parse(localStorage.getItem(up));if(e){/^[a-f0-9]{64}$/.test(e.key)&&(o.key=e.key),o.name=ap(e.name),o.confirmed=ap(e.confirmed),o.recent=Array.isArray(e.recent)?e.recent.filter(e=>e&&Number.isFinite(e.at)&&Number.isInteger(e.score)&&Number.isInteger(e.wave)&&Number.isInteger(e.stars)).slice(0,10):[],Array.isArray(e.local)&&(o.local=e.local.map(vp).filter(Boolean).slice(0,10));let t=op(e.best?.rounds);t&&(o.best={...t,rounds:e.best.rounds}),o.queued=!!(o.name&&o.best&&e.queued),pp&&e.scope===`device`&&(o.name=``,o.confirmed=``,o.queued=!1),!pp&&e.scope===`shared`&&(o.name=``,o.confirmed=``,o.queued=!1)}}catch{s=!1}o.key||=mp();function g(){try{localStorage.setItem(up,JSON.stringify({...o,scope:pp?`shared`:`device`})),s=!0}catch{s=!1}}function _(){if(pp&&!o.queued)return;if(pp){x();return}if(!o.name||!o.best)return;let e=gp(o.name),t=o.local.find(t=>gp(t.name)===e);(!t||sp(o.best,t))&&(o.local=o.local.filter(e=>e!==t),o.local.push(vp({...o.best,name:o.name})),o.local.sort((e,t)=>t.score-e.score||t.wave-e.wave||t.stars-e.stars),o.local=o.local.slice(0,10)),o.confirmed=o.name,o.queued=!1,g(),C()}function v(){if(t.drill)return;let n=op(e.rounds);if(!n||n.score!==e.score||n.kills!==e.kills||n.stars!==e.medals){e.score>0&&(d=`legacy`);return}let r=Date.now();o.recent.unshift({...n,at:r,name:o.name}),o.recent=o.recent.slice(0,10),sp(n,o.best)&&(o.best={...n,rounds:JSON.parse(JSON.stringify(e.rounds))},o.queued=!!o.name),g(),o.queued&&_()}async function y(e){let t=new AbortController,n=setTimeout(()=>t.abort(),12e3);try{let n=await fetch(fp,{method:e?`POST`:`GET`,cache:`no-store`,signal:t.signal,credentials:`omit`,referrerPolicy:`no-referrer`,redirect:`error`,headers:e?{"Content-Type":`application/json`,"X-Anchor-Game":`17`}:{},body:e?JSON.stringify(e):void 0});if(!n.ok)throw Error(n.status===409?`taken`:n.status===422?`record`:`offline`);let r=await n.json();if(!Array.isArray(r.rows))throw Error(`offline`);return{rows:r.rows.slice(0,10).map(vp).filter(Boolean),mine:vp(r.mine),removed:r.removed}}finally{clearTimeout(n)}}async function b(){if(!pp||l||u)return;let e=++p;u=!0,C();try{let t=await y();if(e!==p)return;c=t.rows,f=!0,d===`offline`&&(d=``)}catch{p===e&&(f=!1,d!==`taken`&&(d=`offline`))}finally{p===e&&(u=!1,C())}}async function x(e=!1){if(!pp||l||!e&&(!o.name||!o.best))return;++p,u=!1,l=!0,d=``,C();let n=o.best,r=o.name,i=!1;try{let a=await y(e?{action:`unlist`,key:o.key}:{action:`submit`,name:r,key:o.key,rounds:n.rounds,score:n.score});if(c=a.rows,f=!0,e&&a.removed)o.confirmed=o.name=``,o.queued=!1,d=`removed`,t.modal===`ranks`&&(cp(`pilotName`).value=``);else if(a.mine)o.confirmed=a.mine.name,o.queued=o.best!==n,i=o.queued,d=`saved`;else throw Error(`offline`)}catch(e){d=e.message===`taken`?`taken`:e.message===`record`?`record`:`offline`,(d===`taken`||d===`record`)&&(o.queued=!1,d===`taken`&&(o.name=o.confirmed)),d===`offline`&&(f=!1)}finally{l=!1,g(),C(),i&&x()}}pp&&(window.addEventListener(`online`,()=>o.queued?x():t.modal===`ranks`&&b()),o.queued&&x());function S(){return s?l?n(`正在同步…`,`Syncing…`):d===`legacy`?n(`旧存档可继续玩。新战役才能上榜。`,`Start a new campaign to rank a legacy save.`):d===`name`?n(`请输入 1–14 个字符，以文字或数字开头。`,`Use 1–14 characters. Start with a letter or number.`):d===`taken`?n(`昵称已有人使用，请换一个。`,`Name taken. Try another callsign.`):d===`record`?n(`未能验证战绩，已在本机保留。`,`Could not verify this run. Saved on device.`):d===`removed`?n(`已从共享榜单移除，本机记录保留。`,`Unlisted. Personal records stay on this device.`):d===`offline`?o.queued?n(`已存本机，联网后会重试。`,`Saved locally. Will retry when connected.`):n(`连接中断，暂时无法更新榜单。`,`Offline. Could not refresh the board.`):d===`confirm`?n(`再点一次移除，你的本机历史会保留。`,`Tap again to unlist. Local records will stay.`):pp?o.name?o.best?o.confirmed&&o.confirmed===o.name&&!o.queued?n(`已同步最高分，重玩不会覆盖更高分。`,`Best score synced. Lower scores never replace it.`):n(`过关或战败时自动保存最高分。`,`Best score saves on wave clear or defeat.`):n(`昵称已存。首波结束后自动上榜。`,`Name saved. Finish a wave to join the board.`):n(`保存昵称后，最高分将公开上榜。`,`Saving a name shares your best score on the board.`):n(`当前成绩只保存在这个浏览器中。`,`These scores stay in this browser.`):n(`浏览器未允许保存，记录仅本次有效。`,`Browser storage unavailable. Session only.`)}function C(){if(t.modal!==`ranks`||!cp(`rankTable`))return;let e=o.best;cp(`myBest`).textContent=lp(e?.score||0),cp(`myWave`).textContent=e?n(`第 `+e.wave+` 波　·　`+e.kills+` 次击毁`,`Wave `+e.wave+` · `+e.kills+` kills`):n(`完成一波后记录成绩`,`Finish a wave to set a score`),cp(`rankState`).textContent=S(),cp(`rankState`).classList.toggle(`warn`,[`taken`,`name`,`offline`,`confirm`,`record`].includes(d)),cp(`savePilot`).disabled=l,cp(`savePilot`).textContent=l?`…`:n(`保存`,`Save`),cp(`unlist`).hidden=!pp||!(o.name||o.confirmed),cp(`unlist`).disabled=l,cp(`unlist`).textContent=d===`confirm`?n(`确认移除`,`Confirm removal`):n(`退出榜单`,`Unlist`),cp(`retryScores`).disabled=u||l,cp(`rankScope`).textContent=pp?u?n(`更新中`,`Updating`):f?n(`全球`,`Global`):n(`联网榜单`,`Online`):n(`本机`,`Device`);let r=h===`recent`,i=r?o.recent:pp?c:o.local;cp(`rankTop`).setAttribute(`aria-pressed`,String(!r)),cp(`rankRecent`).setAttribute(`aria-pressed`,String(r));let a=cp(`rankTable`);a.replaceChildren();let s=hp(`div`,``,`rankRow rankLabels`);for(let e of[r?n(`日期`,`Date`):`#`,n(`玩家`,`Player`),n(`波次`,`Wave`),n(`星章`,`Stars`),n(`积分`,`Score`)])s.append(hp(`span`,e));a.append(s);for(let[e,t]of i.slice(0,10).entries()){let i=hp(`div`,``,`rankRow`+(!r&&gp(t.name)===gp(o.confirmed)?` isMe`:``)+(!r&&e<3?` podium`:``)),s=hp(`span`,t.name||o.name||n(`访客`,`Guest`),`pilotTag`);s.dir=`auto`,i.append(hp(`span`,r?_p(t.at):String(e+1).padStart(2,`0`)),s,hp(`span`,t.won?n(`通关`,`Win`):String(t.wave)),hp(`span`,String(t.stars)),hp(`strong`,lp(t.score))),a.append(i)}if(!i.length){let e=hp(`div`,``,`rankEmpty`);e.innerHTML=np(r?`star`:`trophy`),e.append(hp(`strong`,r?n(`还没有战绩`,`No runs yet`):u?n(`正在接收战报`,`Checking scores`):pp&&!f?n(`榜单暂不可用`,`Board unavailable`):n(`首席虚位以待`,`First place is open`))),e.append(hp(`small`,r?n(`正式战役会记录最近十次战报。`,`Your last ten campaign reports appear here.`):pp&&!f&&!u?n(`可继续游戏，稍后点刷新。`,`You can play now and refresh later.`):n(`守住 P17，留下你的名字。`,`Defend P17 and put your name here.`))),a.append(e)}}function w(){let e=m;m=null,r(e),e||cp(`tally`).focus({preventScroll:!0})}function T(){t.drill||t.modal===`ranks`||(m=t.modal,h=`top`,r(`ranks`))}function E(){let t=n(`返回`,`Back`),r=!m&&!e.active&&i.points.length>e.wave&&i.points.at(-1);cp(`dialog`).className=`glass rankPanel`,cp(`dialog`).innerHTML=`<div class="rankHead"><div class="rankBrand">`+np(`trophy`)+`<h2 id="modalTitle">`+n(`排行榜`,`Leaderboard`)+`</h2><span id="rankScope"></span></div><div class="rankTools">`+(pp?`<button class="round" id="retryScores" aria-label="`+n(`刷新排名`,`Refresh scores`)+`">`+np(`refresh`)+`</button>`:`<button id="retryScores" hidden></button>`)+`<button class="round" id="closeRanks" aria-label="`+t+`">`+np(`close`)+`</button></div></div><div class="rankBody"><section class="rankPersonal"><div class="rankBest"><small>`+n(`个人最高分`,`Personal best`)+`</small><strong id="myBest"></strong><span id="myWave"></span></div><form id="pilotForm"><label for="pilotName">`+n(`玩家昵称`,`Player name`)+`</label><div><input id="pilotName" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="28" placeholder="`+n(`1–14 个字符`,`1–14 characters`)+`" enterkeyhint="done"><button class="primary" id="savePilot" type="submit"></button></div></form><div id="rankState" role="status"></div><div class="rankFoot"><button id="unlist" hidden></button>`+(r?`<button id="rankResume" class="pill">`+n(`继续第 `+r.wave+` 波`,`Resume wave `+r.wave)+`</button>`:``)+`</div></section><section class="rankAll"><div class="rankTabs"><button id="rankTop">`+n(`前十名`,`Top 10`)+`</button><button id="rankRecent">`+n(`我的记录`,`My runs`)+`</button></div><div id="rankTable" tabindex="0" aria-label="`+n(`战绩记录`,`Scores`)+`"></div></section></div>`,cp(`pilotName`).value=o.name,cp(`closeRanks`).onclick=w,cp(`retryScores`).onclick=()=>{d=``,o.queued?x():b()},cp(`pilotName`).oninput=()=>{d=``,C()},cp(`pilotForm`).onsubmit=e=>{if(e.preventDefault(),l)return;let t=ap(cp(`pilotName`).value);t?(cp(`pilotName`).value=t,cp(`pilotName`).blur(),o.name=t,d=``,o.queued=!!o.best,g(),_(),C()):(d=`name`,C(),cp(`pilotName`).focus())},cp(`unlist`).onclick=()=>{d===`confirm`?!o.confirmed&&!o.queued?(o.name=``,g(),cp(`pilotName`).value=``,d=`removed`,C()):x(!0):(d=`confirm`,C())},r&&(cp(`rankResume`).onclick=()=>a(r)),cp(`rankTop`).onclick=()=>{h=`top`,C(),cp(`rankTable`).scrollTop=0,pp&&b()},cp(`rankRecent`).onclick=()=>{h=`recent`,C(),cp(`rankTable`).scrollTop=0},C(),pp&&(o.queued?x():b()),cp(`closeRanks`).focus({preventScroll:!0})}return{open:T,paint:E,back:w,record:v}}let bp=V,xp=`
 varying vec3 panelPosition;
 uniform vec4 bruise[3];
 uniform vec2 stress;
`;function Sp(e,t,n){let r=e.clone(),i=e.onBeforeCompile;return r.customProgramCacheKey=()=>n?`anchor-crack-v3`:`anchor-buckle-v3`,r.onBeforeCompile=r=>{i.call(e,r),r.uniforms.bruise={value:t.dents},r.uniforms.stress={value:t.stress},r.vertexShader=xp+r.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    panelPosition=position;
    ${n?``:`
    if(stress.x>0.){
      for(int i=0;i<3;i++){
       vec3 rel=position-bruise[i].xyz;
       float d=length(rel),f=1.-smoothstep(.055,.52+bruise[i].w*.48,d);
       float ridge=sin(rel.x*46.+rel.z*17.)*sin(rel.y*37.-rel.x*6.1);
       transformed-=normal*f*(.103+.032*ridge)*bruise[i].w;
      }
    }`}`),r.fragmentShader=xp+`
 float ashHash(vec2 a){
  vec3 p=fract(vec3(a.xyx)*.1097);
  p+=dot(p,p.yxz+31.32);
  return fract((p.x+p.y)*p.z);
 }
 float ashNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(ashHash(i),ashHash(i+vec2(1.,0.)),f.x),mix(ashHash(i+vec2(0.,1.)),ashHash(i+1.),f.x),f.y);
 }
`+r.fragmentShader.replace(`#include <opaque_fragment>`,`
    if(stress.x>.0){
     vec3 p=panelPosition;
     vec2 uv=vec2(p.x+p.z*.537,p.y+p.z*.929);
     float grit=ashNoise(uv*19.)*.37+ashNoise(uv*42.)*.29+ashNoise(uv*8.)*.34;
     float wound=0.;
     for(int i=0;i<3;i++){
      float d=distance(p,bruise[i].xyz);
      wound=max(wound,bruise[i].w*(1.-smoothstep(.02,.671+bruise[i].w*.606,d-(grit-.5)*.694)));
     }
     ${n?`
      // Crack lines branch in polar coordinates and become finer toward the rim.
      vec3 delta=p-bruise[0].xyz;
      vec2 v=vec2(delta.x+delta.z*.385,delta.y+delta.z*.267);
      float a=atan(v.y,v.x),k=length(v);
      float angle=a*2.067+ashNoise(v*14.)*.125;
      float root=abs(fract(angle)-.5)*clamp(k,.15,1.);
      float radial=abs(fract(k*5.2+ashNoise(v*9.)*.28)-.5);
      float edges=1.-smoothstep(.001,.009,root);
      edges=max(edges,.76*(1.-smoothstep(.004,.019,radial))*step(.38,grit));
      float chip=clamp(wound+stress.x*.61-.12,0.,1.);
      outgoingLight=mix(outgoingLight,vec3(.003,.009,.013),chip*.39);
      outgoingLight+=edges*vec3(.73,.84,.91)*chip*.86;
      diffuseColor.a=min(1.,diffuseColor.a+chip*.158);
     `:`
      float coal=smoothstep(.024,.452,wound+.29*stress.x*grit);
      float metal=smoothstep(.611,.942,grit)*smoothstep(.057,.398,wound);
      float tear=pow(abs(sin(uv.x*62.+uv.y*24.+grit*7.)),9.)*metal;
      outgoingLight=mix(outgoingLight,vec3(.012,.014,.017)*(.217+grit),coal*.941);
      outgoingLight+=vec3(.53,.579,.631)*(tear+metal*.3);
      outgoingLight+=vec3(1.,.145,.026)*(stress.y*1.65+stress.x*.016)*wound;
     `}
    }
    #include <opaque_fragment>`)},r.needsUpdate=!0,r}function Cp(e,t){let n=e.body,r=new B(0,0),i=[new gt(0,0,0,0),new gt(0,0,0,0),new gt(0,0,0,0)],a={stress:r,dents:i},o=new bp,s=new bp,c=0,l=0,u=0,d=0,f=0,p=Sp(t,a,!0),m=Sp(e.paint,a,!1);e.paint.dispose(),e.paint=m;for(let[t,n]of e.meshes)n.name===`paint`&&(t.material=m),e.panes.includes(t)&&(t.material=p),(n.name===`led`||n.name===`red`)&&(t.material=t.material.clone(),e[n.name]=t.material);function h(t,a){let s=e.data,d=e.parent.worldToLocal(new bp(t.x,t.y,t.z));s.mech&&d.set(0,n.deck,-n.length*.48),i[2].copy(i[1]),i[1].copy(i[0]),i[0].set(d.x,d.y,d.z,G(.616+a*.011,.65,1.225)),o.copy(d),c=1,r.y=1,l=2.41,u=.648}function g(){r.set(0,0);for(let e of i)e.set(0,0,0,0);e.parent.rotation.set(0,e.data.yaw,0),c=l=u=d=f=0}function _(t,i,a,p){let m=e.data,_=1-m.hull*.01;!_&&c&&g(),_>0&&!c&&h({x:m.x,y:n.deck,z:m.z-n.length*.469},Math.round(_*100)),r.x=Math.max(0,_),r.y=Math.max(0,r.y-t*4.68),l=Math.max(0,l-t);let v=(e.flash||0)*.7;if(u>0||v>0||e.leaning){let n=u*u*.097*Math.sin((1-u)*28),r=e.swivel?.rotation.y||0;u=Math.max(0,u-t),e.parent.rotation.order=`YXZ`,e.parent.rotation.x=-n*G(o.z,-1,1)-v*.058*Math.cos(r),e.parent.rotation.z=n*G(o.x,-1,1)-v*.074*Math.sin(r),e.leaning=u>0||v>0}if(!_)return;let y=e.mech?.t??0,b=m.z<0?-1:1;s.set(m.x+b*(.217+.535*y),n.deck+.071+(3.32-n.deck)*y,m.z+b*((1-y)*(n.cowl-.034)+.408*y)),(d-=t)<0&&_>.238&&(d=_>.55?.071:.169,p.p.add(2,s,new bp(.23+.31*(Math.random()-.5),1.025+_,.05),_>.521?2631466:6708823,.205+.249*_,1.12+_*.239,.43,-.316,.56+.24*_)),(f-=t)<0&&_>.64&&(f=.069,p.p.add(1,s,new bp((Math.random()-.5)*.38,1.55,.2),0xff9d57,.209+_*.19,.495,.371,-.94,.916,1.13),Math.random()<.18&&p.scatter(s,0xffb045,4,3.27))}return{tint:p,hit:h,reset:g,update:_,stress:r,dents:i,get alarm(){return l}}}let wp=new V;function Tp(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;wp.copy(t),wp[r]=0,wp.normalize();let l=.5*o/(o+s),u=1-wp.angleTo(e)/c;return Math.sign(wp[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Ep=class e extends $i{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new V,c=new V,l=new V(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new V,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Tp(m,c,`z`,`y`,i,n),f[a+1]=1-Tp(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Tp(m,c,`z`,`y`,i,n),f[a+1]=1-Tp(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Tp(m,c,`x`,`z`,i,e),f[a+1]=Tp(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Tp(m,c,`x`,`z`,i,e),f[a+1]=1-Tp(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Tp(m,c,`x`,`y`,i,e),f[a+1]=1-Tp(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Tp(m,c,`x`,`y`,i,e),f[a+1]=1-Tp(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Dp(){function e(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`),i=new Yi(n);return i.colorSpace=ue,{cv:n,ctx:r,mat:new Ir({map:i,toneMapped:!1,side:2}),map:i}}let t=e(640,400),r=e(896,224),{ctx:i,mat:a,map:o}=t,s;function c(e){if(s)return s;let t=e.attributes.position,n=e.index,r=[],i=[];for(let e=0;e<n.count;e+=3){let a=[0,1,2].map(t=>n.getX(e+t));if(a.every(e=>t.getY(e)>.86&&t.getX(e)<-.121&&t.getZ(e)<-.505))for(let e of a){let n=t.getX(e),a=t.getY(e),o=t.getZ(e);r.push(n,a,o+.0026),i.push((n+.61)/.48,(a-.884)/.121)}}return s=new ir,s.setAttribute(`position`,new Kn(r,3)),s.setAttribute(`uv`,new Kn(i,2)),s}function l(e,t){let n=new Yt,i=new Jr(new oa(t===1?.207:.35,t===1?.104:.223),a);return t===1?(i.position.set(0,.857,-.579),i.rotation.x=-.175,n.add(new Jr(c(e.getObjectByName(`screen`).geometry),r.mat))):(i.position.set(0,.861+(Wd[t].lift||0),-.549+(Wd[t].shift||0)),i.scale.x=Wd[t].scale||1,i.rotation.x=-.27),n.add(i),e.add(n),n}function u(e,t){let a=Math.ceil(e?.hp??100);i.fillStyle=`#071118`,i.fillRect(0,0,640,400),i.lineWidth=2;for(let e=-3;e<4;e++)i.fillStyle=`#11252c`,i.fillRect(57,196+e*44,530,2),i.fillRect(320+e*76,68,2,262);i.strokeStyle=`#284445`;for(let e of[48,86,138])i.beginPath(),i.arc(320,200,e,0,Math.PI*2),i.stroke();i.fillStyle=`#bafbee`,i.font=`600 24px sans-serif`,i.fillText((e?.skyClock||`16:17`)+`   /   `+(t?.id??`P17`),26,45),i.fillStyle=`#c3d0d1`,i.fillText(`P17    `+a+`%`,451,45),i.fillStyle=`#122932`,i.fillRect(28,352,586,8),i.fillStyle=`#5ce4c3`,i.fillRect(28,352,586*a/100,8);for(let t=0;t<4;t++){if(!e?.queue.find(e=>e.lane===t))continue;let n=af(t),r=320+n.x*10,a=200+n.z*6;i.save(),i.beginPath(),i.moveTo(r,a),i.lineTo(320,t<2?a:200),i.lineTo(320,200),i.setLineDash([8,6]),i.lineDashOffset=-(e.time*12)%14,i.strokeStyle=t<2?`#ff9757`:`#ef92ee`,i.lineWidth=3,i.stroke(),i.beginPath(),i.arc(r,a,11,0,Math.PI*2),i.setLineDash([]),i.stroke(),i.restore()}for(let n of e?.cars||[{x:0,z:0}])i.fillStyle=n===t?`#ffffff`:n.x===0&&n.z===0?`#ff4049`:n.level?`#58ffe8`:`#45636a`,i.fillRect(314+n.x*10,189+n.z*9,13,22);for(let t of e?.aliens||[])i.fillStyle=ef[t.type].rim,i.beginPath(),i.arc(320+t.x*10,200+t.z*6,t.type===3?16:8,0,2*Math.PI),i.fill();if(o.needsUpdate=!0,!t?.model)return;let s=r.ctx;s.fillStyle=`#070c14`,s.fillRect(0,0,896,224);let c=(e,t,n,r,i,a)=>{s.beginPath(),s.strokeStyle=i,s.lineWidth=a,s.arc(e,t,n,Math.PI*.757,Math.PI*(.757+1.487*r)),s.stroke()};s.textAlign=`center`;for(let[r,i,o,l,u,d]of[[0,246,a,100,`#8aebdd`,`P17`],[1,448,e.wave,10,`#e7efff`,n(`波次`,`WAVE`)],[2,650,Math.round(t.heat*100),100,`#f6a267`,n(`温度`,`HEAT`)]]){let e=r===1?110:126,t=r===1?90:72;c(i,e,t,1,`#273543`,9),c(i,e,t,o/l,u,8);for(let n=0;n<31;n++){let r=Math.PI*(.757+1.487*n/30);s.fillStyle=n%5?`#5a6b72`:`#efefef`,s.fillRect(i+Math.cos(r)*(t-11)-1,e+Math.sin(r)*(t-11)-1,2.5,3.5)}s.fillStyle=`#e3f7ff`,s.font=`450 `+(r===1?70:43)+`px sans-serif`,s.fillText(``+o,i,e+10),s.font=`500 16px sans-serif`,s.fillStyle=u,s.fillText(d,i,e+36)}r.map.needsUpdate=!0}return u(),{mount:l,draw:u}}let Op=Math.PI,kp=V,Ap=17,K=()=>(Ap=Math.imul(1664525,Ap)+0x3c6ef35f>>>0)/4294967296,jp=(e,t=0,n=.7,r={})=>new ya({color:e,metalness:t,roughness:n,...r});function Mp(e,t,n,r=0,i=0,a=0,o=!0){let s=new Jr(t,n);return s.position.set(r,i,a),s.castShadow=o,s.receiveShadow=!0,e.add(s),s}let Np=new $i(1,1,1);function Pp(e,t,n,r,i,a,o,s,c=0,l=!0){let u=Mp(e,c?new Ep(a,o,s,1,c):Np,t,n,r,i,l);return c||u.scale.set(a,o,s),u}function Fp(e,t,n,r,i,a,o){let s=Mp(e,new oa(a,o),t,n,r,i,!1);return s.rotation.x=-Op/2,s}function Ip(e,t=0,n=0,r=0){let i=new Yt;return e.add(i),i.position.set(t,n,r),i}function Lp(){let e=/* @__PURE__ */ new Uint8Array(65536);for(let t=0;t<16384;t++){let n=(t%128+.5)/128*2-1,r=(Math.floor(t/128)+.5)/128*2-1;e[t*4+3]=Math.min(246,255*Math.exp(-4*(n*n+r*r))*1.32)}let t=new ci(e,128,128);return t.needsUpdate=!0,t.magFilter=_,t.minFilter=_,t}let Rp=Lp();function zp(e,t,n,r,i,a,o=.8){let s=Fp(e,new Ir({map:Rp,color:328709,transparent:!0,opacity:o,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),t,n,r,i,a);return s.renderOrder=-3,s}function Bp(e){let t=zd(`car`+e+`.lod.bin`),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=0,i=zd(`car`+e+`.bin`),a=zd(`car`+e+`.ao.bin`),o=[],s=0,c=0;for(let[l,u,d,f]of Bd(`car`+e+`.json`)){let e=new Int16Array(i.buffer,i.byteOffset+s,u*8);s+=e.byteLength;let p=new ir,m=new Float32Array(u*3),h=new Float32Array(u*3),g=new Float32Array(u*2);for(let t=0;t<u;t++){for(let n=0;n<3;n++)m[t*3+n]=e[t*8+n]/1e4,h[t*3+n]=e[t*8+n+3]/32767;g[t*2]=e[t*8+6]/4096,g[t*2+1]=e[t*8+7]/4096}let _=new Uint8Array(u*3),v=f?.43:l===`paint`?.41:.73;for(let e=0;e<u;e++){let t=Math.round(255*(1-v)+v*a[c++]);_[e*3]=_[e*3+1]=_[e*3+2]=t}p.setAttribute(`color`,new Un(_,3,!0)),p.setAttribute(`position`,new Un(m,3)),p.setAttribute(`normal`,new Un(h,3)),p.setAttribute(`uv`,new Un(g,2)),p.setIndex(new Un(new Uint16Array(new Uint32Array(i.buffer,i.byteOffset+s,d)),1)),s+=d*4;let y=n.getUint32(r,!0);r+=4;let b=p;if(y){b=new ir;for(let e of Object.keys(p.attributes))b.setAttribute(e,p.attributes[e]);b.setIndex(new Un(new Uint16Array(t.buffer,t.byteOffset+r,y),1)),r+=2*y}o.push({name:l,g:p,cabin:f,distant:b})}if(r!==t.length||c!==a.length)throw Error(`车辆顶点数和阴影文件不一致`);return o}async function Vp(e){let[t,n,r,i,a]=await Promise.all([`cabin`,`seatN`,`seatAO`,`dash`,`tire`].map(e=>Hd(e+`.webp`,!e.startsWith(`seat`),!1))),o=Wd.map(e=>Bp(e.id)),s={map:t,normalMap:n,aoMap:r,aoMapIntensity:.9,side:2},c=jp(989988,.13,.074,{transparent:!0,opacity:.81,depthWrite:!0});c.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
  float fresnel=1.-max(dot(normal,normalize(vViewPosition)),0.);
  outgoingLight=outgoingLight*.72+reflectedLight.indirectSpecular*(4.57-2.41*fresnel);
  diffuseColor.a=clamp(.62+fresnel*.31,.62,.94);
  #include <opaque_fragment>`)};let l={pane:c,wind:c,roof:c,accent:jp(2237739,.36,.211),ivory:jp(0xe4ded0,.28,.31),navy:jp(1194848,.26,.369),amber:jp(0xf29424,.31,.27),hub:jp(3619392,.78,.286),rotor:jp(5198163,.57,.42),rim:jp(7632769,.8,.27),trim:jp(1645344,.25,.37),metal:jp(0xbabfc7,.91,.2),led:jp(0xe9f6ff,.1,.13,{emissive:0xb5ccda,emissiveIntensity:1.15}),lamp:jp(0xaabbc6,.78,.12,{transparent:!0,opacity:.48,depthWrite:!1}),red:jp(0xb20a15,.22,.18,{emissive:7078152}),brake:jp(0xc13824,.65,.35),tire:jp(0x999999,0,.68,{map:a}),rubber:jp(1908771,.015,.64),cabin:jp(0xaaa9a3,0,.68,s),seats:jp(0xeeeae3,0,.54,s),dash:jp(0xababab,.07,.53,{map:i,side:2}),interior:jp(3619395,.09,.51,{side:2}),leather:jp(2499883,.03,.53,{side:2}),screen:jp(1055015,.12,.21)};function u(t,n){let{x:r,z:i,yaw:a,model:s,color:u}=n,d=Ip(t,r,.008,i);d.rotation.y=a;let f=new ba({color:u,metalness:.49,roughness:.265,clearcoat:.95,clearcoatRoughness:.141,envMapIntensity:1.1}),p=Ip(d),m=Ip(d),h=[],g=[],_=jp(2965321,.42,.126);for(let e of o[s]){let t=e.name===`paint`?f:l[e.name];t.vertexColors=t!==c;let n=Mp(e.cabin?m:p,e.g,t,0,0,0,!e.cabin);n.name=e.name,g.push([n,e]),t===c&&h.push(n)}let v=Wd[s],y=e.mount(m,s);m.visible=!1,y.visible=!1;let b=[zp(d,0,.008,0,4.04*v.k,v.length*1.89,.96),zp(d,0,.009,0,2.9*v.k,v.length*1.68,.97)];for(let e of[-1.25,1.25])b.push(zp(d,0,.01,e,3.51,4.12,.87));for(let e of[-1,1])for(let t of[v.front,v.rear])b.push(zp(d,(v.width*.5-.089)*e,.011,t,.76,1.37,.98));let x=b.map(e=>e.position.clone()),S={parent:d,cabin:m,outside:p,data:n,paint:f,display:y,body:v,panes:h,meshes:g,contact(e){b.forEach((t,n)=>{let r=x[n],i=1-e;t.position.x=r.x*i+Math.sign(r.x)*.528*e,t.position.z=r.z*i+(n<4?-.13:Math.sign(r.z)*.301-.155)*e,t.scale.set(n<4?1-.152*e:1+.737*e,n<2?1-.579*e:n<4?1-.309*e:1+.167*e,1)})},inside:!1,enter(e){this.inside=e,y.visible=e;for(let t of h)t.visible=!e},detail(e,t){let n=this.inside||t<(this.full?18.8:16.95);if(n!==this.full){this.full=n;for(let[e,t]of g)e.geometry=n?t.g:t.distant}m.visible=e||this.inside;for(let t of h)t.material=e?this.collision.tint:_}};return S.collision=Cp(S,c),S}return u}async function Hp(){let[e,t,n,r]=await Promise.all([Hd(`twigs.png`),Hd(`bark.jpg`),Vd(`trunk.glb`),Vd(`branches.glb`)]),i=zd(`crown.bin`),a=new Float32Array(i.buffer,i.byteOffset,i.length/4),o=[],s=[],c=[],l=[],u=[];for(let e=0;e<a.length;e+=30){let t=new kp((a[e+10]+a[e+15])/2,(a[e+11]+a[e+16])/2,(a[e+12]+a[e+17])/2),n=new kp(t.x-.15,t.y-2.82,t.z-.6).normalize(),r=Ze.clamp(.47+(t.y-2.65)*.2+K()*.29,.36,1),i=o.length/3;for(let i=0;i<6;i++){let u=e+i*5;o.push((a[u]-t.x)*1.44+t.x,(a[u+1]-t.y)*1.44+t.y,(a[u+2]-t.z)*1.44+t.z),c.push(a[u+3],a[u+4]),s.push(n.x*.58+(K()-.5)*.55,n.y*.75+.44,n.z*.58),l.push(r*1.24,r*1.52,r*1.27)}for(let e of[i,i+2])u.push(e,e+1,e+2,e+2,e+1,e+3)}let d=new ir;d.setIndex(u);for(let[e,t,n]of[[`position`,o,3],[`normal`,s,3],[`uv`,c,2],[`color`,l,3]])d.setAttribute(e,new Kn(t,n));let f=new xa({map:e,vertexColors:!0,side:2,alphaTest:.24});f.onBeforeCompile=e=>{e.uniforms.gust=f.userData.gust??={value:new B},e.vertexShader=`uniform vec2 gust;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    vec3 gridPoint=(modelMatrix*vec4(position,1.)).xyz;
    float wave=gust.x*2.8+gridPoint.z*1.63+gridPoint.x+position.y*.86;
    transformed.x+=gust.y*(.033*sin(wave)+.013*cos(3.1*wave))*smoothstep(1.4,4.3,position.y);
    transformed.y+=gust.y*.014*sin(4.*wave);`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
normal *= faceDirection;`).replace(`#include <map_fragment>`,`
    vec4 twig=texture2D(map,vMapUv);
    float luma=clamp(twig.g*.57+.079,.05,.24);
    diffuseColor*=vec4(vec3(luma*.653,luma*.967,luma*.194),twig.a);`)},f.shadowSide=2;let p=jp(0xc0b399,0,.87,{map:t}),m=jp(6837316,.02,.9);return function(e,t,i,a=5.8){let o=Ip(e,t,0,i);o.scale.setScalar(a/4.54),o.rotation.y=K()*6.28;let s=Mp(o,n.children[0].geometry,p),c=Mp(o,r.children[0].geometry,m,0,0,0,!1),l=Ip(o);Mp(l,d,f).frustumCulled=!0;let u=Ip(l,0,.365,0);return u.scale.set(.88,.91,.94),u.rotation.y=Op*.94,Mp(u,d,f),zp(o,0,.06,0,1.45,1.45,.42),{base:o,tr:s,br:c,leaves:l,foliage:f}}}async function Up(e){let[t,n,r]=await Promise.all([Hd(`road.jpg`),Hd(`road-n.jpg`,!1),Hd(`grass.jpg`)]),i=jp(0x9ea2ac,.01,.926,{map:t,normalMap:n,normalScale:new B(.205,.205)});t.repeat.set(6,6),n.repeat.set(6,6),r.repeat.set(9,9),i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
  mat2 rot=mat2(.707,.707,-.707,.707);
  vec3 a=texture2D(map,vMapUv).rgb;
  vec3 b=texture2D(map,rot*vMapUv*1.4).rgb;
  float mask=smoothstep(.0,1.,sin(vMapUv.x*6.)*cos(vMapUv.y*4.)+.5);
  vec3 c=texture2D(map,rot*vMapUv*2.81+vec2(.27,.85)).rgb;
  vec3 base=mix(a,b,.13+.75*mask);
  diffuseColor.rgb*=(mix(base,c,.18)+vec3(.007))*vec3(1.,1.,.99);`)};let a=Fp(e,i,0,-.016,0,68,68),o=jp(0xc2f68a,0,.88,{map:r});Fp(e,o,0,-.052,0,168,168);let s=jp(0xffffff,0,.91,{map:t});s.onBeforeCompile=e=>{e.uniforms.grassA={value:r},e.fragmentShader=`uniform sampler2D grassA;
`+e.fragmentShader.replace(`#include <map_fragment>`,`
  vec2 surface=vMapUv * vec2( 20.15, 3.667 );
  vec2 tile=fract(surface);
  float seed=fract(sin(dot(floor(surface),vec2(12.551,57.11)))*1737.7);
  vec3 grain=texture2D(map, vMapUv * vec2(.54,.094)).rgb;
  vec3 turf=texture2D(grassA,vMapUv*vec2(.58,.11)).rgb;
  vec2 e=abs(tile-.5);
  float m=max(e.x,e.y);
  float radius=.322+(seed-.5)*.066+(grain.r-.25)*.25+(turf.g-.19)*.16;
  float aa=clamp(fwidth(m)*.57,.016,.255);
  float edge=smoothstep(radius-aa,radius+aa,m);
  float occ=1.-.58*smoothstep(.20,.38,m);
  vec3 concrete=(vec3(.102,.099,.09)+grain*.29)*(.77+seed*.32);
  concrete*=.59+.41*smoothstep(radius-.035,radius+.048,m);
  concrete*=1.-.3*smoothstep(.458,.51,m);
  diffuseColor.rgb *= mix((turf*vec3(.59,.86,.325)+vec3(.014,.017,.0))*occ*(.72+seed*.45),concrete,edge);
  `)};let c=jp(0xbbbdb8,0,.89),l=jp(0xa39f94,.01,.9),u=jp(4405541,0,1);function d(t){Fp(e,s,0,0,t,30.8,5.6);for(let n of[-1,1])Fp(e,c,0,.006,t+2.756*n,30.8,.088),Pp(e,l,0,-.04,t+2.87*n,30.8,.086,.115,0,!1);for(let n=-5;n<=6;n++)Fp(e,c,n*2.8-1.4,.005,t,.078,5.52)}function f(t,n){Pp(e,u,t,.023,n,1.76,.04,1.76);let i=o.clone();i.map=r.clone(),i.map.repeat.set(.6,.6),i.color.setRGB(.83,1.52,.61),i.map.needsUpdate=!0,Fp(e,i,t,.05,n,1.75,1.75);for(let r of[-1,1])Pp(e,l,t,.068,n+.93*r,1.98,.14,.12,.013),Pp(e,l,t+.93*r,.068,n,.12,.14,1.74,.013)}return{row:d,pit:f,grass:r,surface:a,road:i,pavement:s,paint:c}}async function Wp(e,{sample:t=!1}={}){let n=new $l({canvas:e,antialias:!0,alpha:!1,powerPreference:`high-performance`});n.toneMapping=4,n.toneMappingExposure=1.065;let r=matchMedia(`(pointer:coarse)`).matches;n.shadowMap.enabled=!0,n.shadowMap.type=1,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!0;let i=new an,a=new xo(41,1,.08,206);i.add(a);let o=Dp(),[s,c,l,u]=await Promise.all([Ud(`city.hdr`),Hp(),Vp(o),Up(i)]);i.background=i.environment=s,i.environmentIntensity=.42,i.backgroundIntensity=.71,i.backgroundBlurriness=0,i.fog=new rn(0xc6d7e0,.009);let d=new Oo(0xffe9c9,3.82);d.position.set(-22,19,-3.3),d.castShadow=!0,Object.assign(d.shadow.camera,{left:-21,right:21,top:20,bottom:-20,near:.5,far:75}),d.shadow.mapSize.setScalar(r?2048:3072),d.shadow.normalBias=.016,d.shadow.bias=-111e-6,d.shadow.radius=1.71;let f=new co(0xe2efff,0xa99888,.45);i.add(d,f);let p=[],m=[];function h(e,t,n,r=!0){r&&u.pit(e,t),p.push(c(i,e,t,n))}function g(e){let t=l(i,e);return m.push(t),t}function _(e,t,r=1){n.setPixelRatio(r),n.setSize(e,t,!1),a.aspect=e/t,a.updateProjectionMatrix()}function v(){n.render(i,a)}let x=/* @__PURE__ */ new Map,S=-1;function C(e=0){let t=e>.59?1:e<.41?0:S;if(S===t)return;S=t;let a=x.get(t);if(!a){a=new fs(r?256:512,{type:n.extensions.has(`EXT_color_buffer_float`)?w:b,generateMipmaps:!0,minFilter:y});let e=new No(.44,158,a);e.position.set(.3,1.64,-4.65);let o=[];for(let e of i.children)e.visible&&e.userData.noProbe&&(e.visible=!1,o.push(e));for(let e of m)e.parent.visible&&(e.parent.visible=!1,o.push(e.parent));i.add(e);let s=n.shadowMap.needsUpdate;e.update(n,i);for(let e of o)e.visible=!0;i.remove(e),n.shadowMap.needsUpdate=s,x.set(t,a)}for(let e of m)e.outside.traverse(e=>{if(e.material&&[`paint`,`roof`,`pane`,`wind`,`lamp`,`metal`,`trimBright`,`accent`].includes(e.name)){let t=e.material;t.envMap=a.texture,t.userData.cityPower??(t.userData.cityPower=e.name===`paint`?.8:1.01,t.envMapIntensity=t.userData.cityPower,t.needsUpdate=!0)}});n.shadowMap.needsUpdate=!0}function T(e){for(let t of m)t.enter(t===e);a.position.copy(e.parent.localToWorld(new kp(...e.body.seat))),a.rotation.order=`YXZ`,a.rotation.set(-.058,e.data.yaw,0),a.fov=68,a.near=.035,a.updateProjectionMatrix()}function E(){for(let e of m)e.enter(!1);a.position.set(9,11,-15),a.lookAt(0,0,-1),a.fov=40,a.near=.14,a.updateProjectionMatrix()}if(t){for(let e of[0,-12])u.row(e);h(-5.6,-.75,6.4),h(5.6,.75,6.8),h(-2.8,-12,5.8),h(8.4,-12,6.7);for(let[e,t,n,r]of[[0,0,0xbc1625,0],[2.8,0,0xcacbd0,1],[-2.8,0,3752783,0],[0,-12,0xeeeeee,1],[2.8,-12,2701384,0]])g({x:e,z:t,color:n,model:r,yaw:t?Op:0});C(),E()}return{scene:i,renderer:n,camera:a,ground:u,cars:m,trees:p,hdri:s,skyFill:f,addTree:h,addCar:g,cabin:T,overlook:E,draw:v,resize:_,sun:d,radar:o,bakeProbe:C}}let Gp=V;function Kp(){let e=/* @__PURE__ */ new Uint8Array(262144),t=/* @__PURE__ */ new Float32Array(65536);for(let[e,n]of[[4,.44],[8,.24],[16,.15],[32,.088],[64,.045],[128,.033]]){let r=Float32Array.from({length:e*e},K),i=(t,n)=>r[t%e+n%e*e];for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=a/256*e,s=r/256*e,c=o|0,l=s|0,u=(o-c)**2*(3-2*(o-c)),d=(s-l)**2*(3-2*(s-l));t[a+r*256]+=((i(c,l)*(1-u)+i(c+1,l)*u)*(1-d)+(i(c,l+1)*(1-u)+i(c+1,l+1)*u)*d)*n}}for(let n=0;n<t.length;n++)e.set([t[n]*255,t[(n+19343)%t.length]*255,t[(n+11822)%t.length]*255,255],n*4);let n=new ci(e,256,256);return n.generateMipmaps=!0,n.magFilter=_,n.minFilter=y,n.wrapS=n.wrapT=d,n.needsUpdate=!0,n}function qp(e,t,n){let{ground:r,scene:i,camera:a,renderer:o}=e,s=matchMedia(`(pointer:coarse)`).matches,c=new xo,l=new xt,u=new Gp,d=o.extensions.has(`EXT_color_buffer_float`)?w:b,f=new vt(s?384:640,s?224:384,{type:d,minFilter:_,magFilter:_,depthBuffer:!0}),p=r.road,m=p.onBeforeCompile;p.customProgramCacheKey=()=>`anchor-asphalt-v2`,p.onBeforeCompile=e=>{m(e),Object.assign(e.uniforms,n,{wetMap:{value:t},uReflection:{value:f.texture},reflectionVP:{value:l}}),e.vertexShader=`varying vec3 street;
`+e.vertexShader.replace(`#include <begin_vertex>`,`
    #include <begin_vertex>
    street=(modelMatrix*vec4(position,1.)).xyz;`),e.fragmentShader=`varying vec3 street;
    uniform sampler2D wetMap,uReflection;
    uniform mat4 reflectionVP;
    uniform float rain,wet,moment,cloud,night;
    float hashDrop(vec2 pt){return fract(54.13*fract(.1031*pt.x+.31*pt.y)*fract(.151*pt.y+.119*pt.x));}
   `+e.fragmentShader.replace(`#include <roughnessmap_fragment>`,`
    vec2 patches=texture2D(wetMap,street.xz*.055).rg;
    float water=smoothstep(.498,.619,patches.g*.53+patches.x*.27+texture2D(wetMap,street.xz*.29).b*.2+wet*.042);
    float film=wet*mix(.205,.94,water);
    float cloudPatch=texture2D(wetMap,street.xz*.016+vec2(moment*.00197,moment*.0006)).r;
    diffuseColor.rgb*=vec3(1.089,1.069,1.028)*(1.087-.159*patches.x)*(1.-film*.42);
    diffuseColor.rgb*=1.-cloud*smoothstep(.42,.75,cloudPatch)*.22;
    #include <roughnessmap_fragment>
    roughnessFactor=mix(roughnessFactor,.163,film);`).replace(`#include <opaque_fragment>`,`
    if(wet>.018){
     vec4 proj=reflectionVP*vec4(street,1.);
     vec2 groundUV=proj.xy/proj.w*.5+.5;
     vec2 ripple=vec2(0.);
     if(rain>.1){
      vec2 p=street.xz*3.1;
      vec2 f=fract(p)-.5;
      float tick=fract(moment*1.8+hashDrop(floor(p))*9.);
      float delta=length(f)-tick*.48;
      ripple=f*exp(-abs(delta)*63.)*sin(delta*145.)*(1.-tick)*.066*rain;
     }
     vec2 dr=(texture2D(normalMap,vNormalMapUv).rg-.5)*mix(.038,.011,water)+ripple;
     vec3 refl=texture2D(uReflection,clamp(groundUV+dr,.002,.998)).rgb;
     float facing=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
     float strength=film*(.247+.545*facing*facing+.084*night);
     outgoingLight=mix(outgoingLight,refl*(.68+.21*patches.g),strength);
     outgoingLight+=vec3(.84,.91,1.)*length(ripple)*3.4*film;
    }
    #include <opaque_fragment>`)},p.needsUpdate=!0;let h=-100;function g(e,t=!1){if(n.wet.value<=.018){h=-100;return}if(!t&&e-h<(s?.134:.071))return;h=e;let d=a.position;c.position.copy(d),c.position.y=-d.y-.032,a.getWorldDirection(u),u.y*=-1,c.up.set(0,1,0).applyQuaternion(a.quaternion),c.up.y*=-1,c.lookAt(u.add(c.position)),c.projectionMatrix.copy(a.projectionMatrix),c.projectionMatrixInverse.copy(a.projectionMatrixInverse),c.updateMatrixWorld(),l.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let p=o.getRenderTarget(),m=o.shadowMap.needsUpdate;r.surface.visible=!1,o.shadowMap.needsUpdate=!1,o.setRenderTarget(f),o.render(i,c),o.setRenderTarget(p),r.surface.visible=!0,o.shadowMap.needsUpdate=m}return{update:g,rt:f}}function Jp(e,t){let n=new _a({uniforms:t,transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,toneMapped:!1,vertexShader:`varying vec2 panel;
   void main(){
    panel=vec2(position.x,position.y*.6+position.z*.62);
    if(abs(normal.x)>.73)panel=vec2(position.z,position.y);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,fragmentShader:`
   varying vec2 panel;uniform float rain,moment;
   float hash(vec2 p){return fract(sin(dot(p,vec2(12.211,7.143)))*3172.14);}
   vec3 bead(vec2 p,float t){
    vec2 index=floor(p);
    float seed=hash(index);
    vec2 local=fract(p)-.5+(vec2(seed,hash(index+1.))-.5)*.58;
    float tau=fract(t*(.2+seed*.17)+seed*7.);
    local.y+=tau*tau*.25;
    float rad=.045+.137*seed;
    local.y*=.78;
    float edge=length(local)/rad;
    float alpha=(1.-smoothstep(.82,1.,edge))*smoothstep(0.,.34,tau)*(1.-smoothstep(.64,1.,tau));
    return vec3(alpha*(.52+seed*.4),smoothstep(.47,1.,edge),1.-smoothstep(.01,.49,length(local/rad-vec2(.22,-.34))));
   }
   void main(){
    vec3 a=bead(panel*29.,moment),b=bead(panel*61.+.45,moment*1.46);
    vec3 z=a.x>b.x?a:b;
    gl_FragColor=vec4(mix(vec3(.075,.145,.18),vec3(.93,.98,1.),max(z.z,z.y*.48)),rain*z.x*.78);
   }`}),r=e.cars.map(e=>{let t=new Yt;e.cabin.add(t);for(let r of e.outside.children)if(r.name===`wind`||r.name===`pane`){let e=Mp(t,r.geometry,n,0,0,0,!1);e.renderOrder=12}return t.visible=!1,t});return()=>r.forEach((n,r)=>n.visible=e.cars[r].inside&&t.rain.value>.05)}function Yp(e,t){let n=matchMedia(`(pointer:coarse)`).matches?2350:5400,r=new Ao,i=new oa(1,1);r.index=i.index,r.setAttribute(`position`,i.attributes.position);let a=Float32Array.from({length:n*4},K);r.setAttribute(`seed`,new fi(a,4)),r.instanceCount=n;let o=new Jr(r,new _a({uniforms:t,depthWrite:!1,transparent:!0,toneMapped:!1,vertexShader:`
   attribute vec4 seed;
   uniform float moment,rain,wind;
   varying float alpha;
   void main(){
    float speed=11.+seed.w*6.;
    float height=mod(seed.z*18.-moment*speed,18.);
    vec3 world=vec3(mod(seed.x*44.+moment*wind*3.1,44.)-22.,height,seed.y*44.-22.);
    vec4 mv=viewMatrix*vec4(world,1.);
    float len=length(mv.xyz);
    float sc=clamp(len/16.,.29,1.67);
    vec2 slope=(mat3(viewMatrix)*vec3(wind*.196,-1.,.024)).xy;
    vec2 side=normalize(vec2(slope.y,-slope.x));
    mv.xy+=position.x*side*.021*sc+slope*position.y*(.27+.344*seed.w)*min(sc,1.);
    alpha=(.12+.35*seed.w)*rain*smoothstep(1.66,4.,len)*smoothstep(.0,.84,height)*(1.-abs(position.y)*.55);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`varying float alpha;void main(){gl_FragColor=vec4(.802,.904,1.,alpha);}`,side:2,forceSinglePass:!0}));e.scene.add(o),o.frustumCulled=!1,o.renderOrder=8;let s=Jp(e,t);return()=>{s(),o.visible=t.rain.value>.025,r.instanceCount=Math.floor(n*Math.sqrt(t.rain.value))}}let Xp=V,Zp=U,Qp=[{name:`晴日下午`,time:`16:17`,icon:`sun`,sun:0xffeccb,sky:0xfff1ca,fill:0xd7e9ff,az:-1.86,h:.759,power:4.51,bounce:.61,env:.828,exp:1.17,skyEV:1.54,fog:0xcbdeec,density:.0088,cloud:.07,night:0,wet:0,rain:0,wind:.21},{name:`流云`,time:`16:42`,icon:`cloud`,sun:0xffebb8,sky:0xf9f1e3,fill:0xdbeaff,az:-1.75,h:.671,power:3.96,bounce:.73,env:.79,exp:1.15,skyEV:1.29,fog:0xc7d9e8,density:.011,cloud:.44,night:0,wet:0,rain:0,wind:.42},{name:`风起`,time:`17:05`,icon:`cloud`,sun:0xffedd0,sky:0xc6d7e1,fill:0xdbedff,az:-1.58,h:.564,power:2.41,bounce:.84,env:.79,exp:1.21,skyEV:1.15,fog:0xc0d1df,density:.014,cloud:.77,night:.08,wet:.045,rain:0,wind:.88},{name:`太阳雨`,time:`17:24`,icon:`rain`,sun:0xffd697,sky:0xfed8a4,fill:0xc2e2fc,az:-1.42,h:.46,power:3.18,bounce:.85,env:.733,exp:1.15,skyEV:1.32,fog:0xf1ddc5,density:.015,cloud:.57,night:.09,wet:.76,rain:.49,wind:.48},{name:`金色斜阳`,time:`17:53`,icon:`sun`,sun:0xffb36c,sky:0xffae65,fill:0xbcd2f1,az:-1.23,h:.343,power:4.6,bounce:.74,env:.635,exp:1.14,skyEV:.966,fog:0xf3c295,density:.013,cloud:.19,night:.16,wet:.54,rain:0,wind:.28},{name:`骤雨`,time:`18:16`,icon:`rain`,sun:0xb6cbea,sky:7573415,fill:0xaecaea,az:-1.13,h:.325,power:.64,bounce:1.01,env:.48,exp:1.18,skyEV:.742,fog:8560303,density:.0187,cloud:.986,night:.56,wet:1,rain:1,wind:1.28},{name:`蓝调暮色`,time:`18:47`,icon:`moon`,sun:0xadc6ff,sky:0xef9479,fill:8300775,az:-1.019,h:.244,power:.86,bounce:.49,env:.31,exp:1.16,skyEV:.415,fog:6453922,density:.0128,cloud:.28,night:.98,wet:.79,rain:0,wind:.43},{name:`城市夜幕`,time:`21:08`,icon:`moon`,sun:9813759,sky:3233415,fill:7838942,az:-.68,h:.574,power:.78,bounce:.531,env:.322,exp:1.36,skyEV:.238,fog:3363708,density:.0134,cloud:.38,night:1,wet:.31,rain:0,wind:.214},{name:`凌晨冷雨`,time:`04:39`,icon:`rain`,sun:9811693,sky:5464719,fill:8823775,az:1.83,h:.313,power:.615,bounce:.659,env:.376,exp:1.237,skyEV:.365,fog:5335181,density:.0174,cloud:.864,night:.926,wet:1,rain:.762,wind:1.13},{name:`破晓`,time:`05:46`,icon:`sun`,sun:0xffbf85,sky:0xffb276,fill:0xabccff,az:1.9,h:.343,power:3.87,bounce:.74,env:.7,exp:1.192,skyEV:1.23,fog:0xffcfad,density:.011,cloud:.29,night:.46,wet:.32,rain:0,wind:.29}];function $p(e,t,n){let r=new _a({uniforms:{...n,pano:{value:e.hdri},mist:{value:t}},depthTest:!1,depthWrite:!1,side:1,vertexShader:`varying vec3 ray;
   void main(){ray=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,fragmentShader:`
   uniform sampler2D pano,mist;
   uniform float moment,cloud,night,skyEV;
   uniform vec3 sunRay,horizon;
   varying vec3 ray;
   void main(){
    vec3 r=normalize(ray);
    vec2 uv=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31830989+.5);
    vec3 sampleColor=texture2D(pano,uv).rgb;
    float skylight=smoothstep(.4,1.64,max(sampleColor.r,sampleColor.b));
    vec3 photo=min(sampleColor,vec3(3.))*mix(vec3(.84),vec3(.225,.361,.557),skylight);
    photo*=mix(vec3(.74,.85,1.12),vec3(1.12,1.03,.92),smoothstep(.37,1.,dot(r,sunRay)));
    float towards=max(0.,dot(r,sunRay));
    vec2 q=r.xz*.105/(.14+max(0.,r.y))+vec2(moment*.00185,.024);
    float haze=exp(-4.*max(r.y,0.));
    float n=.67*texture2D(mist,q).r+.33*texture2D(mist,2.43*q+.117).b;
    float cover=smoothstep(.73-cloud*.49,.865-cloud*.41,n);
    vec3 storm=mix(vec3(.25,.335,.417),vec3(.95,.985,1.),n*.95+.4*haze);
    vec3 sky=mix(photo,storm,clamp(cloud*.46+cover*.66,0.,1.)*mix(.12,1.,skylight));
    sky*=mix(vec3(1.),vec3(.123,.215,.57),night);
    sky=mix(sky,horizon*.78,haze*(.17+.6*towards));
    float pierce=(.1+.9*pow(1.-cloud,2.))*(1.-.84*cover);
    sky+=horizon*(8.*pow(towards,1720.)+1.31*pow(towards,12.))*pierce;
    sky+=horizon*15.*smoothstep(.999912,.999977,towards)*pierce;
    gl_FragColor=vec4(max(sky,vec3(.001))*skyEV,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`});e.scene.background=null;let i=new Jr(new ca(65,40,18),r);i.renderOrder=-999,i.frustumCulled=!1,e.scene.add(i)}function em(e,t){let{renderer:n,scene:r,sun:i,skyFill:a}=e,o=Kp(),s={},c=[`sun`,`fill`,`sky`,`fog`],l=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,c.includes(e)?new Zp(t):t])),u=[`moment`,`rain`,`wet`,`wind`,`night`,`cloud`,`skyEV`];for(let e of u)s[e]={value:0};s.horizon={value:new Zp},s.sunRay={value:new Xp},$p(e,o,s);let d=qp(e,o,s),f=Yp(e,s),p=l(Qp[0]),m=l(Qp[0]),h=l(Qp[0]),g=1,_=0,v=-1,y=null,b=/* @__PURE__ */ new Map;for(let t of e.cars)for(let e of t.outside.children)e.material&&[`paint`,`roof`,`pane`,`wind`,`lamp`,`metal`,`trimBright`,`accent`].includes(e.name)&&!b.has(e.material)&&b.set(e.material,{rough:e.material.roughness,power:e.name===`paint`?.78:1.02,name:e.name});let x=e.weather={get wind(){return m.wind},get shadow(){return .57*G(m.power*.23,.12,1)},get night(){return m.night},get rain(){return m.rain},get current(){return _},get locked(){return y},get info(){return Qp[y??t.wave-1]},get state(){return m},set(e,n=!1){y=e===null?null:G(e|0,0,Qp.length-1),S(y??t.wave-1,n)},update(o,l){if(y===null&&_!==t.wave-1&&S(t.wave-1,!1),g<1){g=Math.min(1,g+l*.429);let e=g*g*(3-2*g);for(let t of Object.keys(h))c.includes(t)?m[t].lerpColors(p[t],h[t],e):typeof h[t]==`number`&&(m[t]=p[t]+(h[t]-p[t])*e);(o-v>.14||g===1)&&(n.shadowMap.needsUpdate=!0,v=o)}for(let e of u)s[e].value=e===`moment`?o:m[e];let{h:d,az:x}=m;i.position.set(Math.sin(x)*Math.cos(d),Math.sin(d),Math.cos(x)*Math.cos(d)).multiplyScalar(34),s.sunRay.value.copy(i.position).normalize(),s.horizon.value.copy(m.sky),i.color.copy(m.sun),i.intensity=m.power*(1-m.cloud*.054*(1+Math.sin(o*.336))),i.shadow.radius=1.57+m.cloud*1.88,a.color.copy(m.fill),a.groundColor.setHex(0xa29279).lerp(m.fill,.22),a.intensity=m.bounce,r.environmentIntensity=m.env*.58,n.toneMappingExposure=m.exp,r.fog.color.copy(m.fog),r.fog.density=m.density,e.city?.update(m,i),e.facilities?.light(m.night),e.bakeProbe(m.night);for(let[e,t]of b)e.roughness=t.rough*(1-.37*m.wet),e.envMapIntensity=t.power*(.89*m.env/.774+.26*m.night)*(1+.077*m.wet),t.name===`paint`&&(e.clearcoatRoughness=.141-.049*m.wet);e.ground.pavement.roughness=.91-.51*m.wet,e.ground.pavement.color.setScalar(1.058-m.wet*.19),e.ground.paint.color.setHex(0xcfcec6).multiplyScalar(1-.16*m.wet),e.trees[0]?.foliage.userData.gust?.value.set(o,m.wind),f(),t.skyClock=Qp[_].time},reflect(e){d.update(e)},refresh(){v=-10,n.shadowMap.needsUpdate=!0}};function S(e,t){_=e,p=Object.fromEntries(Object.entries(m).map(([e,t])=>[e,t?.isColor?t.clone():t])),h=l(Qp[e]),Math.abs(p.az-h.az)>Math.PI&&(p.az+=Math.sign(h.az-p.az)*2*Math.PI),t?(m=l(Qp[e]),g=1):g=0,x.refresh()}return x.update(0,0),x}let tm=e=>document.getElementById(e),nm=e=>(`0`+e).slice(-2),rm=e=>e.toLocaleString(`en-US`);function im(e,r,i,a,o,s){let l=e.last,u=tm(`dialog`),d=e.phase===`won`,f=l.wave-1,p=s.info,m=l.points+l.rewards,h=t?d?[[`Kills`,e.kills],[`Manual`,e.manualKills],[`Best streak`,e.bestChain],[`Stars`,e.medals+` / 30`]]:[[`Kills`,l.kills],[`Best streak`,l.chain],[`Hull`,e.hp+` / 100`],[`Parts`,`+`+(l.loot+l.bonus)]]:d?[[`累计击毁`,e.kills+` 架`],[`手动击毁`,e.manualKills+` 架`],[`最高连击`,e.bestChain],[`累计星章`,e.medals+` / 30`]]:[[`击毁敌机`,l.kills+` 架`],[`最高连击`,l.chain],[`本车耐久`,e.hp+` / 100`],[`获得零件`,`+`+(l.loot+l.bonus)]],g=[[!0,n(`清除全部敌机`,`All hostiles down`)],[l.perfect,n(`本车无损`,`P17 intact`)],[l.mission,c(nf[f][0])]],_=(e,t)=>`<i class="`+(e?`lit`:``)+`" style="--i:`+t+`">`+np(`star`)+`</i>`;u.innerHTML=`<div class="triumph"><div class="medals">`+g.map(([e],t)=>_(e,t)).join(``)+`</div><div class="eyebrow"><span class="series">ANCHOR　17　/　</span>`+(d?n(`终章回传`,`FINAL REPORT`):n(`第 `+nm(l.wave)+` 波`,`Wave `+nm(l.wave))+` · `+c(tf[f][0]))+`</div><h2 id="modalTitle">`+(d?n(`十波全胜`,`Lot secured`):n(`防守成功`,`Wave clear`))+`</h2><strong id="reward" aria-label="`+(d?e.score:m)+n(` 分`,` points`)+`">`+(d?``:`+`)+rm(d?e.score:m)+`</strong><small>`+(d?n(`战役总积分　·　本车耐久 `,`Total score · Hull `)+e.hp:n(`击毁 `,`Kills `)+rm(l.rewards)+n(`　+　奖励 `,` + Bonus `)+l.points+`<span class="sum"><span> · </span>`+n(`总分 `,`Total `)+rm(e.score)+`</span>`)+`</small></div><div class="results"><div class="metrics">`+h.map(([e,t])=>`<div><small>`+e+`</small><b>`+t+`</b></div>`).join(``)+`</div><div class="challenges">`+g.map(([e,t])=>`<span class="`+(e?`met`:``)+`">`+np(`star`)+t+`</span>`).join(``)+`</div>`+(d?`<p class="ending">`+n(`“时间对上了。十七号位，现在可以熄灯了。”<br>十波信号全部消失，车里的时钟终于跳到 16:17:02.`,`“Clocks synced. Seventeen, you can kill the lights.”<br>Ten waves down. The dashboard ticks over to 16:17:02.`)+`</p>`:`<div class="forecast"><strong>`+np(p.icon)+n(`下一波　`,`Next · `)+c(tf[e.wave-1][0])+`</strong><small>`+p.time+` · `+c(p.name)+`　`+tf[e.wave-1][3]+n(` 架`,` incoming`)+`</small><p>`+c(tf[e.wave-1][2])+`</p></div>`)+`<div class="row"><button class="pill" id="second">`+(d?n(`关卡记录`,`Waves`):n(`重打本波`,`Retry`))+`</button><button class="pill ranksLink" id="reportRanks" aria-label="`+n(`排行榜`,`Leaderboard`)+`">`+np(`trophy`)+`<span>`+n(`前十名`,`Top 10`)+`</span></button><button class="primary" id="ok">`+(d?n(`再守一次`,`Play again`):n(`布防第 `+e.wave+` 波`,`Plan wave `+e.wave))+np(`forward`)+`</button></div></div>`,tm(`second`).onclick=()=>d?a(`stages`):o(i.points[f]),tm(`ok`).onclick=()=>d?o():a(null),tm(`ok`).focus({preventScroll:!0}),r.countUp={target:d?e.score:m,prefix:d?``:`+`,node:tm(`reward`),time:0}}function am(e,t){let n=e.countUp;if(!n)return;n.time+=t;let r=e.manualClock&&!e.capturing||matchMedia(`(prefers-reduced-motion:reduce)`).matches?1:Math.min(1,n.time/1.15);n.node.textContent=n.prefix+rm(Math.round(n.target*(1-(1-r)**3))),r===1&&(e.countUp=null)}async function om(){try{if(document.fullscreenElement||document.webkitFullscreenElement)document.exitFullscreen?await document.exitFullscreen():await document.webkitExitFullscreen?.();else{let e=document.documentElement;if(e.requestFullscreen)await e.requestFullscreen();else if(e.webkitRequestFullscreen)await e.webkitRequestFullscreen();else throw Error(`unsupported`);if(matchMedia(`(pointer:coarse)`).matches)try{await screen.orientation?.lock?.(`landscape`)}catch{}}return!0}catch{return!1}}function sm(e,r,i,a,o,s){let l=tm(`dialog`),u=(e,t)=>`<label for="opt-`+e+`">`+t+`<input type="range" step="1" min="0" max="100" value="`+Math.round(wf[e]*100)+`" id="opt-`+e+`"><output>`+Math.round(wf[e]*100)+`</output></label>`,d=i.radio.options;l.innerHTML=`<div id="conditions"><div class="eyebrow">ANCHOR　17　 / 　`+n(`实景`,`WORLD`)+`</div><h2 id="modalTitle">`+n(`天气与时间`,`Time & weather`)+`</h2><p>`+n(`可固定当前环境，或跟随十波战斗自动切换。`,`Choose one sky or follow the ten waves.`)+`</p><div id="weatherGrid">`+Qp.map((e,t)=>`<button data-sky="`+t+`">`+np(e.icon)+`<span>`+c(e.name)+`<small>`+e.time+`</small></span></button>`).join(``)+`</div><button id="automatic" class="pill">`+np(`layers`)+n(`跟随关卡 · `,`Follow waves · `)+c(Qp[r.wave-1].name)+`</button></div><div id="options"><div class="row"><h3 class="grow">`+n(`设置`,`Settings`)+`</h3><button class="pill" id="switchLang" lang="`+n(`en`,`zh-CN`)+`">`+n(`English`,`中文`)+`</button><button class="round" id="master" aria-label="`+n(`总音量开关`,`Toggle sound`)+`"></button></div>`+u(`music`,n(`音乐`,`Music`))+u(`effects`,n(`音效`,`Effects`))+u(`ambient`,n(`环境`,`Ambient`))+u(`voice`,n(`电台`,`Voices`))+`<div class="channel row"><button class="pill" id="chatter"></button><button class="pill" id="captions"></button></div><div class="row"><button class="pill" id="shake"></button><button class="pill" id="fullscreen">`+np(`expand`)+(document.fullscreenElement||document.webkitFullscreenElement?n(`退出全屏`,`Exit full`):n(`全屏`,`Full screen`))+`</button></div><div id="quality" role="group" aria-label="`+n(`画面精度`,`Graphics`)+`">`+(t?[`Auto`,`Ultra`,`Eco`]:[`自适应`,`超清`,`省电`]).map((e,t)=>`<button data-quality="`+t+`">`+e+`</button>`).join(``)+`</div><p id="orient">`+n(`电台使用英语，字幕跟随界面语言。P33 仅发送文字。`,`English voices. Captions follow the interface. P33 sends text only.`)+`</p><div class="row"><button id="ok" class="primary">`+n(`返回游戏`,`Back to game`)+`</button></div></div>`,tm(`switchLang`).onclick=i.switchLanguage,tm(`chatter`).onclick=()=>{i.radio.configure({mode:(d.mode+1)%3}),f()},tm(`captions`).onclick=()=>{i.radio.configure({captions:!d.captions}),f()};let f=()=>{tm(`chatter`).textContent=(t?[`Radio off`,`Full radio`,`Alerts only`]:[`电台关闭`,`全部通话`,`仅预警`])[d.mode],tm(`captions`).textContent=n(`字幕 `,`Captions `)+(d.captions?n(`开`,`on`):n(`关`,`off`)),tm(`captions`).setAttribute(`aria-pressed`,String(d.captions));for(let t of l.querySelectorAll(`[data-sky]`))t.setAttribute(`aria-pressed`,Number(t.dataset.sky)===e.weather.locked);tm(`automatic`).setAttribute(`aria-pressed`,e.weather.locked===null);for(let e of l.querySelectorAll(`[data-quality]`))e.setAttribute(`aria-pressed`,Number(e.dataset.quality)===i.quality);tm(`shake`).textContent=n(`镜头震动 `,`Shake `)+(a.motion?n(`开`,`on`):n(`关`,`off`)),tm(`master`).innerHTML=np(wf.on?`sound`:`mute`),tm(`audio`).innerHTML=np(wf.on?`sound`:`mute`),s()};for(let e of[`music`,`effects`,`ambient`,`voice`]){let t=tm(`opt-`+e);t.oninput=()=>{Ff(e,Number(t.value)/100),t.nextElementSibling.value=t.value,!wf.on&&Number(t.value)>0&&(If(),f())}}for(let e of l.querySelectorAll(`[data-quality]`))e.onclick=()=>{i.setQuality(+e.dataset.quality),f()};tm(`master`).onclick=()=>{If(),f()},tm(`shake`).onclick=()=>{a.motion=!a.motion;try{localStorage.setItem(`anchor17.motion`,String(a.motion))}catch{}f()};let p=t=>{e.weather.set(t),f(),o(null)};for(let e of l.querySelectorAll(`[data-sky]`))e.onclick=()=>p(Number(e.dataset.sky));tm(`automatic`).onclick=()=>p(null),tm(`fullscreen`).onclick=async()=>{await om()?o(null):tm(`orient`).textContent=n(`当前浏览器未开放全屏。把设备横放即可继续游戏。`,`Fullscreen unavailable. Rotate to landscape to play.`)},tm(`ok`).onclick=()=>o(null),f()}let cm=`anchor17.chapter.v3`,lm=`anchor17.medals.v3`,um=[`空车亮灯`,`反光`,`树梢之上`,`夜间巡卫`,`借来的一秒`],dm=[[`16:17:00`,`停车场里的时钟一起停了。只有 P17 多走了一秒。先守住红车，看看是谁追着那一秒过来。`],[`16:17:01`,`第二次来电来自对面一辆空车。对方说，先别管我，右边还有一队。`],[`16:17:01`,`车窗比人眼先看见疾翼。把霜锁炮装在车道边，它能让整群敌机慢下来。`],[`16:17:01`,`银车的后视镜里有一块不动的黑影。它在替后面的探机挡火。点选甲卫，让周围车辆集火。`],[`16:17:01`,`树梢被压出一道缺口。它们正越过最后一排，从两个新方向往下扑。`],[`16:17:01`,`我们把武器留给同一辆车，结果另一条路空了出来。你还能借那辆车的应急发射器。`],[`16:17:01`,`每一辆车都收到同一条短信，发信人是明天的你。远处有重物落地。那些橙色光圈里，连空气都静止了。`],[`16:17:01`,`楼群的灯一层层熄灭，车阵却自己亮了起来。青蓝机兵排成两列，沿着车灯找过来。`],[`16:17:01`,`最后的零件扣上，车门张开，轮毂升到了肩头。把巡卫架到两条车道的交会处，挡住下一轮炮击。`],[`16:17:01`,`母机靠近时会把时间拉回原点。守住十七号，清除最后的护卫，把这一秒还回去。`]];function fm(e){let{wave:t,hp:n,coins:r,kills:i,fusions:a,manualKills:o,shots:s,time:c,score:l,medals:u,bestChain:d}=e;return{wave:t,hp:n,coins:r,kills:i,fusions:a,manualKills:o,shots:s,time:c,score:l,medals:u,bestChain:d,rounds:e.rounds.slice(0,t-1),cars:e.cars.map(({kind:e,level:t,cost:n,mech:r})=>[e,t,n,!!r])}}function pm(e){let t=e=>Number.isInteger(e)&&e>=0&&e<1e6;return!e||!t(e.wave)||e.wave<1||e.wave>tf.length||!t(e.hp)||e.hp<1||e.hp>100||!Number.isFinite(e.time)||e.time<0||![e.coins,e.kills,e.manualKills,e.fusions,e.shots].every(t)||![e.score??0,e.medals??0,e.bestChain??0].every(t)||e.kills!==tf.slice(0,e.wave-1).reduce((e,t)=>e+t[3],0)?!1:Array.isArray(e.cars)&&e.cars.length===17&&e.cars.every(e=>Array.isArray(e)&&t(e[1])&&e[1]<=Zd&&t(e[2])&&(e[3]===void 0||typeof e[3]==`boolean`)&&(e[1]===0?e[0]===-1&&e[2]===0:t(e[0])&&e[0]<Jd.length))}function mm(e,t){if(!pm(t))return!1;let{cars:n}=t;e.reset();for(let n of[`wave`,`hp`,`coins`,`kills`,`fusions`,`manualKills`,`shots`,`time`,`score`,`medals`,`bestChain`])e[n]=t[n]??0;return e.serial=e.kills,e.rounds=Array.isArray(t.rounds)?t.rounds.slice(0,e.wave-1):[],e.cars.forEach((t,r)=>{[t.kind,t.level,t.cost]=n[r],t.mech=t.level===Zd&&(n[r][3]??!0),t.hull=t===e.hero?e.hp:100}),e.prepare(),!0}function hm(e){let t=[fm(e)],n=[],r=!0;try{let e=localStorage.getItem(lm),r=e?JSON.parse(e):JSON.parse(localStorage.getItem(`anchor17.medals.v2`)||`[]`).slice(0,7);if(Array.isArray(r))for(let e=0;e<tf.length;e++){let t=r[e];Array.isArray(t)&&t[0]>=1&&t[0]<=3&&Number.isInteger(t[0])&&Number.isInteger(t[1])&&t[1]>0&&(n[e]=t)}let i=JSON.parse(localStorage.getItem(cm)||localStorage.getItem(`anchor17.chapter.v1`)||`[]`);if(Array.isArray(i))for(let e=1;e<tf.length;e++)pm(i[e])&&i[e].wave===e+1&&(t[e]=i[e])}catch{r=!1}return{points:t,records:n,record(){let t=e.last;if(!t)return;let i=t.wave-1,[a,o]=n[i]||[0,0];n[i]=[Math.max(a,t.medals),Math.max(o,t.points+t.rewards)];try{localStorage.setItem(lm,JSON.stringify(n))}catch{r=!1}},get stored(){return r},save(){if(e.phase===`prep`){t[e.wave-1]=fm(e);try{localStorage.setItem(cm,JSON.stringify(t))}catch{r=!1}}}}}let gm=/* @__PURE__ */ new Map;function _m(e=`lamp`){if(gm.has(e))return gm.get(e);let t=/* @__PURE__ */ new Uint8Array(65536);for(let n=0;n<16384;n++){let r=(n/128|0)/128,i=n%128/128*2-1,a=Math.hypot(i,r*2-1),o=(1-G(a,0,1))**2;e===`beam`?o=Math.exp(-5*(i/(.42+r*1.38))**2)*Math.sin(r*Math.PI)**.779*(1.747-r*1.193)*G((1-r)*10,0,1):e===`lamp`?o=o*.42+Math.max(0,1-a)**5*.86:e===`pool`&&(o=Math.max(0,1-a**1.7)**2.73),t.set([255,255,255,Math.round(G(o,0,1)*255)],n*4)}let n=new ci(t,128,128);return n.magFilter=_,n.minFilter=y,n.needsUpdate=!0,gm.set(e,n),n}let vm={transparent:!0,blending:2,depthWrite:!1,toneMapped:!1};function ym(e,t,n,r,i,a,o){let s=new kr(new hr({...vm,color:o,map:_m()}));return e.add(s),s.position.set(t,n,r),s.scale.set(i,a,1),s.renderOrder=3,s}function bm(e,t,n,r,i,a,o,s=!1){let c=Fp(e,new Ir({...vm,color:o,map:_m(s?`beam`:`pool`)}),t,n,r,i,a);return c.renderOrder=-1,c}function xm(e,t){let n=e.cars.map(t=>{let n=Ip(e.scene,t.data.x,0,t.data.z);n.rotation.y=t.data.yaw,n.userData.noProbe=!0;let r=[],{length:i,head:a,tail:o}=t.body;for(let e of[-1,1]){let t=bm(n,e*.903,.036,-i*.5-2.79,3.53,5.74,0xb7deff,!0);t.rotation.z=e*.073;let s=bm(n,e*o[0],.034,i*.5+.613,1.72,2.67,0xff2914),c=ym(n,e*a[0],a[1],a[2]-.139,1.326,.709,0xc4edff),l=ym(n,e*o[0],o[1],o[2]+.089,1.014,.558,0xff1709),u=ym(n,e*(a[0]+.084),a[1]+.025,a[2]-.152,1.34,.83,0xff9e11),d=ym(n,e*(o[0]+.034),o[1]+.084,o[2]+.15,1.17,.871,0xff8106);r.push({front:c,rear:l,low:t,red:s,turn:u,back:d})}return{node:n,set:r,car:t}});return(r,i)=>{let a=G((e.weather.night-.168)*2.632,0,1),o=e.weather.state.wet;for(let{node:s,set:c,car:l}of n){let n=l.data,u=l.collision.alarm,d=n.offline<=0&&!!(n.level||n===t.hero||n===t.pilot||n===i),f=d?a:0,p=u>0&&u*3.76%1>.35,m=(e.camera.position.z-n.z)*(n.z<0?1:-1),h=G((m-1.67)*1.055,0,1),g=G((-m-1.79)*1.075,0,1),_=r*.27-n.x*.075+n.z*.061,v=!t.active&&!d?.34*Math.max(0,Math.cos(_*6.283))**26:0,y=n.mech||l.mech?.t>.035;if(l.led&&(l.led.emissiveIntensity=p?3.1:d?.35+f*4.31:.014),l.red&&(l.red.emissiveIntensity=p?7:d?.52+f*7.97:.055),s.visible=!y&&(f>.015||p||v>.018),s.visible)for(let{front:e,rear:t,low:n,red:r,turn:i,back:a}of c)e.visible=h>.02,t.visible=g>.02,e.material.opacity=(f*1.336+v)*h,n.visible=r.visible=f>.02||p,n.material.opacity=f*(.276+.109*o),r.material.opacity=(p?.53:.311*f)*(1+o*.67),t.material.opacity=f*1.675*g,i.visible=p&&h>.07,a.visible=p&&g>.07,i.material.opacity=a.material.opacity=1.8}}}let Sm=V;function Cm(e,t,n){let r=e.attributes.normal,i=e.attributes.position,a=e.index,o=[],s=[],c=t?.395:.337,l=t?-.51:-.6;for(let e=0;e<a.count;e+=3){let t=[a.getX(e),a.getX(e+1),a.getX(e+2)];if(t.every(e=>i.getX(e)*n>.8&&i.getY(e)>.838&&i.getY(e)<1.065&&Math.abs(i.getZ(e)-l)<.105&&r.getZ(e)>.74&&Math.abs(r.getX(e)+n*c)<.185))for(let e of t)o.push(i.getX(e),i.getY(e),i.getZ(e)+.0024)}if(o.length<6)return null;let u=new ir;u.setAttribute(`position`,new Kn(o,3)),u.computeBoundingBox();let d=u.boundingBox;for(let e=0;e<o.length;e+=3)s.push(1-(o[e]-d.min.x)/(d.max.x-d.min.x),(o[e+1]-d.min.y)/(d.max.y-d.min.y));return u.setAttribute(`uv`,new Kn(s,2)),u}function wm(e){let t=e.scene,n=e.renderer,r=[-1,1].map(t=>{let r=new vt(312,176,{type:n.extensions.has(`EXT_color_buffer_float`)?w:b,depthBuffer:!0}),i=new Ir({map:r.texture,color:0xd8e1e9,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),a=new xo(32,312/176,.05,100),o=Wd.map(({id:n,mirror:r})=>{if(!r)return Cm(e.cars.find(e=>e.data.model===n).outside.getObjectByName(`metal`).geometry,n,t);let[i,a,o]=r,s=new oa(.214,.11);for(let e=0;e<4;e++)s.attributes.uv.setX(e,1-s.attributes.uv.getX(e));return s.rotateY(-t*.33),s.translate((i-.029)*t,a-.003,o+.085),s.computeBoundingBox(),s});return{cam:a,rt:r,geos:o,surface:new Jr(o.find(Boolean)||new ir,i),side:t,stamp:-1}}),i=null;function a(a,o){if(a!==i){for(let e of r){let{surface:t,geos:n}=e;t.removeFromParent(),e.stamp=-1,a&&n[a.model]&&(t.geometry=n[a.model],a.view.parent.add(t))}i=a}if(a){for(let e of r)e.surface.visible=!1;for(let i of r){let{geos:r,cam:s,rt:c,side:l}=i;if(!r[a.model]||o-i.stamp<.083)continue;let u=a.view.parent.localToWorld(r[a.model].boundingBox.getCenter(new Sm)),d=u.clone().project(e.camera);if(Math.abs(d.x)>1.35||Math.abs(d.y)>1.4||d.z>1)continue;s.position.copy(u);let f=a.view.parent.localToWorld(new Sm(l*2.84,.75,6.25));s.lookAt(f),s.updateMatrixWorld();let p=n.getRenderTarget();n.setRenderTarget(c),n.render(t,s),n.setRenderTarget(p),i.stamp=o}for(let e of r)e.surface.visible=e.stamp>=0}}return{draw:a,eyes:r}}let q=3159873,J=8622233,Y=1317155,Tm=0xd0dce1,Em=0xf1ae45,Dm=/* @__PURE__ */ new Map,Om=new V(0,1,0),km=V,Am=new ya({vertexColors:!0,roughness:.36,metalness:.5});Am.onBeforeCompile=e=>{e.vertexShader=`attribute vec2 enamel;varying vec2 vFinish;
`+e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vFinish=enamel;`),e.fragmentShader=`varying vec2 vFinish;
`+e.fragmentShader.replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor=vFinish.y;roughnessFactor=.45-.186*vFinish.y;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance+=vColor.rgb*vFinish.x;`)};function jm(e,t,n,r,i,a,o=!1){let s=Dm.get(t);if(!s){let e=[],n=[],r=[],i=[],o=[],p=new U;function c(t,a,s,c,l,u,d,f,m=0,h=.5){let g=u?.isQuaternion?u:new Qe().setFromEuler(new jt(u||0,d||0,f||0,`YXZ`)),_=a.attributes.position,v=a.attributes.normal,y=a.index,b=new km,x=e.length/3;p.setHex(t);for(let t=0;t<_.count;t++){b.fromBufferAttribute(_,t).applyQuaternion(g),e.push(b.x+s,b.y+c,b.z+l),b.fromBufferAttribute(v,t).applyQuaternion(g),n.push(b.x,b.y,b.z);let a=m>.4?1:.86+.14*b.y;r.push(p.r*a,p.g*a,p.b*a),i.push(m,h),y||o.push(x+t)}if(y)for(let e=0;e<y.count;e++)o.push(x+y.getX(e));a.dispose()}function l(e,t,n,r,i,a,o,s=0,l=0,u=0,d=0,f=0,p=.55){c(e,s?new Ep(i,a,o,1,s):new $i(i,a,o),t,n,r,l,u,d,f,p)}function u(e,t,n,r,i,a,o=`z`,s=0,l=14,u=1){c(e,new ta(i*u,i,a,l),t,n,r,o===`z`?-Math.PI/2:0,0,o===`x`?Math.PI/2:0,s,.68)}function d(e,t,n,r,i=r,a=0,o=9){let s=new km(...t),l=new km(...n),u=l.clone().sub(s),d=u.length(),f=s.lerp(l,.5);c(e,new ta(i,r,d,o),f.x,f.y,f.z,new Qe().setFromUnitVectors(Om,u.normalize()),0,0,a,.63)}function f(e,t,n,r,i,a,o,s=.72,l=0,u=0,d=0,f=0,p=.16){let m=new Ep(i,a,o,1,Math.min(i,a,o)*.229),h=m.attributes.position;for(let e=0;e<h.count;e++){let t=h.getY(e)/a+.5;h.setX(e,h.getX(e)*(s+(1-s)*t)),h.setZ(e,h.getZ(e)*(.78+.22*t)+l*(1-t))}m.computeVertexNormals(),c(e,m,t,n,r,u,d,f,p,.395)}a({slab:l,plate:f,link:d,disk:u,add:c}),s=new ir,s.setIndex(o);for(let[t,a,o]of[[`position`,e,3],[`normal`,n,3],[`color`,r,3],[`enamel`,i,2]])s.setAttribute(t,new Kn(a,o));if(!e.every(Number.isFinite))throw Error(`Bad vertices in `+t+` at `+e.findIndex(e=>!Number.isFinite(e)));s.computeBoundingSphere(),Dm.set(t,s)}let p=new Jr(s,Am);return p.name=t,p.position.set(n,r,i),p.castShadow=o,p.receiveShadow=!0,e.add(p),p}let Mm=V,Nm=Math.PI,Pm=[-1,1],Fm=new Mm(0,1,0);function Im(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`);n.fillStyle=`#f9f9e9`,n.fillRect(0,0,256,256),n.fillStyle=e?`#144e45`:`#1960a7`,n.fillRect(9,9,238,238),n.fillStyle=`white`,n.textAlign=`center`,e?(n.font=`bold 96px Helvetica`,n.fillText(`17`,128,115),e===2&&(n.translate(256,0),n.scale(-1,1)),n.fillRect(61,161,131,20),n.beginPath(),n.moveTo(129,129),n.lineTo(207,171),n.lineTo(129,213),n.closePath(),n.fill()):(n.font=`bold 216px Helvetica`,n.fillText(`P`,128,211));let r=new Yi(t);return r.colorSpace=ue,r.anisotropy=4,jp(0xffffff,.072,.41,{map:r,emissiveMap:r,emissive:0xffffff,emissiveIntensity:0})}function Lm(e){let t=Ip(e.scene),n=[],r=[Im(0),Im(1),Im(2)];t.name=`街道设施`;let i=6385014,a=0xfcc455,o=new oa(.663,.661),s=new $i(.805,.035,.192);function c(e,c,l,u=0){let d=e===`bin`,f=e===`lamp`,p=new Mm(c,d?.527:.029,l),m=Ip(t,c,p.y,l),h=zp(t,c,.021,l,d?1.73:1.16,d?1.57:1.16,d?.81:.63);h.renderOrder=-2;let g={kind:e,initial:p,can:d,lamp:f,root:m,anchor:h,variant:u,age:0,velocity:new Mm,axis:new Mm,fall:new Qe,rotated:new Mm,tilt:0,burn:0,spin:0,damage:0,impulse:null,down:!1,speed:0,ageFX:0};if(n.push(g),d){let e=u===0?1594458:2649479;jm(m,`can`+u,0,0,0,({disk:t,slab:n,link:r,plate:a})=>{t(Y,0,-.46,0,.303,.112,`y`,0,24),t(e,0,-.052,0,.337,.842,`y`,.05,24,.953),t(q,0,.318,0,.356,.113,`y`,0,24),t(e,0,.364,0,.346,.107,`y`,0,24,.957);for(let e=0;e<16;e++){let t=e*Nm/8,a=Math.sin(t),o=Math.cos(t);r(e%4?i:J,[.322*a,-.391,.322*o],[a*.333,.211,o*.333],.014,.014,0,6),e%2==0&&n(Em,.329*a,.318,.329*o,.075,.044,.077,0,0,t)}t(Y,0,.422,0,.273,.028,`y`,0,24);for(let t of Pm)n(Tm,0,.095,.329*t,.204,.116,.025,.009),n(e,0,.098,.346*t,.127,.048,.013),n(q,t*.285,.463,0,.051,.201,.103,.019);a(i,0,.553,0,.693,.111,.362,1.11,.003,.01,0,0,.021)},!0)}else if(f){let e=u?4.693:6.127;g.height=e,jm(m,`lamp`+u,0,0,0,({disk:t,slab:n,link:r,plate:o})=>{t(Y,0,.201,0,.171,.381,`y`),t(J,0,.53,0,.116,.917,`y`),t(i,0,e/2,0,.079,e,`y`,0,12,.711);for(let e=0;e<3;e++)t(a,0,.607+e*.099,0,.12,.047,`y`);t(q,0,e-.171,0,.108,.451,`y`);for(let t of Pm){r(i,[0,e-.257,0],[t*.743,e,.018],.053,.042),r(J,[0,e-.432,0],[t*.731,e-.01,0],.027,.032),o(q,t*.946,e,.016,.978,.141,.341,.875,-.016),n(J,t*.943,e+.05,0,.821,.08,.245,.034);for(let r=0;r<5;r++)n(Y,t*(.701+.103*r),e+.099,.004,.043,.018,.181)}},!0),g.lampMat=new ya({color:0xbec8c0,emissive:0xffe9bd,emissiveIntensity:0}),g.glares=[];for(let t of Pm)Mp(m,s,g.lampMat,t*.957,e-.072,0,!1),g.glares.push(ym(m,t*.956,e-.107,0,2.641,1.53,0xffcc86));g.glow=bm(t,c,.033,l,13.4,13.4,0xffb559)}else{jm(m,`sign`,0,0,0,({disk:e,slab:t})=>{e(i,0,1.152,0,.047,2.304,`y`),e(Y,0,.174,0,.111,.326,`y`);for(let t=0;t<3;t++)e(a,0,.384+.182*t,0,.054,.071,`y`);t(Tm,0,2.271,0,.689,.686,.094,.039);for(let e of[-1,1])t(3685441,0,2.27+.179*e,0,.731,.039,.097,.011)},!0);for(let e of Pm)Mp(m,o,r[u?c*e>0?2:1:0],0,2.27,.053*e,!1).rotation.y=e<0?Nm:0}}for(let e of Pm){for(let t of[-15.09,15.11])c(`lamp`,e*7.31,t);c(`lamp`,e*15.22,-2.287,1),c(`lamp`,e*6.282,2.106,1);for(let t of[-11.8,2.069,12.8])c(`sign`,e*16.067,t);c(`sign`,e*5.81,-2.239,1),c(`sign`,e*10.143,-9.674),c(`bin`,e*4.959,-1.954),c(`bin`,e*12.926,-3.244,1),c(`bin`,e*7.189,-9.714,1),c(`bin`,e*10.327,9.821),c(`bin`,e*15.29,3.19,1)}let l=[];for(let e of Pm)for(let n of[-8.94,8.955]){let r=14.61*e;jm(t,`curb`,r,0,n,({disk:e})=>{e(Y,0,.274,0,.087,.544,`y`),e(J,0,.462,0,.088,.102,`y`)},!0);let i=ym(t,r,.527,n,1.421,.747,9171711),a=bm(t,r,.026,n,5.26,5.26,4115436);l.push({g:i,cone:a})}function u(e){let t=G((e-.174)*2.56,0,1);for(let e of r)e.emissiveIntensity=.039+.171*t;for(let{g:e,cone:n}of l)e.visible=n.visible=t>.044,e.material.opacity=t,n.material.opacity=t*.315;for(let e of n){if(!e.lamp)continue;let n=e.down?0:t;e.lampMat.emissiveIntensity=n*5.77,e.glow.visible=n>.01,e.glow.material.opacity=n*(e.variant?.409:.384);for(let t of e.glares)t.visible=n>.01,t.material.opacity=1.366*n}}function d(e,t,r){if(!(e.y>6.4))for(let i of n){if(i.down&&!i.can||i.age>0&&i.age<.409)continue;let n=i.root.position.clone().sub(e);n.y=0;let a=Math.hypot(n.length(),f(e.y-(i.can?1:i.lamp?i.height:2.267))*.81);if(a>t+.78)continue;let o=r*G(1-a/(t+.81),0,1),s=i.can?.161:i.lamp?.369:.259;if(o<s*.417||(i.damage+=o,i.damage<s||i.impulse&&i.impulse.force>o))continue;let c=n.lengthSq()>1e-4?n.normalize():new Mm(.851,0,.18).normalize();!i.can&&Math.abs(i.initial.x)<13&&(Math.abs(i.initial.z)<4?c.set(0,0,-1):c.set(0,0,1)),i.impulse={force:G(o,.206,1.68),delay:a/20,v:c}}}let f=e=>Math.max(0,e),p=0;function m(t,n){let{force:r,v:i}=t.impulse;if(t.impulse=null,t.age=.001,t.down=!0,t.damage=0,t.axis.crossVectors(Fm,i).normalize(),t.can)t.velocity.copy(i).multiplyScalar(2.227+r*4.736),t.velocity.y=2.111+r*4.23,t.spin=3.17+r*6.71,n.scatter(t.root.position,0xffc358,7,4);else{t.tilt=0,t.speed=1.326+r*2.119;let e=t.lamp?t.height-.074:2.244,i=t.initial.clone();i.y=e,n.scatter(i,t.lamp?0x9addff:0xffe18a,t.lamp?22:9,4.57),t.lamp&&n.flash(i,8440575,39,4.9)}Rf(`topple`,G(t.root.position.x*.057,-.83,.83),t.can?.52:.83),(t.can&&r>.418||t.lamp)&&(t.burn=t.lamp?5.5:3.26),e.renderer.shadowMap.needsUpdate=!0}function h(t,n){let r=t.root.position,i=t.velocity,a=.372;function o(e,o){let s=Math.hypot(e,o);if(s>=a||s<1e-5)return;let c=e/s,l=o/s,u=c*i.x+l*i.z;r.x+=(a-s)*c,r.z+=(a-s)*l,u>0||(u<-2.36&&(Rf(`metal`,G(r.x*.061,-1,1),.487),n.scatter(r,0xffcc82,4,2.55)),i.x-=1.38*u*c,i.z-=1.38*u*l,t.spin*=-.584)}for(let t of e.cars){let{x:e,z:n}=t.data,{width:s,length:c,deck:l,roof:u}=t.body,d=r.x-e,f=r.z-n;if(Math.abs(d)>s*.5+a||Math.abs(f)>c*.5+a)continue;let p=Math.abs(f)>c*.31?l:u;if(r.y>p+a)continue;let m=d-G(d,-s*.5,s*.5),h=f-G(f,-c*.5,c*.5);i.y<0&&(r.y>=p+.127||!m&&!h)?(r.y=p+a,i.y=-.39*i.y,Math.abs(i.x)+Math.abs(i.z)<1.56&&(i.x+=Math.sign(d||1)*1.22)):o(m,h)}for(let t of e.trees){let e=r.x-t.base.position.x,n=r.z-t.base.position.z,i=Math.max(.001,1-.162/Math.max(.001,Math.hypot(e,n)));o(e*i,n*i)}}function g(t,r,i){let a=!1;for(let e of n){if(e.impulse&&(e.impulse.delay-=t)<=0&&m(e,i),!e.down)continue;e.age+=t;let{root:n,anchor:r}=e;if(e.can&&(e.velocity.lengthSq()>.002||Math.abs(e.spin)>.024)){let o=Math.min(t,.084);n.position.addScaledVector(e.velocity,o),e.velocity.y-=o*12.85,h(e,i),e.tilt+=e.spin*o,n.quaternion.setFromAxisAngle(e.axis,e.tilt);let s=.516*Math.abs(Math.cos(e.tilt))+.326*Math.abs(Math.sin(e.tilt));if(n.position.y<=s+.012){n.position.y=s+.012;let r=e.velocity.y<-2.3;r&&(i.scatter(n.position,0xffb34b,4,3.62),Rf(`metal`,G(n.position.x*.061,-1,1),.34)),e.velocity.y=r?-e.velocity.y*.396:0;let a=Math.exp(-o*(r?1.6:4.7));if(e.velocity.x*=a,e.velocity.z*=a,e.spin*=a,!r&&e.age>1.523){let n=Math.round((e.tilt-Nm/2)/Nm)*Nm+Nm/2;e.tilt+=(n-e.tilt)*Math.min(.5,t*10.4),Math.abs(e.tilt-n)<.025&&e.velocity.length()<.1&&(e.tilt=n,e.spin=0,e.velocity.set(0,0,0))}}r.position.x=n.position.x,r.position.z=n.position.z,r.material.opacity=G(.936-n.position.y*.28,.092,.861),a=!0}else if(!e.can&&e.speed!==0){let r=Math.min(t,.071);e.speed+=(e.lamp?2.593:4.371)*r,e.tilt+=e.speed*r;let o=e.lamp?1.522:1.542;if(e.tilt>=o){let t=e.speed;if(e.tilt=o,e.speed=t>1.1?-t*.189:0,t>1.35){let t=new Mm(0,e.lamp?e.height:2.274,0).applyAxisAngle(e.axis,e.tilt).add(e.initial);i.scatter(t,0xffad45,e.lamp?16:9,5.5),Rf(`metal`,0,.768)}}n.quaternion.setFromAxisAngle(e.axis,e.tilt),a=!0}if(e.burn>0&&(e.burn-=t,(e.ageFX-=t)<0)){e.ageFX=.056;let t=e.can?n.position.clone():new Mm(0,.396,0).applyQuaternion(n.quaternion).add(n.position);i.p.add(1,t,new Mm(K()-.5,1.744,K()-.5),0xff6528,.33,.65,1.3,-.95,.95,1.41),i.p.add(2,t,new Mm(.23,1.648,0),3354155,.469,1.279,.79,-.52,.599)}}a&&r-p>.191&&(e.renderer.shadowMap.needsUpdate=!0,p=r)}function _(){for(let e of n)e.down=!1,e.age=e.tilt=e.speed=e.burn=e.damage=e.spin=0,e.velocity.set(0,0,0),e.impulse=null,e.anchor.material.opacity=e.can?.81:.63,e.ageFX=0,e.root.position.copy(e.initial),e.root.quaternion.identity(),e.anchor.position.x=e.initial.x,e.anchor.position.z=e.initial.z;e.renderer.shadowMap.needsUpdate=!0}return{yard:t,items:n,light:u,shock:d,update:g,reset:_}}function Rm(e){let t=new Yt,n={pano:{value:e.hdri},sunDirection:{value:new V(-.72,.68,-.14)},haze:{value:new U(0xc9dae8)},intensity:{value:1},dark:{value:0},fog:{value:.0088},warmth:{value:new U(0xfff3df)}},r=new _a({uniforms:n,vertexShader:`
  attribute vec4 building;
  attribute vec3 tint;
  varying vec3 N,W,paint;
  varying vec4 data;
  void main(){
   vec4 p=modelMatrix*vec4(position,1.);
   W=p.xyz;N=normal;paint=tint;data=building;
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,fragmentShader:`
  uniform sampler2D pano; uniform vec3 sunDirection,haze,warmth;
  uniform float intensity,dark,fog;
  varying vec3 N,W,paint; varying vec4 data;
  float rnd(vec2 p){
   vec3 x=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
   x+=dot(x,x.yzx+33.33);
   return fract((x.x+x.y)*x.z);
  }
  float band(float a,float b,float v,float aa){return smoothstep(a-aa,a+aa,v)*(1.-smoothstep(b-aa,b+aa,v));}
  void main(){
   vec3 ray=normalize(W-cameraPosition);
   float facing=max(dot(N,sunDirection),0.),y=W.y;
   float height=data.x,style=data.y,idx=data.z;
   vec2 uv=vec2(dot(vec3(N.z,0.,-N.x),W)/(style<.5?1.65:2.13),max(0.,y)/data.w)+vec2(idx*17.7,0.);
   vec2 aa=clamp(fwidth(uv)*.58,vec2(.001),vec2(.35));
   vec2 f=fract(uv),cell=floor(uv);
   float row=rnd(vec2(floor(uv.y),idx)),unit=rnd(cell),side=abs(N.y);
   float direct=(.24+.76*facing)*intensity;
   float occlusion=smoothstep(.06,.85,y/height)*.4+.6;
   vec3 stone=paint*(.33+direct*.42)*mix(vec3(1.),warmth,.37)*occlusion;
   vec3 result=stone;
   if(style>4.5){
    result=stone*(1.-.86*dark);
   }else if(side<.5){
    bool ribbon=style<.5,hotel=style>1.5;
    bool lobby=cell.y<1.;
    float mx=ribbon?.018:(hotel?.14:.052);
    float my=ribbon?.018:(hotel?.11:.085);
    if(lobby){mx=.035;my=.026;}
    float x=band(mx,1.-mx,f.x,aa.x);
    float win=x*band(my,1.-my,f.y,aa.y);
    float transom=smoothstep(.74-aa.y,.74+aa.y,f.y);
    vec3 refl=reflect(ray,N);
    refl.y+=.022*(unit-.5); refl.x+=.01*(row-.5);
    vec2 coord=vec2(atan(refl.z,refl.x)*.1591549+.5,asin(clamp(refl.y,-1.,1.))*.3183099+.5);
    vec3 sky=min(texture2D(pano,coord).rgb,vec3(2.65));
    float fres=pow(1.-abs(dot(ray,N)),2.);
    vec3 mirror=mix(vec3(.033,.06,.088),sky*vec3(.34,.50,.63),.52+.32*fres);
    if(hotel)mirror*=vec3(.85,.73,.62);
    if(lobby)mirror*=.42;
    mirror*=.7+.22*unit+.16*row;
    mirror*=1.-transom*(ribbon?.36:.7);
    float slat=step(.69,unit)*smoothstep(.79-unit*.55,.8-unit*.55+aa.y,f.y);
    mirror+=paint*slat*.045;
    float shine=dot(reflect(ray,N),sunDirection);
    mirror+=warmth*intensity*.85*pow(max(shine,0.),67.);
    float lit=step(lobby?.68:.83,mix(unit,row,.27)+.1*rnd(floor(cell*vec2(.23,1.))));
    float panel=band(.18,.82,f.x,aa.x)*band(.61,.715,f.y,aa.y);
    vec3 lamp=mix(vec3(1.,.49,.17),vec3(.52,.77,1.),step(.72,row*.5+unit*.5));
    vec3 office=lamp*(lobby?.26:.11+.22*rnd(cell+9.))*(.34+panel*3.)*(1.-transom*.85);
    vec3 shade=stone*(.4+.6*smoothstep(.06,.35,f.y+.1))*(.93+.07*row);
    result=mix(shade,mirror,win)*(1.-.895*dark)+win*lit*office*(.06+dark*1.79);
    if(style>.7){
     float belt=band(.001,.056,f.y,aa.y);
     result*=1.-.35*belt;
     result+=stone*.65*(1.-dark)*band(.925,.96,f.y,aa.y);
    }
    if(lobby)result+=lamp*dark*1.2*band(.922,.96,f.y,aa.y);
   }else result*=.5*(1.-.89*dark);
   float d=distance(W,cameraPosition)*fog;
   result=mix(result,haze*(.69-.41*dark),min(.74,1.-exp(-d*d*.67)));
   gl_FragColor=vec4(result,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`}),i=[],a=1727,o=0,s=()=>(a=Math.imul(a,22695477)+1>>>0)/4294967296;function c(e,t,n,r,a,s,c,l=5,u=3.35){let d=new $i(r,a,s).translate(e,a*.5+n,t),f=d.attributes.position.count,p=[],m=[],h=new U(c);for(let e=0;e<f;e++)p.push(n+a,l,o,u),m.push(h.r,h.g,h.b);d.setAttribute(`building`,new Kn(p,4)),d.setAttribute(`tint`,new Kn(m,3)),i.push(d)}function l(e,t,n,r,i,a,l){o++;let u=a===2?3.02:3.38,d=i*u;if(c(e,t,-.1,n,d+.1,r,l,a,u),c(e,t,d,n+.36,.48,r+.36,6844018),a===1)for(let i of[-1,1])c(e+n*.39*i,t,0,.49,d+1,r+.5,0xc6c4b7),c(e,t+r*.39*i,0,n+.43,d+1,.51,0xc6c4b7);if(i>=6&&(c(e+.3,t+.45,d+.4,n*.52,1.42+s()*2,r*.53,8818837),i>10&&c(e-1,t+2,d+.46,.108,4.92,.108,4803151)),a===2)for(let a=2;a<i;a+=2)c(e,t,a*u,n+.6,.19,r+.42,0xc8c4ba)}l(-24,-41,20,14,6,2,0xbaac93),l(-3,-47,17,17,11,0,5534859),l(20,-42.9,23,14,4,1,0xd2cdc1),l(39,-61,18,30,16,1,8622486),l(-48,-18,17,29,7,1,0xc4c1b4),l(-43,17,13,23,5,0,7576240),l(-68,2,14,14,12,0,5274515),l(-26,44,20,13,4,2,0xbed0d4),l(-5,53,14,15,13,0,8627376),l(22,39,24,14,7,1,0xbea589),l(44,16,15,22,6,0,6323088),l(49,-12,17,16,13,2,0xd4ccbf),l(70,5,15,16,18,0,5994634);for(let e of[-1,1])for(let t=0;t<2;t++){let n=(n,r,i,a,o,s)=>c(t?r:e*n,t?e*n:r,a,t?i[1]:i[0],o,t?i[0]:i[1],s);n(28,0,[6.7,61],.41,.11,5198677),n(24.83,0,[.25,59],.49,.22,0xc1beb4),n(32,0,[1.75,60],.52,.22,0xadaeab);for(let e=-5;e<=5;e++)n(28,e*5,[.108,2.36],.542,.019,0xdacdb0)}let u=new Jr(Nu(i),r);t.add(u),e.scene.add(t);for(let e of i)e.dispose();return{root:t,update(e,t){n.dark.value=e.night,n.fog.value=e.density,n.sunDirection.value.copy(t.position).normalize(),n.intensity.value=Math.min(e.power*.27,1.22),n.haze.value.copy(e.fog),n.warmth.value.copy(e.sun)}}}let zm=Math.PI;function Bm(e){let{scene:t,trees:n}=e,r=[],i=[];function a(e,t,n,a,o,s,c,l,u,d){let f=Math.hypot(s,c)||1,p=c/f*o,m=-s/f*o;r.push(e-p,t,n-m,e+p,t,n+m,e+s,t+a,n+c);for(let e of[.48,.67,1.48])i.push(l*e,u*e,d*e)}for(let e of n.slice(0,8)){let{x:t,z:n}=e.base.position;for(let e=0;e<1550;e++){let e=t+K()*1.722-.861,r=n+K()*1.722-.861,i=(.08+K()*.12)*(.6+.34*Math.sin(e*8-r*4)),o=.5+.5*K();for(let t=0;t<4;t++)a(e,.051,r,i*K()+.04,.009,(K()-.5)*.103,(K()-.5)*.103,.115*o,.17*o,.028*o)}}let o=jp(5465400,0,.94),s=jp(0xa5a093,0,.7);for(let e of[-1,1])for(let n of[!0,!1]){let r=n?23:24.1,i=n?24:22.5;Pp(t,o,n?0:e*r,0,n?e*r:0,n?2*i:2.7,.18,n?2.7:2*i,0,!1),Pp(t,s,n?0:e*(r-1.33),0,n?e*(r-1.33):0,n?2*i:.11,.236,n?.11:2*i,0,!1);for(let t=0;t<i*580;t++){let t=K()*2*i-i,o=r+K()*1.48-.47,s=.83+.115*Math.sin(t*1.8)+.102*Math.sin(t*4.3)+K()*.14,c=.17+.15*K(),l=zm*K()*2,u=n?t:o*e,d=n?o*e:t,f=.68+.6*K();a(u,.088,d,s,c,Math.sin(l)*.22,Math.cos(l)*.22,.046*f,.094*f,.016*f),a(u,s-.23,d,.25,.128,Math.cos(l)*.26,Math.sin(l)*.26,.076*f,.169*f,.033*f)}}let c=new ir;c.setAttribute(`position`,new Kn(r,3)),c.setAttribute(`color`,new Kn(i,3)),c.computeVertexNormals();let l=Mp(t,c,new xa({vertexColors:!0,side:2}));l.castShadow=!0;let u=e.ground.grass.clone();u.repeat.set(6,2),u.needsUpdate=!0;let d=jp(0x9cbd60,0,.95,{map:u});for(let e of[-1,1])Fp(t,d,0,.004,e*36,100,26),Fp(t,d,e*36,.002,0,25,46);let f=new sa(26,56,144,9);f.rotateX(-zm/2);for(let e=0;e<f.attributes.position.count;e++){let t=f.attributes.position,n=t.getX(e),r=t.getZ(e),i=(Math.hypot(n,r)-26)/30;t.setY(e,-.42+i*(1.88+Math.sin(.146*n)*.73+Math.cos(.091*r)*.57))}f.computeVertexNormals(),Mp(t,f,d,0,0,0,!1)}function Vm(e){for(let t of e.cars)for(let e of[-.86*t.body.k,.86*t.body.k])for(let n of[t.body.front,t.body.rear])zp(t.parent,e,.014,n,.56,1.1,.82)}let Hm=Math.PI;function Um(e){let t=/* @__PURE__ */ new Map;for(let n of e.children){if(!n.isMesh)continue;n.updateMatrix();let e=n.geometry.clone().applyMatrix4(n.matrix),r=t.get(n.material)||[];r.push(e.index?e.toNonIndexed():e),t.set(n.material,r)}e.clear();for(let[n,r]of t)Mp(e,Nu(r),n),r.forEach(e=>e.dispose())}function Wm(e,t){let{scene:n,addCar:r,ground:i,addTree:a}=e;for(let e of t.cars)e.view=r(e);let o=jp(0xbebbb0,.02,.89);jp(5658972,.72,.46);let s=jp(0xe5e6dd,.25,.49),c=jp(0x9b9b98,.35,.62),l=jp(2369064,.3,.5),u=jp(0xffb82d,.1,.48),d=jp(0xa59b8e,.01,.76),f=Ip(n);for(let e of[0,-12,12]){i.row(e);let t=e===0?[-2,2]:[-3,1,5];for(let r of t){let t=r*2.8,i=e+(e===0?.55:-.2);a(t,i,5.5+K()*1.4),zp(n,t,.005,i,3.95,3.7,.33)}for(let t of[-15.05,15.05]){Pp(f,o,t,.044,e,.68,.12,5.7,.044);for(let n=-3;n<=3;n++)Pp(f,n%2?u:l,t,.11,e+n*.75,.68,.022,.735,.008)}}for(let e of t.cars)for(let t of[-1,1]){let n=e.x+t*.785*e.view.body.k,r=e.z+(e.z<0?-1:1)*(e.view.body.rear+e.view.body.wheel+.214);Pp(f,l,n,.066,r,.62,.132,.135,.025),Pp(f,u,n,.127,r,.45,.025,.102,.008)}for(let e of[-1,1]){for(let t=-4;t<=4;t++){let n=t*5.3;Pp(f,d,n,-.006,e*20.6,5.296,.218,2.9),Pp(f,o,n,.086,e*19.11,5.29,.166,.127,.012),Pp(f,c,n,.662,e*21.6,.082,1.241,.08);for(let t of[.5,1.137])Pp(f,c,n+2.65,t,e*21.6,5.32,.05,.06);t%2==0&&a(n,23*e,7.1+K(),!1)}for(let t=-3;t<=3;t++)Pp(f,d,e*22.8,.06,6*t,2,.17,5.989),Pp(f,c,23*e,.69,6*t,.06,1.24,.088),Pp(f,c,23*e,1.15,6*t+3,.072,.072,6),t%2!=0&&a(23.95*e,6*t,7.5+K(),!1);for(let t of[-6,6])for(let n=-3;n<=3;n++)Pp(f,s,17.05*e,-.009,t+n*.8,1.95,.012,.4)}Um(f);let p=new bi(new oa(.088,.049),jp(0x998043,0,.92,{side:2}),1250),m=new Jt;for(let t=0;t<p.count;t++){let n=e.trees[Math.floor(K()*8)].base,r=n.position.x+(K()-.5)*9,i=n.position.z+(K()-.5)*9;m.position.set(r,Math.abs(i-12*Math.round(i/12))<=2.82?.014:-.009,i),m.rotation.set(-Hm*.5+(K()-.5)*.2,0,K()*Hm),m.scale.setScalar(.42+K()*.8),m.updateMatrix(),p.setMatrixAt(t,m.matrix),p.setColorAt(t,new U().setHSL(.105+K()*.14,.3,.22+K()*.23))}n.add(p),Bm(e),Vm(e),e.city=Rm(e),e.facilities=Lm(e);let h=/* @__PURE__ */ new Map;n.updateMatrixWorld(!0),n.traverse(e=>{if(!e.isMesh||e.renderOrder!==-3||!e.material.map)return;let t=e.material,n=t.opacity+`:`+t.color.getHex();h.has(n)||h.set(n,[]),h.get(n).push(e)});for(let e of h.values()){if(e.length<2)continue;let t=e.map(t=>{let n=t.geometry.clone().applyMatrix4(t.matrixWorld);return t.removeFromParent(),t.geometry.dispose(),t!==e[0]&&t.material.dispose(),n}),r=Mp(n,Nu(t),e[0].material,0,0,0,!1);r.renderOrder=-3,t.forEach(e=>e.dispose())}}let Gm=V,Km=Qe,qm=Math.PI,Jm=[-1,1],Ym=6090751,Xm=e=>(e=G(e,0,1),e*e*(3-2*e)),Zm=/* @__PURE__ */ new Map;function Qm(e){let t=e.length*.5,n=e.width*.5,r=e.wheel,i=[[[0,e.head[1]-.151,-t+.267],[0,2.979,-.561],[-.04,0,0],[.886,.857,.71],.131,.796,[0,.346,-.361]],[[0,e.deck,-t+.951],[0,3.19,-.307],[-1.16,0,0],[.769,.568,.638],.19,.81,[0,.433,-.271]],[[0,e.roof-.22,.28],[0,2.557,.528],[1.397,0,0],[.682,.512,.535],.076,.724,[0,.416,.45]],[[0,e.roof*.31,.017],[0,2.242,.396],[1.288,0,0],[.647,.568,.449],.194,.744,[0,.719,.481]]];for(let t of Jm)i.push([[t*(n-.11),r,e.front],[t*1.043,3.124,.079],[0,t*.594,t*.114],[.87,.933,.933],.059,.637,[t*.416,.205,-.144]],[[t*(n-.11),r,e.rear],[t*.767,.612,.125],[0,-t*.235,0],[.833,.866,.866],.113,.879,[t*.441,.133,.416]],[[t*(n-.117),e.deck*.731,-.022],[t*1.004,2.011,-.345],[-1.013,t*.387,-t*.104],[.709,.643,.573],.256,.91,[t*.542,.41,-.368]],[[t*.681,e.deck*.669,e.front],[t*.917,3.048,-.134],[.284,t*.583,.128*t],[.683,.756,.717],.05,.639,[t*.37,.241,-.358]],[[t*.587,e.deck*.691,e.rear],[t*.531,.712,-.138],[1.449,-t*.194,t*.162],[.616,.634,.632],.167,.813,[t*.389,.573,.455]],[[t*(n-.141),e.roof*.827,.214],[t*.751,2.974,.372],[1.069,-t*.538,-t*.323],[.772,.624,.561],.101,.772,[t*.418,.604,.354]]);return i.map(([e,t,n,r,i,a,o])=>({origin:new Gm(...e),end:new Gm(...t),final:new Km().setFromEuler(new jt(...n,`YXZ`)),scale:new Gm(...r),start:i,stop:a,arc:new Gm(...o)}))}function $m(e,t,n,r,i){let a=n<0?4:10,o=Math.abs(n),s=e.length*.5;return[`tire`,`rim`,`hub`,`rotor`,`brake`].includes(t)||(t===`rubber`||t===`interior`)&&Math.abs(Math.abs(i)-(i<0?-e.front:e.rear))<e.wheel+.06&&r<e.wheel*2.08&&o>.58?a+ +(i>0):r<e.deck*.405&&o<.723&&i>-s+.325?3:(t===`led`||t===`lamp`)&&i<-.95||i<-s+.614?0:r>e.deck+.054&&i>e.front-.074&&i<s-.48?o>e.width*.353&&r<e.roof-.057?a+5:2:i<-.936?o<e.width*.304&&r>e.deck-.214?1:a+3:i>s-.492&&o<.631||t===`red`&&o<.45?3:i>.835?o<.427?3:a+4:o>.501?a+2:2}function eh(e,t){let n=e.id+`/`+t.name;if(Zm.has(n))return Zm.get(n);let r=t.distant,i=r.attributes.position,a=r.index.array,o=new ir,s=/* @__PURE__ */ new Map,c=[],l=[],u=[],d=Object.entries(r.attributes).map(([e,t])=>({key:e,attr:t,values:[]}));for(let n=0;n<a.length;n+=3){let r=a[n],o=a[n+1],f=a[n+2],p=$m(e,t.name,(i.getX(r)+i.getX(o)+i.getX(f))/3,(i.getY(r)+i.getY(o)+i.getY(f))/3,(i.getZ(r)+i.getZ(o)+i.getZ(f))/3);for(let e of[r,o,f]){let t=e*16+p;if(!s.has(t)){s.set(t,s.size);for(let{attr:t,values:n}of d)for(let r=0;r<t.itemSize;r++)n.push(t.array[e*t.itemSize+r]);l.push(p,0,0,0),u.push(1,0,0,0)}c.push(s.get(t))}}for(let{key:e,attr:t,values:n}of d)o.setAttribute(e,new Un(new t.array.constructor(n),t.itemSize,t.normalized));return o.setAttribute(`skinIndex`,new Wn(l,4)),o.setAttribute(`skinWeight`,new Kn(u,4)),o.setIndex(c),Zm.set(n,o),o}function th(e,t){let n=Qm(t.body),r=n.map(()=>new si);e.add(...r),e.updateWorldMatrix(!0,!0);let i=new di(r);for(let[n,r]of t.meshes){if(r.cabin&&r.name!==`interior`)continue;let a=new oi(eh(t.body,r),t.panes.includes(n)?t.collision.tint:n.material);a.name=r.name,a.frustumCulled=!1,a.receiveShadow=!0,a.castShadow=!t.panes.includes(n),e.add(a),a.bind(i,e.matrixWorld)}let a=new Gm;return{skeleton:i,pose(e,t,i){for(let o=0;o<r.length;o++){let s=r[o],c=n[o],l=Xm((e-c.start)/(c.stop-c.start)),u=o<4?-1:(o-4)%6,d=Math.sin(qm*l);s.quaternion.identity().slerp(c.final,l),s.scale.setScalar(1).lerp(c.scale,l),s.position.copy(c.origin).lerp(c.end,l).addScaledVector(c.arc,d),u!==1&&u!==4&&(s.position.y+=t+i),a.copy(c.origin).multiply(s.scale).applyQuaternion(s.quaternion),s.position.sub(a)}}}}function nh(e,t,n){let{width:r,length:i,deck:a,roof:o,front:s,rear:c,wheel:l}=e.body,u=e.chassis,d=t.model+`-`+t.level+`-`+t.kind,f=r/2+.013;t.model>=2&&t.level>=3&&jm(u,`sill`+d,0,0,0,({plate:e,slab:t,disk:r})=>{for(let r of Jm){e(q,r*f,.563,.006,.13,.362,c-s-2*l-.206,.83,.021),t(J,r*(f+.068),.579,0,.019,.189,c-s-2*l-.37);for(let e=-2;e<=2;e++)t(Y,r*(f+.094),.532,.213*e,.038,.174,.133,.013,-.33);e(q,r*.678,a-.299,-i*.5+.073,.469,.214,.254),t(n,r*.702,a-.269,-i*.5-.052,.326,.018,.028,0,0,0,0,1.471)}},!0),t.level<4||jm(u,`shield`+d,0,0,0,({slab:e,link:r,plate:i,disk:u})=>{for(let d of Jm){let p=d*(f+.051);for(let e of[s,c]){u(Y,p,l,e,.219,.067,`x`),u(J,p+d*.048,l,e,.176,.052,`x`),u(q,p+d*.081,l,e,.141,.036,`x`),u(n,p+d*.107,l,e,.061,.025,`x`,1.68);for(let t=0;t<5;t++){let n=qm*t*.4;u(Em,p+d*.104,l+.109*Math.sin(n),e+.109*Math.cos(n),.018,.039,`x`,.25,7)}r(q,[p,l+.148,e],[p*.899,a*.882,e*.52],.064),r(J,[p*.968,l+.17,e*.956],[p*.867,a*.834,e*.64],.031)}for(let t=-2;t<=2;t++){let r=t*.292;i(t%2?J:q,p,a*.833,r,.109,.344,.322,.716,.119,0,0,-d*.18,.021),e(n,p+d*.073,a*.896,r,.024,.041,.192,.009,0,0,0,1.37)}if(t.level>=5){let t=o+.183;e(Y,d*.543,t,.268,.311,.278,1.104,.071),i(J,d*.532,t+.098,.269,.344,.179,.978,.894,.106,-.043,0,0,.04);for(let r=-1;r<4;r++)e(n,d*.546,t+.182,.11+r*.127,.193,.031,.036,.009,0,0,0,1.86);u(q,d*.542,t,.844,.149,.133),u(n,d*.542,t,.923,.084,.057,`z`,1.38),r(q,[p*.88,a*.864,.634],[d*.492,o+.136,.693],.06),r(Em,[p*.88,a*.843,.579],[d*.492,o+.129,.665],.022)}}},!0)}function rh(e,t){let n=t.color,r=Ip(e),i=Ip(r),a=[],o=[],s=`patrol`+n,c=(e,t,n,r,i,a)=>jm(e,s+t,n,r,i,a,!0),l=c(i,`face`,0,3.66,-.094,({slab:e,disk:t,link:r,plate:i})=>{t(Y,0,-.242,.02,.171,.268,`y`);for(let e=0;e<4;e++)t(J,0,-.291+.043*e,.02,.173,.023,`y`);i(q,0,.026,0,.597,.54,.468,.704,.01,-.057),i(n,0,.136,-.031,.599,.381,.482,.8,.028,-.138),i(Tm,0,.243,.002,.199,.228,.544,.736,-.014,.058,0,0,.05),i(Y,0,.027,-.252,.536,.192,.117,.762,-.003,-.026);for(let n of Jm)e(Ym,n*.117,.033,-.317,.215,.046,.039,.012,0,0,n*.172,1.625),i(J,n*.176,-.097,-.185,.168,.243,.204,.47,-.059,.093,0,-n*.43,.042),t(q,n*.283,.006,.008,.138,.114,`x`),t(Tm,n*.345,.006,.008,.094,.034,`x`),t(Ym,n*.371,.006,.008,.034,.026,`x`,1.48),r(J,[n*.25,.136,.05],[n*.327,.318,.166],.049,.027),r(q,[n*.327,.318,.166],[n*.353,.444,.161],.028,.016);for(let t=0;t<3;t++)e(Y,0,-.061-t*.035,-.256,.228-t*.029,.018,.055);i(Em,0,-.164,-.254,.118,.088,.072,.629,.04,-.273)});c(i,`sternum`,0,2.611,0,({slab:e,disk:t,plate:r,link:i})=>{e(Y,0,.139,.141,1.21,.879,.696,.167),r(q,0,.117,-.114,1.321,.996,.512,.55,.084,-.082);for(let t=-5;t<=5;t++)e(J,t*.076,.641,-.342,.039,.111,.064,.007,-.228),e(Ym,t*.076,.659,-.379,.021,.041,.024,0,0,0,0,.935);for(let a of Jm){t(J,a*.723,.472,0,.23,.513,`x`,0,18),i(J,[a*.416,-.516,.063],[a*.681,.514,.082],.056),i(q,[a*.416,-.516,.063],[a*.531,-.044,.079],.091),i(Em,[a*.527,-.322,-.091],[a*.632,.245,-.098],.028),r(J,a*.626,.436,-.147,.473,.434,.607,.68,.034,.035,0,-a*.268,.023),r(n,a*.797,.501,-.061,.379,.484,.581,.821,-.076,-.076,0,-a*.386),e(Ym,a*.547,.589,-.471,.314,.023,.066,0,0,0,a*.229,1.34);for(let t=0;t<4;t++)e(J,a*.329,-.122-t*.089,-.422,.258,.063,.126,.019,.095,0,a*.395);e(Y,a*.363,.32,.457,.311,1.19,.397,.09);for(let t=0;t<6;t++)e(q,a*.379,.077+.106*t,.668,.317,.061,.101,.016,-.285);t(Tm,a*.366,.771,.52,.157,.251,`y`),t(Ym,a*.366,.908,.52,.103,.056,`y`,1.63)}for(let t=0;t<5;t++)e(t%2?J:q,0,-.174-.082*t,-.272,.498-t*.036,.09,.284,.033);t(Y,0,-.109,-.426,.25,.218,`z`,.04,8),t(J,0,-.109,-.548,.219,.064,`z`,0,12),t(q,0,-.109,-.59,.181,.045,`z`,0,12),t(Ym,0,-.109,-.632,.13,.045,`z`,1.29,12),t(0xf2ffff,0,-.109,-.663,.073,.047,`z`,1.38,12),r(n,0,-.566,-.109,.944,.352,.638,.68,.016),e(Y,0,-.552,-.441,.468,.164,.119,.031);for(let t=-2;t<=2;t++)e(t===0?Em:J,t*.077,-.552,-.506,.046,.109,.029,.005)});for(let e of Jm){let t=Ip(i,e*.877,3.059,0);c(t,`arm`+e,0,0,0,({slab:t,disk:r,plate:i,link:a})=>{r(q,0,0,0,.258,.371,`x`),a(q,[0,-.16,0],[e*.124,-.736,.014],.187,.149),a(Tm,[-.095,-.161,-.111],[e*.067,-.615,-.173],.034),a(Em,[.085,-.216,-.131],[e*.109,-.719,-.144],.023),i(n,e*.085,-.43,.045,.351,.376,.348,.731,.058),r(J,e*.123,-.724,0,.169,.339,`x`),r(Y,e*.304,-.724,0,.114,.036,`x`)});let s=c(t,`gauntlet`+e,e*.123,-.724,0,({slab:t,disk:r,link:i,plate:a})=>{i(q,[0,.015,0],[0,-.596,0],.133,.141),a(J,0,-.32,-.014,.371,.528,.408,.771,.016,.059,0,0,.037),a(n,0,-.343,-.179,.317,.547,.183,.714,.064),t(Y,0,-.253,-.272,.156,.25,.061,.021);for(let e=0;e<3;e++)t(Ym,0,-.184-e*.064,-.308,.118,.021,.021,0,0,0,0,1.13);r(q,0,-.59,0,.164,.096,`y`),t(q,0,-.712,-.028,.294,.21,.294,.058);for(let n=-1.5;n<2;n++)t(J,e*.063,-.764,-.019+n*.067,.211,.101,.057,.019,0,0,-.059*e),t(Y,e*.007,-.835,-.023+n*.067,.148,.076,.058,.016,0,0,-e*.268);a(Em,-e*.136,-.699,-.128,.103,.163,.106,.785,.044,.229)});a.push({arm:t,brace:s,s:e});let l=Ip(r,e*.331,1.976,0);c(l,`thigh`+e,0,0,0,({slab:t,disk:r,link:i,plate:a})=>{r(Y,0,-.062,0,.217,.382,`x`),i(q,[0,-.112,0],[e*.17,-.821,-.131],.185,.167);for(let t of Jm)i(Tm,[t*.115,-.221,-.107],[e*.163+t*.115,-.846,-.206],.037),i(J,[t*.15,-.187,-.024],[e*.119+t*.15,-.561,-.112],.068);a(J,e*.074,-.367,-.143,.392,.483,.216,.733,-.012,.119,0,.19*e,.042),a(n,e*.197,-.309,-.033,.221,.461,.46,.933,.029,0,0,e*.147);for(let n=0;n<3;n++)t(Y,e*.086,-.338-n*.073,-.251,.216,.024,.039,0,.146,0,e*.205);r(q,e*.163,-.807,-.136,.205,.432,`x`),r(Em,e*.387,-.807,-.136,.11,.069,`x`),a(n,e*.159,-.799,-.324,.437,.376,.201,.54,.034,-.13)});let u=c(l,`boot`+e,e*.162,-.809,-.131,({slab:t,disk:r,link:i,plate:a})=>{i(q,[0,.061,0],[e*.041,-.951,.132],.24,.168),a(J,0,-.518,.091,.49,.794,.484,.867,-.096,.051,0,0,.031),a(n,0,-.511,-.153,.443,.758,.267,.735,.099,-.099),t(Y,0,-.447,-.299,.199,.478,.096,.037);for(let e of Jm)t(Ym,.045*e,-.422,-.354,.033,.338,.022,0,0,0,0,1.397);i(Tm,[e*.195,-.299,.248],[e*.242,-.956,.195],.038),r(Y,e*.038,-.941,.119,.135,.491,`x`),t(Y,e*.035,-1.065,-.014,.604,.197,1.028,.067),a(n,e*.037,-.957,-.151,.503,.234,.753,1.128,-.101,-.164),t(q,e*.036,-.949,-.537,.547,.136,.137,.031);for(let n=-2;n<=2;n++)t(J,e*.036+.093*n,-.965,-.61,.038,.117,.024);t(Em,e*.039,-1.02,.432,.417,.157,.123,.021)});o.push({leg:l,boot:u,s:e})}return(e,t,n,s,c,u)=>{let d=Xm((e-.146)/.624),f=1-d;if(r.visible=d>.005,r.visible){r.scale.set(.61+.39*d,.197+.803*d,.67+.33*d),r.position.y=.33*f,i.position.y=n+s,i.position.z=c*.052,l.rotation.y=G(u,-.68,.68),l.rotation.x=-.046+n;for(let{s:e,arm:r,brace:i}of a)r.rotation.z=e*(.064+.57*f+.018*ih(t*1.77+e)),r.rotation.x=-.047+.136*f,i.rotation.x=.624+.089*e+f*.907+n*2;for(let{s:e,leg:t,boot:n}of o)t.rotation.x=f*.997-s*.538,n.rotation.x=-f*1.586+s*.904,t.rotation.z=e*.031*f}}}let ih=Math.sin;function ah(e,t,n,r){let i=t.view,a=Ip(i.parent),o=th(a,i),s=rh(a,t),c=i.body,l=Ip(e.camera);l.visible=!1;for(let e of Jm)jm(l,`visor`+e+t.color,e*.367,-.307,-.581,({plate:e,slab:n,disk:r})=>{e(t.color,0,-.041,-.008,.195,.211,.518,.834,.059),r(q,0,.036,-.206,.078,.679),r(J,0,.036,-.511,.094,.121),n(Ym,0,.096,-.266,.023,.031,.5,.006,0,0,0,1.07);for(let e=0;e<4;e++)r(e===1?Ym:Y,0,.036,-.173-e*.047,.083,.016,`z`,e===1?1.39:0)}).rotation.set(.027,e*.249,0);let u=t.mech&&!r?1:0,d=-1,f=-1,p=u===1;return{get t(){return u},get busy(){return u>.002&&u<.998},dispose(){a.removeFromParent(),l.removeFromParent(),o.skeleton.dispose(),i.contact?.(0),i.outside.visible=!0,i.chassis&&(i.chassis.visible=!0)},update(r,m,h){let g=t.mech?1:-1;u=G(u+g*r/$d,0,1);let _=u,v=Xm((_-.041)/.827),y=_>.005;if(_!==d){if(i.contact?.(v),!h&&(_===0||_===1||m-f>.091)&&(e.renderer.shadowMap.needsUpdate=!0,f=m),!p&&_>.829&&t.mech){p=!0;let r=new Gm(t.x,.05,t.z);n.wave(r,3.87,0),n.scatter(r,8912889,16,4.5),Rf(`stomp`,0,.81),Rf(`lock`,0,.61,.126),e.kick?.(.376)}else _<.173&&(p=!1);d=_}let b=1-v,x=_>.746&&_<1?-Math.sin((_-.746)*qm/.254)*.098:0,S=ih(m*2.04+t.x)*.015*v,C=(i.flash||0)/.18;i.anchor.position.set(.766*v,c.roof*b+3.548*v+ih(v*qm)*.358+S+x,.165*v+c.mount*b);let w=1-v*.214;i.anchor.scale.set(w,i.anchor.scale.y*w,w),i.chassis.visible=!y,l.visible=!!(h&&(t.mech||_>.06)),l.position.y=-.34*(1-v),l.position.z=(i.handKick||0)*.551,a.visible=y&&!h,i.outside.visible=!y&&!t.mech,(y||t.mech)&&(i.cabin.visible=!1,i.handset.visible=!1,o.pose(_,S,x),s(_,m,S,x,C,i.swivel.rotation.y))}}}let{PI:oh,abs:sh,sin:ch,cos:lh,atan2:uh,max:dh}=Math,fh=[-1,1],ph=0xff4423,mh=V,hh=new mh(0,1,0),gh=new mh;function _h(e,t,n){gh.subVectors(n,t),e.position.copy(t),e.scale.y=gh.length(),e.quaternion.setFromUnitVectors(hh,gh.normalize())}function vh(e,t,n){let r=ef[t.type],i=r.hull,a=r.trim,o=Ip(e);e.scale.setScalar(1);let s=t.type===6,c=t.type===5,l=`invader`+t.type+`/`,u=(e,t,n,r,i,a)=>jm(e,l+t,n,r,i,a),d=Ip(o),f;!s&&!c?(u(d,`shell`,0,0,0,({disk:e,plate:t,slab:n,link:r})=>{t(q,0,.068,0,.647,.591,.49,.72),t(i,0,.176,-.068,.826,.427,.524,.611,-.051,-.084,0,0,.38),n(Y,0,.233,-.34,.449,.081,.072,.026);for(let o of fh){n(Tm,o*.195,.148,-.336,.208,.035,.033,0,.03,0,o*.378,.62),t(i,o*.27,.163,.303,.219,.516,.22,.711,.071,0,0,-o*.29,.32);for(let e=0;e<3;e++)n(Y,o*.335,.125+e*.044,.168,.081,.019,.194);r(i,[o*.29,.285,.219],[o*.449,.68,.249],.084,.017,.54),e(q,o*.227,-.108,.041,.14,.14,`x`),e(a,o*.303,-.106,.037,.063,.04,`x`,1.18)}for(let t of fh){n(q,t*.234,.304,-.328,.222,.105,.061,.023,-.117,0,t*.137);for(let e=-1;e<=1;e++)n(J,t*.234+e*.055,.304,-.365,.022,.071,.017,0,-.157,0,t*.297,.04);for(let n of[.084,.222])e(J,t*.281,n,-.343,.023,.037,`z`,0,8);r(Y,[t*.117,-.066,-.235],[t*.226,-.251,-.141],.036),r(Tm,[t*.118,-.106,-.251],[t*.246,-.271,-.151],.014)}e(J,0,.143,-.383,.123,.049,`z`,0,10),e(Y,0,.143,-.397,.103,.055,`z`),e(a,0,.143,-.434,.061,.045,`z`,1.02);for(let e=-1;e<=1;e++)n(q,e*.082,.767,-.043,.054,.018,.213,.006,-.162);e(Y,0,.431,0,.21,.183,`y`),t(i,0,.585,-.071,.471,.357,.44,.711,-.068,-.214,0,0,.36),n(Y,0,.542,-.31,.428,.161,.159,.064),n(ph,0,.557,-.392,.324,.05,.022,.009,0,0,0,1.79),n(0xffe3b3,0,.557,-.405,.11,.031,.013,0,0,0,0,2.55);for(let e=0;e<3;e++)n(J,0,-.131-e*.053,-.163,.288-e*.034,.033,.119);t(q,0,-.258,.034,.523,.192,.35)}),e.eye=n(d,0,.558,-.429,.523,ph),e.hot=n(d,0,.182,-.431,.5,a)):c?(u(d,`shell`,0,0,0,({plate:e,slab:t,disk:n,link:r})=>{e(q,0,.006,0,.722,.357,1.085,.59,-.02,.03);for(let n=0;n<4;n++){let r=n/3;e(i,0,.113+.069*ch(r*oh),.36-n*.247,.611+.16*ch(r*oh),.229,.367,.773,.096,.163,0,0,.35),t(a,0,.226+.068*ch(r*oh),.323-n*.247,.161,.026,.184,.013,.156,0,0,.77)}for(let e of fh)r(q,[e*.231,0,-.256],[e*.319,-.126,-.672],.144,.057),r(a,[e*.319,-.126,-.672],[e*.173,-.211,-.868],.061,.001,.46),r(i,[e*.142,.117,.284],[e*.376,.423,.656],.121,.012,.39),n(ph,e*.113,.061,-.556,.064,.135,`z`,1.63);n(Y,0,.087,-.571,.133,.104,`z`,0,10),n(ph,0,.087,-.604,.077,.095,`z`,1.91);for(let e=0;e<4;e++)for(let n of fh)t(q,n*.206,.224+.071*ch(e*oh/3),.36-e*.247,.138,.029,.142,.013,.161),t(a,n*.202,.242+.071*ch(e*oh/3),.36-e*.247,.087,.014,.046,0,.161,0,0,.827)}),e.eye=n(d,0,.065,-.639,.531,ph),e.hot=n(d,0,.32,.326,.534,a)):(u(d,`shell`,0,0,0,({disk:e,plate:t,slab:n,link:r})=>{n(q,0,-.21,.05,1.291,.69,1.285,.19),e(J,0,-.483,.081,.482,.218,`y`),t(i,0,-.043,-.365,1.283,.681,.758,.646,-.002,-.21,0,0,.29),t(Y,0,.017,-.701,.831,.338,.214,.72,.009,-.08),n(a,0,.068,-.837,.531,.076,.062,.025,0,0,0,1.53);for(let o of fh){t(i,o*.652,-.016,.261,.497,.87,.876,.79,.124,.17,0,-o*.18,.29),n(q,o*.72,.228,.263,.421,.606,.752,.08);for(let t of[-1,1])for(let n=0;n<3;n++)e(J,o*.72+.084*t,.061+.164*n,-.117,.073,.131),e(ph,o*.72+.084*t,.061+.164*n,-.191,.049,.016,`z`,1.76);for(let e=0;e<3;e++)n(Y,o*.875,-.013+e*.071,.422,.099,.045,.446);r(q,[o*.271,.121,.44],[o*.349,.976,.611],.043,.013),e(a,o*.349,.966,.611,.033,.039,`y`,1.35)}e(Y,0,.265,.097,.416,.174,`y`);for(let e of fh){n(Y,e*.426,-.064,-.704,.173,.224,.128,.033,.083,0,-e*.174);for(let t=0;t<3;t++)n(J,e*.429,.014-t*.071,-.784,.117,.029,.061,.006,-.248);for(let t=-2;t<=2;t++)n(t%2?J:q,e*.719,.531,.232+t*.108,.281,.025,.063,.008);n(J,e*.968,.247,.234,.043,.467,.51,.022);for(let t=-1;t<=1;t++)n(Y,e*.994,.241,.23+t*.126,.047,.356,.082,.027,.23)}}),f=u(d,`mortar`,0,.523,.077,({slab:e,disk:t,plate:n})=>{n(i,0,.036,0,.86,.47,.81,.79,0,-.27,0,0,.276);for(let e=0;e<5;e++)t(e%2?J:q,0,.01,-.264-e*.137,e%2?.239:.262,.144);t(i,0,.012,-.912,.321,.281,`z`,.4,12),t(Y,0,.012,-1.058,.26,.043,`z`,0,18),t(a,0,.012,-1.084,.199,.031,`z`,1.23),t(ph,0,.012,-1.109,.144,.034,`z`,1.11);for(let n=0;n<12;n++){let r=n/12*oh*2,i=lh(r),a=ch(r);t(J,i*.282,.012+a*.282,-1.043,.022,.051,`z`,0,6),e(n%2?q:J,i*.287,.012+a*.287,-.874,.067,.051,.279,.009,0,0,r),t(Y,i*.371,a*.381,-.107,.033,.063,`z`,0,7)}for(let t=-1;t<=1;t++)e(J,.136*t,.281,.039,.076,.068,.496,.018,-.257);for(let t of fh)e(a,t*.226,0,-.542,.037,.061,.619,.011,0,0,0,1.32)}),e.eye=n(d,0,.066,-.901,.704,a),e.hot=n(f,0,0,-1.134,.805,a));let p=[],m=[];if(!c&&!s)for(let e of fh){let t=u(d,`upper`+e,.451*e,.278,0,({plate:t,slab:n,disk:r})=>{r(J,0,0,0,.131,.33,`x`),n(Y,0,-.174,0,.154,.377,.165,.052),t(i,e*.086,.052,-.007,.313,.329,.471,.715,-.018,.124,0,-e*.274,.443),r(Y,e*.186,.024,.01,.129,.075,`x`),r(J,e*.23,.024,.01,.103,.026,`x`),r(Y,e*.244,.024,.01,.078,.024,`x`),r(a,e*.26,.024,.01,.043,.022,`x`,.87);for(let t=-1;t<=1;t++)n(q,e*.101+.063*t,.228,0,.033,.026,.297,0,.077,0,-e*.217);n(J,e*.086,.016,-.222,.279,.052,.045,.013,0,0,-e*.207)}),n=u(t,`rifle`+e,0,-.34,0,({plate:t,slab:n,disk:r,link:o})=>{if(r(J,0,0,0,.124,.178,`x`),t(i,0,.004,-.19,.246,.242,.428,.79,.044,-.05,0,0,.245),e>0){r(q,0,.033,-.444,.108,.539);for(let e=-2;e<=2;e++)r(e%2?J:Y,0,.033,-.511+e*.044,.116,.026,`z`,0,12);r(J,0,.033,-.679,.113,.101),r(Y,0,.033,-.731,.083,.019),r(a,0,.033,-.745,.052,.014,`z`,1.58),n(a,0,.144,-.477,.033,.017,.372,0,0,0,0,1.1)}else for(let e of[-1,1])o(J,[.088*e,-.02,-.343],[.064*e,-.036,-.55],.054,.019)});m.push({upper:t,arm:n,s:e})}let h=c?3:s?2:1;for(let e of fh)for(let t=0;t<h;t++){let n=s?1.38:c?.671:1,r=t-(h-1)*.5,l=u(o,`thigh`,0,0,0,({plate:e,slab:t,disk:r})=>{t(q,0,.5,0,.177*n,1,.191*n,.04),e(i,0,.487,-.049*n,.201*n,.685,.178*n,.749,.006,0,0,0,.28),r(J,0,.939,0,.125*n,.215*n,`x`,0,10)}),d=u(o,`greave`,0,0,0,({plate:e,slab:t,disk:r,link:o})=>{if(c)o(q,[0,.03,0],[0,1,0],.11,.019),e(i,0,.21,-.017,.148,.41,.182,1.21,0,0,0,0,.41);else{t(q,0,.5,0,.162*n,1,.177*n,.048),e(i,0,.471,-.057*n,.267*n,.84,.231*n,1.031,.002,0,0,0,.356),t(a,0,.426,-.174*n,.042,.395,.031,0,0,0,0,.82),r(Y,0,.077,0,.147*n,.283*n,`x`);for(let e of fh)r(J,e*.144*n,.077,0,.083*n,.037,`x`,0,10);for(let e=0;e<3;e++)t(q,0,.684+e*.061,-.148*n,.19*n,.023,.063);o(J,[.071*n,.093,.089],[.071*n,.789,.146],.028),o(q,[-.071*n,.093,.089],[-.071*n,.789,.146],.038)}}),f=c?null:u(o,`toe`,0,0,0,({plate:e,slab:t})=>{t(Y,0,.064,-.082*n,.262*n,.132,.451*n,.046),e(J,0,.142,-.099*n,.203*n,.118,.346*n,1.13,.02,-.163);for(let e=-1;e<=1;e++)t(q,e*.066*n,.097,-.288*n,.04,.061,.051,.011)});p.push({s:e,k:r,i:t,top:l,lower:d,sole:f,hip:new mh,knee:new mh,foot:new mh})}let g=document.createElement(`canvas`);g.width=128,g.height=128;let v=g.getContext(`2d`),y=new Yi(g);y.generateMipmaps=!1,y.minFilter=_;let b=v.createRadialGradient(0,0,0,0,0,16);b.addColorStop(0,`#fff`),b.addColorStop(.41,`#ffffffaf`),b.addColorStop(1,`#ffffff00`);let x=new Jr(new oa(3.41,3.41),new Ir({map:y,color:527376,transparent:!0,depthWrite:!1,toneMapped:!1}));x.rotation.x=-oh/2,o.add(x),e.disposePrint=()=>{y.dispose(),x.geometry.dispose(),x.material.dispose()};let S=-1;return e.frost=n(o,0,0,0,s?3.8:2.51,4775167),e.walk=(e,t,n)=>{let i=e.stride*(c?7.26:s?4.75:5.01),a=e.feeding||e.stun>0?0:1,o=(a*.047*-lh(2*i)+.014*ch(t*4.37+e.id))*(c?.51:1);d.position.y=o,d.rotation.z=e.stun>0?.16:ch(i)*.041*a,d.rotation.x=e.hit>0?-.136:.031;let l=e.lock&&e.aimAt,u=l?uh(e.x-l.x,e.z-l.z)-e.aim:0;u=uh(ch(u),lh(u)),d.rotation.y+=(u-d.rotation.y)*Math.min(1,n*10.9),f&&(f.rotation.x=l?.635:.247+ch(t*1.4)*.067,f.position.z=.077+(e.recoil||0)*.27);for(let{upper:t,arm:n,s:r}of m)t.rotation.x=l?.256:a*r*.38*ch(i)-.141,n.rotation.x=l?-.211+(e.recoil||0)*.29:-.685,t.rotation.z=.167*r;let h=t-S>.064;x.position.set(0,.018-e.y,0),x.material.opacity=e.jump>0?.245:.911,h&&(v.clearRect(0,0,128,128),S=t);for(let{s:t,k:n,i:l,top:u,lower:d,sole:f,hip:m,knee:g,foot:_}of p){let p=i+(+(t===1)+l)*oh,y=dh(0,ch(p))*a,x=lh(p)*a*(c||s?.246:.304),S=-r.height+.006-(e.jump>0?.017:0);if(c)m.set(t*.227,o,n*.249),g.set(t*(.695-.139*n*n),.16+y*.12,n*.54+x*.42),_.set(t*(.89-.113*n*n),S+.118*y,n*.72+x);else{m.set(t*(s?.481:.179),o-(s?.348:.261),n*.913),_.set(t*(s?.761:.251),S+.116+y*(s?.176:.145),n*1.139+x);let e=m.distanceTo(_)*.5,r=Math.sqrt(dh(.002,(s?.541:.433)**2-e*e));g.lerpVectors(m,_,.5),g.z-=r*(s?n<0?1:-1:1),g.x+=t*(s?.139:.027),f.position.copy(_),f.position.y-=.116,f.rotation.y=-t*.13}_h(u,m,g),_h(d,g,_),h&&(v.save(),v.translate(64+_.x*37.54,64+(_.z-(c?0:.073))*37.54),v.scale(c?.52:.85,c?.51:s?1.42:1.061),v.fillStyle=b,v.globalAlpha=1-y*.75,v.fillRect(-17,-17,34,34),v.restore())}h&&(y.needsUpdate=!0)},e}function yh(e,t){let n=Ip(e),r=new oa(3.67,3.67),i=[0,1,2,3].map(e=>{let t=new _a({transparent:!0,depthWrite:!1,side:2,toneMapped:!1,forceSinglePass:!0,uniforms:{t:{value:0},open:{value:0},tint:{value:new U(e<2?0xff7939:0xe174ff)}},vertexShader:`varying vec2 st;
    void main(){st=position.xy/1.835;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 st;uniform float t,open;uniform vec3 tint;
    void main(){
     float r=length(st),angle=atan(st.y,st.x);
     if(r>=1.)discard;
     float u=.601+.024*sin(angle*7.+t*3.)+.012*cos(angle*13.-t*4.);
     float ring=exp(-38.*abs(u-r));
     float rim=exp(-18.*abs(u-r))*(.66+.34*cos(angle*17.+t*3.));
     float edge=exp(-72.*abs(.77-r))*smoothstep(-.51,.53,cos(angle*6.+t*1.4));
     float scatter=pow(max(0.,.5+.5*sin(19.*angle-r*18.+t*6.)),4.)*exp(-7.*abs(u-r));
     float fog=(1.-smoothstep(.1,1.,r))*(.46+.28*sin(r*35.-t*4.+angle*4.));
     vec3 rgb=vec3(.061,.034,.069)+tint*(ring+rim+.74*edge+.63*scatter+.34*fog);
     rgb+=vec3(1.,.93,.82)*pow(ring,2.);
     gl_FragColor=vec4(rgb,clamp(rim+edge+scatter+.34*fog+.28*(1.-smoothstep(.47,.63,r)),0.,1.)*open);
     #include <colorspace_fragment>
    }`}),i=Mp(n,r,t,0,0,0,!1);return e<2?i.rotation.y=Math.PI*.5:i.rotation.x=Math.PI*-.25,i});return e=>{for(let n=0;n<4;n++){let r=i[n],a=n>=2,o=t.queue.find(e=>e.lane===n),s=o?o.at-t.elapsed:1/0,c=t.phase===`prep`&&(o||t.aliens.some(e=>e.lane===n));if(r.visible=!!c||t.active&&s<2.8,!r.visible)continue;let l=c?af(n):o,u=(o?.type===3?1.66:1)*(c?.89:.25+.92*G((2.8-s)/1.66,0,1));r.scale.setScalar(u),r.position.set(l.x,a?of(l.z):o?.type===3?3.55:c?1.92:1.64+o.order%3*.32,l.z),r.material.uniforms.open.value=c?.72:G(2.8-s,0,1),r.material.uniforms.t.value=e}}}let bh=V,xh=2*Math.PI,Sh=(e,t)=>e+K()*(t-e);function Ch(){let e=new ir,t=[],n=[],r=[],i=[0,.227,.356,.319,.25,.131,0];for(let e=0;e<7;e++){let a=e*3;for(let r of[-1,0,1]){t.push(r*i[e]+.031*Math.sin(e),i[e]*(r?.043:.287)-.031*Math.abs(e-3),e/5-.61);let a=r?1-e*.038:1.137;n.push(a,a,a*.829)}e<6&&r.push(a,a+3,a+1,a+1,a+3,a+4,a+1,a+4,a+2,a+2,a+4,a+5)}return e.setAttribute(`color`,new Kn(n,3)),e.setAttribute(`position`,new Kn(t,3)),e.setIndex(r),e.computeVertexNormals(),e}function wh(e,t){let n=[[Ch(),new xa({vertexColors:!0,side:2}),t?124:282],[new ia(.5),new ya({color:0xffffff,roughness:.672,metalness:.26}),t?106:192],[new $i(.48,.37,1),new ya({color:0xffffff,roughness:.372,metalness:.685}),t?58:126]].map(([t,n,r])=>{let i=new bi(t,n,r);return i.count=0,i.frustumCulled=!1,i.userData.noProbe=!0,i.instanceMatrix.setUsage(me),e.scene.add(i),i.receiveShadow=!0,{n:r,batch:i,live:[]}}),r=new Jt,i=new U;function a(e,t,r,i,a,o){let s=n[e],c=s.live;c.length>=s.n&&c.splice(0,1),c.push({p:t,v:r,col:i,size:a,age:0,ttl:o,rad:Sh(0,xh),spin:Sh(-2.7,2.7),roll:Sh(-1.4,1.4),bounce:0})}function o(e,n,r){let i=G(Math.round(24*Math.hypot(n,r)),5,t?21:44),o=[9089843,3960089,0x9a9b24,0xbfa637,6196260,5861417,0x99c33a];for(let t=0;t<i;t++){let t=e.position.clone(),i=Sh(0,xh),s=Sh(.517,1.82);t.x+=s*Math.cos(i),t.y=Sh(2.14,3.952)*e.scale.y,t.z+=s*Math.sin(i),a(0,t,new bh(Sh(-1.92,1.92)+n*Sh(2.6,6),Sh(-1.83,2.42),Sh(-1.92,1.92)+r*Sh(2.6,6)),o[Math.floor(K()*o.length)],Sh(.092,.21),Sh(3.441,6.624))}}function s(e,n,r=5321769){let i=Math.min(2.38,n),o=Math.ceil((t?9:17)*i);for(let t=0;t<o;t++){let n=t/o*xh+K()*.761,s=Sh(1.79,7.97)*Math.sqrt(i),c=t%3||e.y<.15,l=new bh(Math.cos(n)*s,Sh(.733,5.48)*i,Math.sin(n)*s),u=new bh(e.x,c?.049:e.y,e.z);u.addScaledVector(l,.047),a(c?1:2,u,l,c?[4406841,6906717,2368810,3617586][t%4]:t%2?r:7898261,c?Sh(.041,.147)*Math.sqrt(i):Sh(.094,.274)*i,Sh(2.67,7.66))}}function c(e,t,a){n.forEach(({live:t,batch:n},o)=>{let s=!o,c=Math.min(e,.089);for(let n=t.length-1;n>=0;n--){let r=t[n],{p:i,v:o,ttl:l,size:u,spin:d,rad:f}=r;if(r.age+=e,r.age>=l){t.splice(n,1);continue}if(r.bounce>=3)continue;if(s){let e=f+r.age*(4.327+d);o.x+=(Math.sin(e)*3+a*3.366)*c,o.z+=Math.cos(e*1.24)*c*4.821,o.y+=(Th(e)*2.037-6.33)*c,o.multiplyScalar(Math.exp(-c*1.647))}else o.y-=c*14,o.multiplyScalar(Math.exp(-c*.647));i.addScaledVector(o,c);let p=s?.027:.021+u*.229;i.y<=p&&(i.y=p,r.bounce++,s||o.lengthSq()<2.12?r.bounce=3:(o.y=Math.abs(o.y)*.39,o.z*=.624,o.x*=.624))}n.count=t.length,n.visible=!!t.length;for(let e=0;e<t.length;e++){let a=t[e],c=a.size*G((a.ttl-a.age)*1.583,0,1),l=a.rad+a.age*(a.spin*3.46+(s?4.19:13.99));r.position.copy(a.p),a.bounce>=3?r.rotation.set(.014,a.rad,.017):r.rotation.set(l,a.roll+l*.376,l*.731),r.scale.set(c*(o===2?.634:1),c*(o===1?.593:1),c),r.updateMatrix(),n.setMatrixAt(e,r.matrix),n.setColorAt(e,i.setHex(a.col))}n.count&&(n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0)})}function l(){for(let e of n)e.live.length=e.batch.count=0}return{foliage:o,fragments:s,update:c,clear:l,batches:n}}let Th=e=>Math.sin(e)**2;function Eh(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.translate(256,256);function n(e,n,r,i){let a=t.createRadialGradient(e,n,0,e,n,r);a.addColorStop(0,`rgba(15,12,10,`+i+`)`),a.addColorStop(.537,`rgba(27,20,17,`+i*.681+`)`),a.addColorStop(1,`rgba(30,20,18,0)`),t.fillStyle=a,t.fillRect(e-r,n-r,r*2,r*2)}n(0,0,184,.771);for(let e=0;e<28;e++)n(Sh(-86,86),Sh(-79,79),Sh(18,92),.374);function r(e,n,i,a,o,s=!1){let c=new Path2D;c.moveTo(e,n);let l=0;for(;l<a;){let t=Sh(5,16),a=i+Sh(-.661,.661);e+=Math.cos(a)*t,n+=Math.sin(a)*t,l+=t,c.lineTo(e,n),!s&&K()<.113&&r(e,n,i+Sh(-1,1),Sh(11,41),1.17,!0)}t.save(),t.translate(1.3,1.71),t.lineWidth=o*1.29,t.strokeStyle=`#b8a69673`,t.stroke(c),t.restore(),t.strokeStyle=`#171314e7`,t.lineWidth=o,t.stroke(c)}for(let e=0;e<17;e++)r(0,0,e/17*xh+K()*.115,Sh(92,218),Sh(1.412,3.99));for(let e=0;e<2400;e++){let n=K()*xh,r=K()**1.53*207,i=r*Math.cos(n),a=r*Math.sin(n),o=Sh(.437,3.16);t.fillStyle=e%4?`#211f1da8`:`#847562ac`,t.fillRect(i,a,o,o*.749)}let i=new Yi(e);return i.colorSpace=ue,i.anisotropy=4,i}let Dh=V,Oh=Math.PI*2,kh=(e,t)=>e+(t-e)*K(),Ah=e=>new Dh(e.x,e.y??0,e.z);function jh(e,t){let n=new oa(2,2),r=new Ao;r.index=n.index,r.setAttribute(`position`,n.attributes.position);let i={};for(let e of[`origin`,`motion`,`tint`,`phase`]){let n=i[e]=new fi(new Float32Array(4*t),4);n.setUsage(me),r.setAttribute(e,n)}let a=new Jr(r,new _a({transparent:!0,depthWrite:!1,toneMapped:!1,side:2,forceSinglePass:!0,blending:5,blendSrc:201,blendDst:205,vertexShader:`
   attribute vec4 origin, motion, tint, phase;
   varying vec2 st;
   varying vec4 col,info;
   void main(){
    vec4 center=modelViewMatrix*vec4(origin.xyz,1.);
    vec3 velocity=mat3(viewMatrix)*motion.xyz;
    float s=sin(phase.z),c=cos(phase.z);
    vec2 axis=phase.x<.5 ? normalize(velocity.xy+vec2(.001)) : vec2(c,s);
    vec2 tangent=vec2(-axis.y,axis.x);
    st=position.xy;col=tint;info=phase;
    center.xy+=origin.w*(tangent*st.x+axis*st.y*motion.w);
    gl_Position=projectionMatrix*center;
   }`,fragmentShader:`
   varying vec2 st;
   varying vec4 col,info;
   float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
   float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
   }
   void main(){
    float d=length(st);if(d>1.)discard;
    float age=info.y,kind=info.x,a=col.a,solid=1.;
    vec3 rgb=col.rgb;
    if(kind<.5){
      float glow=1.-smoothstep(.025,.42,abs(st.x));
      rgb=mix(rgb,vec3(1.,.93,.62),glow*.76);
      a*=(.2*(1.-d)+glow)*(1.-d*d);solid=.24;
    }else if(kind<2.5){
      vec2 q=st*3.7+info.w+vec2(age*1.7,age*1.21);
      float n=noise(q)*.49+noise(q*2.41+age)*.26+noise(q*5.78)*.151+noise(q*12.31+vec2(0.,age*3.7))*.099;
      float body=1.06-d+(n-.5)*.73;
      a*=smoothstep(.14,.47,body);
      if(kind<1.5){
       float h=body-age*.861+.261+smoothstep(.41,.742,n)*.334;
       vec3 embers=mix(vec3(.023,.019,.018),vec3(1.,.127,.002),smoothstep(-.019,.238,h));
       rgb=mix(embers,vec3(1.,.64,.072),smoothstep(.164,.64,h));
       rgb=mix(rgb,vec3(1.,.94,.758),smoothstep(.624,1.133,h));
       solid=.72+.25*age;
      }else{
       rgb*=.62+n*.81+st.y*.18;
       a*=.56+n*.4;
      }
    }else if(kind<3.5){
     float k=max(0.,1.-d);a*=k*k*k;solid=.02;
    }else{
     a*=1.-smoothstep(.76,.99,d+abs(st.x+.35*st.y)*.21);
     rgb*=.32+.77*abs(cos(info.z*2.));
    }
    gl_FragColor=vec4(rgb,1.);
    #include <colorspace_fragment>
    gl_FragColor=vec4(gl_FragColor.rgb*a,solid*a);
   }`}));e.add(a),a.userData.noProbe=!0,a.frustumCulled=!1,a.renderOrder=6,r.instanceCount=0;let o=[],s=new U;function c(e,n,r,i,a,c,l,u,d=1,f=1,p=0){o.length>=t||(s.setHex(i),o.push({kind:e,p:Ah(n),v:r,r:s.r,g:s.g,b:s.b,radius:a,duration:c,drag:l,gravity:u,opacity:d,stretch:f,age:-p,rot:kh(-3,3),spin:kh(-1,1)*(e===4?13:1.8),seed:K()*39}))}function l(e){let t=0;for(let n=o.length-1;n>=0;n--){let r=o[n],a=r.kind;if(r.age+=e,r.age<0)continue;if(r.age>=r.duration){o[n]=o[o.length-1],o.pop();continue}let s=r.p,c=r.v,l=r.age/r.duration,u=Math.min(r.age,e);s.addScaledVector(c,u),c.multiplyScalar(Math.exp(-u*r.drag)),c.y-=r.gravity*u,r.rot+=r.spin*u,s.y<.032&&r.gravity>0&&(s.y=.032,c.y=Math.abs(c.y)*.31,c.x*=.64,c.z*=.64);let d=a===1?.28+.97*Math.sin(l*2.31):a===2?.27+l:a===3?1+l*.5:a===4?1:1-.58*l,f=a===2?Math.min(1,l*9)*(1-l)**1.5:a===1?Math.min(1,(1-l)*1.65):a===4?Math.min(1,(1-l)*4):(1-l)**1.21,p=a===0?Math.min(18,1+c.length()*r.stretch):r.stretch;i.origin.setXYZW(t,s.x,s.y,s.z,d*r.radius),i.motion.setXYZW(t,c.x,c.y,c.z,p),i.tint.setXYZW(t,r.r,r.g,r.b,f*r.opacity),i.phase.setXYZW(t,a,l,r.rot,r.seed),t++}if(r.instanceCount=t,a.visible=t>0,t)for(let e of Object.values(i))e.clearUpdateRanges(),e.addUpdateRange(0,t*4),e.needsUpdate=!0}return{add:c,update:l,clear(){o.length=0,r.instanceCount=0},get count(){return r.instanceCount}}}function Mh(e){let t=/* @__PURE__ */ new Uint8Array(262144);for(let n=0;n<65536;n++){let r=(n%256+.5)/256*2-1,i=(Math.floor(n/256)+.5)/256*2-1,a=Math.hypot(r,i),o=Math.atan2(i,r),s=.5+.1*Math.sin(7*o)+.1*Math.sin(25*o)+.1*Math.sin(82*o)+K()*.23,c=e?(Math.exp(-(((a-.886)*67)**2))*.61+Math.exp(-(((a-.84)*15)**2))*.37)*s:G((1.04-a/(.49+s*.41))*1.2,0,1)*(.47+K()*.52);t.set([255,255,255,255*c],n*4)}let n=new ci(t,256,256);return n.magFilter=_,n.minFilter=y,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Nh(e,t){let{scene:n,trees:r,camera:i}=e,a=matchMedia(`(pointer:coarse)`).matches,o=wh(e,a),s=jh(n,a?620:1370),c=[],l=[],u=/* @__PURE__ */ new Map,d=Mh(!0),f=Eh(),p=Array.from({length:a?1:2},()=>{let e=new To(0xffa84c,0,7,2);return n.add(e),e}),m=r.map(e=>({tree:e,x:0,z:0,vx:0,vz:0,flutter:0,seed:K()*Oh,queue:[]}));function h(e,t,n,r=7){let i=p.reduce((e,t)=>e.intensity<t.intensity?e:t);i.intensity>n||(i.color.set(t),i.position.copy(e),i.power0=i.intensity=n,i.distance=r)}function g(e,t,n,r,i=.6){for(let a=0;a<n;a++){let n=new Dh(kh(-1,1),kh(-.47,1),kh(-1,1)).normalize().multiplyScalar(kh(.37,1)*r);s.add(0,e,n,a%4?t:0xfff2c1,kh(.027,.055),kh(.26,.57)*i+r*.018,1.7,10,1.22,kh(.24,.67))}}let _=-1,v=0;function y(t,r,i=1){let a=Fp(n,new Ir({map:d,color:i>0?0xffd9a2:9371647,transparent:!0,depthWrite:!1,toneMapped:!1,blending:2}),t.x,.077,t.z,2,2);if(a.userData.noProbe=!0,a.material.opacity=0,c.push({ring:a,age:0,dur:r/20,r}),i){e.facilities?.shock(t,r,i);for(let e of m){let n=e.tree.base.position,a=qd(n,t);if(a>r+1.4)continue;let o=G((1-a/(r+1.5))*i*2.1,.075,2.55);o>.26&&(v=1.31),e.queue.push({t:a/20,fx:(n.x-t.x)/(a+.01)*o,fz:(n.z-t.z)/(a+.01)*o})}}}function b(t,r=1,c=!1){let u=r*(c?1.27:1),d=Math.min(20,Math.ceil(u*8)),p=Ah(t);h(p,0xff9c36,84*u,6+u*2.2),y(p,Math.min(14,5.7+u*3.5),u),o.fragments(p,u,ef[t.type]?.hull),e.kick?.(u*.638*G(14/(3+i.position.distanceTo(p)),.28,1)),s.add(3,p,new Dh,0xff9125,3.11*u,.333,0,0,1.06),s.add(3,p,new Dh,0xffdba2,2.38*u,.148,0,0,1.34,2.35),g(p,0xff952f,Math.floor(19+u*14),12+u*6,1.31);let m=Math.min(16,Math.ceil(u*7.4));for(let e=0;e<m;e++){let t=Oh*e/m+kh(-.19,.19),n=new Dh(Math.sin(t),kh(-.343,1.284),Math.cos(t)).normalize().multiplyScalar(kh(8.632,14.219)*Math.sqrt(u));s.add(0,p,n.clone(),0xffbe48,.063*u,.489,2.136,12,1.31,.91);for(let e=0;e<4;e++){let t=.053*e,r=p.clone().addScaledVector(n,t),i=kh(.209,.337)*u*(1-e*.164);s.add(2,r,n.clone().multiplyScalar(.372),5064002,i*1.361,.918,2.58,-.782,.747,1.05,t),(!e||c)&&s.add(1,r,n.clone().multiplyScalar(.317),0xff8f36,i,.417,2.64,1.33,.87,.728,t)}}c&&(s.add(1,p,new Dh(.1,2.31,.07),0xffcc95,.77*u,.809,1.44,-.52,1.05,1.19,.096),s.add(3,p,new Dh(.1,1.52,0),0xff8c2a,2.428*u,.53,2,0,.79,1.57,.107));for(let e=0;e<d;e++){let t=new Dh(kh(-1,1),kh(-.44,1.2),kh(-1,1)).multiplyScalar(3.8*u);s.add(1,p,t.clone(),0xffffff,kh(.42,.85)*u,kh(.33,.58),4.3,-.55,.96,1,kh(0,.06)),s.add(2,p,t.clone().multiplyScalar(.81),e%2?4932673:7759969,kh(.66,1.26)*u,kh(.95,1.88),2.64,-1.28,.82,1,kh(.063,.23)),s.add(4,p,t.multiplyScalar(kh(1.28,2.7)),e%3?4534050:0xe7b479,kh(.025,.072)*u,kh(.64,1.56),1.2,14,1,kh(1.4,2.28))}if(p.y<4.7){if(l.length>=(a?21:36)){let e=l.shift().ring;e.removeFromParent(),e.material.dispose(),e.geometry.dispose()}let e=G(3.82*u,1.673,7.86),t=Fp(n,new Ir({color:0xffffff,map:f,transparent:!0,depthWrite:!1,opacity:.94}),p.x,.016,p.z,e,e);t.userData.noProbe=!0,t.rotation.z=K()*Oh,t.renderOrder=-2,l.push({ring:t,age:0,dur:69.7,r:1});for(let e=0;e<9;e++){let t=Oh*e/9,n=new Dh(Math.cos(t),.11,Math.sin(t));s.add(2,new Dh(p.x,.13,p.z).addScaledVector(n,.3),n.multiplyScalar(kh(5,10)),0xb29c79,kh(.52,.92)*u,.91,2.92,-.64,.59,1,.09)}}}function x(n,r,i,a,o){let c=[.563,.71,.763,1.197,1.332,1.036][Math.max(i,0)],l=c*(o?.48:1),u=Ah(r).sub(n).normalize();h(n,a,(o?2.32:10.3)*c,4.17);let d=new Dh(0,1,0).cross(u).normalize();if(i===3||i===4||i===5){for(let e of[-1,1]){let t=n.clone().addScaledVector(u,.06);s.add(0,t,d.clone().multiplyScalar(e*6.37),i===3?a:0xffdf85,l*.137,.147,1.43,0,1.36,.764),s.add(2,t,d.clone().multiplyScalar(e*3.761),0xb9b7ba,l*.286,.42,3.12,-.24,.63)}s.add(0,n.clone().addScaledVector(u,l*.428),u.clone().multiplyScalar(12),i===3?a:0xffc057,l*.124,.091,1.16,0,1.89,.579)}if(s.add(3,n,u.clone().multiplyScalar(2),a,l*1.46,.153,3,0,1.92),i>=3){g(n,a,7,6.55);for(let e=0;e<6;e++){let t=u.clone().multiplyScalar(kh(2,9)).add(new Dh(kh(-1,1),kh(-1,1),kh(-1,1)));i!==3&&s.add(1,n,t.clone(),a,l*kh(.108,.239),.106,3.5,-.15),(!o||e<2)&&s.add(2,n,t.multiplyScalar(.68),i===3?8710620:0x998e80,l*.37,.61,4,-1.4,.63)}}o?e.kick?.(c,!0):i>=3&&!t.pilot&&e.kick?.(.11*c)}let S=[4,5].map(e=>{let t=new Yt,n=e===5,r=new ya({color:0xe0832e,metalness:.66,roughness:.24,emissive:9053713}),i=new ya({color:0xe2e4de,metalness:.45,roughness:.28}),a=new Ir({color:0xffdf8c,toneMapped:!1}),o=(e,n,r)=>{let i=new Jr(e,n);return i.position.y=r,t.add(i),i};if(o(new ta(.061,.057,n?.48:.19,10),n?i:r,0),o(new na(.061,n?.193:.102,10),r,n?.325:.14),o(new ta(.066,.071,.065,10),a,n?-.226:-.105),n)for(let e=0;e<4;e++){let t=o(new $i(.151,.133,.021),r,-.188),n=e*Oh/4;t.position.x=Math.cos(n)*.067,t.position.z=Math.sin(n)*.067,t.rotation.y=-n}return t}),C=new Dh(0,1,0);function w(e,t){let r=S[+(e.kind===5)].clone();r.userData.noProbe=!0,r.visible=!1,n.add(r),u.set(e,{origin:t,last:t.clone(),body:r})}function T(e){for(let[e,n]of u){if(!t.shells.includes(e)){n.body.removeFromParent(),u.delete(e);continue}if(e.delay>0)continue;let r=n.origin.clone().sub(Ah(e.from)),i=Ah(e).addScaledVector(r,1-G(e.t/e.time,0,1)),a=e.kind===5,o=i.clone().sub(n.last),c=Math.ceil(o.length()/(a?.153:.32)),l=o.clone().normalize();n.body.position.copy(i),n.body.visible=!0,c>0&&n.body.quaternion.setFromUnitVectors(C,l),s.add(0,i.clone().addScaledVector(l,a?-.36:-.21),l.multiplyScalar(25),a?0xff8056:0xffd186,a?.078:.062,.049,0,0,1.48,.27),s.add(3,i,new Dh,a?0xff8447:0xffbf60,.49,.079,0,0,1.46);for(let e=0;e<Math.min(c,20);e++){let t=n.last.clone().lerp(i,e/c);a?s.add(2,t,new Dh(0,.37,0),0xc3c0b3,.225,.554,1,-.3,.46):s.add(3,t,new Dh,0xffb551,.16,.118,1,0,.79)}n.last.copy(i)}}function E(t,r){let i=Math.min(.09,t),u=e.weather?.wind??.2;for(let e of p)e.intensity*=Math.exp(-t*18);for(let e of m){let{base:n,tr:a,br:s,leaves:c}=e.tree,l=e.seed+r*1.58;for(let r=e.queue.length-1;r>=0;r--){let i=e.queue[r];(i.t-=t)>0||(e.queue.splice(r,1),e.vx+=i.fx,e.vz+=i.fz,e.flutter=Math.min(1.8,e.flutter+Math.hypot(i.fx,i.fz)),e.flutter>.158&&o.foliage(n,i.fx,i.fz))}let d=i;for(;d>0;){let t=Math.min(1/90,d);e.vx-=(e.x*89+e.vx*5.34)*t,e.vz-=(e.z*89+e.vz*5.34)*t,e.x=G(e.x+e.vx*t,-.18,.18),e.z=G(e.z+e.vz*t,-.18,.18),d-=t}e.flutter*=Math.exp(-i*3);let f=e.x+u*(.012+Math.sin(l)*.016),p=e.z+u*Math.cos(l*.52)*.015,m=n.rotation.y,h=Math.cos(m),g=Math.sin(m),_=f*g+p*h,v=p*g-f*h;a.rotation.set(_*.63,0,v*.63),s.rotation.set(_,0,v),c.rotation.set(_+e.flutter*.014*Math.sin(l*14),.006*u*Math.cos(l*4),v+e.flutter*.011*Math.cos(l*16))}for(let e of[c,l])for(let r=e.length-1;r>=0;r--){let i=e[r],a=(i.age+=t)/i.dur;a>=1?(n.remove(i.ring),i.ring.geometry.dispose(),i.ring.material.dispose(),e.splice(r,1)):e===c?(i.ring.scale.setScalar(i.r*a),i.ring.material.opacity=.91*(1-a)**1.4):i.ring.material.opacity=.947*(1-a**1.62)}v>0&&(v-=t,(v<=0||r-_>(a?.305:.172))&&(e.renderer.shadowMap.needsUpdate=!0,_=r)),e.facilities?.update(t,r,{p:s,scatter:g,flash:h}),o.update(t,r,u),T(t),s.update(t)}function D(){e.facilities?.reset();for(let e of u.values())e.body.removeFromParent();u.clear(),o.clear(),s.clear();for(let e of p)e.intensity=0;for(let e of[...c,...l])n.remove(e.ring),e.ring.geometry.dispose(),e.ring.material.dispose();c.length=l.length=0;for(let e of m)e.queue.length=0,e.x=e.z=e.vx=e.vz=e.flutter=0}return{p:s,solids:o,scars:l,blast:b,flash:h,muzzle:x,wave:y,launch:w,scatter:g,update:E,clear:D,springs:m}}let Ph=V,Fh=Math.PI,Ih=(()=>{let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.08,.97],[.18,.58],[.36,.2],[.69,.062],[1,0]])n.addColorStop(e,`rgba(255,255,255,`+t+`)`);return t.fillStyle=n,t.fillRect(0,0,128,128),new Yi(e)})();function Lh(e,t,n,r,i,a){let o=new kr(new hr({map:Ih,color:a,depthWrite:!1,transparent:!0,blending:2,toneMapped:!1}));return o.position.set(t,n,r),o.scale.set(i,i,1),e.add(o),o}let Rh=new ta(1,1,1,6),zh=new Ph(0,1,0),Bh=new Ph,Vh=new sa(.96,1,100),Hh=new aa(1),Uh=(e,t=!0)=>new Ir({color:e,transparent:t,blending:2,toneMapped:!1,side:2,depthWrite:!1});function Wh(e,t,n,r,i){let a=Bh.subVectors(n,t),o=a.length(),s=Mp(e,Rh,Uh(r),0,0,0,!1);return s.scale.set(i,o,i),s.position.copy(t).lerp(n,.5),s.quaternion.setFromUnitVectors(zh,a.normalize()),s}function Gh(e,t,n,r){let i=t.getObjectByName(n).clone();return i.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0,r&&e.material.name===`Ion`&&(e.material=e.material.clone(),e.material.emissive.setHex(r),e.material.color.setHex(r)))}),e.add(i),i}let Kh=e=>new Ph(e.x,e.y,e.z);function qh(e,t){let n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=new Ph;r.fillStyle=`white`,r.translate(128,128),r.scale(94,94);for(let n of[`Wraith`,...t===1?[`Swift`]:[],...t>=2?[`Fin`]:[],...t===3?[`Halo`]:[]]){let t=e.getObjectByName(n);t.updateWorldMatrix(!0,!0),t.traverse(e=>{if(!e.isMesh)return;let{index:t,attributes:{position:n}}=e.geometry,a=r=>i.fromBufferAttribute(n,t?t.getX(r):r).applyMatrix4(e.matrixWorld);for(let e=0;e<(t?t.count:n.count);e+=3){r.beginPath();for(let t=e;t<e+3;t++)a(t),r.lineTo(i.x,i.z);r.closePath(),r.fill()}})}let a=document.createElement(`canvas`);a.width=a.height=256;let o=a.getContext(`2d`);return o.filter=`blur(2.6px)`,o.drawImage(n,0,0),new Yi(a)}async function Jh(e,t){let n=await Vd(`armory.glb`),r=/* @__PURE__ */ new Map,i=[],a=Ip(e.scene),o=Ip(e.scene),s=/* @__PURE__ */ new Map;o.userData.noProbe=a.userData.noProbe=!0;let c=[],l=Nh(e,t),u=yh(o,t),d=/* @__PURE__ */ new Map,f=(e,t,n)=>(i.push({o:e,t:0,d:t,update:n}),e);function p(e){a.remove(e),e.traverse(e=>e.material?.dispose())}function m(e,t,n,r=.5){let i=Mp(a,Vh,Uh(t),e.x,.11,e.z,!1);i.rotation.x=-Fh*.5,e.y&&(i.position.y=e.y),f(i,r,e=>{i.scale.setScalar(n*(1-(1-e)**2)),i.material.opacity=1-e})}function h(e,t,n){let r=Ip(a,e.x,e.y,e.z),i=Lh(r,0,0,0,2.2,t),o=[];for(let e=0;e<n;e++){let n=Mp(r,Hh,Uh(e%3?t:0xfff6ce),0,0,0,!1),i=new Ph(Math.random()-.5,Math.random()-.24,Math.random()-.5).normalize();n.quaternion.setFromUnitVectors(zh,i),o.push([n,i.multiplyScalar(.4+Math.random()*2)])}f(r,.46,e=>{i.material.opacity=Math.max(0,1-e*5);for(let[t,n]of o)t.position.copy(n).multiplyScalar(e),t.position.y-=e*e*1.1,t.scale.set(.024*(1-e),.14*(1-e),.024*(1-e)),t.material.opacity=1-e})}function g(t,r=!1){let i=t.view;if(i.mech?.dispose(),i.mech=null,i.handset&&(i.handset.removeFromParent(),i.handset.traverse(e=>{e.material?.name===`Ion`&&e.material.dispose()})),i.handset=Ip(i.parent),i.handset.visible=i.inside,t.level){let e=Gh(i.handset,n,`Dock`,Jd[t.kind].color);e.scale.set(.38,.37,.414),e.position.set(.094,i.body.deck,i.body.cowl),e.traverse(e=>{e.castShadow=!1})}let a=Gh(i.handset,n,t.level?Jd[t.kind].id:`Handset`,Jd[t.kind]?.color??8581119);if(a.scale.setScalar(t.level?t.kind===3?.286:.31:.71),a.position.set(.094,i.body.deck+.102+(t.level?.036:0),i.body.cowl+(t.level?0:.165)),a.traverse(e=>{e.castShadow=!1}),i.nozzle=Ip(a,0,.054,t.level?-[1.068,.99,1.12,1.65,1.11,.826][t.kind]:-.39),i.kit&&(i.parent.remove(i.kit),i.kit.traverse(e=>{(e.material?.name===`Ion`||e.isSprite)&&e.material.dispose()}),i.kit=null,i.flash=0),!t.level)return;let o=i.kit=Ip(i.parent);i.chassis=Ip(o);let s=i.anchor=Ip(o,0,i.body.roof,i.body.mount),c=Jd[t.kind].color;Gh(s,n,`Dock`,c);let u=Ip(s);Gh(u,n,`Yoke`,c);let d=Ip(u,0,.46,0),f=Ip(d),p=Jd[t.kind].id;if(t.level>=3){for(let e of[-1,1]){let t=Gh(f,n,p,c);t.position.x=e*.23,t.scale.set(.72,.99,.88)}let e=Gh(i.chassis,n,`Arch`,c);t.model&&(e.scale.x=i.body.k,e.position.y=(i.body.skirt||.181)-.14,e.scale.z=i.body.length/4.7),t.model<2&&Gh(i.chassis,n,`Armor`+t.model,c)}else Gh(f,n,p,c);if(t.level>1){let e=Gh(i.chassis,n,`Skirt`,c);t.model&&(e.scale.x=i.body.k,e.position.y=(i.body.skirt||.203)-.14,e.scale.z=(i.body.rear-i.body.front)/2.872)}nh(i,t,c),t.level===6&&(i.mech=ah(e,t,l,r));let g=[1.068,.99,1.12,1.65,1.11,.82][t.kind]*(t.level>=3?.88:1),_=Ip(f,0,.055,-g);i.tips=t.level>=3?[-1,1].map(e=>Ip(f,e*.23,.055,-g)):[_],i.charge=Lh(f,0,.095,-g,.86,c),i.charge.visible=!1,Object.assign(i,{swivel:u,pitch:d,barrel:f,muzzle:_,deploy:+!r,flash:0}),u.rotation.y=t.x<0?.82:-.82,d.rotation.x=.09,r&&(m(t,c,3.2,.72),h(new Ph(t.x,1.85,t.z),c,9))}function _(e){let t=Ip(o),i=ef[e.type].scale;if(e.ground)return vh(t,e,Lh),t.shadow=Fp(o,new Ir({map:Ih,color:592140,transparent:!0,opacity:.86,depthWrite:!1}),e.x,.032,e.z,i*3.61,i*3.39),r.set(e,t),t;t.scale.setScalar(i);let a=Ip(t);Gh(a,n,`Wraith`),e.type===1&&(Gh(a,n,`Swift`),a.scale.set(.83,1.08,1.07)),e.type>=2&&Gh(a,n,`Fin`),e.type===3&&(t.halo=Gh(t,n,`Halo`),t.scan=Mp(o,Vh,Uh(0xff7b36),0,.038,0,!1),t.scan.rotation.x=-Fh/2);let s=ef[e.type];t.traverse(t=>{if(!t.isMesh)return;let n=t.material.name,r=n+e.type;if([`Carapace`,`Ember`,`Copper`,`Titanium`].includes(n)){if(!d.has(r)){let e=t.material.clone(),i=n===`Ember`,a=n===`Carapace`,o=a?s.hull:s.trim;e.color.setHex(o),e.emissive.setHex(o),e.metalness=a?.39:.53,e.roughness=.28,n===`Titanium`&&(e.color.setHex(3682116),e.emissive.setHex(2231061)),e.emissiveIntensity=i?2.15:a?.29:.19,d.set(r,e)}t.material=d.get(r)}}),t.eye=Lh(a,0,-.01,-.406,.96,s.trim),t.hot=Lh(a,0,.27,.09,.62,s.hull),t.frost=Lh(a,0,.23,0,2.9,4450559);let l=c[e.type]??=qh(n,e.type);return t.shadow=Fp(o,new Ir({map:l,color:1055015,transparent:!0,opacity:.4,depthWrite:!1}),e.x,.03,e.z,i*2.72*(e.type===1?.85:1),i*2.72*(e.type===1?.75:1)),t.traverse(e=>{e.castShadow=!1}),r.set(e,t),t}function v(e,t){let n=e.view;n.kit&&(n.swivel.rotation.y=Math.atan2(e.x-t.x,e.z-t.z)-e.yaw,n.pitch.rotation.x=G(Math.atan2(t.y-Qd(e),Math.hypot(t.x-e.x,t.z-e.z)),-.5,1.25))}function y(t,n,r,i=1,a=!1){let o=t.view,s=(Jd[t.kind]||Jd[0]).color,c=o.tips?.[i>0?0:1]||o.muzzle,u=new Ph(t.x,1.44,t.z);return o.kit&&(v(t,n),o.flash=.18,o.force=[.49,.71,.53,1.1,1.31,.8][t.kind],u=c.getWorldPosition(u)),r&&(o.handKick=.16,u=o.inside&&!t.mech?o.nozzle.getWorldPosition(new Ph):e.camera.localToWorld(new Ph(.28,-.48,-.837))),a||l.muzzle(u,n,t.kind,s,r),u}function b(e){let{c:t,to:n,manual:r,side:i}=e,a=y(t,n,r,i,i<0);l.launch(e,a)}function x(e,t,n,r){e.view;let i=(Jd[e.kind]||Jd[0]).color,o=t[0]?Kh(t[0]):n;if(!o)return;let s=y(e,o,r),c=e.kind===3,u=[s,...c&&n?[Kh(n)]:t.length?t.map(Kh):[o]],d=Ip(a),p=c?1.85:1;if(!r&&e.level>=3){let t=y(e,o,!1,-1,!0);Wh(d,t,o,i,.021),Lh(d,t.x,t.y,t.z,.91,i)}for(let t=1;t<u.length;t++){let n=u[t-1],a=u[t],o=e.kind===2?9:1,s=n;for(let t=1;t<=o;t++){let l=n.clone().lerp(a,t/o);t<o&&(l.x+=Math.random()*.33-.165,l.y+=Math.random()*.44-.22),Wh(d,s,l,i,(r?.011:.025)*p),Wh(d,s,l,0xfffdf7,(r?.005:.012)*p),(c||e.kind===0)&&(Wh(d,s,l,i,(r?.044:.074)*p).userData.glare=!0),s=l}if(c){let e=n.distanceTo(a),t=a.clone().sub(n).normalize(),r=t.clone().cross(zh).normalize(),o=r.clone().cross(t);for(let a=.12;a<e;a+=.19){let e=n.clone().addScaledVector(t,a).addScaledVector(r,Math.cos(a*6)*.095).addScaledVector(o,Math.sin(a*6)*.095);l.p.add(3,e,new Ph(0,.32,0),i,.175,.27,1,0,1.2)}}}Lh(d,s.x,s.y,s.z,r?.22:1.11,i),f(d,c?.229:.128,e=>d.children.forEach(t=>{t.material.opacity=(t.userData.glare?.164:t.geometry===Rh?.89:1)*(1-e*e)}));for(let e of t){let t=Kh(e);l.scatter(t,c?i:0xffbc69,c?13:5,c?8:5),l.p.add(3,t,new Ph,i,c?1.58:.95,.16,0,0,1.82),c&&m(t,i,1.12,.39)}e.kind===1&&t.length&&m(o,i,2.75+.55*e.level,.61)}function S(e){l.blast(e,ef[e.type].scale*.87,e.type>=2)}function C(e){let t=ef[e.type].hull;m(e,t,1.57,.65),l.p.add(3,e,new Ph,t,3,.53,0,0,1.58);for(let n=0;n<18;n++){let r=Math.PI*n/9;l.p.add(0,{x:e.x+Math.cos(r)*1.2,y:e.y,z:e.z+Math.sin(r)*1.2},new Ph(-Math.cos(r)*4,.21,-Math.sin(r)*4),t,.046,.41,.3,0,1.15,.65)}}function w(e){let t=e.heavy?0xff581a:3202815,n=Ip(a);Lh(n,0,0,0,e.heavy?1.48:.87,t),Mp(n,Hh,Uh(0xfff5db),0,0,0,!1).scale.setScalar(e.heavy?.129:.081),s.set(e,{o:n,old:Kh(e),color:t});let r=Kh(e);l.p.add(3,r,new Ph,t,1.39,.29,0,0,1.227),l.scatter(r,t,6,3)}function T(){for(let{o:e}of s.values())p(e);s.clear(),l.clear();for(let e of i)p(e.o);i.length=0}function E(n,a,c){u(a);for(let[e,n]of s){if(!t.incoming.includes(e)){p(n.o),s.delete(e);continue}let r=n.o.position.copy(e);for(let t=0;t<4;t++)l.p.add(3,n.old.clone().lerp(r,t/4),new Ph(0,.109,0),n.color,e.heavy?.353:.213,.135,0,0,.79);n.old.copy(r)}for(let[e,n]of r)t.aliens.includes(e)||(n.scan&&(o.remove(n.scan),n.scan.material.dispose()),n.tether&&(o.remove(n.tether),n.tether.traverse(e=>e.material?.dispose())),n.disposePrint?.(),o.remove(n,n.shadow),n.shadow.material.dispose(),n.eye.material.dispose(),n.hot.material.dispose(),n.frost.material.dispose(),r.delete(e));for(let i of t.aliens){let s=r.get(i)||_(i),c=a*2.8+i.id*2;if(s.position.set(i.x,i.y+(i.ground?0:.087*Math.sin(c)),i.z),s.rotation.order=`YXZ`,s.rotation.set(-.045+Math.cos(c*.6)*.042,i.aim,i.hit>0?.17:.087*Math.sin(c*.58)),s.walk&&(s.rotation.set(0,i.aim,0),s.walk(i,a,n)),s.halo){s.halo.rotation.y+=n*(i.warning>0?2.6:.65),s.scan.position.set(i.x,.04,i.z);let e=a*.59%1;s.scan.scale.setScalar(1+e*1.52),s.scan.material.opacity=.62*(1-e),i.warning>0&&(s.scan.scale.setScalar(1.45+3*i.warning/2.71),s.scan.material.opacity=.81+.17*Math.sin(a*17))}if(i.feeding&&i.hp>0&&!i.stun){if(!s.tether){let e=Kh(i),t=new Ph(0,1.34,Math.sign(i.z)*.49),n=s.tether=Ip(o);Wh(n,e,t,0xff5f19,.042),Wh(n,e,t,0xffd292,.012),Lh(n,0,t.y,t.z,1.5,0xff6f29);let r=Lh(n,0,0,0,.67,0xff9028);r.userData.packet=!0}let e=1-i.drain/1.63;s.tether.visible=!0;for(let t of s.tether.children)t.material.opacity=.23+e*.76,t.userData.packet&&t.position.copy(Kh(i)).lerp(new Ph(0,1.34,Math.sign(i.z)*.49),e*3%1)}else s.tether&&(s.tether.visible=!1);let u=e.sun.position;if(s.shadow.position.set(i.x-s.position.y*u.x/u.y,.028,i.z-s.position.y*u.z/u.y),i.ground&&s.shadow.position.set(i.x,.029,i.z),s.shadow.rotation.z=i.aim,s.shadow.material.opacity=i.ground?i.jump>0?.294:.97:(e.weather?.shadow??.53)/(1+.087*i.y),!i.ground&&t.active&&!i.feeding&&i.hp>0&&n>0&&(s.trail=(s.trail||0)+n)>.033){s.trail=0;let e=ef[i.type].scale,t=i.freeze?8843775:ef[i.type].hull,n=Math.sin(i.aim),r=Math.cos(i.aim);for(let a of[-1,1]){let o=new Ph(i.x+e*(n*.31+a*r*.18),s.position.y+.025,i.z+e*(r*.31-a*n*.18));l.p.add(3,o,new Ph(n,-.14,r),t,e*.34,i.dash?.61:i.type===1?.41:.28,.63,0,.91)}}s.eye.material.opacity=1.23+.2*Math.sin(c*1.8),s.frost.visible=i.freeze>0||i.stun>0,s.hot.material.opacity=.8+.2*Math.sin(c*1.5)}for(let e of t.cars){let r=e.view;if(r.collision.update(n,a,t,l),r.handKick=Math.max(0,(r.handKick||0)-n),r.handset.position.z=r.handKick**2*3,!r.kit)continue;r.deploy=Math.min(1,r.deploy+n*2);let i=1-(1-r.deploy)**3;if(r.anchor.scale.y=Math.max(.01,i),r.chassis.scale.set(.78+.22*i,1,.83+.17*i),r.chassis.position.y=(1-i)*.082,r.flash=Math.max(0,r.flash-n),r.barrel.position.z=(r.force||1)*.178*(r.flash/.18)**1.74,r.anchor.rotation.x=-.045*r.flash/.18*Math.sin(r.flash/.18*Fh),r.charge.visible=!!e.charge,e.charge&&(r.charge.material.opacity=1.3-e.charge.t*4,r.charge.scale.setScalar(.22+(1-e.charge.t/.24)*1.01)),e===t.pilot&&c)v(e,c);else{let n=t.target(e,lf(e)+6);n&&v(e,n)}r.mech&&r.mech.update(n,a,e===t.pilot)}l.update(n,a);for(let e=i.length-1;e>=0;e--){let t=i[e];t.t+=n,t.t>=t.d?(p(t.o),i.splice(e,1)):t.update(t.t/t.d)}}for(let e of t.cars)g(e);return{setVisible(e){o.visible=e},install:g,shoot:x,update:E,death:S,ring:m,clear:T,units:r,heat:l,launch:b,hostile:w,spawn:C,merge(e,t){g(e,!0),g(t);let n=Ip(a);Wh(n,new Ph(t.x,1.61,t.z),new Ph(e.x,1.85,e.z),0xffca73,.034),f(n,.7,e=>{n.children[0].material.opacity=1-e})}}}let Yh=V;var Xh=class{constructor(e,t){this.w=e,this.b=t,this.pos=new Yh,this.target=new Yh,this.ndc=new Yh,this.pointer={x:innerWidth/2,y:innerHeight/2},this.shake=0,this.punch=0,this.osc=0,this.motion=!matchMedia(`(prefers-reduced-motion: reduce)`).matches,e.kick=(e,t=!1)=>{this.motion&&(t&&(this.punch=Math.min(1.3,this.punch+.94*e)),this.shake=Math.min(1.08,this.shake+e*.74))},this.quality=1,this.yaw=.6,this.elevation=.67,this.r=22,this.jump=0,this.roof=!1,this.home(!0)}home(e=!1){let t=innerWidth/innerHeight;this.goTo({x:t<1.23?-1.26:-.52,z:t<1.23?-2.8:-1.14},t<1.23?-.58:.555,t<1.23?.79:.683,this.wide?22.4:23.8),this.atHome=!0,e&&(this.yaw=this.goalYaw,this.r=this.goalR,this.elevation=this.goalElev,this.pos.copy(this.target))}frameWave(e=!1){let t=this.b.wave;if(t===1)this.goalR=27,this.goalElev=.8,this.target.z=-2.56;else{this.target.set(0,0,t<5?-3.3:0),this.goalElev=t<5?.83:1.086,this.goalR=this.wide?t<5?34:41.6:36;let e=this.wide?.294:1.36;this.goalYaw=this.yaw+Math.atan2(Math.sin(e-this.yaw),Math.cos(e-this.yaw))}this.atHome=!0,e&&(this.pos.copy(this.target),this.r=this.goalR,this.elevation=this.goalElev,this.yaw=this.goalYaw)}goTo(e,t=this.yaw,n=this.elevation,r=this.r){this.atHome=!1,this.target.set(e.x,0,e.z),this.goalYaw=this.yaw+Math.atan2(Math.sin(t-this.yaw),Math.cos(t-this.yaw)),this.goalElev=n,this.goalR=r}get wide(){return innerWidth/innerHeight>1.14}focus(e,t=!1){let n=t?e.yaw+(e.z===0&&e.x>6?-.405:.439):this.goalYaw;this.goTo(e,n,t?.374:.72,t?this.wide?8.116:10.8:Math.min(this.goalR,20)),t&&(this.target.y=e.view.body.roof*.481+(e.level?.26:0),e.mech&&(this.target.y=2.17,this.goalR=this.wide?11.27:12.3,this.goalElev=.258))}rotate(e,t,n=!1){if(this.b.pilot||(this.atHome=!1),this.b.pilot)this.autoLens=!1,this.look-=e*.0045,this.tilt=G(this.tilt-t*.0038,-.64,1.22);else if(n){let n=this.r*.78/innerHeight;this.target.x=G(this.target.x+n*(Math.cos(this.yaw)*e+Math.sin(this.yaw)*t),-15,15),this.target.z=G(this.target.z+n*(Math.sin(this.yaw)*e-Math.cos(this.yaw)*t),-14,14)}else this.goalYaw+=e*.005,this.goalElev=G(this.goalElev+t*.004,.19,1.475)}zoom(e){this.b.pilot||(this.atHome=!1),this.b.pilot||(this.goalR=G(this.goalR*Math.exp(e*.0015),5.45,48))}enter(e){let t=this.w.camera;this.from=t.position.clone(),this.q=t.quaternion.clone(),this.fov=t.fov,this.jump=1,this.dur=this.b.pilot?.42:.72,this.autoLens=!1,this.b.pilot=e,this.look=0,this.tilt=-.089,this.roof=!1;let n=this.b.target(e,42);if(n){let t=Math.atan2(e.x-n.x,e.z-n.z)-e.yaw,r=Math.atan2(Math.sin(t),Math.cos(t));Math.abs(r)<1.08&&(this.look=G(r*.35,-.34,.34))}this.pointCenter()}exit(e=!1){if(!this.b.pilot)return;let t=this.w.camera;this.from=t.position.clone(),this.q=t.quaternion.clone(),this.fov=t.fov,this.jump=+!e,this.dur=.62,this.b.pilot=null,this.roof=!1,this.showInside(null)}pointCenter(){this.pointer.x=innerWidth/2,this.pointer.y=innerHeight/2}showInside(e){for(let t of this.w.cars)t.inside!==(t.data===e)&&t.enter(t.data===e),t.kit&&(t.kit.visible=t.data!==this.b.pilot),t.handset&&(t.handset.visible=t.data===e)}project(e,t,n){let r=this.ndc.set(e,t,n).project(this.w.camera);return{x:(r.x*.5+.5)*innerWidth,y:(.5-r.y*.5)*innerHeight,front:r.z<1&&r.z>-1}}aim(){let e=this.pointer,t=new Yh(e.x/innerWidth*2-1,1-e.y/innerHeight*2,.45).unproject(this.w.camera).sub(this.w.camera.position).normalize(),n=this.w.camera.position,r=42;return t.y<-.001&&(r=G((n.y-.067)/-t.y,1.6,42)),n.clone().addScaledVector(t,r)}align(e){let t=this.b.pilot;if(!t||!e)return;this.autoLens=!1;let n=t.view.parent.localToWorld(t.mech?new Yh(0,3.676,0):new Yh(...t.view.body.seat)),r=Math.atan2(n.x-e.x,n.z-e.z)-t.yaw;this.look=Math.atan2(Math.sin(r),Math.cos(r));let i=!t.mech&&(this.roof||this.look>.445||this.look<-.94||e.high&&e.y>3);i&&(this.autoLens=!0,this.look=Math.atan2(t.x-e.x,t.z-e.z)-t.yaw),this.tilt=Math.atan2(e.y-(i?t.view.body.roof+.56:n.y),Math.max(.25,qd(i?t:n,e))),this.pointCenter()}update(e){let t=this.w,n=t.camera,r=this.b.pilot,i=1-Math.exp(-e*10);if(this.yaw+=(this.goalYaw-this.yaw)*i,this.r+=(this.goalR-this.r)*i,this.elevation+=(this.goalElev-this.elevation)*i,this.pos.lerp(this.target,i),this.jump=Math.max(0,this.jump-e/(this.dur||1)),r){this.look=Math.atan2(Math.sin(this.look),Math.cos(this.look));let e=r.view.mech?.t??0,t=Ze.smoothstep(e,.055,.914),i=r.mech||e>.005,a=i||this.autoLens||this.roof||Math.abs(this.look)>1.23||this.tilt>.35||this.tilt<-.24;this.optics=a,this.showInside(a||this.jump>.16?null:r);let o=a&&!i?new Yh(0,r.view.body.roof+.56,0):new Yh(...r.view.body.seat);i&&o.lerp(new Yh(0,3.676,0),t),n.position.copy(r.view.parent.localToWorld(o)),n.rotation.order=`YXZ`,n.rotation.set(this.tilt,r.yaw+this.look,0),n.fov=a?62:this.wide?70:76,n.near=.025}else{let e=this.r*Math.cos(this.elevation);n.position.set(this.pos.x+Math.sin(this.yaw)*e,this.pos.y+this.r*Math.sin(this.elevation),this.pos.z-Math.cos(this.yaw)*e),n.lookAt(this.pos),n.fov=this.wide?40:54,n.near=.085}if(this.jump>0){let e=this.jump*this.jump*(3-2*this.jump);n.position.lerp(this.from,e),n.position.y+=Math.sin(Kd*e)*(this.dur===.42?3.3:1.9),n.quaternion.slerp(this.q,e),n.fov+=(this.fov-n.fov)*e,n.fov+=Math.sin(Kd*e)*6}if(this.osc+=e,this.punch*=Math.exp(-e*14),this.shake*=Math.exp(-e*10.1),!this.jump&&this.motion&&(this.shake>2e-4||this.punch>2e-4)){let e=this.shake**1.62*(r?.0072:.0032),t=r?this.punch:0;n.rotateX(t*.033+Math.sin(this.osc*117)*e),n.rotateY(Math.cos(this.osc*136)*e*.61),n.rotateZ(Math.sin(this.osc*75)*e*.67),n.fov+=t*.87+e*22}n.updateProjectionMatrix(),n.updateMatrixWorld();for(let e of t.cars){let t=n.position.distanceTo(e.parent.position);e.detail(t<(innerWidth>800?29:24.75),t)}let a=r?new Yh(r.x,1,r.z):this.pos,o=new Zo(n.position,a),s=new Yh;for(let e of t.trees){let t=e.base.position.clone();t.y+=e.base.scale.y*3.15,o.closestPointToPoint(t,!0,s);let i=n.position.distanceTo(t)<e.base.scale.y*2.05||!r&&t.distanceTo(s)<e.base.scale.y*1.71&&s.distanceTo(a)>2.4;e.leaves.visible=e.tr.visible=e.br.visible=!i}}};let Zh=Math.PI,Qh=Zh*2;function $h(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.translate(64,64);let n=(e,n)=>{let r=t.createLinearGradient(-32,-42,34,51);n.forEach((e,t)=>r.addColorStop(t/(n.length-1),e)),t.fillStyle=r,t.beginPath(),t.arc(0,0,e,0,Qh),t.fill()};n(59,[`#fffad4`,`#d88910`,`#ae4805`]),n(55,[`#ffc444`,`#fffed6`,`#ffc337`,`#ffd573`]),n(46,[`#b86c07`,`#fda727`]),n(42,[`#f6b223`,`#f28304`,`#ffcf43`]);for(let e=0;e<22;e++)t.rotate(Qh/22),t.fillStyle=`#ffe68b`,t.fillRect(-2,48,4,5);t.rotate(-Qh);function r(e,n){t.fillStyle=n,t.beginPath();for(let n=0;n<10;n++){let r=n*Zh/5,i=n%2?17:34;t.lineTo(i*Math.sin(r),e-i*Math.cos(r))}t.closePath(),t.fill()}return r(5,`#a95106`),r(0,`#fff6ad`),e}function eg(e,t,n,r){let i=$h(),a=document.querySelector(`#score`),o=document.querySelector(`#tally`),s=[],c=0,l=0,u=null,d=0;function f(){let t=Math.max(0,e.score-c).toLocaleString(`en-US`);a.textContent!==t&&(a.textContent=t)}function p(){let e=o.querySelector(`svg`)?.getBoundingClientRect();return e?.width&&(u={x:e.left+e.width*.5,y:e.top+e.height*.5}),u||{x:42,y:83}}function m(t,r){let i=t.reward||0;if(!i)return;if(n.photo){Rf(`coin`,0,.72,.36);return}let a=G(r.front?r.x:innerWidth*.5,18,innerWidth-18),o=G(r.front?r.y:innerHeight*.69,34,innerHeight-36),l=t.type===3?7:t.type===6||t.combo>4?4:3;s.push({x:a,y:o,n:i,t:0,count:l,paid:!1,at:e.time}),c+=i}function h(e){if(c-=e.n,e.paid=!0,d=(l>.49?d:0)+e.n,l=1,f(),Rf(e.count>=4?`coins`:`coin`,-.36,.82),t.motion){for(let e of o.getAnimations())e.cancel();o.animate([{transform:`scale(1)`,boxShadow:`0 0 0 0 #ffdf6b55`},{transform:`scale(1.108)`,boxShadow:`0 0 18px #ffb11af0`,backgroundColor:`#735023e3`,offset:.29},{transform:`scale(1)`,boxShadow:`0 0 0 10px #ffdf6b00`}],{duration:399,easing:`ease-out`})}}function g(a){if(!s.length&&!l)return;r.save();let c=p(),u=innerHeight<510,f=t.motion?.624:.04;l=Math.max(0,l-a*1.87);for(let o=s.length-1;o>=0;o--){let l=s[o];if(l.t=Math.max(l.t+Math.max(0,a),e.time-l.at),l.t>=f&&!l.paid&&h(l),l.t>=f+.305||!t.motion&&l.paid)s.splice(o,1);else if(!n.photo&&t.motion)for(let e=0;e<l.count;e++){let t=G((l.t-e*.049)/f,0,1);if(t<=0||t>=1)continue;let n=e-(l.count-1)/2,a=t=>{let r=t*t*(2-t),i=Math.sin(t*Zh);return[l.x+(c.x-l.x)*r+i*n*(u?19:29),l.y+(c.y-l.y)*r-i*Math.min(110+e*13,innerHeight*.244)]},[o,s]=a(t),d=(u?9:13)*Math.min(t*9,1)*(1.08-.46*t),[p,m]=a(Math.max(0,t-.065)),h=r.createLinearGradient(p,m,o,s);h.addColorStop(0,`#ffac1600`),h.addColorStop(1,`#ffe6a3e8`),r.lineWidth=d*.51,r.strokeStyle=h,r.beginPath(),r.moveTo(p,m),r.lineTo(o,s),r.stroke(),r.save(),r.translate(o,s),r.rotate(.38*Math.sin(t*Zh*2+e)),r.scale(.22+.78*Math.abs(Math.cos(t*Zh*3+e*.7)),1),r.shadowColor=`#ffaf23`,r.shadowBlur=8,r.drawImage(i,-d,-d,2*d,2*d),r.restore()}}if(l&&t.motion&&!n.photo){let e=1-l;r.translate(c.x,c.y),r.fillStyle=`#fff4bd`,r.globalAlpha=G(l*2.6,0,1);for(let t=0;t<12;t++)r.rotate(Zh/6),r.fillRect(0,15+e*(t%2?22:13),1.59,7*l);let t=o.getBoundingClientRect();r.font=`bold `+(u?13:16)+`px system-ui`,r.textAlign=`left`,r.lineWidth=3,r.strokeStyle=`#623c0b`,r.strokeText(`+`+d,t.right-c.x+8,6-e*14),r.fillText(`+`+d,t.right-c.x+8,6-e*14)}r.restore()}return{pop:m,sync:f,draw:g,get pending(){return c},reset(){c=l=d=s.length=0,f()}}}function tg(e,t,r,i){let a=[],o=(e,n)=>t.project(e.x,n??e.y,e.z);function s(e,t,n,r,a){let s=e.map(e=>o(e));if(s.some(e=>!e.front))return;let c=innerHeight<540;i.save(),i.lineJoin=`round`,i.lineCap=`round`,i.shadowColor=`#270d0aaa`,i.shadowBlur=2,i.globalAlpha=r?.98:a?.85:.42,i.beginPath(),i.moveTo(s[0].x,s[0].y);for(let e of s.slice(1))i.lineTo(e.x,e.y);if(i.lineWidth=a?4.45:1.8,i.strokeStyle=`#22091663`,i.stroke(),i.lineWidth=a?c?1.91:2.29:1.18,i.strokeStyle=n,i.setLineDash(a?[9,7]:[3,5]),i.lineDashOffset=-t*23,i.stroke(),i.setLineDash([]),a){let e=t*(c?28:37)%(c?66:87);for(let t=1;t<s.length;t++){let r=s[t-1],a=s[t],o=a.x-r.x,l=a.y-r.y,u=Math.hypot(o,l);if(!(u<.1)){for(;e<u;){i.save(),i.translate(r.x+o*e/u,r.y+l*e/u),i.rotate(Math.atan2(l,o));let t=c?.93:1.15;i.scale(t,t),i.beginPath(),i.moveTo(-6,-6),i.lineTo(6,0),i.lineTo(-6,6),i.lineTo(-2,0),i.closePath(),i.fillStyle=n,i.fill(),i.restore(),e+=c?66:87}e-=u}}}i.restore()}function c(t,o,s,c,l,u){let d=innerWidth,f=innerHeight,p=f<540||d<720,m=p?13:28,h=u?`#f3a3ff`:`#ff9861`,g=e.active&&l<=2.5,_=n(rf[s]+(u?`空域`:`入口`),[`West gate`,`East gate`,`North air`,`South air`][s])+(g?`  `+Math.max(.1,l).toFixed(1)+`s`:`  ×`+c);i.font=`650 `+(p?11:12)+`px system-ui`;let v=Math.ceil(i.measureText(_).width)+(p?30:38),y=p?24:29,b=m+v*.5,x=d-b,S=f<540?82:d<675?132:129,C=f-(p?84:112);r.selection&&(S=f<540?72:S,C=Math.max(S+y+3,f-(p?145:250)));let w=(t.x-d*.5)*(t.front?1:-1),T=(t.y-f*.5)*(t.front?1:-1),E=Math.atan2(T,w),D=d*.5+w,O=f*.5+T,k=!t.front||D<0||D>d||O<37||O>f-38;if(k){let e=Math.min((d*.5-b)/Math.max(1e-4,Math.abs(Math.cos(E))),Math.max(10,f*.5-(Math.sin(E)<0?S:f-C))/Math.max(1e-4,Math.abs(Math.sin(E))));D=d*.5+e*Math.cos(E),O=f*.5+e*Math.sin(E)}D=G(D,b,x),O=G(O-(k?0:25),S,Math.max(S,C)),D>d-135&&O>f-(p?214:270)&&(D=Math.min(D,d-(p?62:87)-v*.5));let A=(e,t)=>!a.some(n=>e+v*.5+3>n.left&&e-v*.5-3<n.right&&t+y*.5+4>n.top&&t-y*.5-4<n.bottom);if(!A(D,O)){let e=[];for(let t of[0,1,-1,2,-2,3,-3])for(let n of[0,1,-1,2,-2]){let r=G(D+n*(v+7),b,x),i=G(O+t*(y+8),S,Math.max(S,C));A(r,i)&&e.push([r,i,Math.hypot(r-D,i-O)])}e.sort((e,t)=>e[2]-t[2]),e.length&&([D,O]=e[0])}a.push({left:D-v/2,right:D+v/2,top:O-y/2,bottom:O+y/2}),i.save(),i.shadowColor=`#16112096`,i.shadowBlur=7,k||(i.save(),i.translate(t.x,t.y),i.scale(1,.5),i.beginPath(),i.ellipse(0,0,14+o%1*6,14+o%1*6,0,0,Math.PI*2),i.strokeStyle=h,i.lineWidth=2,i.stroke(),i.beginPath(),i.arc(0,0,9,0,6.29),i.fillStyle=h+`5a`,i.fill(),i.restore(),i.beginPath(),i.moveTo(D,O),i.lineTo(t.x,t.y),i.strokeStyle=h,i.lineWidth=1,i.stroke()),i.translate(Math.round(D),Math.round(O)),i.beginPath(),i.roundRect(-v*.5,-y*.5,v,y,y*.5),i.fillStyle=g?`#381c22eb`:`#201b20dd`,i.fill(),i.strokeStyle=h+(g?`f0`:`a0`),i.lineWidth=1,i.stroke(),i.shadowBlur=0,i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=g?`#fff5e7`:h,i.fillText(_,7,.55),i.translate(14-v*.5,0),i.rotate(k?E:Math.PI*.5),i.fillStyle=h,i.beginPath(),i.moveTo(5,0),i.lineTo(-4,-4.7),i.lineTo(-2,0),i.lineTo(-4,4.7),i.closePath(),i.fill(),i.restore()}return(n,i)=>{if(!i||r.modal||r.photo||t.jump>.16)return;let l=[];a.length=0;for(let e of[`story`,`notice`,`radio`,`tally`,`sky`,`panel`,`side`,`lens`,`trigger`,`pilotControls`,`goArea`,`modes`]){let t=document.getElementById(e);if(!t||t.hidden)continue;let n=t.getBoundingClientRect();n.width&&n.height&&a.push(n)}for(let t=0;t<4;t++){let i=e.aliens.filter(e=>e.lane===t&&e.hp>0),a=e.queue.filter(e=>e.lane===t);if(!i.length&&!a.length)continue;let c=t>1,u=af(t),d=Math.sign(c?u.z:u.x),f={x:u.x,y:c?7.55:.12,z:u.z},p={x:0,y:c?1.9:.12,z:d*(c?2.81:0)};c||(p.z=-2.88);let m={x:c?0:d*.92,y:c?of(d*6.1):.12,z:c?d*6.1:-6.05},h=c?`#f7b4ff`:`#ffb56c`,g=a.length?a[0].at-e.elapsed:1/0,_=e.active&&g<2.5;if(!e.pilot){let t=c?[f,{x:0,z:d*12,y:7.55},m,p]:[f,m,p];(a.length||!e.active)&&s(t,n,h,_,!0);for(let t of i){let o=t===e.mark||t===r.target;if(!o&&a.length&&i.length>1&&t!==i[0]||t.feeding)continue;let l=[{x:t.x,y:o||c?t.y:.13,z:t.z},...t.path.slice(t.stage).map(e=>({...e,y:c?of(e.z):o?t.y:.13}))];qd(t,e.hero)>3.3&&s(l,n,ef[t.type].rim,o,o||a.length===0)}}if(a.length&&(!e.pilot||_)&&(!r.selection||!e.active||_)){let r=_?{x:a[0].x,y:c?of(a[0].z):.14,z:a[0].z}:f;l.push([o(r),n,t,e.active?a.length:a.length+i.length,g,c])}}for(let e of l)c(...e)}}let ng=Math.PI,rg=2*ng,ig=V;function ag(e){let t=document.createElement(`canvas`);t.width=512,t.height=1024;let n=t.getContext(`2d`);n.fillStyle=`#38e9ee20`,n.strokeStyle=`#edffff`,n.lineWidth=5,n.shadowBlur=20,n.shadowColor=`#01ffff`,n.beginPath(),n.roundRect(28,25,456,974,133),n.fill(),n.stroke(),n.stroke(),n.lineWidth=9,n.setLineDash([52,319]),n.stroke();let r=new Yi(t);r.colorSpace=ue;let i=new Ir({map:r,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.92,color:8912879}),a=Ip(e.scene),o=Fp(a,i,0,.045,0,2.83,5.6),s=Fp(a,i.clone(),0,.043,0,2.8,5.59);a.userData.noProbe=!0,s.material.color.set(0xffffdd);let c=new Ir({color:8124652,transparent:!0,opacity:.1,depthWrite:!1,toneMapped:!1}),l=Mp(a,new ea(1,120),c,0,.038,0,!1);l.rotation.x=-ng/2;let u=Mp(a,new sa(.995,1,160),c.clone(),0,.041,0,!1);return u.rotation.x=-ng/2,u.material.opacity=.75,(e,t,n,r,i)=>{if(a.visible=!t,t||(o.material.opacity=.86+Math.sin(n*2)*.12,s.visible=!!e,u.visible=l.visible=!!e,!e))return;s.position.set(e.x,.05,e.z);let c=r||lf(e);for(let t of[u,l])t.visible=c>0,t.position.x=e.x,t.position.z=e.z,t.scale.setScalar(c),t.material.color.setHex(i?0xffbb61:7466726)}}function og(e,r,i,a,o){let s=document.querySelector(`#pins`),l=document.querySelector(`#hud`),u=l.getContext(`2d`),d=tg(r,i,a,u),f=ag(e),p=[],m=[],h={r:1},g=eg(r,i,a,u),_=null;for(let e=0;e<r.cars.length;e++){let t=document.createElement(`button`);t.onclick=()=>o(r.cars[e]),t.onpointerenter=()=>{_=r.cars[e]},t.onpointerleave=()=>_=null,s.append(t),p.push(t)}function v(){h.r=Math.min(devicePixelRatio,2),l.width=Math.round(innerWidth*h.r),l.height=Math.round(innerHeight*h.r),u.setTransform(h.r,0,0,h.r,0,0)}function y(t,n){let i=1/0,a=null,o=new Vo;o.setFromCamera({x:2*t/innerWidth-1,y:1-2*n/innerHeight},e.camera);for(let t of r.cars){let{x:n,z:r}=t,s=t.view.body,c=t.mech?1.06:s.length*.5,l=t.mech?4.39:s.roof+(t.level?.782:0),u=o.ray.intersectBox(new bn(new ig(n-1.054,0,r-c),new ig(n+1.054,l,r+c)),new ig);if(!u)continue;let d=u.distanceTo(e.camera.position);d<i&&(i=d,a=t)}return a}function b(t){let n=a.eq.units.get(t)?.position.y??t.y,r=i.project(t.x,n,t.z),o=ef[t.type].radius;return r.size=G(innerHeight*.5*o/(Math.tan(e.camera.fov*ng/360)*e.camera.position.distanceTo(new ig(t.x,n,t.z))),8,146),r}function x(e,t,n=!1){let i=null,a=1/0;for(let o of r.aliens){let r=b(o),s=Math.hypot(r.x-e,(r.y-t)*1.16)/(r.size*1.17+(n?18:7));o.hp>0&&r.front&&s<1&&s<a&&(a=s,i=o)}return i}function S(t){let n=new Zo(e.camera.position,new ig(t.x,t.mech?3.832:t.view.body.roof+.375,t.z)),r=new ig,i=new ig;for(let t of e.trees){if(!t.leaves.visible)continue;let e=t.base.scale.y;if(i.copy(t.base.position),i.y+=e*3.14,n.closestPointToPoint(i,!0,r),r.distanceTo(i)<e*1.55&&r.distanceTo(n.end)>1.01)return!0}return!1}function C(){let o=a.selection,s=a.merging?r.donors(o):[],c=e.camera;for(let e=0;e<p.length;e++){let l=p[e],u=r.cars[e],d=u===r.hero;if(r.pilot||i.jump>.05||a.photo||a.merging&&!s.includes(u)){l.hidden=!0;continue}let f=i.project(u.x,u.mech?4.23:u.view.body.roof+(u.level?.83:.32),u.z),m=f.front&&f.x>20&&f.x<innerWidth-20&&f.y>(innerWidth<670?120:104)&&f.y<innerHeight-(o?142:80),h=Math.hypot(c.position.x-u.x,c.position.y,c.position.z-u.z),g=!u.level&&!d,v=a.merging||o===u||a.hover===u||_===u;if(!m||!v&&!d&&S(u)||!v&&!d&&(h<6||g&&(r.active||i.r<10)||i.r>30&&g)){l.hidden=!0;continue}l.hidden=!1;let y=(a.merging?`donor`:d?`hero`:u.level?`armed`:`empty`)+(o===u?` sel`:``);(l.className!==y||u.kind!==l.knd||l.en!==t)&&(l.en=t,l.className=y,l.knd=u.kind,l.innerHTML=a.merging?np(`fuse`):d?np(`shield`)+n(`本车`,`P17`):np(u.level?`up`:`plus`),l.setAttribute(`aria-label`,u.id+(d?n(` 本车`,` Base`):``)+` `+(u.level?n(`升级`,`Upgrade`):n(`改装`,`Equip`)))),l.style.transform=`translate3d(`+Math.round(f.x)+`px,`+Math.round(f.y-(d?31:23))+`px,0) translate(-50%,-50%)`}}function w(e,t,n,r,i=1.7){u.strokeStyle=r,u.lineWidth=i,u.beginPath();for(let r of[-1,1])for(let i of[-1,1])u.moveTo(e+r*n*.6,t+i*n*.65),u.lineTo(e+r*n,t+i*n*.65),u.lineTo(e+r*n,t+i*n*.31);u.stroke()}function T(e,t){let o=innerWidth,s=innerHeight;if(u.clearRect(0,0,o,s),C(),d(t,!a.report&&!r.finished),f(a.photo?null:a.selection||a.hover,r.pilot||a.photo,t,a.preview,a.merging),g.draw(e*a.speed),a.photo||i.jump>.1)return;a.radio.draw(u,i),u.save();for(let e of r.cars){if(e.hull>=100||e===r.pilot||a.report)continue;let t=i.project(e.x,e.mech?4.63:e.view.body.roof+.261,e.z);if(!t.front)continue;let o=s<450?39:52;u.fillStyle=`#1d0e10b0`,u.fillRect(t.x-o*.5-1,t.y-1,o+2,5),u.fillStyle=e.hull>45?`#ffcd73`:`#ff6750`,u.fillRect(t.x-o*.5,t.y,o*e.hull/100,3),e.offline>0&&(u.textAlign=`center`,u.font=`650 12px system-ui`,u.fillStyle=`#ffdb97`,u.fillText(n(`抢修 `,`Repair `)+Math.ceil(e.offline)+`s`,t.x,t.y+18))}for(let e of r.aliens){if(!e.lock||e.stun>0||e.freeze>0)continue;let t=i.project(e.aimAt.x,e.aimAt.y,e.aimAt.z),r=i.project(e.x,e.y+.255,e.z);t.front&&(u.save(),u.lineWidth=1.6,u.setLineDash([4,6]),u.strokeStyle=`#ff5a31db`,r.front&&(u.beginPath(),u.moveTo(t.x,t.y),u.lineTo(r.x,r.y),u.stroke()),u.setLineDash([]),u.lineWidth=2.2,u.beginPath(),u.arc(t.x,t.y,9+Math.max(0,e.windup)*19,0,rg),u.stroke(),e.type===6&&(u.textAlign=`center`,u.font=`700 12px system-ui`,u.fillStyle=`#ffdba3`,u.fillText(n(`炮击  `,`Shell  `)+e.windup.toFixed(1),t.x,t.y-28)),u.restore())}u.restore();let l=i.pointer,p=r.pilot?x(l.x,l.y,!0):a.target,h=1/0,_=null;u.shadowColor=`#060d13c0`,u.shadowBlur=4;for(let e of r.aliens){if(e.hp<=0||a.report)continue;let t=b(e),i=Math.max(17,t.size*1.37),l=t.x,d=t.y;if(!t.front||l<10||l>o-10||d<24||d>s-30){let n=qd(e,r.hero);(r.active||r.wave>1)&&n<h&&(h=n,_=t);continue}let f=e===p||e===r.mark,m=e.freeze>0?`#81ebff`:f?`#fff3cd`:ef[e.type].rim;if((f||r.pilot||e.type===3)&&w(l,d,i,m,f?2:1.15),!r.active&&!f&&e.type!==3&&!r.pilot){if(e!==r.aliens[0]&&(!e.ground||o<820))continue;u.font=`650 `+(s<510?11:12)+`px system-ui`,u.textAlign=`center`;let a=c(ef[e.type].name)+`  ·  `+ef[e.type].points+n(` 分`,` pts`),d=u.measureText(a).width+19,f=t.y-i*.78-26;u.fillStyle=`#231519d9`,u.beginPath(),u.roundRect(l-d*.5,f,d,22,12),u.fill(),u.fillStyle=m,u.fillText(a,l,f+15);continue}let g=e.type===3?92:G(i*1.68,22,58);d-=i*.76+7,u.fillStyle=`#130f13b0`,u.fillRect(l-g/2-1,d-1,g+2,5),u.fillStyle=m,u.fillRect(l-g/2,d,g*e.hp/e.max,3),(e.type===3||f)&&(u.textAlign=`center`,u.font=`600 12px system-ui`,u.fillText((e===r.mark?n(`集火 · `,`Focus · `):``)+c(ef[e.type].name),l,d-7))}if(_){let e=Math.atan2(_.y-s/2,_.x-o/2)+(_.front?0:ng),t=Math.min((o*.5-32)/Math.abs(Math.cos(e)),(s*.5-96)/Math.abs(Math.sin(e)));u.save(),u.translate(o/2+Math.cos(e)*t,s/2+Math.sin(e)*t),u.rotate(e),u.fillStyle=`#ff9b59`,u.beginPath(),u.moveTo(8,0),u.lineTo(-6,-7),u.lineTo(-3,0),u.lineTo(-6,7),u.fill(),u.restore()}for(let t=m.length-1;t>=0;t--){let i=m[t];if(i.t=Math.max(i.t+e,r.time-i.at),i.t>.88){m.splice(t,1);continue}u.textAlign=`center`,u.globalAlpha=Math.min(1,(.88-i.t)*3.1),u.save(),u.font=`780 `+(s<500?15:18)+`px system-ui`,u.lineJoin=`round`,u.lineWidth=3.5,u.strokeStyle=`#2b1c15c9`;let a=i.y-16-i.t*48;u.strokeText(i.str,i.x,a),u.fillStyle=i.bad?`#ff9974`:`#ffde8b`,u.fillText(i.str,i.x,a),i.bad||i.combo>1&&(u.font=`700 12px system-ui`,u.strokeText(i.combo+n(` 连击`,` streak`),i.x,a+16),u.fillStyle=`#fff9d6`,u.fillText(i.combo+n(` 连击`,` streak`),i.x,a+16)),u.restore()}if(u.globalAlpha=1,r.pilot){let e=l.x,t=l.y,n=13+Math.min(9,r.pilot.cd*32);u.strokeStyle=r.pilot.locked?`#ff734c`:p?`#ffe9ae`:`#c6fff4`,u.lineWidth=1.7,u.beginPath();for(let r=0;r<4;r++)u.arc(e,t,n,r*ng*.5+.17,r*ng*.5+1.4,!1),u.moveTo(e+n*Math.cos((r+1)*ng*.5+.17),t+n*Math.sin((r+1)*ng*.5+.17));u.stroke(),u.fillStyle=u.strokeStyle,u.beginPath(),u.arc(e,t,2.25,0,rg),u.fill();let i=r.pilot,a=Jd[i.kind];if(a&&i.kind>=3){let r=`#`+a.color.toString(16);if(u.lineWidth=2.16,u.beginPath(),u.strokeStyle=r,u.shadowColor=`#102129b4`,u.shadowBlur=4,i.charge)u.arc(e,t,n+6,-ng/2,-ng/2+rg*(1-i.charge.t/.24)),u.stroke();else{let o=G(1-i.cd/a.period/.56,0,1);if(u.arc(e,t,n+5,ng*.16,ng*(.16+.68*o)),u.stroke(),i.kind===3)for(let r of[-1,1])u.fillRect(e+r*(n+3),t-7,1.8,14);if(i.kind===4)for(let n=0;n<3;n++)u.fillRect(e-4+n,t+27+n*6,8-2*n,1.25);i.kind===5&&p&&w(e,t,n+8,r)}}}}function E(e,t,n=!1){let a=i.project(e.x,e.y||1.8,e.z);n||g.pop(e,a),a.front&&(m.push({...a,t:0,bad:n,str:t,combo:e.combo,at:r.time}),m.length>16&&m.shift())}return{resize:v,draw:T,pop:E,coins:g,carAt:y,alienAt:x,reset(){m.length=0,_=null,g.reset()}}}let X=e=>document.getElementById(e),sg=e=>(`0`+e).slice(-2),Z={selection:null,hover:null,target:null,preview:0,merging:!1,modal:null,speed:1,fire:!1,assist:!1,photo:!1,clock:0};a();function cg(){r(!t),X(`notice`).hidden=X(`story`).hidden=!0,Z.selection&&Eg(Z.selection),Z.radio?.refresh(),Z.modal===`settings`?sm(fg,Q,Z,$,Bg,Cg):Cg(),Z.modal||Jg(0)}let Q=new hf,lg=hm(Q),ug=/* @__PURE__ */ new Set,dg=/* @__PURE__ */ new Map,fg,$,pg,mg,hg,gg=null,_g=0,vg=!0,yg=yp(Q,Z,Bg,lg,Hg),bg=matchMedia(`(pointer:coarse)`).matches;function xg(e,t=2200){X(`notice`).textContent=e,X(`notice`).hidden=!1,Z.toastUntil=Z.clock+t*.001}function Sg(e,t=3550){X(`story`).textContent=e,X(`story`).hidden=!1,Z.storyUntil=Z.clock+t*.001}function Cg(){let e=Q.wave,r=Q.active;X(`wave`).innerHTML=n(`波次　`,`Wave `)+`<b>`+sg(e)+`</b> / `+tf.length,X(`waveTitle`).textContent=Z.drill?n(`退出演练`,`Exit drill`):c(tf[e-1][0]),Z.drill&&(X(`wave`).textContent=n(`巡卫试驾`,`Mech`)),X(`stages`).setAttribute(`aria-label`,Z.drill?n(`退出演练`,`Exit drill`):n(`关卡与进度`,`Waves and progress`)),X(`stages`).classList.toggle(`drill`,!!Z.drill),X(`steps`).innerHTML=tf.map((t,n)=>`<i class="`+(n<e-1?`done`:n===e-1?`active`:``)+`"></i>`).join(``),pg.coins.sync(),X(`tally`).disabled=!!Z.drill;let i=fg.weather.info;X(`sky`).innerHTML=np(i.icon)+`<span>`+i.time+`　`+c(i.name)+`</span>`,X(`sky`).classList.toggle(`fixed`,fg.weather.locked!==null),X(`hp`).textContent=Q.hp,X(`bar`).style.width=Q.hp+`%`,X(`bar`).style.background=Q.hp>35?`var(--ice)`:`#ff8262`,X(`coins`).textContent=Q.coins,X(`go`).hidden=r,X(`count`).hidden=!r,X(`go`).innerHTML=(Z.drill?n(`开始演练`,`Start drill`):e===1?n(`开始防守`,`Defend`):n(`开始第 `+e+` 波`,`Wave `+e))+np(`forward`),X(`left`).textContent=n(`剩余 `,``)+(Q.queue.length+Q.aliens.filter(e=>e.hp>0).length)+n(` 架`,` left`),X(`emp`).hidden=!r,X(`speed`).textContent=Z.speed+`×`,X(`speed`).classList.toggle(`fast`,Z.speed===2),X(`tip`).innerHTML=t?Z.drill?`Practice · Tap the wave to exit`+(bg?``:` · G to switch`):r?`Mark a target to focus fire`:e===1?bg?`Tap to equip · Hold to enter`:`Click to equip · Double-click to enter · Drag to orbit`:`<b>`+c(tf[e-1][1])+`</b> · `+Q.total+` incoming · `+c(nf[e-1][0]):Z.drill?bg?`演练不存档　·　点顶部退出`:`演练不存档　·　点顶部退出　·　G 切换形态`:r?`点敌机集火　·　`+(bg?`长按`:`双击`)+`车辆接管`:e===1?`点选车辆改装　·　`+(bg?`长按车辆进舱`:`双击进舱　·　拖动环视`):`<b>`+tf[e-1][1]+`</b>　`+Q.total+` 架　·　`+nf[e-1][0];let a=!!Q.pilot;X(`game`).classList.toggle(`inside`,a),X(`take`).classList.toggle(`chosen`,a),X(`tactical`).classList.toggle(`chosen`,!a),X(`take`).innerHTML=np(`wheel`)+(Q.pilot?.mech?n(`机甲`,`Mech`):a?n(`座舱`,`Seat`):n(`进舱`,`Enter`)),X(`game`).classList.toggle(`mechPilot`,!!Q.pilot?.mech);for(let e of[`pilotControls`,`trigger`])X(e).hidden=!a;if(X(`lens`).hidden=!a||Q.pilot.mech,X(`stance`).hidden=Q.pilot?.level!==Zd,X(`stance`).textContent=Q.pilot?.mech?n(`收回机甲`,`Fold mech`):n(`展开机甲`,`Deploy mech`),X(`stance`).setAttribute(`aria-pressed`,String(!!Q.pilot?.mech)),a&&(X(`seat`).textContent=Q.pilot.id+` ⌄`),Z.selection)for(let e of X(`panel`).querySelectorAll(`[data-price]`))e.disabled=Q.coins<Number(e.dataset.price);vg=!1}let wg=e=>`<span class="price">`+np(`kit`)+e+`</span>`,Tg=(e,t,n,r,i,a=`var(--ice)`,o=!1)=>`<button class="option" id="`+e+`" `+(i?`data-price="`+i+`"`:``)+(o?` disabled`:``)+`><span class="row"><span style="color:`+a+`">`+np(r)+`</span><b>`+t+`</b>`+(i?wg(i):``)+`</span><small>`+n+`</small></button>`;function Eg(e){if(Z.selection=e,Z.preview=0,X(`panel`).classList.toggle(`arsenal`,!!e&&!e.level),Z.hover=null,Z.target=null,X(`game`).classList.toggle(`editing`,!!e),X(`panel`).hidden=!e,vg=!0,!e){Z.merging=!1,gg=null;return}let t=`<button class="round" id="cancel" aria-label="`+n(`关闭`,`Close`)+`">`+np(`close`)+`</button>`,r=`<div class="row"><h3 class="grow">`+e.id+` <span class="alias">`+$f(e)+`</span><small>`+c(e.view.body.name)+` · `+(e.level?c(ff(e))+` · `+pf(e):e===Q.hero?n(`本车 · 待改装`,`Base · Unarmed`):n(`待改装`,`Unarmed`))+`</small></h3>`,i=(!Q.active&&!Z.drill?`<button class="pill demo" id="drill" title="`+n(`在独立演练场试用六级巡卫，退出后回到当前布防`,`Try a level 6 Sentry without changing your fleet`)+`">`+n(`机甲试驾`,`Try mech`)+`</button>`:``)+`<button class="round" id="focus" title="`+n(`近看车辆`,`Inspect`)+`" aria-label="`+n(`近看车辆`,`Inspect`)+`">`+np(`eye`)+`</button><button class="primary" id="inside">`+np(`wheel`)+` `+n(`接管`,`Enter`)+`</button>`;if(Z.merging){let i=Q.donors(e);X(`panel`).innerHTML=r+`<button id="back" class="pill">`+n(`返回`,`Back`)+`</button>`+t+`</div><p class="secondary" style="margin:10px 3px;font-size:13px">`+n(`选择一辆供体，移走它的自动武器。`+e.id+` 将升至 Lv.`+(e.level+1)+`，供体仍可进舱手动开火。`,`Transfer a turret to upgrade `+e.id+` to Lv.`+(e.level+1)+`. The donor keeps its manual gun.`)+`</p><div class="row" style="flex-wrap:wrap">`+i.map(e=>`<button class="pill donor" id="donor`+e.id+`">`+e.id+` · `+c(ff(e))+`</button>`).join(``)+`</div>`;for(let e of i)X(`donor`+e.id).onclick=()=>Dg(e);X(`back`).onclick=()=>{Z.merging=!1,Eg(e)}}else{let a=`<div class="options`+(e.level?``:` choices`)+`">`;if(!e.level)Jd.forEach((e,t)=>{a+=Tg(`mount`+t,c(e.label),c(e.note)+`<span class="distance">　`+e.range+` m</span>`,e.id,e.cost,`#`+e.color.toString(16))});else{let t=Q.donors(e),r=Yd[e.level];if(e.level<Zd){let i=[null,c(Jd[e.kind].detail[1])+n(` · 侧裙`,` + skirts`),c(Jd[e.kind].detail[2])+n(` · 装甲`,` + armor`),n(`护板减伤 35%`,`35% less damage`),n(`射击间隔缩短 21%`,`21% faster reload`),n(`展开巡卫机甲`,`Unlock Sentry`)][e.level];a+=Tg(`up`,n(`升至 Lv.`,`To Lv.`)+(e.level+1),i,`up`,r),a+=Tg(`merge`,n(`合成`,`Merge`),t.length?n(`转移同级模块`,`Transfer module`):n(`需另一辆同级车`,`Match levels first`),`fuse`,0,`var(--gold)`,!t.length)}else a+=Tg(`morph`,e.mech?n(`收回机甲`,`Fold mech`):n(`展开巡卫`,`Deploy`),e.mech?n(`切回车辆形态 · G`,`Vehicle mode · G`):n(`增伤 36% · 射程 +2.3 m`,`+36% DMG · +2.3 m`),`layers`,0),a+=`<div class="option maxed"><b>`+c(Xd[e.level])+` · `+(e.mech?n(`已展开`,`Up`):n(`已收回`,`Off`))+`</b><small>`+n(`伤害 `,`DMG `)+uf(e).toFixed(1)+n(`　射程 `,` · `)+lf(e).toFixed(1)+` m</small></div>`;a+=Tg(`sell`,n(`拆除`,`Sell`),n(`回收 `+df(e)+` 零件`,`+`+df(e)+` parts`),`kit`,0,`var(--gold)`)}X(`panel`).innerHTML=r+i+t+`</div>`+a+`</div>`,X(`drill`)&&(X(`drill`).onclick=()=>Lg(e)),X(`morph`)&&(X(`morph`).onclick=()=>Ig(e)),X(`inside`).onclick=()=>jg(e),X(`focus`).onclick=()=>{Eg(null),$.focus(e,!0)},e.level||Jd.forEach((t,n)=>{let r=X(`mount`+n);r.onclick=()=>{Q.mod(e,n)&&Eg(e)},r.onpointerenter=()=>Z.preview=t.range,r.onpointerleave=()=>Z.preview=0}),X(`up`)&&(X(`up`).onclick=()=>{Q.mod(e,e.kind)&&Eg(e)},X(`merge`).onclick=()=>{Z.merging=!0,Eg(e)}),X(`sell`)&&(X(`sell`).onclick=()=>{X(`sell`).dataset.confirm?Q.sell(e)&&Eg(e):(X(`sell`).dataset.confirm=`yes`,X(`sell`).querySelector(`b`).textContent=n(`确认拆除`,`Confirm`))})}X(`cancel`).onclick=()=>Eg(null),Cg()}function Dg(e){let t=Z.selection;Q.fuse(t,e)?(Z.merging=!1,Eg(t),xg(e.id+n(` 模块已转移 · 仍可手动射击`,` donated its turret · Manual fire available`))):xg(n(`请选择另一辆同级武装车`,`Pick another armed car of the same level`))}function Og(e){if(Z.merging)return Dg(e);let t=performance.now();gg===e&&t-_g<385?(gg=null,jg(e)):(gg=e,_g=t,Eg(e),e&&$.r<11&&$.focus(e,!0))}function kg(){Z.fire=Z.assist=!1,ug.clear(),dg.clear()}function Ag(){if(Z.selection)return Z.selection;if(Z.drill)return Q.cars.find(e=>e.id===Z.drill.slot);if(!$.atHome&&$.goalR<13)return Q.cars.find(e=>Math.hypot($.target.x-e.x,$.target.z-e.z)<.24)}function jg(e){!e||Q.finished||Z.report||(Rf(`cab`),Eg(null),kg(),gg=null,$.enter(e),Z.radio.event(`pilot`,e),vg=!0,X(`notice`).hidden=!0,Z.seenInside||(Z.seenInside=!0,Sg(bg?n(`点按敌机射击，拖动画面转头，按住辅助射击锁敌`,`Tap to fire · Drag to look · Hold Assist to track`):n(`左键射击 · 右键拖动转头 · 按住空格辅助射击 · F 返回`,`Click to shoot · Right-drag to aim · Hold Space to assist · F to exit`),4e3)))}function Mg(){Z.radio.active?.tag===`seat`&&Z.radio.clear(),kg(),$.exit(),X(`world`).style.cursor=`grab`,vg=!0,X(`story`).hidden=X(`notice`).hidden=!0}function Ng(e){if(!Q.pilot)return;let t=[...Q.cars].sort((e,t)=>e.z-t.z||e.x-t.x);jg(t[(t.indexOf(Q.pilot)+e+t.length)%t.length])}function Pg(){Q.active||Q.finished||Z.report||Z.modal||(X(`notice`).hidden=!0,Eg(null),Q.start())}function Fg(e){let t=$.project(e.x,e.y??1.82,e.z);return t.front?G(t.x/innerWidth*2-1,-1,1)*.87:Math.sign(e.x)*.49}function Ig(e){!e||e.level!==Zd?xg(n(`升至 Lv.6 后可展开巡卫机甲`,`Reach Lv.6 to deploy a Sentry`)):e.view.mech?.busy||!Q.transform(e)?xg(n(`机械结构正在锁定`,`Locking joints…`),1e3):Z.selection===e&&Eg(e)}function Lg(e){Q.active||Z.drill||Q.finished||(Z.drill={save:fm(Q),weather:fg.weather.locked,slot:e.id,speed:Z.speed},Eg(null),Mg(),pg.reset(),mg.clear(),kg(),Q.score=Q.kills=Q.manualKills=Q.shots=Q.fusions=Q.medals=Q.bestChain=0,Q.rounds=[],Q.coins=2500,Q.hp=Q.hero.hull=100,Q.wave=8,Q.prepare(),e.kind=e.level?e.kind:3,e.level=Zd,e.cost=0,e.mech=!0,e.cd=0,e.fold=0,mg.install(e,!0),Rf(`deploy`),Z.radio.clear(!0),Z.radio.event(`transform`,e),fg.weather.set(Z.drill.weather??4,!0),$.focus(e,!0),Z.speed=1,Z.shadowUpdate=Z.clock+1.52,X(`story`).hidden=!0,Cg())}function Rg(){let e=Z.drill;e&&(Z.drill=null,Hg(e.save),Z.speed=e.speed,fg.weather.set(e.weather,!0),Cg(),xg(n(`已返回第 `+Q.wave+` 波布防`,`Wave `+Q.wave+` restored`),1350))}function zg(e,t,r,i,a){if(Z.radio.event(e,t,r,i),e===`transform`)Rf(`deploy`,Fg(t)),mg.ring(t,7858943,3.08,.629),Z.shadowUpdate=Z.clock+1.537,Q.pilot===t?($.look=0,$.tilt=-.087,$.roof=$.autoLens=!1,$.pointCenter()):!Q.pilot&&Math.hypot($.target.x-t.x,$.target.z-t.z)<.25&&$.goalR<13&&$.focus(t,!0),vg=!0;else if(e===`repair`)mg.ring(t,8519657,1.58,.623),vg=!0;else if(e===`hostile`)mg.hostile(t),Rf(`plasma`,Fg(t),t.heavy?1.28:.86);else if(e===`strike`){let{pos:e,loss:n,enemy:i}=r;t.view.collision.hit(e,n),pg.pop(e,`−`+n,!0),Rf(`crash`,Fg(t),t===Q.hero?1:.73),Rf(`alarm`,Fg(t),t===Q.hero?.92:.68,.105),mg.heat.blast(e,i.type===6?.77:.462),vg=!0,(t===Q.hero||t===Q.pilot)&&(Z.damageUntil=Z.clock+.52)}else if(e===`launch`)mg.launch(t),t.side>0&&Rf(t.kind===4?`shell`:`rocket`,Fg(t.c),t.manual?1.15:.78);else if(e===`impact`)mg.heat.blast(t,t.kind===4?.71:.55),Rf(`blast`,Fg(t),.68);else if(e===`spawn`)mg.spawn(t),Rf(`spawn`,Fg(t),.72),vg=!0;else if(e===`charge`)Rf(`charge`,Fg(t));else if(e===`shot`){mg.shoot(t,r,i,a);let e=[`shot`,`ice`,`arc`,`rail`][t.kind]||`shot`;Rf(a&&e===`shot`?`manual`:e,Fg(t),a?1.14:.81),r.length&&Rf(`metal`,Fg(r[0]),a?.46:.28,.034)}else{if(e===`wave`)($.atHome||Z.drill)&&$.frameWave(),Sg(c(tf[Q.wave-1][2]),3400);else if(e===`carrier`)Sg(n(`母机进入东侧车道 · 点选母机集中火力`,`Carrier approaching from the east · Tap it to focus fire`),3100);else if(e===`warning`)Sg(Q.emp<=2?n(`母机正在干扰自动炮台 · 立刻释放近场脉冲打断`,`Carrier jamming · Fire EMP now`):n(`母机即将干扰自动炮台 · 进舱手动拦截`,`Jammer charging · Take manual control`),2550),Rf(`drain`,Fg(t),.57);else if(e===`counter`)Sg(n(`干扰已被脉冲打断 · 集火母机`,`Jammer stopped · Focus on the Carrier`),1900),mg.ring(t,8517867,3,.51);else if(e===`jam`)mg.heat.wave(Q.hero,8.6,0),mg.ring(Q.hero,0xff6691,8.6,.56),Sg(n(`中排自动炮台受干扰 · 可手动接管`,`Center turrets jammed · Switch to manual fire`),1680);else if(e===`kill`){mg.death(t),pg.pop(t,`+`+t.reward);let e=Fg(t);Rf(t.type===3?`boss`:t.type===2?`blast`:`hit`,e),t.type>=4&&Rf(`detonate`,e,.69)}else e===`drain`?(Z.damageUntil=Z.clock+.52,Rf(`drain`),Z.hitTip||(Z.hitTip=!0,Sg(bg?n(`本车正在受击 · 点右侧脉冲震慑敌机`,`P17 under fire · Tap EMP on the right`):n(`本车正在受击 · 按 R 释放近场脉冲`,`P17 under fire · Press R for EMP`),2400))):e===`mod`||e===`sell`?(mg.install(t,e===`mod`),Rf(t.mech?`deploy`:`mod`),Z.shadowUpdate=Z.clock+.53):e===`fuse`?(mg.merge(t,r),Rf(t.mech?`deploy`:`mod`),Z.shadowUpdate=Z.clock+.53):e===`emp`?(mg.ring(Q.hero,8126456,11.5,.74),mg.heat.wave(Q.hero,11.5,0),fg.kick(.76),Rf(`emp`)):(e===`clear`||e===`end`)&&(kg(),Eg(null),Z.drill?(Z.photo&&Ug(!1),Bg(`practiceEnd`)):Q.phase===`lost`?(yg.record(),Bg(`lost`)):(lg.record(),yg.record(),e===`clear`&&lg.save(),Rf(`win`,0,e===`clear`?.79:1,.17),X(`story`).hidden=X(`notice`).hidden=!0,Z.photo&&Ug(!1),Z.report=!0,Z.reportTime=0,Bg(e===`clear`?`clear`:`won`)));vg=!0}}function Bg(e){if(Z.drill&&(e===`stages`||e===`restart`)){Rg();return}Z.photo&&Ug(!1);let r=e===`won`||e===`clear`;if(!e&&Z.report&&(Z.report=!1,Z.countUp=null,Mg(),$.frameWave(),mg.setVisible(!0)),Z.modal=e,kg(),e&&Z.radio.clear(),X(`veil`).classList.toggle(`report`,r),X(`veil`).classList.toggle(`epilogue`,e===`won`),X(`game`).classList.toggle(`epilogue`,e===`won`),X(`dialog`).className=`glass`+(r?` victory`:``)+(e===`won`?` final`:``)+(e===`settings`?` settings`:``),Nf(Q.active,fg.weather.rain,!!Q.pilot,!!e&&!r,r),X(`veil`).hidden=!e,X(`game`).inert=!!e,!e)return;if(e===`ranks`)return yg.paint();if(r){e===`won`&&(Q.pilot&&$.exit(),$.goTo({x:-1.59,z:-.92},.66,.355,8.91),$.motion||($.pos.copy($.target),$.r=$.goalR,$.yaw=$.goalYaw,$.elevation=$.goalElev,$.jump=0),mg.ring(Q.hero,0xffcc56,5.55,1.59)),mg.setVisible(!1),im(Q,Z,lg,Bg,Hg,fg.weather),X(`reportRanks`).onclick=yg.open;return}if(e===`settings`)return sm(fg,Q,Z,$,Bg,Cg);if(e===`stages`)return Vg();let i=t?{practiceEnd:[`Practice complete`,Q.kills+` kills · `+rm(Q.score)+` practice points`,`Upgrades and scores stay in practice.`,`Back to fleet`],help:[`How to play`,`Protect red P17 through ten waves. Destroy enemies before they drain its hull.`,`<b>Command</b>　Drag to orbit, scroll to zoom and right-drag to pan. Pinch and pan with two fingers on a touchscreen. Select a car to fit a weapon. Mark an enemy to focus fire.<br><br><b>Merge</b>　Move a module from another car of the same level. The donor loses its turret. Spend parts for direct upgrades. Levels 4 and 5 add armor and faster fire. At level 6 press G to deploy a Sentry. Try the mech before a wave.<br><br><b>Cockpit</b>　Double-click, long-press or press F. Fire with a click or tap. Look around by dragging with touch, right-dragging or using the arrow keys. Hold Space for assisted fire. Overheating pauses your gun.<br><br><b>Damage</b>　Walkers shoot. Crawlers leap. Red circles mark incoming shells. Disabled vehicles repair in 4.6 seconds. P17 carries its damage into the next wave.<br><br><b>Score</b>　Chain kills within 2.45 seconds. Manual kills earn 50 extra points. Spend parts to upgrade. Earn stars for clearing a wave, taking no damage and meeting its challenge.<br><br><b>Fleet radio</b>　Tap a car to identify its AI. Your squad calls out threats and shares marked targets. Adjust voices, captions and call frequency in Settings.<br><br><b>Controls</b>　Q / E to switch cars, C for the roof sight, F to exit. M opens the fleet, H returns home, R fires EMP, V changes speed, L opens waves, P hides the HUD, B switches language and Esc pauses.`,`Got it`],pause:[`Paused`,`Wave `+Q.wave+` · `+c(tf[Q.wave-1][0])+` / P17 hull `+Q.hp,Q.kills+` kills · `+Q.manualKills+` manual`,`Resume`],restart:[`Start over?`,`Return to wave 1 and reset the current loadout. Unlocked waves stay available.`,``,`Restart`],lost:[`Signal lost`,`The clock slipped back to 16:17.`,`Wave `+Q.wave+` · `+Q.kills+` kills<br>Put a cryo gun in another row. Fire EMP when the next group gets close.`,`Retry wave`],fleet:[`Fleet`,Q.pilot?`Pick another cockpit. Battle paused.`:`Choose a car to inspect, equip or enter. Battle paused.`,``,`Back`]}[e]:{practiceEnd:[`演练结束`,`本次击毁 `+Q.kills+` 个目标，获得 `+rm(Q.score)+` 演练分。`,`演练成绩和改装不会带入战役。`,`返回布防`],help:[`操作说明`,`守住红色的 P17，击退十波外星部队。敌机贴近后会反复抽取耐久，直到被摧毁。`,`<b>俯视</b>　拖动旋转，滚轮缩放，右键拖动平移。点车改装，点敌机让射程内的武器优先集火。<br><br><b>合成</b>　选两辆同级武装车。供体交出模块，主车升一级。也可用零件升级。四级减伤，五级加速，六级展开巡卫机甲。按 G 切换形态，布防时可点「机甲试驾」。<br><br><b>进舱</b>　双击任意车或按 F。点按射击，右键拖动或用方向键转头，触屏直接拖动，按住空格辅助瞄准射击。过热将短暂停火。<br><br><b>受击</b>　机兵会射击，围猎蛛会扑车，重装会发射榴弹。红圈显示落点。普通车辆失效后抢修 4.6 秒，过关后修复。P17 的耐久留到下一关。<br><br><b>积分</b>　2.45 秒内连续击毁可叠加连击分，手动击毁再加 50 分。零件用于改装。每波通关、无损、达成挑战各一星。<br><br><b>换车</b>　Q / E 切车，C 切车顶瞄具，F 回俯视。点座舱下方的车号或按 M 打开车阵。H 复位，R 近场脉冲，V 倍速，L 关卡回放，P 隐藏界面，B 切换语言，Esc 暂停。<br><br><b>车队电台</b>　点选车辆查看代号。标记目标后，车辆会共享方位，遇险时优先播报。设置中可调节人声、字幕与播报频率。`,`明白了`],pause:[`战斗暂停`,`第 `+Q.wave+` 波 · `+tf[Q.wave-1][0]+`　/　本车耐久 `+Q.hp,`已拦截 `+Q.kills+` 架，手动击毁 `+Q.manualKills+` 架。`,`继续`],restart:[`重新开始？`,`回到第 1 波。当前战斗和本波改装将重置，已解锁的波次保留。`,``,n(`重新开始`,`Restart`)],lost:[`信号中断`,`车里的时钟，又跳回了 16:17。`,`防守至第 `+Q.wave+` 波，已击毁 `+Q.kills+` 架。<br>可以试着在另一排部署霜锁炮，等敌机靠近本车后再释放近场脉冲。`,`重试本波`],won:[`回传完成`,`“时间对上了。十七号位，现在可以熄灯了。”`,`保住 `+Q.hp+` 点耐久　·　击毁 `+Q.kills+` 架<br>手动击毁 `+Q.manualKills+` 架　·　完成 `+Q.fusions+` 次合成`,`再守一次`],fleet:[`车阵一览`,Q.pilot?`点选车位，直接切换驾驶席。战斗已暂停。`:`点选车位，近看车辆并改装或接管。战斗已暂停。`,``,`返回`]}[e],a=e===`pause`&&Z.drill?n(`退出演练`,`Exit drill`):e===`lost`?n(`从头开始`,`Start over`):e===`pause`?n(`重新开始`,`Restart`):e===`restart`?n(`取消`,`Cancel`):``,o=``;if(e===`fleet`)for(let e of[12,0,-12]){let r=Q.cars.filter(t=>t.z===e).sort((e,t)=>t.x-e.x);o+=`<div class="cars `+(e===0?`main`:``)+`">`+r.map(e=>`<button data-park="`+e.id+`" class="`+(e===Q.hero?`mine`:``)+`">`+e.id+`<small>`+(t?[`Sedan`,`Sport`,`SUV`,`Hatch`,`Truck`,`MPV`,`Van`]:[`轿车`,`跑车`,`越野`,`两厢`,`皮卡`,`商务`,`厢式`])[e.model]+`</small><b>`+(e.level?(t?[`LS`,`CR`,`AR`,`RG`,`CN`,`MS`][e.kind]:ff(e).slice(0,2))+e.level:e===Q.hero?n(`本车`,`Base`):`＋`)+`</b></button>`).join(``)+`</div>`}if(X(`dialog`).innerHTML=`<div class="eyebrow">ANCHOR　17　 / 　`+n(`白昼锚点`,`PARKING LOT DEFENSE`)+`</div><h2 id="modalTitle">`+i[0]+`</h2><p>`+i[1]+`</p>`+(i[2]?`<p>`+i[2]+`</p>`:``)+o+`<div class="row">`+(a?`<button id="second" class="pill">`+a+`</button>`:``)+`<button id="ok" class="primary">`+i[3]+`</button></div>`,(e===`lost`||e===`pause`)&&!Z.drill){let e=document.createElement(`button`);e.id=`pauseRanks`,e.setAttribute(`aria-label`,n(`排行榜`,`Leaderboard`)),e.className=`pill ranksLink`,e.innerHTML=np(`trophy`)+n(`排行榜`,`Top 10`),e.onclick=yg.open,X(`dialog`).querySelector(`.row`).insertBefore(e,X(`ok`))}if(e===`fleet`)for(let e of document.querySelectorAll(`[data-park]`))e.onclick=()=>{let t=Q.cars.find(t=>t.id===e.dataset.park);Bg(null),Z.merging=!1,Q.pilot?jg(t):(Eg(t),$.focus(t))};a&&(X(`second`).onclick=()=>e===`lost`?Hg():Bg(e===`pause`?`restart`:`pause`)),X(`ok`).onclick=()=>e===`practiceEnd`?Rg():e===`lost`?Hg(lg.points[Q.wave-1]):[`won`,`restart`].includes(e)?Hg():Bg(null),X(`ok`).focus({preventScroll:!0})}function Vg(){let e=X(`dialog`),r=Q.wave;e.innerHTML=`<div class="eyebrow">ANCHOR　17　 / 　`+n(`回传记录`,`CAMPAIGN`)+`</div><h2 id="modalTitle">`+n(`关卡与进度`,`Waves and progress`)+`</h2><p>`+n(`每波开始前保存车阵。`,`Fleet saved before each wave. `)+(lg.stored?n(`记录保存在当前浏览器。`,`Stored in this browser.`):n(`当前浏览器仅保留本次游戏的记录。`,`Available for this session only.`))+`</p><div id="chapters">`+um.map((e,t)=>`<div><strong>`+n(`第`+`一二三四五`[t]+`幕　`,`Act `+(t+1)+` · `)+c(e)+`</strong><div>`+[2*t,2*t+1].map(e=>{let t=!!lg.points[e];return`<button data-wave="`+(e+1)+`" `+(t?``:`disabled`)+`><span>`+sg(e+1)+`</span>`+(t?c(tf[e][0]):n(`未解锁`,`Locked`))+(lg.records[e]?`<em>`+lg.records[e][0]+`★</em>`:``)+`</button>`}).join(``)+`</div></div>`).join(``)+`</div><div id="brief"></div><div class="row"><button id="second" class="pill">`+n(`返回`,`Back`)+`</button><button id="ok" class="primary"></button></div>`;function i(i){let a=lg.points[i-1],o=i-1;if(a){for(let t of e.querySelectorAll(`[data-wave]`))t.setAttribute(`aria-pressed`,Number(t.dataset.wave)===i);X(`brief`).innerHTML=t?`<b>`+Qp[o].time+` · `+c(Qp[o].name)+` / `+c(tf[o][1])+`</b><p>`+l[o]+`</p><small>Hull `+a.hp+` · Parts `+a.coins+` · Enemies `+tf[o][3]+`<br>Challenge · `+c(nf[o][0])+(lg.records[o]?` · Best `+rm(lg.records[o][1])+` pts`:``)+`</small>`:`<b>`+Qp[o].time+` · `+Qp[o].name+`　/　`+tf[o][1]+`</b><p>`+dm[o][1]+`</p><small>开局耐久 `+a.hp+`　·　零件 `+a.coins+`　·　来袭 `+tf[o][3]+` 架<br>挑战 · `+nf[o][0]+(lg.records[o]?`　最高 `+rm(lg.records[o][1])+` 分`:``)+`</small>`,X(`ok`).textContent=r===i?n(`重置本波`,`Retry wave`):n(`回到第 `+i+` 波`,`Load wave `+i),X(`ok`).onclick=()=>Hg(a)}}for(let t of e.querySelectorAll(`[data-wave]`))t.onclick=()=>i(Number(t.dataset.wave));X(`second`).onclick=()=>Bg(Q.phase===`won`?`won`:null),i(r),X(`second`).focus({preventScroll:!0})}function Hg(e=null){Z.radio.clear(!0),Z.report=!1,Z.countUp=null,mg.setVisible(!0),$.shake=$.punch=0;let t=Q.cars.map(e=>e.view);Mg(),$.exit(!0),Eg(null),mg.clear(),pg.reset(),$.jump=0,$.autoLens=!1,mm(Q,e)||Q.reset(),Q.cars.forEach((e,n)=>{e.view=t[n],t[n].data=e,t[n].enter(!1),t[n].collision.reset(),mg.install(e)}),Z.shadowUpdate=Z.clock+.53,Z.hitTip=!1,Z.seenInside=!1,Z.damageUntil=0,X(`hurt`).style.opacity=0,Z.speed=1,Z.hover=Z.target=null,gg=null,Bg(null),fg.weather.set(fg.weather.locked,!0),$.home(!0),Q.wave>1&&$.frameWave(!0),Cg()}function Ug(e){Z.photo=e,X(`game`).classList.toggle(`photo`,e),e&&(Z.radio.clear(),Eg(null),Z.hover=Z.target=null),kg()}function Wg(){X(`language`).onclick=cg,Z.switchLanguage=cg,document.querySelectorAll(`[data-icon]`).forEach(e=>e.innerHTML=np(e.dataset.icon)),document.addEventListener(`pointerdown`,Pf,{capture:!0}),document.addEventListener(`keydown`,Pf,{capture:!0}),X(`tally`).onclick=yg.open,X(`stages`).onclick=()=>Bg(`stages`),X(`help`).onclick=()=>Bg(`help`),X(`pause`).onclick=()=>Bg(`pause`),X(`pilotInfo`).onclick=X(`roster`).onclick=()=>Bg(`fleet`),X(`audio`).innerHTML=np(wf.on?`sound`:`mute`),X(`sky`).onclick=()=>Bg(`settings`),X(`go`).onclick=Pg,X(`audio`).onclick=()=>{X(`audio`).innerHTML=np(If()?`sound`:`mute`)},X(`speed`).onclick=()=>{Z.speed=Z.speed===1?2:1,vg=!0},X(`home`).onclick=()=>{Eg(null),$.home()},X(`tactical`).onclick=()=>{Q.pilot?Mg():$.home()},X(`take`).onclick=()=>{Q.pilot?($.look=0,$.tilt=-.08,$.roof=!1,$.autoLens=!1):jg(Ag()||Q.hero)},X(`emp`).onclick=()=>{Q.active&&(Q.pulse()||xg(n(`脉冲尚未充能`,`EMP recharging`)))},X(`swapL`).onclick=()=>Ng(-1),X(`swapR`).onclick=()=>Ng(1),X(`stance`).onclick=()=>Ig(Q.pilot),X(`lens`).onclick=()=>{Q.pilot?.mech?Ig(Q.pilot):($.roof=!$.optics,$.autoLens=!1,$.look=0,$.tilt=-.04,$.pointCenter())},X(`trigger`).onpointerdown=e=>{e.currentTarget.setPointerCapture(e.pointerId),Q.active||Pg(),Z.assist=!0},X(`trigger`).onlostpointercapture=()=>Z.assist=!1;let e=X(`world`);e.oncontextmenu=e=>e.preventDefault(),e.onwheel=e=>{e.preventDefault(),$.zoom(G(e.deltaY,-180,180))},e.onpointerdown=t=>{e.setPointerCapture(t.pointerId);let n={x:t.clientX,y:t.clientY,start:performance.now(),drag:0,touch:t.pointerType!==`mouse`,second:t.button===2||t.shiftKey||t.button===1};dg.set(t.pointerId,n),Q.pilot&&!n.second&&!n.touch&&($.pointer={x:n.x,y:n.y},Q.active||Pg(),Z.fire=!0,$.jump<.12&&Gg())},e.onpointermove=t=>{let n=t.clientX,r=t.clientY,i=dg.get(t.pointerId);if(Q.pilot||i||Z.modal||(Z.hover=pg.carAt(n,r),Z.target=pg.alienAt(n,r),e.style.cursor=Z.target?`crosshair`:Z.hover?`pointer`:`grab`),!Q.pilot||t.pointerType!==`mouse`||i&&i.second||Z.assist||($.pointer={x:n,y:r}),!i)return;let a=n-i.x,o=r-i.y;if(i.drag+=Math.hypot(a,o),dg.size>1){let e=Array.from(dg.values()).find(e=>e!==i);Q.pilot||$.rotate(a*.5,o*.5,!0),$.zoom((Math.hypot(i.x-e.x,i.y-e.y)-Math.hypot(n-e.x,r-e.y))*4),i.drag=e.drag=99}else Q.pilot?(i.second||t.pointerType!==`mouse`&&i.drag>12)&&(Z.fire=!1,$.pointCenter(),$.rotate(a,o)):($.rotate(a,o,i.second),i.drag>5&&(Z.hover=Z.target=null,e.style.cursor=`grabbing`));i.x=n,i.y=r},e.onpointerup=t=>{let r=dg.get(t.pointerId);if(dg.delete(t.pointerId),Z.fire=!1,e.style.cursor=Q.pilot?`crosshair`:`grab`,!r||r.drag>7)return;if(Z.photo&&!Q.pilot){Ug(!1);return}if(Q.pilot){r.touch&&!r.second&&$.jump<.12&&($.pointer={x:r.x,y:r.y},Q.active||Pg(),Gg());return}if(r.second){Eg(null);return}let i=pg.alienAt(r.x,r.y),a=pg.carAt(r.x,r.y);i?(Q.mark=Q.mark===i?null:i,Z.radio.event(`mark`,Q.mark),xg(Q.mark?n(`已标记 · 优先集火`,`Target marked · Focus fire`):n(`已取消集火`,`Target released`),1100)):a?performance.now()-r.start>420&&!Z.merging?jg(a):Og(a):(Eg(null),Q.mark=null,Z.radio.event(`mark`,null))},e.onpointercancel=kg,e.onpointerleave=()=>{Z.hover=Z.target=null},document.onkeydown=e=>{if(e.metaKey||e.altKey||e.ctrlKey)return;let t=e.key.toLowerCase();if(Z.modal===`ranks`)t===`escape`&&!e.isComposing&&(e.preventDefault(),yg.back());else if(t===`b`&&!e.repeat&&(!Z.modal||Z.modal===`settings`))cg();else if(Z.modal){if(Z.modal===`practiceEnd`&&t===`escape`){Rg();return}if(t===`escape`&&Z.modal===`stages`&&Q.phase===`won`){Bg(`won`);return}t===`escape`&&!Q.finished&&(e.preventDefault(),Bg(Z.modal===`restart`?`pause`:null))}else e.repeat||(t===`k`?yg.open():t===`t`?Bg(`settings`):t===`p`||Z.photo&&t===`escape`?Ug(!Z.photo):([` `,`arrowleft`,`arrowright`,`arrowup`,`arrowdown`].includes(t)&&e.preventDefault(),ug.add(t),t===`escape`?Z.selection?Eg(null):Q.pilot?Mg():Bg(`pause`):t===`f`?Q.pilot?Mg():jg(Ag()||Q.hero):t===`q`?Ng(-1):t===`e`?Ng(1):t===`r`?X(`emp`).click():t===`v`?X(`speed`).click():t===`g`?Ig(Q.pilot||Ag()||Q.cars.find(e=>e.level===Zd)):t===`l`?Bg(`stages`):t===`m`?Bg(`fleet`):t===`h`?(Mg(),Eg(null),$.home()):t===`?`||t===`/`?Bg(`help`):t===`c`&&Q.pilot?X(`lens`).click():t===`enter`&&!(e.target instanceof HTMLButtonElement&&e.target.matches(`:focus-visible`))?(e.preventDefault(),Pg()):t===` `&&(Q.pilot?(Pg(),Z.assist=!0):Q.active?Bg(`pause`):Pg())))},document.onkeyup=e=>{ug.delete(e.key.toLowerCase()),e.key===` `&&(Z.assist=!1)},window.addEventListener(`blur`,kg),document.addEventListener(`visibilitychange`,()=>{document.hidden&&Q.active&&!Z.modal&&Bg(`pause`)}),window.onresize=qg}function Gg(){if(!Q.pilot||!Q.active||Q.pilot.cd>0||Q.pilot.locked||$.jump>.1)return;let e=Z.assist?Q.target(Q.pilot,48):pg.alienAt($.pointer.x,$.pointer.y,!0);(!Z.assist||e)&&Q.fire(Q.pilot,e,!0,$.aim())}function Kg(){let e=(bg?[168e4,289e4,882e3]:[648e4,162e5,183e4])[Z.quality||0],t=Z.quality===1?bg?2.587:2.14:Z.quality===2?1.095:1.984,n=Z.quality===1?1.32:.75,r=Math.min(Math.max(devicePixelRatio,n),t,Math.sqrt(e/(innerWidth*innerHeight)))*(Z.renderScale??1);fg.resize(innerWidth,innerHeight,r)}function qg(){Kg(),pg.resize(),$.pointCenter(),$.atHome&&(Q.active||Q.wave>1?$.frameWave(!0):$.home(!0)),Z.modal&&Jg(0)}function Jg(e){Z.clock+=e;let t=Q.pilot;if(Z.damageUntil&&(X(`hurt`).style.opacity=.76*G((Z.damageUntil-Z.clock)/.52,0,1),Z.damageUntil<=Z.clock&&(Z.damageUntil=0)),Z.storyUntil&&Z.clock>Z.storyUntil&&(X(`story`).hidden=!0,Z.storyUntil=null),Z.toastUntil&&Z.clock>Z.toastUntil&&(X(`notice`).hidden=!0,Z.toastUntil=null),t){let n=(ug.has(`arrowright`)||ug.has(`d`)?1:0)-(ug.has(`arrowleft`)||ug.has(`a`)?1:0),r=(ug.has(`arrowdown`)||ug.has(`s`)?1:0)-(ug.has(`arrowup`)||ug.has(`w`)?1:0);(n||r)&&$.rotate(n*e*393,r*e*303),Z.assist&&$.align(Q.target(t,48))}$.update(e);let r=e*Z.speed;for(;r>0&&Q.active;){let e=Math.min(r,1/60);(Z.assist||Z.fire)&&Gg(),Q.step(e),r-=e}vg&&Cg();let i=Q.active&&Q.chain>=2&&Q.time-Q.lastKill<2.45;if(X(`combo`).hidden=!i,i&&(X(`combo`).textContent=Q.chain+n(` 连击`,` streak`)),Z.report&&(am(Z,e),Z.modal===`won`&&$.motion&&($.goalYaw=Math.max(.358,$.goalYaw-.042*e))),Q.pilot){let e=Q.pilot;X(`heat`).style.width=Math.round(e.heat*100)+`%`,X(`heat`).style.background=e.locked?`#ff7b51`:`var(--ice)`,X(`gunName`).textContent=e.offline>0?n(`抢修 `,`Repair `)+Math.ceil(e.offline)+`s`:e.mech?n(`巡卫 · `,`Mech · `)+c(ff(e)):e.locked?n(`冷却中`,`Cooling`):($.optics?n(`瞄具 · `,`Sight · `):``)+c(ff(e)),X(`lens`).classList.toggle(`on`,$.optics),(!Z.radar||Z.clock-Z.radar>.1)&&(fg.radar.draw(Q,e),Z.radar=Z.clock),X(`world`).style.cursor=`none`}if(Q.active){let e=Q.aliens.find(e=>e.type===3&&e.hp>0);X(`game`).classList.toggle(`warning`,!!e?.warning&&e.warning>0),e&&(X(`left`).textContent=n(`母机 `,`Carrier `)+Math.ceil(100*e.hp/e.max)+`% · `+(e.warning>0?n(`干扰 `,`Jam `)+e.warning.toFixed(1)+`s`:Q.jam>0?n(`离线 `,`Offline `)+Q.jam.toFixed(1)+`s`:n(`余 `,``)+(Q.queue.length+Q.aliens.length)+n(` 架`,` left`))),X(`emp`).disabled=Q.emp>0,X(`wait`).textContent=Q.emp>0?Math.ceil(Q.emp):``}Z.report||fg.weather.update(Z.clock,e),Nf(Q.active,fg.weather.rain,!!Q.pilot,!!Z.modal&&!Z.report,!!Z.report),mg.update(e*Z.speed,Z.clock,Q.pilot?$.aim():null),fg.lights(Z.clock,Z.selection),Z.shadowUpdate&&Z.clock>Z.shadowUpdate&&!Q.pilot&&(Z.shadowUpdate=0,fg.renderer.shadowMap.needsUpdate=!0),fg.weather.reflect(Z.clock),fg.mirrors.draw(Q.pilot?.view.inside?Q.pilot:null,Z.clock),Z.radio.tick(e),pg.draw(e,Z.clock),fg.draw()}function Yg(e){let t=G((e-hg)*.001,0,.09);hg=e,Z.report&&!Z.manualClock&&(Z.modal===`clear`||Z.modal===`won`)&&Z.reportTime<(Z.modal===`won`?5.8:1.49)?(Z.reportTime+=t,Jg(t)):!Z.modal&&!Z.manualClock&&(Q.active&&t>0&&!Z.quality&&(Z.cost=Z.cost?Z.cost*.955+t*.045:t,Z.cost>.034?(Z.stalls=(Z.stalls||0)+1,Z.stalls>55&&(Z.renderScale??1)>.66&&(Z.stalls=0,Z.renderScale=(Z.renderScale??1)*.8,Z.cost=.016,Kg())):Z.stalls=0),Jg(t)),requestAnimationFrame(Yg)}async function Xg(){fg=await Wp(X(`world`)),X(`loading`).textContent=n(`正在校准车位与视角`,`Calibrating cameras`),Wm(fg,Q),fg.lights=xm(fg,Q),em(fg,Q),fg.mirrors=wm(fg),mg=Z.eq=await Jh(fg,Q),$=new Xh(fg,Q);try{localStorage.getItem(`anchor17.motion`)!==null&&($.motion=localStorage.getItem(`anchor17.motion`)===`true`)}catch{}Z.quality=0;try{let e=Number(localStorage.getItem(`anchor17.quality`));[0,1,2].includes(e)&&(Z.quality=e)}catch{}Z.setQuality=e=>{Z.quality=e,Z.renderScale=1,Z.stalls=0,Z.cost=0;try{localStorage.setItem(`anchor17.quality`,String(e))}catch{}Kg(),fg.weather.refresh()},Z.radio=ep(Q,Z,Fg),Q.notify=zg,pg=og(fg,Q,$,Z,Og),Wg(),qg(),Cg(),Jg(0),X(`load`).hidden=!0,window.ready=!0,lg.points.length>1&&xg(n(`已解锁第 `+lg.points.length+` 波 · 点顶部波次继续`,`Wave `+lg.points.length+` unlocked · Tap the wave to resume`),4100),!document.querySelector(`meta[name="anchor-online"]`)&&location.hash===`#test`&&(window.lab={audioState:Vf,beginRecording:zf,finishRecording:Bf,progress:lg,w:fg,b:Q,dir:$,ui:Z,marks:pg,eq:mg,draw:Jg,enter:jg,leave:Mg,panel:Eg,restart:Hg,begin:Pg,select:Og,modal:Bg}),hg=performance.now(),requestAnimationFrame(Yg)}Xg().catch(e=>{console.error(e),X(`loading`).textContent=n(`无法启动三维场景。请用支持 WebGL 2 的 Chrome 或 Safari 打开。 `,`Use a WebGL 2 browser such as Chrome or Safari. `)+e.message,X(`progress`).hidden=!0})})();