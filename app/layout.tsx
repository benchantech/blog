import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import { ByRoute } from "@/components/ByRoute";
import { ConsentBanner } from "@/components/ConsentBanner";
import { DisclosureStrip } from "@/components/DisclosureStrip";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CLIENT_METADATA, CLIENT_PAGE_PATHS } from "@/content/client-page";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-plex-sans"
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-plex-mono"
});

export const metadata: Metadata = {
  title: CLIENT_METADATA.home.title,
  description: CLIENT_METADATA.home.description,
  metadataBase: new URL("https://benchantech.com"),
  /*
   * No title, description or address here. Next fills the share title and
   * description from each page's own, but only where none is inherited: the ones
   * that stood here put the company experiment on every link preview on the site.
   */
  openGraph: {
    siteName: "BenChanTech",
    type: "website"
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={[plexSans.variable, plexMono.variable].join(" ")}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <ByRoute
          paths={CLIENT_PAGE_PATHS}
          match={<DisclosureStrip scope="client-pages" />}
          otherwise={<DisclosureStrip />}
        />
        <SiteFooter />
        <GoogleAnalytics />
        <ConsentBanner />
      </body>
    </html>
  );
}
