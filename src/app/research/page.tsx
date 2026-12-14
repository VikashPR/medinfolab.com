import type { Metadata } from "next";
import { getPublications } from "@/lib/content";
import { researchTopics } from "@/lib/research";
import { HeaderNav } from "@/components/HeaderNav";
import { LabFooter } from "@/components/LabFooter";
import { ResearchDirectoryView } from "@/components/ResearchDirectoryView";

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
  const publications = await getPublications();
  const featured = publications
    .filter((paper) => researchTopics.some((topic) => topic.publicationId === paper.id))
    .filter((paper) => /^https:\/\/doi\.org\//i.test(paper.url))
    .map(({ id, title, authors, url, year }) => ({ id, title, authors, url, year }));

  return (
    <div className="landing-root">
      <div className="page">
        <HeaderNav />
        <ResearchDirectoryView featured={featured} />
        <LabFooter />
      </div>
    </div>
  );
}
