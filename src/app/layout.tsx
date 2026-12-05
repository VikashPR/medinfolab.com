import type { Metadata } from "next";
import { Newsreader, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { MuiProviders } from "@/components/MuiProviders";

const sans = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});
const serif = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MInDH Lab | Medical Informatics and Digital Health, IIT Hyderabad",
  description:
    "Wearable and camera-based AI that tracks stress, emotion and attention from heart, breath and skin signals. IIT Hyderabad.",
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
    title: "MInDH Lab | IIT Hyderabad",
    description: "Medical Informatics and Digital Health research at IIT Hyderabad.",
    type: "website",
    siteName: "MInDH Lab",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <MuiProviders>{children}</MuiProviders>
      </body>
    </html>
  );
}
