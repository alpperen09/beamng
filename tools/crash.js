const T=THREE, scene=new T.Scene(), cam=new T.PerspectiveCamera(28,2,0.1,100)
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(1280,640)
document.body.append(renderer.domElement)
scene.background=new T.Color(0xeaf0f6)
scene.fog=new T.FogExp2(0xeaf0f6,.029)
scene.add(new T.HemisphereLight(0xffffff,0x9ba5b9,2))
const sun=new T.DirectionalLight(0xfff8ef,2.6)
sun.position.set(-5,9,4);scene.add(sun)
function put(parent,o,x,y,z){parent.add(o);o.position.set(x,y,z);return o}
const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z)
const boxGeo=new T.BoxGeometry(), mats={}
function mesh(p,geo,c,x,y,z){
 return put(p,new T.Mesh(geo,mats[c]??=new T.MeshPhongMaterial({color:c,flatShading:true,shininess:45,specular:0x222222})),x,y,z)
}
function box(p,c,x,y,z,w,h,d){let o=mesh(p,boxGeo,c,x,y,z);o.scale.set(w,h,d);return o}
const red=0xdc0921,black=0x10131b,white=0xf4f6ff,glass=0x172433
box(scene,0xacb5bf,0,-.11,0,160,.2,80)
for(let i=-15;i<60;i+=2){
 box(scene,0x949fac,i,0,0,.014,.008,26)
 box(scene,white,i,.01,2.35,1.3,.01,.12)
 box(scene,i%4===1?red:white,i,0,-3,2,.1,.55)
 box(scene,0x717d8d,i,.44,-4,.09,.88,.1)
}
for(let z=-12;z<10;z+=2)box(scene,0x949fac,0,0,z,130,.006,.014)
for(let y of [.38,.72])box(scene,0x8b98a8,0,y,-4,125,.23,.12)
for(let i=-42;i<95;i+=3)mesh(scene,new T.ConeGeometry(7,6+5*Math.cos(i*37)**2,6),0xa0b3c8,i,1,-15-5*Math.sin(i))
const car=group(scene),body=group(car),nose=group(body,-1.1,0,0)
function shell(p,color,points){
 let shape=new T.Shape(points.map(a=>new T.Vector2(a[0],a[1])))
 return mesh(p,new T.ExtrudeGeometry(shape,{depth:1.56,bevelSize:.055,bevelThickness:.06,bevelSegments:2}),color,0,0,-.78)
}
shell(body,red,[[-1.1,.29],[2,.29],[2.08,.75],[1.96,.94],[1.38,1],[-1.1,.91]])
shell(nose,red,[[-1.1,.29],[0,.29],[0,.91],[-.92,.8],[-1.12,.64]])
shell(body,glass,[[-1.08,.89],[-.28,1.44],[.69,1.44],[1.54,.96]])
box(body,red,.22,1.5,0,1.09,.066,1.61)
box(nose,black,-1.126,.48,0,.05,.29,1.1)
const lip=box(nose,black,-.57,.24,0,1.22,.08,1.8)
// Two creases let the hood buckle above the crushed engine bay.
const hood=group(body,-1.06,.942,0)
const fold=group(hood,-.55,0,0)
box(hood,red,-.275,0,0,.55,.065,1.68)
box(fold,red,-.255,0,0,.52,.065,1.68)
const wreck=group(body)
box(wreck,black,-1.41,.82,0,.54,.24,1.47)
for(let i=0;i<7;i++)box(wreck,0x59606a,-1.69,.68,i*.16-.48,.05,.36,.063).rotation.z=.28
const crack=new T.LineBasicMaterial({color:0xc4dae7,transparent:true,opacity:.8})
function pane(y,z){return new T.Vector3(-1.08+(y-.89)*1.454-.108,y,z)}
for(let j=0;j<11;j++){
 let a=j*2.4,r=.22+.18*Math.sin(j*7),points=[]
 for(let i=0;i<=5;i++){
 let y=1.195+Math.sin(a)*r*i*.106,z=.29+Math.cos(a)*r*i*.2
 points.push(pane(y,z));a+=.45*Math.sin(i*7+j)
 }
 wreck.add(new T.Line(new T.BufferGeometry().setFromPoints(points),crack))
}
const smoke=Array.from({length:18},()=>{let puff=mesh(car,new T.IcosahedronGeometry(1,1),0x686d74,0,0,0)
puff.material=new T.MeshBasicMaterial({color:0x58606b,transparent:true,depthWrite:false});return puff})
const crushedPanel=nose.children[0].geometry.attributes.position
const original=crushedPanel.array.slice()
const lamps=[]
box(body,black,1.91,1.22,0,.31,.06,1.98)
let wheels=[]
for(let s of [-1,1]){
 box(body,black,1.9,1.1,s*.57,.05,.24,.05)
 box(body,red,-.67,1.2,s*.84,.07,.98,.055).rotation.z=-.98
 box(body,red,1.12,1.22,s*.84,.12,.98,.05).rotation.z=1.03
 box(body,black,.44,1.2,s*.845,.072,.53,.035).rotation.z=.15
 box(body,black,0,.23,s*.84,2.6,.11,.13)
 box(body,black,.45,.85,s*.857,.21,.035,.03)
 box(body,red,-.76,1.04,s*.97,.21,.105,.24)
 lamps.push(box(nose,white,-1.073,.708,s*.614,.11,.1,.46))
 box(body,0x69000f,1.91,.8,s*.85,.31,.12,.045)
 for(let x of [-1.38,1.38]){
 let w=group(car,x,.42,s*.827);wheels.push(w)
 for(let [r,d,c,off] of [[.427,.32,black,0],[.311,.33,0x68707c,0],[.27,.34,black,0],[.09,.37,0xafb4bc,0]]){
 mesh(w,new T.CylinderGeometry(r,r,d,28),c,0,0,off).rotation.x=Math.PI/2}
 for(let j=0;j<5;j++)box(w,0x939ca6,0,0,s*.176,.55,.034,.016).rotation.z=j*Math.PI/5
 }}
