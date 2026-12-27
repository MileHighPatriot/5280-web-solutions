import type { Metadata } from "next";
import Legal from "@/components/Legal";
import { site } from "@/data/site";
import { lightTop, pageMeta } from "@/lib/meta";

export const viewport = lightTop;

export const metadata: Metadata = pageMeta({
  title: "Terms of Use",
  description: `Terms for using the ${site.name} website.`,
  path: "/terms/",
});

const updated = "December 27, 2026";

export default function TermsPage() {
  return (
    <Legal
      title="Terms of use"
      updated={updated}
      intro={
        <>
          By using {site.domain}, you agree to these terms. If you don&rsquo;t agree, please don&rsquo;t use the site.
        </>
      }
      sections={[
        {
          title: "Pricing and services",
          body: (
            <p>
              Prices on this website are starting rates and are provided for general information. They are not a binding
              offer. Every project is confirmed in a written service agreement that sets out the scope, price, term, and
              payment details before any work begins. If this website and a signed agreement differ, the agreement
              applies.
            </p>
          ),
        },
        {
          title: "Examples",
          body: (
            <p>
              The example websites and samples on this site are for businesses we made up, to show our design and
              development work. The names, people, reviews, prices, and contact details in them aren&rsquo;t real.
            </p>
          ),
        },
        {
          title: "Content",
          body: (
            <p>
              The design, text, and graphics on this website belong to {site.name}. Please don&rsquo;t copy or reuse
              them without permission.
            </p>
          ),
        },
        {
          title: "No warranty",
          body: (
            <p>
              This website is provided &ldquo;as is.&rdquo; We work to keep it accurate and available, but we
              can&rsquo;t guarantee it will always be error-free or uninterrupted.
            </p>
          ),
        },
        {
          title: "Questions",
          body: (
            <p>
              Email{" "}
              <a href={site.emailHref} className="link">
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={site.phoneHref} className="link whitespace-nowrap">
                {site.phoneDisplay}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
