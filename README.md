# Tari-ere J.K Gita for Ekeremor Constituency 1 — Campaign Site

Campaign website for **Barr. Tari-ere Joyce Gita** (APC), candidate for the
**Bayelsa State House of Assembly, Ekeremor Constituency 1** — election day
**Saturday, 6 February 2027**.

## Stack

Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS v4 · Node 22 · pnpm

## Commands

```bash
pnpm install     # once
pnpm dev         # local dev at http://localhost:3000
pnpm build       # static export → /out
pnpm preview     # serve the built /out folder
```

## Where things live

- **All strategy, brand, copy, and design decisions:** [docs/](docs/README.md) — read this first
- Campaign facts shown in the UI (names, contacts, socials): `lib/campaign.ts`
- Agenda content: `lib/content/agenda.ts`
- Brand tokens (colors, fonts): `app/globals.css` (`@theme`) — spec in `docs/07-design-system.md`
- Custom icon set: `components/icons.tsx`

## Rules that outrank everything

1. Facts marked `[CONFIRM]` in `/docs` and code comments must be verified before launch.
2. Real photography only — no stock, no AI-generated people (docs/04).
3. Run the anti-generic checklist in docs/07 before merging any design change.
4. Test on throttled 3G / a budget Android before every deploy (docs/06 budget).

## Deploy

Netlify: build `pnpm build`, publish `out/`, Node 22. Forms (`tell-tariere`)
activate automatically on Netlify (docs/10).