function shadow(p,x,z,w,d){
let o=mesh(p,new T.CircleGeometry(1,36),0x343844,x,.023,z)
o.rotation.x=-Math.PI/2;o.scale.set(w,d,1);o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.42;return o}
shadow(car,0,0,2.42,1.05)
let bits=[]
function piece(x,y,z,c,size,j){
let o=box(scene,c,x,y,z,...size)
bits.push({o,x,y,z,j,h:size[1]/2})}
for(let j=0;j<18;j++)piece(-2.5,.24+.48*(j%3),Math.floor(j/3)*.7-1.75,j%2?white:red,[.65,.46,.68],j)
for(let j=18;j<72;j++)piece(-2,.7,Math.sin(j)*.75,[black,red,glass,0xffac30][j%4],[.06+j%4*.054,.042,.09],j)
window.frame=t=>{
let u=Math.max(0,t-2.6),v=u*.4+.22*u*u,crush=Math.min(1,v*8),x=8*Math.max(0,2.6-t)-crush*.63+.46*Math.min(1,v)
car.position.x=x;car.rotation.y=.24*crush
nose.scale.x=1-.51*crush;nose.rotation.z=.185*crush
nose.rotation.y=.12*crush
for(let i=0;i<crushedPanel.count;i++){
 const [px,py,pz]=original.subarray(i*3,i*3+3)
 const dent=Math.max(0,-px)*crush
 crushedPanel.setXYZ(i,px+dent*(.17+.13*Math.cos(pz*6+py*9)),py+dent*.105*Math.sin(8*pz+py*5),pz)
}
crushedPanel.needsUpdate=true
nose.children[0].geometry.computeVertexNormals()
hood.rotation.z=.12-0.91*crush
fold.rotation.z=1.96*crush
fold.rotation.x=.19*crush
wreck.visible=crush>.43
for(const lamp of lamps)lamp.visible=crush<.4
lip.rotation.x=-.23*crush
lip.position.x=-.57-.53*crush
lip.position.y=.24+.05*crush
for(let j=0;j<smoke.length;j++){
 const age=u-j*.128,life=age/1.38,puff=smoke[j]
 puff.visible=age>0&&life<1
 puff.position.set(-1.62-life*.57+Math.sin(j*43)*.16,.87+1.95*life,.22*Math.cos(j*7)+life*.15)
 puff.scale.setScalar(.09+life*.42)
 puff.material.opacity=.38*(1-life)
}
car.rotation.z=.19*Math.sin(Math.min(Math.PI,v*5))
car.position.y=car.rotation.z*1.38
for(let w of wheels){w.rotation.z=x/.42;if(w.position.x<0){
 w.position.x=-1.38+.39*crush
 if(w.position.z>0){
 w.position.z=.827+.29*crush
 w.rotation.y=-.74*crush
 w.rotation.x=.55*crush
 }}}
for(let {o,x:a,y,z,j,h} of bits){
let k=j<18?1:2.2,fall=y+(2+Math.sin(j*13)*1.9)*v*k-5*v*v
o.visible=j<18||u>0
o.position.set(a-(3+2*Math.cos(j*7))*v*k,Math.max(h,fall),z+(z*1.4+Math.sin(j)*1.8)*v*k)
o.rotation.set(v*Math.sin(j)*4,v*3,v*k*4)}
const orbit=Math.min(1,u/2.5),ease=orbit*orbit*(3-2*orbit)
let target=x-.4,dist=1+.17*crush-.21*ease
cam.position.set(target-(3.6+2.15*ease)*dist,(2.55+.5*ease)*dist,(6.25-1.94*ease)*dist)
cam.lookAt(target,.68,0)
renderer.render(scene,cam)
return renderer.domElement.toDataURL('image/jpeg',.94).split(',')[1]}

