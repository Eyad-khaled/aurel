import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Serif, Inter_Tight } from "next/font/google";
import { SITE } from "@/data/company";
import { BackToTop } from "@/components/layout/BackToTop";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import "./globals.css";

const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const body = Inter_Tight({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <head>
        <noscript>
          <style>{`.js-reveal-pending{visibility:visible!important;animation:none!important}.aurel-loader{display:none!important}`}</style>
        </noscript>
      </head>
      <body className="grain min-h-dvh">
        <a
          href="#main"
          className="label-mono fixed top-3 left-3 z-[120] -translate-y-24 rounded-full bg-ivory px-4 py-3 text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <PageTransition>
            <Loader />
            <Cursor />
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
            <BackToTop />
          </PageTransition>
        </SmoothScroll>
      </body>
    </html>
  );
}
