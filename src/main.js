import * as THREE from 'three';

const root=document.querySelector('#game');
const loading=document.querySelector('#loading');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x9db8ca);
scene.fog=new THREE.Fog(0x9db8ca,55,190);
const camera=new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.1,320);
camera.position.set(0,5.5,11);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
const qualityProfile=innerWidth<700||devicePixelRatio>2?{pixelRatio:1.25,shadowSize:1024}:{pixelRatio:Math.min(devicePixelRatio,2),shadowSize:2048};
renderer.setPixelRatio(qualityProfile.pixelRatio);
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.08;
renderer.useLegacyLights=false;
root.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xe8f3ff,0x69724f,2.1));
const sun=new THREE.DirectionalLight(0xffedcf,3.3);
sun.position.set(-28,42,25);sun.castShadow=true;
sun.shadow.mapSize.set(qualityProfile.shadowSize,qualityProfile.shadowSize);
sun.shadow.bias=-0.00018;sun.shadow.normalBias=0.025;sun.shadow.radius=4;
sun.shadow.camera.left=-65;sun.shadow.camera.right=65;
sun.shadow.camera.top=65;sun.shadow.camera.bottom=-65;
scene.add(sun);

const mat=(c,r=.88,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const glassMat=new THREE.MeshPhysicalMaterial({color:0x8fb4c7,roughness:.16,metalness:.12,transparent:true,opacity:.88,clearcoat:.85,clearcoatRoughness:.12});
const trimMat=mat(0xf0e6d4,.62),shadowMat=mat(0x4b4e50,.95),roofMat=mat(0x77736c,.9);
const ground=mat(0x879878),road=mat(0x343b43),sidewalk=mat(0xb9b5a8);
const white=mat(0xf1eadb),dark=mat(0x293846),green=mat(0x477a55);
const sand=mat(0xd7b98d),terracotta=mat(0xb87558);

// Procedural surface maps add subtle material breakup without external assets.
function makeSurfaceTexture(base,seed=1,repeatX=8,repeatY=8){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
 const ctx=canvas.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,512,512);
 let n=seed>>>0;const rand=()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296;};
 for(let i=0;i<15000;i++){
  const v=Math.floor(rand()*38)-19,a=.035+rand()*.1;
  ctx.fillStyle=v>0?'rgba(255,255,255,'+a+')':'rgba(0,0,0,'+a+')';
  const x=rand()*512,y=rand()*512,w=1+rand()*5,h=1+rand()*3;
  ctx.fillRect(x,y,w,h);
 }
 const tex=new THREE.CanvasTexture(canvas);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
 tex.repeat.set(repeatX,repeatY);tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=8;return tex;
}
const asphaltMap=makeSurfaceTexture('#343b43',21,14,90);
const earthMap=makeSurfaceTexture('#879878',9,18,18);
const pavementMap=makeSurfaceTexture('#b9b5a8',12,12,100);
road.map=asphaltMap;road.color.set(0xffffff);
ground.map=earthMap;ground.color.set(0xffffff);
sidewalk.map=pavementMap;sidewalk.color.set(0xffffff);

function roundedBuildingGeometry(w,h,d){
 const r=Math.min(.55,w*.08,d*.08),shape=new THREE.Shape();
 shape.moveTo(-w/2+r,-d/2);shape.lineTo(w/2-r,-d/2);
 shape.quadraticCurveTo(w/2,-d/2,w/2,-d/2+r);shape.lineTo(w/2,d/2-r);
 shape.quadraticCurveTo(w/2,d/2,w/2-r,d/2);shape.lineTo(-w/2+r,d/2);
 shape.quadraticCurveTo(-w/2,d/2,-w/2,d/2-r);shape.lineTo(-w/2,-d/2+r);
 shape.quadraticCurveTo(-w/2,-d/2,-w/2+r,-d/2);
 const geo=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.11,bevelThickness:.12,curveSegments:8});
 geo.rotateX(-Math.PI/2);geo.computeVertexNormals();return geo;
}
function box(parent,w,h,d,m,x,y,z,cast=true){
 const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
 o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o;
}
function cylinder(parent,rt,rb,h,m,x,y,z,n=24){
 const o=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,n),m);
 o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;
}
box(scene,280,.2,280,ground,0,-.16,0,false);

// Kalsavoy intersection anchor. Declare before any road markings use it.
const junctionZ=-18;

// Shahrixon main avenue — north/south road.
box(scene,13,.12,210,road,0,-.02,0,false);
box(scene,2,.16,210,sidewalk,-7.5,.02,0,false);
box(scene,2,.16,210,sidewalk,7.5,.02,0,false);
for(let z=-100;z<105;z+=12)box(scene,.15,.025,5,white,0,.055,z,false);
// Cross-street centre dashes and clear roundabout entry stop bars.
for(let x=-88;x<90;x+=12)box(scene,5,.025,.14,white,x,.055,junctionZ,false);
for(const z of [junctionZ-14.2,junctionZ+14.2])box(scene,5.2,.035,.28,white,0,.075,z,false);
for(const x of [-14.2,14.2])box(scene,.28,.035,5.2,white,x,.075,junctionZ,false);

// Four-way cross street through the central roundabout.
box(scene,190,.12,13,road,0,-.02,junctionZ,false);
box(scene,190,.16,2,sidewalk,0,.02,junctionZ-7.5,false);
box(scene,190,.16,2,sidewalk,0,.02,junctionZ+7.5,false);

// Roundabout road ring and landscaped island.
const ring=new THREE.Mesh(new THREE.RingGeometry(8.3,13.2,192),road);
ring.rotation.x=-Math.PI/2;ring.position.set(0,.045,junctionZ);ring.receiveShadow=true;scene.add(ring);
const island=new THREE.Mesh(new THREE.CircleGeometry(8.15,80),mat(0x6d925e));
island.rotation.x=-Math.PI/2;island.position.set(0,.07,junctionZ);island.receiveShadow=true;scene.add(island);
const curb=new THREE.Mesh(new THREE.TorusGeometry(8.2,.22,16,192),sidewalk);
curb.rotation.x=Math.PI/2;curb.position.set(0,.19,junctionZ);scene.add(curb);
const lane=new THREE.Mesh(new THREE.TorusGeometry(11.7,.075,10,192),mat(0xe7dfc9));
lane.rotation.x=Math.PI/2;lane.position.set(0,.12,junctionZ);scene.add(lane);

