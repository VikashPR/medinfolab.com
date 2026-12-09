import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "News & Events",
  description:
    "Latest announcements, patents, conferences, publications, and academic milestones from the MInDH Lab at IIT Hyderabad.",
  path: "/news",
});

export default function NewsLayout({ children }: { children: ReactNode }) {
  return children;
}
