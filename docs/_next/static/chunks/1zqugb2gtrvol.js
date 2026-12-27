(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72058,e=>{"use strict";let t=`#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, .9999, 1.);
}`,a=`
/* The site's charcoal, so the room has no edges. */
const vec3 INK = vec3(27., 28., 31.) / 255.;

/* A different value for each pixel, without a pattern anyone can see. */
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;async function o(e,t){let a=e.getExtension("KHR_parallel_shader_compile"),o=t.map(t=>{let a=e.createProgram();return t.forEach((t,o)=>{let i=e.createShader(o?e.FRAGMENT_SHADER:e.VERTEX_SHADER);e.shaderSource(i,t),e.compileShader(i),e.attachShader(a,i)}),e.linkProgram(a),a}),i=()=>a&&!e.isContextLost()&&o.some(t=>!e.getProgramParameter(t,a.COMPLETION_STATUS_KHR));do await new Promise(e=>setTimeout(e,20));while(i())let r=[];for(let t of o){if(!e.getProgramParameter(t,e.LINK_STATUS))return null;let a={},o=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<o;i++){let{name:o}=e.getActiveUniform(t,i);a[o.replace(/\[0\]$/,"")]=e.getUniformLocation(t,o)}r.push({program:t,at:a})}return r}e.s(["fit",0,function(e,t,a,o){let[i,r]=[Math.round(t*o),Math.round(a*o)];(e.width!==i||e.height!==r)&&Object.assign(e,{width:i,height:r})},"lens",0,function({x:e,y:t,z:a,turn:o,open:i,shift:[r,n]},l){let[s,c]=[Math.cos(o),Math.sin(o)],[h,f]=[i*l,i],[m,u]=[1.0012507817385865,.10006253908692933],d=c*e+s*a;return{matrix:[s/h-c*r,-c*n,-c*m,-c,0,1/f,0,0,-c/h-s*r,-s*n,-s*m,-s,-(s*e-c*a)/h+d*r,-t/f+d*n,d*m-u,d],across:[s*h,0,-c*h],above:[0,f,0],ahead:[-c-s*h*r,-f*n,-s+c*h*r]}},"pictures",0,function(e){let t=e.getExtension("EXT_texture_filter_anisotropic"),a=t?Math.min(8,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0,o=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return o.canvas.width=o.canvas.height=1,o.imageSmoothingQuality="high",{longest:e.getParameter(e.MAX_TEXTURE_SIZE),hold(i){let r=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGB8,e.RGB,e.UNSIGNED_BYTE,i),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,a),o.drawImage(i,0,0,i.width,Math.min(i.height,i.width),0,0,1,1);let[n,l,s]=o.getImageData(0,0,1,1).data;return{texture:r,glow:[n/255,l/255,s/255]}},drop:t=>t&&e.deleteTexture(t.texture)}},"prepare",0,o,"roomVertex",0,t,"shared",0,a])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,a){let o=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),i=o,r=0,n=!1,l=0,s=0,c=!1,h=[],f=160,m=!1,u=()=>{m=!1,e.resize(a.clientWidth,a.clientHeight,o)},d=e=>{o=e,m=!0};return{fit:u,refit:()=>m&&u(),felt(e,a){let m=e-r,u=!n;if(r=e,n=a,c||u)return!0;if(f>0)return f-=m,!0;h.push(m);let p=h.reduce((e,t)=>e+t,0);if(h.length<12&&(h.length<3||p<800))return!0;let g=h.sort((e,t)=>e-t)[h.length>>1];return(h=[],g<24)?(s=0,!0):!(l||s++)||(l&&g>.85*l?(c=!0,!(g>70)&&(d(i),!0)):o<=.8?(c=!0,g<=70):(l=g,i=o,d(Math.max(.8,o*(0,t.clamp)(Math.sqrt(14/g),.3,.88))),f=30,!0))}}}])},42295,e=>{"use strict";let t=new Set,a=!1,o=0;function i(e){let r=f((e-o)/1e3,0,.05);o=e;let n=!1;for(let a of t)n=a(r,e)||n;n?requestAnimationFrame(i):a=!1}function r(){a||(a=!0,o=performance.now(),requestAnimationFrame(i))}let n=!1,l={x:0,y:0,held:!1},s=!1,c=()=>matchMedia("(max-width: 53.75rem)").matches,h=()=>matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches,f=(e,t=0,a=1)=>Math.min(a,Math.max(t,e));e.s(["addMover",0,function(e){return t.add(e),n||(n=!0,addEventListener("scroll",r,{passive:!0}),addEventListener("resize",r)),r(),()=>void t.delete(e)},"clamp",0,f,"ease",0,(e,t)=>1-Math.exp(-e*t),"followPointer",0,function(){if(s)return;s=!0;let e=e=>{l.x=e.clientX/window.innerWidth*2-1,l.y=e.clientY/window.innerHeight*2-1,r()},t={passive:!0};for(let a of(addEventListener("pointermove",t=>("touch"!==t.pointerType||l.held)&&e(t),t),addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(l.held=!0,e(t))},t),["pointerup","pointercancel"]))addEventListener(a,e=>{"touch"===e.pointerType&&(Object.assign(l,{x:0,y:0,held:!1}),r())},t)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSideways",0,h,"isSmall",0,c,"isStacked",0,()=>c()&&!h(),"mix",0,(e,t,a)=>e+(t-e)*a,"pointer",0,l,"smooth",0,(e,t,a)=>{let o=f((a-e)/(t-e));return o*o*(3-2*o)},"wake",0,r])},20265,e=>{"use strict";var t=e.i(9921),a=e.i(71582),o=e.i(42295),i=e.i(38569),r=e.i(70663),n=e.i(72058);let l=`#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye, room;
uniform vec2 focus;
uniform vec4 feet[12];
uniform vec4 beams[12];
uniform int count;
out vec4 color;
${n.shared}
void main() {
  vec3 look = normalize(ray);
  float facing = dot(normalize(look.xz), normalize(focus - eye.xz));
  /* The far wall glows low down, behind whatever you're looking at. */
  vec3 wall = INK + room * exp(-look.y * look.y * 7.) * smoothstep(.7, 1., facing) * .62;
  vec3 c = wall;
  if (look.y < -.0004) {
    vec2 p = eye.xz - look.xz * eye.y / look.y;
    vec2 off = p - focus;
    vec3 ground = INK * .58 + room * .34 * exp(-dot(off, off) * .16);
    for (int i = 0; i < count; i++) {
      vec2 d = p - feet[i].xy;
      float along = dot(d, vec2(feet[i].z, -feet[i].w));
      float out_ = dot(d, vec2(feet[i].w, feet[i].z));
      float past = max(abs(along) - beams[i].w * .5, 0.);
      ground += beams[i].rgb * .3 * exp(-past * past * 5. - out_ * out_ * 1.2) * smoothstep(-.3, .12, out_);
    }
    c = mix(wall, ground, exp(-length(p - eye.xz) * .075));
  }
  color = vec4(c + (grain(gl_FragCoord.xy) - .5) * .008, 1.);
}`,s=`#version 300 es
layout(location = 0) in vec3 corner;
layout(location = 1) in float side;
uniform mat4 view;
/* Where it stands and how it's turned; how wide, high and deep it is, and how tall the whole page is. */
uniform vec4 foot, size;
uniform float mirror;
out vec3 where;
out vec2 at;
out float high, into;
flat out float face;
void main() {
  vec3 p = corner * size.xyz;
  where = vec3(foot.x + p.x * foot.z + p.z * foot.w, p.y * mirror, foot.y - p.x * foot.w + p.z * foot.z);
  at = vec2(corner.x + .5, (size.y - p.y) / size.w);
  high = p.y;
  into = -corner.z;
  face = side;
  gl_Position = view * vec4(where, 1.);
}`,c=`#version 300 es
precision highp float;
in vec3 where;
in vec2 at;
in float high, into;
flat in float face;
uniform sampler2D page, close;
uniform vec3 eye, haze;
uniform vec4 size;
uniform float clear, lit, mirror;
out vec4 color;
${n.shared}
float cell(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(cell(i), cell(i + vec2(1, 0)), f.x), mix(cell(i + vec2(0, 1)), cell(i + 1.), f.x), f.y);
}
vec3 see(vec2 p, float blur) {
  return mix(texture(page, p, blur).rgb, texture(close, p, blur).rgb, clear);
}
void main() {
  float away = distance(eye, where);
  float fog = exp(-max(away - 2.4, 0.) * .06);
  vec3 c;
  if (mirror < 0.) {
    /* The floor is polished, not a mirror: the further up it reflects, the softer it gets. */
    vec3 hit = mix(eye, where, eye.y / (eye.y - where.y));
    float wear = noise(hit.xz * 5.) * .35 + noise(hit.xz * vec2(46., 17.)) * .65;
    float soft = .012 + high * .1 * (.8 + wear * .4);
    float turn = grain(gl_FragCoord.xy) * 6.2832;
    float bias = 1.4 + min(high * 3., 3.4);
    c = vec3(0);
    if (face < .5) {
      for (int i = 0; i < 5; i++) {
        float a = turn + float(i) * 2.4;
        vec2 step_ = vec2(cos(a) * .5, sin(a) * 1.3) * soft * sqrt((float(i) + .5) / 5.);
        c += see(clamp(at + step_ * vec2(1. / size.x, 1. / size.w), .003, .997), bias);
      }
      c *= .2;
      float edge = smoothstep(0., soft * 1.4 / size.x + .002, min(at.x, 1. - at.x));
      c *= edge;
    } else {
      c = see(vec2(face < 1.5 ? .01 : .99, at.y), 5.) * .3 * (1. - into * .6);
    }
    float shine = .6 * exp(-high * 1.05) * (.84 + wear * .26);
    /* No cover, only light, so it adds to the floor. */
    color = vec4(c * lit * shine * fog, 0.);
    return;
  }
  if (face < .5) {
    c = see(at, -.35);
    /* A bright rim, so a dark page doesn't melt into a dark room. */
    vec2 edge = min(at, vec2(1. - at.x, 9.)) * vec2(size.x, size.w);
    vec2 pixel = fwidth(at) * vec2(size.x, size.w);
    c += .2 * (1. - smoothstep(0., 1.6, min(edge.x / pixel.x, edge.y / pixel.y)));
  } else {
    /* The sides are lit from inside by the edge of the page. */
    vec2 rim = face < 1.5 ? vec2(.012, at.y) : face < 2.5 ? vec2(.988, at.y) : vec2(at.x, .004);
    c = see(rim, 4.5) * (face > 2.5 ? .8 : .5) * (1. - into * .75) + .035;
    c += .22 * (1. - smoothstep(0., .035, into));
  }
  /* Switched off, it's dark glass you can see through. */
  float solid = mix(.16, 1., smoothstep(0., .6, lit));
  c = mix(INK * .9, c, lit);
  color = vec4(mix(haze, c, fog) * solid, solid);
}`,h=new Float32Array([[[-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0]],[[-.5,0,-1],[-.5,0,0],[-.5,1,0],[-.5,1,-1]],[[.5,0,0],[.5,0,-1],[.5,1,-1],[.5,1,0]],[[-.5,1,0],[.5,1,0],[.5,1,-1],[-.5,1,-1]]].flatMap((e,t)=>[0,1,2,0,2,3].flatMap(a=>[...e[a],t])));async function f(e,t){let a=(0,r.startChip)(e,r.solid);if(!a)return null;let o=()=>t();e.addEventListener("webglcontextlost",o);let i=await (0,n.prepare)(a,[[n.roomVertex,l],[s,c]]);if(!i)return null;let[f,m]=i;a.bindBuffer(a.ARRAY_BUFFER,a.createBuffer()),a.bufferData(a.ARRAY_BUFFER,new Float32Array([-1,-1,0,9,3,-1,0,9,-1,3,0,9,...h]),a.STATIC_DRAW),a.enableVertexAttribArray(0),a.enableVertexAttribArray(1),a.vertexAttribPointer(0,3,a.FLOAT,!1,16,0),a.vertexAttribPointer(1,1,a.FLOAT,!1,16,12),a.enable(a.DEPTH_TEST),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA),a.useProgram(m.program),a.uniform1i(m.at.close,1);let{longest:u,hold:d,drop:p}=(0,n.pictures)(a);return{longest:u,hold:d,drop:p,resize:(t,a,o)=>(0,n.fit)(e,t,a,o),draw(t,o,i,r){let{matrix:l,across:s,above:c,ahead:u}=(0,n.lens)(o,e.width/e.height);a.viewport(0,0,e.width,e.height);let d=t.filter(({page:e,lit:t})=>e&&t>.01).slice(0,12);a.useProgram(f.program),a.disable(a.DEPTH_TEST),a.uniform3f(f.at.across,...s),a.uniform3f(f.at.above,...c),a.uniform3f(f.at.ahead,...u),a.uniform3f(f.at.eye,o.x,o.y,o.z),a.uniform3f(f.at.room,...i),a.uniform2f(f.at.focus,...r),a.uniform1i(f.at.count,d.length),d.length&&(a.uniform4fv(f.at.feet,d.flatMap(({x:e,z:t,turn:a})=>[e,t,Math.cos(a),Math.sin(a)])),a.uniform4fv(f.at.beams,d.flatMap(({page:e,lit:t,wide:a})=>[...e.glow.map(e=>e*t),a]))),a.drawArrays(a.TRIANGLES,0,3),a.enable(a.DEPTH_TEST);let[p,g]=[Math.cos(o.turn),Math.sin(o.turn)],x=(e,t)=>-(g*(e-o.x)+p*(t-o.z)),v=[...d].sort((e,t)=>x(e.x,e.z)-x(t.x,t.z)).filter(({up:e})=>e>.002);for(let e of(a.useProgram(m.program),a.uniformMatrix4fv(m.at.view,!1,l),a.uniform3f(m.at.eye,o.x,o.y,o.z),a.enable(a.BLEND),a.uniform3f(m.at.haze,27/255+.3*i[0],28/255+.3*i[1],31/255+.3*i[2]),[-1,1]))for(let t of(a.clear(a.DEPTH_BUFFER_BIT),a.uniform1f(m.at.mirror,e),v))a.uniform4f(m.at.foot,t.x,t.z,Math.cos(t.turn),Math.sin(t.turn)),a.uniform4f(m.at.size,t.wide,t.up,t.deep,t.tall),a.uniform1f(m.at.lit,t.lit),a.uniform1f(m.at.clear,t.close?t.clear:0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,(t.close??t.page).texture),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,t.page.texture),a.drawArrays(a.TRIANGLES,3,h.length/4);a.disable(a.BLEND)},remove(){e.removeEventListener("webglcontextlost",o),a.getExtension("WEBGL_lose_context")?.loseContext()}}}let m=Math.PI/180,u=[.15,.19,.34],d=[.1,.17,.52],p=[3.1,2.5,3.2,3.7,2.8,3.3,2.4,3.6,3,3.4];async function g(e,r,n){let l=e.querySelector(".sky-stage"),s=l.querySelector("canvas"),c=[...e.querySelectorAll("[data-stop]")],h=(0,o.isCalm)(),g=r.length+1,x=!r.length,v=+(r.length<p.length-1),w=v+r.length,y=x?w+1:w,M=await f(s,n);if(!M||!e.isConnected)return M?.remove(),e.isConnected&&n(),null;let E=(0,a.createPace)(M,s),T=(e,t,a)=>({...{x:-.98*a,z:-1.35*a+(a%2?-.22:.22),turn:(-9+(a%3-1)*5)*m},wide:t,deep:.17*t,tall:t*e.height/e.width,up:0,lit:1,page:null,close:null,clear:0}),b=[...r.map((e,t)=>T(e.computer,1,v+t)),T({src:"",width:640,height:2240},1,y)],_=p.flatMap((e,t)=>t<w||t===y?[]:[{...T({src:"",width:1,height:e},1,t),page:M.hold(function(e,t){let a=document.createElement("canvas"),[o,i]=[384,Math.round(384*t)];Object.assign(a,{width:o,height:i});let r=a.getContext("2d"),n=r.createLinearGradient(0,0,0,i);n.addColorStop(0,"#28305a"),n.addColorStop(.5,"#1b2140"),n.addColorStop(1,"#14182b"),r.fillStyle=n,r.fillRect(0,0,o,i),r.fillStyle="rgb(150 172 255 / 0.17)";let l=(e,t,a,o,i=5)=>{r.beginPath(),r.roundRect(e,t,a,o,i),r.fill()};for(let e of(l(24,22,74,13),[238,278,318]))l(e,24,28,9);let[s,c]=[[[24,78,176],[222,74,138,170]],[[24,270,300],[24,66,336,176]],[[186,84,174],[24,74,138,176]],[[24,76,260],[24,214,336,150]]][e%4],[h,f,m]=s;l(h,f,m,25),l(h,f+37,.72*m,25),l(h,f+82,78,24,12),l(...c,9);for(let[t,a]=[e,Math.max(f+142,c[1]+c[3]+48)];a<i-90;t++)if(t%3==0){for(let e of[24,142,260])l(e,a,100,92,8);a+=138}else if(t%3==1){for(let[e,t]of(l(24,a,190,18),[336,306,324,210].entries()))l(24,a+36+18*e,t,7);a+=142}else{for(let[e,t]of(l(24,a,160,118,8),l(206,a+8,130,16),[154,140,92].entries()))l(206,a+40+18*e,t,7);a+=166}return a}(t,e))}]),z=r.map((e,t)=>{let a=T(e.phone,.3046875,v+t),[o,i]=[Math.cos(a.turn),Math.sin(a.turn)],[r,n]=[.51,.36];return{...a,x:a.x+r*o+n*i,z:a.z-r*i+n*o,turn:a.turn-6*m,deep:.045}}),R=[u,...r.map(e=>{let t;return[(t=parseInt(e.room.slice(1),16))>>16,t>>8&255,255&t].map(e=>e/255)}),d],S=!1,A=new Map;function P(e,a,i,r){let n=A.get(e)??{};return A.set(e,n),n[a]??=(async()=>{try{let n=await createImageBitmap(await (await fetch((0,t.default)({src:i.src,width:r}))).blob());if(S)return;e[a]=M.hold(n),n.close(),(0,o.wake)()}catch{}})()}function C(e,t){e[t]&&(M.drop(e[t]),e[t]=null,delete A.get(e)[t])}let k=-1,I=null,U=!1,L=0,X=0,F=-1,D=b.map(()=>0),N={x:0,y:0};function B(){let{beside:t,line:a}=(0,i.readingLine)(l);return(0,i.along)(c.map((i,r)=>{let{top:n,height:l}=i.getBoundingClientRect();return r?t||!(0,o.isStacked)()?n+l/2-((0,o.isStacked)()?a:innerHeight/2):n+Math.max(Math.min(l/2,190),a-G)-a:e.getBoundingClientRect().top}))}let O={x:-1.66,y:.42,z:3.05,turn:9*m,open:.5},H=Math.min(...[...b.slice(0,-1),..._].map(e=>{let t=e.wide/2,[a,o]=[e.x-t*Math.cos(e.turn)-O.x,e.z+t*Math.sin(e.turn)-O.z],[i,r]=[Math.cos(O.turn),Math.sin(O.turn)];return-((i*a-r*o)/(r*a+i*o))})),$=0,G=0;function W(){G=parseFloat(getComputedStyle(c[1]).scrollMarginTop)+parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);let t=e.getBoundingClientRect().top,a=document.createRange();for(let o of($=0,e.querySelectorAll(".sky-top :is(p, a), .sky-names a"))){a.selectNodeContents(o);let e=a.getBoundingClientRect();e.top-t<l.clientHeight&&($=Math.max($,e.right))}}function q(e,t,a){let i=(0,o.isStacked)();if(!e)return i?{x:-1.42,y:.4,z:2.5,turn:7*m,open:.63,shift:[.16,-.46]}:{...O,shift:[Math.max(.17,($+24)/t*2-1-H*a/(O.open*t)),-.34]};let r=b[e-1],n=z[e-1]??r,l=e===g?0:L,[s,c]=[Math.cos(r.turn),Math.sin(r.turn)],h=i?Math.min(.58*t,.6*a):Math.min(.42*t,.68*a),f=i?Math.min(1.7*t,1.55*a):Math.min(.7*t,1.05*a),u=a/(.78*(0,o.mix)(h,f,l)),d=i?.1:.12,p=(0,o.mix)(r.x+s*(e===g?0:d),n.x,l),x=(0,o.mix)(r.z-c*(e===g?0:d),n.z,l),v=r.turn-(i?20:25)*m+4*l*m,w=(0,o.mix)(.55,.42,l);return{x:p+Math.sin(v)*u,y:w,z:x+Math.cos(v)*u,turn:v,open:.39,shift:[i?-.06:.36,(i?-.5:-.62)+w/(.39*u)]}}let K=()=>h?1:null===I?0:1-(1-(0,o.clamp)((performance.now()-I)/1e3/2.2))**4;W();let V=q(0,l.clientWidth,l.clientHeight),Y=(0,o.addMover)((t,a)=>{let i,s,c=e.getBoundingClientRect();if(c.bottom<-40||c.top>innerHeight+40)return!1;let f=h?Math.round(B()):B();k=h||k<0||4e-4>Math.abs(f-k)?f:(0,o.mix)(k,f,(0,o.ease)(t,6)),L=h||.002>Math.abs(X-L)?X:(0,o.mix)(L,X,(0,o.ease)(t,5));let u=!h&&(0,o.hasMouse)();N.x=(0,o.mix)(N.x,u?o.pointer.x:0,(0,o.ease)(t,4)),N.y=(0,o.mix)(N.y,u?o.pointer.y:0,(0,o.ease)(t,4));let d=!1;D.forEach((e,a)=>{let i=+(a===F);D[a]=h||.01>Math.abs(i-e)?i:(0,o.mix)(e,i,(0,o.ease)(t,9)),d||=D[a]!==i}),k>.02&&(U=!0),i=(0,o.isSmall)()?640:.67*l.clientHeight*Math.min(devicePixelRatio,2),s=(0,o.isSmall)()||M.longest<5900?256:440,r.forEach(({computer:e,phone:t},a)=>{let o=Math.abs(k-1-a);o<1.3&&(k>.12||U)?(P(b[a],"close",e,i),P(z[a],"page",t,s)):o>2.6&&(C(b[a],"close"),C(z[a],"page"))}),e.dataset.at=k>g-.5?"end":String(Math.round(k)),function(){let[e,t]=[l.clientWidth,l.clientHeight];E.fit(),function(){let e=null===I?0:(performance.now()-I)/1e3,[t,a]=(0,o.isStacked)()?[.02,.44]:[-.2,.34],i=e=>h?0:(0,o.clamp)((e-t)/(a-t));b.forEach((t,a)=>{let n=k-1-a,l=a===r.length,s=1-(0,o.smooth)(.46,.92,Math.abs(n)),c=h?1:1-(1-(0,o.clamp)((e-.07*a)/1.5))**4,f=.95*t.tall,m=l?1.02:(0,o.mix)(Math.min(1.02,f),Math.min(f,3.1),i(n));t.up=(n<0?(0,o.mix)(f,m,(0,o.smooth)(-.8,-.34,n)):(0,o.mix)(m,f,(0,o.smooth)(.36,.8,n)))*c,l&&(t.up=_.length?(0,o.mix)(2.35,1.02,(0,o.smooth)(-.8,-.34,n))*c:1.02*(0,o.smooth)(-1,-.5,n));let u=(0,o.mix)(1,.1,(0,o.smooth)(.15,.6,k)),d=x||F<0||k>.5?1:(0,o.mix)(.28,1,D[a]);t.lit=Math.max(u,s)*(0,o.mix)(1,.1,L*s)*d*(h?1:(0,o.clamp)((e-.15-.09*a)/.5)),t.clear=t.close?(0,o.clamp)(t.clear+.08):0}),_.forEach((t,a)=>{t.up=.95*t.tall*(h?1:1-(1-(0,o.clamp)((e-.25-.07*a)/1.5))**4),t.lit=.62*(0,o.mix)(1,.1,(0,o.smooth)(.15,.6,k))*(h?1:(0,o.clamp)((e-.4-.09*a)/.5))}),z.forEach((e,t)=>{let a=k-1-t,r=1-(0,o.smooth)(.36,.66,Math.abs(a)),n=Math.min(e.tall,1.1*b[t].tall),l=(0,o.mix)(.86,(0,o.isStacked)()?.5:.66,L);e.up=(0,o.mix)(l,Math.min(.95*n,3.1),i(a))*r,e.lit=r*(0,o.mix)(.92,1,L)})}();let a=(0,o.clamp)(Math.floor(k),0,g-1),i=(0,o.smooth)(.2,.8,k-a),n=R[a].map((e,t)=>(0,o.mix)(e,R[a+1][t],i)),s=e=>e?[b[e-1].x-.9,b[e-1].z-2.4]:[-4,-9],[c,f]=[s(a),s(a+1)];V=function(e,t){let a=(0,o.clamp)(Math.floor(k),0,g-1),i=a?(0,o.smooth)((0,o.isStacked)()?.36:.28,.74,k-a):(0,o.smooth)(.06,.74,k),[r,n]=[q(a,e,t),q(a+1,e,t)],l={...r};for(let e of["x","y","z","turn","open"])l[e]=(0,o.mix)(r[e],n[e],i);l.shift=[(0,o.mix)(r.shift[0],n.shift[0],i),(0,o.mix)(r.shift[1],n.shift[1],i)];let s=.3*!!a*Math.sin(i*Math.PI);return l.x-=s,l.z+=.6*s,l.x+=.1*N.x,l.y+=-(.06*N.y)+(1-K())*.5,l.z+=(1-K())*1.6,l.turn+=.9*N.x*m,l}(e,t),M.draw([...b,...z,..._],V,n,[(0,o.mix)(c[0],f[0],i),(0,o.mix)(c[1],f[1],i)])}();let p=null!==I&&performance.now()-I<3100&&!h,v=b.some(({close:e,clear:t})=>e&&t<1),w=Math.abs(N.x-(u?o.pointer.x:0))+Math.abs(N.y-(u?o.pointer.y:0))>.003,y=k!==f||L!==X||d||p||v||w;return E.felt(a,y)||n(),y}),j=new ResizeObserver(()=>{W(),(0,o.wake)()});return j.observe(l),(0,o.followPointer)(),Promise.all(r.map((e,t)=>P(b[t],"page",e.computer,256)).slice(0,4)).then(()=>{S||(I=performance.now(),e.dataset.running="",(0,o.wake)(),setTimeout(()=>{U=!0,(0,o.wake)()},1400))}),{under:function(e,t){let a=l.getBoundingClientRect(),[o,i]=[Math.cos(V.turn),Math.sin(V.turn)],r=((e-a.left)/a.width*2-1-V.shift[0])*V.open*(a.width/a.height),n=(1-(t-a.top)/a.height*2-V.shift[1])*V.open,[s,c]=[o*r-i,-i*r-o],[h,f]=[-1,1/0];return[...b,...z].forEach((e,t)=>{let[a,o]=[Math.cos(e.turn),Math.sin(e.turn)],i=((e.x-V.x)*o+(e.z-V.z)*a)/(s*o+c*a),r=V.y+n*i,l=(V.x+s*i-e.x)*a-(V.z+c*i-e.z)*o;i<0||i>f||Math.abs(l)>e.wide/2||r<0||r>e.up||(f=i,h=t%b.length)}),h},phone(e){X=+!!e,(0,o.wake)()},point(e){F=e,(0,o.wake)()},name(e){let t=b[r.length];M.drop(t.page),t.page=M.hold(function(e){let t=document.createElement("canvas");Object.assign(t,{width:640,height:2240});let a=t.getContext("2d"),o=a.createLinearGradient(0,0,640,2240);for(let[e,t]of["#4a6bff","#2b50ff","#1a3ce0"].entries())o.addColorStop(e/2,t);a.fillStyle=o,a.fillRect(0,0,640,2240);let i=getComputedStyle(document.documentElement).getPropertyValue("--font-wide")||"sans-serif",r=e.split(/\s+/),n=e=>(a.font=`900 ${e}px ${i}`,Math.max(...r.map(e=>a.measureText(e).width))),l=Math.min(330,176880/n(330),520/r.length);return n(l),a.fillStyle="#fff",a.textBaseline="top",r.forEach((e,t)=>a.fillText(e,50,70+t*l*.98)),t}(e)),(0,o.wake)()},remove(){S=!0,Y(),j.disconnect(),M.remove(),delete e.dataset.running,delete e.dataset.at}}}e.s(["runSkyline",0,g],20265)},38569,e=>{"use strict";var t=e.i(42295);let a=e=>`${e.toFixed(1)}px`,o=e=>`${e.toFixed(2)}deg`;e.s(["along",0,function(e){let a=e.findLastIndex(e=>e<=0);return a<0?0:a===e.length-1?a:a+(0,t.clamp)(-e[a]/(e[a+1]-e[a]))},"between",0,function(e,a){let o=(0,t.clamp)(Math.floor(a),0,e.length-2),[i,r]=[e[o],e[o+1]],n=(0,t.smooth)(.12,.88,a-o),l=i.map((e,a)=>(0,t.mix)(e,r[a],n));return i[7]!==r[7]&&(l[7]=r[7]?(0,t.smooth)(.12,.42,a-o):1-(0,t.smooth)(.5,.86,a-o)),l},"readingLine",0,function(e){let{left:a,bottom:o}=e.getBoundingClientRect(),i=a>.2*innerWidth;return{beside:i,line:i?innerHeight/2:(0,t.mix)(Math.max(0,o),innerHeight,.5)}},"stance",0,([e,t,i,r,n,l,s],c)=>`translate(-50%, -50%) translate3d(${a(e*c)}, ${a(t*c)}, ${a(i*c)}) rotateX(${o(r)}) rotateY(${o(n)}) rotateZ(${o(l)}) scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, ${s.toFixed(4)})`])}]);