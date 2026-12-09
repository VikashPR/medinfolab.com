import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact the Medical Informatics and Digital Health (MInDH) Lab, Room BM112, BTBM Building, Department of Biomedical Engineering, IIT Hyderabad.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
