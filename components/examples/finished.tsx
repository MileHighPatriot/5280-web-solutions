import Image, { getImageProps } from "next/image";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import BendWires from "@/components/examples/BendWires";
import Booklet from "@/components/examples/Booklet";
import CopyText from "@/components/examples/CopyText";
import Film from "@/components/examples/Film";
import FlipCard from "@/components/examples/FlipCard";
import { Facts, Photo, Side, Window } from "@/components/examples/parts";
import PostFan from "@/components/examples/PostFan";
import { buttonClass } from "@/components/ui/Button";
import { PlayIcon } from "@/components/ui/icons";
import SectionHead from "@/components/ui/SectionHead";
import { asset } from "@/lib/asset";
import { curly } from "@/lib/text";

const fill = "absolute inset-0 h-full w-full object-cover";

const story = "grid gap-x-12 gap-y-4 px-6 py-12 sm:px-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:px-16";

export function CaseStudy() {
  return (
    <div className="wrap section">
      <Window address="breadboardkitchens.example/projects/room-for-two-cooks" long>
        <article>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div className="flex flex-col justify-end px-6 py-10 sm:px-12 lg:px-16 lg:py-16">
              <h2 className="type-1">Room for two cooks.</h2>
              <p className="type-lede mt-5">
                A Denver bungalow had a kitchen where one person cooked and everybody else waited in the hall. Now they
                all fit.
              </p>
            </div>
            <Photo
              name="kitchen"
              alt="The finished kitchen: white cabinets with brass pulls, a long white counter and an oak floor"
              className="h-full max-lg:order-first"
              first
            />
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 border-t border-rule px-6 py-8 sm:px-12 lg:grid-cols-4 lg:px-16">
            {[
              ["Where", "Denver, Colorado"],
              ["Room size", "9 × 16 feet"],
              ["Counters", "White quartz"],
              ["On site", "Seven weeks"],
            ].map(([name, value]) => (
              <div key={name}>
                <dt className="text-quiet">{name}</dt>
                <dd className="type-4">{value}</dd>
              </div>
            ))}
          </dl>
          <section className={`${story} border-t border-rule`}>
            <h3 className="type-2">The old kitchen</h3>
            <div className="type-body grid max-w-[62ch] gap-4">
              <p>
                Two runs of cabinets faced each other across a narrow aisle. Opening the oven blocked the way to the
                sink, and the drawers had been sticking since the nineties.
              </p>
              <p>
                They wanted to cook at the same time, put the kids&rsquo; homework somewhere, and see what they were
                chopping after dark.
              </p>
            </div>
          </section>
          <figure className="px-6 sm:px-12 lg:px-16">
            <BeforeAfterSlider
              bar="Same kitchen, after dark"
              tags={["Dim", "Lit"]}
              label="Compare the same kitchen with the ceiling lights off and on. Slide left to see more of it with the lights on."
              before={
                <Image
                  src="/examples/kitchen-low.webp"
                  alt="Evening, with only the lights under the cabinets on"
                  fill
                  sizes="(min-width: 64rem) 80rem, 92vw"
                  className={fill}
                />
              }
              after={
                <Image
                  src="/examples/kitchen-lit.webp"
                  alt="The same kitchen with the ceiling lights on"
                  fill
                  sizes="(min-width: 64rem) 80rem, 92vw"
                  className={fill}
                />
              }
            />
            <figcaption className="type-small mt-4 max-w-[62ch] text-quiet">
              In this sample, it&rsquo;s one stock photo, darkened by hand on the left. Your page would have your real
              before and after here.
            </figcaption>
          </figure>
          <section className={story}>
            <h3 className="type-2">The build</h3>
            <div className="type-body grid max-w-[62ch] gap-4">
              <p>
                The new cabinets went back eight inches farther apart, so two people can pass while the oven is open.
                The sink stayed on the same side, which kept the plumbing short.
              </p>
              <p>
                We set up a small kitchen in the dining room before we took anything apart: the old fridge, a hot plate
                and a sink that drained into the laundry. They used it for six of the seven weeks.
              </p>
            </div>
          </section>
          <div className="grid gap-6 px-6 sm:grid-cols-2 sm:px-12 lg:px-16">
            {[
              [
                "kitchen-tile",
                "Marble mosaic, lit from under the cabinets.",
                "White and gray marble mosaic behind the range, lit from above",
              ],
              [
                "kitchen-tap",
                "Unlacquered brass over white quartz.",
                "A brass tap and a jar of flowers at the end of a white counter",
              ],
            ].map(([name, caption, alt]) => (
              <figure key={name}>
                <Photo name={name} alt={alt} sizes="(min-width: 40rem) 42vw, 86vw" className="aspect-[3/2] rounded-md" />
                <figcaption className="mt-3 text-quiet">{caption}</figcaption>
              </figure>
            ))}
          </div>
          <section className={story}>
            <h3 className="type-2">How it came out</h3>
            <p className="type-body max-w-[62ch]">
              Two people can cook and a third can lean on the end of the counter and complain about dinner. The brass
              will darken where hands touch it most. That&rsquo;s how it&rsquo;s meant to age.
            </p>
          </section>
          <Image
            src="/examples/kitchen-floor.webp"
            alt="Looking down the finished kitchen along the oak floor"
            width={1960}
            height={902}
            sizes="92vw"
            className="w-full"
          />
          <section className={story}>
            <h3 className="type-2">What&rsquo;s in it</h3>
            <Facts
              rows={[
                ["Cabinets", "Painted maple, white, soft-close drawers"],
                ["Tile", "Marble mosaic, up to the cabinets"],
                ["Taps and pulls", "Unlacquered brass"],
                ["Floor", "White oak in wide planks, sanded and finished in place"],
                ["Lighting", "Recessed lights, and dimmable lights under the cabinets"],
              ]}
            />
          </section>
        </article>
      </Window>
    </div>
  );
}

