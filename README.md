# 5280 Web Solutions

### 👉 [View the live website](https://5280webs.com)

https://5280webs.com

Business website for 5280 Web Solutions (5280webs.com): websites and other services for Front Range contractors.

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
| `data/pricing.ts` | **All prices and terms**: the monthly plans (setup fee, pages, edit minutes), the one-time website and optional care after it, what buying a monthly site outright starts at, extra pages, online booking, custom forms, and the hourly rate, what each of the other services costs once and every month, the six-month commitment, when monthly invoices are due, "every build includes," the comparison table, and what's paid once, monthly, or to other companies |
| `data/site.ts` | Business name, slogan, phone, email, hours, cities served |
| `data/services.ts` | The eight services, whether each one is open yet, the four parts of the website work, and the 4-step process |
| `data/samples.ts` | What the made-up sample next to each service is |
| `data/examples.ts` | The example pages under `/examples/`, and what's made up in each one |
| `data/photo-credits.json` | Where every picture comes from: who took it, its license, and which files it's in |
| `data/projects.ts` | What's on the Work page, and the order it shows in. It's empty until there's new work to show |
| `data/industries.ts` | The trade pages, and how all 18 trades are grouped on `/industries/`. Heating & cooling and roofing have pages written by hand in `app/industries/` |
| `data/areas.ts` | City pages (`/areas/denver/` etc.) |
| `data/faq.ts` | FAQ answers. Pricing answers pull numbers from `pricing.ts` |
| `data/blueprint.ts` | The website planner on `/blueprint/`: each trade's sections, and its example name, headline and menu |
| `data/liveSites.ts` | The rest of the words on the preview sites |
| `data/selfCheck.ts` | The 8 questions in the one-minute self-check on `/free-website-check/` |
| `data/industryWords.ts` | What people call their trade ("roofer", "dirt work"), for the search on `/industries/` |
| `data/road.ts` | Mile markers for the I-25 map on `/areas/` |
| `data/og.ts` | Titles and descriptions for links shared on Facebook, in texts, and so on |

Change a number in `data/pricing.ts` and the pricing page, plan finder, quote builder, homepage, trade and city pages, contact form, FAQ, share text, and Google structured data all update.

Five things to know:

- **A lock on new prices.** While `approvedToPublish` in `data/pricing.ts` is `false`, `npm run pages` stops, so new services and prices can't go live by accident. Once the prices, and what each one covers, are approved, set it to `true`.
- **Open or planned.** Each service in `data/services.ts` has a `status`. With `"planned"`, the site says so wherever the service is listed, and its button asks about it. Change it to `"now"` when people can hire you for it, and the lists, prices, buttons, and FAQ follow. One price can be planned while its service is open: give it `planned: true` in `data/pricing.ts`. As of now, everything is open. If something goes back to planned, read the three lines that are written by hand: the intro and description in `app/services/page.tsx`, and that page's share text in `data/og.ts`.
- **Features a plan includes.** Growth includes one priced feature, online booking or a custom form. The number is `siteFeatures` in `data/pricing.ts`. If it changes, change the words too: search `data/` for "site feature" and "includes one".
- **Quotes and apostrophes** can be typed plain (`'` and `"`). The pages print the curly ones.
- **New towns** go in `site.cities` *and* `data/road.ts`.

### Adding a project to the Work page

The Work page is empty until there's new work to show. Add the first project to `projects` in `data/projects.ts` and the page fills in by itself. Give it `client: true` if it's a real client's site. Without that it's labeled "Concept project" everywhere, with a note that the business is fictional. With `trade`, it also shows on that trade's page.

Each project needs four screenshots in `public/work/`: `-desktop` (1280 × 800), `-mobile` (600 × 1298), and a `-full-desktop` and `-full-mobile` capture of the whole page. Then change the Work page's share text in `data/og.ts`, which says new projects will go there.

### The samples

The sample pictures next to the services (`public/made/`), the example pages (`public/examples/`) and the example sites (`components/live/`, `public/live/`, `public/made/screens/`) are for made-up businesses, and the pages say so. When there's real work to show, swap it in and change the words in `data/samples.ts`.

