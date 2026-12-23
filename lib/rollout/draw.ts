/**
 * Draws a website as one long sheet: down a wall, around the bend and out over a dark floor, with
 * whatever hasn't been let go yet still on the roll. lib/rollout/run.ts decides how it moves.
 * Browser only.
 */
import { type Color, fit, isSoftware, lens, type Picture, pictures, prepare, roomVertex, type View } from "@/lib/gl";
import { PIECES, roomFragment, sheetFragment, sheetVertex } from "./shader";

/** Sizes are in widths of a computer's page. */
export type Sheet = {
  /** Where its wall meets the floor, to the right and toward you, and how far it's turned to the right, in radians. */
  x: number;
  z: number;
  turn: number;
  wide: number;
  long: number;
  /** How far out from the wall the bend starts. */
  bend: number;
  /** How high its top edge hangs. Lift it and the page is pulled up the wall. */
  top: number;
  /** How much of it is off the roll, from the top edge down. */
  out: number;
  /** A small picture of the page, and a sharper one, with how far that has faded in. */
  page: Picture | null;
  close: Picture | null;
  clear: number;
};

export async function createRollout(canvas: HTMLCanvasElement, gone: () => void) {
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
    [sheetVertex, sheetFragment],
  ]);
  if (!programs) return null;
  const [room, sheet] = programs;

  // One triangle that covers the whole picture, then a strip that runs the length of a sheet.
  const strip = Array.from({ length: PIECES + 1 }, (_, i) => [-0.5, i / PIECES, 0.5, i / PIECES]).flat();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3, ...strip]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.useProgram(sheet.program);
  gl.uniform1i(sheet.at.close, 1);
  gl.useProgram(room.program);
  gl.uniform1i(room.at.second, 1);

  const { longest, hold, drop } = pictures(gl);
  const bind = (unit: number, picture: Picture) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, picture.texture);
  };

  return {
    longest,
    hold,
    drop,
    resize: (width: number, height: number, ratio: number) => fit(canvas, width, height, ratio),

    /** Two sheets, the second of them in front. */
    draw(sheets: [Sheet, Sheet], view: View, light: Color, focus: [number, number], lit: number) {
      const { matrix, across, above, ahead } = lens(view, canvas.width / canvas.height);
      const feet = sheets.map(({ x, z, turn }) => [x, z, Math.cos(turn), Math.sin(turn)]);
      const sizes = sheets.map(({ wide, long, bend, top }) => [wide, long, bend, top]);
      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.useProgram(room.program);
      gl.disable(gl.DEPTH_TEST);
      gl.uniform3f(room.at.across, ...across);
      gl.uniform3f(room.at.above, ...above);
      gl.uniform3f(room.at.ahead, ...ahead);
      gl.uniform3f(room.at.eye, view.x, view.y, view.z);
      gl.uniform3f(room.at.room, ...light);
      gl.uniform2f(room.at.focus, ...focus);
      gl.uniform4fv(room.at.feet, feet.flat());
      gl.uniform4fv(room.at.sizes, sizes.flat());
      gl.uniform3f(room.at.ends, sheets[0].out, sheets[1].out, lit);
      sheets.forEach(({ page }, i) => page && bind(i, page));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST);

      gl.useProgram(sheet.program);
      gl.uniformMatrix4fv(sheet.at.view, false, matrix);
      gl.uniform3f(sheet.at.eye, view.x, view.y, view.z);
      gl.uniform3f(sheet.at.room, ...light);
      gl.uniform1f(sheet.at.lit, lit);
      // First upside down, as the floor shows them, then themselves.
      for (const mirror of [-1, 1]) {
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl[mirror < 0 ? "enable" : "disable"](gl.BLEND);
        gl.uniform1f(sheet.at.mirror, mirror);
        sheets.forEach(({ page, close, clear, long, out }, i) => {
          if (!page || out < 0.001) return;
          // A roll is as thick as what's left on it, and one turn of it is all there is to see.
          const roll = Math.sqrt(Math.max(long - out, 0) * 0.0042 + 0.0002);
          gl.uniform4f(sheet.at.foot, feet[i][0], feet[i][1], feet[i][2], feet[i][3]);
          gl.uniform4f(sheet.at.size, sizes[i][0], sizes[i][1], sizes[i][2], sizes[i][3]);
          gl.uniform3f(sheet.at.laid, out, roll, Math.min(long, out + roll * 2 * Math.PI));
          gl.uniform1f(sheet.at.clear, close ? clear : 0);
          bind(1, close ?? page);
          bind(0, page);
          gl.drawArrays(gl.TRIANGLE_STRIP, 3, (PIECES + 1) * 2);
        });
      }
      gl.disable(gl.BLEND);
    },

    remove() {
      canvas.removeEventListener("webglcontextlost", lost);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
