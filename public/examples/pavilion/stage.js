/* The 3D pavilion on /examples/pavilion-designer/ (components/examples/PavilionDesigner.tsx loads it).
   mountPavilion draws it in `stage` and returns what the buttons on the page call. Needs three.js
   (three.js, MIT licence) and textures.js first. */
window.mountPavilion=(stage,S)=>{
const T=THREE;let R;try{R=new T.WebGLRenderer({antialias:true})}catch{return null}
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NeutralToneMapping;
stage.appendChild(R.domElement);R.domElement.setAttribute('aria-hidden','true');
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.5,400),ctl=new T.OrbitControls(cam,R.domElement);
ctl.enableDamping=true;ctl.maxPolarAngle=1.53;ctl.minDistance=16;ctl.maxDistance=75;ctl.enablePan=false;ctl.enableZoom=false;R.domElement.style.touchAction='pan-y';
const pm=new T.PMREMGenerator(R);scene.environment=pm.fromScene(new T.RoomEnvironment(),.04).texture;
const sun=new T.DirectionalLight(0xfff0dc,3.6);sun.position.set(-26,34,24);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:5,far:100});scene.add(sun);
const tex=(uri,rx=1,ry=1)=>{const i=new Image(),t=new T.Texture(i);i.onload=()=>{t.needsUpdate=true};i.src=uri;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=8;t.repeat.set(rx,ry);return t};
const woodT=tex(TEX.wood),paveT=tex(TEX.paver);
const std=o=>new T.MeshStandardMaterial(o);
const M={wood:std({map:woodT,bumpMap:woodT,bumpScale:.6,roughness:.68}),deck:std({map:woodT,bumpMap:woodT,bumpScale:.4,roughness:.72}),steel:std({color:0x17171a,metalness:.7,roughness:.45}),metal:std({metalness:.55,roughness:.42}),pave:std({map:paveT,bumpMap:paveT,bumpScale:1.6,roughness:.92}),slab:std({color:0xb9b6ae,roughness:.95}),chair:std({color:0x1b1b1e,roughness:.5,metalness:.4}),bulb:std({color:0xfff1d0,emissive:0xffb45a,emissiveIntensity:1}),wire:std({color:0x111114}),ground:std({color:0xe3e5ea,roughness:1})};
const wt={natural:0xffe0bd,walnut:0x99583a,grey:0xb3b8c2},rc={bronze:0x3a2e28,charcoal:0x3a3f45,green:0x27463a,shingle:0x55504c};
const shingle=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d');for(let y=0;y<16;y++)for(let x=-1;x<9;x++){const l=70+Math.random()*38;g.fillStyle=`rgb(${l},${l*.95},${l*.9})`;g.fillRect(x*64+(y%2)*32,y*32,64,32);g.fillStyle='rgba(0,0,0,.5)';g.fillRect(x*64+(y%2)*32,y*32+28,64,4);g.fillRect(x*64+(y%2)*32,y*32,2,32)}for(let i=0;i<26000;i++){g.fillStyle=`rgba(${Math.random()<.5?'0,0,0':'255,245,235'},.13)`;g.fillRect(Math.random()*512,Math.random()*512,2,2)}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t})();
M.shingle=std({map:shingle,bumpMap:shingle,bumpScale:2,roughness:.95});
const ground=new T.Mesh(new T.CircleGeometry(160,64),M.ground);ground.rotation.x=-Math.PI/2;ground.position.y=-.02;ground.receiveShadow=true;scene.add(ground);
// UVs in feet, grain running along the longest side
function uvBox(g,axis,s=5){const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,o=[Math.random()*9,Math.random()*9];for(let i=0;i<p.count;i++){const P=[p.getX(i),p.getY(i),p.getZ(i)],N=[n.getX(i),n.getY(i),n.getZ(i)].map(Math.abs);const m=N.indexOf(Math.max(...N));const rest=[0,1,2].filter(a=>a!==m);let along=axis,ac=rest.find(a=>a!==axis);if(m===axis){along=rest[0];ac=rest[1]}u.setXY(i,P[ac]/s*2.2+o[0],P[along]/s*.55+o[1])}return g}
let G=new T.Group(),cur='corner';scene.add(G);const bulbs=[];
function box(x,y,z,m,axis=0,r=.035){const g=r?new T.RoundedBoxGeometry(x,y,z,2,Math.min(r,x/3,y/3,z/3)):new T.BoxGeometry(x,y,z);if(m===M.wood||m===M.deck)uvBox(g,axis);const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;return q}
const put=(q,x,y,z,p=G)=>{q.position.set(x,y,z);p.add(q);return q};
function between(a,b,w,h,m){const A=new T.Vector3(...a),B=new T.Vector3(...b),q=box(A.distanceTo(B),h,w,m,0);q.position.copy(A).add(B).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new T.Vector3(1,0,0),B.sub(A).normalize());G.add(q);return q}
function build(){
 scene.remove(G);G.traverse(o=>o.geometry&&o.geometry.dispose());G=new T.Group();scene.add(G);bulbs.length=0;
 const [L,D]=S.size.split('x').map(Number),px=L/2-2,pz=D/2-2,H=8.3,base=.35;
 M.wood.color.set(wt[S.wood]);M.deck.color.set(wt[S.wood]).multiplyScalar(.97);
 const metal=S.roof!=='shingle',rm=metal?M.metal:M.shingle;if(metal)M.metal.color.set(rc[S.roof]);
 // patio
 const PW=L+4,PD=D+4;if(S.pad==='pavers'){const g=new T.BoxGeometry(PW,base,PD),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const N=g.attributes.normal,top=Math.abs(N.getY(i))>.5;top?u.setXY(i,p.getX(i)/8,p.getZ(i)/8):u.setXY(i,(Math.abs(N.getX(i))>.5?p.getZ(i):p.getX(i))/8,.3+p.getY(i)/8)};const q=new T.Mesh(g,M.pave);q.receiveShadow=q.castShadow=true;put(q,0,base/2,0)}
 else{put(box(PW,base,PD,M.slab,0,.05),0,base/2,0);for(const x of [-PW/6,PW/6])put(box(.05,.02,PD-.1,M.steel,0,0),x,base+.001,0);put(box(PW-.1,.02,.05,M.steel,0,0),0,base+.001,0)}
 const y0=base,yb=y0+H;
 for(const x of [-px,px])for(const z of [-pz,pz]){put(box(.66,H,.66,M.wood,1),x,y0+H/2,z);put(box(.8,.5,.8,M.steel),x,y0+.25,z);
  const sx=-Math.sign(x),sz=-Math.sign(z),k=2.1;
  between([x+sx*.28,yb-k,z],[x+sx*k,yb-.02,z],.42,.42,M.wood);between([x,yb-k,z+sz*.28],[x,yb-.02,z+sz*k],.42,.42,M.wood);
  for(const dx of [-.17,.17])for(const dy of [.25,.65]){const b=new T.Mesh(new T.CylinderGeometry(.06,.06,.06,12),M.steel);b.rotation.x=Math.PI/2;put(b,x+dx,yb+dy,z+Math.sign(z)*.28)}}
 for(const z of [-pz,pz])put(box(L-.6,1,.5,M.wood),0,yb+.5,z);
 const ties=L>14?[-px,0,px]:[-px,px],slope=.5,ang=Math.atan(slope),run=D/2,yr=yb+1+pz*slope; // rafter line passes over beam top
 for(const x of ties){put(box(.48,.84,D-2.6,M.wood,2),x,yb+.45,0);put(box(.48,yr-yb-1.5,.48,M.wood,1),x,yb+.87+(yr-yb-1.5)/2,0)}
 put(box(L-.3,.95,.48,M.wood),0,yr-.5,0);
 const len=run/Math.cos(ang),n=Math.round(L/2);
 for(let i=0;i<=n;i++){const x=-L/2+.2+i*(L-.4)/n;for(const s of [-1,1]){const q=box(.32,.6,len,M.wood,2);q.position.set(x,yr+.18-run/2*slope,s*run/2);q.rotation.x=s*ang;G.add(q)}}
 for(const s of [-1,1]){
  const up=(o)=>[yr+.18-run/2*slope+o/Math.cos(ang),s*run/2];
  const boards=Math.floor((len+.3)/.46);for(let i=0;i<boards;i++){const t=(-len/2+.1+i*.46+.05);const q=box(L+.3,.12,.445,M.deck,0,.02);const[y,z]=up(.37);q.position.set(0,y-s*0-Math.sin(ang)*t,z+s*Math.cos(ang)*t);q.rotation.x=s*ang;G.add(q)}
  const g=new T.BoxGeometry(L+.5,.12,len+.45);if(!metal){const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/8,-s*p.getZ(i)/6.6)}
  const q=new T.Mesh(g,rm);q.castShadow=q.receiveShadow=true;const[y,z]=up(.5);q.position.set(0,y,z+s*.02);q.rotation.x=s*ang;G.add(q);
  if(metal){const c=Math.round(L/1.33);for(let i=0;i<=c;i++){const r=box(.06,.14,len+.2,rm,2,0);r.position.set(-L/2-.2+i*(L+.4)/c,up(.62)[0]-.05,z+s*.13);r.rotation.x=s*ang;G.add(r)}}
  for(const x of [-L/2-.27,L/2+.27]){const f=box(.12,.62,len+.35,M.wood,2);f.position.set(x,up(.18)[0],z);f.rotation.x=s*ang;G.add(f)}
 }
 const cap=between([-L/2-.25,yr+.78,0],[L/2+.25,yr+.78,0],.7,.1,rm);
 if(S.table){const tl=Math.min(8,L-6),t=new T.Group();G.add(t);for(let i=0;i<5;i++)put(box(tl,.17,.64,M.wood),0,y0+2.42,-1.32+i*.66,t);for(const x of [-tl/2+.8,tl/2-.8]){put(box(.4,2.3,2.2,M.wood,1),x,y0+1.16,0,t)}
  const chair=(x,z,r)=>{const c=new T.Group();put(box(1.45,.09,1.4,M.chair),0,1.45,0,c);for(const a of [-.65,.65])for(const b of [-.62,.62])put(box(.09,b<0?2.8:1.45,.09,M.chair),a,b<0?1.4:.72,b,c);for(let i=0;i<4;i++)put(box(1.3,.17,.06,M.chair),0,1.85+i*.27,-.62,c);c.position.set(x,y0,z);c.rotation.y=r;t.add(c)};
  const cnt=tl>7?3:2;for(let i=0;i<cnt;i++){const x=(i-(cnt-1)/2)*(tl/cnt);chair(x,2.25,Math.PI);chair(x,-2.25,0)}chair(tl/2+1,0,-Math.PI/2);chair(-tl/2-1,0,Math.PI/2)}
 if(S.lights){const swag=(a,b,nn)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),pts=[];for(let i=0;i<=24;i++){const t=i/24,v=A.clone().lerp(B,t);v.y-=Math.sin(Math.PI*t)*.7;pts.push(v)}const c=new T.CatmullRomCurve3(pts);const w=new T.Mesh(new T.TubeGeometry(c,40,.025,6),M.wire);G.add(w);for(let i=1;i<nn;i++){const v=c.getPoint(i/nn);const b=new T.Mesh(new T.SphereGeometry(.11,16,12),M.bulb);b.position.copy(v);b.position.y-=.18;G.add(b);const s=new T.Mesh(new T.CylinderGeometry(.05,.05,.12,8),M.wire);s.position.copy(v);s.position.y-=.05;G.add(s)}};
  const y=yb-.05;swag([-px,y,-pz],[0,y,pz],8);swag([0,y,pz],[px,y,-pz],8);swag([-px,y,pz],[0,y,-pz],8);swag([0,y,-pz],[px,y,pz],8);
  for(const x of L>14?[-px*.55,px*.55]:[0]){const p=new T.PointLight(0xffa850,1,30,1.6);p.position.set(x,yb-.9,0);p.castShadow=true;p.shadow.mapSize.set(512,512);p.shadow.radius=6;p.shadow.bias=-.0006;p.shadow.normalBias=.02;G.add(p);bulbs.push(p)}}
 mood();fit();
}
function mood(){const e=S.time==='eve';const bg=new T.Color(e?0x20203f:0xdfe3ea);scene.background=bg;scene.fog=new T.Fog(bg,60,150);M.ground.color.set(e?0x34345a:0xdde1e8);sun.color.set(e?0x7f8fd6:0xfff0dc);sun.intensity=e?.7:3.4;scene.environmentIntensity=e?.13:.5;R.toneMapping=e?T.AgXToneMapping:T.NeutralToneMapping;R.toneMappingExposure=bright();M.bulb.emissiveIntensity=e?9:1.6;bulbs.forEach(b=>b.intensity=e?(bulbs.length>1?120:150):0)}
const bright=()=>S.time!=='eve'?.95:cur==='under'?.4:1.5;
let dest=null;const target=new T.Vector3(0,5.2,0);
const V={corner:[-.82,.26,1],front:[-.16,.1,1],under:[-.42,-.035,.72]};
function goal(v){const [L]=S.size.split('x').map(Number),a=cam.aspect,dist=(L*1.5+17)*(a<1.15?1.15/a*.92:1);if(v==='under')return new T.Vector3(-L*.34,4.6,L*.62);return new T.Vector3(...V[v]).normalize().multiplyScalar(dist).add(target)}
const setView=v=>{cur=v;tgt=v==='under'?new T.Vector3(1,9.2,-1):target;fit()};let tgt=target;
// how near the camera may come, and how high and low it may go. Underneath it looks up, so it stays above the patio and
// below the beams. Anywhere else it stays above the ground. Loose while it's on its way
function limits(loose){const near=cam.position.distanceTo(ctl.target),now=Math.acos((cam.position.y-ctl.target.y)/near),under=cur==='under'&&!loose;ctl.minDistance=loose||under?4:Math.min(16,near);ctl.minPolarAngle=under?Math.min(1.78,now):0;ctl.maxPolarAngle=loose?3:Math.max(now,under?Math.acos(Math.max(-1,(1.4-ctl.target.y)/near)):1.53)}
function fit(){dest=goal(cur);limits(true)}ctl.target.copy(target);cam.position.set(-30,14,36);
ctl.addEventListener('start',()=>{dest=null;limits()});
const comp=new T.EffectComposer(R);comp.renderTarget1.samples=comp.renderTarget2.samples=4;comp.addPass(new T.RenderPass(scene,cam));const ao=new T.GTAOPass(scene,cam);ao.updateGtaoMaterial({radius:1.1,distanceExponent:1.4,thickness:1.4,scale:1.1});comp.addPass(ao);comp.addPass(new T.OutputPass());
function size(){const w=stage.clientWidth,h=stage.clientHeight,d=Math.min(devicePixelRatio,2);R.setPixelRatio(d);R.setSize(w,h,false);comp.setPixelRatio(d);comp.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix();if(dest||cur)fit()}
const watch=new ResizeObserver(size);watch.observe(stage);size();
const inst=matchMedia('(prefers-reduced-motion:reduce)').matches;if(inst)ctl.enableDamping=false;
const rebuild=k=>{if(k==='time')mood();else build()};build();cam.position.copy(goal('corner'));
const draw=()=>{if(dest){if(inst){cam.position.copy(dest);ctl.target.copy(tgt)}else{cam.position.lerp(dest,.1);ctl.target.lerp(tgt,.1)}if(cam.position.distanceTo(dest)<.05){dest=null;limits()}}R.toneMappingExposure+=(bright()-R.toneMappingExposure)*(inst?1:.08);ctl.update();comp.render()};
const seen=new IntersectionObserver(([e])=>R.setAnimationLoop(e.isIntersecting?draw:null));seen.observe(stage);
return{set(next){const time=next.time!==S.time,rest=Object.keys(next).some(k=>k!=='time'&&next[k]!==S[k]);Object.assign(S,next);if(rest)rebuild();else if(time)rebuild('time')},view:setView,stop(){seen.disconnect();watch.disconnect();R.setAnimationLoop(null);ctl.dispose();R.dispose();R.forceContextLoss();R.domElement.remove()}};
};
