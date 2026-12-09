import type { ReactNode } from "react";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Facilities & Equipment",
  description:
    "Biomedical sensors, edge computing devices, cameras, 3D printers, and laboratory instrumentation at the MInDH Lab, Department of Biomedical Engineering, IIT Hyderabad.",
  path: "/facilities",
});

export default function FacilitiesLayout({ children }: { children: ReactNode }) {
  return children;
}
