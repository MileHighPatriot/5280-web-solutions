(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72058,e=>{"use strict";let t=`#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, .9999, 1.);
}`,o=`
/* The site's charcoal, so the room has no edges. */
const vec3 INK = vec3(9., 18., 68.) / 255.;

/* A different value for each pixel, without a pattern anyone can see. */
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;async function a(e,t){let o=e.getExtension("KHR_parallel_shader_compile"),a=t.map(t=>{let o=e.createProgram();return t.forEach((t,a)=>{let i=e.createShader(a?e.FRAGMENT_SHADER:e.VERTEX_SHADER);e.shaderSource(i,t),e.compileShader(i),e.attachShader(o,i)}),e.linkProgram(o),o}),i=()=>o&&!e.isContextLost()&&a.some(t=>!e.getProgramParameter(t,o.COMPLETION_STATUS_KHR));do await new Promise(e=>setTimeout(e,20));while(i())let r=[];for(let t of a){if(!e.getProgramParameter(t,e.LINK_STATUS))return null;let o={},a=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<a;i++){let{name:a}=e.getActiveUniform(t,i);o[a.replace(/\[0\]$/,"")]=e.getUniformLocation(t,a)}r.push({program:t,at:o})}return r}e.s(["fit",0,function(e,t,o,a){let[i,r]=[Math.round(t*a),Math.round(o*a)];(e.width!==i||e.height!==r)&&Object.assign(e,{width:i,height:r})},"lens",0,function({x:e,y:t,z:o,turn:a,open:i,shift:[r,n]},l){let[s,c]=[Math.cos(a),Math.sin(a)],[f,h]=[i*l,i],[m,u]=[1.0012507817385865,.10006253908692933],d=c*e+s*o;return{matrix:[s/f-c*r,-c*n,-c*m,-c,0,1/h,0,0,-c/f-s*r,-s*n,-s*m,-s,-(s*e-c*o)/f+d*r,-t/h+d*n,d*m-u,d],across:[s*f,0,-c*f],above:[0,h,0],ahead:[-c-s*f*r,-h*n,-s+c*f*r]}},"pictures",0,function(e){let t=e.getExtension("EXT_texture_filter_anisotropic"),o=t?Math.min(8,e.getParameter(t.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0,a=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return a.canvas.width=a.canvas.height=1,a.imageSmoothingQuality="high",{longest:e.getParameter(e.MAX_TEXTURE_SIZE),hold(i){let r=e.createTexture();e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGB8,e.RGB,e.UNSIGNED_BYTE,i),e.generateMipmap(e.TEXTURE_2D),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),t&&e.texParameterf(e.TEXTURE_2D,t.TEXTURE_MAX_ANISOTROPY_EXT,o),a.drawImage(i,0,0,i.width,Math.min(i.height,i.width),0,0,1,1);let[n,l,s]=a.getImageData(0,0,1,1).data;return{texture:r,glow:[n/255,l/255,s/255]}},drop:t=>t&&e.deleteTexture(t.texture)}},"prepare",0,a,"roomVertex",0,t,"shared",0,o])},71582,e=>{"use strict";var t=e.i(42295);e.s(["createPace",0,function(e,o){let a=Math.min(devicePixelRatio||1,(0,t.isSmall)()?2:1.75),i=a,r=0,n=!1,l=0,s=0,c=!1,f=[],h=160,m=!1,u=()=>{m=!1,e.resize(o.clientWidth,o.clientHeight,a)},d=e=>{a=e,m=!0};return{fit:u,refit:()=>m&&u(),felt(e,o){let m=e-r,u=!n;if(r=e,n=o,c||u)return!0;if(h>0)return h-=m,!0;f.push(m);let p=f.reduce((e,t)=>e+t,0);if(f.length<12&&(f.length<3||p<800))return!0;let g=f.sort((e,t)=>e-t)[f.length>>1];return(f=[],g<24)?(s=0,!0):!(l||s++)||(l&&g>.85*l?(c=!0,!(g>70)&&(d(i),!0)):a<=.8?(c=!0,g<=70):(l=g,i=a,d(Math.max(.8,a*(0,t.clamp)(Math.sqrt(14/g),.3,.88))),h=30,!0))}}}])},20265,e=>{"use strict";var t=e.i(9921),o=e.i(71582),a=e.i(42295),i=e.i(38569),r=e.i(70663),n=e.i(72058);let l=`#version 300 es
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
}`,f=new Float32Array([[[-.5,0,0],[.5,0,0],[.5,1,0],[-.5,1,0]],[[-.5,0,-1],[-.5,0,0],[-.5,1,0],[-.5,1,-1]],[[.5,0,0],[.5,0,-1],[.5,1,-1],[.5,1,0]],[[-.5,1,0],[.5,1,0],[.5,1,-1],[-.5,1,-1]]].flatMap((e,t)=>[0,1,2,0,2,3].flatMap(o=>[...e[o],t])));async function h(e,t){let o=(0,r.startChip)(e,r.solid);if(!o)return null;let a=()=>t();e.addEventListener("webglcontextlost",a);let i=await (0,n.prepare)(o,[[n.roomVertex,l],[s,c]]);if(!i)return null;let[h,m]=i;o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,0,9,3,-1,0,9,-1,3,0,9,...f]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.enableVertexAttribArray(1),o.vertexAttribPointer(0,3,o.FLOAT,!1,16,0),o.vertexAttribPointer(1,1,o.FLOAT,!1,16,12),o.enable(o.DEPTH_TEST),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(m.program),o.uniform1i(m.at.close,1);let{longest:u,hold:d,drop:p}=(0,n.pictures)(o);return{longest:u,hold:d,drop:p,resize:(t,o,a)=>(0,n.fit)(e,t,o,a),draw(t,a,i,r){let{matrix:l,across:s,above:c,ahead:u}=(0,n.lens)(a,e.width/e.height);o.viewport(0,0,e.width,e.height);let d=t.filter(({page:e,lit:t})=>e&&t>.01).slice(0,12);o.useProgram(h.program),o.disable(o.DEPTH_TEST),o.uniform3f(h.at.across,...s),o.uniform3f(h.at.above,...c),o.uniform3f(h.at.ahead,...u),o.uniform3f(h.at.eye,a.x,a.y,a.z),o.uniform3f(h.at.room,...i),o.uniform2f(h.at.focus,...r),o.uniform1i(h.at.count,d.length),d.length&&(o.uniform4fv(h.at.feet,d.flatMap(({x:e,z:t,turn:o})=>[e,t,Math.cos(o),Math.sin(o)])),o.uniform4fv(h.at.beams,d.flatMap(({page:e,lit:t,wide:o})=>[...e.glow.map(e=>e*t),o]))),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.DEPTH_TEST);let[p,g]=[Math.cos(a.turn),Math.sin(a.turn)],x=(e,t)=>-(g*(e-a.x)+p*(t-a.z)),v=[...d].sort((e,t)=>x(e.x,e.z)-x(t.x,t.z)).filter(({up:e})=>e>.002);for(let e of(o.useProgram(m.program),o.uniformMatrix4fv(m.at.view,!1,l),o.uniform3f(m.at.eye,a.x,a.y,a.z),o.enable(o.BLEND),o.uniform3f(m.at.haze,27/255+.3*i[0],28/255+.3*i[1],31/255+.3*i[2]),[-1,1]))for(let t of(o.clear(o.DEPTH_BUFFER_BIT),o.uniform1f(m.at.mirror,e),v))o.uniform4f(m.at.foot,t.x,t.z,Math.cos(t.turn),Math.sin(t.turn)),o.uniform4f(m.at.size,t.wide,t.up,t.deep,t.tall),o.uniform1f(m.at.lit,t.lit),o.uniform1f(m.at.clear,t.close?t.clear:0),o.activeTexture(o.TEXTURE1),o.bindTexture(o.TEXTURE_2D,(t.close??t.page).texture),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,t.page.texture),o.drawArrays(o.TRIANGLES,3,f.length/4);o.disable(o.BLEND)},remove(){e.removeEventListener("webglcontextlost",a),o.getExtension("WEBGL_lose_context")?.loseContext()}}}let m=Math.PI/180,u=[.15,.19,.34],d=[.1,.17,.52],p=[3.1,2.5,3.2,3.7,2.8,3.3,2.4,3.6,3,3.4];async function g(e,r,n){let l=e.querySelector(".sky-stage"),s=l.querySelector("canvas"),c=[...e.querySelectorAll("[data-stop]")],f=(0,a.isCalm)(),g=r.length+1,x=!r.length,v=+(r.length<p.length-1),w=v+r.length,y=x?w+1:w,T=await h(s,n);if(!T||!e.isConnected)return T?.remove(),e.isConnected&&n(),null;let E=(0,o.createPace)(T,s),M=(e,t,o)=>({...{x:-.98*o,z:-1.35*o+(o%2?-.22:.22),turn:(-9+(o%3-1)*5)*m},wide:t,deep:.17*t,tall:t*e.height/e.width,up:0,lit:1,page:null,close:null,clear:0}),b=[...r.map((e,t)=>M(e.computer,1,v+t)),M({src:"",width:640,height:2240},1,y)],_=p.flatMap((e,t)=>t<w||t===y?[]:[{...M({src:"",width:1,height:e},1,t),page:T.hold(function(e,t){let o=document.createElement("canvas"),[a,i]=[384,Math.round(384*t)];Object.assign(o,{width:a,height:i});let r=o.getContext("2d"),n=r.createLinearGradient(0,0,0,i);n.addColorStop(0,"#28305a"),n.addColorStop(.5,"#1b2140"),n.addColorStop(1,"#14182b"),r.fillStyle=n,r.fillRect(0,0,a,i),r.fillStyle="rgb(150 172 255 / 0.17)";let l=(e,t,o,a,i=5)=>{r.beginPath(),r.roundRect(e,t,o,a,i),r.fill()};for(let e of(l(24,22,74,13),[238,278,318]))l(e,24,28,9);let[s,c]=[[[24,78,176],[222,74,138,170]],[[24,270,300],[24,66,336,176]],[[186,84,174],[24,74,138,176]],[[24,76,260],[24,214,336,150]]][e%4],[f,h,m]=s;l(f,h,m,25),l(f,h+37,.72*m,25),l(f,h+82,78,24,12),l(...c,9);for(let[t,o]=[e,Math.max(h+142,c[1]+c[3]+48)];o<i-90;t++)if(t%3==0){for(let e of[24,142,260])l(e,o,100,92,8);o+=138}else if(t%3==1){for(let[e,t]of(l(24,o,190,18),[336,306,324,210].entries()))l(24,o+36+18*e,t,7);o+=142}else{for(let[e,t]of(l(24,o,160,118,8),l(206,o+8,130,16),[154,140,92].entries()))l(206,o+40+18*e,t,7);o+=166}return o}(t,e))}]),R=r.map((e,t)=>{let o=M(e.phone,.3046875,v+t),[a,i]=[Math.cos(o.turn),Math.sin(o.turn)],[r,n]=[.51,.36];return{...o,x:o.x+r*a+n*i,z:o.z-r*i+n*a,turn:o.turn-6*m,deep:.045}}),z=[u,...r.map(e=>{let t;return[(t=parseInt(e.room.slice(1),16))>>16,t>>8&255,255&t].map(e=>e/255)}),d],S=!1,P=new Map;function A(e,o,i,r){let n=P.get(e)??{};return P.set(e,n),n[o]??=(async()=>{try{let n=await createImageBitmap(await (await fetch((0,t.default)({src:i.src,width:r}))).blob());if(S)return;e[o]=T.hold(n),n.close(),(0,a.wake)()}catch{}})()}function C(e,t){e[t]&&(T.drop(e[t]),e[t]=null,delete P.get(e)[t])}let I=-1,U=null,k=!1,X=0,D=0,F=-1,L=b.map(()=>0),N={x:0,y:0};function B(){let{beside:t,line:o}=(0,i.readingLine)(l);return(0,i.along)(c.map((i,r)=>{let{top:n,height:l}=i.getBoundingClientRect();return r?t||!(0,a.isStacked)()?n+l/2-((0,a.isStacked)()?o:innerHeight/2):n+Math.max(Math.min(l/2,190),o-G)-o:e.getBoundingClientRect().top}))}let O={x:-1.66,y:.42,z:3.05,turn:9*m,open:.5},H=Math.min(...[...b.slice(0,-1),..._].map(e=>{let t=e.wide/2,[o,a]=[e.x-t*Math.cos(e.turn)-O.x,e.z+t*Math.sin(e.turn)-O.z],[i,r]=[Math.cos(O.turn),Math.sin(O.turn)];return-((i*o-r*a)/(r*o+i*a))})),$=0,G=0;function K(){G=parseFloat(getComputedStyle(c[1]).scrollMarginTop)+parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);let t=e.getBoundingClientRect().top,o=document.createRange();for(let a of($=0,e.querySelectorAll(".sky-top :is(p, a), .sky-names a"))){o.selectNodeContents(a);let e=o.getBoundingClientRect();e.top-t<l.clientHeight&&($=Math.max($,e.right))}}function W(e,t,o){let i=(0,a.isStacked)();if(!e)return i?{x:-1.42,y:.4,z:2.5,turn:7*m,open:.63,shift:[.16,-.46]}:{...O,shift:[Math.max(.17,($+24)/t*2-1-H*o/(O.open*t)),-.34]};let r=b[e-1],n=R[e-1]??r,l=e===g?0:X,[s,c]=[Math.cos(r.turn),Math.sin(r.turn)],f=i?Math.min(.58*t,.6*o):Math.min(.42*t,.68*o),h=i?Math.min(1.7*t,1.55*o):Math.min(.7*t,1.05*o),u=o/(.78*(0,a.mix)(f,h,l)),d=i?.1:.12,p=(0,a.mix)(r.x+s*(e===g?0:d),n.x,l),x=(0,a.mix)(r.z-c*(e===g?0:d),n.z,l),v=r.turn-(i?20:25)*m+4*l*m,w=(0,a.mix)(.55,.42,l);return{x:p+Math.sin(v)*u,y:w,z:x+Math.cos(v)*u,turn:v,open:.39,shift:[i?-.06:.36,(i?-.5:-.62)+w/(.39*u)]}}let q=()=>f?1:null===U?0:1-(1-(0,a.clamp)((performance.now()-U)/1e3/2.2))**4;K();let V=W(0,l.clientWidth,l.clientHeight),Y=(0,a.addMover)((t,o)=>{let i,s,c=e.getBoundingClientRect();if(c.bottom<-40||c.top>innerHeight+40)return!1;let h=f?Math.round(B()):B();I=f||I<0||4e-4>Math.abs(h-I)?h:(0,a.mix)(I,h,(0,a.ease)(t,6)),X=f||.002>Math.abs(D-X)?D:(0,a.mix)(X,D,(0,a.ease)(t,5));let u=!f&&(0,a.hasMouse)();N.x=(0,a.mix)(N.x,u?a.pointer.x:0,(0,a.ease)(t,4)),N.y=(0,a.mix)(N.y,u?a.pointer.y:0,(0,a.ease)(t,4));let d=!1;L.forEach((e,o)=>{let i=+(o===F);L[o]=f||.01>Math.abs(i-e)?i:(0,a.mix)(e,i,(0,a.ease)(t,9)),d||=L[o]!==i}),I>.02&&(k=!0),i=(0,a.isSmall)()?640:.67*l.clientHeight*Math.min(devicePixelRatio,2),s=(0,a.isSmall)()||T.longest<5900?256:440,r.forEach(({computer:e,phone:t},o)=>{let a=Math.abs(I-1-o);a<1.3&&(I>.12||k)?(A(b[o],"close",e,i),A(R[o],"page",t,s)):a>2.6&&(C(b[o],"close"),C(R[o],"page"))}),e.dataset.at=I>g-.5?"end":String(Math.round(I)),function(){let[e,t]=[l.clientWidth,l.clientHeight];E.fit(),function(){let e=null===U?0:(performance.now()-U)/1e3,[t,o]=(0,a.isStacked)()?[.02,.44]:[-.2,.34],i=e=>f?0:(0,a.clamp)((e-t)/(o-t));b.forEach((t,o)=>{let n=I-1-o,l=o===r.length,s=1-(0,a.smooth)(.46,.92,Math.abs(n)),c=f?1:1-(1-(0,a.clamp)((e-.07*o)/1.5))**4,h=.95*t.tall,m=l?1.02:(0,a.mix)(Math.min(1.02,h),Math.min(h,3.1),i(n));t.up=(n<0?(0,a.mix)(h,m,(0,a.smooth)(-.8,-.34,n)):(0,a.mix)(m,h,(0,a.smooth)(.36,.8,n)))*c,l&&(t.up=_.length?(0,a.mix)(2.35,1.02,(0,a.smooth)(-.8,-.34,n))*c:1.02*(0,a.smooth)(-1,-.5,n));let u=(0,a.mix)(1,.1,(0,a.smooth)(.15,.6,I)),d=x||F<0||I>.5?1:(0,a.mix)(.28,1,L[o]);t.lit=Math.max(u,s)*(0,a.mix)(1,.1,X*s)*d*(f?1:(0,a.clamp)((e-.15-.09*o)/.5)),t.clear=t.close?(0,a.clamp)(t.clear+.08):0}),_.forEach((t,o)=>{t.up=.95*t.tall*(f?1:1-(1-(0,a.clamp)((e-.25-.07*o)/1.5))**4),t.lit=.62*(0,a.mix)(1,.1,(0,a.smooth)(.15,.6,I))*(f?1:(0,a.clamp)((e-.4-.09*o)/.5))}),R.forEach((e,t)=>{let o=I-1-t,r=1-(0,a.smooth)(.36,.66,Math.abs(o)),n=Math.min(e.tall,1.1*b[t].tall),l=(0,a.mix)(.86,(0,a.isStacked)()?.5:.66,X);e.up=(0,a.mix)(l,Math.min(.95*n,3.1),i(o))*r,e.lit=r*(0,a.mix)(.92,1,X)})}();let o=(0,a.clamp)(Math.floor(I),0,g-1),i=(0,a.smooth)(.2,.8,I-o),n=z[o].map((e,t)=>(0,a.mix)(e,z[o+1][t],i)),s=e=>e?[b[e-1].x-.9,b[e-1].z-2.4]:[-4,-9],[c,h]=[s(o),s(o+1)];V=function(e,t){let o=(0,a.clamp)(Math.floor(I),0,g-1),i=o?(0,a.smooth)((0,a.isStacked)()?.36:.28,.74,I-o):(0,a.smooth)(.06,.74,I),[r,n]=[W(o,e,t),W(o+1,e,t)],l={...r};for(let e of["x","y","z","turn","open"])l[e]=(0,a.mix)(r[e],n[e],i);l.shift=[(0,a.mix)(r.shift[0],n.shift[0],i),(0,a.mix)(r.shift[1],n.shift[1],i)];let s=.3*!!o*Math.sin(i*Math.PI);return l.x-=s,l.z+=.6*s,l.x+=.1*N.x,l.y+=-(.06*N.y)+(1-q())*.5,l.z+=(1-q())*1.6,l.turn+=.9*N.x*m,l}(e,t),T.draw([...b,...R,..._],V,n,[(0,a.mix)(c[0],h[0],i),(0,a.mix)(c[1],h[1],i)])}();let p=null!==U&&performance.now()-U<3100&&!f,v=b.some(({close:e,clear:t})=>e&&t<1),w=Math.abs(N.x-(u?a.pointer.x:0))+Math.abs(N.y-(u?a.pointer.y:0))>.003,y=I!==h||X!==D||d||p||v||w;return E.felt(o,y)||n(),y}),j=new ResizeObserver(()=>{K(),(0,a.wake)()});return j.observe(l),(0,a.followPointer)(),Promise.all(r.map((e,t)=>A(b[t],"page",e.computer,256)).slice(0,4)).then(()=>{S||(U=performance.now(),e.dataset.running="",(0,a.wake)(),setTimeout(()=>{k=!0,(0,a.wake)()},1400))}),{under:function(e,t){let o=l.getBoundingClientRect(),[a,i]=[Math.cos(V.turn),Math.sin(V.turn)],r=((e-o.left)/o.width*2-1-V.shift[0])*V.open*(o.width/o.height),n=(1-(t-o.top)/o.height*2-V.shift[1])*V.open,[s,c]=[a*r-i,-i*r-a],[f,h]=[-1,1/0];return[...b,...R].forEach((e,t)=>{let[o,a]=[Math.cos(e.turn),Math.sin(e.turn)],i=((e.x-V.x)*a+(e.z-V.z)*o)/(s*a+c*o),r=V.y+n*i,l=(V.x+s*i-e.x)*o-(V.z+c*i-e.z)*a;i<0||i>h||Math.abs(l)>e.wide/2||r<0||r>e.up||(h=i,f=t%b.length)}),f},phone(e){D=+!!e,(0,a.wake)()},point(e){F=e,(0,a.wake)()},name(e){let t=b[r.length];T.drop(t.page),t.page=T.hold(function(e){let t=document.createElement("canvas");Object.assign(t,{width:640,height:2240});let o=t.getContext("2d"),a=o.createLinearGradient(0,0,640,2240);for(let[e,t]of["#4a6bff","#2b50ff","#1a3ce0"].entries())a.addColorStop(e/2,t);o.fillStyle=a,o.fillRect(0,0,640,2240);let i=getComputedStyle(document.documentElement).getPropertyValue("--font-wide")||"sans-serif",r=e.split(/\s+/),n=e=>(o.font=`900 ${e}px ${i}`,Math.max(...r.map(e=>o.measureText(e).width))),l=Math.min(330,176880/n(330),520/r.length);return n(l),o.fillStyle="#fff",o.textBaseline="top",r.forEach((e,t)=>o.fillText(e,50,70+t*l*.98)),t}(e)),(0,a.wake)()},remove(){S=!0,Y(),j.disconnect(),T.remove(),delete e.dataset.running,delete e.dataset.at}}}e.s(["runSkyline",0,g],20265)},38569,e=>{"use strict";var t=e.i(42295);let o=e=>`${e.toFixed(1)}px`,a=e=>`${e.toFixed(2)}deg`;e.s(["along",0,function(e){let o=e.findLastIndex(e=>e<=0);return o<0?0:o===e.length-1?o:o+(0,t.clamp)(-e[o]/(e[o+1]-e[o]))},"between",0,function(e,o){let a=(0,t.clamp)(Math.floor(o),0,e.length-2),[i,r]=[e[a],e[a+1]],n=(0,t.smooth)(.12,.88,o-a),l=i.map((e,o)=>(0,t.mix)(e,r[o],n));return i[7]!==r[7]&&(l[7]=r[7]?(0,t.smooth)(.12,.42,o-a):1-(0,t.smooth)(.5,.86,o-a)),l},"readingLine",0,function(e){let{left:o,bottom:a}=e.getBoundingClientRect(),i=o>.2*innerWidth;return{beside:i,line:i?innerHeight/2:(0,t.mix)(Math.max(0,a),innerHeight,.5)}},"stance",0,([e,t,i,r,n,l,s],c)=>`translate(-50%, -50%) translate3d(${o(e*c)}, ${o(t*c)}, ${o(i*c)}) rotateX(${a(r)}) rotateY(${a(n)}) rotateZ(${a(l)}) scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, ${s.toFixed(4)})`])}]);