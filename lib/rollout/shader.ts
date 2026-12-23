import { shared } from "@/lib/gl";

/** How many pieces a sheet is made of from end to end, so that it bends smoothly. */
export const PIECES = 280;

/**
 * A sheet hangs down a wall, bends at the foot of it and runs out over the floor. Every point is some
 * way along that path, and what's still on the roll goes around the roll instead.
 */
export const sheetVertex = `#version 300 es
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
}`;

export const sheetFragment = `#version 300 es
precision highp float;
in vec3 where, normal;
in vec2 at;
in float high;
uniform sampler2D page, close;
uniform vec3 eye, room;
uniform vec4 size;
uniform float clear, lit, mirror;
out vec4 color;
${shared}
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
}`;

/** The room: dark, with a glow behind the sheets, and the light they throw beside them on the floor. */
export const roomFragment = `#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye, room;
uniform vec2 focus;
uniform vec4 feet[2], sizes[2];
uniform vec3 ends;
uniform sampler2D first, second;
out vec4 color;
${shared}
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
}`;
