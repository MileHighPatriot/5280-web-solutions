/**
 * Draws a curved wall of screens in a dark room, and what a polished floor shows of them.
 * lib/wall/run.ts decides where the eye is and which screens are on. Browser only.
 */
import { type Color, fit, isSoftware, lens, prepare, roomVertex, type View } from "@/lib/gl";
import { PIECES, roomFragment, screenFragment, SCREENS, screenVertex } from "./shader";

/** Sizes are in heights of a screen. */
export type Screen = {
  /** Which way it is from the middle of the room, in radians to the right, and how high its foot is. */
  way: number;
  foot: number;
  /** How much it's on, and how far it has come out of the wall. */
  lit: number;
  out: number;
};

export type Wall = { radius: number; wide: number; tall: number };

export async function createWall(canvas: HTMLCanvasElement, wall: Wall, gone: () => void) {
  const gl = canvas.getContext("webgl2", {
    alpha: false,
    antialias: true,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl || isSoftware(gl)) return null;
  canvas.addEventListener("webglcontextlost", gone);

  const programs = await prepare(gl, [
    [roomVertex, roomFragment],
    [screenVertex, screenFragment],
  ]);
  if (!programs) return null;
  const [room, screen] = programs;

  // One triangle that covers the whole picture, then a strip that runs across a screen.
  const strip = Array.from({ length: PIECES + 1 }, (_, i) => [i / PIECES - 0.5, 0, i / PIECES - 0.5, 1]).flat();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3, ...strip]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  return {
    /** Takes one picture with every site in it, `across` in a row, and gives each its own page. */
    hold(image: ImageBitmap, across: number) {
      const w = image.width / across;
      const h = image.height / (SCREENS / across);
      const pen = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      Object.assign(pen.canvas, { width: w, height: h });
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
      gl.texStorage3D(gl.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Math.max(w, h))) + 1, gl.RGBA8, w, h, SCREENS);
      for (let i = 0; i < SCREENS; i++) {
        pen.drawImage(image, -(i % across) * w, -Math.floor(i / across) * h);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, i, w, h, 1, gl.RGBA, gl.UNSIGNED_BYTE, pen.canvas);
      }
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const sharpen = gl.getExtension("EXT_texture_filter_anisotropic");
      if (sharpen) {
        const most = Math.min(8, gl.getParameter(sharpen.MAX_TEXTURE_MAX_ANISOTROPY_EXT));
        gl.texParameterf(gl.TEXTURE_2D_ARRAY, sharpen.TEXTURE_MAX_ANISOTROPY_EXT, most);
      }
    },

    resize: (width: number, height: number, ratio: number) => fit(canvas, width, height, ratio),

    draw(screens: Screen[], view: View, light: Color) {
      const { matrix, across, above, ahead } = lens(view, canvas.width / canvas.height);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.disable(gl.BLEND);
      gl.useProgram(room.program);
      gl.uniform3f(room.at.across, ...across);
      gl.uniform3f(room.at.above, ...above);
      gl.uniform3f(room.at.ahead, ...ahead);
      gl.uniform3f(room.at.eye, view.x, view.y, view.z);
      gl.uniform3f(room.at.light, ...light);
      gl.uniform1f(room.at.radius, wall.radius);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND);
      gl.useProgram(screen.program);
      gl.uniformMatrix4fv(screen.at.view, false, matrix);
      gl.uniform4fv(
        screen.at.screens,
        screens.flatMap(({ way, foot, lit, out }) => [way, foot, lit, out]),
      );
      // Whatever has come out of the wall is in front, so it goes last.
      const order = screens.map((_, i) => i).sort((a, b) => screens[a].out - screens[b].out);
      gl.uniform1iv(screen.at.order, order);
      gl.uniform1f(screen.at.radius, wall.radius);
      gl.uniform2f(screen.at.size, wall.wide, wall.tall);
      const pass = (mirror: number, grow: number, glow: number) => {
        gl.uniform1f(screen.at.mirror, mirror);
        gl.uniform1f(screen.at.grow, grow);
        gl.uniform1f(screen.at.glow, glow);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 3, (PIECES + 1) * 2, SCREENS);
      };
      // Upside down in the floor, then the light around them, then themselves.
      pass(-1, 1, 0);
      pass(1, 2.1, 0.2);
      pass(1, 1, 0);
    },

    remove() {
      canvas.removeEventListener("webglcontextlost", gone);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
