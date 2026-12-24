(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72058,e=>{"use strict";let t=`#version 300 es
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
`;async function a(e,t){let o=e.getExtension("KHR_parallel_shader_compile"),a=t.map(t=>{let o=e.createProgram();return t.forEach((t,a)=>{let r=e.createShader(a?e.FRAGMENT_SHADER:e.VERTEX_SHADER);e.shaderSource(r,t),e.compileShader(r),e.attachShader(o,r)}),e.linkProgram(o),o}),r=()=>o&&!e.isContextLost()&&a.some(t=>!e.getProgramParameter(t,o.COMPLETION_STATUS_KHR));do await new Promise(e=>setTimeout(e,20));while(r())let i=[];for(let t of a){if(!e.getProgramParameter(t,e.LINK_STATUS))return null;let o={},a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<a;r++){let{name:a}=e.getActiveUniform(t,r);o[a.replace(/\[0\]$/,"")]=e.getUniformLocation(t,a)}i.push({program:t,at:o})}return i}e.s(["fit",0,function(e,t,o,a){let[r,i]=[Math.round(t*a),Math.round(o*a)];(e.width!==r||e.height!==i)&&Object.assign(e,{width:r,height:i})},"lens",0,function({x:e,y:t,z:o,turn:a,open:r,shift:[i,n]},l){let[s,c]=[Math.cos(a),Math.sin(a)],[f,m]=[r*l,r],[u,h]=[1.0012507817385865,.10006253908692933],d=c*e+s*o;return{matrix:[s/f-c*i,-c*n,-c*u,-c,0,1/m,0,0,-c/f-s*i,-s*n,-s*u,-s,-(s*e-c*o)/f+d*i,-t/m+d*n,d*u-h,d],across:[s*f,0,-c*f],above:[0,m,0],ahead:[-c-s*f*i,-m*n,-s+c*f*i]}},"pictures",0,function(e){let t=e.getExtension("EXT_texture_filter_anisotropic"),o=t?Math.min(8,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0,a=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return a.canvas.width=a.canvas.height=1,a.imageSmoothingQuality="high",{longest:e.getParameter(e.MAX_TEXTURE_SIZE),hold(r){let i=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,i),e.texImage2D(e.TEXTURE_2D,0,e.RGB8,e.RGB,e.UNSIGNED_BYTE,r),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,o),a.drawImage(r,0,0,r.width,Math.min(r.height,r.width),0,0,1,1);let[n,l,s]=a.getImageData(0,0,1,1).data;return{texture:i,glow:[n/255,l/255,s/255]}},drop:t=>t&&e.deleteTexture(t.texture)}},"prepare",0,a,"roomVertex",0,t,"shared",0,o])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,o){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),r=a,i=0,n=!1,l=0,s=0,c=!1,f=[],m=160,u=!1,h=()=>{u=!1,e.resize(o.clientWidth,o.clientHeight,a)},d=e=>{a=e,u=!0};return{fit:h,refit:()=>u&&h(),felt(e,o){let u=e-i,h=!n;if(i=e,n=o,c||h)return!0;if(m>0)return m-=u,!0;f.push(u);let p=f.reduce((e,t)=>e+t,0);if(f.length<12&&(f.length<3||p<800))return!0;let g=f.sort((e,t)=>e-t)[f.length>>1];return(f=[],g<24)?(s=0,!0):!(l||s++)||(l&&g>.85*l?(c=!0,!(g>70)&&(d(r),!0)):a<=.8?(c=!0,g<=70):(l=g,r=a,d(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/g),.3,.88))),m=30,!0))}}}])},42295,e=>{"use strict";let t=new Set,o=!1,a=0;function r(e){let i=m((e-a)/1e3,0,.05);a=e;let n=!1;for(let o of t)n=o(i,e)||n;n?requestAnimationFrame(r):o=!1}function i(){o||(o=!0,a=performance.now(),requestAnimationFrame(r))}let n=!1,l={x:0,y:0,held:!1},s=!1,c=()=>matchMedia("(max-width: 53.75rem)").matches,f=()=>matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches,m=(e,t=0,o=1)=>Math.min(o,Math.max(t,e));e.s(["addMover",0,function(e){return t.add(e),n||(n=!0,addEventListener("scroll",i,{passive:!0}),addEventListener("resize",i)),i(),()=>void t.delete(e)},"clamp",0,m,"ease",0,(e,t)=>1-Math.exp(-e*t),"followPointer",0,function(){if(s)return;s=!0;let e=e=>{l.x=e.clientX/window.innerWidth*2-1,l.y=e.clientY/window.innerHeight*2-1,i()},t={passive:!0};for(let o of(addEventListener("pointermove",t=>("touch"!==t.pointerType||l.held)&&e(t),t),addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(l.held=!0,e(t))},t),["pointerup","pointercancel"]))addEventListener(o,e=>{"touch"===e.pointerType&&(Object.assign(l,{x:0,y:0,held:!1}),i())},t)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSideways",0,f,"isSmall",0,c,"isStacked",0,()=>c()&&!f(),"mix",0,(e,t,o)=>e+(t-e)*o,"pointer",0,l,"smooth",0,(e,t,o)=>{let a=m((o-e)/(t-e));return a*a*(3-2*a)},"wake",0,i])},40927,e=>{"use strict";var t=e.i(9921),o=e.i(71582),a=e.i(42295),r=e.i(70663),i=e.i(72058);let n=`#version 300 es
layout(location = 0) in vec2 spot;
uniform mat4 view;
/* Where the wall meets the floor and how the sheet is turned; then how wide and long it is, how
   tight it bends, and how high its top edge hangs. */
uniform vec4 foot, size;
/* How much is off the roll, the size of the roll, and how much there is to draw. */
uniform vec3 laid;
uniform float mirror;
out vec3 where, normal;
out vec2 at;
out float high;
void main() {
  float s = spot.y * laid.z;
  float flat_ = min(s, laid.x);
  float q = flat_ - (size.w - size.z), a = clamp(q / size.z, 0., 1.5707963);
  /* Up and out, and the same for the way it faces and the way it runs. */
  vec2 p = vec2(size.z - size.z * sin(a) - min(q, 0.), size.z - size.z * cos(a) + max(q - size.z * 1.5707963, 0.));
  vec2 n = vec2(sin(a), cos(a)), t = vec2(-cos(a), sin(a));
  float around = (s - flat_) / laid.y;
  p += n * laid.y * (1. - cos(around)) + t * laid.y * sin(around);
  n = n * cos(around) - t * sin(around);
  float x = spot.x * size.x;
  p.x = max(p.x, .003);
  where = vec3(foot.x + x * foot.z + p.y * foot.w, p.x * mirror, foot.y - x * foot.w + p.y * foot.z);
  normal = vec3(n.y * foot.w, n.x * mirror, n.y * foot.z);
  at = vec2(spot.x + .5, s / size.y);
  high = p.x;
  gl_Position = view * vec4(where, 1.);
}`,l=`#version 300 es
precision highp float;
in vec3 where, normal;
in vec2 at;
in float high;
uniform sampler2D page, close;
uniform vec3 eye, room;
uniform vec4 size;
uniform float clear, lit, mirror;
out vec4 color;
${i.shared}
vec3 see(vec2 p, float blur) {
  return mix(texture(page, p, blur).rgb, texture(close, p, blur).rgb, clear);
}
void main() {
  vec3 look = normalize(eye - where), n = normalize(normal);
  bool face = dot(n, look) > 0.;
  if (mirror < 0.) {
    /* The floor is polished, not a mirror: the further up it reflects, the softer it gets. */
    float soft = .012 + high * .09;
    float turn = grain(gl_FragCoord.xy) * 6.2832;
    vec3 c = vec3(0);
    for (int i = 0; i < 5; i++) {
      float a = turn + float(i) * 2.4;
      vec2 off = vec2(cos(a) * .5, sin(a) * 1.3) * soft * sqrt((float(i) + .5) / 5.);
      c += see(clamp(at + off / size.xy, .003, .997), 1.4 + min(high * 3., 3.4));
    }
    c *= .2 * smoothstep(0., soft * 1.4 / size.x + .002, min(at.x, 1. - at.x));
    color = vec4(c * lit * .5 * exp(-high * 1.3), 0.);
    return;
  }
  /* One big soft light, up and in front. */
  vec3 lamp = normalize(vec3(-.3, .55, .9));
  vec3 c;
  if (face) {
    c = see(at, -.35) * (.56 + .47 * max(dot(n, lamp), 0.));
    c += .05 * pow(max(dot(reflect(-look, n), lamp), 0.), 14.);
    vec2 edge = min(at, 1. - at) * size.xy;
    vec2 pixel = fwidth(at) * size.xy;
    c += .22 * (1. - smoothstep(0., 1.6, min(edge.x / pixel.x, edge.y / pixel.y)));
  } else {
    /* The back is plain, and the page shines through it a little. */
    n = -n;
    c = (INK * 1.5 + room * .5) * (.5 + .7 * max(dot(n, lamp), 0.)) + see(at, 5.) * .06;
    c += .16 * pow(max(dot(reflect(-look, n), lamp), 0.), 10.);
  }
  color = vec4(mix(INK * .8, c, lit), 1.);
}`,s=`#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye, room;
uniform vec2 focus;
uniform vec4 feet[2], sizes[2];
uniform vec3 ends;
uniform sampler2D first, second;
out vec4 color;
${i.shared}
vec3 spill(vec2 p, vec4 foot, vec4 size, float laid, sampler2D page) {
  vec2 d = p - foot.xy;
  float x = dot(d, vec2(foot.z, -foot.w)), z = dot(d, vec2(foot.w, foot.z));
  float s = max(z - size.z, 0.) + size.z * 1.5707963 * clamp(z / size.z, 0., 1.) + size.w - size.z;
  float past = max(abs(x) - size.x * .5, 0.), before = max(-z, 0.), after = max(s - min(laid, size.y), 0.);
  vec3 c = textureLod(page, vec2(.5 + clamp(x / size.x, -.3, .3), clamp(s / size.y, .002, .998)), 6.).rgb;
  return c * exp(-past * 5.5 - before * 5. - after * 4.);
}
void main() {
  vec3 look = normalize(ray);
  float facing = dot(normalize(look.xz), normalize(focus - eye.xz));
  vec3 wall = INK + room * exp(-look.y * look.y * 5.) * smoothstep(.55, 1., facing) * .75;
  vec3 c = wall;
  if (look.y < -.0004) {
    vec2 p = eye.xz - look.xz * eye.y / look.y;
    vec2 off = p - focus;
    vec3 ground = INK * .58 + room * .34 * exp(-dot(off, off) * .16);
    ground += spill(p, feet[0], sizes[0], ends.x, first) * .34 * ends.z;
    ground += spill(p, feet[1], sizes[1], ends.y, second) * .3 * ends.z;
    c = mix(wall, ground, exp(-length(p - eye.xz) * .075));
  }
  color = vec4(c + (grain(gl_FragCoord.xy) - .5) * .008, 1.);
}`;async function c(e,t){let o=(0,r.startChip)(e,r.solid);if(!o)return null;let a=()=>t();e.addEventListener("webglcontextlost",a);let c=await (0,i.prepare)(o,[[i.roomVertex,s],[n,l]]);if(!c)return null;let[f,m]=c,u=Array.from({length:281},(e,t)=>[-.5,t/280,.5,t/280]).flat();o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3,...u]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),o.enable(o.DEPTH_TEST),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(m.program),o.uniform1i(m.at.close,1),o.useProgram(f.program),o.uniform1i(f.at.second,1);let{longest:h,hold:d,drop:p}=(0,i.pictures)(o),g=(e,t)=>{o.activeTexture(o.TEXTURE0+e),o.bindTexture(o.TEXTURE_2D,t.texture)};return{longest:h,hold:d,drop:p,resize:(t,o,a)=>(0,i.fit)(e,t,o,a),draw(t,a,r,n,l){let{matrix:s,across:c,above:u,ahead:h}=(0,i.lens)(a,e.width/e.height),d=t.map(({x:e,z:t,turn:o})=>[e,t,Math.cos(o),Math.sin(o)]),p=t.map(({wide:e,long:t,bend:o,top:a})=>[e,t,o,a]);for(let i of(o.viewport(0,0,e.width,e.height),o.useProgram(f.program),o.disable(o.DEPTH_TEST),o.uniform3f(f.at.across,...c),o.uniform3f(f.at.above,...u),o.uniform3f(f.at.ahead,...h),o.uniform3f(f.at.eye,a.x,a.y,a.z),o.uniform3f(f.at.room,...r),o.uniform2f(f.at.focus,...n),o.uniform4fv(f.at.feet,d.flat()),o.uniform4fv(f.at.sizes,p.flat()),o.uniform3f(f.at.ends,t[0].out,t[1].out,l),t.forEach(({page:e},t)=>e&&g(t,e)),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.DEPTH_TEST),o.useProgram(m.program),o.uniformMatrix4fv(m.at.view,!1,s),o.uniform3f(m.at.eye,a.x,a.y,a.z),o.uniform3f(m.at.room,...r),o.uniform1f(m.at.lit,l),[-1,1]))o.clear(o.DEPTH_BUFFER_BIT),o[i<0?"enable":"disable"](o.BLEND),o.uniform1f(m.at.mirror,i),t.forEach(({page:e,close:t,clear:a,long:r,out:i},n)=>{if(!e||i<.001)return;let l=Math.sqrt(.0042*Math.max(r-i,0)+2e-4);o.uniform4f(m.at.foot,d[n][0],d[n][1],d[n][2],d[n][3]),o.uniform4f(m.at.size,p[n][0],p[n][1],p[n][2],p[n][3]),o.uniform3f(m.at.laid,i,l,Math.min(r,i+2*l*Math.PI)),o.uniform1f(m.at.clear,t?a:0),g(1,t??e),g(0,e),o.drawArrays(o.TRIANGLE_STRIP,3,562)});o.disable(o.BLEND)},remove(){e.removeEventListener("webglcontextlost",a),o.getExtension("WEBGL_lose_context")?.loseContext()}}}let f=Math.PI/180;async function m(e,{room:r,computer:i,phone:n},l){let s,u=e.querySelector(".room-stage"),h=u.querySelector("canvas"),d=e.querySelector(".room-words"),p=(0,a.isCalm)(),g=[(s=parseInt(r.slice(1),16))>>16,s>>8&255,255&s].map(e=>e/255),x=await c(h,l);if(!x||!e.isConnected)return x?.remove(),e.isConnected&&l(),null;let v=(0,o.createPace)(x,h),y=(e,t)=>({x:0,z:0,turn:0,wide:t,long:t*e.height/e.width,bend:.42,top:1,out:0,page:null,close:null,clear:0}),T=y(i,1),E={...y(n,.3046875),bend:.24},w=!1,z=null,_=-1,R={x:0,y:0};async function b(e,o,r,i){try{let n=await createImageBitmap(await (await fetch((0,t.default)({src:o.src,width:r}))).blob());if(w||(e.page=x.hold(n),n.close(),(0,a.wake)(),!i))return;return async()=>{try{if(i.loading="eager",await i.decode(),w||i.naturalHeight>x.longest)return;let t=await createImageBitmap(i);if(w)return;e.close=x.hold(t),t.close(),(0,a.wake)()}catch{}}}catch{}}let M=()=>p||(0,a.isStacked)()?0:Math.max(0,(d.getBoundingClientRect().bottom-e.getBoundingClientRect().top)/u.clientHeight-1),P=()=>(e.offsetHeight-u.clientHeight)/u.clientHeight-M(),A=(0,a.addMover)((t,o)=>{let r,i,n,s,c=e.getBoundingClientRect();if(c.bottom<-40||c.top>innerHeight+40)return!1;let m=u.clientHeight,h=p?0:(0,a.clamp)(-c.top/m-M(),0,P());_=p||_<0||5e-4>Math.abs(h-_)?h:(0,a.mix)(_,h,(0,a.ease)(t,9));let y=!p&&(0,a.hasMouse)();R.x=(0,a.mix)(R.x,y?a.pointer.x:0,(0,a.ease)(t,4)),R.y=(0,a.mix)(R.y,y?a.pointer.y:0,(0,a.ease)(t,4)),v.fit();let w=null===z?0:Math.max(0,o-z)/1e3;!function(e,t){let o=(0,a.isStacked)(),r=(e,o)=>{let r;return p?1:(r=(0,a.clamp)((t-e)/o))<.5?.5*(2*r)**2.4:1-.5*(2-2*r)**2.4},[i,n]=o?[(0,a.mix)(1,e,.52),1.25]:[e-.08,.3],l=p?0:(0,a.clamp)((_-.22)/(i-.22)),s=p?0:(0,a.clamp)((_-n)/(e-.08-n));for(let e of(Object.assign(E,o?{x:.52,z:.6,turn:-3*f}:{x:.72,z:.3,turn:-4*f}),T.top=(0,a.mix)(1.02,T.long-.12,l),E.top=(0,a.mix)(.84,E.long-.06,s),T.out=r(.1,2.3)*T.long,E.out=r(.55,2.3)*E.long,[T,E]))e.clear=e.close?(0,a.clamp)(e.clear+.08):0}(P(),w),x.draw([T,E],(r=function(t,o){if((0,a.isStacked)()){let a=Math.max(.4,(d.getBoundingClientRect().bottom-e.getBoundingClientRect().top+20)/o),r=.62*t;return[{x:.12,z:0,near:r,turn:-15*f,y:1.15,across:.4,foot:a+r/o},{x:.06,z:0,near:.92*t,turn:-5*f,y:.9,across:.5,foot:.8},{x:E.x,z:E.z,near:.7*t/.3046875,turn:7*f,y:.42,across:.5,foot:.9}]}let r=Math.min(.32*t,.56*o),i=Math.min(.5*t,.94*o);return[{x:0,z:0,near:r,turn:-15*f,y:1.06,across:t<1100?.64:.61,foot:.7},{x:.2,z:0,near:i,turn:-5*f,y:.78,across:.5,foot:.9}]}(u.clientWidth,m),i=(0,a.smooth)(.06,.95,_),s=(n=(e,t,o)=>{let r={...e};for(let i of Object.keys(e))r[i]=(0,a.mix)(e[i],t[i],o);return r})(r[0],r[1],i),r[2]&&(s=n(s,r[2],(0,a.smooth)(1.35,1.8,_))),s.turn+=2.4*R.x*f,s.y+=-(.07*R.y),function({x:e,z:t,near:o,turn:a,y:r,across:i,foot:n},l){let s=l/(.88*o);return{x:e+Math.sin(a)*s,y:r,z:t+Math.cos(a)*s,turn:a,open:.44,shift:[2*i-1,1-2*n+r/(.44*s)]}}(s,m)),g,[.6,-2.6],p?1:(0,a.clamp)(w/.5));let b=null!==z&&w<3&&!p,A=[T,E].some(({close:e,clear:t})=>e&&t<1),S=Math.abs(R.x-(y?a.pointer.x:0))+Math.abs(R.y-(y?a.pointer.y:0))>.003,I=_!==h||b||A||S;return v.felt(o,I)||l(),I}),S=new ResizeObserver(a.wake);S.observe(u),S.observe(d),(0,a.followPointer)();let I=e.querySelectorAll("[data-sheet]");return Promise.all([b(T,i,384,I[0]),b(E,n,256,I[1])]).then(t=>{if(!w){if(!T.page)return l();z=performance.now(),e.dataset.running=p?"still":"moving",(0,a.wake)(),setTimeout(()=>t.forEach(e=>e?.()),500)}}),{remove(){w=!0,A(),S.disconnect(),x.remove(),delete e.dataset.running}}}e.s(["runRollout",0,m],40927)}]);