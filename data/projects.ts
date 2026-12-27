export type Project = {
  slug: string;
  name: string;
  industry: string;
  location: string;
  url: string;
  summary: string;
  goal: string;
  decisions: { title: string; body: string }[];
  features: string[];
  stack: string;
  /** Hero screenshots, plus long captures that scroll inside the device frames. */
  images: {
    desktop: string;
    mobile: string;
    fullDesktop: string;
    fullMobile: string;
    /** How long the two long captures are, at 960 and 440 pixels wide. */
    long: { desktop: number; mobile: number };
  };
  /** A real client's site. Leave this out and the project is labeled as a concept, everywhere it appears. */
  client?: boolean;
  /** The light in the room it's shown in: a deep version of one of the site's own colors. */
  room: string;
  /** The trade page it also shows on, by its slug in data/industries.ts. */
  trade?: string;
  /** Retired from the Work grid. The case study page stays up so old links keep working. */
  archived?: boolean;
  /** Meta description, when `summary` (shown on the page) is too long for search results. */
  metaDescription?: string;
};

/**
 * What's on the Work page, in this order. It's empty until there's new work to show, and the street on
 * the page stays dark. Real client work gets `client: true`. Leave that out and the project is labeled
 * a concept everywhere it appears. Its pictures go in public/work. With the first one, the Work page's
 * share text in data/og.ts needs changing too.
 */
export const projects: Project[] = [];

export const kindOf = (project: Project) => (project.client ? "Client project" : "Concept project");

/** The ones people can find. Archived ones keep their case study pages. */
export const listedProjects = projects.filter((project) => !project.archived);

/** Old concept projects. They're gone, and their addresses send people to the Work page (components/Moved.tsx). */
export const retiredProjects = [
  "helix-frame-siding",
  "summit-frame-build",
  "platte-river-builders",
  "headgate-plumbing",
  "lamplight-bible-church",
  "ditch-rider-brewing",
  "quality-air",
  "lumbre",
  "morainex",
  "strathvane",
  "joes-carwash",
];
