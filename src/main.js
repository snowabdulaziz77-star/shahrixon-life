import * as THREE from 'three';

const root = document.querySelector('#game');
const loading = document.querySelector('#loading');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9db8ca);
scene.fog = new THREE.Fog(0x9db8ca, 42, 145);

const camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 250);
camera.position.set(0, 5.4, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
root.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xe4f2ff, 0x65704f, 2.0));
const sun = new THREE.DirectionalLight(0xffedcf, 3.2);
sun.position.set(-24, 38, 18);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -45; sun.shadow.camera.right = 45;
sun.shadow.camera.top = 45; sun.shadow.camera.bottom = -45;
scene.add(sun);

const mat = (color, roughness=0.9) => new THREE.MeshStandardMaterial({ color, roughness });
const groundMat = mat(0x84977a);
const roadMat = mat(0x343b43);
const sidewalkMat = mat(0xb7b4a8);
const white = mat(0xf0e8d8);
const sand = mat(0xd7b98d);
const blue = mat(0x8ca8b5);
const terracotta = mat(0xb87558);
const dark = mat(0x283544);
const green = mat(0x477b56);

function box(parent, w,h,d, material, x,y,z, cast=true) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), material);
  mesh.position.set(x,y,z); mesh.castShadow=cast; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
box(scene, 240, .2, 240, groundMat, 0,-.16,0,false);

// Main avenue and pedestrian pavements
box(scene, 12,.12,180,roadMat,0,-.02,0,false);
box(scene, 2,.18,180,sidewalkMat,-7,.02,0,false);
box(scene, 2,.18,180,sidewalkMat,7,.02,0,false);
for(let z=-82;z<90;z+=12){
  box(scene,.16,.025,5,mat(0xe7dfc9),0,.055,z,false);
}
for(const x of [-5.65,5.65]) box(scene,.12,.08,180,mat(0xe5e0d4),x,.12,0,false);

function makeTree(x,z,scale=1){
  const g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(scale); scene.add(g);
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.23,1.7,7),mat(0x72503a)); trunk.position.y=.85; trunk.castShadow=true; g.add(trunk);
  const crown=new THREE.Mesh(new THREE.SphereGeometry(1.05,9,7),mat(0x477653)); crown.position.y=2.15; crown.scale.set(1,1.05,.9); crown.castShadow=true; g.add(crown);
}
function makeBuilding(x,z,w,d,h,wall,seed){
  const g=new THREE.Group(); g.position.set(x,0,z); scene.add(g);
  box(g,w,h,d,mat(wall),0,h/2,0);
  box(g,w+.18,.22,d+.18,mat(seed%2?0x9a7658:0x6f6b65),0,h+.11,0);
  // Decorative front entrance and windows face the avenue.
  box(g,w*.2,2.15,.12,dark,0,1.08,d/2+.07);
  for(let yy=2.2;yy<h-1;yy+=2.2){
    for(let xx=-w/2+1.2;xx<w/2-.5;xx+=2.3){
      const windowMat=new THREE.MeshStandardMaterial({color:seed%3===0?0x9fc0cb:0x54707a,metalness:.12,roughness:.28});
      box(g,.95,1.15,.1,windowMat,xx,yy,d/2+.08);
      box(g,1.04,.08,.13,white,xx,yy,d/2+.14,false);
    }
  }
  // Sign panel is intentionally text-free until local business names are confirmed.
  box(g,w*.55,.48,.16,mat(0xeee5d4),0,h*.72,d/2+.12);
  return g;
}
const palette=[0xe4d3b7,0xd8c4a3,0xc8d3d1,0xd8b9a2,0xe8dfcb,0xbcc9c4];
let seed=1;
for(let z=-75;z<=75;z+=17){
  const h1=8+(seed%4)*1.7, h2=7+((seed+2)%4)*1.6;
  makeBuilding(-15-(seed%3),z,12,11,h1,palette[seed%palette.length],seed);
  makeBuilding(15+(seed%2),z-5,12,11,h2,palette[(seed+2)%palette.length],seed+1);
  makeTree(-8.5,z+6,.8+(seed%3)*.12);
  makeTree(8.5,z-1,.85);
  seed++;
}
// Small market square in the distance
box(scene,28,.12,19,mat(0xb6a78c),0,.01,-61,false);
for(let i=0;i<5;i++){
  const x=-10+i*5;
  box(scene,4,2.7,3, i%2?terracotta:sand,x,1.4,-61);
  const canopy=box(scene,4.5,.22,3.5, i%2?mat(0x557a70):mat(0x9d684c),x,2.85,-61);
  canopy.rotation.z=.02;
}
const signPost=new THREE.Group(); signPost.position.set(0,0,-48); scene.add(signPost);
box(signPost,.16,2.8,.16,dark,-4,1.4,0);
box(signPost,.16,2.8,.16,dark,4,1.4,0);
box(signPost,8,.16,.16,dark,0,2.8,0);
box(signPost,7.7,1.15,.12,mat(0x293d4a),0,2.2,.05);

