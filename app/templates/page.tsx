import Link from "next/link";
import { accents, kinds } from "../../lib/site";

export default function Templates() {
  const colours = Object.values(accents);
  return (
    <main className="mx-auto max-w-6xl px-5 py-6">
      <h1 className="text-3xl font-extrabold">Templates</h1>
      <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(kinds).map(([kind, items], i) => {
          const accent = colours[i % colours.length];
          return (
            <li key={kind}>
              <Link href={{ pathname: "/builder", query: { kind, accent } }} className="block overflow-hidden rounded-2xl border border-[var(--line)]">
                <div className="px-5 py-10 text-2xl font-extrabold text-white" style={{ background: accent }}>{kind}</div>
                <p className="px-5 py-3 text-[var(--muted)]">{items.join(", ")}</p>
                <p className="px-5 pb-4 font-semibold">Use this template</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
