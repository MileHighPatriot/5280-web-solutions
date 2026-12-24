/** How many flat strips make the can on the services page round. */
export const STRIPS = 40;

/** The can's light by which way a strip faces, in degrees from straight at you: how dark, how shiny, how blue. */
export function canLight(facing: number) {
  const near = (angle: number, wide: number) => Math.exp(-(((facing - angle) / wide) ** 2));
  return {
    "--shade": (0.7 * (1 - Math.max(0, Math.cos(((facing + 24) * Math.PI) / 180)))).toFixed(3),
    "--shine": (0.36 * near(-30, 11) + 0.1 * near(-54, 14)).toFixed(3),
    "--blue": (0.6 * near(76, 14)).toFixed(3),
  };
}