// Player avatar: stylized human silhouette, built from simple geometry.
const player=new THREE.Group(); scene.add(player); player.position.set(0,0,5);
const bodyMat=mat(0x30394b), skin=mat(0xc68f6a), pants=mat(0x202b39), shoe=mat(0x111820);
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.78,4,8),bodyMat); torso.position.y=1.42; torso.castShadow=true; player.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.31,12,10),skin); head.position.y=2.18; head.castShadow=true; player.add(head);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.32,12,8,0,Math.PI*2,0,Math.PI*.55),mat(0x202027)); hair.position.set(0,2.3,-.015); player.add(hair);
const legL=box(player,.22,.72,.25,pants,-.2,.48,0), legR=box(player,.22,.72,.25,pants,.2,.48,0);
const armL=box(player,.2,.65,.22,bodyMat,-.48,1.42,0), armR=box(player,.2,.65,.22,bodyMat,.48,1.42,0);
box(player,.24,.13,.38,shoe,-.2,.1,.04); box(player,.24,.13,.38,shoe,.2,.1,.04);

// Camera follows player; pointer drag rotates the view.
let yaw=0, pitch=.22, dragging=false, lastX=0,lastY=0;
const keys=new Set(), touchMove=new Set(); let running=false;
addEventListener('keydown',e=>{keys.add(e.key.toLowerCase()); if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault();});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return; yaw-=(e.clientX-lastX)*.006; pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastY)*.003,-.05,.65);lastX=e.clientX;lastY=e.clientY;});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointercancel',()=>dragging=false);

document.querySelectorAll('[data-move]').forEach(btn=>{
 const name=btn.dataset.move;
 const on= e=>{e.preventDefault();touchMove.add(name);};
 const off=()=>touchMove.delete(name);
 btn.addEventListener('pointerdown',on);btn.addEventListener('pointerup',off);btn.addEventListener('pointerleave',off);btn.addEventListener('pointercancel',off);
});
const runButton=document.querySelector('#runButton');
runButton.addEventListener('pointerdown',()=>running=true);
['pointerup','pointerleave','pointercancel'].forEach(ev=>runButton.addEventListener(ev,()=>running=false));
document.querySelector('#helpButton').addEventListener('click',()=>document.querySelector('#helpPanel').hidden=false);
document.querySelector('#closeHelp').addEventListener('click',()=>document.querySelector('#helpPanel').hidden=true);

const clock=new THREE.Clock(); let walkTime=0;
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04);
 const forward=keys.has('w')||keys.has('arrowup')||touchMove.has('forward');
 const back=keys.has('s')||keys.has('arrowdown')||touchMove.has('back');
 const left=keys.has('a')||keys.has('arrowleft')||touchMove.has('left');
 const right=keys.has('d')||keys.has('arrowright')||touchMove.has('right');
 const sprint=running||keys.has('shift');
 let dx=(right?1:0)-(left?1:0), dz=(back?1:0)-(forward?1:0);
 const moving=dx!==0||dz!==0;
 if(moving){
   const len=Math.hypot(dx,dz);dx/=len;dz/=len;
   const speed=sprint?8:4.5;
   const sin=Math.sin(yaw),cos=Math.cos(yaw);
   player.position.x+=(dx*cos+dz*sin)*speed*dt;
   player.position.z+=(dz*cos-dx*sin)*speed*dt;
   player.position.x=THREE.MathUtils.clamp(player.position.x,-5.1,5.1);
   player.position.z=THREE.MathUtils.clamp(player.position.z,-86,86);
   player.rotation.y=Math.atan2(dx,dz)+yaw;
   walkTime+=dt*(sprint?13:9);
   legL.rotation.x=Math.sin(walkTime)*.55;legR.rotation.x=-Math.sin(walkTime)*.55;
   armL.rotation.x=-legL.rotation.x*.7;armR.rotation.x=-legR.rotation.x*.7;
 }else{
   legL.rotation.x=THREE.MathUtils.damp(legL.rotation.x,0,10,dt);
   legR.rotation.x=THREE.MathUtils.damp(legR.rotation.x,0,10,dt);
   armL.rotation.x=THREE.MathUtils.damp(armL.rotation.x,0,10,dt);
   armR.rotation.x=THREE.MathUtils.damp(armR.rotation.x,0,10,dt);
 }
 const targetYaw=yaw;
 const distance=8.5, height=4.5;
 const desired=new THREE.Vector3(
  player.position.x+Math.sin(targetYaw)*distance,
  player.position.y+height+pitch*3,
  player.position.z+Math.cos(targetYaw)*distance
 );
 camera.position.lerp(desired,1-Math.exp(-5*dt));
 camera.lookAt(player.position.x,1.2,player.position.z);
 renderer.render(scene,camera);
}
animate();
setTimeout(()=>loading.classList.add('done'),650);
setTimeout(()=>loading.remove(),1300);
addEventListener('resize',()=>{
 camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
});
