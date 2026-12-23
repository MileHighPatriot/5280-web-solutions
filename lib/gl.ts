/** What everything drawn with the graphics chip shares: the glass, the work page and the project pages. */

export type Color = [red: number, green: number, blue: number];

/** A picture the graphics chip has, and roughly what color it is at the top. */
export type Picture = { texture: WebGLTexture; glow: Color };

export type View = {
  x: number;
  y: number;
  z: number;
  /** Which way it looks: 0 is straight back into the room, more is to the left. */
  turn: number;
  /** Half of how much it sees up and down, one step away. */
  open: number;
  /** Slides the picture over without turning, from -1 to 1 across and up. Keeps walls upright. */
  shift: [number, number];
};

const NEAR = 0.05;
const FAR = 80;

/** What a view comes to: where a point lands on the screen, and the way each part of the screen looks. */
export function lens({ x, y, z, turn, open, shift: [hx, hy] }: View, wide: number) {
  const [c, s] = [Math.cos(turn), Math.sin(turn)];
  const [ox, oy] = [open * wide, open];
  const [k1, k2] = [(FAR + NEAR) / (FAR - NEAR), (2 * FAR * NEAR) / (FAR - NEAR)];
  const w0 = s * x + c * z;
  const x0 = c * x - s * z;
  return {
    matrix: [
      c / ox - s * hx, -s * hy, -s * k1, -s,
      0, 1 / oy, 0, 0,
      -s / ox - c * hx, -c * hy, -c * k1, -c,
      -x0 / ox + w0 * hx, -y / oy + w0 * hy, w0 * k1 - k2, w0,
    ],
    across: [c * ox, 0, -s * ox] as const,
    above: [0, oy, 0] as const,
    ahead: [-s - c * ox * hx, -oy * hy, -c + s * ox * hx] as const,
  };
}

/** A room: a corner-to-corner triangle, with the way each corner looks. */
export const roomVertex = `#version 300 es
layout(location = 0) in vec2 spot;
uniform vec3 ahead, across, above;
out vec3 ray;
void main() {
  ray = ahead + across * spot.x + above * spot.y;
  gl_Position = vec4(spot, .9999, 1.);
}`;

/** For the second half of any program here. */
export const shared = `
/* The site's charcoal, so the room has no edges. */
const vec3 INK = vec3(27., 28., 31.) / 255.;

/* A different value for each pixel, without a pattern anyone can see. */
float grain(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;

/** Keeps pictures on the graphics chip. */
export function pictures(gl: WebGL2RenderingContext) {
  const sharpen = gl.getExtension("EXT_texture_filter_anisotropic");
  const most = sharpen ? Math.min(8, gl.getParameter(sharpen.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 0;
  const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  pen.canvas.width = pen.canvas.height = 1;
  pen.imageSmoothingQuality = "high";
  return {
    /** The longest picture it can take. */
    longest: gl.getParameter(gl.MAX_TEXTURE_SIZE) as number,

    hold(image: ImageBitmap | HTMLCanvasElement): Picture {
      const texture = gl.createTexture()!;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (sharpen) gl.texParameterf(gl.TEXTURE_2D, sharpen.TEXTURE_MAX_ANISOTROPY_EXT, most);
      // What the first screen of it comes to, all together.
      pen.drawImage(image, 0, 0, image.width, Math.min(image.height, image.width), 0, 0, 1, 1);
      const [r, g, b] = pen.getImageData(0, 0, 1, 1).data;
      return { texture, glow: [r / 255, g / 255, b / 255] };
    },

    drop: (picture: Picture | null) => picture && gl.deleteTexture(picture.texture),
  };
}

/** Makes a canvas as sharp as it needs to be for its size on the page. */
export function fit(canvas: HTMLCanvasElement, width: number, height: number, ratio: number) {
  const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
  if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
}

/**
 * Whether there's no graphics chip, so the processor would have to draw this while the whole page
 * waits for it. Those computers get the plain version. Chrome doesn't count this as a "major
 * performance caveat", so go by the names of the programs that stand in for a chip.
 */
export function isSoftware(gl: WebGL2RenderingContext) {
  let name = String(gl.getParameter(gl.RENDERER));
  // Chrome only says "WebKit WebGL" here. Firefox gives the name, and grumbles if you ask the longer way.
  const info = name === "WebKit WebGL" && gl.getExtension("WEBGL_debug_renderer_info");
  if (info) name = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
  if (!/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name)) return false;
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return true;
}

export type Program = { program: WebGLProgram; at: Record<string, WebGLUniformLocation | null> };

/**
 * Prepares programs, each from the text of its two halves, without holding up the page. Resolves with
 * them and where their settings are, or with null if this device can't manage it.
 */
export async function prepare(gl: WebGL2RenderingContext, texts: [vertex: string, fragment: string][]) {
  // Lets the browser do it in the background, and say when it's done.
  const parallel = gl.getExtension("KHR_parallel_shader_compile");
  const programs = texts.map((halves) => {
    const program = gl.createProgram();
    halves.forEach((text, i) => {
      const shader = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER)!;
      gl.shaderSource(shader, text);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    return program;
  });
  const busy = () =>
    parallel &&
    !gl.isContextLost() &&
    programs.some((program) => !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR));
  do await new Promise((done) => setTimeout(done, 20));
  while (busy());

  const ready: Program[] = [];
  for (const program of programs) {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    const at: Program["at"] = {};
    const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < count; i++) {
      const { name } = gl.getActiveUniform(program, i)!;
      at[name.replace(/\[0\]$/, "")] = gl.getUniformLocation(program, name);
    }
    ready.push({ program, at });
  }
  return ready;
}
