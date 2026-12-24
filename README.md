# 5280 Web Solutions

### 👉 [View the live website](https://5280webs.com)

https://5280webs.com

Business website for 5280 Web Solutions (5280webs.com): websites for Front Range small businesses.

Built with **Next.js 16** (static export), **TypeScript**, and **Tailwind CSS v4**. There is no animation library, no 3D library and no database: the glass letters are drawn live by the site's own code (`lib/glass/`), and the tools (live preview, quote builder, website planner, searches) run in the visitor's browser.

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
| `data/pricing.ts` | **All prices and terms**: the monthly plans (setup fee, pages, edit minutes), the custom build, hosting, the hourly rate, add-ons, the six-month commitment, the founding client offer, "every build includes," comparison table |
| `data/site.ts` | Business name, slogan, phone, email, hours, cities served |
| `data/services.ts` | Services, the logos, graphics and video list, and the 4-step process |
| `data/projects.ts` | Portfolio / case studies, and the order they show in |
| `data/industries.ts` | The 18 industry pages, and how they're grouped on `/industries/` |
| `data/areas.ts` | City pages (`/areas/denver/` etc.) |
| `data/faq.ts` | FAQ answers. Pricing answers pull numbers from `pricing.ts` |
| `data/blueprint.ts` | The website planner on `/blueprint/`: each business type's sections, and its example name, headline and menu |
| `data/liveSites.ts` | The rest of the words on the preview sites |
| `data/selfCheck.ts` | The 8 questions in the one-minute self-check on `/free-website-check/` |
| `data/industryWords.ts` | What people call their trade ("roofer", "taco truck"), for the search on `/industries/` |
| `data/road.ts` | Mile markers for the I-25 map on `/areas/` |
| `data/og.ts` | Titles and descriptions for links shared on Facebook, in texts, and so on |

Change a number in `data/pricing.ts` and the pricing page, plan finder, quote builder, homepage, industry and city pages, contact form, FAQ, share text, and Google structured data all update.

Three things to know:

- **Which add-ons a plan includes** is also written out in `lib/quote.ts`, in a form the quote builder can add up. If you change a plan's feature list, change it there too. (Pages, edit minutes, and prices only need changing in `data/pricing.ts`.)
- **Quotes and apostrophes** can be typed plain (`'` and `"`). The pages print the curly ones.
- **New towns** go in `site.cities` *and* `data/road.ts`.

### Adding a real client

Add the project to `data/projects.ts` with `client: true`, then add its slug to `listedProjects` at the bottom of the file. Everything without `client: true` is labeled "Concept project", with a note that the business is fictional. Client sites skip the label and the note.

Each project needs four screenshots in `public/work/`: `-desktop` (1280 × 800), `-mobile` (600 × 1298), and a `-full-desktop` and `-full-mobile` capture of the whole page.

The homepage's changing screen shows four of them. Pick which in `onDevice` in `app/page.tsx`. Each needs three more pictures in `public/work/screens/`, one per size, named like the ones already there.

The cards, flyer, post, mug and other samples further down the homepage (`public/made/`) are mock-ups for the concept businesses, and they're labeled as concepts. When there is real client work to show, swap it in and change the label in `components/home/Made.tsx`.

### Logos, graphics and video

The list is `designGroups` in `data/services.ts`. The Services page, the contact form's choices, and the business details Google reads all follow it, so to stop offering something, delete its entry. Then search the project for its name: a few sentences, like the FAQ answer, are written by hand.

None of them has a price of its own. Logos, business cards and flyers show the price of the matching add-on in `data/pricing.ts`, for people who are also getting a website. Everything else says to ask, and the link opens the contact form with that service picked.

### When the founding client spots are gone

Set `open: false` under `foundingOffer` in `data/pricing.ts`, then deploy. The offer comes off the pricing page and everywhere else it's mentioned, and the standard setup fees stay.

## Contact forms

Forms send through [Web3Forms](https://web3forms.com) (free) to kohlton@5280webs.com. The access key is in `data/site.ts` (`web3formsKey`). It's public by design, since it only allows sending messages to that inbox. To use a different key, change it there or set `NEXT_PUBLIC_WEB3FORMS_KEY` at build time.

If the visitor built a quote or a website plan, or took the self-check, it goes along with their message.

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
| `calLink` | A "Book a quick 15-20 minute call" link on `/contact/` and `/free-website-check/`. | [cal.com](https://cal.com): create a 20-minute "Intro call" event with availability **Mon–Fri, 8am–6pm** (to match `hours`), then paste the part after `cal.com/`, e.g. `kohlton/intro-call`. |
| `gaMeasurementId` | Google Analytics 4 (already set to `G-YZGZZ7XY8Q`). Uses cookies, which the privacy policy discloses. | [analytics.google.com](https://analytics.google.com): Admin → Data streams → your web stream → **Measurement ID**. Paste just the `G-…` ID, not the whole snippet. |
| `clarityProjectId` | Microsoft Clarity heatmaps and session recordings. Off: empty since 2026-10-03, because its cookies lowered the Lighthouse "Best Practices" score to 77. When set, the privacy policy adds its Clarity paragraph automatically. | [clarity.microsoft.com](https://clarity.microsoft.com): your project → Settings → Overview → **Project ID**. Paste just the ID, not the whole snippet. |
| `goatcounterCode` | Cookie-free visitor analytics (no cookie banner needed). | [goatcounter.com](https://www.goatcounter.com): sign up and pick a code, e.g. `5280webs`. Paste just the code. |

## Look and feel

The idea is **"take this page apart"**: a website is a stack of layers, and here you can see into it. The homepage opens as a normal page, then comes apart as you scroll.

- **One thing is loud: solid blue glass.** It's drawn live in the visitor's browser, and it only ever spells something real: the company's number, a grade, a price, the visitor's own name. If it isn't saying anything, leave it out.
- **Everything else stays quiet**: warm white pages, a charcoal "studio" for the dark sections, one typeface, and flat sheets with a visible edge. No blurry shadows, no gradients, no stock photos.
- **Colors** are the tokens at the top of `app/globals.css`. The electric blue is kept for the glass and for things you can press. Change one there and every page follows.
- **Type** is Mona Sans, a free font served from this site. The glass and the number in the logo use its widest, heaviest cut, which is in `assets/fonts/`.
- **The glass is extra, never needed.** Its code loads after the page is up. Until then, and on devices without 3D, the same letters show in plain blue. It draws fewer dots on slower devices, and rests when nothing is moving.
- **The slogan** ("Websites that elevate your business.") is `tagline` in `data/site.ts`. It's also written in the share image.
- **The share image** (`public/og.png`, 1200 × 630) is a picture of the real glass. The icons are `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png`, and the logo Google reads is `public/logo.png`. To change one, replace the file.
- **The preview sites** (homepage, industry pages, website planner) are real HTML that reacts to the width of its window. Each of the 18 has its own colors, headline font and drawing. The drawings are in `components/live/`, and the looks are in `app/styles/live.css` and `live-more.css`.
- **Motion** stops for visitors who ask their device to reduce it.

Styles for one part of the site live in `app/styles/`, named after the part.

## Photo credits

- **Car wash tunnel** (before/after slider and the Joe's CarWash concept page at `/joes-carwash/`): 4300streetcar, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lincoln_MKZ_at_a_car_wash_in_New_York_City_June_2026.jpg). Recoloured blue and the licence plate removed. Credit is under the slider and in the concept page footer.
