import type { Metadata, Viewport } from "next";
import { Caveat, Righteous } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "./_components/closing";
import { Nav } from "./_components/nav";
import { SmoothScroll } from "./_components/smooth-scroll";
import { SITE_URL } from "./_components/ui";
import "./globals.css";

// Simamia brand fonts, shared by all products. Righteous has one weight (400),
// so do not add font-bold to titles: the browser would fake it.
const righteous = Righteous({
  variable: "--font-righteous",
  subsets: ["latin"],
  weight: "400",
});

// From a file, not next/font/google: Next has no size data for SN Pro there and
// warns on every render. For a file it measures the font itself.
const snPro = localFont({
  src: "./fonts/sn-pro-latin-wght-normal.woff2",
  weight: "200 900",
  variable: "--font-sn-pro",
});

// Handwriting for the notebook ("daftari") illustration only.
const hand = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", locale: "sw_TZ", siteName: "Simamia Chombo" },
  twitter: { card: "summary_large_image" },
  title: {
    default: "Simamia Chombo: App ya mikataba ya pikipiki, bajaji na guta",
    template: "%s: Simamia Chombo",
  },
  description:
    "Simamia Chombo ni app ya mabosi wanaotoa pikipiki, bajaji na guta kwa mikataba ya malipo ya awamu. Jua nani amelipa, nani amechelewa na deni lililobaki.",
};

export const viewport: Viewport = {
  themeColor: "#0f9d8a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sw"
      className={`${righteous.variable} ${snPro.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll>
          <a
            href="#maudhui"
            className="sr-only z-60 rounded-full bg-brand-dark px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
          >
            Ruka hadi maudhui
          </a>
          <Nav />
          <main id="maudhui" className="flex-1">
            {children}
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