/** A file from public/examples, opened in a tab of its own. */
function File({ name, children }: { name: string; children: string }) {
  return (
    <a href={asset(`/examples/${name}`)} target="_blank" rel="noopener" className={buttonClass("outline")}>
      {children}
      <span className="sr-only"> (PDF, opens in a new tab)</span>
    </a>
  );
}

const pdf: React.ComponentProps<typeof Booklet>["pages"] = [
  { src: "/examples/pdf-1.webp", alt: "The cover, Blue, finally, with a blue house and white porch" },
  { src: "/examples/pdf-2.webp", alt: "Page two, with what was wrong and how the prep went" },
  { src: "/examples/pdf-3.webp", alt: "Page three, with the details and the finished house" },
];

const posts = [
  ["A white kitchen, for Breadboard Kitchen & Bath: Everybody ends up in here.", "The aisle got eight inches wider. Two people can cook now, and only one of them has to be good at it."],
  ["White double doors, for Swing & Sash: Go on, slam it.", "The old pair stuck every August. These swing with one finger, and they shut like they mean it."],
  ["A garden with a brick path, for Bluestem Lawn & Garden: The brick path came first.", "We walked the yard before we drew it. The path goes where people were already walking."],
  ["A new driveway, for Broom & Float Concrete: Stay off it until Tuesday.", "Poured last Tuesday, and it needs a week. Park on the street, and tell whoever delivers the packages."],
  ["Shingles going down, for Tall Ladder Roofing: Done before the storm. Barely.", "The last ridge cap went on at 4:10. The first drop came at 4:25. We were already in the truck."],
].map(([alt, words], i) => ({ src: `/examples/post-${i + 1}.webp`, alt, words: curly(words) }));

const paper = "slab h-auto w-full rounded-md";

/**
 * The project page, as a phone, a tablet or a computer shows it, so its words are never shrunk too
 * small to read. The browser only loads the one that fits.
 */
function ProjectPage() {
  const page = { alt: "A project page called Standing up straight, about rebuilding a brick chimney, with photos of brickwork", sizes: "92vw" };
  const { srcSet: phone } = getImageProps({ ...page, src: "/examples/masonry-phone.webp", width: 1050, height: 8133 }).props;
  const { srcSet: tablet } = getImageProps({ ...page, src: "/examples/masonry-tablet.webp", width: 1480, height: 6892 }).props;
  const { props } = getImageProps({ ...page, src: "/examples/masonry.webp", width: 1280, height: 3062, loading: "eager" });
  return (
    <picture>
      <source media="(width < 40rem)" srcSet={phone} sizes="92vw" width={1050} height={8133} />
      <source media="(width < 64rem)" srcSet={tablet} sizes="92vw" width={1480} height={6892} />
      <img {...props} alt={page.alt} className="h-auto w-full" />
    </picture>
  );
}

