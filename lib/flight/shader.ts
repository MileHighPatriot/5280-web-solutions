import { shared } from "@/lib/gl";

/** For the first half of any program here. */
const start = `#version 300 es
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
`;

/** The sky and the ground, with a glow where they meet. */
export const nightVertex = `#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, 0., 1.);
}`;

export const nightFragment = `#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye;
/* The biggest towns: where they are, how much they light the sky, and whether they're on. */
uniform vec4 domes[3];
out vec4 color;
${shared}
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
}`;

/** The ground under the towns: a mile at a time, with its streets just showing. */
export const groundVertex = `${start}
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
}`;

export const groundFragment = `#version 300 es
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
}`;

/** Street lights: the same mile of them everywhere, thinned out by how built-up each spot is. */
export const lampVertex = `${start}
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
}`;

/** Any light: a bright middle, and a soft edge. */
export const lampFragment = `#version 300 es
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
}`;

/** Roads, always at least so many pixels wide. */
export const roadVertex = `${start}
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
}`;

export const roadFragment = `#version 300 es
precision highp float;
in float across, bright;
uniform vec4 look;
out vec4 color;
void main() {
  float q = across * across;
  float middle = exp(-q * 46.);
  color = vec4((look.rgb * (exp(-q * 5.) * .42 + middle) + middle * vec3(.42, .5, .62) * step(.6, look.b)) * bright * (1. - q), 0.);
}`;

/**
 * Lights that go somewhere: the ones that leave a town's streets to spell its name, and the cars.
 * Each has where it starts and how long it waits, where it ends up and how big it is, and its color.
 */
export const sparkVertex = `${start}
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
}`;
