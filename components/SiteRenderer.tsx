import type { Site } from "../lib/site";
export default function SiteRenderer({ site }: { site: Site }) {
  return (
    <div className="bg-white text-neutral-900 break-words">
      <header className="flex justify-between gap-4 px-6 py-4 border-b border-neutral-200">
        <strong>{site.name}</strong><a href="#contact">Contact</a>
      </header>
      {site.sections.map((s) => (
        <section key={s.type} id={s.type} className={s.type === "hero" ? "px-6 py-16 text-white" : "px-6 py-10"}
          style={s.type === "hero" ? { background: site.accent } : undefined}>
          <h2 className={s.type === "hero" ? "text-4xl font-extrabold" : "text-2xl font-semibold"}>{s.title}</h2>
          {s.type === "cards"
            ? <ul className="mt-4 divide-y divide-neutral-200">{s.items.map((i) => <li key={i} className="py-3">{i}</li>)}</ul>
            : <p className="mt-3 max-w-prose">{s.body}</p>}
        </section>
      ))}
    </div>
  );
}
