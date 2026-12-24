(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,70663,e=>{"use strict";let t={powerPreference:"high-performance",failIfMajorPerformanceCaveat:!0},o="swiftshader|llvmpipe|softpipe|software|basic render",a=!1;e.s(["chipCheck",0,(e,a)=>`{
let me=document.currentScript,no=1;
try{let gl=me.previousElementSibling.getContext("webgl2",${JSON.stringify({...a,...t})}),name,info;
if(gl){name=gl.getParameter(gl.RENDERER);
if(name=="WebKit WebGL"&&(info=gl.getExtension("WEBGL_debug_renderer_info")))name=gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
no=/${o}/i.test(name);
if(no)gl.getExtension("WEBGL_lose_context").loseContext()}}catch{}
if(no)me.closest("${e}").dataset.flat=""}`,"isPlain",0,function(e){return(a||=""===e.dataset.flat)&&(e.dataset.flat=""),a},"points",0,{alpha:!1,antialias:!1},"solid",0,{alpha:!1,antialias:!0},"startChip",0,function(e,i){let r=e.getContext("webgl2",{...i,...t});if(r){let e=String(r.getParameter(r.RENDERER)),t="WebKit WebGL"===e&&r.getExtension("WEBGL_debug_renderer_info");if(t&&(e=String(r.getParameter(t.UNMASKED_RENDERER_WEBGL))),!RegExp(o,"i").test(e))return r;r.getExtension("WEBGL_lose_context")?.loseContext()}return a=!0,null}])},83165,e=>{"use strict";var t=e.i(42295),o=e.i(73617),a=e.i(71582);let i=[{rx:0,rz:0,open:0},{rx:58,rz:-34,open:1,from:-2,to:3},{rx:54,rz:-28,open:1,from:-.6,to:2},{rx:47,rz:-22,open:1,from:-.4,to:1},{rx:40,rz:-17,open:1,from:-1.3,to:-1},{rx:49,rz:-26,open:1,from:-2,to:-2},{rx:3,ry:-21,rz:0,open:0,from:0,to:0}],r=[{name:"base",level:-2,leaves:9},{name:"google",level:-1,leaves:4},{name:"sheet",level:0,leaves:3},{name:"words",level:1,leaves:3},{name:"press",level:2,leaves:2},{name:"glass",level:3,leaves:1}],n=e=>`translate3d(${e.x}px, ${e.y}px, 0) rotateX(${e.rx}deg) rotateY(${e.ry}deg) rotateZ(${e.rz}deg) scale3d(${e.k}, ${e.k}, ${e.k}) translateZ(${-e.look}px)`;e.s(["runOpening",0,function(e){let s,l=t=>e.querySelector(`.op-${t}`),h=document.documentElement,m=l("studio"),c=l("page"),f=l("number"),p=l("tell"),u=l("copy"),g=l("cue"),d=l("where"),v=l("captions"),x=l("glass"),y=[...v.querySelectorAll(".op-step")],w=[...d.children],b=new Map(r.map(({name:e})=>[e,l(e)])),E=(0,t.isCalm)(),k=0,T=0,_=1900,M=200,R=1,A=["5280"],z=[3,1],P=[0,0],q=1e5,D=[],U=0,S=0,L=!0,C=0,F=0,I=null,X=null,N=null,W=!1,O={x:0,y:0};function G(e){let t=0,o=0;for(let a=e;a&&a!==c;a=a.offsetParent)t+=a.offsetLeft,o+=a.offsetTop;return{x:t,y:o,w:e.offsetWidth,h:e.offsetHeight}}function B(o){let a=function(){let e=(0,t.clamp)(Math.floor(S),0,D.length-2),o=(0,t.smooth)(.1,.92,S-e),[a,i]=[D[e],D[e+1]],r=e=>(0,t.mix)(a[e],i[e],o);return{x:r("x"),y:r("y"),rx:r("rx"),ry:r("ry"),rz:r("rz"),k:a.k*(i.k/a.k)**o,open:r("open"),look:r("look")}}(),i=a.open<.001&&S<1,s=(0,t.smooth)(5.12,5.85,S),l=+(S>.5),h=i?"none":n({...a,rx:a.rx-3*O.y*l,ry:a.ry+4*O.x*l});c.style.transform=h,c.style.setProperty("--open",(0,t.clamp)(1.5*a.open+(S>5?.55*s:0)).toFixed(3)),c.style.setProperty("--sheer",(0,t.clamp)(1.5*a.open).toFixed(3)),u.style.opacity=i?"0":"1";let m={};r.forEach(({name:e,level:o,leaves:r},n)=>{let s=(0,t.smooth)(r+.2,r+.72,S)*(1-(0,t.smooth)(5.1+.08*n,5.45+.08*n,S)),l=o*M*a.open+s*M*2.6+(S>5?.6*n:0);if(m[e]={z:l,gone:s},"glass"===e)return;let{style:h}=b.get(e);h.transform=i?"none":`translateZ(${l.toFixed(2)}px)`,h.opacity=String(1-s),h.pointerEvents=s>.5?"none":"",h.visibility=o<0&&(s>.995||a.open<.02)?"hidden":"visible"});let f=Math.round(S),p=E||.4>Math.abs(S-f)?f:0;if(y.forEach((e,t)=>e.toggleAttribute("data-on",p===t+1)),w.forEach((e,t)=>e.toggleAttribute("data-on",Math.max(1,f)===t+1)),d.style.opacity=S>.6?"1":"0",g.style.opacity=S<.06?"1":"0",!X?.ready)return;let v=m.glass.gone;if(x.style.opacity=String(1-v),v>.99)return;let A=E?1:null===I?0:(0,t.smooth)(0,1.5,(performance.now()-I)/1e3),z=E?0:1-(0,t.clamp)(3*a.open),U=(0,t.smooth)(.35,1,S)*(1-(0,t.smooth)(5,5.6,S)),L=i?new DOMMatrix:new DOMMatrix(h);X.matrix=L.translate(...P,m.glass.z+(X.thick*A+.1*z*A+.12*U)*R).rotate(-7*O.y*z-34*U,7*O.x*z+6*U,8*U).scale(R,R,R),X.sheet=L.translate(0,0,m.press.z*(1-m.press.gone)),X.half=[k/2,T/2],X.clear=q-T/2+6e3*a.open,X.eye=_,X.rise=A,X.light=[.9*O.x+.5*Math.sin(1.7*S),.7*O.y],N?.refit(),X.draw(!E&&F>0?o:0),e.dataset.drawn=""}function j(){let o=e.getBoundingClientRect();U=(0,t.clamp)(-o.top/(e.offsetHeight-T))*(i.length-1),L=o.bottom>-20,o.bottom>36?h.dataset.opening=U>.12?"night":"day":delete h.dataset.opening}let H=(0,t.addMover)((e,o)=>{if(!D.length)return!1;if(!L)return S!==U&&(S=U,B(0),!1);S=E?Math.round(U):4e-4>Math.abs(U-S)?U:(0,t.mix)(S,U,(0,t.ease)(e,8));let a=E?0:t.pointer.x,i=E?0:t.pointer.y;O.x=(0,t.mix)(O.x,a,(0,t.ease)(e,5)),O.y=(0,t.mix)(O.y,i,(0,t.ease)(e,5));let r=S!==U||Math.abs(O.x-a)+Math.abs(O.y-i)>.002,n=null!==I&&performance.now()-I<1600;(r||n)&&(C=o+3e3),F=Math.max(0,C-o),B(e);let s=r||n||F>0&&!E&&!!X?.ready;return X?.ready&&N&&!N.felt(o,s)&&X.giveUp(),s}),$=()=>{j(),(0,t.wake)()},K=()=>{S>.12&&scrollTo({top:0,behavior:E?"instant":"smooth"})},V=()=>{if(!W){let e,a,s,l,h,u,g,d,x,y,w,b,E;k=m.clientWidth,T=m.clientHeight,a="1"===(e=getComputedStyle(m)).getPropertyValue("--under").trim(),_=parseFloat(e.perspective)||1900,M=T*(a?.17:.27),CSS.supports("grid-template-rows: subgrid")||c.style.setProperty("--words",`${p.offsetHeight}px`),(l="2"===(s=getComputedStyle(f)).getPropertyValue("--lines").trim()?["52","80"]:["5280"]).length!==A.length&&(A=l,X?.say(A).then(t.wake)),R=parseFloat(s.fontSize)*o.CAP,z=[(h=(0,o.sizeOf)(A)).W,h.H],P=[(u=G(f)).x+u.w/2-k/2,u.y+u.h/2-T/2],q=G(p).y+(a?10:4),g=G(f.parentElement).y,d=v.getBoundingClientRect(),x=T<520,y=a||x?14:34,w=a||x?g-4:g+4,b=Math.max(.4*k,d.right+30),E=a?{x:y,y:w,w:k-2*y,h:d.top-m.getBoundingClientRect().top-34-w}:{x:b,y:w,w:k-b-y,h:T-w-y},D=i.map(e=>(function(e,t){let{rx:a,ry:i=0,rz:s,open:l,from:h=0,to:m=0}=e,c={x:0,y:0,rx:a,ry:i,rz:s,k:1,open:l,look:(h+m)/2*M*l};if(void 0===e.from)return c;c.k=.4,c.x=t.x+t.w/2-k/2,c.y=t.y+t.h/2-T/2;for(let e=0;e<9;e++){let e=new DOMMatrix(n(c)),a={l:1e9,t:1e9,r:-1e9,b:-1e9};for(let t of[h,m]){let i=t===r.at(-1).level,n=t*M*l,s=i?e.translate(...P,n+(o.THICK+.12)*R).rotate(-34,6,8):e,[h,m]=i?[z[0]*R/2,z[1]*R/2]:[k/2,T/2];for(let[e,t]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let r=s.transformPoint(new DOMPoint(e*h,t*m,i?o.THICK*R:n)),l=_/(_-r.z),c=r.x*l+k/2,f=r.y*l+T/2;a.l=Math.min(a.l,c),a.r=Math.max(a.r,c),a.t=Math.min(a.t,f),a.b=Math.max(a.b,f)}}c.k*=Math.min(t.w/(a.r-a.l),t.h/(a.b-a.t))**.9,c.x+=t.x+t.w/2-(a.l+a.r)/2,c.y+=t.y+t.h/2-(a.t+a.b)/2}return c})(e,E)),N?.fit(),j(),(0,t.wake)()}},Y=new ResizeObserver(()=>{clearTimeout(s),s=setTimeout(()=>(m.clientWidth!==k||m.clientHeight!==T)&&V(),120)});return(0,t.followPointer)(),addEventListener("scroll",$,{passive:!0}),c.addEventListener("focusin",K),(0,o.fontReady)("5280").then(i=>{W||(V(),Y.observe(m),!i||(X=(0,o.createGlass)(x,{gone:()=>{e.removeAttribute("data-drawn"),(0,t.wake)()}}))&&((N=(0,a.createPace)(X,x)).fit(),X.say(A).then(e=>{e&&(I=performance.now(),(0,t.wake)())})))}),()=>{W=!0,H(),clearTimeout(s),Y.disconnect(),removeEventListener("scroll",$),c.removeEventListener("focusin",K),e.removeAttribute("data-drawn"),delete h.dataset.opening,X?.remove()}}])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,o){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),i=a,r=0,n=!1,s=0,l=0,h=!1,m=[],c=160,f=!1,p=()=>{f=!1,e.resize(o.clientWidth,o.clientHeight,a)},u=e=>{a=e,f=!0};return{fit:p,refit:()=>f&&p(),felt(e,o){let f=e-r,p=!n;if(r=e,n=o,h||p)return!0;if(c>0)return c-=f,!0;m.push(f);let g=m.reduce((e,t)=>e+t,0);if(m.length<12&&(m.length<3||g<800))return!0;let d=m.sort((e,t)=>e-t)[m.length>>1];return(m=[],d<24)?(l=0,!0):!(s||l++)||(s&&d>.85*s?(h=!0,!(d>70)&&(u(i),!0)):a<=.8?(h=!0,d<=70):(s=d,i=a,u(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/d),.3,.88))),c=30,!0))}}}])},27522,e=>{"use strict";function t(e,t,o){let a=Math.max(t,o),i=new Float64Array(a),r=new Int32Array(a),n=new Float64Array(a+1),s=(t,o,a)=>{for(let r=0;r<a;r++)i[r]=e[t+r*o];r[0]=0,n[0]=-1e20,n[1]=1e20;for(let e=1,t=0;e<a;e++){let o;do{let a=r[t];o=(i[e]-i[a]+e*e-a*a)/(e-a)/2}while(o<=n[t]&&--t>-1)r[++t]=e,n[t]=o,n[t+1]=1e20}for(let s=0,l=0;s<a;s++){for(;n[l+1]<s;)l++;let a=r[l];e[t+s*o]=i[a]+(s-a)*(s-a)}};for(let e=0;e<t;e++)s(e,t,o);for(let e=0;e<o;e++)s(e*t,1,t)}e.s(["solve",0,function({mask:e,W:o,H:a,k:i}){let r=o*a,n=new Float64Array(r),s=new Float64Array(r);for(let t=0;t<r;t++){let o=e[t],a=.5-o;n[t]=0===o?1e12:a>0?a*a:0,s[t]=1===o?1e12:a<0?a*a:0}t(n,o,a),t(s,o,a);let l=function(e,t,o){let a=[[e,t,o]];for(;;){let[e,t,o]=a[a.length-1];if(t<=48||o<=16)break;let i=t>>1,r=o>>1,n=new Float32Array(i*r);for(let o=0;o<r;o++)for(let a=0;a<i;a++){let r=2*o*t+2*a;n[o*i+a]=(e[r]+e[r+1]+e[r+t]+e[r+t+1])/4}a.push([n,i,r])}let i=new Float32Array(0),r=0,n=0;for(let e=a.length-1;e>=0;e--){let[t,o,s]=a[e],l=new Float32Array(o*s);if(r)for(let e=0;e<s;e++){let t=Math.min(n-1.001,Math.max(0,(e-.5)/2)),a=0|t,s=t-a;for(let t=0;t<o;t++){let n=Math.min(r-1.001,Math.max(0,(t-.5)/2)),h=0|n,m=n-h,c=a*r+h,f=i[c]*(1-m)+i[c+1]*m,p=i[c+r]*(1-m)+i[c+r+1]*m;l[e*o+t]=4*(f*(1-s)+p*s)}}let h=e===a.length-1?80:0===e?12:24,m=0===e?1.45:1.7;for(let e=0;e<h;e++)for(let a=1;a<s-1;a++)for(let i=1+(a+e&1),r=a*o+i;i<o-1;i+=2,r+=2){let e=t[r];if(e<.02){l[r]=0;continue}let a=(l[r-1]+l[r+1]+l[r-o]+l[r+o]+4)/(4+6*(1-e)/e);l[r]+=(a-l[r])*m,l[r]<0&&(l[r]=0)}i=l,r=o,n=s}return i}(e,o,a),{soft:h,w:m,h:c}=function(e,t,o,a){let i=Math.ceil(t/6),r=Math.ceil(o/6),n=Math.max(1,Math.round(.085*a/6)),s=new Float32Array(i*r);for(let a=0;a<o;a++)for(let o=0;o<t;o++)s[(a/6|0)*i+(o/6|0)]+=e[a*t+o]/36;for(let e=0;e<6;e++){let t=e%2==0,o=new Float32Array(i*r);for(let e=0;e<r;e++)for(let a=0;a<i;a++){let l=0;for(let o=-n;o<=n;o++){let n=t?a+o:a,h=t?e:e+o;n>=0&&h>=0&&n<i&&h<r&&(l+=s[h*i+n])}o[e*i+a]=l/(2*n+1)}s=o}return{soft:s,w:i,h:r}}(e,o,a,i),f=new Float32Array(4*r);for(let e=0;e<a;e++){let t=Math.min(c-1.001,Math.max(0,e/6-.5)),a=0|t,r=t-a;for(let t=0;t<o;t++){let c=e*o+t,p=Math.min(m-1.001,Math.max(0,t/6-.5)),u=0|p,g=p-u,d=a*m+u,v=h[d]*(1-g)+h[d+1]*g,x=h[d+m]*(1-g)+h[d+m+1]*g;f[4*c]=(Math.sqrt(s[c])-Math.sqrt(n[c]))/i,f[4*c+1]=l[c]/(i*i),f[4*c+2]=v*(1-r)+x*r}}return f}])},77389,e=>{e.q("/_next/static/media/shape.worker.18gye6n-cqynk.ts")},10914,e=>{"use strict";e.s(["default",0,function(t,o){return(a,i)=>(function(t,o,a,i){let r="SharedWorker"===t.name,n=e.b,s=[a.map(t=>e.h("string"==typeof t?t:t.path,n)).reverse(),e.X,n],l=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let e=0;e<l.length;e++)s.push(globalThis[l[e]]);let h=new URL(e.h(o,n),location.origin),m=JSON.stringify(s);return r?h.searchParams.set("params",m):h.hash="#params="+encodeURIComponent(m),new t(h,i?{...i,type:void 0}:void 0)})(a,t,o,i)}])},51052,e=>{e.v(e.r(10914).default("static/chunks/turbopack-worker-2ru9m5gbh1na6.js",["static/chunks/3wj0kw1xt_t4j.js","static/chunks/turbopack-0xowq5j4l50qv.js"]))},73617,8990,e=>{"use strict";let t,o;var a=e.i(70663);let i=`#version 300 es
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
}`;e.s(["fragment",0,r,"vertex",0,i],8990);var n=e.i(27522);let s=null,l="";function h(){return s??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),l||=getComputedStyle(document.documentElement).getPropertyValue("--font-wide")||"sans-serif",s}let m=e=>`900 ${e}px ${l}`;async function c(e){h();let[t]=l.split(",");try{return(await document.fonts.load(`900 200px ${t}`,e)).length>0}catch{return!1}}function f(e){let t=h();t.font=m(300);let o=e.map(e=>[...e].reduce((e,o)=>e+t.measureText(o).width+-3,3)/218.7);return{wide:o,W:Math.max(...o),H:e.length+.12*(e.length-1)}}let p=!1,u=1,g=new Map;function d(){for(let{job:e,done:o}of(t=null,g.values()))o((0,n.solve)(e));g.clear()}async function v(o,a){let{mask:i,shape:r}=function(e,{most:t=1300,room:o,scale:a=1,left:i=!1}){let{wide:r,W:n,H:s}=f(e),[l,c]=o??[n,s],p=[l+.84,c+.84],u=Math.min(t/p[0],t/p[1]),g=Math.round(p[0]*u),d=Math.round(p[1]*u),v=h();v.canvas.width=g,v.canvas.height=d;let x=u*a;v.font=m(x/.729),v.fillStyle="#fff",e.forEach((e,t)=>{let o=(g-(i?n:r[t])*x)/2,a=(d+c*u)/2-(s-1-1.12*t)*x;for(let t of e)v.fillText(t,o,a),o+=v.measureText(t).width+-.013717421124828533*x});let{data:y}=v.getImageData(0,0,g,d),w=new Float32Array(g*d),[b,E]=[0,0];for(let e=0,t=0;e<d;e++)for(let o=0;o<g;o++,t++)(w[t]=y[4*t+3]/255)&&(b=Math.max(b,Math.abs(o+.5-g/2)),E=Math.max(E,Math.abs(e+.5-d/2)));return{mask:w,shape:{W:g,H:d,k:u,size:[g/u,d/u],reach:[2*b/u+.06,2*E/u+.06]}}}(o,a);return{shape:r,map:await function(o){if(void 0===t)try{(t=e.r(51052)(Worker,{type:"module"})).onmessage=({data:e})=>{if(e.ready){p=!0;return}g.get(e.id)?.done(e.map),g.delete(e.id)},t.onerror=d}catch{t=null}let a=t;return a?new Promise(e=>{let t=u++;g.set(t,{job:o,done:e}),a.postMessage({...o,id:t}),setTimeout(()=>g.has(t)&&!p&&d(),4e3)}):Promise.resolve((0,n.solve)(o))}({mask:i,W:r.W,H:r.H,k:r.k})}}let x=!1,y=(e,t)=>JSON.stringify([e,t]);class w{canvas;shop;options;dark;light;rise;clear;matrix;sheet;half;making;eye;thick;spare;kept;from;to;flat;page;span;shape;before;next;time;change;latest;w;h;ratio;removed;constructor(e,t,o){this.canvas=e,this.shop=t,this.options=o,this.dark=0,this.light=[0,0],this.rise=1,this.clear=1e5,this.matrix=new DOMMatrix,this.sheet=new DOMMatrix,this.half=[1e4,1e4],this.making=null,this.eye=1800,this.kept=new Map,this.page=null,this.span=[1,1],this.shape=null,this.before=[0,0],this.next=null,this.time=0,this.change=1,this.latest=0,this.w=0,this.h=0,this.ratio=1,this.removed=!1,this.thick=o.thick,this.spare=[t.gl.createTexture(),t.gl.createTexture()],[this.from,this.to]=this.spare,this.flat=e===t.canvas?null:e.getContext("2d"),this.flat||(t.front=this),t.pieces.add(o.gone)}get ready(){return!!this.shape&&!this.shop.lost&&!this.removed}get changing(){return this.change<1||!!this.next}async say(e,{flow:t=!1,...o}={}){let a=++this.latest,i=this.kept.get(y(e,o))??await v(e,o);return!!await this.shop.built&&!this.shop.lost&&!this.removed&&a===this.latest&&(this.become(i,t&&!!this.shape),!0)}become(e,t){let{change:o,shape:a}=this;if(t&&o>=.5&&o<1){this.next=e;return}this.next=null,t&&1!==o||(this.from=this.to,this.before=a?.reach??[0,0],this.change=+!t),e.map instanceof Float32Array?(this.to=this.spare.find(e=>e!==this.from),this.put(this.to,e.shape,e.map)):this.to=e.map,this.shape=e.shape}async keep(e){let t=e.map(({lines:e,how:t})=>y(e,t));for(let[e,{map:o}]of this.kept)t.includes(e)||o===this.from||o===this.to||(this.shop.gl.deleteTexture(o),this.kept.delete(e));for(let[o,{lines:a,how:i}]of e.entries()){if(this.kept.has(t[o]))continue;let{shape:e,map:r}=await v(a,i);if(this.shop.lost||this.removed)return;let n=this.shop.gl.createTexture();this.put(n,e,r),this.kept.set(t[o],{shape:e,map:n})}}write(e,t){let{gl:o}=this.shop;this.shop.lost||this.removed||(this.page??=o.createTexture(),this.span=t,o.activeTexture(o.TEXTURE2),o.bindTexture(o.TEXTURE_2D,this.page),o.texImage2D(o.TEXTURE_2D,0,o.R8,o.RED,o.UNSIGNED_BYTE,e),o.generateMipmap(o.TEXTURE_2D),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE))}resize(e,t,o){this.w=e,this.h=t,this.ratio=o}draw(e=0){let{w:t,h:o,ratio:a,shop:i,options:r,flat:n}=this;if(!this.ready||!t||!o)return;let{gl:s,at:l,canvas:h}=i,m=Math.round(t*a),c=Math.round(o*a);(n?h.width<m||h.height<c:h.width!==m||h.height!==c)&&(h.width=n?Math.max(h.width,m):m,h.height=n?Math.max(h.height,c):c),i.last!==this&&(i.last=this,h.style.visibility=n?"hidden":"visible"),this.time+=e,this.change<1?this.change=Math.min(1,this.change+1.5*e):this.next&&this.become(this.next,!0);let f=this.shape,p=this.matrix,u=Math.hypot(p.m11,p.m12,p.m13),g=p.inverse(),d=g.multiply(this.sheet),v=Math.hypot(d.m31,d.m32,d.m33),[x,y,w]=[d.m31/v,d.m32/v,d.m33/v],b=this.change*this.change*(3-2*this.change);s.viewport(0,0,m,c),s.useProgram(i.program),s.activeTexture(s.TEXTURE0),s.bindTexture(s.TEXTURE_2D,this.from),s.uniform1i(l.a,0),s.activeTexture(s.TEXTURE1),s.bindTexture(s.TEXTURE_2D,this.to),s.uniform1i(l.b,1),s.activeTexture(s.TEXTURE2),s.bindTexture(s.TEXTURE_2D,this.page??i.blank),s.uniform1i(l.page,2);let{glass:E,color:k,page:T}=this.making??{glass:1,color:1,page:0};s.uniform4f(l.making,E,k,T,+!!this.making),s.uniformMatrix4fv(l.wall,!1,d.inverse().toFloat32Array()),s.uniform2f(l.span,...this.span),s.uniformMatrix4fv(l.pane,!1,this.sheet.inverse().toFloat32Array()),s.uniformMatrix4fv(l.seat,!1,d.toFloat32Array()),s.uniform2f(l.half_,...this.half),s.uniform4f(l.floor_,x,y,w,-(x*d.m41+y*d.m42+w*d.m43)),s.uniformMatrix4fv(l.back,!1,g.toFloat32Array()),s.uniformMatrix3fv(l.turn,!1,[p.m11,p.m12,p.m13,p.m21,p.m22,p.m23,p.m31,p.m32,p.m33].map(e=>e/u)),s.uniform2f(l.view,t,o),s.uniform1f(l.eye,this.eye),s.uniform1f(l.change,b),s.uniform2f(l.size,...f.size);let[_,M]=this.change<1?this.before:[0,0];if(s.uniform2f(l.reach,Math.max(_,f.reach[0]),Math.max(M,f.reach[1])),s.uniform1f(l.texel,1/f.k),s.uniform1f(l.px,1/(u*a)),s.uniform1f(l.thick,r.thick),s.uniform1f(l.bevel,r.bevel),s.uniform3f(l.tint,...r.tint),s.uniform1f(l.rise,Math.max(.02,this.rise)),s.uniform1f(l.shadow,1),s.uniform1f(l.clear_,this.clear),s.uniform1f(l.time,this.time),s.uniform1f(l.dark,this.dark),s.uniform2f(l.light,...this.light),s.uniform4i(l.most,44,20,6,5),s.drawArrays(s.TRIANGLE_STRIP,0,4),!n)return;let{canvas:R}=this;(R.width!==m||R.height!==c)&&(R.width=m,R.height=c),n.globalCompositeOperation="copy",n.drawImage(h,0,h.height-c,m,c,0,0,m,c);let{top:A,bottom:z}=h.getBoundingClientRect();i.front!==this&&z>0&&A<innerHeight&&i.front?.draw()}giveUp(){for(let e of(x=!0,this.shop.lost=!0,this.shop.pieces))e();this.shop.gl.getExtension("WEBGL_lose_context")?.loseContext()}remove(){if(this.removed)return;this.removed=!0;let{gl:e,pieces:t,canvas:o}=this.shop;for(let o of(t.delete(this.options.gone),this.shop.front===this&&(this.shop.front=null),[this.page,...this.spare,...[...this.kept.values()].map(e=>e.map)]))e.deleteTexture(o);t.size||(o.width=o.height=1)}put(e,{W:t,H:o},a){let{gl:i}=this.shop;for(let[r,n]of(i.bindTexture(i.TEXTURE_2D,e),i.texImage2D(i.TEXTURE_2D,0,i.RGBA16F,t,o,0,i.RGBA,i.FLOAT,a),[[i.TEXTURE_MIN_FILTER,i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]]))i.texParameteri(i.TEXTURE_2D,r,n)}}e.s(["CAP",0,.729,"THICK",0,.21,"createGlass",0,function(e,t){let n,s,l,h=x?null:(s=(n=document.querySelector("canvas[data-glass-main]"))??e,l=o&&o.canvas!==s&&!o.pieces.size&&(n||o.lost||!o.canvas.isConnected),(void 0===o||l)&&(o?.gl.getExtension("WEBGL_lose_context")?.loseContext(),o=function(e){let t=(0,a.startChip)(e,{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!t)return null;let o=t.createProgram(),n=t.getExtension("KHR_parallel_shader_compile");for(let[e,a]of[[t.VERTEX_SHADER,i],[t.FRAGMENT_SHADER,r]]){let i=t.createShader(e);t.shaderSource(i,a),t.compileShader(i),t.attachShader(o,i)}t.bindAttribLocation(o,0,"p"),t.linkProgram(o);let s=t.createTexture();t.bindTexture(t.TEXTURE_2D,s),t.texImage2D(t.TEXTURE_2D,0,t.R8,1,1,0,t.RED,t.UNSIGNED_BYTE,new Uint8Array(1)),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR);let l={canvas:e,gl:t,program:o,blank:s,at:{},lost:!1,last:null,front:null,pieces:new Set,built:new Promise(e=>{let a=()=>{if(n&&!t.isContextLost()&&!t.getProgramParameter(o,n.COMPLETION_STATUS_KHR))return void setTimeout(a,25);let i=!!t.getProgramParameter(o,t.LINK_STATUS),r=i?t.getProgramParameter(o,t.ACTIVE_UNIFORMS):0;for(let e=0;e<r;e++){let{name:a}=t.getActiveUniform(o,e);l.at[a]=t.getUniformLocation(o,a)}e(i)};setTimeout(a)})};return t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),e.addEventListener("webglcontextlost",()=>{for(let e of(l.lost=!0,l.pieces))e()}),l}(s)),o&&!o.lost?o:null);return h&&new w(e,h,{thick:.21,bevel:.2,tint:[3.9,2.5,.08],...t})},"fontReady",0,c,"linesFor",0,function(e,t,o){let a=e.trim().split(/\s+/),i=[[a.join(" ")]];for(let e=1;e<a.length;e++){i.push([a.slice(0,e).join(" "),a.slice(e).join(" ")]);for(let t=e+1;t<a.length;t++)i.push([a.slice(0,e).join(" "),a.slice(e,t).join(" "),a.slice(t).join(" ")])}return i.map(e=>{let{W:a,H:i}=f(e);return{lines:e,W:a,unit:Math.min(t/a,o/i)}}).reduce((e,t)=>t.unit>e.unit||t.unit===e.unit&&t.W<e.W?t:e)},"sizeOf",0,f],73617)}]);