/** What everything drawn with the graphics chip shares: the glass, and the towers on the work page. */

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
