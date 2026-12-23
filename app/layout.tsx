import type { Metadata, Viewport } from "next";
import { Special_Gothic, Special_Gothic_Condensed_One } from "next/font/google";
import { ViewTransition } from "react";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import JsonLd, { businessJsonLd } from "@/components/JsonLd";
import MobileBar from "@/components/MobileBar";
import { openGraphBase, site } from "@/data/site";
import "./globals.css";

// Next has no measurements for these two yet, so their stand-ins while they load are in globals.css.

// Body text, buttons, and navigation.
const text = Special_Gothic({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Text Stand-in", "system-ui", "sans-serif"],
});

// Headlines and every number on a tape. Tall and narrow, like the numerals on a tape measure.
const tall = Special_Gothic_Condensed_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-tall",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Tall Stand-in", "Arial Narrow", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Websites for Front Range Small Businesses`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    ...openGraphBase,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${text.variable} ${tall.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <JsonLd data={businessJsonLd()} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {/* Page changes cross-fade (see the page changes part of globals.css). */}
          <ViewTransition>{children}</ViewTransition>
        </main>
        <Footer />
        <MobileBar />
        <Analytics />
      </body>
    </html>
  );
}
