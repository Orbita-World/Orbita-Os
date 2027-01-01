"use client";
import { useState } from "react";
import SiteRenderer from "../components/SiteRenderer";
import { demoSite, kinds, type Kind } from "../lib/site";

const accents = { Indigo: "#2f35e8", Black: "#000000", Forest: "#14532d", Plum: "#6b1d5c" };

export default function Home() {
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [kind, setKind] = useState<Kind>("Clothing brand");
  const [accent, setAccent] = useState(accents.Indigo);
  const [phone, setPhone] = useState(false);
  const button = "rounded-full border border-[var(--line)] px-4 py-2 aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--bg)]";
  return (
    <main className="mx-auto max-w-6xl px-5 py-6">
      <div className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="14" ry="7" fill="none" stroke="var(--orbit)" strokeWidth="2" transform="rotate(-30 16 16)" />
          <circle cx="16" cy="16" r="5" fill="currentColor" /><circle cx="28" cy="9" r="3" fill="var(--orbit)" />
        </svg>
        ORBITA
      </div>
      <h1 className="mt-12 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-6xl">Describe an idea. Shape it into a website.</h1>
      <p className="mt-4 text-[var(--muted)]">Demo mode: this preview uses a fixed template. AI generation is not connected yet.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="space-y-4">
          <label className="block">Business name<input className="field" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="block">Business type
            <select className="field" value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
              {Object.keys(kinds).map((k) => <option key={k}>{k}</option>)}
            </select>
          </label>
          <label className="block">Describe your business<textarea className="field" rows={4} value={about} onChange={(e) => setAbout(e.target.value)} /></label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Colour">
            {Object.entries(accents).map(([label, c]) => <button key={c} className={button} aria-pressed={accent === c} onClick={() => setAccent(c)}>{label}</button>)}
          </div>
        </div>
        <div className="min-w-0">
          <div className="mb-3 flex gap-2">
            <button className={button} aria-pressed={!phone} onClick={() => setPhone(false)}>Full width</button>
            <button className={button} aria-pressed={phone} onClick={() => setPhone(true)}>Phone width</button>
          </div>
          <div className={`overflow-hidden rounded-2xl border border-[var(--line)] ${phone ? "mx-auto max-w-[375px]" : ""}`}>
            <SiteRenderer site={demoSite(name, kind, about, accent)} />
          </div>
        </div>
      </div>
    </main>
  );
}
