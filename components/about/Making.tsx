import Image from "next/image";
import MakingStage from "@/components/about/MakingStage";
import Button from "@/components/ui/Button";

/** The same as [data-flat] in making.css, for a browser with scripts turned off. */
const plain = `.making .making-stage{display:none}.making .making-still{display:block}.making .making-step{min-height:0;padding-block:2.5rem}
.making .making-steps{margin-left:0}.making .making-picture{display:block}
@media (width>53.75rem){.making .making-step:has(.making-still){grid-template:auto 1fr/4fr 7fr;column-gap:4rem;align-content:start}
.making .making-still{grid-area:1/2/3/3}}`;

const stops = [
  {
    title: "It starts as two flat letters.",
    body: "They’re in the same typeface as the 5280 at the top of this page.",
    picture: "flat",
  },
  {
    title: "Then they swell.",
    body: "Each one bulges the way a drop of water would inside that outline, so the edges come out round.",
    picture: "thick",
  },
  {
    title: "Then light goes through.",
    body: "For every dot in the letters, your device follows a ray of light into the glass and out the back. The code behind it takes up less room than one photo from your phone. That’s some of it on the wall.",
    picture: "clear",
  },
  {
    title: "Then the color goes in.",
    body: "Thick glass keeps more of the light than thin glass, so the middle comes out darker than the edges.",
    picture: "blue",
  },
];

/**
 * How the glass on this site is made, one stop at a time. Scrolling past the words changes the letters.
 * Drawing: lib/glass/making.ts. Styles: app/styles/making.css.
 */
export default function Making() {
  const still = (name: string) => (
    <Image
      src={`/about/glass-${name}.jpg`}
      alt=""
      width={1200}
      height={900}
      sizes="(min-width: 64rem) 560px, 100vw"
      loading="lazy"
      className="making-still"
    />
  );

  return (
    <section aria-labelledby="glass" className="making night">
      <MakingStage />
      <div className="making-steps">
        <div className="making-step">
          <h2 id="glass" className="type-1">
            The glass on this site isn&rsquo;t a picture.
          </h2>
          <p className="type-lede text-quiet">
            Your phone or computer draws it while you watch. That&rsquo;s why it leans toward your mouse, changes when
            you type, and stays sharp on any screen.
          </p>
          <p className="making-picture type-body text-quiet">
            Your browser can&rsquo;t draw it, so here are some pictures of it.
          </p>
        </div>
        {stops.map(({ title, body, picture }) => (
          <div key={title} className="making-step">
            <h3 className="type-2">{title}</h3>
            <p className="type-lede text-quiet">{body}</p>
            {still(picture)}
          </div>
        ))}
        <div className="making-step">
          <p className="type-2">
            Your website doesn&rsquo;t need glass letters. It does need to look like your business and nobody
            else&rsquo;s.
          </p>
          <Button href="/#your-name" variant="outline">
            Put your own name in it
          </Button>
        </div>
      </div>
      <noscript>
        <style>{plain}</style>
      </noscript>
    </section>
  );
}
