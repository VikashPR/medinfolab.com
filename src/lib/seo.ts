import type { Metadata } from "next";

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://medinfolab.com").replace(/\/+$/, "");

export const SITE_NAME = "MInDH Lab | IIT Hyderabad";
export const DEFAULT_SITE_TITLE =
  "MInDH Lab | Medical Informatics and Digital Health, IIT Hyderabad";
export const DEFAULT_SITE_DESCRIPTION =
  "Medical Informatics and Digital Health (MInDH) Laboratory at IIT Hyderabad, led by Dr. Nagarajan Ganapathy — wearable and camera-based physiological signal AI, clinical informatics, and digital health systems.";
export const DEFAULT_OG_IMAGE =
  "/media/members-of-the-medical-informatics-and-digital-health-l-00912ff33d.jpg";

/** Build consistent page-level metadata with canonical URL, OpenGraph, and Twitter tags. */
export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | MInDH Lab, IIT Hyderabad`;
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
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
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}
