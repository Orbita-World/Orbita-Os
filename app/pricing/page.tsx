const plans = [
  ["Free", "Demo preview works now", "Basic templates, basic editing and preview"],
  ["Pro", "Not available yet", "More generations, premium templates, advanced editing"],
  ["Business", "Not available yet", "Higher limits, analytics, priority support"],
];
export default function Pricing() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-6">
      <h1 className="text-3xl font-extrabold">Pricing</h1>
      <ul className="mt-6 divide-y divide-[var(--line)]">
        {plans.map(([name, status, body]) => (
          <li key={name} className="py-5"><h2 className="text-xl font-semibold">{name}</h2><p>{body}</p><p className="text-[var(--muted)]">{status}</p></li>
        ))}
      </ul>
    </main>
  );
}
