# 5280 Web Solutions

### 👉 [View the live website](https://5280webs.com)

https://5280webs.com

Business website for 5280 Web Solutions (5280webs.com): websites for Front Range small businesses.

Built with **Next.js 16** (static export), **TypeScript**, and **Tailwind CSS v4**. No client-side animation library. The only JavaScript on the page is the mobile menu and the forms.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
```

## Change prices and copy

Everything editable lives in `data/`:

| File | What's in it |
|---|---|
| `data/pricing.ts` | **All prices**: monthly tiers, setup fees, flat-fee range, hosting, à la carte edit rate, "every build includes," comparison table |
| `data/site.ts` | Business name, phone, email, hours, cities served |
| `data/services.ts` | Services, the 4-step process, industries |
| `data/projects.ts` | Portfolio / case studies (concept projects are labeled automatically) |
| `data/areas.ts` | City pages (`/areas/denver/` etc.) |
| `data/faq.ts` | FAQ answers. Pricing answers pull numbers from `pricing.ts` |

Change a number in `data/pricing.ts` and the pricing page, homepage, city pages, contact form, FAQ, and Google structured data all update.

## Contact forms

Forms send through [Web3Forms](https://web3forms.com) (free) to kohlton@5280webs.com. The access key is in `data/site.ts` (`web3formsKey`). It's public by design, since it only allows sending messages to that inbox. To use a different key, change it there or set `NEXT_PUBLIC_WEB3FORMS_KEY` at build time.

## Deploy

The site is live at **https://5280webs.com**. GitHub Pages publishes the `docs/` folder on `main`, with **Enforce HTTPS** on. After making changes, rebuild it and save:

```bash
npm run pages      # builds the site into docs/ (keeps docs/CNAME)
```

DNS is at Squarespace. The apex A records point to GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153), and `www` is a CNAME to `milehighpatriot.github.io`. The concept sites use subdomains that are also CNAMEs to `milehighpatriot.github.io`: `summit.`, `helix.`, `platte.` and `headgate.5280webs.com`. Each concept repo has a `CNAME` file that claims its subdomain.

## Finish setup: accounts still needed

Each of these is empty in `data/site.ts` (marked `TODO(Kohlton)`). Until it's filled in, that feature hides itself or falls back to "call or text".

| Setting | What it turns on | How to get it (all free) |
|---|---|---|
| `calLink` | A "Book a 20-minute call" button on `/contact/` and `/free-website-check/`. | [cal.com](https://cal.com): create a 20-minute "Intro call" event with availability **Mon–Fri, 8am–6pm** (to match `hours`), then paste the part after `cal.com/`, e.g. `kohlton/intro-call`. |
| `gaMeasurementId` | Google Analytics 4 (already set to `G-YZGZZ7XY8Q`). Uses cookies, which the privacy policy discloses. | [analytics.google.com](https://analytics.google.com): Admin → Data streams → your web stream → **Measurement ID**. Paste just the `G-…` ID, not the whole snippet. |
| `clarityProjectId` | Microsoft Clarity heatmaps and session recordings. Off: empty since 2026-10-03, because its cookies lowered the Lighthouse "Best Practices" score to 77. When set, the privacy policy adds its Clarity paragraph automatically. | [clarity.microsoft.com](https://clarity.microsoft.com): your project → Settings → Overview → **Project ID**. Paste just the ID, not the whole snippet. |
| `goatcounterCode` | Cookie-free visitor analytics (no cookie banner needed). | [goatcounter.com](https://www.goatcounter.com): sign up and pick a code, e.g. `5280webs`. Paste just the code. |

## Still to add

- Real client projects in `data/projects.ts` as they launch
- A concept project outside construction/trades (salon, restaurant, or cleaning) to pair with Helix on the homepage

## Look and feel

The site is themed on the homepage hero photo: a moonlit Colorado peak over a pine-ringed lake.

- **Colours** are the tokens at the top of `app/globals.css`: night-sky navy, snow white, pine green, and two accents. Muted moon gold (`gold`) is for buttons, badges and the logo; icy blue (`ice`) is for links, highlighted words, outlines and the keyboard focus ring. Change one there and every page follows.
- **The slogan** ("Websites that elevate your business.") is `tagline` and `taglineLines` in `data/site.ts`. It is live text over the photo, never part of the image, and also appears under the logo in the footer.
- **Page header photos** are listed in `data/pageArt.ts`, one line per page. To add one, drop a wide photo (1,600px or wider, darkest on the left where the headline sits) into `public/headers/` and add its line; `npm run images` makes the small copies. A page with no line there keeps the drawn mountain scene.
- **The drawn scenery** (stars, moon, mountain range, pines, lake) on the footer and on pages without a photo comes from `components/ui/Scenery.tsx`. Its gentle motion is switched off for visitors who ask their device to reduce motion.

## Photo credits

- **Moonlit peak** (`public/moonlit-peak.jpg`: homepage hero and share image) and the **page header landscapes** in `public/headers/`: supplied by Kohlton.
- **Car wash tunnel** (before/after slider and the Joe's CarWash concept page at `/joes-carwash/`): 4300streetcar, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lincoln_MKZ_at_a_car_wash_in_New_York_City_June_2026.jpg). Recoloured blue and the licence plate removed. Credit is under the slider and in the concept page footer.
