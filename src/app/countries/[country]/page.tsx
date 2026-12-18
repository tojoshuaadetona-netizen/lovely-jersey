import { COUNTRIES } from "@/lib/products";
import CountryClient from "./CountryClient";

export const instant = false;

export function generateStaticParams() {
  return COUNTRIES.map((c) => ({ country: c.toLowerCase() }));
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  return <CountryClient countrySlug={country} />;
}