export function Marketing() {
  return (
    <>
      <section aria-labelledby="page" className="wrap section">
        <SectionHead
          id="page"
          title="A page on your website"
          lede="A mason’s chimney rebuild: what was wrong, how it went back up, and what’s in it."
          className="mb-12"
        />
        <Window address="butterandbrick.example/standing-up-straight">
          <div className="ex-scroll" tabIndex={0} role="group" aria-label="The whole project page. Scroll to read it.">
            <ProjectPage />
          </div>
        </Window>
        <p className="type-small mt-6 text-quiet">Scroll inside the window to see the whole page.</p>
      </section>

      <section aria-labelledby="pdf" className="bay overflow-clip bg-stone">
        <div className="wrap section">
          <SectionHead
            id="pdf"
            title="A PDF case study"
            lede="A painter’s blue house, in three pages to email after a visit or print for the kitchen table."
          >
            <div className="mt-7">
              <File name="wet-edge-case-study.pdf">Open the PDF</File>
            </div>
          </SectionHead>
          <div className="mt-12">
            <Booklet pages={pdf} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="sheet"
        className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
      >
        <SectionHead
          id="sheet"
          title="A one-page sales sheet"
          lede="For a flooring company: three things they do, what each one starts at, and what’s included."
        >
          <div className="mt-7">
            <File name="sock-feet-sales-sheet.pdf">Open the sheet</File>
          </div>
        </SectionHead>
        <Image
          src="/examples/sales-sheet.webp"
          alt="A sales sheet with a shining hardwood floor, three kinds of work and made-up starting prices"
          width={816}
          height={1056}
          sizes="(min-width: 64rem) 46vw, 92vw"
          className={`${paper} max-w-[36rem]`}
        />
      </section>

      <section aria-labelledby="posts" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <SectionHead id="posts" title="Five posts" lede="A kitchen, a door, a garden, a driveway and a roof. The pictures are sized for a phone, and the words go with them." />
        <div className="mt-12">
          <PostFan posts={posts} />
        </div>
      </section>

      <Side id="words" title="Words for the next proposal" lede="For the mason again. Paste it in, then change the brick and the town.">
        <CopyText
          paragraphs={[
            "We recently rebuilt a brick chimney in Morrison, similar to the one we looked at on your house. It came down to the roofline and went back up seven feet, with half the old bricks cleaned and reused, new flashing, and a new cap.",
            "We handled the scaffolding, brick, mortar, flashing and cleanup. The crew was on site for six days. Photos and the full list of materials are attached.",
          ].map(curly)}
        />
      </Side>
    </>
  );
}

const printed = [
  {
    title: "Business card",
    body: "The phone number is the biggest thing on it, because that's what the card is for.",
    art: (
      <FlipCard
        what="Turn the business card"
        front={
          <Image
            src="/examples/card-front.webp"
            alt="The front: black and white wires bending across yellow"
            width={1050}
            height={600}
            sizes="(min-width: 48rem) 36rem, 92vw"
          />
        }
        back={
          <Image
            src="/examples/card-back.webp"
            alt="The back: the name, phone number and web address"
            width={1050}
            height={600}
            sizes="(min-width: 48rem) 36rem, 92vw"
          />
        }
      />
    ),
  },
  {
    title: "Yard sign",
    body: "Four words and a number, big enough to read from a slow car. It stays up while the crew's there, with the homeowner's OK.",
    art: (
      <Photo
        name="lawn-sign"
        alt="A yard sign that says New panel going in, with the phone number"
        className="rounded-lg max-sm:aspect-square max-sm:object-right"
      />
    ),
  },
  {
    title: "Door hanger",
    body: "For the houses on either side, the morning the power goes off. It says their own power stays on, which is what they'd call to ask.",
    art: (
      <Image
        src="/examples/door-hanger.webp"
        alt="A door hanger that says We're working next door. Your power stays on."
        width={850}
        height={2200}
        sizes="16rem"
        className="slab h-auto w-[min(16rem,70%)] rounded-md"
      />
    ),
  },
  {
    title: "A post",
    body: "The same type and the same colors, sized for a phone.",
    art: (
      <Image
        src="/examples/social.webp"
        alt="A post with a tidy electrical panel that says Yes, somebody will see this."
        width={1080}
        height={1350}
        sizes="(min-width: 40rem) 26rem, 92vw"
        className="h-auto w-full max-w-[26rem] rounded-lg"
      />
    ),
  },
];

/** The logo, drawn in whatever the box around it says. `spark` is the wire in the middle. */
function ThreeWire({ spark, className = "" }: { spark: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d="M4 10H22A32 32 0 0 1 54 42V60M4 38H22A4 4 0 0 1 26 42V60" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M4 24H22A18 18 0 0 1 40 42V60" fill="none" stroke={spark} strokeWidth="8" />
    </svg>
  );
}