// Decorative central landmark: a tall, patterned artisan monument.
cylinder(scene,2.0,2.5,.55,mat(0x7d8588),0,.38,junctionZ);
cylinder(scene,1.55,1.8,.35,mat(0xd0c8b6),0,.82,junctionZ);
box(scene,2.8,.22,2.8,mat(0x4c5660),0,1.05,junctionZ);
box(scene,1.75,6.6,.72,mat(0x4b5665),0,4.35,junctionZ);
box(scene,1.35,5.9,.12,mat(0xe0d8c7),0,4.4,junctionZ+.42);
// Abstract ornamental crest — intentionally a civic craft emblem, not a functional tool.
const crest=new THREE.Group();crest.position.set(0,4.1,junctionZ+.52);scene.add(crest);
const crestShape=new THREE.Shape();
crestShape.moveTo(0,2.25);crestShape.quadraticCurveTo(1.15,1.35,.78,.25);
crestShape.quadraticCurveTo(.48,-.9,0,-1.65);
crestShape.quadraticCurveTo(-.48,-.9,-.78,.25);
crestShape.quadraticCurveTo(-1.15,1.35,0,2.25);
const crestMesh=new THREE.Mesh(new THREE.ShapeGeometry(crestShape),mat(0x34485a));
crestMesh.position.z=.08;crest.add(crestMesh);
for(let y=-1.15;y<=1.55;y+=.42){
 const width=.28+(.72*(1-Math.abs(y)/2.2));
 const ornament=new THREE.Mesh(new THREE.TorusGeometry(width,.035,5,24),mat(0xd8c8a6));
 ornament.position.set(0,y,.13);ornament.scale.y=.55;crest.add(ornament);
}
box(scene,3.2,.24,.95,mat(0x3e4a58),0,7.85,junctionZ);
box(scene,2.8,.16,.72,mat(0xd2c6ae),0,8.05,junctionZ);

