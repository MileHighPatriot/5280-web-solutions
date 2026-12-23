/**
 * Draws websites as towers of light on a polished floor. Each one is a whole home page, top to bottom,
 * as tall as the page is long, and what isn't up yet is under the floor. lib/skyline/run.ts decides
 * where everything goes. Browser only.
 */
import { isSoftware, prepare } from "@/lib/gl";
import { MOST, roomFragment, roomVertex, towerFragment, towerVertex } from "./shader";

export type Color = [red: number, green: number, blue: number];

/** A picture the graphics chip has, and the color it throws on the floor. */
export type Picture = { texture: WebGLTexture; glow: Color };

/** Sizes are in widths of a computer's page, so a page 960 wide and 3600 long is 3.75 tall. */
export type Tower = {
  /** Where it stands, to the right and toward you, and how far it's turned to the right, in radians. */
  x: number;
  z: number;
  turn: number;
  wide: number;
  deep: number;
  tall: number;
  /** How much of it is above the floor. */
  up: number;
  /** From switched off (0) to on (1). */
  lit: number;
  /** A small picture of the page, and a sharper one for when it's close, with how far that has faded in. */
  page: Picture | null;
  close: Picture | null;
  clear: number;
};

export type View = {
  x: number;
  y: number;
  z: number;
  /** Which way it looks: 0 is straight back into the room, more is to the left. */
  turn: number;
  /** Half of how much it sees up and down, one page width away. */
  open: number;
  /** Slides the picture over without turning, from -1 to 1 across and up. Keeps towers upright. */
  shift: [number, number];
};

const NEAR = 0.05;
const FAR = 80;

/** The corners of a box that's open at the back and bottom: across, up, back, and which side it's on. */
const box = new Float32Array(
  [
    [[-0.5, 0, 0], [0.5, 0, 0], [0.5, 1, 0], [-0.5, 1, 0]],
    [[-0.5, 0, -1], [-0.5, 0, 0], [-0.5, 1, 0], [-0.5, 1, -1]],
    [[0.5, 0, 0], [0.5, 0, -1], [0.5, 1, -1], [0.5, 1, 0]],
    [[-0.5, 1, 0], [0.5, 1, 0], [0.5, 1, -1], [-0.5, 1, -1]],
  ].flatMap((corners, side) => [0, 1, 2, 0, 2, 3].flatMap((i) => [...corners[i], side])),
);

