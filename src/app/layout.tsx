import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import PageTransition from "@/components/PageTransition/PageTransition";
import RevealOnScroll from "@/components/RevealOnScroll/RevealOnScroll";
import { site } from "@/content/site";
import "@/styles/globals.css";

// Self-hosted variable fonts (woff2, font-display: swap)
const inter = localFont({
  src: "./fonts/Inter-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

const interTight = localFont({
  src: "./fonts/InterTight-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter-tight",
});

export const metadata: Metadata = {
  // Absolute base for the Open Graph image URL. Set NEXT_PUBLIC_SITE_URL once the domain is known.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: site.title,
  description: site.description,
  openGraph: {
    type: "website",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${interTight.variable}`} suppressHydrationWarning>
      <body>
        {/* Before the first paint: lets globals.css hide [data-reveal] content until it
            scrolls into view (RevealOnScroll). Without JS nothing is hidden. */}
        <script dangerouslySetInnerHTML={{ __html: 'document.documentElement.setAttribute("data-reveal-ready","")' }} />
        {/* .site carries the breakpoint values (see tokens.css) */}
        <div className="site">
          <Navbar />
          <main>{children}</main>
          <Footer />
          {/* Gentle entrances on scroll ([data-reveal]), on every page */}
          <RevealOnScroll />
          {/* Exit when leaving Home for another page (navbar up, content fades) */}
          <PageTransition />
        </div>
      </body>
    </html>
  );
}
