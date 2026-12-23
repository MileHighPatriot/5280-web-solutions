/** How many towers can throw light on the floor at once. */
export const MOST = 12;

/** The room: a corner-to-corner triangle, with the way each corner looks. */
export const roomVertex = `#version 300 es
layout(location = 0) in vec3 corner;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  vec2 spot = corner.xy;
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, .9999, 1.);
}`;

const shared = `
/* The site's charcoal, so the room has no edges. */
const vec3 INK = vec3(27., 28., 31.) / 255.;

/* A different value for each pixel, without a pattern anyone can see. */
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;

export const roomFragment = `#version 300 es
precision highp float;
in vec3 ray;
uniform vec3 eye, room;
uniform vec2 focus;
uniform vec4 feet[${MOST}];
uniform vec4 beams[${MOST}];
uniform int count;
out vec4 color;
${shared}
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
}`;

/** A tower: a box whose front is a web page. What isn't up yet is under the floor. */
export const towerVertex = `#version 300 es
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
}`;

export const towerFragment = `#version 300 es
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
${shared}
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
}`;
