import type { Metadata } from "next";
import { faqJsonLd } from "@/components/Faq";
import FaqSearch from "@/components/FaqSearch";
import JsonLd from "@/components/JsonLd";
import { generalFaq, pricingFaq } from "@/data/faq";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "FAQ",
  description:
    "Answers to common questions about websites, pricing, setup fees, timelines, ownership, and Google for Front Range small businesses.",
  path: "/faq/",
});

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd([...generalFaq, ...pricingFaq])} />
      <FaqSearch
        groups={[
          { id: "general", title: "Working together", items: generalFaq },
          {
            id: "pricing-questions",
            title: "Pricing & plans",
            items: pricingFaq,
            more: { href: "/pricing/", label: "See pricing" },
          },
        ]}
      />
    </>
  );
}
