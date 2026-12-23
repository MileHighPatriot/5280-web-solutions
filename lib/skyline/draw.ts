/**
 * Draws websites as towers of light on a polished floor. Each one is a whole home page, top to bottom,
 * as tall as the page is long, and what isn't up yet is under the floor. lib/skyline/run.ts decides
 * where everything goes. Browser only.
 */
import { type Color, fit, isSoftware, lens, type Picture, pictures, prepare, roomVertex, type View } from "@/lib/gl";
import { MOST, roomFragment, towerFragment, towerVertex } from "./shader";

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

  const { longest, hold, drop } = pictures(gl);

  return {
    longest,
    hold,
    drop,
    resize: (width: number, height: number, ratio: number) => fit(canvas, width, height, ratio),

    draw(towers: Tower[], view: View, light: Color, focus: [number, number]) {
      const { matrix, across, above, ahead } = lens(view, canvas.width / canvas.height);
      gl.viewport(0, 0, canvas.width, canvas.height);

      // The room, and the light each tower throws on its floor.
      const near = towers.filter(({ page, lit }) => page && lit > 0.01).slice(0, MOST);
      gl.useProgram(room.program);
      gl.disable(gl.DEPTH_TEST);
      gl.uniform3f(room.at.across, ...across);
      gl.uniform3f(room.at.above, ...above);
      gl.uniform3f(room.at.ahead, ...ahead);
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
      const [c, s] = [Math.cos(view.turn), Math.sin(view.turn)];
      const depth = (x: number, z: number) => -(s * (x - view.x) + c * (z - view.z));
      const order = [...near].sort((a, b) => depth(a.x, a.z) - depth(b.x, b.z)).filter(({ up }) => up > 0.002);
      gl.useProgram(tower.program);
      gl.uniformMatrix4fv(tower.at.view, false, matrix);
      gl.uniform3f(tower.at.eye, view.x, view.y, view.z);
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
