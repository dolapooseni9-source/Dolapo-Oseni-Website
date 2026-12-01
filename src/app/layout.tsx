import type { Metadata, Viewport } from "next";
import { AmbientMotionCanvas } from "@/components/AmbientMotionCanvas";
import { CustomCursor } from "@/components/CustomCursor";
import { KineticAtmosphere } from "@/components/KineticAtmosphere";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SplashScreen } from "@/components/SplashScreen";
import { siteContent } from "@/data/siteContent";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteContent.seo.siteUrl),
  title: {
    default: siteContent.seo.title,
    template: `%s — ${siteContent.owner.name}`,
  },
  description: siteContent.seo.description,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: ["/icon.svg"],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    siteName: siteContent.owner.name,
    images: siteContent.about.portrait.src
      ? [
        {
          url: siteContent.about.portrait.src,
          alt: siteContent.about.portrait.alt,
        },
      ]
      : undefined,
  },
  twitter: {
    card: "summary",
    title: siteContent.seo.title,
    description: siteContent.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteContent.owner.name,
    email: `mailto:${siteContent.owner.email}`,
    url: siteContent.seo.siteUrl,
    sameAs: siteContent.profiles.map((profile) => profile.url),
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-[#060608] text-[#F6F6F9] antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(sessionStorage.getItem('do_portfolio_splash_seen')==='1'||window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.splash='skip'}}catch(e){}",
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#FF4794] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070709] focus:outline-none"
        >
          Skip to main content
        </a>

        <AmbientMotionCanvas />
        <CustomCursor />
        <KineticAtmosphere />
        <SplashScreen />
        <SiteHeader />

        <main id="main-content" className="relative z-10 flex-1">
          {children}
        </main>

        <div className="relative z-10">
          <SiteFooter />
        </div>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
