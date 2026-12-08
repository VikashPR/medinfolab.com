import type { Metadata } from "next";
import Link from "next/link";
import { HeaderNav } from "@/components/HeaderNav";
import { PublicationsDirectoryView } from "@/components/PublicationsDirectoryView";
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
          initialPublications={publications}
          initialTab={initialTab}
        />
        <footer className="foot" id="contact">
          <div className="wrap">
            <div className="fgrid">
              <div className="fbrand">
                <div className="flogos">
                  <img
                    alt="Indian Institute of Technology Hyderabad"
                    src="/media/indian-institute-of-technology-hyderabad-56a8392e25.png"
                  />
                  <img
                    alt="MINDH Lab"
                    src="/media/mindh-medical-informatics-and-digital-health-lab-93f93b4145.png"
                  />
                </div>
                <p>
                  Department of Biomedical Engineering
                  <br />
                  Indian Institute of Technology Hyderabad
                  <br />
                  Kandi, Sangareddy, Telangana, India
                </p>
              </div>
              <nav aria-label="Lab">
                <h4>Lab</h4>
                <Link href="/#research">Research</Link>
                <Link href="/#publications">Publications</Link>
                <Link href="/#news">News</Link>
                <Link href="/#people">People</Link>
                <Link href="/#join">Join</Link>
              </nav>
              <nav aria-label="Institute">
                <h4>Institute</h4>
                <a href="https://iith.ac.in">IIT Hyderabad</a>
                <a href="https://iith.ac.in/bme">Biomedical Engineering</a>
                <a href="https://iith.ac.in/bme/gnagarajan">Faculty profile</a>
              </nav>
            </div>
            <div className="fbase">
              <span>© 2026 MINDH Lab, IIT Hyderabad</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
