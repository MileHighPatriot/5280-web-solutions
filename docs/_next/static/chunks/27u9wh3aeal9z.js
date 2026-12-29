(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,84892,48815,59142,6152,24979,25898,t=>{"use strict";var e=t.i(71582),o=t.i(42295),a=t.i(38569),r=t.i(6092);let n=Math.PI/180;function i(t,e,o,a){if(!o&&!a)return;let[r,i]=[t.x-Math.sin(t.turn)*e,t.z+Math.cos(t.turn)*e];t.turn+=o*n,t.x=r+Math.sin(t.turn)*e,t.z=i-Math.cos(t.turn)*e;let l=Math.max(.4,t.up+Math.tan(a*n)*e);t.tip+=Math.atan((l-t.up)/e),t.up=l}t.s(["around",0,i],48815);var l=t.i(70663),s=t.i(72058),f=t.i(51367);let h=(t,e)=>[(e+105)*53,(40.585-t)*69],c={"Fort Collins":h(40.572,-105.079),Loveland:h(40.398,-105.074),Greeley:h(40.415,-104.73),Longmont:h(40.167,-105.102),Boulder:h(40.018,-105.262),Broomfield:h(39.925,-105.075),Westminster:h(39.86,-105.045),Arvada:h(39.808,-105.105),Denver:h(39.742,-104.988),Lakewood:h(39.705,-105.095),Golden:h(39.752,-105.217),Aurora:h(39.717,-104.828),Centennial:h(39.59,-104.868),Littleton:h(39.608,-105.022),"Highlands Ranch":h(39.548,-104.97),Parker:h(39.518,-104.764),"Castle Rock":h(39.375,-104.858),Monument:h(39.09,-104.868),"Colorado Springs":h(38.842,-104.806)},u=[[c["Fort Collins"],5,1],[c.Loveland,3.7,.95],[c.Greeley,4.3,.95],[c.Longmont,3.5,1],[c.Boulder,3.5,1],[c.Broomfield,3,.9],[c.Westminster,3.4,1],[c.Arvada,3.7,1],[c.Denver,6.2,1],[c.Lakewood,4.1,1],[c.Golden,1.9,.8],[c.Aurora,5.2,1],[c.Centennial,3.7,1],[c.Littleton,3,1],[c["Highlands Ranch"],3,1],[c.Parker,3,.9],[c["Castle Rock"],3,.9],[c.Monument,1.9,.7],[c["Colorado Springs"],5,1],[h(40.704,-105.005),1.2,.8],[h(40.477,-104.905),2,.85],[h(40.53,-104.97),1.2,.7],[h(40.305,-105.08),1.3,.8],[h(40.337,-104.93),1.7,.7],[h(40.12,-104.94),2.2,.75],[h(40.045,-105.05),1.8,.75],[h(39.995,-105.09),2,.95],[h(39.975,-105.135),1.7,.9],[h(39.945,-105.16),1.2,.8],[h(39.875,-104.96),3.7,1],[h(39.985,-104.81),2,.85],[h(40.085,-104.805),1.2,.8],[h(39.84,-104.88),3,.7],[h(39.766,-105.08),2.3,1],[h(39.855,-104.675),1.9,.8],[h(39.79,-104.765),3,.85],[h(39.59,-105.115),2.7,.95],[h(39.65,-104.99),2.8,1],[h(39.62,-104.74),3.5,.9],[h(39.535,-104.88),1.7,.95],[h(39.465,-104.895),1.7,.75],[h(39.23,-104.885),.6,.6],[h(39.12,-104.91),.8,.6],[h(39.045,-104.83),1.3,.8],[h(39.02,-104.7),1.8,.35],[h(38.955,-104.765),3.1,1],[h(38.865,-104.73),4.2,1],[h(38.86,-104.915),1,.8],[h(38.745,-104.735),2.5,.95],[h(38.685,-104.7),1.8,.8],[h(38.935,-104.61),1.4,.7]],m=(...t)=>t.map(([t,e])=>h(t,e)),d=m([41,-104.86],[40.87,-104.93],[40.704,-105.008],[40.583,-104.998],[40.523,-104.993],[40.408,-104.991],[40.262,-104.981],[40.16,-104.98],[40,-104.981],[39.914,-104.988],[39.829,-104.985],[39.781,-104.99],[39.757,-105.007],[39.74,-105.017],[39.722,-105.012],[39.7,-104.99],[39.689,-104.96],[39.653,-104.911],[39.629,-104.9],[39.595,-104.885],[39.562,-104.872],[39.45,-104.873],[39.37,-104.862],[39.23,-104.881],[39.13,-104.863],[39.091,-104.861],[39.03,-104.833],[38.965,-104.8],[38.93,-104.814],[38.893,-104.83],[38.833,-104.833],[38.8,-104.818],[38.757,-104.765],[38.7,-104.71],[38.45,-104.62]),p=[m([40.72,-105.13],[40.585,-105.077],[40.4,-105.075],[40.28,-105.1],[40.167,-105.102],[40,-105.1],[39.92,-105.06],[39.8,-105.025],[39.7,-105.025]),m([40.407,-105.12],[40.408,-104.99],[40.4,-104.8],[40.392,-104.72],[40.35,-104.5]),m([40.02,-105.262],[39.96,-105.17],[39.92,-105.1],[39.86,-105.04],[39.829,-104.985]),m([39.7,-105.26],[39.74,-105.15],[39.78,-105.1],[39.785,-105],[39.78,-104.9],[39.752,-104.8],[39.74,-104.65],[39.74,-104.3]),m([39.793,-105.06],[39.822,-104.97],[39.88,-104.87],[39.97,-104.79],[40.1,-104.6],[40.2,-104.4]),m([40.45,-104.69],[40.38,-104.7],[40.2,-104.82],[40.08,-104.81],[39.985,-104.82],[39.85,-104.9]),m([39.71,-105.205],[39.64,-105.17],[39.568,-105.1],[39.565,-105.03],[39.562,-104.872],[39.55,-104.8],[39.58,-104.72],[39.7,-104.71],[39.85,-104.71],[39.95,-104.78],[39.985,-104.9],[40,-104.981],[39.95,-105.1]),m([39.629,-104.9],[39.65,-104.85],[39.7,-104.83],[39.765,-104.815]),m([39.722,-105.012],[39.725,-105.15],[39.75,-105.21]),m([39.7,-104.99],[39.613,-105.02],[39.5,-105.02],[39.44,-104.96],[39.385,-104.865]),m([39.68,-104.87],[39.6,-104.8],[39.518,-104.764],[39.35,-104.76],[39.1,-104.72],[38.97,-104.76]),m([40.16,-104.94],[40.15,-105.1],[40.05,-105.21],[40.018,-105.262]),m([39.02,-104.82],[38.97,-104.79],[38.9,-104.77],[38.83,-104.757],[38.757,-104.765]),m([38.98,-104.74],[38.9,-104.72],[38.8,-104.72],[38.72,-104.71]),m([38.86,-104.95],[38.845,-104.84],[38.84,-104.75],[38.9,-104.63],[39,-104.45])],x=[[41,-105.25],[40.6,-105.16],[40.2,-105.25],[40,-105.3],[39.75,-105.24],[39.55,-105.13],[39.35,-105],[39.1,-104.93],[38.85,-104.93],[38.4,-104.85]].map(([t,e])=>h(t,e));t.s(["foothills",0,x,"highway",0,d,"patches",0,u,"roads",0,p,"towns",0,c],59142);let g=`#version 300 es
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
`,v=`#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, 0., 1.);
}`,y=`#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye;
/* The biggest towns: where they are, how much they light the sky, and whether they're on. */
uniform vec4 domes[3];
out vec4 color;
${s.shared}
void main() {
  vec3 look = normalize(ray);
  float up = look.y;
  vec2 way = normalize(look.xz);
  /* A little daylight is left in the west. */
  float west = smoothstep(-.2, 1., -way.x);
  vec3 low = mix(vec3(.055, .1, .4), vec3(.1, .2, .64), west);
  vec3 sky = mix(INK, low, exp(-max(up, 0.) * 5.5));
  for (int i = 0; i < 3; i++) {
    vec2 to = domes[i].xy - eye.xz;
    float far = length(to);
    float off = distance(way, to / far) * far;
    float wide = 10. + eye.y * 2.;
    sky += vec3(.1, .135, .23) * domes[i].z * domes[i].w * exp(-off * off / (wide * wide) - max(up, 0.) * (6. + far * .3)) / (1. + far * .02);
  }
  /* The last thin line of sun, behind the mountains. */
  float dusk = exp(-max(up, 0.) * 70.) * west;
  sky = mix(sky, vec3(1., .45, .16), dusk * .6);
  sky += vec3(.1, .16, .4) * exp(-max(up, 0.) * 14.) * west;
  /* The ground fades into the same air. */
  vec3 ground = mix(vec3(.012, .022, .085), sky, exp(min(up, 0.) * 30.) * .85);
  vec3 c = mix(ground, sky, smoothstep(-.003, .003, up));
  color = vec4(c + (grain(gl_FragCoord.xy) - .5) * .01, 1.);
}`,w=`${g}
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
}`,M=`#version 300 es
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
}`,b=`${g}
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
}`,A=`#version 300 es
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
}`,E=`${g}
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
}`,T=`#version 300 es
precision highp float;
in float across, bright;
uniform vec4 look;
out vec4 color;
void main() {
  float q = across * across;
  float middle = exp(-q * 46.);
  color = vec4((look.rgb * (exp(-q * 5.) * .42 + middle) + middle * vec3(.42, .5, .62) * step(.6, look.b)) * bright * (1. - q), 0.);
}`,R=`${g}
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
}`;function _({x:t,up:e,z:o,turn:a,tip:r,roll:n,open:i,shift:[l,s]},f){let[h,c,u,m,d,p]=[a,r,n].flatMap(t=>[Math.cos(t),Math.sin(t)]),x=[-c*u,-m,h*u],g=[-h,0,-c],v=[g[1]*x[2]-g[2]*x[1],g[2]*x[0]-g[0]*x[2],g[0]*x[1]-g[1]*x[0]],y=g.map((t,e)=>t*d+v[e]*p),w=v.map((t,e)=>t*d-g[e]*p),[M,b]=[i*f,i],A=[y.map((t,e)=>t/M+x[e]*l),w.map((t,e)=>t/b+x[e]*s),x,x],E=[t,e,o],T=A.map((t,e)=>-t.reduce((t,e,o)=>t+e*E[o],0)-.1*(2===e));return{matrix:[0,1,2,3].flatMap(t=>A.map((e,o)=>t<3?e[t]:T[o])),across:y.map(t=>t*M),above:w.map(t=>t*b),ahead:x.map((t,e)=>t-y[e]*M*l-w[e]*b*s)}}let[S,P,C,k]=[-26,44,-14,142],[F,z]=[P-S+1,k-C+1];function L(t){let e=[];for(let o=0;o<t.length-1;o++){let[a,r,n,i]=[t[Math.max(0,o-1)],t[o],t[o+1],t[Math.min(t.length-1,o+2)]],l=Math.ceil(4*Math.hypot(n[0]-r[0],n[1]-r[1])),s=(t,e)=>Math.hypot(e[0]-t[0],e[1]-t[1])||.001,f=s(r,n),[h,c]=[f/(f+s(a,r)),f/(f+s(n,i))];for(let s=0;s<l+ +(o===t.length-2);s++){let t=s/l,o=e=>{let[o,l]=[(n[e]-a[e])*h,(i[e]-r[e])*c];return(2*t**3-3*t*t+1)*r[e]+(t**3-2*t*t+t)*o+(3*t*t-2*t**3)*n[e]+(t**3-t*t)*l};e.push([o(0),o(1),0,0])}}return e.forEach((t,o)=>{let[a,r]=[e[Math.max(0,o-1)],e[Math.min(e.length-1,o+1)]],n=Math.hypot(r[0]-a[0],r[1]-a[1])||1;t[2]=(r[0]-a[0])/n,t[3]=(r[1]-a[1])/n}),e}let $=[.86,.91,1],I=[1,.95,.86],B=[1,.13,.08],X=[[c["Fort Collins"],.45],[c.Denver,1],[c["Colorado Springs"],.7]];async function D(t,e){let o=(0,l.startChip)(t,l.points);if(!o)return null;let a=()=>e();t.addEventListener("webglcontextlost",a);let r=await (0,s.prepare)(o,[[v,y],[w,M],[b,A],[E,T],[R,A]]);if(!r)return null;let[n,i,h,m,g]=r;function D(t,e,a=0){let r=o.createVertexArray();o.bindVertexArray(r);let n=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,n);let i=t instanceof Float32Array?t:new Float32Array(t);o.bufferData(o.ARRAY_BUFFER,i,o.STATIC_DRAW);let l=e.reduce((t,e)=>t+e);return e.forEach((t,r)=>{o.enableVertexAttribArray(a+r);let n=e.slice(0,r).reduce((t,e)=>t+e,0);o.vertexAttribPointer(a+r,t,o.FLOAT,!1,4*l,4*n)}),{layout:r,buffer:n,count:i.length/l}}let U=D([-1,-1,3,-1,-1,3],[2]),q=function(){let t=new Float32Array(F*z);for(let[[e,o],a,r]of u){let n=1.2*a;for(let a=Math.ceil(o-n);a<=o+n;a++)for(let i=Math.ceil(e-n);i<=e+n;i++){let l=(a-C)*F+i-S;if(i<S||i>P||a<C||a>k)continue;let s=r*Math.min(1,Math.max(0,(1-Math.hypot(i-e,a-o)/n)*2.1));t[l]=1-(1-t[l])*(1-s)}}let e=(0,f.dice)(52);for(let o=0;o<t.length;o++)t[o]*=.62+.38*e();let o=[];for(let e=0;e<z-1;e++)for(let a=0;a<F-1;a++){let r=e*F+a,n=[t[r],t[r+1],t[r+F],t[r+F+1]];Math.max(...n)>.04&&o.push(a+S,e+C,...n)}return new Float32Array(o)}(),O=D(function(){let t=[],e=(e,o,a,r)=>{for(let n=o/2;n<1;n+=o)t.push([e,n,a,r],[n,e,a,r])};for(let t=0;t<8;t++)t?4===t?e(.5,.055,.7,1):e(t/8,.085,.34,.8):e(0,.034,1,1.5);let o=(0,f.dice)(5280);for(let e=t.length-1;e>0;e--){let a=Math.floor(o()*(e+1));[t[e],t[a]]=[t[a],t[e]]}return new Float32Array(t.flat())}(),[4]),Y=new Float32Array(q.length),V=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,V),o.bufferData(o.ARRAY_BUFFER,Y.byteLength,o.DYNAMIC_DRAW);let N=t=>{o.vertexAttribPointer(1,2,o.FLOAT,!1,24,24*t),o.vertexAttribPointer(2,4,o.FLOAT,!1,24,24*t+8)};for(let t of[1,2])o.enableVertexAttribArray(t),o.vertexAttribDivisor(t,1);N(0);let H=[d,...p].map(L),W=H.map(t=>D(t.flatMap(t=>[...t,-1,...t,1]),[4,1])),j=D((function(){let t=(0,f.dice)(303),e=[],o=(t,o,a,r,n)=>e.push([t,o,a,0,t,o,a,r,...n,0]),a=t=>{let e=Math.max(1,x.findIndex(([,e])=>e>t)),[[o,a],[r,n]]=[x[e-1],x[e]];return o+(r-o)*(t-a)/(n-a)};for(let e=0;e<3600;e++){let[e,r]=[S-8+84*t(),-26+172*t()];if(e<a(r)&&t()>.12)continue;let n=.25+t()**3*.75;o(e,0,r,.013+.008*n,[n,n*(.62+.3*t()),n*(.3+.5*t())])}for(let[[e,a],r,n,i,l]of[[[c.Denver[0]-.35,c.Denver[1]-.55],74,.62,.42,Math.PI/4],[[5.4,66.6],26,.5,.12,0],[[c["Colorado Springs"][0]-.9,c["Colorado Springs"][1]+.4],22,.3,.1,0]])for(let s=0;s<r;s++){let[r,s]=[t()+t()-1,t()+t()-1].map(t=>.07*Math.round(t*n/.07)),[f,h]=[e+r*Math.cos(l)-s*Math.sin(l),a+r*Math.sin(l)+s*Math.cos(l)],c=i*(.25+.75*t())*Math.exp(-(r*r+s*s)/(n*n));for(let e=.012;e<c;e+=.013)for(let a of[-.011,.011]){if(.42>t())continue;let r=.35+.4*t();o(f+a,e,h+(t()-.5)*.02,.008,[r,.88*r,.7*r])}c>.45*i&&o(f,c+.012,h,.014,[1,.12,.08])}return e})().flat(),[4,4,4]),G=D((function(t){let e=(0,f.dice)(25),[,o]=c.Denver;return t.flatMap((t,a)=>{let r=!a,n=[];for(let a of[!0,!1])for(let[i,l,s,f]of t){let t=Math.exp(-(((l-o)/17)**2))+.45*Math.exp(-(((l-121)/9)**2));for(let o=0;o<2;o++){if(e()>(r?.3+.85*t:.1+.3*t))continue;let o=a?1:-1,[h,c]=[-f*o,s*o].map(t=>t*(.028+(r?.03*e():0))),u=.9+.5*e(),m=[i+h-s*o*u,.004,l+c-f*o*u],d=[i+h+s*o*u,.004,l+c+f*o*u],p=(r?.95:.55)*(.6+.4*e()),x=(a?B:I).map(t=>t*p);n.push([...m,e(),...d,r?.02:.014,...x,.05+.03*e()])}}return n})})(H).flat(),[4,4,4]),{ONE:K,POINTS:Q,TRIANGLE_STRIP:Z}=o;return o.disable(o.DEPTH_TEST),o.blendFunc(K,K),{resize:(e,o,a)=>(0,s.fit)(t,e,o,a),group(t){let e=D(t.flat(),[4,4,4]);return{...e,drop(){o.deleteBuffer(e.buffer),o.deleteVertexArray(e.layout)}}},draw(e,{on:a,driven:r,names:l}){let s=t.width/t.height,{matrix:f,across:c,above:u,ahead:d}=_(e,s),p=t.width/(t.clientWidth||t.width);o.viewport(0,0,t.width,t.height),o.disable(o.BLEND),o.useProgram(n.program),o.uniform3f(n.at.across,...c),o.uniform3f(n.at.above,...u),o.uniform3f(n.at.ahead,...d),o.uniform3f(n.at.eye,e.x,e.up,e.z),o.uniform4fv(n.at.domes,X.flatMap(([[t,e],o])=>[t,e,o,Math.min(1,Math.max(0,(a-e)/12))])),o.bindVertexArray(U.layout),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.BLEND);let x=({program:r,at:n})=>{o.useProgram(r),o.uniformMatrix4fv(n.view,!1,f),o.uniform3f(n.eye,e.x,e.up,e.z),o.uniform1f(n.unit,t.height/(2*e.open)),o.uniform1f(n.least,1.15*p),o.uniform1f(n.on,a)},[v,y]=[-Math.sin(e.turn),Math.cos(e.turn)],w=e.open*s*(1+Math.abs(e.shift[0]))*1.12,M=[],b=0,A=0;for(let t of[8,16,32,1e3]){let o=b;for(let o=0;o<q.length;o+=6){let[r,n]=[q[o]+.5-e.x,q[o+1]+.5-e.z],i=r*v+n*y,l=Math.hypot(r,n);if(!(l<A)&&!(l>=t)&&!(i<-1.5)&&!(q[o+1]>a)&&!(Math.abs(r*y-n*v)>Math.max(0,i+e.up)*w+1.6)){for(let t=0;t<6;t++)Y[6*b+t]=q[o+t];b++}}M.push([A,o,b-o]),A=t}for(let[e,a,r]of(o.bindBuffer(o.ARRAY_BUFFER,V),o.bufferSubData(o.ARRAY_BUFFER,0,Y,0,6*b),o.bindVertexArray(O.layout),o.bindBuffer(o.ARRAY_BUFFER,V),N(0),x(i),o.drawArraysInstanced(Z,0,4,b),x(m),o.uniform2f(m.at.frame,t.width,t.height),W.forEach(({layout:t,count:e},a)=>{a?o.uniform4f(m.at.look,.34,.26,.18,.035):o.uniform4f(m.at.look,.17,.31,1,.09),o.bindVertexArray(t),o.drawArrays(Z,0,e)}),x(h),o.uniform1f(h.at.count,O.count),o.bindVertexArray(O.layout),o.bindBuffer(o.ARRAY_BUFFER,V),M)){if(!r)continue;N(a);let t=Math.ceil(O.count*Math.min(1,Math.max(.1,8/Math.max(e-1,.1))));o.drawArraysInstanced(Q,0,t,r)}for(let{lights:t,gone:e,before:a=.017}of(x(g),o.uniform3f(g.at.name,...$),o.uniform1f(g.at.driven,-1),o.uniform1f(g.at.gone,0),o.uniform1f(g.at.before,.017),o.bindVertexArray(j.layout),o.drawArrays(Q,0,j.count),l))o.uniform1f(g.at.gone,e),o.uniform1f(g.at.before,a),o.bindVertexArray(t.layout),o.drawArrays(Q,0,t.count);o.uniform1f(g.at.driven,r),o.bindVertexArray(G.layout),o.drawArrays(Q,0,G.count)},remove(){t.removeEventListener("webglcontextlost",a),o.getExtension("WEBGL_lose_context")?.loseContext()}}}t.s(["LIT",0,$,"aim",0,_,"createFlight",0,D],6152);let U=t=>Math.round(8*t)/8;function q(t,e,o,a,[r,n],i){let{matrix:l}=_(a,r/n),[s,h]=[Math.cos(a.turn),Math.sin(a.turn)],[c,u]=e,m=l[3]*c+l[11]*u+l[15],d=n/(2*a.open*m),[p,x]=[(o.left+o.width/2)/r*2-1,1-(o.top+o.height/2)/n*2],g=(x*m-(l[1]*c+l[9]*u+l[13]))/(l[5]-x*l[7]),v=(p*(m+l[7]*g)-(l[0]*c+l[4]*g+l[8]*u+l[12]))/(-(l[0]*s)+-(l[8]*h)),y=(0,f.dice)(97*t.length+t.charCodeAt(0)),{dots:w,gap:M}=function(t,e,o,a="center"){let r=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),n=getComputedStyle(document.documentElement).getPropertyValue("--font-text")||"sans-serif",i=`650 150px ${n}`;r.font=i;let l=t=>r.measureText(t).width,s=[t],f=0;for(let a of function t(e,o){if(1===o||e.length<2)return[[e.join(" ")]];let a=e.slice(1).flatMap((a,r)=>t(e.slice(r+1),o-1).map(t=>[e.slice(0,r+1).join(" "),...t]));return[[e.join(" ")],...a]}(t.split(" "),3)){let t=Math.min(e/Math.max(...a.map(l)),o/(147*a.length));t>f&&([s,f]=[a,t])}let[h,c]=[Math.ceil(Math.max(...s.map(l)))+8,Math.ceil(147*s.length+52.5)];Object.assign(r.canvas,{width:h,height:c}),r.font=i,r.textAlign=a,r.fillStyle="#fff",s.forEach((t,e)=>r.fillText(t,"left"===a?4:h/2,129+147*e));let{data:u}=r.getImageData(0,0,h,c),m=new Float32Array(h*c),d=(t,...e)=>{for(let[o,a]of e)m[t]=Math.min(m[t],m[t+o]+a)},[p,x]=[1,Math.SQRT2];for(let t=1;t<c-1;t++)for(let e=1;e<h-1;e++){let o=t*h+e;u[4*o+3]<128||(m[o]=1e6,d(o,[-1,p],[-h,p],[-h-1,x],[1-h,x]))}for(let t=c-2;t>0;t--)for(let e=h-2;e>0;e--)d(t*h+e,[1,p],[h,p],[h+1,x],[h-1,x]);let g=Math.ceil(h/9)+2,v=new Map,y=[],w=(t,e)=>{let o=Math.floor(e/9)*g+Math.floor(t/9);for(let a of[-g,0,g])for(let r of[-1,0,1])for(let[n,i]of v.get(o+a+r)??[])if((n-t)**2+(i-e)**2<70.05690000000001)return!1;return v.has(o)||v.set(o,[]),v.get(o).push([t,e]),!0};for(let t of[.42,1.36,2.3].map(t=>9*t))for(let e=0;e<c;e++)for(let o=0;o<h;o++).75>Math.abs(m[e*h+o]-t)&&w(o,e)&&y.push([o,e]);let M=75+(s.length-1)*73.5,b="left"===a?e/f/2+4:h/2;return{dots:y.map(([t,e])=>[(t-b)*f,(M-e)*f]),gap:9*f}}(t,o.width/d,o.height/d,i);return w.sort((t,e)=>t[0]-e[0]),w.map(([t,e],o)=>{let a=o/w.length,r=(a+(y()-.5)*.16-.5)*5.5,n=(y()-.5)*4,[i,l]=[c-s*r-h*n,u-h*r+s*n],f=.4>y();return[....5>y()?[U(i),0,l]:[i,0,U(l)],.55*y()+.45*a,c-s*(t+v),g+e,u-h*(t+v),.43*M,...f?[.8,.88,1]:[1,.72,.42],y()]})}function O(t){let e=[...t.querySelectorAll("[data-town]")].map(t=>{let e=t.dataset.town;return{it:t,name:e,spot:c[e],main:"a"===t.localName,size:[0,0],shown:!1}});return{measure(){for(let t of e)t.size=[t.it.offsetWidth,t.it.offsetHeight]},place(t,[o,a],{on:r,taken:n,without:i}){let{matrix:l}=_(t,o/a),s=[...n],f=t=>t.left>8&&t.left+t.width<o-8&&t.top>60&&t.top+t.height<a-60&&!s.some(e=>t.left<e.left+e.width+6&&e.left<t.left+t.width+6&&t.top<e.top+e.height+3&&e.top<t.top+t.height+3),h=e.map(t=>{let[e,r]=t.spot,n=l[3]*e+l[11]*r+l[15],i=((l[0]*e+l[8]*r+l[12])/n+1)*o/2,s=(1-(l[1]*e+l[9]*r+l[13])/n)*a/2;return{tag:t,far:n,left:i,top:s}});for(let{tag:t,far:e,left:o,top:a}of(h.sort((t,e)=>t.far*(t.tag.main?.55:1)-e.far*(e.tag.main?.55:1)),h)){let[n,l]=t.size,h={left:o-n/2,top:a-l,width:n,height:l},c=e>1.5&&e<80&&r>t.spot[1]+1&&!i.includes(t.name)&&f(h);c&&s.push(h),c!==t.shown&&(t.shown=c,t.it.toggleAttribute("data-on",c)),e>.5&&(t.it.style.transform=`translate(${h.left.toFixed(1)}px, ${h.top.toFixed(1)}px)`)}}}}t.s(["fromStreets",0,t=>t.map(t=>({spark:t,home:t.slice(0,3)})),"lift",0,q,"regroup",0,function(t,e,a,r){let[n,i]=[Math.cos(r),Math.sin(r)],l=t=>-(t[4]*n+t[6]*i),s=[...t].sort((t,e)=>l(t.spark)-l(e.spark)),f=[...a].sort((t,e)=>l(t)-l(e)),h=Math.max(s.length,f.length),c=(t,e)=>{let o=Math.floor(e*t.length/h);return e&&Math.floor((e-1)*t.length/h)===o?null:t[o]};return Array.from({length:h},(t,a)=>{let[r,n]=[c(s,a),c(f,a)],i=r?.home??n.slice(0,3),l=r?function([t,e,a,r,n,i,l,,,,,s],f){let h=(0,o.clamp)(1.6*f-.6*r),[c,u]=[h*h*(3-2*h),(0,o.smooth)(.12,1,h)],m=.32*Math.sin(h*Math.PI);return[(0,o.mix)(t,n,u)+Math.sin(40*s+5*h)*m,(0,o.mix)(e,i,c)+.5*Math.cos(70*s+4*h)*m,(0,o.mix)(a,l,u)+Math.cos(55*s+5*h)*m]}(r.spark,e):i,[u,m]=n?[n.slice(4,7),n[7]]:[i,.012],d=(n??r.spark)[11];return{spark:[...l,7.3*d%1*.7+a/h*.3,...u,m,...$,d],home:i}})}],24979),t.s(["createTags",0,O],25898);let Y=Math.PI/180,V={"Fort Collins":{turn:0,back:8.2,climb:0},Boulder:{turn:42,back:7.6,climb:1.5},Denver:{turn:-4,back:6.6,climb:.7},Lakewood:{turn:54,back:7,climb:.35},Aurora:{turn:-54,back:7.4,climb:.6},"Colorado Springs":{turn:3,back:8.4,climb:2.2}};async function N(t,n,l){let s=t.querySelector(".fly-stage"),f=s.querySelector("canvas"),h=[...t.querySelectorAll("[data-stop]")],u=t.querySelector(".fly-top"),m=[u,...t.querySelectorAll(".fly-words")],d=O(s),[p,x]=[".fly-mile",".fly-up"].map(t=>s.querySelector(t)),g=s.querySelector(".fly-where"),v=s.querySelector(".fly-turner"),y=(0,o.isCalm)(),w=n.length,M=await D(f,l);if(!M||!t.isConnected)return M?.remove(),t.isConnected&&l(),null;let b=(0,e.createPace)(M,f),[A,E]=[1,1],T=!1,R=0,_={left:0,top:0,width:1,height:1},S=[],P=[];function C(){[A,E]=[s.clientWidth,s.clientHeight],T=(0,o.isStacked)(),R=parseFloat(getComputedStyle(m[1]).top)||0;let{left:e,width:a}=u.getBoundingClientRect(),r=parseFloat(getComputedStyle(document.documentElement).fontSize),i=parseFloat(getComputedStyle(t).getPropertyValue("--header"))*r,l=T?e:Math.max(.375*A,m[1].getBoundingClientRect().right+24);for(let[o,r]of Object.entries(_=T?{left:l,top:i+.018*E,width:a,height:.158*E}:{left:l,top:i+.05*E,width:A-e-l,height:.31*E}))t.style.setProperty(`--name-${o}`,`${r.toFixed(1)}px`);for(let e of(S=Array.from({length:w+1},(e,o)=>(function(e){let o=T?.52:.46,a=4*Y,r=(a,r)=>{let n;return Math.max(-.6,Math.min(r,1-(n=e?m[e].getBoundingClientRect().top-R:t.getBoundingClientRect().top,(m[e].querySelector("a:last-of-type:not(h3 a)").getBoundingClientRect().bottom-n+(e?-.03:.045)*E)/E*2)))-Math.tan(a)/o};if(!e)return T?{x:-1.5,up:2.3,z:-9.5,turn:+Y,tip:7*Y,roll:0,open:o,shift:[0,r(7*Y,-.06)]}:{x:-.5,up:2.4,z:-9.5,turn:0,tip:7*Y,roll:0,open:o,shift:[.1,r(7*Y,0)]};let{turn:i,back:l}=V[n[e-1].name],[s,f]=c[n[e-1].name];return{x:s+Math.sin(i*Y)*l,up:1,z:f-Math.cos(i*Y)*l,turn:i*Y,tip:a,roll:0,open:o,shift:[.24*!T,r(a,T?.03:.08)]}})(o)),P))e?.drop();P=n.map(()=>null),d.measure()}let k=-1,F=null,z=3,L=3.5,$={x:0,y:0},I=(0,r.createTurn)(s,{most:[62,13],pull:.15,not:".fly-turner"}),B=[11,...n.map(({name:t})=>V[t].back)],X=()=>(0,a.along)(h.map((e,o)=>o?e.getBoundingClientRect().top-R:t.getBoundingClientRect().top)),U=t=>{let e=k-1-t;return y?+(.5>Math.abs(e)):e<0?(0,o.smooth)(t?-.34:-.5,-.03,e):1-(0,o.smooth)(.3,.6,e)},N=(0,o.addMover)((e,a)=>{let r,f,u,R,C,D,O,N=t.getBoundingClientRect();if(N.bottom<-40||N.top>innerHeight+40)return!1;let H=y?Math.round(X()):X(),W=Math.abs(H-k)>4e-4;y&&W&&I.go(0),k=y||k<0||!W?H:(0,o.mix)(k,H,(0,o.ease)(e,5));let[j,G]=!y&&(0,o.hasMouse)()?[o.pointer.x,o.pointer.y]:[0,0];$.x=(0,o.mix)($.x,j,(0,o.ease)(e,3)),$.y=(0,o.mix)($.y,G,(0,o.ease)(e,3));let K=Math.abs($.x-j)+Math.abs($.y-G)>.004,Q=I.step(e),Z=!y&&null!==F&&a-F<4620;L=W||Q||Z?3.5:Math.max(0,L-e),y||(z+=e*(0,o.smooth)(0,1,L/3.5));let J=T?.03:.16;h.forEach((t,e)=>t.toggleAttribute("data-here",k-e>-J&&k-e<(e?.42:.29))),b.refit(),r=function(){let t=(0,o.clamp)(Math.floor(k),0,w-1),e=t?(0,o.smooth)(.34,.96,k-t):(0,o.smooth)(0,.92,k),[a,r]=[S[t],S[t+1]],i={...a};for(let t of["x","up","z","turn","tip","open"])i[t]=(0,o.mix)(a[t],r[t],e);i.shift=[(0,o.mix)(a.shift[0],r.shift[0],e),(0,o.mix)(a.shift[1],r.shift[1],e)];let{climb:l}=V[n[t].name],s=Math.sin(e*Math.PI);return i.up+=l*s*s,i.tip+=l*s*2.4*Y,i.roll=(0,o.clamp)((r.turn-a.turn)*.16,-.16,.16)*s*s,i}(),f=function(){if(y)return 400;if(null===F)return -40;let t=(performance.now()-F)/1e3/2.8;return t>1.6?400:-14+160*(0,o.clamp)(t)**1.7+120*Math.max(0,t-1)}(),R=[(u=Math.round(k)-1)-1,u,u+1].flatMap(t=>{if(!n[t])return[];let e=U(t);if(.62>Math.abs(k-1-t)){let{name:e}=n[t];P[t]??=M.group(q(e,c[e],_,S[t+1],[A,E],T?"left":"center"))}return e>0&&P[t]?[{lights:P[t],gone:e}]:[]}),C=(0,o.clamp)(Math.floor(k),0,w-1),D=[n[0].mile+12,...n.map(({mile:t})=>t)],O=Math.round((0,o.mix)(D[C],D[C+1],C?(0,o.smooth)(.34,.96,k-C):(0,o.smooth)(0,.92,k))),p.textContent=`I-25, mile ${O}`,x.textContent=`${(10*Math.round(5280*r.up/10)).toLocaleString("en-US")} feet up`,i(r,(0,o.mix)(B[C],B[C+1],k-C),I.x,I.y),r.turn+=2.2*$.x*Y,r.x-=.12*$.x*Math.cos(r.turn),r.tip+=.8*$.y*Y,r.shift[1]-=(Math.tan(r.tip)-Math.tan(r.tip-.8*$.y*Y))/r.open*.4,M.draw(r,{on:f,driven:z,names:R}),function(t,e){let o=Math.round(k),a=[];if(k<.6||U(o-1)>.2){let{left:t,top:e,width:r,height:n}=m[o].getBoundingClientRect(),i=s.getBoundingClientRect();a.push({left:t-i.left,top:e-i.top,width:r,height:n})}for(let{offsetLeft:t,offsetTop:e,offsetWidth:r,offsetHeight:n}of(o&&U(o-1)>.1&&a.push(_),[g,v]))r&&a.push({left:t,top:e,width:r,height:n});let r=n.filter((t,e)=>U(e)>.04).map(t=>t.name);d.place(t,[A,E],{on:e,taken:a,without:r})}(r,f);let tt=W||K||Q||Z||!y&&L>0;return b.felt(a,tt)||l(),tt}),H=({target:t})=>{t.matches(":focus-visible")&&t.closest(".fly-stop")?.scrollIntoView({behavior:y?"instant":"smooth"})};t.addEventListener("focusin",H);let W=new ResizeObserver(()=>{C(),b.fit(),(0,o.wake)()}),j=getComputedStyle(document.documentElement).getPropertyValue("--font-text").split(",")[0];return await document.fonts.load(`650 100px ${j}`).catch(()=>{}),C(),b.fit(),W.observe(s),(0,o.followPointer)(),F=performance.now(),t.dataset.running="",(0,o.wake)(),{remove(){for(let e of(N(),I.remove(),t.removeEventListener("focusin",H),W.disconnect(),M.remove(),delete t.dataset.running,h))e.removeAttribute("data-here")}}}t.s(["approaches",0,V,"runFlight",0,N],84892)},72058,t=>{"use strict";let e=`#version 300 es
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
`;async function a(t,e){let o=t.getExtension("KHR_parallel_shader_compile"),a=e.map(e=>{let o=t.createProgram();return e.forEach((e,a)=>{let r=t.createShader(a?t.FRAGMENT_SHADER:t.VERTEX_SHADER);t.shaderSource(r,e),t.compileShader(r),t.attachShader(o,r)}),t.linkProgram(o),o}),r=()=>o&&!t.isContextLost()&&a.some(e=>!t.getProgramParameter(e,o.COMPLETION_STATUS_KHR));do await new Promise(t=>setTimeout(t,20));while(r())let n=[];for(let e of a){if(!t.getProgramParameter(e,t.LINK_STATUS))return null;let o={},a=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<a;r++){let{name:a}=t.getActiveUniform(e,r);o[a.replace(/\[0\]$/,"")]=t.getUniformLocation(e,a)}n.push({program:e,at:o})}return n}t.s(["fit",0,function(t,e,o,a){let[r,n]=[Math.round(e*a),Math.round(o*a)];(t.width!==r||t.height!==n)&&Object.assign(t,{width:r,height:n})},"lens",0,function({x:t,y:e,z:o,turn:a,open:r,shift:[n,i]},l){let[s,f]=[Math.cos(a),Math.sin(a)],[h,c]=[r*l,r],[u,m]=[1.0012507817385865,.10006253908692933],d=f*t+s*o;return{matrix:[s/h-f*n,-f*i,-f*u,-f,0,1/c,0,0,-f/h-s*n,-s*i,-s*u,-s,-(s*t-f*o)/h+d*n,-e/c+d*i,d*u-m,d],across:[s*h,0,-f*h],above:[0,c,0],ahead:[-f-s*h*n,-c*i,-s+f*h*n]}},"pictures",0,function(t){let e=t.getExtension("EXT_texture_filter_anisotropic"),o=e?Math.min(8,t.getParameter(e.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):0,a=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});return a.canvas.width=a.canvas.height=1,a.imageSmoothingQuality="high",{longest:t.getParameter(t.MAX_TEXTURE_SIZE),hold(r){let n=t.createTexture();t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,n),t.texImage2D(t.TEXTURE_2D,0,t.RGB8,t.RGB,t.UNSIGNED_BYTE,r),t.generateMipmap(t.TEXTURE_2D),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR_MIPMAP_LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),e&&t.texParameterf(t.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,o),a.drawImage(r,0,0,r.width,Math.min(r.height,r.width),0,0,1,1);let[i,l,s]=a.getImageData(0,0,1,1).data;return{texture:n,glow:[i/255,l/255,s/255]}},drop:e=>e&&t.deleteTexture(e.texture)}},"prepare",0,a,"roomVertex",0,e,"shared",0,o])},71582,t=>{"use strict";var e=t.i(42295);t.s(["createPace",0,function(t,o){let a=Math.min(devicePixelRatio||1,(0,e.isSmall)()?2:1.75),r=a,n=0,i=!1,l=0,s=0,f=!1,h=[],c=160,u=!1,m=()=>{u=!1,t.resize(o.clientWidth,o.clientHeight,a)},d=t=>{a=t,u=!0};return{fit:m,refit:()=>u&&m(),felt(t,o){let u=t-n,m=!i;if(n=t,i=o,f||m)return!0;if(c>0)return c-=u,!0;h.push(u);let p=h.reduce((t,e)=>t+e,0);if(h.length<12&&(h.length<3||p<800))return!0;let x=h.sort((t,e)=>t-e)[h.length>>1];return(h=[],x<24)?(s=0,!0):!(l||s++)||(l&&x>.85*l?(f=!0,!(x>70)&&(d(r),!0)):a<=.8?(f=!0,x<=70):(l=x,r=a,d(Math.max(.8,a*(0,e.clamp)(Math.sqrt(14/x),.3,.88))),c=30,!0))}}}])},51367,t=>{"use strict";function e(t){let e=t>>>0;return()=>{let t=Math.imul((e=e+0x6d2b79f5|0)^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/0x100000000}}function o(t){let e=document.createElement("canvas");e.width=e.height=32;let o=e.getContext("2d"),a=o.createRadialGradient(16,16,0,16,16,16);return a.addColorStop(0,`rgb(${t})`),a.addColorStop(.18,`rgb(${t} / 0.75)`),a.addColorStop(.45,`rgb(${t} / 0.16)`),a.addColorStop(1,`rgb(${t} / 0)`),o.fillStyle=a,o.fillRect(0,0,32,32),e}t.s(["dice",0,e,"drawTown",0,function(t,a,r){let n=t.getContext("2d");if(!n)return;let i=t.width,l=i/a,s=o("255 196 132"),f=o("236 240 255");n.clearRect(0,0,i,i),n.globalCompositeOperation="lighter",n.strokeStyle="rgb(150 162 200 / 0.13)";for(let t=0;t<=4*a;t++){let e=t/4*l;n.lineWidth=t%4==2?i/420:i/1100,n.beginPath(),n.moveTo(e,0),n.lineTo(e,i),n.moveTo(0,e),n.lineTo(i,e),n.stroke()}!function(t,{far:o,seed:a,thin:r=1}){let n,i,l=e(a),s=(n=new Map,i=(t,e)=>{let o=`${t},${e}`;return n.has(o)||n.set(o,l()),n.get(o)},(t,e)=>{let[o,a]=[Math.floor(t),Math.floor(e)],[r,n]=[t-o,e-a].map(t=>t*t*(3-2*t));return(i(o,a)*(1-r)+i(o+1,a)*r)*(1-n)+(i(o,a+1)*(1-r)+i(o+1,a+1)*r)*n}),f=(e,a,n,i,f)=>{for(let h of[!0,!1])for(let c=-o;c<o;c+=a*r){let r=c+(l()-.5)*a*.5,u=e+(l()-.5)*.012,[m,d]=h?[r,u]:[u,r],p=Math.hypot(m,d)/o;if(p>1)continue;let x=s(1.3*m+40,1.3*d+40)*(1.15-p*p*p);l()>i*x*1.75||t(m,d,n*(.55+.45*l())*(1.1-.5*p),f*(.7+.3*l()))}};for(let t=-Math.ceil(8*o);t<=8*o;t++){let e=t/8;t%8==0?f(e,.034,1,1.5,.75):t%4==0?f(e,.055,.7,1,.85):f(e,.085,.34,.75,1)}}((t,e,o,a)=>{let r=i*(.0035+.0085*o);n.globalAlpha=Math.min(1,1.15*o),n.drawImage(a>.72?s:f,i/2+(t+0)*l-r/2,i/2+e*l-r/2,r,r)},{far:.56*a,seed:r}),n.globalAlpha=1;let h=new Path2D(`M${.4*i} ${-(.02*i)}C${.38*i} ${.26*i} ${.6*i} ${.36*i} ${.57*i} ${.6*i}S${.43*i} ${.84*i} ${.45*i} ${1.02*i}`);for(let[t,e]of[[.03,"rgb(43 80 255 / 0.18)"],[.014,"rgb(60 95 255 / 0.55)"],[.004,"rgb(200 212 255 / 0.9)"]])n.lineWidth=i*t,n.strokeStyle=e,n.stroke(h)}])},42295,t=>{"use strict";let e=new Set,o=!1,a=0;function r(t){let n=c((t-a)/1e3,0,.05);a=t;let i=!1;for(let o of e)i=o(n,t)||i;i?requestAnimationFrame(r):o=!1}function n(){o||(o=!0,a=performance.now(),requestAnimationFrame(r))}let i=!1,l={x:0,y:0,held:!1},s=!1,f=()=>matchMedia("(max-width: 53.75rem)").matches,h=()=>matchMedia("(min-width: 40rem) and (orientation: landscape) and (max-height: 32.5rem)").matches,c=(t,e=0,o=1)=>Math.min(o,Math.max(e,t));t.s(["addMover",0,function(t){return e.add(t),i||(i=!0,addEventListener("scroll",n,{passive:!0}),addEventListener("resize",n)),n(),()=>void e.delete(t)},"clamp",0,c,"ease",0,(t,e)=>1-Math.exp(-t*e),"followPointer",0,function(){if(s)return;s=!0;let t=t=>{l.x=t.clientX/window.innerWidth*2-1,l.y=t.clientY/window.innerHeight*2-1,n()},e={passive:!0};for(let o of(addEventListener("pointermove",e=>("touch"!==e.pointerType||l.held)&&t(e),e),addEventListener("pointerdown",e=>{"touch"===e.pointerType&&(l.held=!0,t(e))},e),["pointerup","pointercancel"]))addEventListener(o,t=>{"touch"===t.pointerType&&(Object.assign(l,{x:0,y:0,held:!1}),n())},e)},"hasMouse",0,()=>matchMedia("(hover: hover) and (pointer: fine)").matches,"isCalm",0,()=>matchMedia("(prefers-reduced-motion: reduce)").matches,"isSideways",0,h,"isSmall",0,f,"isStacked",0,()=>f()&&!h(),"mix",0,(t,e,o)=>t+(e-t)*o,"pointer",0,l,"smooth",0,(t,e,o)=>{let a=c((o-t)/(e-t));return a*a*(3-2*a)},"wake",0,n])},38569,t=>{"use strict";var e=t.i(42295);let o=t=>`${t.toFixed(1)}px`,a=t=>`${t.toFixed(2)}deg`;t.s(["along",0,function(t){let o=t.findLastIndex(t=>t<=0);return o<0?0:o===t.length-1?o:o+(0,e.clamp)(-t[o]/(t[o+1]-t[o]))},"between",0,function(t,o){let a=(0,e.clamp)(Math.floor(o),0,t.length-2),[r,n]=[t[a],t[a+1]],i=(0,e.smooth)(.12,.88,o-a),l=r.map((t,o)=>(0,e.mix)(t,n[o],i));return r[7]!==n[7]&&(l[7]=n[7]?(0,e.smooth)(.12,.42,o-a):1-(0,e.smooth)(.5,.86,o-a)),l},"readingLine",0,function(t){let{left:o,bottom:a}=t.getBoundingClientRect(),r=o>.2*innerWidth;return{beside:r,line:r?innerHeight/2:(0,e.mix)(Math.max(0,a),innerHeight,.5)}},"stance",0,([t,e,r,n,i,l,s],f)=>`translate(-50%, -50%) translate3d(${o(t*f)}, ${o(e*f)}, ${o(r*f)}) rotateX(${a(n)}) rotateY(${a(i)}) rotateZ(${a(l)}) scale3d(${s.toFixed(4)}, ${s.toFixed(4)}, ${s.toFixed(4)})`])},6092,t=>{"use strict";var e=t.i(42295);function o(t,{most:a=[58,20],pull:r=.32,every:n,not:i,root:l=t,flick:s,thrown:f,rests:h}={}){let c=(0,e.isCalm)(),u={x:0,y:0,vx:0,vy:0,toX:0,toY:0,home:0},m=a,d=null,p={x:0,at:0,speed:0},x=!1,g=t.closest("a")??t,v=(t,e)=>{let o=Math.abs(t)-e;return o>0?Math.sign(t)*(e+26*o/(o+60)):t};function y(t){u.home=t,c&&Object.assign(u,{x:t,y:0}),n&&h?.(Math.round(t/n)),(0,e.wake)()}function w(o){if(d?.id!==o.pointerId||"lostpointercapture"===o.type&&o.target!==t)return;let a=d;if(d=null,a.dragging){if(delete t.dataset.turning,setTimeout(()=>x=!1,60),o.timeStamp-p.at>90&&(u.vx=u.vy=p.speed=0),u.vx=(0,e.clamp)(u.vx,-760,760),u.vy=(0,e.clamp)(u.vy,-760,760),n)return y(Math.round((u.x+.2*u.vx)/n)*n);if(c&&s){let t=u.x-a.atX;y(0),Math.abs(t)>(f??16)&&s(t>0?1:-1,!1)}else if(c)u.home=u.x;else if("pointerup"===o.type&&s){let t=(f?u.toX:p.speed)>0?1:-1,e=p.speed*t;(e>.4||f&&Math.abs(u.toX)>f&&e>-.2)&&s(t,!1)}(0,e.wake)()}}let M=t=>{d&&t.preventDefault()},b=new AbortController,{signal:A}=b;for(let o of(t.addEventListener("pointerdown",function(t){t.button||d&&d.id!==t.pointerId||(d=null,x=!1,i&&t.target.closest(i)||(d={id:t.pointerId,x:t.clientX,y:t.clientY,atX:u.x,atY:u.y,dragging:!1,mouse:"mouse"===t.pointerType}))},{signal:A}),t.addEventListener("pointermove",function(o){if(d?.id!==o.pointerId)return;if(d.mouse&&!o.buttons)return w(o);let[a,i]=[o.clientX-d.x,o.clientY-d.y];if(!d.dragging){if(6>Math.hypot(a,i))return;d.dragging=x=!0,Object.assign(d,{x:o.clientX,y:o.clientY}),Object.assign(p,{x:o.clientX,at:o.timeStamp,speed:0}),t.setPointerCapture(d.id),t.dataset.turning="";return}let l=d.atX+a*r;u.toX=n?l:v(l,m[0]),u.toY=d.mouse?v(d.atY+i*r*.6,m[1]):0;let s=o.timeStamp-p.at;if(s>0){let t=(o.clientX-p.x)/s;Object.assign(p,{x:o.clientX,at:o.timeStamp,speed:(0,e.mix)(p.speed,t,.5)})}c&&Object.assign(u,{x:u.toX,y:u.toY}),(0,e.wake)()},{signal:A}),["pointerup","pointercancel","lostpointercapture"]))t.addEventListener(o,w,{signal:A});g.addEventListener("click",function(t){x&&(t.preventDefault(),t.stopPropagation())},{signal:A,capture:!0}),g.addEventListener("dragstart",M,{signal:A}),t.addEventListener("selectstart",M,{signal:A}),l.addEventListener("turn",function(t){let o=t.detail;if(s)return c||(u.vx-=260*o),s(1===o?-1:1,!0),(0,e.wake)();let a=n??.62*m[0];c||(u.vx+=60*o),y(n?u.home+o*a:(0,e.clamp)(u.home+o*a,-a,a))},{signal:A}),t.dataset.turn="";let E=l.querySelectorAll("[data-turner]");return E.forEach(t=>t.dataset.ready=""),{get x(){return u.x},get y(){return u.y},get held(){return!!d?.dragging},set reach(most){m=most},set pull(size){r=size},go:y,drop(t=0){Object.assign(u,{x:t,y:0,vx:0,vy:0,toX:t,toY:0,home:t})},step(t){if(c)return!1;if(d?.dragging){if(t){let[o,a]=[u.x,u.y],r=(0,e.ease)(t,30);u.x=(0,e.mix)(u.x,u.toX,r),u.y=(0,e.mix)(u.y,u.toY,r),u.vx=(0,e.mix)(u.vx,(u.x-o)/t,.4),u.vy=(0,e.mix)(u.vy,(u.y-a)/t,.4)}return Math.abs(u.toX-u.x)+Math.abs(u.toY-u.y)>.01}for(let e=t;e>0;e-=.012){let t=Math.min(e,.012);u.vx+=((u.home-u.x)*46-8.4*u.vx)*t,u.vy+=(-(46*u.y)-8.4*u.vy)*t,u.x+=u.vx*t,u.y+=u.vy*t}return!!(Math.abs(u.home-u.x)+Math.abs(u.y)>.02||Math.abs(u.vx)+Math.abs(u.vy)>.3)||(Object.assign(u,{x:u.home,y:0,vx:0,vy:0}),!1)},remove(){b.abort(),delete t.dataset.turn,delete t.dataset.turning,E.forEach(t=>delete t.dataset.ready)}}}t.s(["createTurn",0,o,"turnByHand",0,function(t,{handle:a=t,...r}={}){let n=o(a,{root:t,...r}),i=(0,e.addMover)(e=>{let o=n.step(e);return t.style.setProperty("--turn-x",`${n.x.toFixed(2)}deg`),t.style.setProperty("--turn-y",`${n.y.toFixed(2)}deg`),o});return()=>{i(),n.remove()}}])}]);