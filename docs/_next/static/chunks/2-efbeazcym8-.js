(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,91298,e=>{"use strict";var t=e.i(38569),i=e.i(42295),a=e.i(73617),o=e.i(71582),r=e.i(8990);let s=["Hi"],n=[{rise:1,glass:1,color:1,page:0,face:16,tip:2},{rise:0,glass:0,color:0,page:0,face:0,tip:0},{rise:1,glass:0,color:0,page:0,face:-34,tip:9},{rise:1,glass:1,color:0,page:1,face:15,tip:2},{rise:1,glass:1,color:1,page:.75,face:-16,tip:3},{rise:1,glass:1,color:1,page:.4,face:18,tip:2}],l=(e,t)=>0===t&&"rise"===e?[.4,.95]:0===t&&"face"!==e?[.1,.62]:[.12,.88];e.s(["runMaking",0,function(e,h){let c=e.querySelector(".making-stage"),m=c.querySelector("canvas"),f=c.querySelector(".making-slot"),p=[...e.querySelectorAll(".making-step")],u=(0,i.isCalm)(),g=null,d=null,v=!1,[x,w]=[1,1],y=[0,0],b=1;function T(){if(!g)return;[x,w]=[c.clientWidth,c.clientHeight];let[e,t]=[c.getBoundingClientRect(),f.getBoundingClientRect()];y=[t.left-e.left+t.width/2-x/2,t.top-e.top+t.height/2-w/2];let{W:o}=(0,a.sizeOf)(s);b=Math.min(.86*t.width/o,.72*t.height);let n=[(y[0]+x/2)*2.24,1.14*w];g.write(function([e,t],i,a){let o=Math.min(2,devicePixelRatio||1)*(e>1700?.75:1),s=document.createElement("canvas");[s.width,s.height]=[e*o,t*o].map(Math.round);let n=s.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,s.width,s.height),n.scale(o,o),n.fillStyle="#fff",n.font=`500 ${i}px ui-monospace, "SF Mono", Menlo, Consolas, monospace`;let l=r.fragment.slice(r.fragment.indexOf("vec3 map")).split(/\s+/),h=Math.floor((e-2*a)/n.measureText("0").width);for(let e=1.5*i,o="";e<t&&l.length;)o&&o.length+l[0].length>=h&&(n.fillText(o,a,e),e+=1.55*i,o=""),o+=(o&&" ")+l.shift();return s}(n,(0,i.isStacked)()?10:(0,i.clamp)(.046*b,13,19),t.left-e.left+.06*n[0]),n),d.fit()}let k=-1,E=0,_={x:0,y:0};function M(){let e=(0,i.isStacked)()?(0,i.mix)(c.getBoundingClientRect().bottom,innerHeight,.46):.53*innerHeight;return(0,t.along)(p.map(t=>{let{top:i,height:a}=t.getBoundingClientRect();return i+a/2-e}))}let R=(0,i.addMover)((e,t)=>{if(!g?.ready||!d)return!1;let a=c.getBoundingClientRect();if(a.bottom<-40||a.top>innerHeight+40)return!1;let o=u?Math.round(M()):M(),r=Math.abs(o-k)>4e-4;k=u||k<0||!r?o:(0,i.mix)(k,o,(0,i.ease)(e,6));let[s,m]=!u&&((0,i.hasMouse)()||i.pointer.held)?[i.pointer.x,i.pointer.y]:[0,0];_.x=(0,i.mix)(_.x,s,(0,i.ease)(e,5)),_.y=(0,i.mix)(_.y,m,(0,i.ease)(e,5));let f=Math.abs(_.x-s)+Math.abs(_.y-m)>.002;(r||f)&&(E=t+3e3);let p=E>t&&!u,{rise:v,face:x,tip:w,...T}=function(){let e=(0,i.clamp)(Math.floor(k),0,n.length-2),[t,a]=[n[e],n[e+1]],o={...t};for(let r of Object.keys(o)){let[s,n]=l(r,e);o[r]=(0,i.mix)(t[r],a[r],(0,i.smooth)(s,n,k-e))}return o}();g.making=T,g.rise=v,g.eye=1500,g.light=[.9*_.x-.1+.22*Math.sin(1.7*k),.7*_.y];let[R,A]=y;g.sheet=new DOMMatrix().translate(R,A,-(g.thick*v+.03+.42*v)*b),g.matrix=new DOMMatrix().translate(R,A,0).rotate(-(9*_.y)*v+w,15*_.x*v+x,0).scale(b,b,b),d.refit(),g.draw(p?e:0),c.dataset.drawn="";let z=r||f||p;return d.felt(t,z)||(g?.giveUp(),h()),z}),A=new ResizeObserver(()=>{T(),(0,i.wake)()});return(async()=>await (0,a.fontReady)(s[0])&&!v&&(g=(0,a.createGlass)(m,{gone:h}))?(d=(0,o.createPace)(g,m),g.dark=1,!await g.say(s,{most:1100})||v)?v||h():(T(),A.observe(c),(0,i.followPointer)(),(0,i.wake)()):h())(),()=>{v=!0,R(),A.disconnect(),g?.remove(),g=null}}])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,i){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),o=a,r=0,s=!1,n=0,l=0,h=!1,c=[],m=160,f=!1,p=()=>{f=!1,e.resize(i.clientWidth,i.clientHeight,a)},u=e=>{a=e,f=!0};return{fit:p,refit:()=>f&&p(),felt(e,i){let f=e-r,p=!s;if(r=e,s=i,h||p)return!0;if(m>0)return m-=f,!0;c.push(f);let g=c.reduce((e,t)=>e+t,0);if(c.length<12&&(c.length<3||g<800))return!0;let d=c.sort((e,t)=>e-t)[c.length>>1];return(c=[],d<24)?(l=0,!0):!(n||l++)||(n&&d>.85*n?(h=!0,!(d>70)&&(u(o),!0)):a<=.8?(h=!0,d<=70):(n=d,o=a,u(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/d),.3,.88))),m=30,!0))}}}])},27522,e=>{"use strict";function t(e,t,i){let a=Math.max(t,i),o=new Float64Array(a),r=new Int32Array(a),s=new Float64Array(a+1),n=(t,i,a)=>{for(let r=0;r<a;r++)o[r]=e[t+r*i];r[0]=0,s[0]=-1e20,s[1]=1e20;for(let e=1,t=0;e<a;e++){let i;do{let a=r[t];i=(o[e]-o[a]+e*e-a*a)/(e-a)/2}while(i<=s[t]&&--t>-1)r[++t]=e,s[t]=i,s[t+1]=1e20}for(let n=0,l=0;n<a;n++){for(;s[l+1]<n;)l++;let a=r[l];e[t+n*i]=o[a]+(n-a)*(n-a)}};for(let e=0;e<t;e++)n(e,t,i);for(let e=0;e<i;e++)n(e*t,1,t)}e.s(["solve",0,function({mask:e,W:i,H:a,k:o}){let r=i*a,s=new Float64Array(r),n=new Float64Array(r);for(let t=0;t<r;t++){let i=e[t],a=.5-i;s[t]=0===i?1e12:a>0?a*a:0,n[t]=1===i?1e12:a<0?a*a:0}t(s,i,a),t(n,i,a);let l=function(e,t,i){let a=[[e,t,i]];for(;;){let[e,t,i]=a[a.length-1];if(t<=48||i<=16)break;let o=t>>1,r=i>>1,s=new Float32Array(o*r);for(let i=0;i<r;i++)for(let a=0;a<o;a++){let r=2*i*t+2*a;s[i*o+a]=(e[r]+e[r+1]+e[r+t]+e[r+t+1])/4}a.push([s,o,r])}let o=new Float32Array(0),r=0,s=0;for(let e=a.length-1;e>=0;e--){let[t,i,n]=a[e],l=new Float32Array(i*n);if(r)for(let e=0;e<n;e++){let t=Math.min(s-1.001,Math.max(0,(e-.5)/2)),a=0|t,n=t-a;for(let t=0;t<i;t++){let s=Math.min(r-1.001,Math.max(0,(t-.5)/2)),h=0|s,c=s-h,m=a*r+h,f=o[m]*(1-c)+o[m+1]*c,p=o[m+r]*(1-c)+o[m+r+1]*c;l[e*i+t]=4*(f*(1-n)+p*n)}}let h=e===a.length-1?80:0===e?12:24,c=0===e?1.45:1.7;for(let e=0;e<h;e++)for(let a=1;a<n-1;a++)for(let o=1+(a+e&1),r=a*i+o;o<i-1;o+=2,r+=2){let e=t[r];if(e<.02){l[r]=0;continue}let a=(l[r-1]+l[r+1]+l[r-i]+l[r+i]+4)/(4+6*(1-e)/e);l[r]+=(a-l[r])*c,l[r]<0&&(l[r]=0)}o=l,r=i,s=n}return o}(e,i,a),{soft:h,w:c,h:m}=function(e,t,i,a){let o=Math.ceil(t/6),r=Math.ceil(i/6),s=Math.max(1,Math.round(.085*a/6)),n=new Float32Array(o*r);for(let a=0;a<i;a++)for(let i=0;i<t;i++)n[(a/6|0)*o+(i/6|0)]+=e[a*t+i]/36;for(let e=0;e<6;e++){let t=e%2==0,i=new Float32Array(o*r);for(let e=0;e<r;e++)for(let a=0;a<o;a++){let l=0;for(let i=-s;i<=s;i++){let s=t?a+i:a,h=t?e:e+i;s>=0&&h>=0&&s<o&&h<r&&(l+=n[h*o+s])}i[e*o+a]=l/(2*s+1)}n=i}return{soft:n,w:o,h:r}}(e,i,a,o),f=new Float32Array(4*r);for(let e=0;e<a;e++){let t=Math.min(m-1.001,Math.max(0,e/6-.5)),a=0|t,r=t-a;for(let t=0;t<i;t++){let m=e*i+t,p=Math.min(c-1.001,Math.max(0,t/6-.5)),u=0|p,g=p-u,d=a*c+u,v=h[d]*(1-g)+h[d+1]*g,x=h[d+c]*(1-g)+h[d+c+1]*g;f[4*m]=(Math.sqrt(n[m])-Math.sqrt(s[m]))/o,f[4*m+1]=l[m]/(o*o),f[4*m+2]=v*(1-r)+x*r}}return f}])},77389,e=>{e.q("/_next/static/media/shape.worker.18gye6n-cqynk.ts")},38569,e=>{"use strict";var t=e.i(42295);let i=e=>`${e.toFixed(1)}px`,a=e=>`${e.toFixed(2)}deg`;e.s(["along",0,function(e){let i=e.findLastIndex(e=>e<=0);return i<0?0:i===e.length-1?i:i+(0,t.clamp)(-e[i]/(e[i+1]-e[i]))},"between",0,function(e,i){let a=(0,t.clamp)(Math.floor(i),0,e.length-2),[o,r]=[e[a],e[a+1]],s=(0,t.smooth)(.12,.88,i-a),n=o.map((e,i)=>(0,t.mix)(e,r[i],s));return o[7]!==r[7]&&(n[7]=r[7]?(0,t.smooth)(.12,.42,i-a):1-(0,t.smooth)(.5,.86,i-a)),n},"readingLine",0,function(e){let{left:i,bottom:a}=e.getBoundingClientRect(),o=i>.2*innerWidth;return{beside:o,line:o?innerHeight/2:(0,t.mix)(Math.max(0,a),innerHeight,.5)}},"stance",0,([e,t,o,r,s,n,l],h)=>`translate(-50%, -50%) translate3d(${i(e*h)}, ${i(t*h)}, ${i(o*h)}) rotateX(${a(r)}) rotateY(${a(s)}) rotateZ(${a(n)}) scale3d(${l.toFixed(4)}, ${l.toFixed(4)}, ${l.toFixed(4)})`])},10914,e=>{"use strict";e.s(["default",0,function(t,i){return(a,o)=>(function(t,i,a,o){let r="SharedWorker"===t.name,s=e.b,n=[a.map(t=>e.h("string"==typeof t?t:t.path,s)).reverse(),e.X,s],l=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let e=0;e<l.length;e++)n.push(globalThis[l[e]]);let h=new URL(e.h(i,s),location.origin),c=JSON.stringify(n);return r?h.searchParams.set("params",c):h.hash="#params="+encodeURIComponent(c),new t(h,o?{...o,type:void 0}:void 0)})(a,t,i,o)}])},51052,e=>{e.v(e.r(10914).default("static/chunks/turbopack-worker-2ru9m5gbh1na6.js",["static/chunks/3wj0kw1xt_t4j.js","static/chunks/turbopack-0xowq5j4l50qv.js"]))},73617,8990,e=>{"use strict";let t,i;var a=e.i(70663);let o=`#version 300 es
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
}`;e.s(["fragment",0,r,"vertex",0,o],8990);var s=e.i(27522);let n=null,l="";function h(){return n??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),l||=getComputedStyle(document.documentElement).getPropertyValue("--font-wide")||"sans-serif",n}let c=e=>`900 ${e}px ${l}`;async function m(e){h();let[t]=l.split(",");try{return(await document.fonts.load(`900 200px ${t}`,e)).length>0}catch{return!1}}function f(e){let t=h();t.font=c(300);let i=e.map(e=>[...e].reduce((e,i)=>e+t.measureText(i).width+-3,3)/218.7);return{wide:i,W:Math.max(...i),H:e.length+.12*(e.length-1)}}let p=!1,u=1,g=new Map;function d(){for(let{job:e,done:i}of(t=null,g.values()))i((0,s.solve)(e));g.clear()}async function v(i,a){let{mask:o,shape:r}=function(e,{most:t=1300,room:i,scale:a=1,left:o=!1}){let{wide:r,W:s,H:n}=f(e),[l,m]=i??[s,n],p=[l+.84,m+.84],u=Math.min(t/p[0],t/p[1]),g=Math.round(p[0]*u),d=Math.round(p[1]*u),v=h();v.canvas.width=g,v.canvas.height=d;let x=u*a;v.font=c(x/.729),v.fillStyle="#fff",e.forEach((e,t)=>{let i=(g-(o?s:r[t])*x)/2,a=(d+m*u)/2-(n-1-1.12*t)*x;for(let t of e)v.fillText(t,i,a),i+=v.measureText(t).width+-.013717421124828533*x});let{data:w}=v.getImageData(0,0,g,d),y=new Float32Array(g*d),[b,T]=[0,0];for(let e=0,t=0;e<d;e++)for(let i=0;i<g;i++,t++)(y[t]=w[4*t+3]/255)&&(b=Math.max(b,Math.abs(i+.5-g/2)),T=Math.max(T,Math.abs(e+.5-d/2)));return{mask:y,shape:{W:g,H:d,k:u,size:[g/u,d/u],reach:[2*b/u+.06,2*T/u+.06]}}}(i,a);return{shape:r,map:await function(i){if(void 0===t)try{(t=e.r(51052)(Worker,{type:"module"})).onmessage=({data:e})=>{if(e.ready){p=!0;return}g.get(e.id)?.done(e.map),g.delete(e.id)},t.onerror=d}catch{t=null}let a=t;return a?new Promise(e=>{let t=u++;g.set(t,{job:i,done:e}),a.postMessage({...i,id:t}),setTimeout(()=>g.has(t)&&!p&&d(),4e3)}):Promise.resolve((0,s.solve)(i))}({mask:o,W:r.W,H:r.H,k:r.k})}}let x=!1,w=(e,t)=>JSON.stringify([e,t]);class y{canvas;shop;options;dark;light;rise;clear;matrix;sheet;half;making;eye;thick;spare;kept;from;to;flat;page;span;shape;before;next;time;change;latest;w;h;ratio;removed;constructor(e,t,i){this.canvas=e,this.shop=t,this.options=i,this.dark=0,this.light=[0,0],this.rise=1,this.clear=1e5,this.matrix=new DOMMatrix,this.sheet=new DOMMatrix,this.half=[1e4,1e4],this.making=null,this.eye=1800,this.kept=new Map,this.page=null,this.span=[1,1],this.shape=null,this.before=[0,0],this.next=null,this.time=0,this.change=1,this.latest=0,this.w=0,this.h=0,this.ratio=1,this.removed=!1,this.thick=i.thick,this.spare=[t.gl.createTexture(),t.gl.createTexture()],[this.from,this.to]=this.spare,this.flat=e===t.canvas?null:e.getContext("2d"),this.flat||(t.front=this),t.pieces.add(i.gone)}get ready(){return!!this.shape&&!this.shop.lost&&!this.removed}get changing(){return this.change<1||!!this.next}async say(e,{flow:t=!1,...i}={}){let a=++this.latest,o=this.kept.get(w(e,i))??await v(e,i);return!!await this.shop.built&&!this.shop.lost&&!this.removed&&a===this.latest&&(this.become(o,t&&!!this.shape),!0)}become(e,t){let{change:i,shape:a}=this;if(t&&i>=.5&&i<1){this.next=e;return}this.next=null,t&&1!==i||(this.from=this.to,this.before=a?.reach??[0,0],this.change=+!t),e.map instanceof Float32Array?(this.to=this.spare.find(e=>e!==this.from),this.put(this.to,e.shape,e.map)):this.to=e.map,this.shape=e.shape}async keep(e){let t=e.map(({lines:e,how:t})=>w(e,t));for(let[e,{map:i}]of this.kept)t.includes(e)||i===this.from||i===this.to||(this.shop.gl.deleteTexture(i),this.kept.delete(e));for(let[i,{lines:a,how:o}]of e.entries()){if(this.kept.has(t[i]))continue;let{shape:e,map:r}=await v(a,o);if(this.shop.lost||this.removed)return;let s=this.shop.gl.createTexture();this.put(s,e,r),this.kept.set(t[i],{shape:e,map:s})}}write(e,t){let{gl:i}=this.shop;this.shop.lost||this.removed||(this.page??=i.createTexture(),this.span=t,i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,this.page),i.texImage2D(i.TEXTURE_2D,0,i.R8,i.RED,i.UNSIGNED_BYTE,e),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE))}resize(e,t,i){this.w=e,this.h=t,this.ratio=i}draw(e=0){let{w:t,h:i,ratio:a,shop:o,options:r,flat:s}=this;if(!this.ready||!t||!i)return;let{gl:n,at:l,canvas:h}=o,c=Math.round(t*a),m=Math.round(i*a);(s?h.width<c||h.height<m:h.width!==c||h.height!==m)&&(h.width=s?Math.max(h.width,c):c,h.height=s?Math.max(h.height,m):m),o.last!==this&&(o.last=this,h.style.visibility=s?"hidden":"visible"),this.time+=e,this.change<1?this.change=Math.min(1,this.change+1.5*e):this.next&&this.become(this.next,!0);let f=this.shape,p=this.matrix,u=Math.hypot(p.m11,p.m12,p.m13),g=p.inverse(),d=g.multiply(this.sheet),v=Math.hypot(d.m31,d.m32,d.m33),[x,w,y]=[d.m31/v,d.m32/v,d.m33/v],b=this.change*this.change*(3-2*this.change);n.viewport(0,0,c,m),n.useProgram(o.program),n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,this.from),n.uniform1i(l.a,0),n.activeTexture(n.TEXTURE1),n.bindTexture(n.TEXTURE_2D,this.to),n.uniform1i(l.b,1),n.activeTexture(n.TEXTURE2),n.bindTexture(n.TEXTURE_2D,this.page??o.blank),n.uniform1i(l.page,2);let{glass:T,color:k,page:E}=this.making??{glass:1,color:1,page:0};n.uniform4f(l.making,T,k,E,+!!this.making),n.uniformMatrix4fv(l.wall,!1,d.inverse().toFloat32Array()),n.uniform2f(l.span,...this.span),n.uniformMatrix4fv(l.pane,!1,this.sheet.inverse().toFloat32Array()),n.uniformMatrix4fv(l.seat,!1,d.toFloat32Array()),n.uniform2f(l.half_,...this.half),n.uniform4f(l.floor_,x,w,y,-(x*d.m41+w*d.m42+y*d.m43)),n.uniformMatrix4fv(l.back,!1,g.toFloat32Array()),n.uniformMatrix3fv(l.turn,!1,[p.m11,p.m12,p.m13,p.m21,p.m22,p.m23,p.m31,p.m32,p.m33].map(e=>e/u)),n.uniform2f(l.view,t,i),n.uniform1f(l.eye,this.eye),n.uniform1f(l.change,b),n.uniform2f(l.size,...f.size);let[_,M]=this.change<1?this.before:[0,0];if(n.uniform2f(l.reach,Math.max(_,f.reach[0]),Math.max(M,f.reach[1])),n.uniform1f(l.texel,1/f.k),n.uniform1f(l.px,1/(u*a)),n.uniform1f(l.thick,r.thick),n.uniform1f(l.bevel,r.bevel),n.uniform3f(l.tint,...r.tint),n.uniform1f(l.rise,Math.max(.02,this.rise)),n.uniform1f(l.shadow,1),n.uniform1f(l.clear_,this.clear),n.uniform1f(l.time,this.time),n.uniform1f(l.dark,this.dark),n.uniform2f(l.light,...this.light),n.uniform4i(l.most,44,20,6,5),n.drawArrays(n.TRIANGLE_STRIP,0,4),!s)return;let{canvas:R}=this;(R.width!==c||R.height!==m)&&(R.width=c,R.height=m),s.globalCompositeOperation="copy",s.drawImage(h,0,h.height-m,c,m,0,0,c,m);let{top:A,bottom:z}=h.getBoundingClientRect();o.front!==this&&z>0&&A<innerHeight&&o.front?.draw()}giveUp(){for(let e of(x=!0,this.shop.lost=!0,this.shop.pieces))e();this.shop.gl.getExtension("WEBGL_lose_context")?.loseContext()}remove(){if(this.removed)return;this.removed=!0;let{gl:e,pieces:t,canvas:i}=this.shop;for(let i of(t.delete(this.options.gone),this.shop.front===this&&(this.shop.front=null),[this.page,...this.spare,...[...this.kept.values()].map(e=>e.map)]))e.deleteTexture(i);t.size||(i.width=i.height=1)}put(e,{W:t,H:i},a){let{gl:o}=this.shop;for(let[r,s]of(o.bindTexture(o.TEXTURE_2D,e),o.texImage2D(o.TEXTURE_2D,0,o.RGBA16F,t,i,0,o.RGBA,o.FLOAT,a),[[o.TEXTURE_MIN_FILTER,o.LINEAR],[o.TEXTURE_MAG_FILTER,o.LINEAR],[o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE],[o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE]]))o.texParameteri(o.TEXTURE_2D,r,s)}}e.s(["CAP",0,.729,"THICK",0,.21,"createGlass",0,function(e,t){let s,n,l,h=x?null:(n=(s=document.querySelector("canvas[data-glass-main]"))??e,l=i&&i.canvas!==n&&!i.pieces.size&&(s||i.lost||!i.canvas.isConnected),(void 0===i||l)&&(i?.gl.getExtension("WEBGL_lose_context")?.loseContext(),i=function(e){let t=(0,a.startChip)(e,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let i=t.createProgram(),s=t.getExtension("KHR_parallel_shader_compile");for(let[e,a]of[[t.VERTEX_SHADER,o],[t.FRAGMENT_SHADER,r]]){let o=t.createShader(e);t.shaderSource(o,a),t.compileShader(o),t.attachShader(i,o)}t.bindAttribLocation(i,0,"p"),t.linkProgram(i);let n=t.createTexture();t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.R8,1,1,0,t.RED,t.UNSIGNED_BYTE,new Uint8Array(1)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR);let l={canvas:e,gl:t,program:i,blank:n,at:{},lost:!1,last:null,front:null,pieces:new Set,built:new Promise(e=>{let a=()=>{if(s&&!t.isContextLost()&&!t.getProgramParameter(i,s.COMPLETION_STATUS_KHR))return void setTimeout(a,25);let o=!!t.getProgramParameter(i,t.LINK_STATUS),r=o?t.getProgramParameter(i,t.ACTIVE_UNIFORMS):0;for(let e=0;e<r;e++){let{name:a}=t.getActiveUniform(i,e);l.at[a]=t.getUniformLocation(i,a)}e(o)};setTimeout(a)})};return t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),e.addEventListener("webglcontextlost",()=>{for(let e of(l.lost=!0,l.pieces))e()}),l}(n)),i&&!i.lost?i:null);return h&&new y(e,h,{thick:.21,bevel:.2,tint:[3.9,2.5,.08],...t})},"fontReady",0,m,"linesFor",0,function(e,t,i){let a=e.trim().split(/\s+/),o=[[a.join(" ")]];for(let e=1;e<a.length;e++){o.push([a.slice(0,e).join(" "),a.slice(e).join(" ")]);for(let t=e+1;t<a.length;t++)o.push([a.slice(0,e).join(" "),a.slice(e,t).join(" "),a.slice(t).join(" ")])}return o.map(e=>{let{W:a,H:o}=f(e);return{lines:e,W:a,unit:Math.min(t/a,i/o)}}).reduce((e,t)=>t.unit>e.unit||t.unit===e.unit&&t.W<e.W?t:e)},"sizeOf",0,f],73617)}]);