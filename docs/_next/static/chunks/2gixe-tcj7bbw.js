(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72058,e=>{"use strict";let t=`#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, .9999, 1.);
}`,r=`
/* The site's charcoal, so the room has no edges. */
const vec3 INK = vec3(27., 28., 31.) / 255.;

/* A different value for each pixel, without a pattern anyone can see. */
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;async function a(e,t){let r=e.getExtension("KHR_parallel_shader_compile"),a=t.map(t=>{let r=e.createProgram();return t.forEach((t,a)=>{let o=e.createShader(a?e.FRAGMENT_SHADER:e.VERTEX_SHADER);e.shaderSource(o,t),e.compileShader(o),e.attachShader(r,o)}),e.linkProgram(r),r}),o=()=>r&&!e.isContextLost()&&a.some(t=>!e.getProgramParameter(t,r.COMPLETION_STATUS_KHR));do await new Promise(e=>setTimeout(e,20));while(o())let i=[];for(let t of a){if(!e.getProgramParameter(t,e.LINK_STATUS))return null;let r={},a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<a;o++){let{name:a}=e.getActiveUniform(t,o);r[a.replace(/\[0\]$/,"")]=e.getUniformLocation(t,a)}i.push({program:t,at:r})}return i}e.s(["fit",0,function(e,t,r,a){let[o,i]=[Math.round(t*a),Math.round(r*a)];(e.width!==o||e.height!==i)&&Object.assign(e,{width:o,height:i})},"lens",0,function({x:e,y:t,z:r,turn:a,open:o,shift:[i,n]},l){let[s,h]=[Math.cos(a),Math.sin(a)],[c,m]=[o*l,o],[d,f]=[1.0012507817385865,.10006253908692933],u=h*e+s*r;return{matrix:[s/c-h*i,-h*n,-h*d,-h,0,1/m,0,0,-h/c-s*i,-s*n,-s*d,-s,-(s*e-h*r)/c+u*i,-t/m+u*n,u*d-f,u],across:[s*c,0,-h*c],above:[0,m,0],ahead:[-h-s*c*i,-m*n,-s+h*c*i]}},"pictures",0,function(e){let t=e.getExtension("EXT_texture_filter_anisotropic"),r=t?Math.min(8,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0,a=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return a.canvas.width=a.canvas.height=1,a.imageSmoothingQuality="high",{longest:e.getParameter(e.MAX_TEXTURE_SIZE),hold(o){let i=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGB8,e.RGB,e.UNSIGNED_BYTE,o),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,r),a.drawImage(o,0,0,o.width,Math.min(o.height,o.width),0,0,1,1);let[n,l,s]=a.getImageData(0,0,1,1).data;return{texture:i,glow:[n/255,l/255,s/255]}},drop:t=>t&&e.deleteTexture(t.texture)}},"prepare",0,a,"roomVertex",0,t,"shared",0,r])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,r){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),o=a,i=0,n=!1,l=0,s=0,h=!1,c=[],m=160,d=!1,f=()=>{d=!1,e.resize(r.clientWidth,r.clientHeight,a)},u=e=>{a=e,d=!0};return{fit:f,refit:()=>d&&f(),felt(e,r){let d=e-i,f=!n;if(i=e,n=r,h||f)return!0;if(m>0)return m-=d,!0;c.push(d);let g=c.reduce((e,t)=>e+t,0);if(c.length<12&&(c.length<3||g<800))return!0;let p=c.sort((e,t)=>e-t)[c.length>>1];return(c=[],p<24)?(s=0,!0):!(l||s++)||(l&&p>.85*l?(h=!0,!(p>70)&&(u(o),!0)):a<=.8?(h=!0,p<=70):(l=p,o=a,u(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/p),.3,.88))),m=30,!0))}}}])},42295,e=>{"use strict";let t=new Set,r=!1,a=0;function o(e){let i=m((e-a)/1e3,0,.05);a=e;let n=!1;for(let r of t)n=r(i,e)||n;n?requestAnimationFrame(o):r=!1}function i(){r||(r=!0,a=performance.now(),requestAnimationFrame(o))}let n=!1,l={x:0,y:0,held:!1},s=!1,h=()=>matchMedia("(max-width: 53.75rem)").matches,c=()=>matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches,m=(e,t=0,r=1)=>Math.min(r,Math.max(t,e));e.s(["addMover",0,function(e){return t.add(e),n||(n=!0,addEventListener("scroll",i,{passive:!0}),addEventListener("resize",i)),i(),()=>void t.delete(e)},"clamp",0,m,"ease",0,(e,t)=>1-Math.exp(-e*t),"followPointer",0,function(){if(s)return;s=!0;let e=e=>{l.x=e.clientX/window.innerWidth*2-1,l.y=e.clientY/window.innerHeight*2-1,i()},t={passive:!0};for(let r of(addEventListener("pointermove",t=>("touch"!==t.pointerType||l.held)&&e(t),t),addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(l.held=!0,e(t))},t),["pointerup","pointercancel"]))addEventListener(r,e=>{"touch"===e.pointerType&&(Object.assign(l,{x:0,y:0,held:!1}),i())},t)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSideways",0,c,"isSmall",0,h,"isStacked",0,()=>h()&&!c(),"mix",0,(e,t,r)=>e+(t-e)*r,"pointer",0,l,"smooth",0,(e,t,r)=>{let a=m((r-e)/(t-e));return a*a*(3-2*a)},"wake",0,i])},49708,e=>{"use strict";var t=e.i(72058),r=e.i(71582),a=e.i(9921),o=e.i(42295),i=e.i(70663);let n=e=>`
${e} vec3 where;
${e} vec2 at;
flat ${e} float lit, page;`,l=`#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye, light;
uniform float radius;
out vec4 color;
${t.shared}
void main() {
  vec3 look = normalize(ray);
  vec3 wall = INK + light * .1 * exp(-look.y * look.y * 6.);
  vec3 c = wall;
  if (look.y < -.0004) {
    vec2 p = eye.xz - look.xz * eye.y / look.y;
    /* The floor is brightest right in front of the wall. */
    float off = max(radius - length(p), 0.);
    float behind = smoothstep(0., .5, length(p) - radius);
    vec3 ground = INK * .5 + light * .2 * exp(-off * .5);
    c = mix(ground, wall, max(behind, 1. - exp(-length(p - eye.xz) * .05)));
  }
  color = vec4(c + (grain(gl_FragCoord.xy) - .5) * .01, 1.);
}`,s=`#version 300 es
layout(location = 0) in vec2 corner;
uniform mat4 view;
/* For each: which way it is from the middle, how high its foot is, how much it's on, how far out it's come. */
uniform vec4 screens[18];
uniform int order[18];
uniform float radius, mirror, grow;
uniform vec2 size;
${n("out")}
void main() {
  int i = order[gl_InstanceID];
  vec4 it = screens[i];
  float across = corner.x * size.x * grow;
  float r = radius - it.w;
  vec2 ahead = vec2(sin(it.x), -cos(it.x));
  float bent = it.x + across / radius;
  vec2 flat_ = ahead * r + vec2(-ahead.y, ahead.x) * across;
  vec2 p = mix(vec2(sin(bent), -cos(bent)) * r, flat_, smoothstep(0., .2, it.w));
  float y = it.y + size.y * (.5 + (corner.y - .5) * grow);
  where = vec3(p.x, y * mirror, p.y);
  at = vec2(corner.x + .5, 1. - corner.y);
  lit = it.z;
  page = float(i);
  gl_Position = view * vec4(where, 1.);
}`,h=`#version 300 es
precision highp float;
precision mediump sampler2DArray;
${n("in")}
uniform sampler2DArray sites;
uniform vec3 eye;
uniform vec2 size;
uniform float mirror, glow;
out vec4 color;
${t.shared}
float edge(vec2 p, float r) {
  vec2 q = abs(p - .5) * size - size * .5 + r;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r;
}
void main() {
  if (glow > 0.) {
    /* The light around it, in whatever color it comes to. */
    vec2 p = (at - .5) * 2.;
    float fall = pow(max(1. - dot(p, p), 0.), 2.);
    color = vec4(textureLod(sites, vec3(.5, .5, page), 9.).rgb * fall * glow * lit, 0.);
    return;
  }
  if (mirror < 0.) {
    /* The floor is polished, not a mirror: the further up it reflects, the softer it gets. */
    float high = -where.y;
    float soft = .02 + high * .11;
    float turn = grain(gl_FragCoord.xy) * 6.2832;
    vec3 c = vec3(0);
    for (int i = 0; i < 6; i++) {
      float a = turn + float(i) * 2.4;
      vec2 off = vec2(cos(a) * .6, sin(a) * 1.4) * soft * sqrt((float(i) + .5) / 6.);
      c += texture(sites, vec3(clamp(at + off, .01, .99), page), min(1.2 + high * 2., 4.)).rgb;
    }
    float d = edge(at, .05);
    c *= smoothstep(soft * .8, -soft * .8, d) / 6.;
    color = vec4(c * lit * .52 * exp(-high * .95), 0.);
    return;
  }
  float d = edge(at, .045);
  float pixel = fwidth(d);
  float solid = clamp(.5 - d / pixel, 0., 1.);
  vec3 c = texture(sites, vec3(at, page), -.6).rgb;
  /* Switched off, it's dark glass. */
  c = mix(INK * .72 + .02 * (1. - at.y), c, lit);
  c += .16 * (1. - smoothstep(0., 1.8, -d / pixel)) * (.35 + lit);
  color = vec4(c, 1.) * solid;
}`;async function c(e,r,a){let o=(0,i.startChip)(e,i.solid);if(!o)return null;e.addEventListener("webglcontextlost",a);let n=await (0,t.prepare)(o,[[t.roomVertex,l],[s,h]]);if(!n)return null;let[c,m]=n,d=Array.from({length:15},(e,t)=>[t/14-.5,0,t/14-.5,1]).flat();return o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3,...d]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),{hold(e,t){let r=e.width/t,a=e.height/(18/t),i=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});Object.assign(i.canvas,{width:r,height:a}),o.bindTexture(o.TEXTURE_2D_ARRAY,o.createTexture()),o.texStorage3D(o.TEXTURE_2D_ARRAY,Math.floor(Math.log2(Math.max(r,a)))+1,o.RGBA8,r,a,18);for(let n=0;n<18;n++)i.drawImage(e,-(n%t)*r,-Math.floor(n/t)*a),o.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,n,r,a,1,o.RGBA,o.UNSIGNED_BYTE,i.canvas);o.generateMipmap(o.TEXTURE_2D_ARRAY),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D_ARRAY,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE);let n=o.getExtension("EXT_texture_filter_anisotropic");if(n){let e=Math.min(8,o.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT));o.texParameterf(o.TEXTURE_2D_ARRAY,n.TEXTURE_MAX_ANISOTROPY_EXT,e)}},resize:(r,a,o)=>(0,t.fit)(e,r,a,o),draw(a,i,n){let{matrix:l,across:s,above:h,ahead:d}=(0,t.lens)(i,e.width/e.height);o.viewport(0,0,e.width,e.height),o.disable(o.BLEND),o.useProgram(c.program),o.uniform3f(c.at.across,...s),o.uniform3f(c.at.above,...h),o.uniform3f(c.at.ahead,...d),o.uniform3f(c.at.eye,i.x,i.y,i.z),o.uniform3f(c.at.light,...n),o.uniform1f(c.at.radius,r.radius),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.BLEND),o.useProgram(m.program),o.uniformMatrix4fv(m.at.view,!1,l),o.uniform4fv(m.at.screens,a.flatMap(({way:e,foot:t,lit:r,out:a})=>[e,t,r,a]));let f=a.map((e,t)=>t).sort((e,t)=>a[e].out-a[t].out);o.uniform1iv(m.at.order,f),o.uniform1f(m.at.radius,r.radius),o.uniform2f(m.at.size,r.wide,r.tall);let u=(e,t,r)=>{o.uniform1f(m.at.mirror,e),o.uniform1f(m.at.grow,t),o.uniform1f(m.at.glow,r),o.drawArraysInstanced(o.TRIANGLE_STRIP,3,30,18)};u(-1,1,0),u(1,2.1,.2),u(1,1,0)},remove(){e.removeEventListener("webglcontextlost",a),o.getExtension("WEBGL_lose_context")?.loseContext()}}}let m=(1.6+.09)/5.6;function d(e,[t,r],a,o,i){let n=([a,o,i],n)=>{let l=[0,1,3].map(t=>e[t]*a+e[t+4]*o+e[t+8]*i+e[t+12]*n);return[(l[0]+l[2])/2*t,(l[2]-l[1])/2*r,l[2]]},[l,s,h]=[n(o,0),n(i,0),n(a,1)];if(h[2]<.05)return"scale(0)";let c=([e,t,r])=>`${(e/h[2]).toFixed(6)},${(t/h[2]).toFixed(6)},0,${(r/h[2]).toFixed(9)}`;return`matrix3d(${c(l)},${c(s)},0,0,1,0,${c(h)})`}async function f(e,i){let n=e.querySelector(".wall-stage"),l=n.querySelector("canvas"),s=e.querySelector(".wall-space"),h=[...e.querySelectorAll(".wall-names li")],f=e.querySelector(".wall-close"),u=(0,o.isCalm)(),g=await c(l,{radius:5.6,wide:1.6,tall:1},i);if(!g||!e.isConnected)return g?.remove(),e.isConnected&&i(),null;let p=[];try{let t=await fetch((0,a.default)({src:"/made/sites.jpg",width:(0,o.isSmall)()?1920:3072})),r=await createImageBitmap(await t.blob());if(!e.isConnected)return g.remove(),null;g.hold(r,6);let i=document.createElement("canvas").getContext("2d");Object.assign(i.canvas,{width:6,height:3}),i.imageSmoothingQuality="high",i.drawImage(r,0,0,6,3);let{data:n}=i.getImageData(0,0,6,3);for(let e=0;e<18;e++)p.push([0,1,2].map(t=>n[4*e+t]/255));r.close()}catch{return g.remove(),i(),null}let w=(0,r.createPace)(g,l),v=h.map((e,t)=>({way:(t%6-2.5)*m,foot:0,lit:0,out:0})),E=[1,1],x=!1,T=.5,_=1.6,y=100,R=.2,M=1.8,A=1,b=0,P={top:0,height:1,width:1},X={top:0,height:1,width:1};function S(){let t=n.getBoundingClientRect(),r=s.getBoundingClientRect();E=[t.width,t.height],X={...P={top:r.top-t.top,height:r.height,width:r.width},height:(0,o.clamp)(innerHeight-r.top-scrollY-8,.75*P.height,P.height)};let a=(x=(0,o.isSmall)())?23:27;_=x?.6:1.7,y=(P.height*(x?.9:.8)-3*a)/3,R=a/y,T=E[1]/(2*y*(5.6+_));let i=.08+R;v.forEach((e,t)=>e.foot=i+(2-Math.floor(t/6))*(1+R)),M=i-R+3*(1+R)/2,A=(x?.12:.27)*3*(1+R);let l=Math.round(1.6*y);for(let e of h)e.style.width=`${l}px`;b=x?-(0,o.clamp)((6-E[0]/(y*(1.6+.09)))/2)*m:0,e.style.setProperty("--near",`${Math.round(1.6*I())}px`)}let I=()=>Math.min((X.height-(x?58:76))*.94,P.width*(x?.92:.6)/1.6),U=null,L=-1,D=null,N=-1,O={x:0,y:0},C=1,F={now:0,held:!1,from:0,at:0},B={way:{now:0,speed:0},r:{now:0,speed:0},y:{now:0,speed:0},rise:{now:0,speed:0}};function z(){let e=P.top+P.height*(x?.48:.45),t={way:b+F.now,r:-_,y:M+A,rise:1-2*e/E[1]+A/(T*(5.6+_))};if(!U?.length)return t;let r=U.map(e=>e%6),a=U.map(e=>Math.floor(e/6)),[o,i,n,l]=[Math.min(...r),Math.max(...r),Math.min(...a),Math.max(...a)],s=((o+i)/2-2.5)*m;if(i-o>+!x)return{...t,way:x?s:.4*s};let h=1===U.length,c=(l-n+1)*(1+R),d=h?I():Math.min(.92*P.height/c,.94*P.width/((i-o+1)*(1.6+.09)),I()),f=v[6*l+o].foot,u=h?f+.5:f-R+c/2,g=h?X.top+(X.height-(x?58:76))/2:P.top+P.height/2;return{way:s,r:5.6-.34*!!h-E[1]/(2*T*d),y:u,rise:1-2*g/E[1]}}function Y({way:e,foot:t,out:r},a){let i=5.6-r,n=(0,o.smooth)(0,.2,r),[l,s]=[-1,1].map(t=>{let r=e+.8*t/5.6;return[(0,o.mix)(Math.sin(r)*i,Math.sin(e)*i+.8*Math.cos(e)*t,n),(0,o.mix)(-Math.cos(r)*i,-Math.cos(e)*i+.8*Math.sin(e)*t,n)]});return[[l[0],t+1,l[1]],[(s[0]-l[0])/a,0,(s[1]-l[1])/a],[0,-1.6/a,0]]}S();{let e=z();for(let t of["way","r","y","rise"])B[t].now=e[t]}let k=(0,o.addMover)((r,a)=>{let n,l,s,c=e.getBoundingClientRect();if(c.bottom<-40||c.top>innerHeight+40)return!1;let m=!u&&(0,o.hasMouse)(),R=!1;if(x&&!F.held){let e=(0,o.clamp)(-c.top/(.8*c.height)),t=u?0:-(e*b*4);R=Math.abs(F.now-t)>5e-4,F.now=R?(0,o.mix)(F.now,t,(0,o.ease)(r,6)):t}O.x=(0,o.mix)(O.x,m?o.pointer.x:0,(0,o.ease)(r,4)),O.y=(0,o.mix)(O.y,m?o.pointer.y:0,(0,o.ease)(r,4));let M=z(),A=0;for(let e of["way","r","y","rise"])u?Object.assign(B[e],{now:M[e],speed:0}):function(e,t,r){let a=e.now-t,o=(e.speed+3.6*a)*r,i=Math.exp(-3.6*r);e.speed=(e.speed-3.6*o)*i,e.now=t+(a+o)*i}(B[e],M[e],r),A=Math.max(A,Math.abs(B[e].now-M[e])),Math.abs(B[e].now-M[e])+Math.abs(B[e].speed)<4e-4&&Object.assign(B[e],{now:M[e],speed:0});C=(0,o.mix)(C,+(U?.length!==1),u?1:(0,o.ease)(r,9));let P=(n=null===D||u?99:(performance.now()-D)/1e3,l=U?.length===1?U[0]:-1,s=!1,v.forEach((e,t)=>{let a=(0,o.smooth)(0,.55,n-.1-(5-t%6)*.16-.1*Math.floor(t/6)),i=!U||U.includes(t),h=m&&L>=0&&!U?.length,c=(i?h&&L!==t?.42:1:U.length?.07:.2)*a,d=t===l?.34:h&&L===t?.1:0,f=u?1:(0,o.ease)(r,7);s||=Math.abs(e.lit-c)>.004||Math.abs(e.out-d)>.002,e.lit=.004>Math.abs(e.lit-c)?c:(0,o.mix)(e.lit,c,n<2?1:f),e.out=.002>Math.abs(e.out-d)?d:(0,o.mix)(e.out,d,f)}),s);!function(e){let r,a,i,n;w.refit();let l=(r=.5*(1-(u?1:null===D?0:(0,o.clamp)((performance.now()-D)/1e3/2.4)))**3,a=(0,o.smooth)(-_,5.6-2.4,B.r.now),i=B.way.now+r+O.x*(0,o.mix)(.13*!x,.02,a),{x:Math.sin(i)*(n=B.r.now-1.6*r),z:-Math.cos(i)*n,y:B.y.now+O.y*(0,o.mix)(-.1,-.03,a),turn:-i,open:T,shift:[0,B.rise.now]}),{matrix:s}=(0,t.lens)(l,E[0]/E[1]),c=[0,0,0],m=.001;v.forEach((e,t)=>{let r=e.lit*Math.max(0,Math.cos(e.way+l.turn))**6;for(let e of(m+=r,[0,1,2]))c[e]+=p[t][e]*r});let R=Math.min(1,m/3);g.draw(v,l,c.map(e=>e/m*R));let M=Math.round(1.6*y);h.forEach((e,t)=>{e.style.transform=d(s,E,...Y(v[t],M)),e.style.setProperty("--lit",((0,o.smooth)(.1,.9,v[t].lit)*C).toFixed(3))}),N<0||(f.style.transform=d(s,E,...Y(v[N],Math.round(1.6*I()))),e&&U?.[0]===N?f.dataset.near="":delete f.dataset.near)}(A<.02);let X=Math.abs(O.x-(m?o.pointer.x:0))+Math.abs(O.y-(m?o.pointer.y:0))>.003,S=P||R||A>4e-4||X||F.held||null!==D&&!u&&a-D<3e3;return w.felt(a,S)||i(),S}),$=new ResizeObserver(()=>{let e=E;S(),(e[0]!==E[0]||Math.abs(e[1]-E[1])>2)&&w.fit(),(0,o.wake)()});$.observe(n),$.observe(s),(0,o.followPointer)();let q=e=>{!x||U?.length||Object.assign(F,{held:!0,from:e.clientX,at:F.now})},G=e=>{if(!F.held)return;let t=b+F.at-(e.clientX-F.from)/y/5.6*1.1;F.now=(0,o.clamp)(t,-(2.5*m),2.5*m)-b,(0,o.wake)()},j=()=>{F.held=!1,(0,o.wake)()};return n.addEventListener("pointerdown",q,{passive:!0}),addEventListener("pointermove",G,{passive:!0}),addEventListener("pointerup",j),addEventListener("pointercancel",j),w.fit(),D=performance.now(),e.dataset.running="",(0,o.wake)(),{go(e){U=e,e?.length===1&&(N=e[0]),(0,o.wake)()},point(e){L=e,(0,o.wake)()},remove(){for(let{style:e}of(k(),$.disconnect(),n.removeEventListener("pointerdown",q),removeEventListener("pointermove",G),removeEventListener("pointerup",j),removeEventListener("pointercancel",j),g.remove(),h))for(let t of["width","transform","--lit"])e.removeProperty(t);delete e.dataset.running}}}e.s(["runWall",0,f],49708)}]);