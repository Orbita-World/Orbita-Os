// The "site spec": the AI, editor and publisher will all share this shape.
export type Section =
  | { type: "hero"; title: string; body: string }
  | { type: "cards"; title: string; items: string[] }
  | { type: "text"; title: string; body: string }
  | { type: "contact"; title: string; body: string };
export type Site = { name: string; accent: string; sections: Section[] };

export const kinds = {
  "Clothing brand": ["New arrivals", "Everyday essentials", "Limited pieces"],
  Restaurant: ["Our menu", "Private dining", "Find a table"],
  Photography: ["Weddings", "Portraits", "Events"],
  Education: ["Courses", "Admissions", "Campus life"],
  "Tech startup": ["Product", "How it works", "Our team"],
};
export type Kind = keyof typeof kinds;

// Demo mode: a fixed template, NOT artificial intelligence.
export function demoSite(name: string, kind: Kind, about: string, accent: string): Site {
  const n = name.trim() || "Your brand";
  return { name: n, accent, sections: [
    { type: "hero", title: n, body: about.trim() || "Your description appears here." },
    { type: "cards", title: "Explore", items: kinds[kind] },
    { type: "contact", title: "Get in touch", body: "Add your email, phone and address here." },
  ] };
}

export const accents = { Indigo: "#2f35e8", Black: "#000000", Forest: "#14532d", Plum: "#6b1d5c" };

// Never trust AI or browser data without checking its shape.
export function parseSite(x: any): Site | null {
  const str = (v: unknown) => typeof v === "string" && v.length <= 2000;
  if (!x || !str(x.name) || !/^#[0-9a-f]{6}$/i.test(x.accent) || !Array.isArray(x.sections) || x.sections.length > 12) return null;
  const ok = x.sections.every((s: any) => s && str(s.title) && (s.type === "cards"
    ? Array.isArray(s.items) && s.items.every(str)
    : ["hero", "text", "contact"].includes(s.type) && str(s.body)));
  return ok ? (x as Site) : null;
}