// Garden beds, low hedges, lamps and yellow/black chevrons around the circle.
for(let i=0;i<16;i++){
 const a=i*Math.PI/8;
 const x=Math.cos(a)*6.4,z=junctionZ+Math.sin(a)*6.4;
 const shrub=new THREE.Mesh(new THREE.IcosahedronGeometry(.48,2),green);
 shrub.position.set(x,.52,z);shrub.scale.set(1,.75,1);shrub.castShadow=true;scene.add(shrub);
}
const streetLights=[];
const lampBulbMaterial=new THREE.MeshStandardMaterial({color:0xffe3a0,emissive:0xffb85c,emissiveIntensity:0,roughness:.28});
for(let i=0;i<8;i++){
 const a=i*Math.PI/4,x=Math.cos(a)*10.4,z=junctionZ+Math.sin(a)*10.4;
 cylinder(scene,.075,.11,1.35,mat(0x4d555b),x,.68,z,8);
 const arm=box(scene,.07,.07,.72,mat(0x4d555b),x,.98,z);
 arm.rotation.y=-a;
 const lamp=new THREE.Mesh(new THREE.SphereGeometry(.18,12,10),lampBulbMaterial);
 lamp.position.set(x,1.42,z);scene.add(lamp);
 const light=new THREE.PointLight(0xffc477,0,12,2);
 light.position.set(x,1.35,z);scene.add(light);
 streetLights.push({light,bulb:lampBulbMaterial});
}
function makeTree(x,z,s=1){
 const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
 const bark=mat(0x72503a,.96);cylinder(g,.19,.27,2.15,bark,0,1.07,0,12);
 // Layered, softly overlapping crowns avoid the repeated single-poly tree silhouette.
 const foliage=[0x477a55,0x56865c,0x3f704d].map(c=>mat(c,.92));
 const clusters=[[-.48,2.45,.08,.83],[.42,2.55,.02,.91],[0,3.05,-.12,.88],[.05,2.35,-.5,.68]];
 clusters.forEach(([cx,cy,cz,r],i)=>{
  const crown=new THREE.Mesh(new THREE.SphereGeometry(r,18,14),foliage[i%foliage.length]);
  crown.position.set(cx,cy,cz);crown.scale.set(1,.88,.95);crown.castShadow=true;crown.receiveShadow=true;g.add(crown);
 });
}
const buildingColliders=[];
function makeBuilding(x,z,w,d,h,color,seed=1,front='z'){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 buildingColliders.push({minX:x-w/2-.65,maxX:x+w/2+.65,minZ:z-d/2-.65,maxZ:z+d/2+.65});
 const shell=new THREE.Mesh(roundedBuildingGeometry(w,h,d),mat(color,.82));
 shell.castShadow=true;shell.receiveShadow=true;g.add(shell);
 // Distinct facade bands and vertical pilasters break up the repeated blockout massing.
 const facadeTrim=mat(seed%2?0xe9dcc7:0xd7c7ae,.68);
 box(g,w+.16,.2,d+.16,mat(seed%2?0x9a7658:0x6f6b65),0,h+.08,0);
 for(const px of [-w*.43,w*.43]){
  box(g,.16,h-.25,.2,facadeTrim,px,h/2,d/2+.07,false);
 }
 box(g,w+.08,.24,.22,facadeTrim,0,3.45,d/2+.09,false);
 box(g,w+.08,.18,.22,facadeTrim,0,.62,d/2+.09,false);
 const frontZ=front==='z'?d/2+.08:0;
 if(front==='z')box(g,w*.2,2.2,.14,dark,0,1.1,frontZ);
 else box(g,.14,2.2,d*.2,dark,frontZ,1.1,0);
 const windowGlass=seed%3===0?glassMat:mat(0x587989,.28,.18);
 for(let yy=2.35;yy<h-1.15;yy+=2.35){
  for(let xx=-w/2+1.35;xx<w/2-.7;xx+=2.65){
   if(front==='z'){
    const wz=d/2+.105;
    box(g,1.22,1.48,.12,trimMat,xx,yy,wz-.025,false);
    box(g,1.02,1.25,.055,windowGlass,xx,yy,wz+.045,false);
    box(g,1.08,.09,.16,trimMat,xx,yy-.68,wz+.055,false);
    box(g,.07,1.25,.08,trimMat,xx,yy,wz+.08,false);
    box(g,1.05,.07,.08,trimMat,xx,yy,wz+.08,false);
    if(seed%2===0){
     box(g,1.42,.12,.55,roofMat,xx,yy-.82,wz+.24,false);
     for(let rail=-.58;rail<=.6;rail+=.29)box(g,.045,.48,.045,trimMat,xx+rail,yy-.52,wz+.48,false);
    }
   }else{
    const wx=w/2+.105;
    box(g,.12,1.48,1.22,trimMat,wx-.025,yy,xx,false);
    box(g,.055,1.25,1.02,windowGlass,wx+.045,yy,xx,false);
    box(g,.16,.09,1.08,trimMat,wx+.055,yy-.68,xx,false);
    box(g,.08,1.25,.07,trimMat,wx+.08,yy,xx,false);
    box(g,.08,.07,1.05,trimMat,wx+.08,yy,xx,false);
   }
  }
 }
 // Roof parapet, cornice bands and a small rooftop utility structure.
 if(front==='z'){
  box(g,w+.34,.2,d+.34,roofMat,0,h+.2,0);
  box(g,w+.12,.16,.28,facadeTrim,0,h+.38,d/2+.04,false);
  box(g,w+.18,.48,.22,trimMat,0,h+.48,d/2);
  box(g,w+.18,.48,.22,trimMat,0,h+.48,-d/2);
  box(g,.22,.48,d+.18,trimMat,w/2,h+.48,0);
  box(g,.22,.48,d+.18,trimMat,-w/2,h+.48,0);
  box(g,w*.32,.9,d*.28,mat(0xc6b59b),w*.22,h+.72,-d*.12);
  box(g,w*.34,.12,d*.3,roofMat,w*.22,h+1.2,-d*.12);
  box(g,w*.64,.18,.24,trimMat,0,h*.72,d/2+.16);
 }else{
  box(g,w+.42,.24,d+.42,roofMat,0,h+.22,0);
  box(g,.22,.48,d+.18,trimMat,w/2,h+.48,0);
  box(g,.22,.48,d+.18,trimMat,-w/2,h+.48,0);
  box(g,w+.18,.48,.22,trimMat,0,h+.48,d/2);
  box(g,w+.18,.48,.22,trimMat,0,h+.48,-d/2);
  box(g,w*.28,.9,d*.3,mat(0xc6b59b),-w*.15,h+.72,-d*.12);
  box(g,w*.3,.12,d*.32,roofMat,-w*.15,h+1.2,-d*.12);
  box(g,.24,.18,d*.64,trimMat,w/2+.16,h*.72,0);
 }
 // Subtle entrance surround and shopfront glazing give the street level more depth.
 if(front==='z'){
  box(g,2.55,2.65,.18,facadeTrim,-w*.28,1.38,d/2+.11,false);
  box(g,2.25,2.4,.1,glassMat,-w*.28,1.28,d/2+.22,false);
  box(g,.12,2.45,.12,trimMat,-w*.28,1.28,d/2+.29,false);
 }
 // Architectural identity pass: varied Uzbek street-front details.
 // A restrained tile band, entrance canopy and facade plaques make each block less generic.
 const tileBand=mat(seed%2?0x47736f:0x9a7658,.72);
 if(front==='z'){
  box(g,w+.04,.34,.12,tileBand,0,4.05,d/2+.105,false);
  for(let k=-w/2+.45;k<w/2-.3;k+=.62){
   const tile=box(g,.42,.23,.035,mat((Math.floor(Math.abs(k*10))+seed)%2?0xd7c49c:0x6c9184),k,4.05,d/2+.18,false);
   tile.rotation.z=((Math.floor(k*10)+seed)%3-1)*.035;
  }
  // Select buildings receive a proper shallow balcony with balusters.
  if(seed%3===0 && h>8){
   const bx=w*.2,by=Math.min(h-2.1,5.9),bz=d/2+.58;
   box(g,Math.min(3.8,w*.48),.16,.92,roofMat,bx,by-.82,bz,false);
   box(g,Math.min(3.8,w*.48),.12,.1,facadeTrim,bx,by-.2,bz+.43,false);
   for(let rail=-1.45;rail<=1.46;rail+=.36){
    box(g,.055,.62,.055,facadeTrim,bx+rail,by-.5,bz+.43,false);
   }
   box(g,.12,.72,.12,facadeTrim,bx-1.65,by-.5,bz+.43,false);
   box(g,.12,.72,.12,facadeTrim,bx+1.65,by-.5,bz+.43,false);
  }
  // Traditional courtyard-inspired arched entry surround on alternating homes.
  if(seed%4===1){
   const gateX=w*.29,gateZ=d/2+.2;
   box(g,2.9,2.95,.28,mat(0x9b8064),gateX,1.48,gateZ,false);
   box(g,2.48,2.62,.12,mat(0x293b46),gateX,1.36,gateZ+.18,false);
   box(g,2.7,.16,.2,facadeTrim,gateX,2.9,gateZ+.22,false);
   for(const gx of [-1.25,1.25]){
    box(g,.13,2.65,.18,facadeTrim,gateX+gx,1.34,gateZ+.24,false);
   }
  }
  // A small, locally worded shop fascia; labels are generic so no business is misrepresented.
  if(seed%2===0){
   const plaque=document.createElement('canvas');plaque.width=512;plaque.height=112;
   const pc=plaque.getContext('2d');pc.fillStyle='#294b4b';pc.fillRect(0,0,512,112);
   pc.strokeStyle='#d8c7a4';pc.lineWidth=7;pc.strokeRect(6,6,500,100);
   pc.fillStyle='#fff0d5';pc.font='bold 38px Arial';pc.textAlign='center';pc.textBaseline='middle';
   pc.fillText(seed%4===0?'OILAVIY DO‘KON':seed%3===0?'SAVDO':'MAHALLIY DO‘KON',256,57);
   const plaqueTexture=new THREE.CanvasTexture(plaque);plaqueTexture.colorSpace=THREE.SRGBColorSpace;
   const plaqueMesh=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(4.8,w*.72),.92),new THREE.MeshStandardMaterial({map:plaqueTexture,roughness:.8}));
   plaqueMesh.position.set(0,3.55,d/2+.51);g.add(plaqueMesh);
  }
 }else{
  box(g,.12,.34,d+.04,tileBand,w/2+.105,4.05,0,false);
  if(seed%3===0 && h>8){
   const bz=w/2+.58,by=Math.min(h-2.1,5.9);
   box(g,.92,.16,Math.min(3.8,d*.48),roofMat,bz,by-.82,0,false);
   box(g,.1,.12,Math.min(3.8,d*.48),facadeTrim,bz+.43,by-.2,0,false);
   for(let rail=-1.45;rail<=1.46;rail+=.36)box(g,.055,.62,.055,facadeTrim,bz+.43,by-.5,rail,false);
  }
 }
\n // Ground-floor shop awning and facade plinth.
 if(front==='z'){
  box(g,w*.82,.16,.72,mat(seed%2?0x657f78:0x9b765e),0,3.05,d/2+.38);
  box(g,w+.12,.32,.16,shadowMat,0,.32,d/2+.08);
 }else{
  box(g,.72,.16,d*.82,mat(seed%2?0x657f78:0x9b765e),w/2+.38,3.05,0);
  box(g,.16,.32,d+.12,shadowMat,w/2+.08,.32,0);
 }
 return g;
}

