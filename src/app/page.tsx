import { HomePage } from "@/components/home-page";
import {
  getFacilities,
  getNewsItems,
  getPublications,
  getResearchAreas,
  getTeamMembers,
} from "@/lib/content";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Page() {
  const [research, publications, facilities, news, team] = await Promise.all([
    getResearchAreas(),
    getPublications(),
    getFacilities(),
    getNewsItems(),
    getTeamMembers(),
  ]);

  return (
    <HomePage
      initialResearch={research}
      initialPublications={publications}
      initialFacilities={facilities}
      initialNews={news}
      initialTeam={team}
    />
  );
}
