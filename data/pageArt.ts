/**
 * The night landscape behind each page's header, keyed by route. Every photo is a different
 * moonlit Colorado scene supplied by Kohlton; the homepage keeps its own (heroPhoto in site.ts).
 *
 * To add or swap one: drop a wide photo (1,600px or wider, darkest on the left, where the
 * headline sits) into public/headers/, then add or edit its line here. `focus` is the part of the
 * picture to keep in view when a narrow screen crops it ("across% down%"), usually the moon or
 * the main peak. A route with no entry keeps the drawn mountain scene, so nothing breaks while
 * photos for the remaining pages are still on the way.
 */
export type PageArt = { src: string; focus: string };

export const pageArt: Record<string, PageArt> = {
  "/pricing/": { src: "/headers/pricing.webp", focus: "82% 35%" }, // river under a full moon
  "/about/": { src: "/headers/about.webp", focus: "84% 40%" }, // alpine lake
  "/contact/": { src: "/headers/contact.webp", focus: "82% 40%" }, // aspens above a valley
  "/work/": { src: "/headers/work.webp", focus: "80% 40%" }, // canyon rim
  "/services/": { src: "/headers/services.webp", focus: "72% 40%" }, // jagged range over mist
  "/faq/": { src: "/headers/faq.webp", focus: "85% 45%" }, // meadow creek
  "/blueprint/": { src: "/headers/blueprint.webp", focus: "88% 50%" }, // pines on a rock overlook
  "/free-website-check/": { src: "/headers/free-website-check.webp", focus: "74% 50%" }, // waterfall
  "/privacy/": { src: "/headers/privacy.webp", focus: "80% 40%" }, // spruce forest and moon
  "/terms/": { src: "/headers/terms.webp", focus: "82% 35%" }, // alpine stream below a peak
  "/areas/": { src: "/headers/areas.webp", focus: "82% 55%" }, // grass hills and hogbacks
  "/404": { src: "/headers/not-found.webp", focus: "85% 40%" }, // forest trail
  "/industries/": { src: "/headers/industries.webp", focus: "74% 40%" }, // river through a mountain valley
  "/industries/hvac/": { src: "/headers/industries-hvac.webp", focus: "78% 40%" }, // frozen tarn and snowy peaks
  "/industries/roofing/": { src: "/headers/industries-roofing.webp", focus: "80% 40%" }, // rocky ridge beneath dramatic clouds
  "/industries/restaurants/": { src: "/headers/industries-restaurants.webp", focus: "74% 40%" }, // alpine creek and snowy peaks
  "/industries/contractors/": { src: "/headers/industries-contractors.webp", focus: "74% 40%" }, // granite canyon and stream
  "/industries/salons-barbers/": { src: "/headers/industries-salons-barbers.webp", focus: "70% 45%" }, // aspen-framed lake
  "/industries/auto-shops/": { src: "/headers/industries-auto-shops.webp", focus: "78% 45%" }, // winding mountain road
  "/industries/cleaning/": { src: "/headers/industries-cleaning.webp", focus: "80% 50%" }, // forest spring over rocks
  "/industries/landscaping/": { src: "/headers/industries-landscaping.webp", focus: "84% 40%" }, // meadow grasses and creek
  "/industries/churches/": { src: "/headers/industries-churches.webp", focus: "82% 40%" }, // misty valley, pines and moon
  "/industries/outdoor-recreation/": { src: "/headers/industries-outdoor-recreation.webp", focus: "80% 40%" }, // moonlit ridge trail
  "/industries/breweries-bars/": { src: "/headers/industries-breweries-bars.webp", focus: "76% 50%" }, // river winding through a valley
  "/industries/nonprofits/": { src: "/headers/industries-nonprofits.webp", focus: "82% 40%" }, // wildflower meadow
  "/industries/photographers-events/": { src: "/headers/industries-photographers-events.webp", focus: "74% 50%" }, // alpine basin and tarn
  "/industries/fitness/": { src: "/headers/industries-fitness.webp", focus: "82% 40%" }, // stone steps up a ridge
  "/industries/health-wellness/": { src: "/headers/industries-health-wellness.webp", focus: "80% 40%" }, // aspens beside a lake
  "/industries/childcare-education/": { src: "/headers/industries-childcare-education.webp", focus: "74% 50%" }, // snowy forest glade
  "/industries/real-estate/": { src: "/headers/industries-real-estate.webp", focus: "78% 45%" }, // foothills from a pine overlook
  "/industries/pet-services/": { src: "/headers/industries-pet-services.webp", focus: "76% 45%" }, // lone ponderosa
  "/industries/professional-services/": { src: "/headers/industries-professional-services.webp", focus: "68% 45%" }, // granite cliffs
  "/industries/retail/": { src: "/headers/industries-retail.webp", focus: "76% 50%" }, // moonlit dunes
  "/areas/denver/": { src: "/headers/areas-denver.webp", focus: "84% 40%" }, // Front Range panorama and lake
  "/areas/aurora/": { src: "/headers/areas-aurora.webp", focus: "80% 45%" }, // prairie reservoir
  "/areas/lakewood/": { src: "/headers/areas-lakewood.webp", focus: "80% 40%" }, // golden cottonwoods and lake
  "/areas/boulder/": { src: "/headers/areas-boulder.webp", focus: "75% 45%" }, // Flatirons above a meadow
  "/areas/fort-collins/": { src: "/headers/areas-fort-collins.webp", focus: "80% 50%" }, // river with cottonwoods
  "/areas/colorado-springs/": { src: "/headers/areas-colorado-springs.webp", focus: "72% 45%" }, // Pikes Peak and sandstone fins
};
