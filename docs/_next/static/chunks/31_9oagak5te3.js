(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,73094,e=>{"use strict";var t=e.i(71582),o=e.i(42295),a=e.i(6152),r=e.i(24979),n=e.i(59142),i=e.i(84892),l=e.i(25898);let s=Math.PI/180;async function f(e,f,c,h){let u,m,d=e.querySelector(".city-stage"),p=d.querySelector("canvas"),[g,v]=[".city-sky",".city-ground"].map(t=>e.querySelector(t)),x=[...e.querySelectorAll(".city-words, .city-field")],y=(0,l.createTags)(d),w=(0,o.isCalm)(),M=await (0,a.createFlight)(p,h);if(!M||!e.isConnected)return M?.remove(),e.isConnected&&h(),null;let b=(0,t.createPace)(M,p),[A,E]=[1,1],R=!1,T={left:0,top:0,width:1,height:1},S=[],_=c,C=[],P=null,k=null,z=0;function F(){let e=d.getBoundingClientRect(),t=t=>{let{left:o,top:a,width:r,height:n}=t.getBoundingClientRect();return{left:o-e.left,top:a-e.top,width:r,height:n}};[A,E]=[e.width,e.height],R=(0,o.isSmall)()||(0,o.isSideways)(),S=[T=t(g),...x.map(t)];let{turn:a,back:r}=i.approaches[f],[l,c]=n.towns[f],h=4*s,m=(R?.52:.46)*(0,o.clamp)(E/innerHeight,.5,1.2),p=1-t(v).top/E*2;u={x:l+Math.sin(a*s)*r,up:1,z:c-Math.cos(a*s)*r,turn:a*s,tip:h,roll:0,open:m,shift:[.24*!R,p-Math.tan(h)/m]},y.measure()}let $=()=>(0,r.lift)(_,n.towns[f],T,u,[A,E],R?"left":"center");function B(e){P?.drop(),C=e,P=M.group(C.map(({spark:e})=>e))}function I(){B((0,r.fromStreets)($())),m=void 0}let L=0,D=3,U=3.5,q=0,V={x:0,y:0},X=(0,o.addMover)((e,t)=>{let a,r,n,i,l=d.getBoundingClientRect();if(l.bottom<-40||l.top>innerHeight+40)return!1;let c=w?0:(0,o.clamp)(scrollY/E,0,1.2),p=Math.abs(c-q)>5e-4;q=p?(0,o.mix)(q,c,(0,o.ease)(e,6)):c;let[g,v]=!w&&(0,o.hasMouse)()?[o.pointer.x,o.pointer.y]:[0,0];V.x=(0,o.mix)(V.x,g,(0,o.ease)(e,3)),V.y=(0,o.mix)(V.y,v,(0,o.ease)(e,3));let x=Math.abs(V.x-g)+Math.abs(V.y-v)>.004;null===k&&t-L>1500&&(k=t),z=w?1:null===k?0:(0,o.smooth)(0,1,(t-k)/1e3/2.4);let R=!w&&z<1,T=!w&&t-L<3800;U=p||R||T?3.5:Math.max(0,U-e),w||(D+=e*(0,o.smooth)(0,1,U/3.5)),b.refit(),a=(t-L)/1e3,r=w||a>3.6?400:u.z-2+70*(0,o.clamp)(a/2)**1.8+200*Math.max(0,a-2),n={...u,shift:[...u.shift]},i=2.6*q,n.x-=Math.sin(u.turn)*i,n.z+=Math.cos(u.turn)*i,n.turn+=2.2*V.x*s,n.x-=.12*V.x*Math.cos(n.turn),n.up-=.05*V.y,M.draw(n,{on:r,driven:D,names:P?[{lights:P,gone:z,before:m}]:[]}),y.place(n,[A,E],{on:r,taken:S,without:[f]});let _=p||x||R||T||!w&&U>0;return b.felt(t,_)||h(),_}),O=getComputedStyle(document.documentElement).getPropertyValue("--font-text").split(",")[0];await document.fonts.load(`650 100px ${O}`).catch(()=>{});let H=new ResizeObserver(()=>{F(),b.fit(),I(),(0,o.wake)()});return F(),b.fit(),I(),H.observe(d),(0,o.followPointer)(),L=performance.now(),e.dataset.running="",(0,o.wake)(),{spell(e){if(e!==_){if(_=e,w||!z)I();else{let e=C.reduce((e,{spark:t})=>Math.max(e,t[7]),0);B((0,r.regroup)(C,z,$(),u.turn)),m=e,k=performance.now(),z=0}(0,o.wake)()}},remove(){X(),H.disconnect(),M.remove(),delete e.dataset.running}}}e.s(["runCity",0,f])},84892,59142,6152,24979,25898,e=>{"use strict";var t=e.i(71582),o=e.i(42295),a=e.i(38569),r=e.i(70663),n=e.i(72058),i=e.i(51367);let l=(e,t)=>[(t+105)*53,(40.585-e)*69],s={"Fort Collins":l(40.572,-105.079),Loveland:l(40.398,-105.074),Greeley:l(40.415,-104.73),Longmont:l(40.167,-105.102),Boulder:l(40.018,-105.262),Broomfield:l(39.925,-105.075),Westminster:l(39.86,-105.045),Arvada:l(39.808,-105.105),Denver:l(39.742,-104.988),Lakewood:l(39.705,-105.095),Golden:l(39.752,-105.217),Aurora:l(39.717,-104.828),Centennial:l(39.59,-104.868),Littleton:l(39.608,-105.022),"Highlands Ranch":l(39.548,-104.97),Parker:l(39.518,-104.764),"Castle Rock":l(39.375,-104.858),Monument:l(39.09,-104.868),"Colorado Springs":l(38.842,-104.806)},f=[[s["Fort Collins"],5,1],[s.Loveland,3.7,.95],[s.Greeley,4.3,.95],[s.Longmont,3.5,1],[s.Boulder,3.5,1],[s.Broomfield,3,.9],[s.Westminster,3.4,1],[s.Arvada,3.7,1],[s.Denver,6.2,1],[s.Lakewood,4.1,1],[s.Golden,1.9,.8],[s.Aurora,5.2,1],[s.Centennial,3.7,1],[s.Littleton,3,1],[s["Highlands Ranch"],3,1],[s.Parker,3,.9],[s["Castle Rock"],3,.9],[s.Monument,1.9,.7],[s["Colorado Springs"],5,1],[l(40.704,-105.005),1.2,.8],[l(40.477,-104.905),2,.85],[l(40.53,-104.97),1.2,.7],[l(40.305,-105.08),1.3,.8],[l(40.337,-104.93),1.7,.7],[l(40.12,-104.94),2.2,.75],[l(40.045,-105.05),1.8,.75],[l(39.995,-105.09),2,.95],[l(39.975,-105.135),1.7,.9],[l(39.945,-105.16),1.2,.8],[l(39.875,-104.96),3.7,1],[l(39.985,-104.81),2,.85],[l(40.085,-104.805),1.2,.8],[l(39.84,-104.88),3,.7],[l(39.766,-105.08),2.3,1],[l(39.855,-104.675),1.9,.8],[l(39.79,-104.765),3,.85],[l(39.59,-105.115),2.7,.95],[l(39.65,-104.99),2.8,1],[l(39.62,-104.74),3.5,.9],[l(39.535,-104.88),1.7,.95],[l(39.465,-104.895),1.7,.75],[l(39.23,-104.885),.6,.6],[l(39.12,-104.91),.8,.6],[l(39.045,-104.83),1.3,.8],[l(39.02,-104.7),1.8,.35],[l(38.955,-104.765),3.1,1],[l(38.865,-104.73),4.2,1],[l(38.86,-104.915),1,.8],[l(38.745,-104.735),2.5,.95],[l(38.685,-104.7),1.8,.8],[l(38.935,-104.61),1.4,.7]],c=(...e)=>e.map(([e,t])=>l(e,t)),h=c([41,-104.86],[40.87,-104.93],[40.704,-105.008],[40.583,-104.998],[40.523,-104.993],[40.408,-104.991],[40.262,-104.981],[40.16,-104.98],[40,-104.981],[39.914,-104.988],[39.829,-104.985],[39.781,-104.99],[39.757,-105.007],[39.74,-105.017],[39.722,-105.012],[39.7,-104.99],[39.689,-104.96],[39.653,-104.911],[39.629,-104.9],[39.595,-104.885],[39.562,-104.872],[39.45,-104.873],[39.37,-104.862],[39.23,-104.881],[39.13,-104.863],[39.091,-104.861],[39.03,-104.833],[38.965,-104.8],[38.93,-104.814],[38.893,-104.83],[38.833,-104.833],[38.8,-104.818],[38.757,-104.765],[38.7,-104.71],[38.45,-104.62]),u=[c([40.72,-105.13],[40.585,-105.077],[40.4,-105.075],[40.28,-105.1],[40.167,-105.102],[40,-105.1],[39.92,-105.06],[39.8,-105.025],[39.7,-105.025]),c([40.407,-105.12],[40.408,-104.99],[40.4,-104.8],[40.392,-104.72],[40.35,-104.5]),c([40.02,-105.262],[39.96,-105.17],[39.92,-105.1],[39.86,-105.04],[39.829,-104.985]),c([39.7,-105.26],[39.74,-105.15],[39.78,-105.1],[39.785,-105],[39.78,-104.9],[39.752,-104.8],[39.74,-104.65],[39.74,-104.3]),c([39.793,-105.06],[39.822,-104.97],[39.88,-104.87],[39.97,-104.79],[40.1,-104.6],[40.2,-104.4]),c([40.45,-104.69],[40.38,-104.7],[40.2,-104.82],[40.08,-104.81],[39.985,-104.82],[39.85,-104.9]),c([39.71,-105.205],[39.64,-105.17],[39.568,-105.1],[39.565,-105.03],[39.562,-104.872],[39.55,-104.8],[39.58,-104.72],[39.7,-104.71],[39.85,-104.71],[39.95,-104.78],[39.985,-104.9],[40,-104.981],[39.95,-105.1]),c([39.629,-104.9],[39.65,-104.85],[39.7,-104.83],[39.765,-104.815]),c([39.722,-105.012],[39.725,-105.15],[39.75,-105.21]),c([39.7,-104.99],[39.613,-105.02],[39.5,-105.02],[39.44,-104.96],[39.385,-104.865]),c([39.68,-104.87],[39.6,-104.8],[39.518,-104.764],[39.35,-104.76],[39.1,-104.72],[38.97,-104.76]),c([40.16,-104.94],[40.15,-105.1],[40.05,-105.21],[40.018,-105.262]),c([39.02,-104.82],[38.97,-104.79],[38.9,-104.77],[38.83,-104.757],[38.757,-104.765]),c([38.98,-104.74],[38.9,-104.72],[38.8,-104.72],[38.72,-104.71]),c([38.86,-104.95],[38.845,-104.84],[38.84,-104.75],[38.9,-104.63],[39,-104.45])],m=[[41,-105.25],[40.6,-105.16],[40.2,-105.25],[40,-105.3],[39.75,-105.24],[39.55,-105.13],[39.35,-105],[39.1,-104.93],[38.85,-104.93],[38.4,-104.85]].map(([e,t])=>l(e,t));e.s(["foothills",0,m,"highway",0,h,"patches",0,f,"roads",0,u,"towns",0,s],59142);let d=`#version 300 es
precision highp float;
uniform mat4 view;
uniform vec3 eye;
/* Pixels to a mile, one mile away; the smallest light in pixels; and how far south the power is on. */
uniform float unit, least, on;

/* Three numbers from 0 to 1 that look random, and are the same every time. */
vec3 roll(ivec3 p) {
  uvec3 v = uvec3(p + 8192) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) / 4294967295.;
}
/* What's left of a light after this many miles of air. */
float air(float far) { return exp(-far * .026); }
/* The power comes on from north to south, and flares a little as it does. */
float lit(float south, float late) {
  float since = on - south - late;
  return smoothstep(0., 2.5, since) * (1. + 1.4 * exp(-max(since, 0.) * .35));
}
`,p=`#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, 0., 1.);
}`,g=`#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye;
/* The biggest towns: where they are, how much they light the sky, and whether they're on. */
uniform vec4 domes[3];
out vec4 color;
${n.shared}
void main() {
  vec3 look = normalize(ray);
  float up = look.y;
  vec2 way = normalize(look.xz);
  /* A little daylight is left in the west. */
  float west = smoothstep(-.2, 1., -way.x);
  vec3 low = mix(vec3(.05, .085, .2), vec3(.1, .175, .37), west);
  vec3 sky = mix(INK, low, exp(-max(up, 0.) * 5.5));
  for (int i = 0; i < 3; i++) {
    vec2 to = domes[i].xy - eye.xz;
    float far = length(to);
    float off = distance(way, to / far) * far;
    float wide = 10. + eye.y * 2.;
    sky += vec3(.1, .135, .23) * domes[i].z * domes[i].w * exp(-off * off / (wide * wide) - max(up, 0.) * (6. + far * .3)) / (1. + far * .02);
  }
  /* The ground fades into the same air. */
  vec3 ground = mix(vec3(.02, .024, .036), sky, exp(min(up, 0.) * 30.) * .85);
  vec3 c = mix(ground, sky, smoothstep(-.003, .003, up));
  color = vec4(c + (grain(gl_FragCoord.xy) - .5) * .01, 1.);
}`,v=`${d}
layout(location = 1) in vec2 mile;
layout(location = 2) in vec4 busy;
out vec2 at;
out float town, bright;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  at = mile + corner;
  town = corner.y > .5 ? (corner.x > .5 ? busy.w : busy.z) : (corner.x > .5 ? busy.y : busy.x);
  float far = distance(vec3(at.x, 0., at.y), eye);
  bright = air(far) * min(lit(at.y, 0.), 1.4);
  gl_Position = view * vec4(at.x, 0., at.y, 1.);
}`,x=`#version 300 es
precision highp float;
in vec2 at;
in float town, bright;
out vec4 color;
float streets(vec2 p, float wide) {
  vec2 soft = fwidth(p);
  vec2 off = abs(fract(p - .5) - .5);
  vec2 line = 1. - smoothstep(vec2(wide), vec2(wide) + soft * 1.4, off);
  return max(line.x, line.y) * (1. - smoothstep(.1, .45, max(soft.x, soft.y)));
}
void main() {
  float s = streets(at * 8., .03) * .35 + streets(at * 2., .016) * .7 + streets(at, .012) * .9;
  float t = town * town;
  color = vec4((vec3(.075, .055, .042) * t + vec3(.2, .15, .1) * s * town) * bright, 0.);
}`,y=`${d}
layout(location = 0) in vec4 lamp;
layout(location = 1) in vec2 mile;
layout(location = 2) in vec4 busy;
uniform float count;
out vec3 tint;
void main() {
  ivec2 here = ivec2(mile);
  vec3 r = roll(ivec3(here, gl_VertexID));
  vec3 q = roll(ivec3(here.y, gl_VertexID, here.x));
  vec2 p = mile + lamp.xy + (r.xy - .5) * vec2(.035);
  float town = mix(mix(busy.x, busy.y, lamp.x), mix(busy.z, busy.w, lamp.x), lamp.y);
  /* Some blocks are dark and some never close. */
  vec3 block = roll(ivec3(floor(p * 4.), 7));
  float far = distance(vec3(p.x, 0., p.y), eye);
  /* Fewer of them far away, and each one brighter for it. */
  float share = clamp(8. / far, .1, 1.);
  float kept = clamp(share * count - float(gl_VertexID), 0., 1.);
  float there = step(r.z, town * lamp.w * mix(.35, 1.45, block.x)) * kept;
  gl_Position = view * vec4(p.x, 0., p.y, 1.);
  if (there <= 0. || on < p.y) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 1.; return; }
  float shop = pow(q.x, 9.);
  float bright = lamp.z * (.5 + q.y * .5) + shop * 1.1;
  float size = (.0105 + .012 * bright) * unit / max(gl_Position.w, .05);
  float drawn = max(size, least);
  /* A light smaller than a pixel is a fainter one. */
  float faint = min(1., pow(size / drawn, 1.35));
  gl_PointSize = drawn * 3.4;
  vec3 warm = mix(vec3(1., .6, .27), vec3(1., .82, .58), q.z);
  vec3 cool = mix(vec3(.82, .9, 1.), vec3(.55, .75, 1.), shop * q.z);
  tint = mix(warm, cool, step(.68, lamp.z * .32 + r.x * .62)) * (.5 + bright * .75) * faint * air(far) * lit(p.y, r.y * 2.) * kept / share;
}`,w=`#version 300 es
precision highp float;
in vec3 tint;
out vec4 color;
void main() {
  vec2 d = gl_PointCoord * 2. - 1.;
  float q = dot(d, d);
  if (q > 1.) discard;
  float soft = 1. - q;
  float middle = exp(-q * 15.);
  color = vec4(tint * (middle + soft * soft * .13) + middle * middle * min(tint, 1.) * .5, 0.);
}`,M=`${d}
layout(location = 0) in vec4 path;
layout(location = 1) in float side;
uniform vec4 look;
uniform vec2 frame;
out float across;
out float bright;
void main() {
  vec4 here = view * vec4(path.x, 0., path.y, 1.);
  vec4 next = view * vec4(path.x + path.z * .02, 0., path.y + path.w * .02, 1.);
  vec2 way = (next.xy / max(next.w, .02) - here.xy / max(here.w, .02)) * frame;
  way = length(way) > 1e-6 ? normalize(way) : vec2(0., 1.);
  float wide = max(look.w * unit / max(here.w, .05), least * 2.2);
  here.xy += vec2(-way.y, way.x) * side * wide / frame * here.w * 2.;
  across = side;
  float far = distance(vec3(path.x, 0., path.y), eye);
  float since = on - path.y;
  bright = air(far * .8) * smoothstep(0., .6, since) * (1. + 2.5 * exp(-max(since, 0.) * .3));
  gl_Position = here;
}`,b=`#version 300 es
precision highp float;
in float across, bright;
uniform vec4 look;
out vec4 color;
void main() {
  float q = across * across;
  float middle = exp(-q * 46.);
  color = vec4((look.rgb * (exp(-q * 5.) * .42 + middle) + middle * vec3(.42, .5, .62) * step(.6, look.b)) * bright * (1. - q), 0.);
}`,A=`${d}
layout(location = 0) in vec4 from;
layout(location = 1) in vec4 to;
layout(location = 2) in vec4 shade;
/* How far along they are, or how long the cars have been driving, and their size before they leave. */
uniform float gone, driven, before;
uniform vec3 name;
out vec3 tint;
void main() {
  float t, fade = 1.;
  vec3 p;
  if (driven >= 0.) {
    t = fract(from.w + driven * shade.w);
    p = mix(from.xyz, to.xyz, t);
    fade = smoothstep(0., .12, t) * smoothstep(1., .88, t);
  } else {
    t = clamp(gone * 1.6 - from.w * .6, 0., 1.);
    /* Up first, then across into place, drifting on the way. */
    float up = t * t * (3. - 2. * t);
    float over = smoothstep(.12, 1., t);
    p = vec3(mix(from.x, to.x, over), mix(from.y, to.y, up), mix(from.z, to.z, over));
    float loose = sin(t * 3.14159);
    p += vec3(sin(shade.w * 40. + t * 5.), cos(shade.w * 70. + t * 4.) * .5, cos(shade.w * 55. + t * 5.)) * loose * .32;
    t = up;
  }
  gl_Position = view * vec4(p, 1.);
  float far = distance(p, eye);
  float size = mix(before, to.w, t) * unit / max(gl_Position.w, .05);
  if (driven >= 0.) size = to.w * unit / max(gl_Position.w, .05);
  float drawn = max(size, least * mix(1., 1.35, t));
  gl_PointSize = drawn * 3.6;
  vec3 c = driven >= 0. ? shade.rgb : mix(shade.rgb, name, t);
  tint = c * fade * min(1., pow(size / drawn, 1.2)) * mix(air(far), 1., driven >= 0. ? 0. : t) * min(lit(p.z, 1.), 1.6);
}`;function E({x:e,up:t,z:o,turn:a,tip:r,roll:n,open:i,shift:[l,s]},f){let[c,h,u,m,d,p]=[a,r,n].flatMap(e=>[Math.cos(e),Math.sin(e)]),g=[-h*u,-m,c*u],v=[-c,0,-h],x=[v[1]*g[2]-v[2]*g[1],v[2]*g[0]-v[0]*g[2],v[0]*g[1]-v[1]*g[0]],y=v.map((e,t)=>e*d+x[t]*p),w=x.map((e,t)=>e*d-v[t]*p),[M,b]=[i*f,i],A=[y.map((e,t)=>e/M+g[t]*l),w.map((e,t)=>e/b+g[t]*s),g,g],R=[e,t,o],T=A.map((e,t)=>-e.reduce((e,t,o)=>e+t*R[o],0)-.1*(2===t));return{matrix:[0,1,2,3].flatMap(e=>A.map((t,o)=>e<3?t[e]:T[o])),across:y.map(e=>e*M),above:w.map(e=>e*b),ahead:g.map((e,t)=>e-y[t]*M*l-w[t]*b*s)}}let[R,T,S,_]=[-26,44,-14,142],[C,P]=[T-R+1,_-S+1];function k(e){let t=[];for(let o=0;o<e.length-1;o++){let[a,r,n,i]=[e[Math.max(0,o-1)],e[o],e[o+1],e[Math.min(e.length-1,o+2)]],l=Math.ceil(4*Math.hypot(n[0]-r[0],n[1]-r[1])),s=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1])||.001,f=s(r,n),[c,h]=[f/(f+s(a,r)),f/(f+s(n,i))];for(let s=0;s<l+ +(o===e.length-2);s++){let e=s/l,o=t=>{let[o,l]=[(n[t]-a[t])*c,(i[t]-r[t])*h];return(2*e**3-3*e*e+1)*r[t]+(e**3-2*e*e+e)*o+(3*e*e-2*e**3)*n[t]+(e**3-e*e)*l};t.push([o(0),o(1),0,0])}}return t.forEach((e,o)=>{let[a,r]=[t[Math.max(0,o-1)],t[Math.min(t.length-1,o+1)]],n=Math.hypot(r[0]-a[0],r[1]-a[1])||1;e[2]=(r[0]-a[0])/n,e[3]=(r[1]-a[1])/n}),t}let z=[.86,.91,1],F=[1,.95,.86],$=[1,.13,.08],B=[[s["Fort Collins"],.45],[s.Denver,1],[s["Colorado Springs"],.7]];async function I(e,t){let o=(0,r.startChip)(e,r.points);if(!o)return null;let a=()=>t();e.addEventListener("webglcontextlost",a);let l=await (0,n.prepare)(o,[[p,g],[v,x],[y,w],[M,b],[A,w]]);if(!l)return null;let[c,d,I,L,D]=l;function U(e,t,a=0){let r=o.createVertexArray();o.bindVertexArray(r);let n=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,n);let i=e instanceof Float32Array?e:new Float32Array(e);o.bufferData(o.ARRAY_BUFFER,i,o.STATIC_DRAW);let l=t.reduce((e,t)=>e+t);return t.forEach((e,r)=>{o.enableVertexAttribArray(a+r);let n=t.slice(0,r).reduce((e,t)=>e+t,0);o.vertexAttribPointer(a+r,e,o.FLOAT,!1,4*l,4*n)}),{layout:r,buffer:n,count:i.length/l}}let q=U([-1,-1,3,-1,-1,3],[2]),V=function(){let e=new Float32Array(C*P);for(let[[t,o],a,r]of f){let n=1.2*a;for(let a=Math.ceil(o-n);a<=o+n;a++)for(let i=Math.ceil(t-n);i<=t+n;i++){let l=(a-S)*C+i-R;if(i<R||i>T||a<S||a>_)continue;let s=r*Math.min(1,Math.max(0,(1-Math.hypot(i-t,a-o)/n)*2.1));e[l]=1-(1-e[l])*(1-s)}}let t=(0,i.dice)(52);for(let o=0;o<e.length;o++)e[o]*=.62+.38*t();let o=[];for(let t=0;t<P-1;t++)for(let a=0;a<C-1;a++){let r=t*C+a,n=[e[r],e[r+1],e[r+C],e[r+C+1]];Math.max(...n)>.04&&o.push(a+R,t+S,...n)}return new Float32Array(o)}(),X=U(function(){let e=[],t=(t,o,a,r)=>{for(let n=o/2;n<1;n+=o)e.push([t,n,a,r],[n,t,a,r])};for(let e=0;e<8;e++)e?4===e?t(.5,.055,.7,1):t(e/8,.085,.34,.8):t(0,.034,1,1.5);let o=(0,i.dice)(5280);for(let t=e.length-1;t>0;t--){let a=Math.floor(o()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return new Float32Array(e.flat())}(),[4]),O=new Float32Array(V.length),H=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,H),o.bufferData(o.ARRAY_BUFFER,O.byteLength,o.DYNAMIC_DRAW);let N=e=>{o.vertexAttribPointer(1,2,o.FLOAT,!1,24,24*e),o.vertexAttribPointer(2,4,o.FLOAT,!1,24,24*e+8)};for(let e of[1,2])o.enableVertexAttribArray(e),o.vertexAttribDivisor(e,1);N(0);let W=[h,...u].map(k),Y=W.map(e=>U(e.flatMap(e=>[...e,-1,...e,1]),[4,1])),G=U((function(){let e=(0,i.dice)(303),t=[],o=(e,o,a,r,n)=>t.push([e,o,a,0,e,o,a,r,...n,0]),a=e=>{let t=Math.max(1,m.findIndex(([,t])=>t>e)),[[o,a],[r,n]]=[m[t-1],m[t]];return o+(r-o)*(e-a)/(n-a)};for(let t=0;t<3600;t++){let[t,r]=[R-8+84*e(),-26+172*e()];if(t<a(r)&&e()>.12)continue;let n=.25+e()**3*.75;o(t,0,r,.013+.008*n,[n,n*(.62+.3*e()),n*(.3+.5*e())])}for(let[[t,a],r,n,i,l]of[[[s.Denver[0]-.35,s.Denver[1]-.55],74,.62,.42,Math.PI/4],[[5.4,66.6],26,.5,.12,0],[[s["Colorado Springs"][0]-.9,s["Colorado Springs"][1]+.4],22,.3,.1,0]])for(let s=0;s<r;s++){let[r,s]=[e()+e()-1,e()+e()-1].map(e=>.07*Math.round(e*n/.07)),[f,c]=[t+r*Math.cos(l)-s*Math.sin(l),a+r*Math.sin(l)+s*Math.cos(l)],h=i*(.25+.75*e())*Math.exp(-(r*r+s*s)/(n*n));for(let t=.012;t<h;t+=.013)for(let a of[-.011,.011]){if(.42>e())continue;let r=.35+.4*e();o(f+a,t,c+(e()-.5)*.02,.008,[r,.88*r,.7*r])}h>.45*i&&o(f,h+.012,c,.014,[1,.12,.08])}return t})().flat(),[4,4,4]),j=U((function(e){let t=(0,i.dice)(25),[,o]=s.Denver;return e.flatMap((e,a)=>{let r=!a,n=[];for(let a of[!0,!1])for(let[i,l,s,f]of e){let e=Math.exp(-(((l-o)/17)**2))+.45*Math.exp(-(((l-121)/9)**2));for(let o=0;o<2;o++){if(t()>(r?.3+.85*e:.1+.3*e))continue;let o=a?1:-1,[c,h]=[-f*o,s*o].map(e=>e*(.028+(r?.03*t():0))),u=.9+.5*t(),m=[i+c-s*o*u,.004,l+h-f*o*u],d=[i+c+s*o*u,.004,l+h+f*o*u],p=(r?.95:.55)*(.6+.4*t()),g=(a?$:F).map(e=>e*p);n.push([...m,t(),...d,r?.02:.014,...g,.05+.03*t()])}}return n})})(W).flat(),[4,4,4]),{ONE:K,POINTS:Q,TRIANGLE_STRIP:Z}=o;return o.disable(o.DEPTH_TEST),o.blendFunc(K,K),{resize:(t,o,a)=>(0,n.fit)(e,t,o,a),group(e){let t=U(e.flat(),[4,4,4]);return{...t,drop(){o.deleteBuffer(t.buffer),o.deleteVertexArray(t.layout)}}},draw(t,{on:a,driven:r,names:n}){let i=e.width/e.height,{matrix:l,across:s,above:f,ahead:h}=E(t,i),u=e.width/(e.clientWidth||e.width);o.viewport(0,0,e.width,e.height),o.disable(o.BLEND),o.useProgram(c.program),o.uniform3f(c.at.across,...s),o.uniform3f(c.at.above,...f),o.uniform3f(c.at.ahead,...h),o.uniform3f(c.at.eye,t.x,t.up,t.z),o.uniform4fv(c.at.domes,B.flatMap(([[e,t],o])=>[e,t,o,Math.min(1,Math.max(0,(a-t)/12))])),o.bindVertexArray(q.layout),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.BLEND);let m=({program:r,at:n})=>{o.useProgram(r),o.uniformMatrix4fv(n.view,!1,l),o.uniform3f(n.eye,t.x,t.up,t.z),o.uniform1f(n.unit,e.height/(2*t.open)),o.uniform1f(n.least,1.15*u),o.uniform1f(n.on,a)},[p,g]=[-Math.sin(t.turn),Math.cos(t.turn)],v=t.open*i*(1+Math.abs(t.shift[0]))*1.12,x=[],y=0,w=0;for(let e of[8,16,32,1e3]){let o=y;for(let o=0;o<V.length;o+=6){let[r,n]=[V[o]+.5-t.x,V[o+1]+.5-t.z],i=r*p+n*g,l=Math.hypot(r,n);if(!(l<w)&&!(l>=e)&&!(i<-1.5)&&!(V[o+1]>a)&&!(Math.abs(r*g-n*p)>Math.max(0,i+t.up)*v+1.6)){for(let e=0;e<6;e++)O[6*y+e]=V[o+e];y++}}x.push([w,o,y-o]),w=e}for(let[t,a,r]of(o.bindBuffer(o.ARRAY_BUFFER,H),o.bufferSubData(o.ARRAY_BUFFER,0,O,0,6*y),o.bindVertexArray(X.layout),o.bindBuffer(o.ARRAY_BUFFER,H),N(0),m(d),o.drawArraysInstanced(Z,0,4,y),m(L),o.uniform2f(L.at.frame,e.width,e.height),Y.forEach(({layout:e,count:t},a)=>{a?o.uniform4f(L.at.look,.34,.26,.18,.035):o.uniform4f(L.at.look,.17,.31,1,.09),o.bindVertexArray(e),o.drawArrays(Z,0,t)}),m(I),o.uniform1f(I.at.count,X.count),o.bindVertexArray(X.layout),o.bindBuffer(o.ARRAY_BUFFER,H),x)){if(!r)continue;N(a);let e=Math.ceil(X.count*Math.min(1,Math.max(.1,8/Math.max(t-1,.1))));o.drawArraysInstanced(Q,0,e,r)}for(let{lights:e,gone:t,before:a=.017}of(m(D),o.uniform3f(D.at.name,...z),o.uniform1f(D.at.driven,-1),o.uniform1f(D.at.gone,0),o.uniform1f(D.at.before,.017),o.bindVertexArray(G.layout),o.drawArrays(Q,0,G.count),n))o.uniform1f(D.at.gone,t),o.uniform1f(D.at.before,a),o.bindVertexArray(e.layout),o.drawArrays(Q,0,e.count);o.uniform1f(D.at.driven,r),o.bindVertexArray(j.layout),o.drawArrays(Q,0,j.count)},remove(){e.removeEventListener("webglcontextlost",a),o.getExtension("WEBGL_lose_context")?.loseContext()}}}e.s(["LIT",0,z,"aim",0,E,"createFlight",0,I],6152);let L=e=>Math.round(8*e)/8;function D(e,t,o,a,[r,n],l){let{matrix:s}=E(a,r/n),[f,c]=[Math.cos(a.turn),Math.sin(a.turn)],[h,u]=t,m=s[3]*h+s[11]*u+s[15],d=n/(2*a.open*m),[p,g]=[(o.left+o.width/2)/r*2-1,1-(o.top+o.height/2)/n*2],v=(g*m-(s[1]*h+s[9]*u+s[13]))/(s[5]-g*s[7]),x=(p*(m+s[7]*v)-(s[0]*h+s[4]*v+s[8]*u+s[12]))/(-(s[0]*f)+-(s[8]*c)),y=(0,i.dice)(97*e.length+e.charCodeAt(0)),{dots:w,gap:M}=function(e,t,o,a="center"){let r=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),n=getComputedStyle(document.documentElement).getPropertyValue("--font-text")||"sans-serif",i=`650 150px ${n}`;r.font=i;let l=e=>r.measureText(e).width,s=[e],f=0;for(let a of function e(t,o){if(1===o||t.length<2)return[[t.join(" ")]];let a=t.slice(1).flatMap((a,r)=>e(t.slice(r+1),o-1).map(e=>[t.slice(0,r+1).join(" "),...e]));return[[t.join(" ")],...a]}(e.split(" "),3)){let e=Math.min(t/Math.max(...a.map(l)),o/(147*a.length));e>f&&([s,f]=[a,e])}let[c,h]=[Math.ceil(Math.max(...s.map(l)))+8,Math.ceil(147*s.length+52.5)];Object.assign(r.canvas,{width:c,height:h}),r.font=i,r.textAlign=a,r.fillStyle="#fff",s.forEach((e,t)=>r.fillText(e,"left"===a?4:c/2,129+147*t));let{data:u}=r.getImageData(0,0,c,h),m=new Float32Array(c*h),d=(e,...t)=>{for(let[o,a]of t)m[e]=Math.min(m[e],m[e+o]+a)},[p,g]=[1,Math.SQRT2];for(let e=1;e<h-1;e++)for(let t=1;t<c-1;t++){let o=e*c+t;u[4*o+3]<128||(m[o]=1e6,d(o,[-1,p],[-c,p],[-c-1,g],[1-c,g]))}for(let e=h-2;e>0;e--)for(let t=c-2;t>0;t--)d(e*c+t,[1,p],[c,p],[c+1,g],[c-1,g]);let v=Math.ceil(c/9)+2,x=new Map,y=[],w=(e,t)=>{let o=Math.floor(t/9)*v+Math.floor(e/9);for(let a of[-v,0,v])for(let r of[-1,0,1])for(let[n,i]of x.get(o+a+r)??[])if((n-e)**2+(i-t)**2<70.05690000000001)return!1;return x.has(o)||x.set(o,[]),x.get(o).push([e,t]),!0};for(let e of[.42,1.36,2.3].map(e=>9*e))for(let t=0;t<h;t++)for(let o=0;o<c;o++).75>Math.abs(m[t*c+o]-e)&&w(o,t)&&y.push([o,t]);let M=75+(s.length-1)*73.5,b="left"===a?t/f/2+4:c/2;return{dots:y.map(([e,t])=>[(e-b)*f,(M-t)*f]),gap:9*f}}(e,o.width/d,o.height/d,l);return w.sort((e,t)=>e[0]-t[0]),w.map(([e,t],o)=>{let a=o/w.length,r=(a+(y()-.5)*.16-.5)*5.5,n=(y()-.5)*4,[i,l]=[h-f*r-c*n,u-c*r+f*n],s=.4>y();return[....5>y()?[L(i),0,l]:[i,0,L(l)],.55*y()+.45*a,h-f*(e+x),v+t,u-c*(e+x),.43*M,...s?[.8,.88,1]:[1,.72,.42],y()]})}function U(e){let t=[...e.querySelectorAll("[data-town]")].map(e=>{let t=e.dataset.town;return{it:e,name:t,spot:s[t],main:"a"===e.localName,size:[0,0],shown:!1}});return{measure(){for(let e of t)e.size=[e.it.offsetWidth,e.it.offsetHeight]},place(e,[o,a],{on:r,taken:n,without:i}){let{matrix:l}=E(e,o/a),s=[...n],f=e=>e.left>8&&e.left+e.width<o-8&&e.top>60&&e.top+e.height<a-60&&!s.some(t=>e.left<t.left+t.width+6&&t.left<e.left+e.width+6&&e.top<t.top+t.height+3&&t.top<e.top+e.height+3),c=t.map(e=>{let[t,r]=e.spot,n=l[3]*t+l[11]*r+l[15],i=((l[0]*t+l[8]*r+l[12])/n+1)*o/2,s=(1-(l[1]*t+l[9]*r+l[13])/n)*a/2;return{tag:e,far:n,left:i,top:s}});for(let{tag:e,far:t,left:o,top:a}of(c.sort((e,t)=>e.far*(e.tag.main?.55:1)-t.far*(t.tag.main?.55:1)),c)){let[n,l]=e.size,c={left:o-n/2,top:a-l,width:n,height:l},h=t>1.5&&t<80&&r>e.spot[1]+1&&!i.includes(e.name)&&f(c);h&&s.push(c),h!==e.shown&&(e.shown=h,e.it.toggleAttribute("data-on",h)),t>.5&&(e.it.style.transform=`translate(${c.left.toFixed(1)}px, ${c.top.toFixed(1)}px)`)}}}}e.s(["fromStreets",0,e=>e.map(e=>({spark:e,home:e.slice(0,3)})),"lift",0,D,"regroup",0,function(e,t,a,r){let[n,i]=[Math.cos(r),Math.sin(r)],l=e=>-(e[4]*n+e[6]*i),s=[...e].sort((e,t)=>l(e.spark)-l(t.spark)),f=[...a].sort((e,t)=>l(e)-l(t)),c=Math.max(s.length,f.length),h=(e,t)=>{let o=Math.floor(t*e.length/c);return t&&Math.floor((t-1)*e.length/c)===o?null:e[o]};return Array.from({length:c},(e,a)=>{let[r,n]=[h(s,a),h(f,a)],i=r?.home??n.slice(0,3),l=r?function([e,t,a,r,n,i,l,,,,,s],f){let c=(0,o.clamp)(1.6*f-.6*r),[h,u]=[c*c*(3-2*c),(0,o.smooth)(.12,1,c)],m=.32*Math.sin(c*Math.PI);return[(0,o.mix)(e,n,u)+Math.sin(40*s+5*c)*m,(0,o.mix)(t,i,h)+.5*Math.cos(70*s+4*c)*m,(0,o.mix)(a,l,u)+Math.cos(55*s+5*c)*m]}(r.spark,t):i,[u,m]=n?[n.slice(4,7),n[7]]:[i,.012],d=(n??r.spark)[11];return{spark:[...l,7.3*d%1*.7+a/c*.3,...u,m,...z,d],home:i}})}],24979),e.s(["createTags",0,U],25898);let q=Math.PI/180,V={"Fort Collins":{turn:0,back:8.2,climb:0},Boulder:{turn:42,back:7.6,climb:1.5},Denver:{turn:-4,back:6.6,climb:.7},Lakewood:{turn:54,back:7,climb:.35},Aurora:{turn:-54,back:7.4,climb:.6},"Colorado Springs":{turn:3,back:8.4,climb:2.2}};async function X(e,r,n){let i=e.querySelector(".fly-stage"),l=i.querySelector("canvas"),f=[...e.querySelectorAll("[data-stop]")],c=e.querySelector(".fly-top"),h=[c,...e.querySelectorAll(".fly-words")],u=U(i),[m,d]=[".fly-mile",".fly-up"].map(e=>i.querySelector(e)),p=i.querySelector(".fly-where"),g=(0,o.isCalm)(),v=r.length,x=await I(l,n);if(!x||!e.isConnected)return x?.remove(),e.isConnected&&n(),null;let y=(0,t.createPace)(x,l),[w,M]=[1,1],b=!1,A=0,E={left:0,top:0,width:1,height:1},R=[],T=[];function S(){[w,M]=[i.clientWidth,i.clientHeight],b=(0,o.isStacked)(),A=parseFloat(getComputedStyle(h[1]).top)||0;let{left:t,width:a}=c.getBoundingClientRect(),n=parseFloat(getComputedStyle(document.documentElement).fontSize),l=parseFloat(getComputedStyle(e).getPropertyValue("--header"))*n,f=b?t:Math.max(.375*w,h[1].getBoundingClientRect().right+24);for(let[o,r]of Object.entries(E=b?{left:f,top:l+.018*M,width:a,height:.158*M}:{left:f,top:l+.05*M,width:w-t-f,height:.31*M}))e.style.setProperty(`--name-${o}`,`${r.toFixed(1)}px`);for(let t of(R=Array.from({length:v+1},(t,o)=>(function(t){let o=b?.52:.46,a=4*q,n=(a,r)=>{let n;return Math.max(-.6,Math.min(r,1-(n=t?h[t].getBoundingClientRect().top-A:e.getBoundingClientRect().top,(h[t].querySelector("a:last-of-type:not(h3 a)").getBoundingClientRect().bottom-n+(t?-.03:.045)*M)/M*2)))-Math.tan(a)/o};if(!t)return b?{x:-1.5,up:2.3,z:-9.5,turn:+q,tip:7*q,roll:0,open:o,shift:[0,n(7*q,-.06)]}:{x:-.5,up:2.4,z:-9.5,turn:0,tip:7*q,roll:0,open:o,shift:[.1,n(7*q,0)]};let{turn:i,back:l}=V[r[t-1].name],[f,c]=s[r[t-1].name];return{x:f+Math.sin(i*q)*l,up:1,z:c-Math.cos(i*q)*l,turn:i*q,tip:a,roll:0,open:o,shift:[.24*!b,n(a,b?.03:.08)]}})(o)),T))t?.drop();T=r.map(()=>null),u.measure()}let _=-1,C=null,P=3,k=3.5,z={x:0,y:0},F=()=>(0,a.along)(f.map((t,o)=>o?t.getBoundingClientRect().top-A:e.getBoundingClientRect().top)),$=e=>{let t=_-1-e;return g?+(.5>Math.abs(t)):t<0?(0,o.smooth)(e?-.34:-.5,-.03,t):1-(0,o.smooth)(.3,.6,t)},B=(0,o.addMover)((t,a)=>{let l,c,A,S,B,I,L,U=e.getBoundingClientRect();if(U.bottom<-40||U.top>innerHeight+40)return!1;let X=g?Math.round(F()):F(),O=Math.abs(X-_)>4e-4;_=g||_<0||!O?X:(0,o.mix)(_,X,(0,o.ease)(t,5));let[H,N]=!g&&(0,o.hasMouse)()?[o.pointer.x,o.pointer.y]:[0,0];z.x=(0,o.mix)(z.x,H,(0,o.ease)(t,3)),z.y=(0,o.mix)(z.y,N,(0,o.ease)(t,3));let W=Math.abs(z.x-H)+Math.abs(z.y-N)>.004,Y=!g&&null!==C&&a-C<4620;k=O||Y?3.5:Math.max(0,k-t),g||(P+=t*(0,o.smooth)(0,1,k/3.5));let G=b?.03:.16;f.forEach((e,t)=>e.toggleAttribute("data-here",_-t>-G&&_-t<(t?.42:.29))),y.refit(),l=function(){let e=(0,o.clamp)(Math.floor(_),0,v-1),t=e?(0,o.smooth)(.34,.96,_-e):(0,o.smooth)(0,.92,_),[a,n]=[R[e],R[e+1]],i={...a};for(let e of["x","up","z","turn","tip","open"])i[e]=(0,o.mix)(a[e],n[e],t);i.shift=[(0,o.mix)(a.shift[0],n.shift[0],t),(0,o.mix)(a.shift[1],n.shift[1],t)];let{climb:l}=V[r[e].name],s=Math.sin(t*Math.PI);return i.up+=l*s*s,i.tip+=l*s*2.4*q,i.roll=(0,o.clamp)((n.turn-a.turn)*.16,-.16,.16)*s*s,i}(),c=function(){if(g)return 400;if(null===C)return -40;let e=(performance.now()-C)/1e3/2.8;return e>1.6?400:-14+160*(0,o.clamp)(e)**1.7+120*Math.max(0,e-1)}(),S=[(A=Math.round(_)-1)-1,A,A+1].flatMap(e=>{if(!r[e])return[];let t=$(e);if(.62>Math.abs(_-1-e)){let{name:t}=r[e];T[e]??=x.group(D(t,s[t],E,R[e+1],[w,M],b?"left":"center"))}return t>0&&T[e]?[{lights:T[e],gone:t}]:[]}),B=(0,o.clamp)(Math.floor(_),0,v-1),I=[r[0].mile+12,...r.map(({mile:e})=>e)],L=Math.round((0,o.mix)(I[B],I[B+1],B?(0,o.smooth)(.34,.96,_-B):(0,o.smooth)(0,.92,_))),m.textContent=`I-25, mile ${L}`,d.textContent=`${(10*Math.round(5280*l.up/10)).toLocaleString("en-US")} feet up`,l.turn+=2.2*z.x*q,l.x-=.12*z.x*Math.cos(l.turn),l.tip+=.8*z.y*q,l.shift[1]-=(Math.tan(l.tip)-Math.tan(l.tip-.8*z.y*q))/l.open*.4,x.draw(l,{on:c,driven:P,names:S}),function(e,t){let o=Math.round(_),a=[];if(_<.6||$(o-1)>.2){let{left:e,top:t,width:r,height:n}=h[o].getBoundingClientRect(),l=i.getBoundingClientRect();a.push({left:e-l.left,top:t-l.top,width:r,height:n})}o&&$(o-1)>.1&&a.push(E);let{offsetLeft:n,offsetTop:l,offsetWidth:s,offsetHeight:f}=p;s&&a.push({left:n,top:l,width:s,height:f});let c=r.filter((e,t)=>$(t)>.04).map(e=>e.name);u.place(e,[w,M],{on:t,taken:a,without:c})}(l,c);let j=O||W||Y||!g&&k>0;return y.felt(a,j)||n(),j}),L=({target:e})=>{e.matches(":focus-visible")&&e.closest(".fly-stop")?.scrollIntoView({behavior:g?"instant":"smooth"})};e.addEventListener("focusin",L);let X=new ResizeObserver(()=>{S(),y.fit(),(0,o.wake)()}),O=getComputedStyle(document.documentElement).getPropertyValue("--font-text").split(",")[0];return await document.fonts.load(`650 100px ${O}`).catch(()=>{}),S(),y.fit(),X.observe(i),(0,o.followPointer)(),C=performance.now(),e.dataset.running="",(0,o.wake)(),{remove(){for(let t of(B(),e.removeEventListener("focusin",L),X.disconnect(),x.remove(),delete e.dataset.running,f))t.removeAttribute("data-here")}}}e.s(["approaches",0,V,"runFlight",0,X],84892)},72058,e=>{"use strict";let t=`#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, .9999, 1.);
}`,o=`
/* The site's charcoal, so the room has no edges. */
const vec3 INK = vec3(27., 28., 31.) / 255.;

/* A different value for each pixel, without a pattern anyone can see. */
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;async function a(e,t){let o=e.getExtension("KHR_parallel_shader_compile"),a=t.map(t=>{let o=e.createProgram();return t.forEach((t,a)=>{let r=e.createShader(a?e.FRAGMENT_SHADER:e.VERTEX_SHADER);e.shaderSource(r,t),e.compileShader(r),e.attachShader(o,r)}),e.linkProgram(o),o}),r=()=>o&&!e.isContextLost()&&a.some(t=>!e.getProgramParameter(t,o.COMPLETION_STATUS_KHR));do await new Promise(e=>setTimeout(e,20));while(r())let n=[];for(let t of a){if(!e.getProgramParameter(t,e.LINK_STATUS))return null;let o={},a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<a;r++){let{name:a}=e.getActiveUniform(t,r);o[a.replace(/\[0\]$/,"")]=e.getUniformLocation(t,a)}n.push({program:t,at:o})}return n}e.s(["fit",0,function(e,t,o,a){let[r,n]=[Math.round(t*a),Math.round(o*a)];(e.width!==r||e.height!==n)&&Object.assign(e,{width:r,height:n})},"lens",0,function({x:e,y:t,z:o,turn:a,open:r,shift:[n,i]},l){let[s,f]=[Math.cos(a),Math.sin(a)],[c,h]=[r*l,r],[u,m]=[1.0012507817385865,.10006253908692933],d=f*e+s*o;return{matrix:[s/c-f*n,-f*i,-f*u,-f,0,1/h,0,0,-f/c-s*n,-s*i,-s*u,-s,-(s*e-f*o)/c+d*n,-t/h+d*i,d*u-m,d],across:[s*c,0,-f*c],above:[0,h,0],ahead:[-f-s*c*n,-h*i,-s+f*c*n]}},"pictures",0,function(e){let t=e.getExtension("EXT_texture_filter_anisotropic"),o=t?Math.min(8,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0,a=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return a.canvas.width=a.canvas.height=1,a.imageSmoothingQuality="high",{longest:e.getParameter(e.MAX_TEXTURE_SIZE),hold(r){let n=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGB8,e.RGB,e.UNSIGNED_BYTE,r),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,o),a.drawImage(r,0,0,r.width,Math.min(r.height,r.width),0,0,1,1);let[i,l,s]=a.getImageData(0,0,1,1).data;return{texture:n,glow:[i/255,l/255,s/255]}},drop:t=>t&&e.deleteTexture(t.texture)}},"prepare",0,a,"roomVertex",0,t,"shared",0,o])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,o){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),r=a,n=0,i=!1,l=0,s=0,f=!1,c=[],h=160,u=!1,m=()=>{u=!1,e.resize(o.clientWidth,o.clientHeight,a)},d=e=>{a=e,u=!0};return{fit:m,refit:()=>u&&m(),felt(e,o){let u=e-n,m=!i;if(n=e,i=o,f||m)return!0;if(h>0)return h-=u,!0;c.push(u);let p=c.reduce((e,t)=>e+t,0);if(c.length<12&&(c.length<3||p<800))return!0;let g=c.sort((e,t)=>e-t)[c.length>>1];return(c=[],g<24)?(s=0,!0):!(l||s++)||(l&&g>.85*l?(f=!0,!(g>70)&&(d(r),!0)):a<=.8?(f=!0,g<=70):(l=g,r=a,d(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/g),.3,.88))),h=30,!0))}}}])},51367,e=>{"use strict";function t(e){let t=e>>>0;return()=>{let e=Math.imul((t=t+0x6d2b79f5|0)^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/0x100000000}}function o(e){let t=document.createElement("canvas");t.width=t.height=32;let o=t.getContext("2d"),a=o.createRadialGradient(16,16,0,16,16,16);return a.addColorStop(0,`rgb(${e})`),a.addColorStop(.18,`rgb(${e} / 0.75)`),a.addColorStop(.45,`rgb(${e} / 0.16)`),a.addColorStop(1,`rgb(${e} / 0)`),o.fillStyle=a,o.fillRect(0,0,32,32),t}e.s(["dice",0,t,"drawTown",0,function(e,a,r){let n=e.getContext("2d");if(!n)return;let i=e.width,l=i/a,s=o("255 196 132"),f=o("236 240 255");n.clearRect(0,0,i,i),n.globalCompositeOperation="lighter",n.strokeStyle="rgb(150 162 200 / 0.13)";for(let e=0;e<=4*a;e++){let t=e/4*l;n.lineWidth=e%4==2?i/420:i/1100,n.beginPath(),n.moveTo(t,0),n.lineTo(t,i),n.moveTo(0,t),n.lineTo(i,t),n.stroke()}!function(e,{far:o,seed:a,thin:r=1}){let n,i,l=t(a),s=(n=new Map,i=(e,t)=>{let o=`${e},${t}`;return n.has(o)||n.set(o,l()),n.get(o)},(e,t)=>{let[o,a]=[Math.floor(e),Math.floor(t)],[r,n]=[e-o,t-a].map(e=>e*e*(3-2*e));return(i(o,a)*(1-r)+i(o+1,a)*r)*(1-n)+(i(o,a+1)*(1-r)+i(o+1,a+1)*r)*n}),f=(t,a,n,i,f)=>{for(let c of[!0,!1])for(let h=-o;h<o;h+=a*r){let r=h+(l()-.5)*a*.5,u=t+(l()-.5)*.012,[m,d]=c?[r,u]:[u,r],p=Math.hypot(m,d)/o;if(p>1)continue;let g=s(1.3*m+40,1.3*d+40)*(1.15-p*p*p);l()>i*g*1.75||e(m,d,n*(.55+.45*l())*(1.1-.5*p),f*(.7+.3*l()))}};for(let e=-Math.ceil(8*o);e<=8*o;e++){let t=e/8;e%8==0?f(t,.034,1,1.5,.75):e%4==0?f(t,.055,.7,1,.85):f(t,.085,.34,.75,1)}}((e,t,o,a)=>{let r=i*(.0035+.0085*o);n.globalAlpha=Math.min(1,1.15*o),n.drawImage(a>.72?s:f,i/2+(e+0)*l-r/2,i/2+t*l-r/2,r,r)},{far:.56*a,seed:r}),n.globalAlpha=1;let c=new Path2D(`M${.4*i} ${-(.02*i)}C${.38*i} ${.26*i} ${.6*i} ${.36*i} ${.57*i} ${.6*i}S${.43*i} ${.84*i} ${.45*i} ${1.02*i}`);for(let[e,t]of[[.03,"rgb(43 80 255 / 0.18)"],[.014,"rgb(60 95 255 / 0.55)"],[.004,"rgb(200 212 255 / 0.9)"]])n.lineWidth=i*e,n.strokeStyle=t,n.stroke(c)}])},42295,e=>{"use strict";let t=new Set,o=!1,a=0;function r(e){let n=h((e-a)/1e3,0,.05);a=e;let i=!1;for(let o of t)i=o(n,e)||i;i?requestAnimationFrame(r):o=!1}function n(){o||(o=!0,a=performance.now(),requestAnimationFrame(r))}let i=!1,l={x:0,y:0,held:!1},s=!1,f=()=>matchMedia("(max-width: 53.75rem)").matches,c=()=>matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches,h=(e,t=0,o=1)=>Math.min(o,Math.max(t,e));e.s(["addMover",0,function(e){return t.add(e),i||(i=!0,addEventListener("scroll",n,{passive:!0}),addEventListener("resize",n)),n(),()=>void t.delete(e)},"clamp",0,h,"ease",0,(e,t)=>1-Math.exp(-e*t),"followPointer",0,function(){if(s)return;s=!0;let e=e=>{l.x=e.clientX/window.innerWidth*2-1,l.y=e.clientY/window.innerHeight*2-1,n()},t={passive:!0};for(let o of(addEventListener("pointermove",t=>("touch"!==t.pointerType||l.held)&&e(t),t),addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(l.held=!0,e(t))},t),["pointerup","pointercancel"]))addEventListener(o,e=>{"touch"===e.pointerType&&(Object.assign(l,{x:0,y:0,held:!1}),n())},t)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSideways",0,c,"isSmall",0,f,"isStacked",0,()=>f()&&!c(),"mix",0,(e,t,o)=>e+(t-e)*o,"pointer",0,l,"smooth",0,(e,t,o)=>{let a=h((o-e)/(t-e));return a*a*(3-2*a)},"wake",0,n])},38569,e=>{"use strict";var t=e.i(42295);let o=e=>`${e.toFixed(1)}px`,a=e=>`${e.toFixed(2)}deg`;e.s(["along",0,function(e){let o=e.findLastIndex(e=>e<=0);return o<0?0:o===e.length-1?o:o+(0,t.clamp)(-e[o]/(e[o+1]-e[o]))},"between",0,function(e,o){let a=(0,t.clamp)(Math.floor(o),0,e.length-2),[r,n]=[e[a],e[a+1]],i=(0,t.smooth)(.12,.88,o-a),l=r.map((e,o)=>(0,t.mix)(e,n[o],i));return r[7]!==n[7]&&(l[7]=n[7]?(0,t.smooth)(.12,.42,o-a):1-(0,t.smooth)(.5,.86,o-a)),l},"readingLine",0,function(e){let{left:o,bottom:a}=e.getBoundingClientRect(),r=o>.2*innerWidth;return{beside:r,line:r?innerHeight/2:(0,t.mix)(Math.max(0,a),innerHeight,.5)}},"stance",0,([e,t,r,n,i,l,s],f)=>`translate(-50%, -50%) translate3d(${o(e*f)}, ${o(t*f)}, ${o(r*f)}) rotateX(${a(n)}) rotateY(${a(i)}) rotateZ(${a(l)}) scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, ${s.toFixed(4)})`])}]);