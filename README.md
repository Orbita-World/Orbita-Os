# ORBITA

## Architecture (Stage 1)
Browser → Next.js (pages and server routes) → Supabase (database, login, files) and OpenAI (server only).

**Key decision:** AI will produce a checked "site spec" (pages → sections → content), not raw code. One renderer serves preview, editor and published sites. This is safer, cheaper and easy to edit. It covers business, store, blog and portfolio sites; it does not generate working social networks or custom web apps.

**Publishing:** free sites at `/s/your-name` first. `name.yourdomain.com` and custom domains need extra setup (and you must own a domain for subdomains).

## Folders (planned; Stage 2 has app, components, lib)
    app/         home, templates, pricing, login, dashboard, editor/[id], s/[slug],
                 marketplace, checkout/[id], admin, help, about, contact, legal, api
    components/  shared interface and site renderer
    lib/         site spec, supabase, ai, payments
    supabase/migrations/  database

## Database
profiles, admin_roles → websites → pages → components; analytics_events per website.
templates, products → orders → payments; subscriptions and ai_usage per user.
Rules: people see only their own rows; prices come from the database; only server code run by an admin can change payment status; each transaction reference is unique.

## Payments
pending → awaiting verification → verified or rejected; verified → refunded.
An admin checks the real merchant account statement, never a screenshot. Off by default. No UPI PIN or OTP is ever asked for.

## Stages
1 Plan (done) · 2 Interface (started) · 3 Login and database · 4 AI generator · 5 Editor
6 Publishing · 7 Marketplace · 8 QR checkout · 9 Admin · 10 Testing and launch

## Costs
- GitHub and Codespaces: free within monthly limits
- Supabase: free tier to start
- Vercel Hobby: free but **non-commercial only**. Before selling, move to Pro ($20/month) or a host whose free tier allows business use.
- OpenAI: paid per use. Estimate comes before it is switched on.
- Domain: optional, paid yearly

## Run it from an Android phone (Chrome)
1. Create a free account at github.com, then a new repository named `orbita` (tick "Add a README").
2. Add file → Upload files → choose `orbita.zip` (don't unzip it) → Commit changes.
3. Code → Codespaces → Create codespace. Wait for it to load.
4. In the Terminal at the bottom (menu ☰ → Terminal → New Terminal), paste:

       unzip -o orbita.zip && rm orbita.zip && git add -A && git commit -m "Add ORBITA" && git push

5. At vercel.com, sign in with GitHub → Add New → Project → import `orbita` → Deploy.

Troubleshooting: if a step fails, copy the red error text and send it back.
