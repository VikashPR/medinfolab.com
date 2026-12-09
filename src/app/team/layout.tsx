import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Team",
  description:
    "Meet Dr. Nagarajan Ganapathy, PhD scholars, M.Tech researchers, interns, and alumni of the MInDH Lab at IIT Hyderabad.",
  path: "/team",
});

export default function TeamLayout({ children }: { children: ReactNode }) {
  return children;
}
