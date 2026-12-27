import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import ClickEffects from "@/components/ClickEffects";
import ScrollProgress from "@/components/ScrollProgress";
import DirectionalScrollbar from "@/components/DirectionalScrollbar";
import JsonLd from "@/components/JsonLd";
import { PERSON, SITE_DESCRIPTION, SITE_ORIGIN, SITE_TITLE } from "@/lib/identity";
import { getGlobalJsonLd } from "@/lib/schema";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: SITE_TITLE,
    template: `%s | ${PERSON.name}`,
  },
  description: SITE_DESCRIPTION,
  authors: [{ name: PERSON.name, url: SITE_ORIGIN }],
  creator: PERSON.name,
  publisher: PERSON.company,
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: {
    languages: {
      "en-BD": "/",
      "bn-BD": "/",
      "x-default": "/",
    },
  },
  other: {
    "geo.region": "BD",
    "geo.placename": "Bangladesh",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_ORIGIN,
    siteName: "Md Shahed",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Md Shahed — Senior Web Developer in Bangladesh & CEO & Founder of Shahed IT",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@Info_Shahed",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500;1,9..144,600&family=Hind+Siliguri:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@500;600;700&family=Sora:wght@500;600;700&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">
        <JsonLd data={getGlobalJsonLd()} />
        <CustomCursor />
        <ClickEffects />
        <ScrollProgress />
        <DirectionalScrollbar />
        <Navbar />
        <main className="min-w-0 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
