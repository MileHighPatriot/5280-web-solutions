/**
 * Solid glass letters. For every pixel, one ray goes into the letters, bends, travels through the
 * glass, bends again on its way out, and brings back whatever it finds there: the page underneath,
 * or the room. Lengths are in capital-letter heights.
 */

export const vertex = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = vec2(p.x, 1.0 - p.y); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }`;

export const fragment = `#version 300 es
precision highp float;
in vec2 uv; out vec4 color;
uniform mat4 back;               // from the page's space into the letters' own, where 1 is the height of a capital
uniform mat3 turn;               // and directions from the letters back out into the room
uniform vec2 view;               // canvas size on the page
uniform float eye;               // how far away the viewer is
uniform sampler2D a, b;          // the shapes, before and after a change of word
uniform float change; uniform vec2 size, reach; uniform float texel, px;
uniform float thick, bevel, rise, time, dark, shadow, clear_, soft; // clear_: below this line on the sheet there are words, so the shadow is gone by then. soft: how much of it is gone by the edge of the picture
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
  vec3 c = vec3(0.93, 0.955, 1.0) * (0.10 + 0.95 * lit) + vec3(0.30, 0.40, 0.85) * back_ * 0.35;
  return mix(vec3(0.930, 0.953, 1.000), c, smoothstep(0.03, 0.4, rise));
}
// the room: a wide soft light overhead, a tall narrow one to the side, dark walls that draw the edges
vec3 room(vec3 r) {
  float up = -r.y, x = r.x + 0.10 - light.x * 0.3, top = smoothstep(0.26, 0.34, up + light.y * 0.1) * smoothstep(0.97, 0.90, up) * smoothstep(0.78, 0.70, abs(x));
  float side = smoothstep(0.12, 0.07, abs(r.x - 0.74 - light.x * 0.2)) * smoothstep(-0.62, -0.5, up) * smoothstep(0.22, 0.12, up);
  float low = smoothstep(0.20, 0.06, abs(up + 0.70)) * smoothstep(0.75, 0.45, abs(r.x - 0.1));
  float high_ = smoothstep(-0.7, 0.8, up + r.x * 0.35);
  vec3 walls = mix(mix(vec3(0.02, 0.035, 0.16), vec3(0.20, 0.32, 0.86), high_), mix(vec3(0.02, 0.022, 0.03), vec3(0.17, 0.18, 0.21), high_), bare);
  // the sun, low in front: a thin hot line along the horizon, brightest in the middle
  float sun = smoothstep(0.12, 0.0, abs(up + 0.34 + light.y * 0.12)) * smoothstep(0.95, 0.1, abs(r.x + 0.22 - light.x * 0.3)) * (1.0 - bare);
  walls += vec3(1.0, 0.36, 0.08) * sun * 1.1 + vec3(1.0, 0.8, 0.55) * sun * sun * sun * 0.7;
  return walls + vec3(1.0, 0.995, 0.985) * top * 1.7 + vec3(0.92, 0.95, 1.0) * side * 1.3 + mix(vec3(0.45, 0.62, 1.0), vec3(0.42, 0.46, 0.56), bare) * low * 0.9;
}
vec3 under(vec3 x) { // the sheet below, as seen through the glass
  float v = bands(x.xy); vec2 k = thrown(x);
  vec3 day = vec3(0.930, 0.953, 1.000) * mix(0.66, 1.26, v) * (1.0 - k.x * 0.55) + vec3(0.9, 1.35, 1.5) * k.y * 1.5;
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
    below *= inside * shadow * smoothstep(clear_, clear_ - 64.0, q.y) * mix(1.0, smoothstep(0.0, 0.24, min(min(uv.x, 1.0 - uv.x), uv.y)), soft);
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
}`;
