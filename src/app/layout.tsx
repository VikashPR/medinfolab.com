import type { Metadata } from "next";
import { DM_Sans, Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteSettingsProvider } from "@/context/SiteSettingsContext";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_SITE_DESCRIPTION,
  DEFAULT_SITE_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" });
const serif = Newsreader({ subsets: ["latin"], variable: "--font-serif" });
const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_SITE_TITLE,
    template: "%s | MInDH Lab, IIT Hyderabad",
  },
  description: DEFAULT_SITE_DESCRIPTION,
  keywords: [
    "MInDH Lab",
    "MINDH Laboratory",
    "Medical Informatics",
    "Digital Health",
    "IIT Hyderabad",
    "Department of Biomedical Engineering",
    "Dr. Nagarajan Ganapathy",
    "physiological signals",
    "wearable sensing",
    "remote photoplethysmography",
    "rPPG",
    "clinical AI",
    "affective computing",
    "explainable AI",
  ],
  authors: [
    { name: "Dr. Nagarajan Ganapathy" },
    { name: "MInDH Lab, IIT Hyderabad" },
  ],
  creator: "MInDH Lab, IIT Hyderabad",
  publisher: "MInDH Lab, IIT Hyderabad",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '256x256' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    title: DEFAULT_SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    url: "/",
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 800,
        alt: "Members of the Medical Informatics and Digital Health Laboratory at IIT Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_SITE_TITLE,
    description: DEFAULT_SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${schibsted.variable} ${newsreader.variable}`}>
      <body className={`${sans.variable} ${serif.variable} font-sans`}>
        <SiteSettingsProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </SiteSettingsProvider>
      </body>
    </html>
  );
}
