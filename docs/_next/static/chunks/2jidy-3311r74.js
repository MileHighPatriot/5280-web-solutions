(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,73617,71582,e=>{"use strict";let t,i,o=`#version 300 es
in vec2 p; out vec2 uv; void main() { uv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`,a=`#version 300 es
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
const float ior = 1.47;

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
// the room: a wide soft light overhead, a tall narrow one to the side, dark walls that draw the edges
vec3 room(vec3 r) {
  float up = -r.y, x = r.x + 0.10 - light.x * 0.3, top = smoothstep(0.26, 0.34, up + light.y * 0.1) * smoothstep(0.97, 0.90, up) * smoothstep(0.78, 0.70, abs(x));
  float side = smoothstep(0.12, 0.07, abs(r.x - 0.74 - light.x * 0.2)) * smoothstep(-0.62, -0.5, up) * smoothstep(0.22, 0.12, up);
  float low = smoothstep(0.20, 0.06, abs(up + 0.70)) * smoothstep(0.75, 0.45, abs(r.x - 0.1));
  vec3 walls = mix(vec3(0.02, 0.035, 0.16), vec3(0.20, 0.32, 0.86), smoothstep(-0.7, 0.8, up + r.x * 0.35));
  return walls + vec3(1.0, 0.995, 0.985) * top * 1.7 + vec3(0.92, 0.95, 1.0) * side * 1.3 + vec3(0.45, 0.62, 1.0) * low * 0.9;
}
vec3 under(vec3 x) { // the sheet below, as seen through the glass
  float v = bands(x.xy); vec2 k = thrown(x);
  vec3 day = vec3(0.961, 0.949, 0.922) * mix(0.66, 1.26, v) * (1.0 - k.x * 0.55) + vec3(0.9, 1.35, 1.5) * k.y * 1.5;
  vec3 night = mix(vec3(0.02, 0.05, 0.40), vec3(0.95, 1.15, 1.2), v * v * v) + vec3(0.7, 1.1, 1.3) * k.y;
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
  edge = false;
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
  vec3 seen = room(normalize(turn * reflect(d, n)));
  vec3 e = refract(d, n, 1.0 / ior), q = p, m, g, c = vec3(0.0); float path = 0.0;
  for (int i = 0; i < 2; i++) { // where the light can't get out, it bounces inside once more, which is what makes edges glitter
    float go = leave(q, e); path += go; q += e * go; m = normal(q); g = refract(e, -m, ior);
    if (dot(g, g) > 0.01 || i == 1) break;
    e = reflect(e, m);
  }
  if (dot(g, g) < 0.01) g = reflect(e, -m);
  for (int i = 0; i < 3; i++) { // red, green and blue each bend by their own amount
    vec3 r = refract(e, -m, ior + (float(i) - 1.0) * 0.04);
    c += beyond(q, normalize(dot(r, r) > 0.01 ? r : g)) * vec3(i == 0, i == 1, i == 2);
  }
  c = c * exp(-tint * path) + vec3(0.015, 0.05, 0.30) * (1.0 - exp(-path * 3.0)); // thick glass keeps the blue, and glows a little
  return vec4(min(mix(c, seen, clamp(mirror + 0.10 * smoothstep(0.9, 0.5, face), 0.0, 1.0)), 1.0), 1.0);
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
    float glow = map(x.xy).b; below += vec4(vec3(0.09, 0.22, 1.0) * glow * 0.6 + vec3(0.3, 0.5, 1.0) * k.y, glow * 0.15) * dark * rise;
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
}`;var r=e.i(27522);let n=null,s="";function l(){return n??=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),s||=getComputedStyle(document.documentElement).getPropertyValue("--font-wide")||"sans-serif",n}let h=e=>`900 ${e}px ${s}`;async function c(e){l();let[t]=s.split(",");try{return(await document.fonts.load(`900 200px ${t}`,e)).length>0}catch{return!1}}function m(e){let t=l();t.font=h(300);let i=e.map(e=>[...e].reduce((e,i)=>e+t.measureText(i).width+-3,3)/218.7);return{wide:i,W:Math.max(...i),H:e.length+.12*(e.length-1)}}let f=!1,d=1,u=new Map;function p(){for(let{job:e,done:i}of(t=null,u.values()))i((0,r.solve)(e));u.clear()}let v=!1;class g{canvas;shop;options;dark;light;rise;clear;matrix;sheet;half;eye;thick;maps;flat;shape;time;change;latest;w;h;ratio;removed;constructor(e,t,i){this.canvas=e,this.shop=t,this.options=i,this.dark=0,this.light=[0,0],this.rise=1,this.clear=1e5,this.matrix=new DOMMatrix,this.sheet=new DOMMatrix,this.half=[1e4,1e4],this.eye=1800,this.shape=null,this.time=0,this.change=1,this.latest=0,this.w=0,this.h=0,this.ratio=1,this.removed=!1,this.thick=i.thick,this.maps=[t.gl.createTexture(),t.gl.createTexture()],this.flat=e===t.canvas?null:e.getContext("2d"),t.pieces.add(i.gone)}get ready(){return!!this.shape&&!this.shop.lost&&!this.removed}get changing(){return this.change<1}async say(i,{flow:o=!1,...a}={}){let n=++this.latest,{mask:s,shape:c}=function(e,{most:t=1300,room:i}){let{wide:o,W:a,H:r}=m(e),[n,s]=i??[a,r],c=[n+.84,s+.84],f=Math.min(t/c[0],t/c[1]),d=Math.round(c[0]*f),u=Math.round(c[1]*f),p=l();p.canvas.width=d,p.canvas.height=u,p.font=h(f/.729),p.fillStyle="#fff",e.forEach((e,t)=>{let i=(d-o[t]*f)/2,a=(u-r*f)/2+(1+1.12*t)*f;for(let t of e)p.fillText(t,i,a),i+=p.measureText(t).width+-.013717421124828533*f});let{data:v}=p.getImageData(0,0,d,u),g=new Float32Array(d*u);for(let e=0;e<g.length;e++)g[e]=v[4*e+3]/255;return{mask:g,shape:{W:d,H:u,k:f,size:[d/f,u/f],reach:[n+.06,s+.06]}}}(i,a),v=await function(i){if(void 0===t)try{(t=e.r(51052)(Worker,{type:"module"})).onmessage=({data:e})=>{if(e.ready){f=!0;return}u.get(e.id)?.done(e.map),u.delete(e.id)},t.onerror=p}catch{t=null}let o=t;return o?new Promise(e=>{let t=d++;u.set(t,{job:i,done:e}),o.postMessage({...i,id:t}),setTimeout(()=>u.has(t)&&!f&&p(),4e3)}):Promise.resolve((0,r.solve)(i))}({mask:s,W:c.W,H:c.H,k:c.k});return!!await this.shop.built&&!this.shop.lost&&!this.removed&&n===this.latest&&(o&&this.shape?(this.maps.reverse(),this.change=0):(this.put(this.maps[0],c,v),this.change=1),this.put(this.maps[1],c,v),this.shape=c,!0)}resize(e,t,i){this.w=e,this.h=t,this.ratio=i}draw(e=0){let{shape:t,w:i,h:o,ratio:a,shop:r,options:n,flat:s}=this;if(!this.ready||!t||!i||!o)return;let{gl:l,at:h,canvas:c}=r,m=Math.round(i*a),f=Math.round(o*a);(s?c.width<m||c.height<f:c.width!==m||c.height!==f)&&(c.width=s?Math.max(c.width,m):m,c.height=s?Math.max(c.height,f):f),r.last!==this&&(r.last=this,c.style.visibility=s?"hidden":"visible"),this.time+=e,this.change<1&&(this.change=Math.min(1,this.change+1.5*e));let d=this.matrix,u=Math.hypot(d.m11,d.m12,d.m13),p=d.inverse(),v=p.multiply(this.sheet),g=Math.hypot(v.m31,v.m32,v.m33),[x,w,y]=[v.m31/g,v.m32/g,v.m33/g],b=this.change*this.change*(3-2*this.change);if(l.viewport(0,0,m,f),l.useProgram(r.program),l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,this.maps[0]),l.uniform1i(h.a,0),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,this.maps[1]),l.uniform1i(h.b,1),l.uniformMatrix4fv(h.pane,!1,this.sheet.inverse().toFloat32Array()),l.uniformMatrix4fv(h.seat,!1,v.toFloat32Array()),l.uniform2f(h.half_,...this.half),l.uniform4f(h.floor_,x,w,y,-(x*v.m41+w*v.m42+y*v.m43)),l.uniformMatrix4fv(h.back,!1,p.toFloat32Array()),l.uniformMatrix3fv(h.turn,!1,[d.m11,d.m12,d.m13,d.m21,d.m22,d.m23,d.m31,d.m32,d.m33].map(e=>e/u)),l.uniform2f(h.view,i,o),l.uniform1f(h.eye,this.eye),l.uniform1f(h.change,b),l.uniform2f(h.size,...t.size),l.uniform2f(h.reach,...t.reach),l.uniform1f(h.texel,1/t.k),l.uniform1f(h.px,1/(u*a)),l.uniform1f(h.thick,n.thick),l.uniform1f(h.bevel,n.bevel),l.uniform3f(h.tint,...n.tint),l.uniform1f(h.rise,Math.max(.02,this.rise)),l.uniform1f(h.shadow,1),l.uniform1f(h.clear_,this.clear),l.uniform1f(h.time,this.time),l.uniform1f(h.dark,this.dark),l.uniform2f(h.light,...this.light),l.uniform4i(h.most,44,20,6,5),l.drawArrays(l.TRIANGLE_STRIP,0,4),!s)return;let{canvas:E}=this;(E.width!==m||E.height!==f)&&(E.width=m,E.height=f),s.globalCompositeOperation="copy",s.drawImage(c,0,c.height-f,m,f,0,0,m,f)}giveUp(){for(let e of(v=!0,this.shop.lost=!0,this.shop.pieces))e();this.shop.gl.getExtension("WEBGL_lose_context")?.loseContext()}remove(){if(this.removed)return;this.removed=!0;let{gl:e,pieces:t,canvas:i}=this.shop;t.delete(this.options.gone),this.maps.forEach(t=>e.deleteTexture(t)),t.size||(i.width=i.height=1)}put(e,{W:t,H:i},o){let{gl:a}=this.shop;for(let[r,n]of(a.bindTexture(a.TEXTURE_2D,e),a.texImage2D(a.TEXTURE_2D,0,a.RGBA16F,t,i,0,a.RGBA,a.FLOAT,o),[[a.TEXTURE_MIN_FILTER,a.LINEAR],[a.TEXTURE_MAG_FILTER,a.LINEAR],[a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE],[a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE]]))a.texParameteri(a.TEXTURE_2D,r,n)}}e.s(["CAP",0,.729,"THICK",0,.21,"createGlass",0,function(e,t){let r,n,s,l=v?null:(n=(r=document.querySelector("canvas[data-glass-main]"))??e,s=i&&i.canvas!==n&&!i.pieces.size&&(r||i.lost||!i.canvas.isConnected),(void 0===i||s)&&(i?.gl.getExtension("WEBGL_lose_context")?.loseContext(),i=function(e){let t,i,r=e.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance",failIfMajorPerformanceCaveat:!0});if(!r||((i="WebKit WebGL"===(t=String(r.getParameter(r.RENDERER)))&&r.getExtension("WEBGL_debug_renderer_info"))&&(t=String(r.getParameter(i.UNMASKED_RENDERER_WEBGL))),/swiftshader|llvmpipe|softpipe|software|basic render/i.test(t)&&(r.getExtension("WEBGL_lose_context")?.loseContext(),1)))return null;let n=r.createProgram(),s=r.getExtension("KHR_parallel_shader_compile");for(let[e,t]of[[r.VERTEX_SHADER,o],[r.FRAGMENT_SHADER,a]]){let i=r.createShader(e);r.shaderSource(i,t),r.compileShader(i),r.attachShader(n,i)}r.bindAttribLocation(n,0,"p"),r.linkProgram(n);let l={canvas:e,gl:r,program:n,at:{},lost:!1,last:null,pieces:new Set,built:new Promise(e=>{let t=()=>{if(s&&!r.isContextLost()&&!r.getProgramParameter(n,s.COMPLETION_STATUS_KHR))return void setTimeout(t,25);let i=!!r.getProgramParameter(n,r.LINK_STATUS),o=i?r.getProgramParameter(n,r.ACTIVE_UNIFORMS):0;for(let e=0;e<o;e++){let{name:t}=r.getActiveUniform(n,e);l.at[t]=r.getUniformLocation(n,t)}e(i)};setTimeout(t)})};return r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),e.addEventListener("webglcontextlost",()=>{for(let e of(l.lost=!0,l.pieces))e()}),l}(n)),i&&!i.lost?i:null);return l&&new g(e,l,{thick:.21,bevel:.2,tint:[3.9,2.5,.08],...t})},"fontReady",0,c,"linesFor",0,function(e,t,i){let o=e.trim().split(/\s+/),a=[[o.join(" ")]];for(let e=1;e<o.length;e++){a.push([o.slice(0,e).join(" "),o.slice(e).join(" ")]);for(let t=e+1;t<o.length;t++)a.push([o.slice(0,e).join(" "),o.slice(e,t).join(" "),o.slice(t).join(" ")])}return a.map(e=>{let{W:o,H:a}=m(e);return{lines:e,unit:Math.min(t/o,i/a)}}).reduce((e,t)=>t.unit>e.unit?t:e)},"sizeOf",0,m],73617);var x=e.i(42295);e.s(["createPace",0,function(e,t){let i=Math.min(devicePixelRatio||1,(0,x.isSmall)()?2:1.75),o=i,a=0,r=!1,n=0,s=0,l=!1,h=[],c=160,m=()=>e.resize(t.clientWidth,t.clientHeight,i);return{fit:m,felt(e,t){let f=e-a,d=!r;if(a=e,r=t,l||d)return!0;if(c>0)return c-=f,!0;h.push(f);let u=h.reduce((e,t)=>e+t,0);if(h.length<12&&(h.length<3||u<800))return!0;let p=h.sort((e,t)=>e-t)[h.length>>1];return(h=[],p<24)?(s=0,!0):!(n||s++)||(n&&p>.85*n?(l=!0,!(p>70)&&(i=o,m(),!0)):i<=.8?(l=!0,p<=70):(n=p,o=i,i=Math.max(.8,i*(0,x.clamp)(Math.sqrt(14/p),.3,.88)),c=30,m(),!0))}}}],71582)},27522,e=>{"use strict";function t(e,t,i){let o=Math.max(t,i),a=new Float64Array(o),r=new Int32Array(o),n=new Float64Array(o+1),s=(t,i,o)=>{for(let r=0;r<o;r++)a[r]=e[t+r*i];r[0]=0,n[0]=-1e20,n[1]=1e20;for(let e=1,t=0;e<o;e++){let i;do{let o=r[t];i=(a[e]-a[o]+e*e-o*o)/(e-o)/2}while(i<=n[t]&&--t>-1)r[++t]=e,n[t]=i,n[t+1]=1e20}for(let s=0,l=0;s<o;s++){for(;n[l+1]<s;)l++;let o=r[l];e[t+s*i]=a[o]+(s-o)*(s-o)}};for(let e=0;e<t;e++)s(e,t,i);for(let e=0;e<i;e++)s(e*t,1,t)}e.s(["solve",0,function({mask:e,W:i,H:o,k:a}){let r=i*o,n=new Float64Array(r),s=new Float64Array(r);for(let t=0;t<r;t++){let i=e[t],o=.5-i;n[t]=0===i?1e12:o>0?o*o:0,s[t]=1===i?1e12:o<0?o*o:0}t(n,i,o),t(s,i,o);let l=function(e,t,i){let o=[[e,t,i]];for(;;){let[e,t,i]=o[o.length-1];if(t<=48||i<=16)break;let a=t>>1,r=i>>1,n=new Float32Array(a*r);for(let i=0;i<r;i++)for(let o=0;o<a;o++){let r=2*i*t+2*o;n[i*a+o]=(e[r]+e[r+1]+e[r+t]+e[r+t+1])/4}o.push([n,a,r])}let a=new Float32Array(0),r=0,n=0;for(let e=o.length-1;e>=0;e--){let[t,i,s]=o[e],l=new Float32Array(i*s);if(r)for(let e=0;e<s;e++){let t=Math.min(n-1.001,Math.max(0,(e-.5)/2)),o=0|t,s=t-o;for(let t=0;t<i;t++){let n=Math.min(r-1.001,Math.max(0,(t-.5)/2)),h=0|n,c=n-h,m=o*r+h,f=a[m]*(1-c)+a[m+1]*c,d=a[m+r]*(1-c)+a[m+r+1]*c;l[e*i+t]=4*(f*(1-s)+d*s)}}let h=e===o.length-1?80:0===e?12:24,c=0===e?1.45:1.7;for(let e=0;e<h;e++)for(let o=1;o<s-1;o++)for(let a=1+(o+e&1),r=o*i+a;a<i-1;a+=2,r+=2){let e=t[r];if(e<.02){l[r]=0;continue}let o=(l[r-1]+l[r+1]+l[r-i]+l[r+i]+4)/(4+6*(1-e)/e);l[r]+=(o-l[r])*c,l[r]<0&&(l[r]=0)}a=l,r=i,n=s}return a}(e,i,o),{soft:h,w:c,h:m}=function(e,t,i,o){let a=Math.ceil(t/6),r=Math.ceil(i/6),n=Math.max(1,Math.round(.085*o/6)),s=new Float32Array(a*r);for(let o=0;o<i;o++)for(let i=0;i<t;i++)s[(o/6|0)*a+(i/6|0)]+=e[o*t+i]/36;for(let e=0;e<6;e++){let t=e%2==0,i=new Float32Array(a*r);for(let e=0;e<r;e++)for(let o=0;o<a;o++){let l=0;for(let i=-n;i<=n;i++){let n=t?o+i:o,h=t?e:e+i;n>=0&&h>=0&&n<a&&h<r&&(l+=s[h*a+n])}i[e*a+o]=l/(2*n+1)}s=i}return{soft:s,w:a,h:r}}(e,i,o,a),f=new Float32Array(4*r);for(let e=0;e<o;e++){let t=Math.min(m-1.001,Math.max(0,e/6-.5)),o=0|t,r=t-o;for(let t=0;t<i;t++){let m=e*i+t,d=Math.min(c-1.001,Math.max(0,t/6-.5)),u=0|d,p=d-u,v=o*c+u,g=h[v]*(1-p)+h[v+1]*p,x=h[v+c]*(1-p)+h[v+c+1]*p;f[4*m]=(Math.sqrt(s[m])-Math.sqrt(n[m]))/a,f[4*m+1]=l[m]/(a*a),f[4*m+2]=g*(1-r)+x*r}}return f}])},77389,e=>{e.q("/_next/static/media/shape.worker.18gye6n-cqynk.ts")},91342,e=>{"use strict";var t=e.i(42295),i=e.i(73617),o=e.i(71582);e.s(["stand",0,function(e,{dark:a=!1,tip:r=10,letters:n}={}){let s=e.querySelector("canvas"),l=null,h=null,c="",m="",f=1,d=0,u=0,p=[0,0],v={x:0,y:0},g=(0,t.isCalm)(),x=()=>e.removeAttribute("data-drawn");async function w(r,d=!0){c=r;let[v,y]=p=[e.clientWidth,e.clientHeight];if(!v||!y||!await (0,i.fontReady)(r)||!(l??=(0,i.createGlass)(s,{gone:x})))return;h??=(0,o.createPace)(l,s),l.dark=+!!a;let b=n?{lines:[r],unit:1}:(0,i.linesFor)(r,v*((0,t.isSmall)()?.88:.86),.7*y),E=n?[Math.max(...[...n].map(e=>(0,i.sizeOf)([e]).W)),1]:void 0;await l.say(b.lines,{flow:d&&!g&&!!m,room:E,most:1e3})&&(m=r,f=E?Math.min(.8*v/E[0],.74*y):b.unit,h.fit(),u=performance.now()+3e3,(0,t.wake)())}(0,t.followPointer)();let y=(0,t.addMover)((i,o)=>{if(!l?.ready||!h)return!1;let n=e.getBoundingClientRect();if(n.bottom<-40||n.top>innerHeight+40)return!1;let s=!g&&((0,t.hasMouse)()||t.pointer.held),c=(n.top+n.height/2-innerHeight/2)/innerHeight,m=s?t.pointer.x:0,p=s?t.pointer.y:(0,t.clamp)(c,-.6,.6)*(1.4*!g);v.x=(0,t.mix)(v.x,m,(0,t.ease)(i,5)),v.y=(0,t.mix)(v.y,p,(0,t.ease)(i,5));let x=n.top<.8*innerHeight||d>.5?1:.02;d=g?1:.002>Math.abs(x-d)?x:(0,t.mix)(d,x,(0,t.ease)(i,3.4));let w=Math.abs(v.x-m)+Math.abs(v.y-p)>.002||d!==x||l.changing;w&&(u=o+3e3);let y=u>o&&!g;l.eye=1500,l.rise=d,l.light=[.9*v.x-.1,.7*v.y],l.sheet=new DOMMatrix().translate(0,0,-(l.thick*d+.1)*f),l.matrix=new DOMMatrix().translate(0,a?0:-(.045*e.clientHeight),0).rotate(-v.y*r,v.x*r*1.5+12*!!a,0).scale(f,f,f),h.fit(),l.draw(y?i:0),e.dataset.drawn="";let b=w||y;return h.felt(o,b)||l.giveUp(),b}),b=new ResizeObserver(()=>{!c||e.clientWidth===p[0]&&2>Math.abs(e.clientHeight-p[1])||w(c,!1)});return b.observe(e),addEventListener("scroll",t.wake,{passive:!0}),{say:w,remove(){y(),b.disconnect(),removeEventListener("scroll",t.wake),l?.remove(),l=null,x()}}}])},42295,e=>{"use strict";let t=new Set,i=!1,o=0;function a(e){let r=l((e-o)/1e3,0,.05);o=e;let n=!1;for(let i of t)n=i(r,e)||n;n?requestAnimationFrame(a):i=!1}function r(){i||(i=!0,o=performance.now(),requestAnimationFrame(a))}let n={x:0,y:0,held:!1},s=!1,l=(e,t=0,i=1)=>Math.min(i,Math.max(t,e));e.s(["addMover",0,function(e){return t.add(e),r(),()=>void t.delete(e)},"clamp",0,l,"ease",0,(e,t)=>1-Math.exp(-e*t),"followPointer",0,function(){if(s)return;s=!0;let e=e=>{n.x=e.clientX/window.innerWidth*2-1,n.y=e.clientY/window.innerHeight*2-1,r()},t={passive:!0};for(let i of(addEventListener("pointermove",t=>("touch"!==t.pointerType||n.held)&&e(t),t),addEventListener("pointerdown",t=>{"touch"===t.pointerType&&(n.held=!0,e(t))},t),["pointerup","pointercancel"]))addEventListener(i,e=>{"touch"===e.pointerType&&(Object.assign(n,{x:0,y:0,held:!1}),r())},t)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSmall",0,()=>matchMedia("(max-width: 53.75rem)").matches,"mix",0,(e,t,i)=>e+(t-e)*i,"pointer",0,n,"smooth",0,(e,t,i)=>{let o=l((i-e)/(t-e));return o*o*(3-2*o)},"wake",0,r])},10914,e=>{"use strict";e.s(["default",0,function(t,i){return(o,a)=>(function(t,i,o,a){let r="SharedWorker"===t.name,n=e.b,s=[o.map(t=>e.h("string"==typeof t?t:t.path,n)).reverse(),e.X,n],l=["NEXT_DEPLOYMENT_ID","NEXT_CLIENT_ASSET_SUFFIX"];for(let e=0;e<l.length;e++)s.push(globalThis[l[e]]);let h=new URL(e.h(i,n),location.origin),c=JSON.stringify(s);return r?h.searchParams.set("params",c):h.hash="#params="+encodeURIComponent(c),new t(h,a?{...a,type:void 0}:void 0)})(o,t,i,a)}])},51052,e=>{e.v(e.r(10914).default("static/chunks/turbopack-worker-2ru9m5gbh1na6.js",["static/chunks/3wj0kw1xt_t4j.js","static/chunks/turbopack-0xowq5j4l50qv.js"]))}]);