export async function createSkyline(canvas: HTMLCanvasElement, gone: () => void) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl || isSoftware(gl)) return null;
  const lost = () => gone();
  canvas.addEventListener("webglcontextlost", lost);

  const programs = await prepare(gl, [
    [roomVertex, roomFragment],
    [towerVertex, towerFragment],
  ]);
  if (!programs) return null;
  const [room, tower] = programs;

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  // One triangle that covers the whole picture, then the box.
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 0, 9, 3, -1, 0, 9, -1, 3, 0, 9, ...box]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 16, 0);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 16, 12);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(tower.program);
  gl.uniform1i(tower.at.close, 1);

  const sharpen = gl.getExtension("EXT_texture_filter_anisotropic");
  const most = sharpen ? Math.min(8, gl.getParameter(sharpen.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 0;
  const longest = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
  const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  pen.canvas.width = pen.canvas.height = 1;
  pen.imageSmoothingQuality = "high";

  /** Hands a picture to the graphics chip. */
  function hold(image: ImageBitmap | HTMLCanvasElement): Picture {
    const texture = gl!.createTexture()!;
    gl!.activeTexture(gl!.TEXTURE0);
    gl!.bindTexture(gl!.TEXTURE_2D, texture);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB8, gl!.RGB, gl!.UNSIGNED_BYTE, image);
    gl!.generateMipmap(gl!.TEXTURE_2D);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR_MIPMAP_LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    if (sharpen) gl!.texParameterf(gl!.TEXTURE_2D, sharpen.TEXTURE_MAX_ANISOTROPY_EXT, most);
    // What the first screen of it comes to, all together.
    pen.drawImage(image, 0, 0, image.width, Math.min(image.height, image.width), 0, 0, 1, 1);
    const [r, g, b] = pen.getImageData(0, 0, 1, 1).data;
    return { texture, glow: [r / 255, g / 255, b / 255] };
  }

  return {
    longest,
    hold,
    drop: (picture: Picture | null) => picture && gl.deleteTexture(picture.texture),

    resize(width: number, height: number, ratio: number) {
      const [w, h] = [Math.round(width * ratio), Math.round(height * ratio)];
      if (canvas.width !== w || canvas.height !== h) Object.assign(canvas, { width: w, height: h });
    },

    draw(towers: Tower[], view: View, light: Color, focus: [number, number]) {
      const wide = canvas.width / canvas.height;
      const [c, s] = [Math.cos(view.turn), Math.sin(view.turn)];
      const [ox, oy] = [view.open * wide, view.open];
      gl.viewport(0, 0, canvas.width, canvas.height);

      // The room, and the light each tower throws on its floor.
      const near = towers.filter(({ page, lit }) => page && lit > 0.01).slice(0, MOST);
      gl.useProgram(room.program);
      gl.disable(gl.DEPTH_TEST);
      gl.uniform3f(room.at.across, c * ox, 0, -s * ox);
      gl.uniform3f(room.at.above, 0, oy, 0);
      gl.uniform3f(room.at.ahead, -s - c * ox * view.shift[0], -oy * view.shift[1], -c + s * ox * view.shift[0]);
      gl.uniform3f(room.at.eye, view.x, view.y, view.z);
      gl.uniform3f(room.at.room, ...light);
      gl.uniform2f(room.at.focus, ...focus);
      gl.uniform1i(room.at.count, near.length);
      if (near.length) {
        gl.uniform4fv(
          room.at.feet,
          near.flatMap(({ x, z, turn }) => [x, z, Math.cos(turn), Math.sin(turn)]),
        );
        gl.uniform4fv(
          room.at.beams,
          near.flatMap(({ page, lit, wide }) => [...page!.glow.map((part) => part * lit), wide]),
        );
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST);

      // Then the towers: first upside down, as the floor shows them, then themselves.
      const depth = (x: number, z: number) => -(s * (x - view.x) + c * (z - view.z));
      const order = [...near].sort((a, b) => depth(a.x, a.z) - depth(b.x, b.z)).filter(({ up }) => up > 0.002);
      gl.useProgram(tower.program);
      const [ex, ey, ez] = [view.x, view.y, view.z];
      const [k1, k2] = [(FAR + NEAR) / (FAR - NEAR), (2 * FAR * NEAR) / (FAR - NEAR)];
      const w0 = s * ex + c * ez;
      const x0 = c * ex - s * ez;
      const [hx, hy] = view.shift;
      gl.uniformMatrix4fv(tower.at.view, false, [
        c / ox - s * hx, -s * hy, -s * k1, -s,
        0, 1 / oy, 0, 0,
        -s / ox - c * hx, -c * hy, -c * k1, -c,
        -x0 / ox + w0 * hx, -ey / oy + w0 * hy, w0 * k1 - k2, w0,
      ]);
      gl.uniform3f(tower.at.eye, ex, ey, ez);
      gl.enable(gl.BLEND);
      gl.uniform3f(tower.at.haze, 27 / 255 + light[0] * 0.3, 28 / 255 + light[1] * 0.3, 31 / 255 + light[2] * 0.3);
      for (const mirror of [-1, 1]) {
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.uniform1f(tower.at.mirror, mirror);
        for (const it of order) {
          gl.uniform4f(tower.at.foot, it.x, it.z, Math.cos(it.turn), Math.sin(it.turn));
          gl.uniform4f(tower.at.size, it.wide, it.up, it.deep, it.tall);
          gl.uniform1f(tower.at.lit, it.lit);
          gl.uniform1f(tower.at.clear, it.close ? it.clear : 0);
          gl.activeTexture(gl.TEXTURE1);
          gl.bindTexture(gl.TEXTURE_2D, (it.close ?? it.page!).texture);
          gl.activeTexture(gl.TEXTURE0);
          gl.bindTexture(gl.TEXTURE_2D, it.page!.texture);
          gl.drawArrays(gl.TRIANGLES, 3, box.length / 4);
        }
      }
      gl.disable(gl.BLEND);
    },

    remove() {
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

export type Skyline = NonNullable<Awaited<ReturnType<typeof createSkyline>>>;
