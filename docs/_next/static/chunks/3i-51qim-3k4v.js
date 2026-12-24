(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,70663,e=>{"use strict";let t={powerPreference:"high-performance",failIfMajorPerformanceCaveat:!0},i="swiftshader|llvmpipe|softpipe|software|basic render",a=!1;e.s(["chipCheck",0,(e,a)=>`{
let me=document.currentScript,no=1;
try{let gl=me.previousElementSibling.getContext("webgl2",${JSON.stringify({...a,...t})}),name,info;
if(gl){name=gl.getParameter(gl.RENDERER);
if(name=="WebKit WebGL"&&(info=gl.getExtension("WEBGL_debug_renderer_info")))name=gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
no=/${i}/i.test(name);
if(no)gl.getExtension("WEBGL_lose_context").loseContext()}}catch{}
if(no)me.closest("${e}").dataset.flat=""}`,"isPlain",0,function(e){return(a||=""===e.dataset.flat)&&(e.dataset.flat=""),a},"points",0,{alpha:!1,antialias:!1},"solid",0,{alpha:!1,antialias:!0},"startChip",0,function(e,o){let r=e.getContext("webgl2",{...o,...t});if(r){let e=String(r.getParameter(r.RENDERER)),t="WebKit WebGL"===e&&r.getExtension("WEBGL_debug_renderer_info");if(t&&(e=String(r.getParameter(t.UNMASKED_RENDERER_WEBGL))),!RegExp(i,"i").test(e))return r;r.getExtension("WEBGL_lose_context")?.loseContext()}return a=!0,null}])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,i){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),o=a,r=0,n=!1,s=0,l=0,h=!1,c=[],m=160,f=!1,p=()=>{f=!1,e.resize(i.clientWidth,i.clientHeight,a)},u=e=>{a=e,f=!0};return{fit:p,refit:()=>f&&p(),felt(e,i){let f=e-r,p=!n;if(r=e,n=i,h||p)return!0;if(m>0)return m-=f,!0;c.push(f);let d=c.reduce((e,t)=>e+t,0);if(c.length<12&&(c.length<3||d<800))return!0;let g=c.sort((e,t)=>e-t)[c.length>>1];return(c=[],g<24)?(l=0,!0):!(s||l++)||(s&&g>.85*s?(h=!0,!(g>70)&&(u(o),!0)):a<=.8?(h=!0,g<=70):(s=g,o=a,u(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/g),.3,.88))),m=30,!0))}}}])},27522,e=>{"use strict";function t(e,t,i){let a=Math.max(t,i),o=new Float64Array(a),r=new Int32Array(a),n=new Float64Array(a+1),s=(t,i,a)=>{for(let r=0;r<a;r++)o[r]=e[t+r*i];r[0]=0,n[0]=-1e20,n[1]=1e20;for(let e=1,t=0;e<a;e++){let i;do{let a=r[t];i=(o[e]-o[a]+e*e-a*a)/(e-a)/2}while(i<=n[t]&&--t>-1)r[++t]=e,n[t]=i,n[t+1]=1e20}for(let s=0,l=0;s<a;s++){for(;n[l+1]<s;)l++;let a=r[l];e[t+s*i]=o[a]+(s-a)*(s-a)}};for(let e=0;e<t;e++)s(e,t,i);for(let e=0;e<i;e++)s(e*t,1,t)}e.s(["solve",0,function({mask:e,W:i,H:a,k:o}){let r=i*a,n=new Float64Array(r),s=new Float64Array(r);for(let t=0;t<r;t++){let i=e[t],a=.5-i;n[t]=0===i?1e12:a>0?a*a:0,s[t]=1===i?1e12:a<0?a*a:0}t(n,i,a),t(s,i,a);let l=function(e,t,i){let a=[[e,t,i]];for(;;){let[e,t,i]=a[a.length-1];if(t<=48||i<=16)break;let o=t>>1,r=i>>1,n=new Float32Array(o*r);for(let i=0;i<r;i++)for(let a=0;a<o;a++){let r=2*i*t+2*a;n[i*o+a]=(e[r]+e[r+1]+e[r+t]+e[r+t+1])/4}a.push([n,o,r])}let o=new Float32Array(0),r=0,n=0;for(let e=a.length-1;e>=0;e--){let[t,i,s]=a[e],l=new Float32Array(i*s);if(r)for(let e=0;e<s;e++){let t=Math.min(n-1.001,Math.max(0,(e-.5)/2)),a=0|t,s=t-a;for(let t=0;t<i;t++){let n=Math.min(r-1.001,Math.max(0,(t-.5)/2)),h=0|n,c=n-h,m=a*r+h,f=o[m]*(1-c)+o[m+1]*c,p=o[m+r]*(1-c)+o[m+r+1]*c;l[e*i+t]=4*(f*(1-s)+p*s)}}let h=e===a.length-1?80:0===e?12:24,c=0===e?1.45:1.7;for(let e=0;e<h;e++)for(let a=1;a<s-1;a++)for(let o=1+(a+e&1),r=a*i+o;o<i-1;o+=2,r+=2){let e=t[r];if(e<.02){l[r]=0;continue}let a=(l[r-1]+l[r+1]+l[r-i]+l[r+i]+4)/(4+6*(1-e)/e);l[r]+=(a-l[r])*c,l[r]<0&&(l[r]=0)}o=l,r=i,n=s}return o}(e,i,a),{soft:h,w:c,h:m}=function(e,t,i,a){let o=Math.ceil(t/6),r=Math.ceil(i/6),n=Math.max(1,Math.round(.085*a/6)),s=new Float32Array(o*r);for(let a=0;a<i;a++)for(let i=0;i<t;i++)s[(a/6|0)*o+(i/6|0)]+=e[a*t+i]/36;for(let e=0;e<6;e++){let t=e%2==0,i=new Float32Array(o*r);for(let e=0;e<r;e++)for(let a=0;a<o;a++){let l=0;for(let i=-n;i<=n;i++){let n=t?a+i:a,h=t?e:e+i;n>=0&&h>=0&&n<o&&h<r&&(l+=s[h*o+n])}i[e*o+a]=l/(2*n+1)}s=i}return{soft:s,w:o,h:r}}(e,i,a,o),f=new Float32Array(4*r);for(let e=0;e<a;e++){let t=Math.min(m-1.001,Math.max(0,e/6-.5)),a=0|t,r=t-a;for(let t=0;t<i;t++){let m=e*i+t,p=Math.min(c-1.001,Math.max(0,t/6-.5)),u=0|p,d=p-u,g=a*c+u,v=h[g]*(1-d)+h[g+1]*d,x=h[g+c]*(1-d)+h[g+c+1]*d;f[4*m]=(Math.sqrt(s[m])-Math.sqrt(n[m]))/o,f[4*m+1]=l[m]/(o*o),f[4*m+2]=v*(1-r)+x*r}}return f}])},77389,e=>{e.q("/_next/static/media/shape.worker.18gye6n-cqynk.ts")},91342,e=>{"use strict";var t=e.i(42295),i=e.i(73617),a=e.i(71582);e.s(["stand",0,function(e,o={}){let{dark:r=!1,tip:n=10,letters:s,words:l,floor:h,thick:c,left:m=!1,rings:f=!1}=o,[p,u]=e.querySelectorAll("canvas"),d=null,g=null,v="",x="",w=1,y=0,b=0,E=0,T=0,k=[0,0],_={x:0,y:0},M=12*!!r,R=M,A=(0,t.isCalm)(),z=f?0:-1e9;function q(a,[o,r]){let n=parseFloat(getComputedStyle(e).paddingLeft),c=n?o-2*n:o*((0,t.isSmall)()?.88:.86);if(s){let e=[Math.max(...[...s].map(e=>(0,i.sizeOf)([e]).W)),1];return{lines:[a],unit:Math.min(.8*o/e[0],.74*r),how:{room:e,most:1e3}}}if(l){let e=e=>Math.min(c/(0,i.sizeOf)([e]).W,r*(h?.84*h:.7)),n=l.map(e),s=Math.min(...n),m=[c/s,Math.max(...n)/s];return{lines:[a],unit:s,how:{room:m,scale:e(a)/s,most:(0,t.clamp)(1.3*o,700,1300)}}}return{...(0,i.linesFor)(a,c,r*(m?.8:.7)),how:{most:m?1300:1e3,left:m}}}let P=()=>e.removeAttribute("data-drawn");async function L(o,n=!0){v=o;let[s,h]=k=[e.clientWidth,e.clientHeight];if(!s||!h||!await (0,i.fontReady)(o)||!(d??=(0,i.createGlass)(p,c?{gone:P,thick:c}:{gone:P})))return;g??=(0,a.createPace)(d,p),d.dark=+!!r;let{lines:f,how:u,...E}=q(o,k);await d.say(f,{...u,flow:n&&!A&&!!x})&&(x=o,w=E.unit,y=m?k[0]/2-parseFloat(getComputedStyle(e).paddingLeft)-(0,i.sizeOf)(f).W*w/2:0,b=(u.room?.[1]??0)/2*w,g.fit(),T=performance.now()+3e3,(0,t.wake)(),l&&l.length<5&&d.keep(l.map(e=>q(e,k))))}(0,t.followPointer)();let U=(0,t.addMover)((i,a)=>{if(!d?.ready||!g)return!1;let o=e.getBoundingClientRect();if(o.bottom<-40||o.top>innerHeight+40)return!1;let s=!A&&((0,t.hasMouse)()||t.pointer.held),l=(o.top+o.height/2-innerHeight/2)/innerHeight,c=s?t.pointer.x:0,m=s?t.pointer.y:(0,t.clamp)(l,-.6,.6)*(1.4*!A);_.x=(0,t.mix)(_.x,c,(0,t.ease)(i,5)),_.y=(0,t.mix)(_.y,m,(0,t.ease)(i,5));let f=o.top<.8*innerHeight||E>.5?1:.02;E=A?1:.002>Math.abs(f-E)?f:(0,t.mix)(E,f,(0,t.ease)(i,3.4)),R=A||.02>Math.abs(M-R)?M:(0,t.mix)(R,M,(0,t.ease)(i,3.6));let v=Math.abs(_.x-c)+Math.abs(_.y-m)>.002;!z&&E>.9&&(z=a+350);let x=A?1.3:(a-z)/1e3,k=z>0&&x<1.3,q=k&&x>0?Math.sin(118*x)*Math.max(0,1-x%.62/.46):0,P=v||E!==f||R!==M||d.changing||k;P&&(T=a+3e3);let L=T>a&&!A;d.eye=1500,d.rise=E,d.light=[.9*_.x-.1+.16*q,.7*_.y],d.sheet=new DOMMatrix().translate(0,0,-(d.thick*E+.1)*w),d.matrix=new DOMMatrix().translate(-y,h?e.clientHeight*(h-.5)-b:r?0:-(.045*e.clientHeight),0).rotate(-_.y*n,_.x*n*1.5+R,.9*q).scale(w,w,w),g.fit(),d.draw(L?i:0),function(){if(!u||!h)return;let e=u.getContext("2d"),t=Math.min(1,460/p.width),i=p.height*h,a=p.height-i,[o,r]=[Math.round(p.width*t),Math.round(a*t)];(u.width!==o||u.height!==r)&&([u.width,u.height]=[o,r]),e.setTransform(1,0,0,-1,0,r),e.globalCompositeOperation="copy",e.drawImage(p,0,i-a,p.width,a,0,0,o,r)}(),e.dataset.drawn="";let U=P||L;return g.felt(a,U)||d.giveUp(),U}),D=new ResizeObserver(()=>{!v||e.clientWidth===k[0]&&2>Math.abs(e.clientHeight-k[1])||L(v,!1)});D.observe(e);let S=f?e.closest("a"):null,F=()=>{!z||performance.now()-z<1300||(z=performance.now(),(0,t.wake)())};return S?.addEventListener("pointerenter",F),S?.addEventListener("focus",F),{say:L,face(e){M=e,x||(R=e),(0,t.wake)()},remove(){U(),D.disconnect(),S?.removeEventListener("pointerenter",F),S?.removeEventListener("focus",F),d?.remove(),d=null,P()}}}])},42295,e=>{"use strict";let t=new Set,i=!1,a=0;function o(e){let r=m((e-a)/1e3,0,.05);a=e;let n=!1;for(let i of t)n=i(r,e)||n;n?requestAnimationFrame(o):i=!1}function r(){i||(i=!0,a=performance.now(),requestAnimationFrame(o))}let n=!1,s={x:0,y:0,held:!1},l=!1,h=()=>matchMedia("(max-width: 53.75rem)").matches,c=()=>matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches,m=(e,t=0,i=1)=>Math.min(i,Math.max(t,e));e.s(["addMover",0,function(e){return t.add(e),n||(n=!0,addEventListener("scroll",r,{passive:!0}),addEventListener("resize",r)),r(),()=>void t.delete(e)},"clamp",0,m,"ease",0,(e,t)=>1-Math.exp(-e*t),"followPointer",0,function(){if(l)return;l=!0;let e=e=>{s.x=e.clientX/window.innerWidth*2-1,s.y=e.clientY/window.innerHeight*2-1,r()},t={passive:!0};for(let i of(addEventListener("pointermove",t=>("touch"!==t.pointerType||s.held)&&e(t),t),addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(s.held=!0,e(t))},t),["pointerup","pointercancel"]))addEventListener(i,e=>{"touch"===e.pointerType&&(Object.assign(s,{x:0,y:0,held:!1}),r())},t)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSideways",0,c,"isSmall",0,h,"isStacked",0,()=>h()&&!c(),"mix",0,(e,t,i)=>e+(t-e)*i,"pointer",0,s,"smooth",0,(e,t,i)=>{let a=m((i-e)/(t-e));return a*a*(3-2*a)},"wake",0,r])},10914,e=>{"use strict";e.s(["default",0,function(t,i){return(a,o)=>(function(t,i,a,o){let r="SharedWorker"===t.name,n=e.b,s=[a.map(t=>e.h("string"==typeof t?t:t.path,n)).reverse(),e.X,n],l=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let e=0;e<l.length;e++)s.push(globalThis[l[e]]);let h=new URL(e.h(i,n),location.origin),c=JSON.stringify(s);return r?h.searchParams.set("params",c):h.hash="#params="+encodeURIComponent(c),new t(h,o?{...o,type:void 0}:void 0)})(a,t,i,o)}])},51052,e=>{e.v(e.r(10914).default("static/chunks/turbopack-worker-2ru9m5gbh1na6.js",["static/chunks/3wj0kw1xt_t4j.js","static/chunks/turbopack-0xowq5j4l50qv.js"]))},73617,8990,e=>{"use strict";let t,i;var a=e.i(70663);let o=`#version 300 es
in vec2 p; out vec2 uv; void main() { uv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,r=`#version 300 es
precision highp float;
in vec2 uv; out vec4 color;
uniform mat4 back;               // from the page's space into the letters' own, where 1 is the height of a capital
uniform mat3 turn;               // and directions from the letters back out into the room
uniform vec2 view;               // canvas size on the page
uniform float eye;               // how far away the viewer is
uniform sampler2D a, b;          // the shapes, before and after a change of word
uniform float change; uniform vec2 size, reach; uniform float texel, px;
uniform float thick, bevel, rise, time, dark, shadow, clear_; // clear_: below this line on the sheet there are words, so the shadow is gone by then
uniform vec2 light; uniform vec3 tint;
uniform ivec4 most;              // how many steps to take. Kept outside the code so drivers don't copy each loop out by hand
uniform mat4 pane, seat; uniform vec2 half_; uniform vec4 floor_; // the sheet below: from the page to it, from it to the letters, its size, and its plane
// For the letters on the about page, which show how they're made: how much is glass yet, how much has its color, how much of the writing on the wall behind shows, and 1 if it's them at all
uniform vec4 making; uniform sampler2D page; uniform mat4 wall; uniform vec2 span; // the writing, from the letters to the wall, and the wall's size
const float ior = 1.47;
float bare = 0.0; // how much of its color this part is still missing

vec3 map(vec2 p) { vec2 t = p / size + 0.5; vec3 m = textureLod(b, t, 0.0).rgb; return change < 1.0 ? mix(textureLod(a, t, 0.0).rgb, m, change) : m; }
float high(float u) { float w = max(u, 0.0) / (bevel * bevel); return thick * thick * rise * rise * w / sqrt(1.0 + w * w); } // squared: round at the edge, flatter on top
vec3 normal(vec3 p) {
  float e = texel * 1.6;
  vec2 g = vec2(high(map(p.xy + vec2(e, 0.0)).g) - high(map(p.xy - vec2(e, 0.0)).g), high(map(p.xy + vec2(0.0, e)).g) - high(map(p.xy - vec2(0.0, e)).g)) / (2.0 * e);
  return normalize(vec3(-g, 2.0 * p.z) + vec3(0.0, 0.0, sign(p.z) * 1e-4));
}
// how the glass changes the light on the sheet it floats over. x: how much is lost. y: how much is gathered into one bright place
vec2 thrown(vec3 x) {
  float gap = clamp(-x.z, 0.02, 3.0); vec2 q = x.xy, fall = vec2(0.46 + light.x * 0.14, 0.70 + light.y * 0.1) * (gap + thick * 0.5); vec3 m = map(q - fall), n = map(q - fall * 0.3);
  float w = 0.03 + gap * 0.22, shade = mix(smoothstep(-w, w, m.r), m.b, clamp(0.3 + gap * 0.8, 0.0, 0.92));
  float lost = shade * mix(0.60, 0.30, clamp(gap * 0.6, 0.0, 1.0)) + smoothstep(-0.06, 0.03, n.r) * 0.26 * smoothstep(0.8, 0.15, gap);
  float e = 0.05 + gap * 0.03; vec2 g = vec2(map(q - fall + vec2(e, 0.0)).b - map(q - fall - vec2(e, 0.0)).b, map(q - fall + vec2(0.0, e)).b - map(q - fall - vec2(0.0, e)).b) / (2.0 * e);
  float gathered = clamp(dot(g, normalize(vec2(-0.46, -0.70))) * 0.34, 0.0, 1.0) * smoothstep(-0.01, 0.05, m.r) * smoothstep(1.6, 0.1, gap);
  return vec2(clamp(lost, 0.0, 0.85), gathered);
}
// slow light moving across the sheet under the glass
float bands(vec2 q) {
  vec2 s = q * 0.8 + light * 0.15;
  s += 0.5 * sin(s.yx * vec2(1.9, 1.5) + vec2(time * 0.19, time * 0.15));
  s += 0.27 * sin(s.yx * vec2(3.4, 3.9) - vec2(time * 0.12, time * 0.17));
  return 0.5 + 0.5 * sin(s.x * 2.3 + s.y * 3.1);
}
vec3 behind(vec2 q) { // the wall, where the lamp falls on it, and what's written there
  vec2 off = q / min(span.x, span.y) - vec2(light.x, light.y) * 0.16; float lit = exp(-dot(off, off) * 9.0) * smoothstep(0.5, 0.36, abs(q.x / span.x));
  return (vec3(0.165, 0.172, 0.205) + vec3(0.15, 0.17, 0.23) * making.z * (1.0 - making.y * 0.6)) * lit + vec3(0.62, 0.68, 0.88) * texture(page, q / span + 0.5).r * lit * making.z;
}
// before it's glass: matte, and lit by the lamp
vec3 plaster(vec3 n) {
  vec3 r = normalize(turn * n), l = normalize(vec3(-0.50 + light.x * 0.9, -0.60 + light.y * 0.6, 0.55));
  float lit = max(dot(r, l), 0.0), back_ = max(dot(r, normalize(vec3(0.85, 0.15, 0.1))), 0.0);
  vec3 c = vec3(0.96, 0.945, 0.915) * (0.10 + 0.95 * lit) + vec3(0.30, 0.40, 0.85) * back_ * 0.35;
  return mix(vec3(0.961, 0.949, 0.922), c, smoothstep(0.03, 0.4, rise));
}
// the room: a wide soft light overhead, a tall narrow one to the side, dark walls that draw the edges
vec3 room(vec3 r) {
  float up = -r.y, x = r.x + 0.10 - light.x * 0.3, top = smoothstep(0.26, 0.34, up + light.y * 0.1) * smoothstep(0.97, 0.90, up) * smoothstep(0.78, 0.70, abs(x));
  float side = smoothstep(0.12, 0.07, abs(r.x - 0.74 - light.x * 0.2)) * smoothstep(-0.62, -0.5, up) * smoothstep(0.22, 0.12, up);
  float low = smoothstep(0.20, 0.06, abs(up + 0.70)) * smoothstep(0.75, 0.45, abs(r.x - 0.1));
  float high_ = smoothstep(-0.7, 0.8, up + r.x * 0.35);
  vec3 walls = mix(mix(vec3(0.02, 0.035, 0.16), vec3(0.20, 0.32, 0.86), high_), mix(vec3(0.02, 0.022, 0.03), vec3(0.17, 0.18, 0.21), high_), bare);
  return walls + vec3(1.0, 0.995, 0.985) * top * 1.7 + vec3(0.92, 0.95, 1.0) * side * 1.3 + mix(vec3(0.45, 0.62, 1.0), vec3(0.42, 0.46, 0.56), bare) * low * 0.9;
}
vec3 under(vec3 x) { // the sheet below, as seen through the glass
  float v = bands(x.xy); vec2 k = thrown(x);
  vec3 day = vec3(0.961, 0.949, 0.922) * mix(0.66, 1.26, v) * (1.0 - k.x * 0.55) + vec3(0.9, 1.35, 1.5) * k.y * 1.5;
  vec3 night = mix(vec3(0.02, 0.05, 0.40), vec3(0.95, 1.15, 1.2), v * v * v) + vec3(0.7, 1.1, 1.3) * k.y;
  if (making.w > 0.0) night = mix(night + behind((wall * vec4(x, 1.0)).xy) * 1.4, behind((wall * vec4(x, 1.0)).xy) * 2.1 + vec3(0.55, 0.58, 0.64) * k.y, bare);
  return mix(day, night, dark);
}
vec3 beyond(vec3 p, vec3 d) {
  vec3 out_ = room(normalize(turn * d));
  float down = dot(floor_.xyz, d); if (down > -0.02) return out_;
  return mix(out_, under(p + d * max(-(dot(floor_.xyz, p) + floor_.w) / down, 0.0)), smoothstep(-0.02, -0.30, down));
}
// from inside the glass to where the ray comes out
float leave(vec3 o, vec3 d) {
  float t = 0.004, was = 0.0;
  for (int i = 0; i < most.y; i++) {
    vec3 p = o + d * t; vec3 m = map(p.xy); float c = sqrt(high(m.g)) - abs(p.z);
    if (m.r <= 0.0 || c <= 0.0) { float lo = was, hi = t; for (int j = 0; j < most.z; j++) { float mid = 0.5 * (lo + hi); vec3 q = o + d * mid; vec3 n = map(q.xy); if (n.r <= 0.0 || q.z * q.z > high(n.g)) hi = mid; else lo = mid; } return lo; }
    was = t; t += clamp(min(c, m.r * 1.6) * 0.8, 0.007, 0.09);
  }
  return t;
}
// One ray. Returns the color it brings back, or nothing. edge says whether this pixel needs a closer look.
vec4 trace(vec3 o, vec3 d, out bool edge) {
  edge = false; bare = 0.0; float solid = 0.0;
  vec3 box = vec3(reach * 0.5, thick * rise + 0.004), t1 = (-box - o) / d, t2 = (box - o) / d, lo = min(t1, t2), hi = max(t1, t2);
  float t = max(max(lo.x, lo.y), max(lo.z, 0.0)), far = min(min(hi.x, hi.y), hi.z), flat_ = length(d.xy) + 1e-4;
  if (t >= far) return vec4(0.0);
  float was = t, near = 1e3; bool hit = false;
  for (int i = 0; i < most.x; i++) {
    vec3 p = o + d * t; vec3 m = map(p.xy); float c, go;
    if (m.r < 0.0) { c = -m.r; go = clamp(c / flat_ * 0.92, 0.004, 0.5); }
    else { c = abs(p.z) - sqrt(high(m.g)); if (c < 0.0) { hit = true; break; } go = clamp(c * 0.72, 0.004, 0.08); }
    near = min(near, c); was = t; t += go; if (t > far) break;
  }
  if (!hit) { edge = near < px * 3.0; return vec4(0.0); }
  float l = was, h = t; for (int j = 0; j < most.z; j++) { float mid = 0.5 * (l + h); vec3 q = o + d * mid; vec3 n = map(q.xy); if (n.r > 0.0 && q.z * q.z < high(n.g)) h = mid; else l = mid; }
  vec3 p = o + d * h, n = normal(p); if (dot(n, d) > -0.02) n = normalize(n - d * (dot(n, d) + 0.03));
  float face = clamp(-dot(n, d), 0.0, 1.0), mirror = 0.045 + 0.955 * pow(1.0 - face, 4.6);
  edge = face < 0.5 || map(p.xy).r < px * 3.0;
  float level = making.y * 1.12 - 0.06; // the color rises like water
  if (making.w > 0.0) { // glass comes across it from the left, with a line of light in front
    vec2 s = p.xy / reach + 0.5; float front = s.x + sin(s.y * 7.0 + time * 0.8) * 0.012 - (making.x * 1.3 - 0.15);
    solid = smoothstep(-0.05, 0.05, front);
    if (solid > 0.996) return vec4(plaster(n), 1.0);
    bare = smoothstep(-0.012, 0.012, 1.0 - s.y - level);
  }
  vec3 seen = room(normalize(turn * reflect(d, n)));
  vec3 e = refract(d, n, 1.0 / ior), q = p, m, g, c = vec3(0.0); float path = 0.0;
  for (int i = 0; i < 2; i++) { // where the light can't get out, it bounces inside once more, which is what makes edges glitter
    float go = leave(q, e); path += go; q += e * go; m = normal(q); g = refract(e, -m, ior);
    if (dot(g, g) > 0.01 || i == 1) break;
    e = reflect(e, m);
  }
  if (dot(g, g) < 0.01) g = reflect(e, -m);
  if (making.w > 0.0) bare = mix(bare, smoothstep(-0.03, 0.03, 0.5 - q.y / reach.y - level), 0.5);
  for (int i = 0; i < 3; i++) { // red, green and blue each bend by their own amount
    vec3 r = refract(e, -m, ior + (float(i) - 1.0) * 0.04);
    c += beyond(q, normalize(dot(r, r) > 0.01 ? r : g)) * vec3(i == 0, i == 1, i == 2);
  }
  c = c * exp(-mix(tint, vec3(0.30, 0.16, 0.14), bare) * path) + vec3(0.015, 0.05, 0.30) * (1.0 - exp(-path * 3.0)) * (1.0 - bare); // thick glass keeps the blue, and glows a little
  c = min(mix(c, seen, clamp(mirror + 0.10 * smoothstep(0.9, 0.5, face), 0.0, 1.0)), 1.0);
  if (making.w > 0.0) {
    float top = 0.5 - p.y / reach.y - level;
    c += vec3(0.45, 0.60, 1.0) * exp(-abs(top) * 70.0) * smoothstep(0.0, 0.06, making.y) * smoothstep(1.0, 0.94, making.y) * 0.8;
    c = mix(c, plaster(n), solid) + vec3(0.50, 0.62, 1.0) * 4.0 * solid * (1.0 - solid) * 0.9;
  }
  return vec4(min(c, 1.0), 1.0);
}
vec3 aim(vec2 at, vec3 o) { return normalize((back * vec4(at, 0.0, 1.0)).xyz - o); }
void main() {
  vec2 at = (uv - 0.5) * view, dot_ = fwidth(at);
  vec3 o = (back * vec4(0.0, 0.0, eye, 1.0)).xyz, d = aim(at, o);
  vec3 po = (pane * vec4(0.0, 0.0, eye, 1.0)).xyz, pd = (pane * vec4(at, 0.0, 1.0)).xyz - po; vec4 below = vec4(0.0);
  vec2 q = po.xy + pd.xy * (po.z / max(-pd.z, 1e-3)), s = fwidth(q) + 1e-3; float inside = smoothstep(0.0, 1.5, min((half_.x - abs(q.x)) / s.x, (half_.y - abs(q.y)) / s.y));
  if (pd.z < -1e-3 && shadow > 0.0 && inside > 0.0) {
    vec3 x = (seat * vec4(q, 0.0, 1.0)).xyz; vec2 k = any(greaterThan(abs(x.xy + vec2(0.23, 0.35) * x.z), size * 0.5 + 0.35)) ? vec2(0.0) : thrown(x); // nothing falls this far out
    float amount = clamp(k.x, 0.0, 1.0) * rise * (1.0 - dark), shine = clamp(k.y * 1.7, 0.0, 1.0) * rise * (1.0 - dark);
    below = vec4(mix(vec3(0.12, 0.19, 0.62), vec3(0.26, 0.42, 1.0), smoothstep(0.1, 0.6, k.x)) * amount, amount);
    below = mix(below, vec4(0.62, 0.80, 1.0, 1.0), shine * 0.85);
    float glow = map(x.xy).b; below += vec4(vec3(0.09, 0.22, 1.0) * glow * 0.6 + vec3(0.3, 0.5, 1.0) * k.y, glow * 0.15) * dark * rise * making.y;
    if (making.w > 0.0) below += vec4(behind(q) * (1.0 - clamp(k.x * 1.15, 0.0, 0.9) * rise) + vec3(0.42, 0.45, 0.52) * k.y * rise * making.x * (1.0 - making.y), 0.0);
    below *= inside * shadow * smoothstep(clear_, clear_ - 64.0, q.y);
  }
  // one look at the middle of each pixel, and four more around it where there is an edge to smooth
  vec4 c = vec4(0.0); int looks = 1; vec2 off = vec2(0.0);
  for (int i = 0; i < most.w; i++) {
    if (i >= looks) break;
    bool edge; c += trace(o, i == 0 ? d : aim(at + dot_ * off, o), edge);
    if (i == 0 && edge) looks = most.w;
    off = i == 0 ? vec2(0.375, 0.125) : vec2(-off.y, off.x);
  }
  c /= float(looks);
  color = below * (1.0 - c.a) + c;
}`;e.s(["fragment",0,r,"vertex",0,o],8990);var n=e.i(27522);let s=null,l="";function h(){return s??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),l||=getComputedStyle(document.documentElement).getPropertyValue("--font-wide")||"sans-serif",s}let c=e=>`900 ${e}px ${l}`;async function m(e){h();let[t]=l.split(",");try{return(await document.fonts.load(`900 200px ${t}`,e)).length>0}catch{return!1}}function f(e){let t=h();t.font=c(300);let i=e.map(e=>[...e].reduce((e,i)=>e+t.measureText(i).width+-3,3)/218.7);return{wide:i,W:Math.max(...i),H:e.length+.12*(e.length-1)}}let p=!1,u=1,d=new Map;function g(){for(let{job:e,done:i}of(t=null,d.values()))i((0,n.solve)(e));d.clear()}async function v(i,a){let{mask:o,shape:r}=function(e,{most:t=1300,room:i,scale:a=1,left:o=!1}){let{wide:r,W:n,H:s}=f(e),[l,m]=i??[n,s],p=[l+.84,m+.84],u=Math.min(t/p[0],t/p[1]),d=Math.round(p[0]*u),g=Math.round(p[1]*u),v=h();v.canvas.width=d,v.canvas.height=g;let x=u*a;v.font=c(x/.729),v.fillStyle="#fff",e.forEach((e,t)=>{let i=(d-(o?n:r[t])*x)/2,a=(g+m*u)/2-(s-1-1.12*t)*x;for(let t of e)v.fillText(t,i,a),i+=v.measureText(t).width+-.013717421124828533*x});let{data:w}=v.getImageData(0,0,d,g),y=new Float32Array(d*g),[b,E]=[0,0];for(let e=0,t=0;e<g;e++)for(let i=0;i<d;i++,t++)(y[t]=w[4*t+3]/255)&&(b=Math.max(b,Math.abs(i+.5-d/2)),E=Math.max(E,Math.abs(e+.5-g/2)));return{mask:y,shape:{W:d,H:g,k:u,size:[d/u,g/u],reach:[2*b/u+.06,2*E/u+.06]}}}(i,a);return{shape:r,map:await function(i){if(void 0===t)try{(t=e.r(51052)(Worker,{type:"module"})).onmessage=({data:e})=>{if(e.ready){p=!0;return}d.get(e.id)?.done(e.map),d.delete(e.id)},t.onerror=g}catch{t=null}let a=t;return a?new Promise(e=>{let t=u++;d.set(t,{job:i,done:e}),a.postMessage({...i,id:t}),setTimeout(()=>d.has(t)&&!p&&g(),4e3)}):Promise.resolve((0,n.solve)(i))}({mask:o,W:r.W,H:r.H,k:r.k})}}let x=!1,w=(e,t)=>JSON.stringify([e,t]);class y{canvas;shop;options;dark;light;rise;clear;matrix;sheet;half;making;eye;thick;spare;kept;from;to;flat;page;span;shape;before;next;time;change;latest;w;h;ratio;removed;constructor(e,t,i){this.canvas=e,this.shop=t,this.options=i,this.dark=0,this.light=[0,0],this.rise=1,this.clear=1e5,this.matrix=new DOMMatrix,this.sheet=new DOMMatrix,this.half=[1e4,1e4],this.making=null,this.eye=1800,this.kept=new Map,this.page=null,this.span=[1,1],this.shape=null,this.before=[0,0],this.next=null,this.time=0,this.change=1,this.latest=0,this.w=0,this.h=0,this.ratio=1,this.removed=!1,this.thick=i.thick,this.spare=[t.gl.createTexture(),t.gl.createTexture()],[this.from,this.to]=this.spare,this.flat=e===t.canvas?null:e.getContext("2d"),this.flat||(t.front=this),t.pieces.add(i.gone)}get ready(){return!!this.shape&&!this.shop.lost&&!this.removed}get changing(){return this.change<1||!!this.next}async say(e,{flow:t=!1,...i}={}){let a=++this.latest,o=this.kept.get(w(e,i))??await v(e,i);return!!await this.shop.built&&!this.shop.lost&&!this.removed&&a===this.latest&&(this.become(o,t&&!!this.shape),!0)}become(e,t){let{change:i,shape:a}=this;if(t&&i>=.5&&i<1){this.next=e;return}this.next=null,t&&1!==i||(this.from=this.to,this.before=a?.reach??[0,0],this.change=+!t),e.map instanceof Float32Array?(this.to=this.spare.find(e=>e!==this.from),this.put(this.to,e.shape,e.map)):this.to=e.map,this.shape=e.shape}async keep(e){let t=e.map(({lines:e,how:t})=>w(e,t));for(let[e,{map:i}]of this.kept)t.includes(e)||i===this.from||i===this.to||(this.shop.gl.deleteTexture(i),this.kept.delete(e));for(let[i,{lines:a,how:o}]of e.entries()){if(this.kept.has(t[i]))continue;let{shape:e,map:r}=await v(a,o);if(this.shop.lost||this.removed)return;let n=this.shop.gl.createTexture();this.put(n,e,r),this.kept.set(t[i],{shape:e,map:n})}}write(e,t){let{gl:i}=this.shop;this.shop.lost||this.removed||(this.page??=i.createTexture(),this.span=t,i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,this.page),i.texImage2D(i.TEXTURE_2D,0,i.R8,i.RED,i.UNSIGNED_BYTE,e),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE))}resize(e,t,i){this.w=e,this.h=t,this.ratio=i}draw(e=0){let{w:t,h:i,ratio:a,shop:o,options:r,flat:n}=this;if(!this.ready||!t||!i)return;let{gl:s,at:l,canvas:h}=o,c=Math.round(t*a),m=Math.round(i*a);(n?h.width<c||h.height<m:h.width!==c||h.height!==m)&&(h.width=n?Math.max(h.width,c):c,h.height=n?Math.max(h.height,m):m),o.last!==this&&(o.last=this,h.style.visibility=n?"hidden":"visible"),this.time+=e,this.change<1?this.change=Math.min(1,this.change+1.5*e):this.next&&this.become(this.next,!0);let f=this.shape,p=this.matrix,u=Math.hypot(p.m11,p.m12,p.m13),d=p.inverse(),g=d.multiply(this.sheet),v=Math.hypot(g.m31,g.m32,g.m33),[x,w,y]=[g.m31/v,g.m32/v,g.m33/v],b=this.change*this.change*(3-2*this.change);s.viewport(0,0,c,m),s.useProgram(o.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.from),s.uniform1i(l.a,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,this.to),s.uniform1i(l.b,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,this.page??o.blank),s.uniform1i(l.page,2);let{glass:E,color:T,page:k}=this.making??{glass:1,color:1,page:0};s.uniform4f(l.making,E,T,k,+!!this.making),s.uniformMatrix4fv(l.wall,!1,g.inverse().toFloat32Array()),s.uniform2f(l.span,...this.span),s.uniformMatrix4fv(l.pane,!1,this.sheet.inverse().toFloat32Array()),s.uniformMatrix4fv(l.seat,!1,g.toFloat32Array()),s.uniform2f(l.half_,...this.half),s.uniform4f(l.floor_,x,w,y,-(x*g.m41+w*g.m42+y*g.m43)),s.uniformMatrix4fv(l.back,!1,d.toFloat32Array()),s.uniformMatrix3fv(l.turn,!1,[p.m11,p.m12,p.m13,p.m21,p.m22,p.m23,p.m31,p.m32,p.m33].map(e=>e/u)),s.uniform2f(l.view,t,i),s.uniform1f(l.eye,this.eye),s.uniform1f(l.change,b),s.uniform2f(l.size,...f.size);let[_,M]=this.change<1?this.before:[0,0];if(s.uniform2f(l.reach,Math.max(_,f.reach[0]),Math.max(M,f.reach[1])),s.uniform1f(l.texel,1/f.k),s.uniform1f(l.px,1/(u*a)),s.uniform1f(l.thick,r.thick),s.uniform1f(l.bevel,r.bevel),s.uniform3f(l.tint,...r.tint),s.uniform1f(l.rise,Math.max(.02,this.rise)),s.uniform1f(l.shadow,1),s.uniform1f(l.clear_,this.clear),s.uniform1f(l.time,this.time),s.uniform1f(l.dark,this.dark),s.uniform2f(l.light,...this.light),s.uniform4i(l.most,44,20,6,5),s.drawArrays(s.TRIANGLE_STRIP,0,4),!n)return;let{canvas:R}=this;(R.width!==c||R.height!==m)&&(R.width=c,R.height=m),n.globalCompositeOperation="copy",n.drawImage(h,0,h.height-m,c,m,0,0,c,m);let{top:A,bottom:z}=h.getBoundingClientRect();o.front!==this&&z>0&&A<innerHeight&&o.front?.draw()}giveUp(){for(let e of(x=!0,this.shop.lost=!0,this.shop.pieces))e();this.shop.gl.getExtension("WEBGL_lose_context")?.loseContext()}remove(){if(this.removed)return;this.removed=!0;let{gl:e,pieces:t,canvas:i}=this.shop;for(let i of(t.delete(this.options.gone),this.shop.front===this&&(this.shop.front=null),[this.page,...this.spare,...[...this.kept.values()].map(e=>e.map)]))e.deleteTexture(i);t.size||(i.width=i.height=1)}put(e,{W:t,H:i},a){let{gl:o}=this.shop;for(let[r,n]of(o.bindTexture(o.TEXTURE_2D,e),o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,t,i,0,o.RGBA,o.FLOAT,a),[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]]))o.texParameteri(o.TEXTURE_2D,r,n)}}e.s(["CAP",0,.729,"THICK",0,.21,"createGlass",0,function(e,t){let n,s,l,h=x?null:(s=(n=document.querySelector("canvas[data-glass-main]"))??e,l=i&&i.canvas!==s&&!i.pieces.size&&(n||i.lost||!i.canvas.isConnected),(void 0===i||l)&&(i?.gl.getExtension("WEBGL_lose_context")?.loseContext(),i=function(e){let t=(0,a.startChip)(e,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let i=t.createProgram(),n=t.getExtension("KHR_parallel_shader_compile");for(let[e,a]of[[t.VERTEX_SHADER,o],[t.FRAGMENT_SHADER,r]]){let o=t.createShader(e);t.shaderSource(o,a),t.compileShader(o),t.attachShader(i,o)}t.bindAttribLocation(i,0,"p"),t.linkProgram(i);let s=t.createTexture();t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.R8,1,1,0,t.RED,t.UNSIGNED_BYTE,new Uint8Array(1)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR);let l={canvas:e,gl:t,program:i,blank:s,at:{},lost:!1,last:null,front:null,pieces:new Set,built:new Promise(e=>{let a=()=>{if(n&&!t.isContextLost()&&!t.getProgramParameter(i,n.COMPLETION_STATUS_KHR))return void setTimeout(a,25);let o=!!t.getProgramParameter(i,t.LINK_STATUS),r=o?t.getProgramParameter(i,t.ACTIVE_UNIFORMS):0;for(let e=0;e<r;e++){let{name:a}=t.getActiveUniform(i,e);l.at[a]=t.getUniformLocation(i,a)}e(o)};setTimeout(a)})};return t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),e.addEventListener("webglcontextlost",()=>{for(let e of(l.lost=!0,l.pieces))e()}),l}(s)),i&&!i.lost?i:null);return h&&new y(e,h,{thick:.21,bevel:.2,tint:[3.9,2.5,.08],...t})},"fontReady",0,m,"linesFor",0,function(e,t,i){let a=e.trim().split(/\s+/),o=[[a.join(" ")]];for(let e=1;e<a.length;e++){o.push([a.slice(0,e).join(" "),a.slice(e).join(" ")]);for(let t=e+1;t<a.length;t++)o.push([a.slice(0,e).join(" "),a.slice(e,t).join(" "),a.slice(t).join(" ")])}return o.map(e=>{let{W:a,H:o}=f(e);return{lines:e,W:a,unit:Math.min(t/a,i/o)}}).reduce((e,t)=>t.unit>e.unit||t.unit===e.unit&&t.W<e.W?t:e)},"sizeOf",0,f],73617)}]);