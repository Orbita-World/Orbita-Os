const faq = [
  ["Is this using AI?", "Yes, after you add an AI key and tap Generate with AI. Before that it is a fixed template."],
  ["Is my work saved?", "No. Refreshing the page clears it. Saving arrives with accounts."],
  ["Can I publish or pay?", "Not yet. Publishing and payments are still to be built."],
];
export default function Help() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-6">
      <h1 className="text-3xl font-extrabold">Help</h1>
      {faq.map(([q, a]) => <details key={q} className="border-b border-[var(--line)] py-4"><summary className="font-semibold">{q}</summary><p className="mt-2">{a}</p></details>)}
    </main>
  );
}