// Existing town street rows, leaving the central crossing open.
const palette=[0xe4d3b7,0xd8c4a3,0xc8d3d1,0xd8b9a2,0xe8dfcb,0xbcc9c4];
let seed=1;
for(let z=-92;z<=92;z+=17){
 if(Math.abs(z-junctionZ)<18){seed++;continue;}
 const h1=8+(seed%4)*1.7,h2=7+((seed+2)%4)*1.6;
 makeBuilding(-16-(seed%3),z,12,11,h1,palette[seed%palette.length],seed);
 makeBuilding(16+(seed%2),z-5,12,11,h2,palette[(seed+2)%palette.length],seed+1);
 makeTree(-8.7,z+6,.85+(seed%3)*.1);makeTree(8.7,z-1,.85);
 seed++;
}

// West exit: denser Shahrixon centre, shops and market-facing buildings.
for(let x=-30;x>=-88;x-=15){
 const h=8+(Math.abs(x)%3)*1.3;
 makeBuilding(x,junctionZ-17,12,12,h,palette[Math.abs(x)%palette.length],x,'x');
 makeBuilding(x,junctionZ+17,12,12,h,palette[(Math.abs(x)+2)%palette.length],x+1,'x');
}
for(let z=-52;z<=18;z+=12){
 makeTree(-10,z,.9);makeTree(10,z,.9);
}
// Market stalls toward the town-centre side.
for(let i=0;i<6;i++){
 const x=-34-i*4.2;
 box(scene,3.5,2.5,3.2,i%2?sand:terracotta,x,1.25,junctionZ-1);
 box(scene,3.9,.2,3.6,i%2?mat(0x587b70):mat(0x9d684c),x,2.6,junctionZ-1);
}


// Premium traffic loop: four low-poly cars circulate around the Kalsavoy roundabout.
const trafficCars=[];
function makeCar(color,angle,speed){
 const g=new THREE.Group();
 const wheels=[];
 const paint=new THREE.MeshPhysicalMaterial({color,roughness:.29,metalness:.28,clearcoat:.8,clearcoatRoughness:.2});
 const glass=new THREE.MeshPhysicalMaterial({color:0x9db9c8,roughness:.14,metalness:.1,transparent:true,opacity:.9});
 const rubber=mat(0x171b20,.98),chrome=mat(0xaeb9c1,.28,.72);
 // Main body with sculpted cabin, bumpers and side glass.
 box(g,1.72,.55,3.35,paint,0,.58,0);
 box(g,1.45,.16,2.45,paint,0,.88,-.03);
 box(g,1.34,.62,1.72,glass,0,1.16,-.18);
 box(g,1.18,.08,1.58,paint,0,1.48,-.18);
 for(const side of [-1,1]){
  box(g,.055,.5,1.5,chrome,side*.69,1.16,-.18);
  box(g,.08,.1,2.2,chrome,side*.87,.52,0);
  box(g,.18,.16,.38,paint,side*.9,1.02,.65);
  box(g,.18,.16,.38,paint,side*.9,1.02,-.65);
 }
 box(g,1.75,.14,.12,chrome,0,.38,1.7);
 box(g,1.75,.14,.12,chrome,0,.38,-1.7);
 box(g,1.3,.1,.05,mat(0x1b222a),0,.55,1.73);
 for(const x of [-.62,.62]){
  box(g,.3,.15,.07,mat(0xffedbd,.22),x,.65,1.7);
  box(g,.26,.14,.07,mat(0xc7473d,.25),x,.65,-1.7);
 }
 for(const x of [-.9,.9])for(const z of [-1.05,1.05]){
  const tire=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.2,32),rubber);
  tire.rotation.z=Math.PI/2;tire.position.set(x,.34,z);tire.castShadow=true;g.add(tire);wheels.push(tire);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.212,24),chrome);
  hub.rotation.z=Math.PI/2;hub.position.copy(tire.position);g.add(hub);
 }
 // Small mirrors and a readable rear plate.
 for(const x of [-.82,.82])box(g,.16,.12,.22,paint,x,1.12,.53);
 box(g,.48,.18,.035,mat(0xe6e8e5),0,.58,-1.73);
 scene.add(g);trafficCars.push({mesh:g,angle,speed,wheels});
}
makeCar(0xe8e4d9,0,.23);
makeCar(0x315a78,Math.PI/2,.19);
makeCar(0xb66e48,Math.PI, .21);
makeCar(0x4a6656,Math.PI*1.5,.17);

// Traffic also travels along the full north/south avenue and east/west cross street.
function addStreetTraffic(color,axis,lane,position,direction,speed){
 const before=trafficCars.length;
 makeCar(color,0,speed);
 const car=trafficCars[before];
 car.route=axis;car.lane=lane;car.position=position;car.direction=direction;
 car.mesh.position.set(axis==='vertical'?lane:position,.02,axis==='vertical'?position:lane);
 car.mesh.rotation.y=axis==='vertical'?(direction>0?0:Math.PI):(direction>0?Math.PI/2:-Math.PI/2);
}
[
 [0xd8d5ca,'vertical',-2.7,-88,1,8.5],
 [0x496b83,'vertical',2.7,78,-1,9.2],
 [0xb66e48,'vertical',-2.7,35,1,7.8],
 [0x647b59,'vertical',2.7,-42,-1,8.1],
 [0xe1c16c,'horizontal',-2.7,-82,1,8.2],
 [0x58677e,'horizontal',2.7,85,-1,8.8],
 [0x8d5b4b,'horizontal',-2.7,38,1,7.5],
 [0x4f7d77,'horizontal',2.7,-30,-1,8.0]
].forEach(args=>addStreetTraffic(...args));

// Starter car parked directly in front of the spawn point.
makeCar(0x6656c9,0,0);
const starterVehicle=trafficCars[trafficCars.length-1];
starterVehicle.parked=true;
starterVehicle.mesh.position.set(0,.02,.8);
starterVehicle.mesh.rotation.y=0;

// Crosswalks make the four approaches read clearly as a real junction.
for(const side of [-1,1]){
 for(let i=0;i<7;i++){
  box(scene,1.15,.035,.42,white,side*(4.2+i*.82),.075,junctionZ-8.5,false);
  box(scene,.42,.035,1.15,white,side*(8.5),.075,junctionZ+(i-3)*.82,false);
 }
}

