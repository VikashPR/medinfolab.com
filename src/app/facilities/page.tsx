import type { Metadata } from "next";
import { HeaderNav } from "@/components/HeaderNav";
import { LabFooter } from "@/components/LabFooter";
import { FacilitiesDirectoryView } from "@/components/FacilitiesDirectoryView";
import { getFacilities } from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "Detailed directory of research facilities, biosensors, edge AI hardware, cameras, and 3D prototyping equipment at MInDH Lab, IIT Hyderabad.",
  alternates: {
    canonical: "/facilities",
  },
};

export default async function FacilitiesPage() {
  const facilities = await getFacilities();

  return (
    <div className="landing-root">
      <div className="page">
        <HeaderNav />
        <FacilitiesDirectoryView initialFacilities={facilities} />
        <LabFooter />
      </div>
    </div>
  );
}
