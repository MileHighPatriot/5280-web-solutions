import { customBuild, tiers } from "@/data/pricing";
import { otherServices } from "@/data/services";
import { site } from "@/data/site";

export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${site.url}/#business`,
    name: site.name,
    description: site.description,
    // Matches site.hours ("Mon–Fri, 8am–6pm").
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    url: site.url,
    ...(site.googleProfileUrl ? { sameAs: [site.googleProfileUrl] } : {}),
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og.png`,
    telephone: "+1-720-260-6089",
    email: site.email,
    founder: {
      "@type": "Person",
      name: site.founder,
      jobTitle: site.founderTitle,
      image: `${site.url}/kohlton-luper.jpg`,
    },
    priceRange: "$$",
    address: { "@type": "PostalAddress", addressRegion: "CO", addressCountry: "US" },
    areaServed: site.cities.map((name) => ({
      "@type": "City",
      name,
      containedInPlace: { "@type": "State", name: "Colorado" },
    })),
    knowsAbout: ["Contractor websites", "Website redesign", "Website hosting", "Local SEO", "Google Business Profile"],
    // Only what people can hire us for today. The website plans are below.
    makesOffer: otherServices
      .filter((service) => service.status === "now")
      .map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name, url: `${site.url}/services/#${service.id}` },
      })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Website plans",
      itemListElement: [
        ...tiers.map((tier) => ({
          "@type": "Offer",
          name: `${tier.name} monthly plan`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: tier.monthly,
            priceCurrency: "USD",
            unitCode: "MON",
          },
        })),
        {
          "@type": "Offer",
          name: `${customBuild.name}, paid once`,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: customBuild.from,
            priceCurrency: "USD",
          },
        },
      ],
    },
  };
}