// Warm shopfronts on the Shahrixon-centre side.
function makeShopLabel(label,x,z,color='#f3e6c9'){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#26394a';ctx.fillRect(0,0,512,128);
 ctx.fillStyle=color;ctx.font='800 38px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(label,256,65);
 const tex=new THREE.CanvasTexture(canvas);
 const sign=new THREE.Mesh(new THREE.PlaneGeometry(5.4,1.35),new THREE.MeshStandardMaterial({map:tex,side:THREE.DoubleSide}));
 sign.position.set(x,4.1,z);sign.rotation.y=Math.PI/2;scene.add(sign);
}
makeShopLabel('SHAHRIXON SAVDO',-29,junctionZ-17);
makeShopLabel('DEHQON BOZORI',-44,junctionZ+17);
makeShopLabel('HUNARMANDLAR',-59,junctionZ-17);

// Direction boards at each exit.
function makeSign(textLabel,x,z,rotation=0){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
 const ctx=canvas.getContext('2d');
 ctx.fillStyle='#26394a';ctx.fillRect(0,0,512,128);
 ctx.strokeStyle='#d6c8a7';ctx.lineWidth=7;ctx.strokeRect(7,7,498,114);
 ctx.fillStyle='#fff5df';ctx.font='bold 42px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
 ctx.fillText(textLabel,256,65);
 const tex=new THREE.CanvasTexture(canvas);
 const signMaterial=new THREE.MeshStandardMaterial({map:tex,roughness:.72});
 const boardFront=new THREE.Mesh(new THREE.PlaneGeometry(7,1.75),signMaterial);
 const boardBack=new THREE.Mesh(new THREE.PlaneGeometry(7,1.75),signMaterial.clone());
 boardFront.position.set(x,4.3,z);boardFront.rotation.y=rotation;
 boardBack.position.set(x,4.3,z);boardBack.rotation.y=rotation+Math.PI;
 scene.add(boardFront,boardBack);
 cylinder(scene,.09,.12,3.2,mat(0x4d555b),x,1.6,z,8);
}
// Direction signs stand beside the junction approaches, clear of the driving lanes.
makeSign('SAROY',-10.5,junctionZ-18,0);
makeSign('ANDIJON',-10.5,junctionZ+18,Math.PI);
makeSign('VAHIM',18,junctionZ-10.5,Math.PI/2);
makeSign('SHAHRIXON MARKAZI',-18,junctionZ-10.5,-Math.PI/2);

// Raised curb edges and painted edge guides make the main road read as a built street.
for(const x of [-6.58,6.58]){
 box(scene,.16,.22,210,sidewalk,x,.06,0,false);
 box(scene,.12,.025,206,mat(0xe4dfd2),x*0.965,.08,0,false);
}
for(const z of [junctionZ-6.58,junctionZ+6.58]){
 box(scene,190,.22,.16,sidewalk,0,.06,z,false);
 box(scene,186,.025,.12,mat(0xe4dfd2),0,.08,z,false);
}

// Simple traffic props and roadside details.
for(const side of [-1,1]){
 for(let z=-88;z<95;z+=24){
  box(scene,.16,4.8,.16,mat(0x6b6e69),side*10,2.4,z);
  box(scene,.8,.12,.8,mat(0xffe2a1,.35),side*10,4.9,z);
 }
}
for(let z=-100;z<100;z+=14){
 box(scene,.13,.025,4.5,mat(0xe7dfc9),0,.06,z,false);
}

// Background city silhouettes: distant blocks create a layered skyline instead of an empty horizon.
const distantPalette=[0xb9b8ad,0xc9c1b1,0xaebcb9,0xd1c5b3];
for(let i=0;i<24;i++){
 const side=i%2===0?-1:1;
 const z=-112+Math.floor(i/2)*18;
 const w=9+(i%4)*2.5,h=10+(i%5)*2.6,d=8+(i%3)*2;
 const tower=box(scene,w,h,d,mat(distantPalette[i%distantPalette.length]),side*(34+(i%3)*9),h/2-.02,z,false);
 tower.castShadow=false;
 for(let floor=2;floor<h-1;floor+=2.8){
  for(let win=-w/2+1;win<w/2-1;win+=2.6){
   box(scene,.9,.95,.035,mat(0x66818a,.34,.08),tower.position.x+win,floor,z+d/2+.03,false);
  }
 }
}

// Pedestrians add scale and life to the first playable district.
const pedestrians=[];
function makePedestrian(x,z,direction,shirtColor,accentColor){
 const person=new THREE.Group();person.position.set(x,0,z);scene.add(person);
 const shirt=mat(shirtColor,.9),trousers=mat(0x303744,.95),skinTone=mat(0xb98260,.95),hairTone=mat(0x25252a,.98);
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.22,.52,4,8),shirt);
 torso.position.y=1.08;torso.castShadow=true;person.add(torso);
 const headMesh=new THREE.Mesh(new THREE.SphereGeometry(.19,18,14),skinTone);
 headMesh.position.y=1.68;headMesh.castShadow=true;person.add(headMesh);
 const hairMesh=new THREE.Mesh(new THREE.SphereGeometry(.195,18,12,0,Math.PI*2,0,Math.PI*.55),hairTone);
 hairMesh.position.set(0,1.75,-.01);person.add(hairMesh);
 const legA=new THREE.Mesh(new THREE.CapsuleGeometry(.085,.48,3,7),trousers);
 const legB=legA.clone();legA.position.set(-.12,.43,0);legB.position.set(.12,.43,0);person.add(legA,legB);
 const armA=new THREE.Mesh(new THREE.CapsuleGeometry(.07,.42,3,7),shirt);
 const armB=armA.clone();armA.position.set(-.3,1.08,0);armB.position.set(.3,1.08,0);
 armA.rotation.z=-.12;armB.rotation.z=.12;person.add(armA,armB);
 const shoes=mat(0x171b20,.95);
 for(const sx of [-.12,.12])box(person,.16,.1,.27,shoes,sx,.08,.04,false);
 pedestrians.push({person,legA,legB,armA,armB,direction,phase:Math.random()*Math.PI*2,accentColor});
}
makePedestrian(-7.35,-75,1,0x506f83,0);
makePedestrian(7.35,-48,-1,0x9a765b,0);
makePedestrian(-7.35,12,1,0x627d62,0);
makePedestrian(7.35,56,-1,0x7d637b,0);
makePedestrian(-7.35,88,-1,0x92734f,0);
makePedestrian(7.35,-88,1,0x5c7185,0);
makePedestrian(-7.35,-30,-1,0x8b6d53,0);
makePedestrian(7.35,-5,1,0x657e69,0);
makePedestrian(-7.35,38,1,0x7c6478,0);
makePedestrian(7.35,76,-1,0x9b7957,0);
makePedestrian(-7.35,65,-1,0x4e7180,0);


