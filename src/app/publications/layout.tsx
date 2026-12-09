import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Publications",
  description:
    "Peer-reviewed journal articles, conference papers, and research publications from the Medical Informatics and Digital Health (MInDH) Lab at IIT Hyderabad.",
  path: "/publications",
});

export default function PublicationsLayout({ children }: { children: ReactNode }) {
  return children;
}
