// The "site spec": the AI, editor and publisher will all share this shape.
export type Section =
  | { type: "hero"; title: string; body: string }
  | { type: "cards"; title: string; items: string[] }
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
