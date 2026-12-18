import { LEAGUES } from "@/lib/products";
import ClubClient from "./ClubClient";

/** Allow URL params without blocking the instant shell */
export const instant = false;

export function generateStaticParams() {
  const params: { league: string; club: string }[] = [];
  for (const league of LEAGUES) {
    for (const club of league.clubs) {
      params.push({
        league: league.id,
        club: club.toLowerCase().replace(/\s+/g, "-"),
      });
    }
  }
  return params;
}

export default async function ClubPage({
  params,
}: {
  params: Promise<{ league: string; club: string }>;
}) {
  const { league, club } = await params;
  return <ClubClient leagueId={league} clubSlug={club} />;
}