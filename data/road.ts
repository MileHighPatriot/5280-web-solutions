/**
 * Where each town meets I-25: the mile marker of its usual exit, and which side of the highway it's
 * on. North to south, and the names match site.cities. Used by components/areas/RoadTape.tsx.
 */
export type Stop = { mile: number; side: "west" | "east"; cities: string[] };

export const stops: Stop[] = [
  { mile: 269, side: "west", cities: ["Fort Collins"] },
  { mile: 257, side: "west", cities: ["Loveland"] },
  { mile: 257, side: "east", cities: ["Greeley"] },
  { mile: 240, side: "west", cities: ["Longmont"] },
  { mile: 217, side: "west", cities: ["Boulder"] },
  { mile: 217, side: "west", cities: ["Broomfield", "Westminster"] },
  { mile: 214, side: "west", cities: ["Arvada"] },
  { mile: 210, side: "east", cities: ["Denver"] },
  { mile: 209, side: "west", cities: ["Lakewood"] },
  { mile: 209, side: "west", cities: ["Golden"] },
  { mile: 200, side: "east", cities: ["Aurora"] },
  { mile: 197, side: "east", cities: ["Centennial"] },
  { mile: 194, side: "west", cities: ["Littleton", "Highlands Ranch"] },
  { mile: 193, side: "east", cities: ["Parker"] },
  { mile: 182, side: "east", cities: ["Castle Rock"] },
  { mile: 161, side: "west", cities: ["Monument"] },
  { mile: 142, side: "east", cities: ["Colorado Springs"] },
];

export const NORTH = stops[0].mile;
export const SOUTH = stops[stops.length - 1].mile;

export const mileOf = (city: string) => stops.find((stop) => stop.cities.includes(city))?.mile;
