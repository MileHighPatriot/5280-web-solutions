import Image from "next/image";

/**
 * What the report looks at, on one made-up website. Scroll and it loads, then comes apart: what
 * Google shows, the site on a phone, and the way to get in touch, each with its own caption. It moves
 * with CSS alone. Without scroll animations, or for someone who wants less motion, the captions are a
 * list beside the pieces. Styles: app/styles/scenes.css.
 */
export default function Look({ checks }: { checks: { title: string; body: string }[] }) {
  return (
    <section aria-labelledby="look" className="look night">
      <div className="look-pin">
        <div className="look-stage" aria-hidden="true">
          <div className="look-page">
            <Image
              src="/made/screens/landscaping-computer.jpg"
              alt=""
              width={1600}
              height={861}
              sizes="(min-width: 64rem) 50vw, 90vw"
            />
            <i />
          </div>
          <div className="look-piece look-google day">
            <p>bluestem.example</p>
            <p>Bluestem Lawn &amp; Garden</p>
            <p>Design, planting, and weekly care for yards in Denver.</p>
          </div>
          <div className="look-piece look-phone">
            <Image
              src="/made/screens/landscaping-phone.jpg"
              alt=""
              width={720}
              height={1558}
              sizes="(min-width: 64rem) 14vw, 24vw"
            />
          </div>
          <div className="look-piece look-call day">
            <p>Need a hand with the yard?</p>
            <p>Call Bluestem</p>
          </div>
        </div>
        <div className="look-tell">
          <h2 id="look" className="type-2">
            What I look at
          </h2>
          <dl>
            {checks.map((check) => (
              <div key={check.title}>
                <dt className="type-3">{check.title}</dt>
                <dd className="type-lede text-quiet">{check.body}</dd>
              </div>
            ))}
          </dl>
          <p className="type-small text-quiet">Bluestem is a made-up company.</p>
        </div>
      </div>
    </section>
  );
}
