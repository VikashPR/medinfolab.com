import type { Metadata } from "next";
import { DM_Sans, Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteSettingsProvider } from "@/context/SiteSettingsContext";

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
  title: {
    default: "MINDH Laboratory | Medical Informatics & Digital Health",
    template: "%s | MINDH Laboratory",
  },
  description:
    "The Medical Informatics and Digital Health Laboratory studies clinical data, physiological signals, and digital health systems.",
  keywords: ["medical informatics", "digital health", "clinical research", "physiological signals"],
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
    title: "MINDH Laboratory",
    description: "Medical Informatics and Digital Health research.",
    type: "website",
    siteName: "MINDH Laboratory",
  },
  robots: { index: true, follow: true },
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
