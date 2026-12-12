import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, Noto_Serif_Gujarati, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { MobileDock } from "@/components/MobileDock";
import { Footer } from "@/components/Footer";
import { Announcement } from "@/components/Announcement";
import { MotionObserver } from "@/components/Motion";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const gujarati = Noto_Serif_Gujarati({ subsets: ["gujarati"], weight: ["400"], variable: "--font-gujarati", display: "swap", preload: false });
const devanagari = Noto_Serif_Devanagari({ subsets: ["devanagari"], weight: ["400"], variable: "--font-devanagari", display: "swap", preload: false });

const description = `${site.lines.brand} Join us in celebrating the wedding of ${site.couple.displayName} on ${site.dates.short} in ${site.region}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.couple.displayName} · Written in Fate`, template: `%s · ${site.couple.displayName}` },
  description,
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    type: "website",
    title: `${site.couple.displayName} · ${site.dates.short}`,
    description,
    siteName: "Written in Fate",
    locale: "en_IN",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: `${site.couple.displayName} — Written in Fate — ${site.dates.short}, Vadodara` }],
  },
  twitter: { card: "summary_large_image", title: `${site.couple.displayName} · Written in Fate`, description, images: ["/og.jpg"] },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#FAF6EF",
  width: "device-width",
  initialScale: 1,
};

/* Runs before first paint: marks JS as available and decides whether to skip the opening. */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var skip=localStorage.getItem('pr-intro-seen')||location.hash||location.pathname!=='/'||location.search.indexOf('at=')>-1||matchMedia('(prefers-reduced-motion: reduce)').matches;if(skip)d.dataset.intro='skip';}catch(e){d.dataset.intro='skip';}})();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${cormorant.variable} ${manrope.variable} ${gujarati.variable} ${devanagari.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" as="image" href="/brand/logo-360.webp" type="image/webp" fetchPriority="high" />
        <noscript>
          <style>{`.opening{display:none}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        <a href="#main" className="sr-only z-[200] rounded bg-forest px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header banner={<Announcement />} />
        <main id="main">{children}</main>
        <Footer />
        <MobileDock />
        <MotionObserver />
      </body>
    </html>
  );
}
