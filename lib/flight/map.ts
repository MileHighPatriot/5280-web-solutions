/**
 * The Front Range, for the night flight on the areas pages (lib/flight/draw.ts). Where the towns and
 * highways are is real, to about half a mile. How far each town's lights reach is rough, and the
 * streets between them are made up.
 */

/** Miles east and south of where I-25 passes Fort Collins. */
export type Spot = [east: number, south: number];

const spot = (lat: number, lon: number): Spot => [(lon + 105) * 53, (40.585 - lat) * 69];

/** The middle of every town with a name on the map. The names match site.cities. */
export const towns: Record<string, Spot> = {
  "Fort Collins": spot(40.572, -105.079),
  Loveland: spot(40.398, -105.074),
  Greeley: spot(40.415, -104.73),
  Longmont: spot(40.167, -105.102),
  Boulder: spot(40.018, -105.262),
  Broomfield: spot(39.925, -105.075),
  Westminster: spot(39.86, -105.045),
  Arvada: spot(39.808, -105.105),
  Denver: spot(39.742, -104.988),
  Lakewood: spot(39.705, -105.095),
  Golden: spot(39.752, -105.217),
  Aurora: spot(39.717, -104.828),
  Centennial: spot(39.59, -104.868),
  Littleton: spot(39.608, -105.022),
  "Highlands Ranch": spot(39.548, -104.97),
  Parker: spot(39.518, -104.764),
  "Castle Rock": spot(39.375, -104.858),
  Monument: spot(39.09, -104.868),
  "Colorado Springs": spot(38.842, -104.806),
};

/** Where there are lights: the middle of each patch, how far out they go, and how close together they are. */
export const patches: [Spot, reach: number, thick: number][] = [
  [towns["Fort Collins"], 5, 1],
  [towns.Loveland, 3.7, 0.95],
  [towns.Greeley, 4.3, 0.95],
  [towns.Longmont, 3.5, 1],
  [towns.Boulder, 3.5, 1],
  [towns.Broomfield, 3, 0.9],
  [towns.Westminster, 3.4, 1],
  [towns.Arvada, 3.7, 1],
  [towns.Denver, 6.2, 1],
  [towns.Lakewood, 4.1, 1],
  [towns.Golden, 1.9, 0.8],
  [towns.Aurora, 5.2, 1],
  [towns.Centennial, 3.7, 1],
  [towns.Littleton, 3, 1],
  [towns["Highlands Ranch"], 3, 1],
  [towns.Parker, 3, 0.9],
  [towns["Castle Rock"], 3, 0.9],
  [towns.Monument, 1.9, 0.7],
  [towns["Colorado Springs"], 5, 1],
  // Wellington, Windsor, Timnath, Berthoud, Johnstown, Firestone, Erie, Lafayette, Louisville, Superior.
  [spot(40.704, -105.005), 1.2, 0.8],
  [spot(40.477, -104.905), 2, 0.85],
  [spot(40.53, -104.97), 1.2, 0.7],
  [spot(40.305, -105.08), 1.3, 0.8],
  [spot(40.337, -104.93), 1.7, 0.7],
  [spot(40.12, -104.94), 2.2, 0.75],
  [spot(40.045, -105.05), 1.8, 0.75],
  [spot(39.995, -105.09), 2, 0.95],
  [spot(39.975, -105.135), 1.7, 0.9],
  [spot(39.945, -105.16), 1.2, 0.8],
  // Thornton, Brighton, Fort Lupton, Commerce City, Wheat Ridge, the airport and the houses on the way there.
  [spot(39.875, -104.96), 3.7, 1],
  [spot(39.985, -104.81), 2, 0.85],
  [spot(40.085, -104.805), 1.2, 0.8],
  [spot(39.84, -104.88), 3, 0.7],
  [spot(39.766, -105.08), 2.3, 1],
  [spot(39.855, -104.675), 1.9, 0.8],
  [spot(39.79, -104.765), 3, 0.85],
  // Morrison, Englewood, the far side of Aurora, Lone Tree, Castle Pines, Larkspur, Palmer Lake.
  [spot(39.59, -105.115), 2.7, 0.95],
  [spot(39.65, -104.99), 2.8, 1],
  [spot(39.62, -104.74), 3.5, 0.9],
  [spot(39.535, -104.88), 1.7, 0.95],
  [spot(39.465, -104.895), 1.7, 0.75],
  [spot(39.23, -104.885), 0.6, 0.6],
  [spot(39.12, -104.91), 0.8, 0.6],
  // Gleneagle, Black Forest, Briargate, the east side of the Springs, Manitou, Security, Fountain, Falcon.
  [spot(39.045, -104.83), 1.3, 0.8],
  [spot(39.02, -104.7), 1.8, 0.35],
  [spot(38.955, -104.765), 3.1, 1],
  [spot(38.865, -104.73), 4.2, 1],
  [spot(38.86, -104.915), 1, 0.8],
  [spot(38.745, -104.735), 2.5, 0.95],
  [spot(38.685, -104.7), 1.8, 0.8],
  [spot(38.935, -104.61), 1.4, 0.7],
];

