/**
 * Whether there's a graphics chip to draw with. Without one the processor would have to do it while
 * the whole page waits, so those computers get the plain version of a page.
 */

/** A stage's canvas: nothing shows through it, and the edges of things are smoothed. */
export const solid = { alpha: false, antialias: true };

/** The night flight is all points of light, with no edges to smooth. */
export const points = { alpha: false, antialias: false };

/** What every canvas asks for. */
const wants = { powerPreference: "high-performance", failIfMajorPerformanceCaveat: true } as const;

/** What the programs that stand in for a chip call themselves. Chrome doesn't count them as a "caveat". */
const standIns = "swiftshader|llvmpipe|softpipe|software|basic render";

/** Set once anything on this visit has found there's no chip. */
let none = false;

/** Gets a canvas ready to draw on with the chip. Returns null when there isn't one. */
export function startChip(canvas: HTMLCanvasElement, settings: WebGLContextAttributes) {
  const gl = canvas.getContext("webgl2", { ...settings, ...wants });
  if (gl) {
    let name = String(gl.getParameter(gl.RENDERER));
    // Chrome only says "WebKit WebGL" here. Firefox gives the name, and grumbles if you ask the longer way.
    const info = name === "WebKit WebGL" && gl.getExtension("WEBGL_debug_renderer_info");
    if (info) name = String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    if (!new RegExp(standIns, "i").test(name)) return gl;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  }
  none = true;
  return null;
}

/**
 * The same question as startChip, as a script that runs while the browser is still reading the page.
 * It goes right after a stage's canvas, so the plain version is there from the first picture and
 * nothing jumps. A chip it finds is kept: startChip gets the same one when the drawing starts.
 */
export const chipCheck = (root: string, settings: WebGLContextAttributes) => `{
let me=document.currentScript,no=1;
try{let gl=me.previousElementSibling.getContext("webgl2",${JSON.stringify({ ...settings, ...wants })}),name,info;
if(gl){name=gl.getParameter(gl.RENDERER);
if(name=="WebKit WebGL"&&(info=gl.getExtension("WEBGL_debug_renderer_info")))name=gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
no=/${standIns}/i.test(name);
if(no)gl.getExtension("WEBGL_lose_context").loseContext()}}catch{}
if(no)me.closest("${root}").dataset.flat=""}`;

/** Whether a stage has to be plain, going by that script or by an earlier page. Marks it if so. */
export function isPlain(root: HTMLElement) {
  none ||= root.dataset.flat === "";
  if (none) root.dataset.flat = "";
  return none;
}