The photos in them are real photographs from [Pexels](https://www.pexels.com/license/), free to use for business with no credit needed. None of them show a client's work, so keep the words that say that. Each sample shows a different kind of job. Two different photos are never passed off as one job: where a sample needs several pictures of the same place, they're all cut from one photo (the kitchen in the project case study, and the driveway video). The Three Wire banner and yard sign were placed into stock photos by hand.

To add or swap a photo, put it in `public/`, add it to `data/photo-credits.json`, and run `node scripts/optimize-images.mjs` (it also runs before `dev` and `build`).

### Old addresses

The old project pages, and the pages for businesses outside the trades, are gone. Their addresses still work: each one sends people to `/work/` or `/industries/` (`components/Moved.tsx`). The lists are in `data/projects.ts` and `app/industries/[slug]/page.tsx`.

## Contact forms

Forms send through [Web3Forms](https://web3forms.com) (free) to kohlton@5280webs.com. The access key is in `data/site.ts` (`web3formsKey`). It's public by design, since it only allows sending messages to that inbox. To use a different key, change it there or set `NEXT_PUBLIC_WEB3FORMS_KEY` at build time.

If the visitor built a quote or a website plan, or took the self-check, it goes along with their message.

## Deploy

The site is live at **https://5280webs.com**. GitHub Pages publishes the `docs/` folder on `main`, with **Enforce HTTPS** on. After making changes, rebuild it and save. (It stops while the lock on new prices is on; see above.)

```bash
npm run pages      # builds the site into docs/ (keeps docs/CNAME)
```

DNS is at Squarespace. The apex A records point to GitHub Pages (185.199.108.153, .109.153, .110.153, .111.153), and `www` is a CNAME to `milehighpatriot.github.io`. Older concept sites, which this site no longer links to, use subdomains that are also CNAMEs to `milehighpatriot.github.io`: `summit.`, `helix.`, `platte.` and `headgate.5280webs.com`. Each concept repo has a `CNAME` file that claims its subdomain.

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
- **Everything else stays quiet**: pale sky-blue pages, deep navy for the dark sections, one typeface, and white sheets that stand a little off the page. Orange is only ever a thin line or a small dot.
- **Every page has something to pick up.** The glass, the example sites, the cards and the postcard can be dragged, flicked, or turned with their buttons and the arrow keys. They all share one feel, which is in `lib/turn.ts` (the buttons are `components/stage/TurnButtons.tsx`). None of it is needed to read the page or use a form.
- **On the example pages, the thing to pick up is the job itself**: a yard sign to spin, a film strip to pull, a tape measure to draw out, an invoice to tear or throw, a crew's day to drag. Those pieces are in `components/examples/`, and most of their styles are in `app/styles/tools.css` and `parts.css`.
- **Pictures of work are photographs**, not drawings. See "The samples" above.
- **Colors** are the tokens at the top of `app/globals.css`. The electric blue is kept for the glass and for things you can press. Change one there and every page follows.
- **Type** is Mona Sans, a free font served from this site. The glass and the number in the logo use its widest, heaviest cut, which is in `assets/fonts/`.
- **The glass is extra, never needed.** Its code loads after the page is up. Until then, and on devices without 3D, the same letters show in plain blue. It draws fewer dots on slower devices, and rests when nothing is moving.
- **The slogan** ("Websites that elevate your business.") is `tagline` in `data/site.ts`. It's also written in the share image.
- **The share image** (`public/og.png`, 1200 × 630) is a picture of the real glass. The icons are `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png`, and the logo Google reads is `public/logo.png`. To change one, replace the file.
- **The preview sites** (homepage, trade pages, website planner) are real HTML that reacts to the width of its window. Each of the 18 has its own colors, headline font and photo. The photos are in `public/live/`, and the looks are in `app/styles/live.css` and `live-more.css`.
- **Motion** stops for visitors who ask their device to reduce it. What can be turned still can, without the swing.

Styles for one part of the site live in `app/styles/`, named after the part.