const road = (...points: [lat: number, lon: number][]) => points.map(([lat, lon]) => spot(lat, lon));

/** I-25, from the Wyoming line to well past Colorado Springs. */
export const highway = road(
  [41.0, -104.86],
  [40.87, -104.93],
  [40.704, -105.008],
  [40.583, -104.998],
  [40.523, -104.993],
  [40.408, -104.991],
  [40.262, -104.981],
  [40.16, -104.98],
  [40.0, -104.981],
  [39.914, -104.988],
  [39.829, -104.985],
  [39.781, -104.99],
  [39.757, -105.007],
  [39.74, -105.017],
  [39.722, -105.012],
  [39.7, -104.99],
  [39.689, -104.96],
  [39.653, -104.911],
  [39.629, -104.9],
  [39.595, -104.885],
  [39.562, -104.872],
  [39.45, -104.873],
  [39.37, -104.862],
  [39.23, -104.881],
  [39.13, -104.863],
  [39.091, -104.861],
  [39.03, -104.833],
  [38.965, -104.8],
  [38.93, -104.814],
  [38.893, -104.83],
  [38.833, -104.833],
  [38.8, -104.818],
  [38.757, -104.765],
  [38.7, -104.71],
  [38.45, -104.62],
);

/** The other big roads. */
export const roads = [
  // US 287, US 34 and US 36.
  road(
    [40.72, -105.13],
    [40.585, -105.077],
    [40.4, -105.075],
    [40.28, -105.1],
    [40.167, -105.102],
    [40.0, -105.1],
    [39.92, -105.06],
    [39.8, -105.025],
    [39.7, -105.025],
  ),
  road([40.407, -105.12], [40.408, -104.99], [40.4, -104.8], [40.392, -104.72], [40.35, -104.5]),
  road([40.02, -105.262], [39.96, -105.17], [39.92, -105.1], [39.86, -105.04], [39.829, -104.985]),
  // I-70, I-76 and US 85.
  road(
    [39.7, -105.26],
    [39.74, -105.15],
    [39.78, -105.1],
    [39.785, -105.0],
    [39.78, -104.9],
    [39.752, -104.8],
    [39.74, -104.65],
    [39.74, -104.3],
  ),
  road([39.793, -105.06], [39.822, -104.97], [39.88, -104.87], [39.97, -104.79], [40.1, -104.6], [40.2, -104.4]),
  road([40.45, -104.69], [40.38, -104.7], [40.2, -104.82], [40.08, -104.81], [39.985, -104.82], [39.85, -104.9]),
  // C-470 and E-470, then I-225, 6th Avenue, Santa Fe and Parker Road.
  road(
    [39.71, -105.205],
    [39.64, -105.17],
    [39.568, -105.1],
    [39.565, -105.03],
    [39.562, -104.872],
    [39.55, -104.8],
    [39.58, -104.72],
    [39.7, -104.71],
    [39.85, -104.71],
    [39.95, -104.78],
    [39.985, -104.9],
    [40.0, -104.981],
    [39.95, -105.1],
  ),
  road([39.629, -104.9], [39.65, -104.85], [39.7, -104.83], [39.765, -104.815]),
  road([39.722, -105.012], [39.725, -105.15], [39.75, -105.21]),
  road([39.7, -104.99], [39.613, -105.02], [39.5, -105.02], [39.44, -104.96], [39.385, -104.865]),
  road([39.68, -104.87], [39.6, -104.8], [39.518, -104.764], [39.35, -104.76], [39.1, -104.72], [38.97, -104.76]),
  // Highway 119 to Boulder, Academy, Powers and US 24.
  road([40.16, -104.94], [40.15, -105.1], [40.05, -105.21], [40.018, -105.262]),
  road([39.02, -104.82], [38.97, -104.79], [38.9, -104.77], [38.83, -104.757], [38.757, -104.765]),
  road([38.98, -104.74], [38.9, -104.72], [38.8, -104.72], [38.72, -104.71]),
  road([38.86, -104.95], [38.845, -104.84], [38.84, -104.75], [38.9, -104.63], [39.0, -104.45]),
];

/** Where the plains end, going south: it's dark west of here. */
export const foothills: Spot[] = (
  [
    [41.0, -105.25],
    [40.6, -105.16],
    [40.2, -105.25],
    [40.0, -105.3],
    [39.75, -105.24],
    [39.55, -105.13],
    [39.35, -105.0],
    [39.1, -104.93],
    [38.85, -104.93],
    [38.4, -104.85],
  ] as [number, number][]
).map(([lat, lon]) => spot(lat, lon));
