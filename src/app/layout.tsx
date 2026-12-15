import type { Metadata } from "next";
import localFont from "next/font/local";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeRegistry } from "@/components/ThemeRegistry";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://medinfolab.com";

const sans = localFont({
  src: "./fonts/schibsted-grotesk-latin.woff2",
  variable: "--font-schibsted",
  weight: "400 900",
  style: "normal",
  display: "swap",
});

const serif = localFont({
  src: [
    {
      path: "./fonts/newsreader-latin.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./fonts/newsreader-latin-italic.woff2",
      weight: "200 800",
      style: "italic",
    },
  ],
  variable: "--font-newsreader",
  adjustFontFallback: "Times New Roman",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MInDH Lab | Medical Informatics and Digital Health, IIT Hyderabad",
    template: "%s | MInDH Lab, IIT Hyderabad",
  },
  description:
    "Wearable and camera-based AI that tracks stress, emotion and attention from heart, breath and skin signals. IIT Hyderabad.",
  keywords: [
    "MInDH Lab",
    "Medical Informatics",
    "Digital Health",
    "IIT Hyderabad",
    "Dr. Nagarajan Ganapathy",
    "physiological signals",
    "wearable sensing",
    "remote photoplethysmography",
    "rPPG",
    "explainable AI",
    "affective computing",
  ],
  authors: [
    { name: "Dr. Nagarajan Ganapathy" },
    { name: "MInDH Lab, IIT Hyderabad" },
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "256x256" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "MInDH Lab | Medical Informatics and Digital Health, IIT Hyderabad",
    description:
      "Wearable and camera-based AI that tracks stress, emotion and attention from heart, breath and skin signals. IIT Hyderabad.",
    url: "/",
    type: "website",
    siteName: "MInDH Lab",
    locale: "en_IN",
    images: [
      {
        url: "/media/members-of-the-medical-informatics-and-digital-health-l-00912ff33d.jpg",
        width: 1200,
        height: 800,
        alt: "Members of the Medical Informatics and Digital Health Laboratory at IIT Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MInDH Lab | Medical Informatics and Digital Health, IIT Hyderabad",
    description:
      "Wearable and camera-based AI that tracks stress, emotion and attention from heart, breath and skin signals. IIT Hyderabad.",
    images: [
      "/media/members-of-the-medical-informatics-and-digital-health-l-00912ff33d.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body suppressHydrationWarning>
        <AppRouterCacheProvider>
          <ThemeRegistry>{children}</ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