const logos = [
  { name: "In color", bg: "#fff", ink: "#0e0f12", spark: "#e0b400" },
  { name: "On yellow", bg: "#ffe14a", ink: "#0e0f12", spark: "#fff" },
  { name: "In one color, for invoices", bg: "#fff", ink: "#000", spark: "#000" },
  { name: "In white, for dark shirts", bg: "#45484c", ink: "#fff", spark: "#fff" },
];

export function LogoAndPrint() {
  return (
    <>
      <section
        aria-labelledby="from"
        className="wrap section grid items-center gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]"
      >
        <div>
          <h2 id="from" className="type-2">
            Where it comes from
          </h2>
          <p className="type-lede mt-6">
            You can tell a careful electrician by the wires nobody was supposed to see: straight, bundled, and bent
            together at the corner.
          </p>
          <p className="type-body mt-4 text-quiet">So the logo is that bend. Three wires, evenly spaced, no lightning bolt.</p>
        </div>
        <Photo name="electrical" alt="An open panel with two rows of breakers and wires in neat colors" className="rounded-lg" first />
      </section>
      <section aria-labelledby="bend" className="wrap pb-[clamp(5rem,13vh,9.5rem)]">
        <SectionHead id="bend" title="Bend it yourself." lede="Pull the strap down and around the corner." className="mb-10" />
        <BendWires />
      </section>
      <section aria-labelledby="versions" className="bay bg-stone">
        <div className="wrap section">
          <h2 id="versions" className="type-2">
            One logo, every place it goes
          </h2>
          <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2">
            {logos.map(({ name, bg, ink, spark }) => (
              <li key={name}>
                <div className="ex-logo" style={{ background: bg, color: ink }}>
                  <ThreeWire spark={spark} />
                  <span>Three Wire</span>
                </div>
                <p className="mt-3 text-quiet">{name}</p>
              </li>
            ))}
          </ul>
          <h3 className="type-3 mt-14">It still reads when it&rsquo;s tiny</h3>
          <ul className="mt-6 flex flex-wrap items-end gap-x-12 gap-y-6">
            {[
              ["A sign", "h-24 w-24"],
              ["A phone icon", "h-12 w-12"],
              ["An email", "h-8 w-8"],
              ["A browser tab", "h-4 w-4"],
            ].map(([name, size]) => (
              <li key={name}>
                <ThreeWire spark="#e0b400" className={size} />
                <p className="type-small mt-3 text-quiet">{name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="site" className="wrap section">
        <SectionHead
          id="site"
          title="On the job site"
          lede="A banner for the weeks a house is going up: the name, the number and nothing else."
          className="mb-10"
        />
        <Photo
          name="banner"
          alt="A yellow Three Wire banner with the phone number, on the gable of a house being framed"
          sizes="92vw"
          className="rounded-lg max-sm:aspect-[4/5]"
        />
      </section>
      {printed.map(({ title, body, art }) => (
        <Side key={title} id={title.toLowerCase().replace(/\W+/g, "-")} title={title} lede={body}>
          {art}
        </Side>
      ))}
    </>
  );
}

/** Where each shot starts in the video, in seconds. They're all moves through one photo of one driveway. */
const shots = [
  { name: "drive-1", at: 0, words: "This used to be gravel.", how: "The whole photo, moving in slowly" },
  { name: "drive-2", at: 2.85, words: "Two cars wide now.", how: "Rising up over the driveway" },
  { name: "drive-3", at: 6.25, words: "Cut here, so it cracks here.", how: "Looking down, along a joint" },
  { name: "drive-4", at: 10.25, words: "Broomed, so you don't slip.", how: "Close and low" },
  { name: "drive-5", at: 14.25, words: "Drive on it next week.", how: "Backing out to the whole house" },
];
const film = [...shots, { at: 18.45, words: "Broom & Float. Driveways, patios and steps." }];

export function ProjectVideo() {
  return (
    <>
      <div className="night">
        <Film shots={film} />
      </div>
      <section aria-labelledby="shots" className="wrap section">
        <SectionHead
          id="shots"
          title="Shot by shot"
          lede="Five camera moves through one photo, each with a few words on it."
          className="mb-12"
        />
        <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {shots.map(({ name, at, words, how }) => (
            <li key={name}>
              <a href="#film" data-shot={at} aria-label={curly(`Play it from here: ${words}`)} className="shot">
                <Photo name={name} alt="" sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 92vw" className="aspect-[3/2] rounded-md" />
                <span>
                  <PlayIcon className="h-5 w-5" />
                </span>
              </a>
              <p className="type-4 mt-4">{curly(words)}</p>
              <p className="text-quiet">{how}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
