import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Research Areas",
  description:
    "Explore MInDH Lab research in contactless physiological monitoring, affective computing, explainable clinical AI, medical imaging, and wearable health sensors at IIT Hyderabad.",
  path: "/research",
});

export default function ResearchLayout({ children }: { children: ReactNode }) {
  return children;
}
