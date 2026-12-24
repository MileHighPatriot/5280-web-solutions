import { shared } from "@/lib/gl";

/** How many screens the wall has, and into how many pieces each one bends. */
export const SCREENS = 18;
export const PIECES = 14;

const vary = (way: "in" | "out") => `
${way} vec3 where;
${way} vec2 at;
flat ${way} float lit, page;`;

export const roomFragment = `#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye, light;
uniform float radius;
out vec4 color;
${shared}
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
}`;

/** A screen: part of the inside of a drum, which comes out of the wall and lies flat when you go up to it. */
export const screenVertex = `#version 300 es
layout(location = 0) in vec2 corner;
uniform mat4 view;
/* For each: which way it is from the middle, how high its foot is, how much it's on, how far out it's come. */
uniform vec4 screens[${SCREENS}];
uniform int order[${SCREENS}];
uniform float radius, mirror, grow;
uniform vec2 size;
${vary("out")}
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
}`;

export const screenFragment = `#version 300 es
precision highp float;
precision mediump sampler2DArray;
${vary("in")}
uniform sampler2DArray sites;
uniform vec3 eye;
uniform vec2 size;
uniform float mirror, glow;
out vec4 color;
${shared}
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
}`;
