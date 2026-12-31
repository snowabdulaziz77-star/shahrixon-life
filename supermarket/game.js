import * as THREE from 'three';

const scene=new THREE.Scene();scene.background=new THREE.Color(0xc7d4cb);scene.fog=new THREE.Fog(0xc7d4cb,24,58);
const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.1,90);camera.position.set(0,1.7,10);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;document.querySelector('#game').prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xf2fff2,0x647365,2.0));const sun=new THREE.DirectionalLight(0xfff2d9,2.5);sun.position.set(-8,16,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);scene.add(sun);
const mat=(c,r=.8,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const floorMat=mat(0xd4d6ca),wallMat=mat(0xe7e9df),dark=mat(0x27342d),green=mat(0x315a42),lime=mat(0xd7ff79),metal=mat(0x84918b,.38,.65),wood=mat(0xb68a59);
function box(parent,w,h,d,m,x,y,z,cast=true){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o;}
function cylinder(parent,r1,r2,h,m,x,y,z,n=20){const o=new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,n),m);o.position.set(x,y,z);o.castShadow=true;parent.add(o);return o;}
box(scene,34,.3,42,floorMat,0,-.18,-5,false);
box(scene,34,7,.35,wallMat,0,3.3,-25,false);box(scene,34,7,.35,wallMat,0,3.3,15,false);box(scene,.35,7,40,wallMat,-17,3.3,-5,false);box(scene,.35,7,40,wallMat,17,3.3,-5,false);
box(scene,34,.25,40,mat(0xf4f2e8),0,6.65,-5,false);
for(let x=-12;x<=12;x+=6){const lamp=new THREE.Mesh(new THREE.BoxGeometry(3.2,.08,.55),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xfff4d8,emissiveIntensity:1.1}));lamp.position.set(x,6.45,-4);scene.add(lamp);const l=new THREE.PointLight(0xfff2d7,35,13,2);l.position.set(x,5.9,-4);scene.add(l);}
const signCanvas=document.createElement('canvas');signCanvas.width=1024;signCanvas.height=220;const sc=signCanvas.getContext('2d');sc.fillStyle='#244632';sc.fillRect(0,0,1024,220);sc.fillStyle='#d7ff79';sc.font='bold 90px Arial';sc.fillText('MARKET DAY',55,145);sc.fillStyle='#ffffff';sc.font='30px Arial';sc.fillText('FRESH FOOD  ·  GOOD DAY',60,190);const signTex=new THREE.CanvasTexture(signCanvas);const sign=new THREE.Mesh(new THREE.PlaneGeometry(10,2.15),new THREE.MeshBasicMaterial({map:signTex}));sign.position.set(0,4.5,-24.78);scene.add(sign);
const colliders=[{x:0,z:-25,w:34,d:.5},{x:0,z:15,w:34,d:.5},{x:-17,z:-5,w:.5,d:40},{x:17,z:-5,w:.5,d:40}];
const products=[];const productData=[
 {name:'Motivis qora g‘ovak shokoladi · 80 g',brand:'MOTIVIS',price:12000,color:0x292b2b,shape:'box',x:-11,z:-7,required:true},
 {name:'Motivis sutli g‘ovak shokoladi · 80 g',brand:'MOTIVIS',price:12000,color:0x8a5638,shape:'box',x:-11,z:-8.1,required:true},
 {name:'Motivis qora shokoladi · 80 g',brand:'MOTIVIS',price:12000,color:0x45302a,shape:'box',x:-11,z:-9.2,required:true},
 {name:'Choco Break Milk · 300 g',brand:'CHOCO BREAK',price:28000,color:0xd7b34c,shape:'bag',x:-5,z:-7,required:true},
 {name:'Choco Break Coconut · 300 g',brand:'CHOCO BREAK',price:28000,color:0x56a8c4,shape:'bag',x:-5,z:-8.1,required:true},
 {name:'Choco Break Cacao · 300 g',brand:'CHOCO BREAK',price:28000,color:0xb8473c,shape:'bag',x:-5,z:-9.2,required:true},
 {name:'Choco Break Quadro Pistachio',brand:'CHOCO BREAK',price:22000,color:0x6a9d4e,shape:'box',x:1,z:-7},
 {name:'Choco Break Quadro Toffee',brand:'CHOCO BREAK',price:22000,color:0xc77a32,shape:'box',x:1,z:-8.1},
 {name:'Peppy shirinligi',brand:'PEPPY',price:16000,color:0xe5a52f,shape:'bag',x:1,z:-9.2},
 {name:'Dream wafers',brand:'DREAM WAFERS',price:18000,color:0x7252a0,shape:'box',x:7,z:-7},
 {name:'9 qavatli vafli',brand:'CRAFERS',price:15000,color:0xc68a45,shape:'box',x:7,z:-8.1},
 {name:'Crafers cookies',brand:'CRAFERS',price:17000,color:0xa66e42,shape:'box',x:7,z:-9.2}
];
function makeProduct(p){
 const g=new THREE.Group();let main;
 if(p.shape==='round'){main=new THREE.Mesh(new THREE.SphereGeometry(.32,22,18),mat(p.color));main.scale.set(1,.9,1);}
 else if(p.shape==='bottle'){main=new THREE.Mesh(new THREE.CylinderGeometry(.18,.24,.72,18),mat(p.color,.3));const neck=cylinder(g,.09,.13,.2,mat(p.color),0,.46,0,16);cylinder(g,.085,.085,.12,mat(0xe9e4d7),0,.62,0,16);}
 else if(p.shape==='carton'){main=new THREE.Mesh(new THREE.BoxGeometry(.42,.76,.34),mat(p.color));const top=box(g,.3,.14,.34,mat(0x9bc7d2),0,.44,0);}
 else if(p.shape==='bread'){main=new THREE.Mesh(new THREE.SphereGeometry(.36,20,14),mat(p.color));main.scale.set(1,.58,.7);}
 else if(p.shape==='banana'){main=new THREE.Mesh(new THREE.TorusGeometry(.27,.11,10,22,Math.PI*1.25),mat(p.color));main.rotation.z=-.5;}
 else if(p.shape==='bag'){main=new THREE.Mesh(new THREE.BoxGeometry(.48,.7,.2),mat(p.color));}
 else if(p.shape==='cup'){main=new THREE.Mesh(new THREE.CylinderGeometry(.2,.15,.48,20),mat(p.color));}
 else{main=new THREE.Mesh(new THREE.BoxGeometry(.46,.58,.32),mat(p.color));}
 if(main){main.position.y=.45;main.castShadow=true;g.add(main);}
 if(p.shape!=='round'&&p.shape!=='banana')box(g,.49,.035,.34,mat(0xf3ead7),0,.45,.175,false);
 // Original, text-based wrapper artwork inspired by CRAFERS product families.
 const labelCanvas=document.createElement('canvas');labelCanvas.width=512;labelCanvas.height=320;
 const labelCtx=labelCanvas.getContext('2d');labelCtx.fillStyle=p.color?('#'+p.color.toString(16).padStart(6,'0')):'#315a42';labelCtx.fillRect(0,0,512,320);
 labelCtx.fillStyle='#ffffff';labelCtx.textAlign='center';labelCtx.font='bold 48px Arial';labelCtx.fillText(p.brand||'CRAFERS',256,105);
 labelCtx.fillStyle='#fff8e8';labelCtx.font='bold 27px Arial';
 const parts=p.name.split(' ');let line='',rows=[];parts.forEach(word=>{const test=line?line+' '+word:word;if(labelCtx.measureText(test).width>450){rows.push(line);line=word;}else line=test;});if(line)rows.push(line);
 rows.slice(0,3).forEach((t,i)=>labelCtx.fillText(t,256,165+i*40));
 labelCtx.fillStyle='#d7ff79';labelCtx.fillRect(0,278,512,42);labelCtx.fillStyle='#172016';labelCtx.font='bold 22px Arial';labelCtx.fillText('MARKET DAY · DEMO',256,307);
 const labelTexture=new THREE.CanvasTexture(labelCanvas);labelTexture.colorSpace=THREE.SRGBColorSpace;
 const wrapperLabel=new THREE.Mesh(new THREE.PlaneGeometry(.43,.28),new THREE.MeshBasicMaterial({map:labelTexture}));
 wrapperLabel.position.set(0,.45,.181);g.add(wrapperLabel);
 const base=new THREE.Mesh(new THREE.CircleGeometry(.43,24),new THREE.MeshBasicMaterial({color:p.required?0xd7ff79:0xffffff,transparent:true,opacity:.0}));base.rotation.x=-Math.PI/2;base.position.y=.04;g.add(base);
 g.position.set(p.x,1.12,p.z);scene.add(g);p.group=g;p.mesh=main||g;p.taken=false;products.push(p);
}
const shelfXs=[-11,-5,1,7];for(const x of shelfXs){
 const rack=new THREE.Group();rack.position.set(x,0,-8.4);scene.add(rack);
 box(rack,5.25,.18,3.4,metal,0,.16,0);box(rack,5.25,.18,.15,green,0,3.45,-1.62);
 for(const y of [1.15,2.25,3.3]){box(rack,5.1,.13,3.05,wood,0,y,0);box(rack,5.12,.07,.1,metal,0,y+.12,1.48,false);}
 for(const dx of [-2.5,2.5])box(rack,.12,3.4,.12,metal,dx,1.8,0);
 box(rack,5.25,.12,.12,green,0,3.6,0);
}
productData.forEach(makeProduct);
// Shopper collision: walk in the aisles, never through the racks.
for(const x of shelfXs) colliders.push({x,z:-8.4,w:5.55,d:3.65});
// Suspended aisle headers and luminous shelf-edge rails.
const aisleNames=['MOTIVIS SHOKOLADLARI','CHOCO BREAK','PEPPY & QUADRO','VAFLI & PECHENYE'];
shelfXs.forEach((x,i)=>{
 const header=new THREE.Group();header.position.set(x,4.25,-6.35);scene.add(header);
 box(header,4.9,.68,.16,green,0,0,0);
 const c=document.createElement('canvas');c.width=900;c.height=150;const ctx=c.getContext('2d');
 ctx.fillStyle='#244632';ctx.fillRect(0,0,900,150);ctx.fillStyle='#d7ff79';ctx.font='bold 48px Arial';ctx.textAlign='center';ctx.fillText(aisleNames[i],450,94);
 const tx=new THREE.CanvasTexture(c);const board=new THREE.Mesh(new THREE.PlaneGeometry(4.7,.58),new THREE.MeshBasicMaterial({map:tx}));board.position.z=.09;header.add(board);
 box(scene,5.05,.045,.055,lime,x,1.32,-6.91,false);
});
// Glass-front refrigerated section with cool lighting and stocked shelves.
const fridge=new THREE.Group();fridge.position.set(14,0,-11);scene.add(fridge);
box(fridge,4.6,3.8,1.15,dark,0,1.9,0);
for(let i=0;i<3;i++){
 box(fridge,1.38,3.25,.08,mat(0x9bc8ca,.18,.25),-1.48+i*1.48,1.92,.61);
 const glow=new THREE.PointLight(0xa8e5e8,5,4);glow.position.set(-1.48+i*1.48,2,-.3);fridge.add(glow);
}
for(let i=0;i<8;i++)box(fridge,.22,.48,.2,mat([0xe7c85e,0x78b8d1,0xf0eee2,0xc96b53][i%4]),-1.65+(i%4)*1.08,.7+Math.floor(i/4)*1.15,.36);
// Fresh produce display at the entrance side.
const produce= new THREE.Group();produce.position.set(-12,0,3);scene.add(produce);box(produce,4,.65,2.2,wood,0,.35,0);box(produce,4,.12,2.2,green,0,.72,0);
for(let i=0;i<18;i++){const a=new THREE.Mesh(new THREE.SphereGeometry(.25,14,12),mat([0xd94d39,0xe2bd38,0x6a9b4f][i%3]));a.position.set(-1.65+(i%6)*.65,.98+Math.floor(i/6)*.12,(i%2)*.55-.25);a.castShadow=true;produce.add(a);}
const checkout=new THREE.Group();checkout.position.set(11,0,5);scene.add(checkout);box(checkout,5,.95,1.7,dark,0,.48,0);box(checkout,3.1,.08,1.45,metal,-.3,1,0);box(checkout,1.1,.85,.85,green,1.65,.85,-.05);box(checkout,.75,.08,.5,mat(0x9fe0a4),1.65,1.32,-.05);box(checkout,.8,.08,.6,mat(0x202c25),-1.3,1.1,-.2);const till=box(checkout,.7,.45,.45,mat(0x252e2a),-1.3,1.35,-.2);
const cashierSign=new THREE.Mesh(new THREE.PlaneGeometry(3.6,.65),new THREE.MeshBasicMaterial({color:0x244632}));cashierSign.position.set(0,2.15,-.1);checkout.add(cashierSign);
const cashierCanvas=document.createElement('canvas');cashierCanvas.width=512;cashierCanvas.height=100;const cc=cashierCanvas.getContext('2d');cc.fillStyle='#244632';cc.fillRect(0,0,512,100);cc.fillStyle='#d7ff79';cc.font='bold 48px Arial';cc.textAlign='center';cc.fillText('KASSA  ·  CHECKOUT',256,66);cashierSign.material.map=new THREE.CanvasTexture(cashierCanvas);cashierSign.material.needsUpdate=true;
// A friendly 3D cashier behind the checkout counter.
const cashier=new THREE.Group();cashier.position.set(12.1,0,3.1);scene.add(cashier);
const skin=mat(0xc99170),uniform=mat(0x315a42),apron=mat(0xd7ff79);
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.32,.62,4,10),uniform);torso.position.y=1.12;cashier.add(torso);
box(cashier,.43,.56,.12,apron,0,1.08,.25);
const face=new THREE.Mesh(new THREE.SphereGeometry(.23,20,16),skin);face.position.y=1.72;cashier.add(face);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.235,18,12,0,Math.PI*2,0,Math.PI*.52),mat(0x30271f));hair.position.y=1.82;cashier.add(hair);
for(const x of [-.39,.39]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.095,.52,4,8),uniform);arm.position.set(x,1.12,.02);arm.rotation.z=x<0?-.18:.18;cashier.add(arm);}
const player=new THREE.Group();scene.add(player);player.position.set(0,0,10);
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.28,.65,4,8),mat(0x314458));body.position.y=1.05;player.add(body);const head=new THREE.Mesh(new THREE.SphereGeometry(.2,16,14),mat(0xc68f6a));head.position.y=1.65;player.add(head);
let yaw=0,pitch=0,locked=false,drag=false,lastX=0,lastY=0;const keys=new Set(),touch=new Set();const raycaster=new THREE.Raycaster();raycaster.far=3.3;const center=new THREE.Vector2(0,0);
// Shopping trolley stays in the foreground, attached to the first-person camera.
const trolley=new THREE.Group();camera.add(trolley);trolley.position.set(0,-.94,-1.55);
const wire=mat(0x9ba79e,.32,.72),rubber=mat(0x202722,.85);
const tray=new THREE.Mesh(new THREE.BoxGeometry(.9,.52,.7),new THREE.MeshStandardMaterial({color:0x91a69a,wireframe:true,transparent:true,opacity:.9}));tray.position.set(0,.15,0);trolley.add(tray);
for(const x of [-.48,.48])for(const z of [-.36,.36]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.085,.085,.055,14),rubber);wheel.rotation.z=Math.PI/2;wheel.position.set(x,-.18,z);trolley.add(wheel);}
for(const x of [-.42,.42]){const bar=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.85,8),wire);bar.position.set(x,.18,-.38);trolley.add(bar);}
const handle=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.92,10),green);handle.rotation.z=Math.PI/2;handle.position.set(0,.52,-.38);trolley.add(handle);
const basket=[];const required=productData.filter(p=>p.required);const money=250000;
const moneyText=n=>Math.round(n).toLocaleString('uz-UZ')+' so‘m';
const $=s=>document.querySelector(s);
function toast(t){const el=$('#toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),1900);}
function updateUI(){
 $('#basketCount').textContent=basket.length;$('#basketTotal').textContent=moneyText(basket.reduce((a,p)=>a+p.price,0));
 $('#basketItems').innerHTML=basket.length?basket.map(p=>'<div class="basket-row"><span>'+p.name+'</span><span>'+moneyText(p.price)+'</span></div>').join(''):'<p class="empty">Savatchangiz hozircha bo‘sh.</p>';
 const got=required.filter(p=>basket.includes(p)).length;$('#progressBar').style.width=(got/required.length*100)+'%';$('#progressText').textContent=got+' / '+required.length+' MAHSULOT';
 $('#missionTitle').textContent=got===5?'Kassaga yo‘l oling':'Mahsulotlarni toping';$('#missionText').textContent=got===5?'Barcha kerakli mahsulotlar savatchada. Kassaga boring.':'CRAFERS shirinliklarini topib, savatchaga soling. Narxlar demo uchun.';
}
function pick(){
 raycaster.setFromCamera(center,camera);const targets=products.filter(p=>!p.taken).map(p=>p.mesh);const hits=raycaster.intersectObjects(targets,true);
 if(!hits.length){toast('Mahsulotni markazga to‘g‘rilang');return;}
 let obj=hits[0].object;let p=products.find(v=>v.mesh===obj||v.group===obj.parent||v.group===obj.parent?.parent);if(!p){p=products.find(v=>v.mesh&&v.mesh.parent===obj.parent);}
 if(!p)return;
 p.taken=true;p.group.visible=false;basket.push(p);updateUI();toast(p.name+' savatchaga qo‘shildi');
}
function interact(){raycaster.setFromCamera(center,camera);const hits=raycaster.intersectObjects(products.filter(p=>!p.taken).map(p=>p.mesh),true);if(hits.length){let o=hits[0].object;let p=products.find(v=>v.mesh===o||v.mesh===o.parent||v.group===o.parent||v.group===o.parent?.parent);if(p){p.taken=true;p.group.visible=false;basket.push(p);updateUI();toast(p.name+' savatchaga qo‘shildi');return;}}if(Math.hypot(player.position.x-11,player.position.z-5)<4.3){if(basket.length===0){toast('Avval savatchaga mahsulot oling');return;}$('#checkoutSummary').textContent=basket.length+' ta mahsulot xarid qilmoqdasiz.';$('#checkoutTotal').textContent=moneyText(basket.reduce((a,p)=>a+p.price,0));$('#checkout').hidden=false;document.exitPointerLock?.();return;}toast('Yaqinroq boring va mahsulotga qarang');}
function nearProduct(){raycaster.setFromCamera(center,camera);const hits=raycaster.intersectObjects(products.filter(p=>!p.taken).map(p=>p.mesh),true);return hits.length>0;}
renderer.domElement.addEventListener('click',()=>{if(!locked&&!isMobile())renderer.domElement.requestPointerLock?.();});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement;});
document.addEventListener('mousemove',e=>{if(locked){yaw-=e.movementX*.0022;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0018,-.55,.55);}});
renderer.domElement.addEventListener('pointerdown',e=>{if(locked)return;drag=true;lastX=e.clientX;lastY=e.clientY;});
addEventListener('pointerup',()=>drag=false);addEventListener('pointermove',e=>{if(!drag||locked)return;yaw-=(e.clientX-lastX)*.004;pitch=THREE.MathUtils.clamp(pitch-(e.clientY-lastY)*.003,-.55,.55);lastX=e.clientX;lastY=e.clientY;});
addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.key.toLowerCase()==='f'&&!e.repeat)interact();});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>{keys.clear();touch.clear();});
document.querySelectorAll('[data-move]').forEach(b=>{const k=b.dataset.move;b.addEventListener('pointerdown',e=>{e.preventDefault();touch.add(k)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>touch.delete(k)));});
$('#takeMobile').addEventListener('click',interact);$('#payButton').addEventListener('click',()=>{const total=basket.reduce((a,p)=>a+p.price,0);if(total>money){toast('Byudjet yetarli emas');return;}$('#checkout').hidden=true;toast('Demo xarid yakunlandi! Haqiqiy buyurtma hali ulanmagan.');$('#missionTitle').textContent='Ajoyib xarid!';$('#missionText').textContent='Bu sinov rejimi. Haqiqiy buyurtma va to‘lov keyingi bosqichda ulanadi.';$('#progressText').textContent='VAZIFA BAJARILDI';$('#progressBar').style.width='100%';$('#cash').textContent='QOLGAN · '+moneyText(money-total);$('#payButton').disabled=true;$('#payButton').textContent='DEMO YAKUNLANDI';});
$('#closeCheckout').addEventListener('click',()=>$('#checkout').hidden=true);
function isMobile(){return matchMedia('(max-width:700px)').matches;}
const clock=new THREE.Clock();let elapsed=0;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);elapsed+=dt;
 const forward=keys.has('w')||keys.has('arrowup')||touch.has('forward'),back=keys.has('s')||keys.has('arrowdown')||touch.has('back'),left=keys.has('a')||keys.has('arrowleft')||touch.has('left'),right=keys.has('d')||keys.has('arrowright')||touch.has('right');
 let dx=(right?1:0)-(left?1:0),dz=(back?1:0)-(forward?1:0);if(dx||dz){const l=Math.hypot(dx,dz);dx/=l;dz/=l;const speed=(keys.has('shift')?5.1:3.25)*dt,s=Math.sin(yaw),c=Math.cos(yaw);const nx=player.position.x+(dx*c+dz*s)*speed,nz=player.position.z+(dz*c-dx*s)*speed;
 const blocked=colliders.some(b=>Math.abs(nx-b.x)<b.w/2+.35&&Math.abs(nz-b.z)<b.d/2+.35);if(!blocked){player.position.x=THREE.MathUtils.clamp(nx,-16,16);player.position.z=THREE.MathUtils.clamp(nz,-24,14);}else{if(!colliders.some(b=>Math.abs(nx-b.x)<b.w/2+.35&&Math.abs(player.position.z-b.z)<b.d/2+.35))player.position.x=nx;if(!colliders.some(b=>Math.abs(player.position.x-b.x)<b.w/2+.35&&Math.abs(nz-b.z)<b.d/2+.35))player.position.z=nz;}}
 player.position.x=THREE.MathUtils.clamp(player.position.x,-16,16);player.position.z=THREE.MathUtils.clamp(player.position.z,-24,14);
 camera.position.set(player.position.x,1.68,player.position.z);camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=pitch;trolley.rotation.y=.018*Math.sin(elapsed*2.2);cashier.rotation.y=.035*Math.sin(elapsed*1.4);cashier.position.y=.018*Math.sin(elapsed*2.5);
 const closeCash=Math.hypot(player.position.x-11,player.position.z-5)<4.3;const looking=nearProduct();const prompt=$('#prompt');if(closeCash){prompt.style.display='block';prompt.textContent='F  ·  KASSAGA BORISH';}else if(looking){prompt.style.display='block';prompt.textContent='F  ·  MAHSULOTNI OLISH';}else{prompt.style.display='none';}
 // Gentle product shelf glints.
 products.forEach((p,i)=>{if(!p.taken&&p.group.visible){p.group.position.y=1.12+.025*Math.sin(elapsed*2+i);}});
 renderer.render(scene,camera);
}
animate();updateUI();setTimeout(()=>$('#loading').classList.add('hide'),700);setTimeout(()=>$('#loading').remove(),1300);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));});
