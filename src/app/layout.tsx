import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans, Silkscreen, Space_Mono } from "next/font/google";
import { LanguageProvider } from "@/components/portfolio/i18n";
import { SkipLink } from "@/components/portfolio/ui";
import { CustomCursor } from "@/components/ui/CustomCursor";
import "./globals.css";

const outfit = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700"],
});

const syne = Chakra_Petch({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700"],
});

const plex = Space_Mono({
  subsets: ["latin"],
  variable: "--font-plex",
  weight: ["400", "700"],
});

const hud = Silkscreen({
  subsets: ["latin"],
  variable: "--font-hud",
  weight: "400",
});

const siteUrl = "https://portfolio-2025-rose-delta.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0f",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bea Knabben — Front-End & Shopify Developer",
  description:
    "Beatriz Knabben (Bea), front-end and Shopify Online Store 2.0 developer in Balneário Arroio do Silva, SC, Brazil. Remote roles and fixed-price Shopify fixes. Native Portuguese, fluent English.",
  keywords: [
    "Beatriz Knabben",
    "Bea Knabben",
    "Shopify developer",
    "Online Store 2.0",
    "Liquid",
    "front-end developer",
    "remote",
    "accessibility",
    "Webflow",
    "React",
    "Vue",
  ],
  authors: [{ name: "Beatriz Knabben", url: "https://linkedin.com/in/biakp" }],
  creator: "Beatriz Knabben",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["pt_BR"],
    url: siteUrl,
    title: "Bea Knabben — Front-End & Shopify Developer",
    description:
      "Online Store 2.0 specialist. Remote front-end roles and fixed-price Shopify fixes. Balneário Arroio do Silva, SC, Brazil.",
    siteName: "Bea Knabben",
  },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Beatriz Knabben",
  alternateName: "Bea",
  jobTitle: "Front-End & Shopify Developer",
  email: "mailto:beatriz.knabbenp@gmail.com",
  url: siteUrl,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Balneário Arroio do Silva",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  knowsLanguage: ["pt-BR", "en"],
  sameAs: ["https://linkedin.com/in/biakp", "https://github.com/biakp"],
  knowsAbout: [
    "Shopify",
    "Liquid",
    "Online Store 2.0",
    "React",
    "Vue.js",
    "Webflow",
    "Accessibility",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${outfit.variable} ${syne.variable} ${plex.variable} ${hud.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <LanguageProvider>
          <CustomCursor />
          <SkipLink />
          <main id="main-content">{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}
