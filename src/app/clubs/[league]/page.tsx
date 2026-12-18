import { notFound } from "next/navigation";
import { LEAGUES, getLeagueById } from "@/lib/products";
import LeagueClient from "./LeagueClient";

export const instant = false;

export function generateStaticParams() {
  return LEAGUES.map((l) => ({ league: l.id }));
}

export default async function LeaguePage({
  params,
}: {
  params: Promise<{ league: string }>;
}) {
  const { league: leagueId } = await params;
  const league = getLeagueById(leagueId);
  if (!league) notFound();
  return <LeagueClient leagueId={leagueId} />;
}