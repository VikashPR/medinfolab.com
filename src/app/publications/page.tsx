import type { Metadata } from "next";
import { HeaderNav } from "@/components/HeaderNav";
import { LabFooter } from "@/components/LabFooter";
import { PublicationsDirectoryView } from "@/components/PublicationsDirectoryView";
import { publicationCatalog } from "@/lib/publications";
import { getPublications } from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Publications & Patents",
  description:
    "Peer-reviewed journal articles, conference papers, preprints, and patents from MInDH Lab, IIT Hyderabad.",
  alternates: {
    canonical: "/publications",
  },
};

export default async function PublicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const [{ tab }, publications] = await Promise.all([
    searchParams,
    getPublications(),
  ]);

  const initialTab =
    tab === "patents"
      ? "patents"
      : tab === "publications"
      ? "publications"
      : "all";

  return (
    <div className="landing-root">
      <div className="page">
        <HeaderNav />
        <PublicationsDirectoryView
          items={publicationCatalog(publications)}
          initialTab={initialTab}
        />
        <LabFooter />
      </div>
    </div>
  );
}
