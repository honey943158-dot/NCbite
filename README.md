# NCBite – The Campus Food Network

> Your Campus. Your Cafes. One Bite.

A multi-cafe food ordering platform for our university. Students pick a cafe, browse its menu,
pay online and receive a unique order token. Cafe owners manage their own orders, and an admin
manages cafes and owners.

**Stack:** React + Vite · Tailwind CSS v4 · Firebase (Auth, Firestore, Storage) · Razorpay · Vercel

## Status

| Phase | Scope | Status |
|---|---|---|
| 1 | Project setup + landing page (demo data) | ✅ Done |
| 2 | Firebase auth + role-based routes | ⏳ Next |
| 3 | Admin: cafes & owners | — |
| 4 | Cafe menus (student view + owner management) | — |
| 5 | Cart | — |
| 6 | Razorpay payments + order tokens (Vercel functions) | — |
| 7 | Live order management | — |
| 8 | Security rules & polish | — |

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node.js 18+.

## Project structure

```
api/                  Vercel serverless functions (Razorpay, Phase 6)
public/               Static assets (favicon)
src/
  components/
    layout/           Navbar, Footer
    home/             Landing page sections
    ui/               Reusable UI: Button, Icon, Logo, SmartImage, SectionHeading
  context/            React context (auth, cart) — Phase 2+
  data/               Demo data (replaced by Firestore later)
  firebase/           Firebase config — Phase 2
  pages/              Route-level pages
  services/           Firestore helpers — Phase 3+
  App.jsx             Routes
  index.css           Tailwind + theme tokens (colors, fonts)
vercel.json           Vercel build + SPA routing
.env.example          Environment variable template (no real keys)
```

## Deploying to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and import this GitHub repository.
2. Vercel detects **Vite** automatically (build: `npm run build`, output: `dist`).
3. Click **Deploy**. Every push to `main` redeploys automatically; other branches get preview URLs.

`vercel.json` rewrites all non-`/api` routes to `index.html`, so refreshing any page works.

## Environment variables

Copy `.env.example` to `.env.local` for local development. **Never commit real keys.**
In Vercel, add variables under *Project → Settings → Environment Variables*.
Server secrets (Razorpay secret, Firebase service account) must never use the `VITE_` prefix.
