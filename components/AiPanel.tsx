"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import type { Site } from "../lib/site";

type Props = { about: string; setAbout: (v: string) => void; history: Site[]; setHistory: (h: Site[]) => void };

export default function AiPanel({ about, setAbout, history, setHistory }: Props) {
  const [change, setChange] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const site = history.at(-1);
  const main = "rounded-full bg-[var(--orbit)] px-5 py-3 font-semibold text-[var(--bg)] disabled:opacity-50";
  const alt = "rounded-full border border-[var(--line)] px-5 py-3 disabled:opacity-50";

  async function run(prompt: string, current?: Site) {
    setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt, site: current }) });
      const data = await r.json();
      if (r.ok) { setHistory([...history, data.site]); setChange(""); } else setMsg(data.error);
    } catch { setMsg("Could not reach the server."); }
    setBusy(false);
  }
  function speak() {
    const Rec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!Rec) return setMsg("Voice input is not supported in this browser.");
    const rec = new Rec();
    rec.onresult = (e: any) => setAbout(`${about} ${e.results[0][0].transcript}`.trim());
    rec.onerror = () => setMsg("Could not hear you. Allow the microphone and try again.");
    rec.start();
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button className={main} disabled={busy || !about.trim()} onClick={() => run(about)}>{busy ? "Working…" : "Generate with AI"}</button>
        <button className={alt} onClick={speak}>Speak</button>
      </div>
      {site && <>
        <label className="block">What should change?<input className="field" value={change} onChange={(e) => setChange(e.target.value)} /></label>
        <div className="flex flex-wrap gap-2">
          <button className={main} disabled={busy || !change.trim()} onClick={() => run(change, site)}>Apply change</button>
          <button className={alt} disabled={busy} onClick={() => setHistory(history.slice(0, -1))}>Undo</button>
        </div>
      </>}
      <p role="status">{msg}</p>
    </div>
  );
}
