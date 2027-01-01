import Builder from "../../components/Builder";
import { accents, kinds, type Kind } from "../../lib/site";

export default async function Page({ searchParams }: { searchParams: Promise<{ kind?: string; accent?: string; about?: string }> }) {
  const q = await searchParams;
  const kind = q.kind && Object.hasOwn(kinds, q.kind) ? (q.kind as Kind) : "Clothing brand";
  const accent = Object.values(accents).find((c) => c === q.accent) ?? accents.Indigo;
  return <Builder key={`${kind}${accent}${q.about}`} kind={kind} accent={accent} about={typeof q.about === "string" ? q.about : ""} />;
}
