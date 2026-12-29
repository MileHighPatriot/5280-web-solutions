import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import localFont from "next/font/local";
import { ViewTransition } from "react";
import Analytics from "@/components/Analytics";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InPageLinks from "@/components/InPageLinks";
import Portals from "@/components/Portals";
import JsonLd, { businessJsonLd } from "@/components/JsonLd";
import MobileBar from "@/components/MobileBar";
import { openGraphBase, site } from "@/data/site";
import { darkTop } from "@/lib/meta";
import "./globals.css";

// Everything you read.
const text = Mona_Sans({ subsets: ["latin"], variable: "--font-text", display: "swap" });

// The same typeface at its widest and heaviest, for the number in the logo and for the glass letters.
// Google only serves it bundled with every other width, at more than twice the size, so this one cut
// is kept here. (Mona Sans is free to use and share, under the SIL Open Font License.)
const wide = localFont({
  src: "../assets/fonts/mona-sans-expanded-black.woff2",
  weight: "900",
  variable: "--font-wide",
  display: "swap",
  fallback: ["Arial Black", "sans-serif"],
});

export const viewport = darkTop;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Websites for Front Range Contractors`,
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
    <html lang="en" data-scroll-behavior="smooth" className={`${text.variable} ${wide.variable}`}>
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
        <InPageLinks />
        <Portals />
        <Analytics />
      </body>
    </html>
  );
}
