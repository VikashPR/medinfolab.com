import type { Metadata } from "next";
import { HeaderNav } from "@/components/HeaderNav";
import { LabFooter } from "@/components/LabFooter";
import { PeopleDirectoryView } from "@/components/PeopleDirectoryView";
import { getFacultyProfile, getTeamMembers } from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "People",
  description:
    "Faculty, PhD scholars, M.Tech students, project staff, interns, and alumni at MInDH Lab, IIT Hyderabad.",
  alternates: {
    canonical: "/people",
  },
};

export default async function PeoplePage() {
  const [facultyProfile, teamMembers] = await Promise.all([
    getFacultyProfile(),
    getTeamMembers(),
  ]);

  return (
    <div className="landing-root">
      <div className="page">
        <HeaderNav />
        <PeopleDirectoryView
          facultyProfile={facultyProfile}
          initialTeam={teamMembers}
        />
        <LabFooter />
      </div>
    </div>
  );
}
