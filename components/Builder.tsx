"use client";
import { useState } from "react";
import AiPanel from "./AiPanel";
import SiteRenderer from "./SiteRenderer";
import { accents, demoSite, kinds, type Kind, type Site } from "../lib/site";


export default function Builder(p: { kind: Kind; accent: string; about: string }) {
  const [history, setHistory] = useState<Site[]>([]);
  const [name, setName] = useState("");
  const [about, setAbout] = useState(p.about);
  const [kind, setKind] = useState<Kind>(p.kind);
  const [accent, setAccent] = useState(p.accent);
  const [phone, setPhone] = useState(false);
  const button = "rounded-full border border-[var(--line)] px-4 py-2 aria-pressed:bg-[var(--ink)] aria-pressed:text-[var(--bg)]";
  return (
    <main className="mx-auto max-w-6xl px-5 py-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Website builder</h1>
      <p className="mt-4 text-[var(--muted)]">The preview is a fixed template until you tap Generate with AI. Do not enter private information.</p>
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
          <AiPanel about={about} setAbout={setAbout} history={history} setHistory={setHistory} />
        </div>
        <div className="min-w-0">
          <div className="mb-3 flex gap-2">
            <button className={button} aria-pressed={!phone} onClick={() => setPhone(false)}>Full width</button>
            <button className={button} aria-pressed={phone} onClick={() => setPhone(true)}>Phone width</button>
          </div>
          <div className={`overflow-hidden rounded-2xl border border-[var(--line)] ${phone ? "mx-auto max-w-[375px]" : ""}`}>
            <SiteRenderer site={history.at(-1) ?? demoSite(name, kind, about, accent)} />
          </div>
        </div>
      </div>
    </main>
  );
}