// Street infrastructure: utility poles, overhead cables, benches and planted corners.
const poleMat=mat(0x59636a,.82),wireMat=new THREE.LineBasicMaterial({color:0x303a43,transparent:true,opacity:.72});
for(const side of [-1,1]){
 const polePoints=[];
 for(let z=-88;z<=88;z+=44){
  const x=side*11.2;
  cylinder(scene,.12,.16,7.2,poleMat,x,3.6,z,10);
  box(scene,1.8,.12,.12,poleMat,x,6.65,z,false);
  for(const dx of [-.72,0,.72]){
   const insulator=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),mat(0x343d45));
   insulator.position.set(x+dx,6.48,z);scene.add(insulator);
  }
  polePoints.push(new THREE.Vector3(x,6.55,z));
  // Small reflective road-side bollards.
  const bollard=cylinder(scene,.075,.11,.82,mat(0x4d5960),side*6.15,.41,z+7,10);
  const band=cylinder(scene,.078,.078,.12,mat(0xe8dfc9),side*6.15,.66,z+7,10);
 }
 for(let i=0;i<polePoints.length-1;i++){
  const a=polePoints[i],b=polePoints[i+1];
  const curve=new THREE.QuadraticBezierCurve3(a,new THREE.Vector3(a.x,6.12,(a.z+b.z)/2),b);
  const cable=new THREE.Mesh(new THREE.TubeGeometry(curve,18,.018,5,false),wireMat);scene.add(cable);
 }
}
// Public-space seating and planted beds near the centre-side sidewalks.
function makeBench(x,z,rotation=0){
 const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rotation;scene.add(g);
 const wood=mat(0x866044,.88),metal=mat(0x3f4b52,.72,.35);
 box(g,1.9,.13,.52,wood,0,.62,0);box(g,1.9,.13,.52,wood,0,1.02,-.2);
 for(const px of [-.72,.72]){box(g,.12,.58,.12,metal,px,.31,-.08);box(g,.12,.58,.12,metal,px,.31,.28);}
}
makeBench(-10.1,-42,Math.PI/2);makeBench(10.1,30,-Math.PI/2);
function makePlanter(x,z){
 const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
 box(g,2.1,.48,1.15,mat(0x9b9486),0,.24,0);
 const soil=new THREE.Mesh(new THREE.BoxGeometry(1.92,.12,.98),mat(0x514d3e));soil.position.y=.51;g.add(soil);
 for(let i=0;i<5;i++){
  const shrub=new THREE.Mesh(new THREE.SphereGeometry(.28,12,10),green);
  shrub.position.set(-.72+i*.36,.78,0);shrub.scale.set(1,.8,1);shrub.castShadow=true;g.add(shrub);
 }
}
makePlanter(-9.8,-10);makePlanter(9.8,-26);

// Street-surface detail: restrained repairs, utility covers and reflective lane studs.
const repairMat=mat(0x454b50,.98),manholeMat=mat(0x596067,.9,.22),studMat=mat(0xe6d9b9,.42,.12);
let roadSeed=73;
const roadRand=()=>{roadSeed=(roadSeed*1664525+1013904223)>>>0;return roadSeed/4294967296;};
for(let i=0;i<42;i++){
 const z=-98+roadRand()*196,side=roadRand()>.5?1:-1;
 const patch=box(scene,.35+roadRand()*1.7,.012,.18+roadRand()*.9,repairMat,side*(1.2+roadRand()*4.5),.052,z,false);
 patch.rotation.y=(roadRand()-.5)*.12;
}
for(let z=-88;z<=88;z+=22){
 const cover=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.035,32),manholeMat);
 // Cylinder axis stays vertical so the cover lies flat on the asphalt.
 cover.position.set(4.9,.075,z);cover.receiveShadow=true;cover.castShadow=true;scene.add(cover);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(.43,.045,8,32),mat(0x858b8e,.72,.35));
 rim.rotation.x=Math.PI/2;rim.position.set(4.9,.095,z);rim.castShadow=true;scene.add(rim);
 for(let k=0;k<8;k++){
  const a=k*Math.PI/4;
  const slot=box(scene,.24,.012,.035,mat(0x252d33),4.9+Math.cos(a)*.2,.098,z+Math.sin(a)*.2,false);
  slot.rotation.y=-a;
 }
}
for(let z=-96;z<=96;z+=8){
 for(const x of [-5.9,5.9]){
  const stud=new THREE.Mesh(new THREE.SphereGeometry(.075,8,6),studMat);
  stud.position.set(x,.13,z);stud.scale.y=.35;scene.add(stud);
 }
}
// Small residential courtyards and walls add a recognisable Fergana Valley street rhythm.
function makeCourtyard(x,z,rotation=0,paintColor=0xd8c8ad){
 const group=new THREE.Group();group.position.set(x,0,z);group.rotation.y=rotation;scene.add(group);
 const wall=mat(paintColor,.9),gate=mat(0x5d716c,.78),cap=mat(0xb7a58a,.85);
 box(group,8.2,2.25,.28,wall,0,1.12,0);
 box(group,8.35,.16,.42,cap,0,2.28,0);
 box(group,2.1,2.05,.18,gate,0,1.02,.18);
 for(const side of [-1,1]){
  box(group,2.8,2.25,.28,wall,side*5.5,1.12,0);
  box(group,2.9,.16,.42,cap,side*5.5,2.28,0);
  const post=cylinder(group,.12,.15,2.65,cap,side*4.25,1.32,.02,10);
 }
 // Decorative inset panel, deliberately abstract rather than a real family emblem.
 box(group,1.2,.65,.045,mat(0x9b8064),0,1.2,.29,false);
 for(let q=-.4;q<=.41;q+=.2)box(group,.045,.52,.055,cap,q,1.2,.33,false);
}
makeCourtyard(31,-74,.12,0xd7c6a8);
makeCourtyard(-34,78,-.08,0xcdb99d);
makeCourtyard(34,74,Math.PI,0xd9cbb5);
makeCourtyard(-35,-78,Math.PI,0xcab69a);
// A small public garden and local craft-inspired geometric paving around the island.
const gardenStone=mat(0xc6b99f,.9),gardenAccent=mat(0x66877b,.85);
for(let i=0;i<12;i++){
 const a=i*Math.PI/6,x=Math.cos(a)*5.1,z=junctionZ+Math.sin(a)*5.1;
 const tile=box(scene,.8,.035,.8,i%2?gardenStone:gardenAccent,x,.13,z,false);
 tile.rotation.y=a;
}
\n// Player character.
const player=new THREE.Group();scene.add(player);player.position.set(0,0,5);
const bodyMat=mat(0x30394b),skin=mat(0xc68f6a),pants=mat(0x202b39),shoe=mat(0x111820);
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.78,4,8),bodyMat);torso.position.y=1.42;torso.castShadow=true;player.add(torso);
const head=new THREE.Mesh(new THREE.SphereGeometry(.31,24,18),skin);head.position.y=2.18;head.castShadow=true;player.add(head);
const hair=new THREE.Mesh(new THREE.SphereGeometry(.32,24,16,0,Math.PI*2,0,Math.PI*.55),mat(0x202027));hair.position.set(0,2.3,-.015);player.add(hair);
const legL=box(player,.22,.72,.25,pants,-.2,.48,0),legR=box(player,.22,.72,.25,pants,.2,.48,0);
const armL=box(player,.2,.65,.22,bodyMat,-.48,1.42,0),armR=box(player,.2,.65,.22,bodyMat,.48,1.42,0);
box(player,.24,.13,.38,shoe,-.2,.1,.04);box(player,.24,.13,.38,shoe,.2,.1,.04);

