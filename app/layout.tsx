import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import { site } from "@/data/site";

const kalameh = localFont({
  src: [
    { path: "../fonts/Kalameh-Regular.ttf", weight: "400" },
    { path: "../fonts/Kalameh-Medium.ttf", weight: "500" },
    { path: "../fonts/Kalameh-SemiBold.ttf", weight: "600" },
    { path: "../fonts/Kalameh-Bold.ttf", weight: "700" },
    { path: "../fonts/Kalameh-ExtraBold.ttf", weight: "800" },
    { path: "../fonts/Kalameh-Black.ttf", weight: "900" },
  ],
  variable: "--font-kalameh",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.name} | کلاس و مشاوره کنکور هنر`,
  description: site.description,
  openGraph: {
    title: site.name,
    description: site.description,
    url: site.url,
    locale: "fa_IR",
    type: "website",
    images: ["/img/hero.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#471959",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={kalameh.variable}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1;transform:none}`}</style>
        </noscript>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
