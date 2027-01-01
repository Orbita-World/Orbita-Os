import "./globals.css";
import Link from "next/link";
export const metadata = { title: "ORBITA", description: "Describe an idea. Shape it into a website." };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap" /></head>
      <body>
        <header className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4">
          <Link href="/" className="mr-auto flex items-center gap-2 text-xl font-extrabold">
            <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
              <ellipse cx="16" cy="16" rx="14" ry="7" fill="none" stroke="var(--orbit)" strokeWidth="2" transform="rotate(-30 16 16)" />
              <circle cx="16" cy="16" r="5" fill="currentColor" /><circle cx="28" cy="9" r="3" fill="var(--orbit)" />
            </svg>ORBITA
          </Link>
          <Link href="/builder">Builder</Link><Link href="/templates">Templates</Link><Link href="/pricing">Pricing</Link>
        </header>
        {children}
        <footer className="mx-auto flex max-w-6xl flex-wrap gap-5 px-5 py-8 text-[var(--muted)]"><Link href="/help">Help</Link><Link href="/about">About</Link>{["checkout","marketplace","login","register","dashboard","contact","privacy","terms"].map((p) => <Link key={p} href={`/${p}`} className="capitalize">{p}</Link>)}</footer>
      </body>
    </html>
  );
}