let yaw=0,pitch=.22,dragging=false,lastX=0,lastY=0;
let firstPerson=true,verticalVelocity=0,grounded=true;
let drivingVehicle=null,vehicleSpeed=0;
const keys=new Set(),touchMove=new Set();let running=false;
const daySky=new THREE.Color(0x9db8ca),nightSky=new THREE.Color(0x101a2b);
const dayFog=new THREE.Color(0x9db8ca),nightFog=new THREE.Color(0x182337);
const worldClock={hour:10,cycleSeconds:0};
const worldTimeEl=document.querySelector('#worldTime');
addEventListener('keydown',e=>{
 const key=e.key.toLowerCase();keys.add(key);
 if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(key))e.preventDefault();
 if(key==='c'&&!e.repeat)firstPerson=!firstPerson;
 if(key==='e'&&!e.repeat){
  if(drivingVehicle){
   const exited=drivingVehicle,heading=exited.mesh.rotation.y;
   drivingVehicle=null;vehicleSpeed=0;
   player.position.set(exited.mesh.position.x+Math.cos(heading)*2.5,0,exited.mesh.position.z-Math.sin(heading)*2.5);
  }else{
   let nearest=null,nearestDistance=6.5;
   for(const car of trafficCars){
    const d=player.position.distanceTo(car.mesh.position);
    if(d<nearestDistance){nearest=car;nearestDistance=d;}
   }
   if(nearest){drivingVehicle=nearest;vehicleSpeed=0;player.position.copy(nearest.mesh.position);}
  }
 }
 if(key===' '&&!e.repeat&&grounded&&!drivingVehicle){verticalVelocity=7.2;grounded=false;}
 });
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
addEventListener('blur',()=>{keys.clear();touchMove.clear();running=false;dragging=false;});
renderer.domElement.addEventListener('contextmenu',e=>e.preventDefault());
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;yaw-=(e.clientX-lastX)*.006;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastY)*.003,-.05,.65);lastX=e.clientX;lastY=e.clientY;});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointercancel',()=>dragging=false);
document.querySelectorAll('[data-move]').forEach(btn=>{
 const name=btn.dataset.move,on=e=>{e.preventDefault();touchMove.add(name);},off=()=>touchMove.delete(name);
 btn.addEventListener('pointerdown',on);btn.addEventListener('pointerup',off);btn.addEventListener('pointerleave',off);btn.addEventListener('pointercancel',off);
});
const jumpButton=document.querySelector('#jumpButton');
jumpButton?.addEventListener('pointerdown',e=>{e.preventDefault();if(grounded){verticalVelocity=7.2;grounded=false;}});
const runButton=document.querySelector('#runButton');
runButton.addEventListener('pointerdown',()=>running=true);
['pointerup','pointerleave','pointercancel'].forEach(ev=>runButton.addEventListener(ev,()=>running=false));
const vehicleButton=document.querySelector('#vehicleButton');
vehicleButton?.addEventListener('click',()=>{dispatchEvent(new KeyboardEvent('keydown',{key:'e'}));dispatchEvent(new KeyboardEvent('keyup',{key:'e'}));});
document.querySelector('#helpButton').addEventListener('click',()=>document.querySelector('#helpPanel').hidden=false);
document.querySelector('#closeHelp').addEventListener('click',()=>document.querySelector('#helpPanel').hidden=true);

