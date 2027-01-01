import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-16">
      <h1 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-6xl">Describe an idea. Shape it into a website.</h1>
      <form action="/builder" className="mt-8 max-w-2xl">
        <label>What is your website for?<textarea className="field" name="about" rows={3} maxLength={500} required /></label>
        <button className="mt-3 rounded-full bg-[var(--orbit)] px-6 py-3 font-semibold text-[var(--bg)]">Preview my idea</button>
      </form>
      <p className="mt-4 text-[var(--muted)]">Next, tap Generate with AI in the builder.</p>
      <p className="mt-10"><Link className="underline" href="/templates">Or start from a template</Link></p>
    </main>
  );
}
