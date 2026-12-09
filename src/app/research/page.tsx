import type { Metadata } from "next";
import { HeaderNav } from "@/components/HeaderNav";
import { LabFooter } from "@/components/LabFooter";
import { ResearchDirectoryView } from "@/components/ResearchDirectoryView";
import { getResearchAreas } from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Research Areas",
  description:
    "Detailed overview of research areas at MInDH Lab, IIT Hyderabad: explainable AI, affective computing, behaviour analytics, wearables, signal and image analysis, and IoMT.",
  alternates: {
    canonical: "/research",
  },
};

export default async function ResearchPage() {
  const researchAreas = await getResearchAreas();

  return (
    <div className="landing-root">
      <div className="page">
        <HeaderNav />
        <ResearchDirectoryView initialResearch={researchAreas} />
        <LabFooter />
      </div>
    </div>
  );
}