const clock=new THREE.Clock();let walkTime=0;
const clamp01=v=>THREE.MathUtils.clamp(v,0,1);
function updateDayNight(dt){
 worldClock.cycleSeconds=(worldClock.cycleSeconds+dt)%240;
 const phase=worldClock.cycleSeconds/240;
 worldClock.hour=(6+phase*24)%24;
 const daylight=clamp01((Math.sin((worldClock.hour-6)/12*Math.PI)+.12)/1.12);
 const dusk=1-Math.min(1,Math.abs(worldClock.hour-18)/2);
 sun.intensity=THREE.MathUtils.lerp(.18,3.3,daylight);
 const lampPower=1-daylight;
 streetLights.forEach(({light,bulb})=>{
  light.intensity=lampPower*2.1;
  bulb.emissiveIntensity=lampPower*1.8;
 });
 sun.color.setRGB(1,THREE.MathUtils.lerp(.68,.93,daylight),THREE.MathUtils.lerp(.52,.82,daylight));
 sun.position.set(Math.cos(phase*Math.PI*2)*42,Math.max(8,Math.sin(phase*Math.PI*2)*48),25);
 scene.background.copy(nightSky).lerp(daySky,daylight);
 scene.fog.color.copy(nightFog).lerp(dayFog,daylight);
 scene.fog.near=THREE.MathUtils.lerp(28,55,daylight);
 scene.fog.far=THREE.MathUtils.lerp(115,190,daylight);
 renderer.toneMappingExposure=THREE.MathUtils.lerp(.78,1.12,daylight);
 if(worldTimeEl){const hh=String(Math.floor(worldClock.hour)).padStart(2,'0');const mm=String(Math.floor((worldClock.hour%1)*60)).padStart(2,'0');worldTimeEl.textContent=`${hh}:${mm} · ${daylight>.55?'KUNDUZ':daylight>.18?'SHOM':'TUN'}`;}
}
function animate(){
 requestAnimationFrame(animate);
 const dt=Math.min(clock.getDelta(),.04);
 updateDayNight(dt);
 for(const pedestrian of pedestrians){
  pedestrian.phase+=dt*5.2;
  pedestrian.person.position.z+=pedestrian.direction*dt*.72;
  if(pedestrian.person.position.z>96)pedestrian.person.position.z=-96;
  if(pedestrian.person.position.z<-96)pedestrian.person.position.z=96;
  const swing=Math.sin(pedestrian.phase)*.38;
  pedestrian.legA.rotation.x=swing;pedestrian.legB.rotation.x=-swing;
  pedestrian.armA.rotation.x=-swing*.65;pedestrian.armB.rotation.x=swing*.65;
 }
 for(const car of trafficCars){
  if(car===drivingVehicle||car.parked)continue;
  if(car.route){
   car.position+=car.direction*car.speed*dt;
   if(car.position>104)car.position=-104;
   if(car.position<-104)car.position=104;
   car.mesh.position.set(car.route==='vertical'?car.lane:car.position,.02,car.route==='vertical'?car.position:car.lane);
   car.mesh.rotation.y=car.route==='vertical'?(car.direction>0?0:Math.PI):(car.direction>0?Math.PI/2:-Math.PI/2);
   car.wheels.forEach(wheel=>{wheel.rotation.x+=car.speed/.28*dt;});
  }else{
   car.angle+=car.speed*dt;
   car.mesh.position.set(Math.sin(car.angle)*10.7,.02,junctionZ+Math.cos(car.angle)*10.7);
   car.mesh.rotation.y=car.angle+Math.PI/2;
   car.wheels.forEach(wheel=>{wheel.rotation.x+=car.speed*10.7/.28*dt;});
  }
 }
 const forward=keys.has('w')||keys.has('arrowup')||touchMove.has('forward');
 const back=keys.has('s')||keys.has('arrowdown')||touchMove.has('back');
 const left=keys.has('a')||keys.has('arrowleft')||touchMove.has('left');
 const right=keys.has('d')||keys.has('arrowright')||touchMove.has('right');
 const sprint=running||keys.has('shift');
 let dx=(right?1:0)-(left?1:0),dz=(back?1:0)-(forward?1:0);
 const moving=dx!==0||dz!==0;
 if(drivingVehicle){
  const throttle=(forward?1:0)-(back?1:0);
  const steering=(right?1:0)-(left?1:0);
  vehicleSpeed=THREE.MathUtils.clamp(vehicleSpeed+throttle*18*dt,-8,22);
  if(!throttle)vehicleSpeed=THREE.MathUtils.damp(vehicleSpeed,0,1.8,dt);
  drivingVehicle.mesh.rotation.y-=steering*dt*1.55*Math.sign(vehicleSpeed||1);
  const heading=drivingVehicle.mesh.rotation.y;
  drivingVehicle.mesh.position.x+=Math.sin(heading)*vehicleSpeed*dt;
  drivingVehicle.mesh.position.z+=Math.cos(heading)*vehicleSpeed*dt;
  drivingVehicle.mesh.position.x=THREE.MathUtils.clamp(drivingVehicle.mesh.position.x,-96,96);
  drivingVehicle.mesh.position.z=THREE.MathUtils.clamp(drivingVehicle.mesh.position.z,-105,105);
  drivingVehicle.wheels.forEach(wheel=>{wheel.rotation.x+=vehicleSpeed/.28*dt;});
  player.position.copy(drivingVehicle.mesh.position);
  player.position.y=0;
 }else{
 verticalVelocity-=19.5*dt;
 player.position.y+=verticalVelocity*dt;
 if(player.position.y<=0){player.position.y=0;verticalVelocity=0;grounded=true;}
 if(moving){
  const len=Math.hypot(dx,dz);dx/=len;dz/=len;
  const speed=sprint?8:4.5,s=Math.sin(yaw),c=Math.cos(yaw);
  const moveX=(dx*c+dz*s)*speed*dt,moveZ=(dz*c-dx*s)*speed*dt;
  const collidesAt=(x,z)=>{
   const blockedByBuilding=buildingColliders.some(b=>
    x>b.minX-.35&&x<b.maxX+.35&&z>b.minZ-.35&&z<b.maxZ+.35
   );
   const blockedByIsland=Math.hypot(x,z-junctionZ)<7.85;
   return blockedByBuilding||blockedByIsland;
  };
  const nextX=THREE.MathUtils.clamp(player.position.x+moveX,-96,96);
  const nextZ=THREE.MathUtils.clamp(player.position.z+moveZ,-105,105);
  // Resolve each axis separately so the player can slide along building corners.
  if(!collidesAt(nextX,player.position.z))player.position.x=nextX;
  if(!collidesAt(player.position.x,nextZ))player.position.z=nextZ;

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
 }
 player.visible=!firstPerson&&!drivingVehicle;
 const desired=drivingVehicle
  ? new THREE.Vector3(drivingVehicle.mesh.position.x-Math.sin(drivingVehicle.mesh.rotation.y)*8,drivingVehicle.mesh.position.y+5,drivingVehicle.mesh.position.z-Math.cos(drivingVehicle.mesh.rotation.y)*8)
  : firstPerson
   ? new THREE.Vector3(player.position.x,player.position.y+1.68,player.position.z)
   : new THREE.Vector3(player.position.x+Math.sin(yaw)*8.5,player.position.y+4.5+pitch*3,player.position.z+Math.cos(yaw)*8.5);
 camera.position.lerp(desired,1-Math.exp(-8*dt));
 if(drivingVehicle){
  camera.lookAt(drivingVehicle.mesh.position.x,drivingVehicle.mesh.position.y+1,drivingVehicle.mesh.position.z);
 }else if(firstPerson){
  camera.rotation.order='YXZ';camera.rotation.y=yaw;camera.rotation.x=-pitch;
 }else{
  camera.lookAt(player.position.x,player.position.y+1.2,player.position.z);
 }

 const vehicleHint=document.querySelector('#vehicleHint');
 if(vehicleHint){
  if(drivingVehicle){vehicleHint.hidden=false;vehicleHint.textContent='E  ·  MASHINADAN TUSHISH';}
  else{
   let nearby=false;
   for(const car of trafficCars){if(player.position.distanceTo(car.mesh.position)<6.5){nearby=true;break;}}
   vehicleHint.hidden=!nearby;
   if(nearby)vehicleHint.textContent='E  ·  MASHINAGA CHIQISH';
  }
 }
 renderer.render(scene,camera);
}
animate();
setTimeout(()=>loading.classList.add('done'),650);
setTimeout(()=>loading.remove(),1300);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(qualityProfile.pixelRatio);});
