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
| 2 | Firebase auth + role-based routes | ✅ Done |
| 3 | Admin: cafes & owners | ⏳ Next |
| 4 | Cafe menus (student view + owner management) | 🟡 Student menu pages done (demo data); owner management pending |
| 5 | Cart | ✅ Done (single-cafe cart, saved in localStorage) |
| 6 | Razorpay payments + order tokens (Vercel functions) | — |
| 7 | Live order management | — |
| 8 | Security rules & polish | — |

## Ordering flow (demo data)

- `/cafes/:cafeId` is a cafe's menu page: banner, category tabs, dishes and a Back button.
- Clicking a dish opens a detail sheet with a quantity selector and an **Add to cart** button.
- The cart is global (navbar badge + slide-in drawer). It holds one cafe at a time and survives navigation and reloads.
- Checkout is a placeholder until Razorpay ships in Phase 6.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node.js 18+.

## Firebase setup (Phase 2)

1. **Create a project** at [console.firebase.google.com](https://console.firebase.google.com) (Analytics optional).
2. **Add a Web app** (Project settings → General → *Add app* → Web). Copy the SDK config values.
3. **Enable Email/Password sign-in**: Build → Authentication → Sign-in method → Email/Password → Enable.
4. **Create Firestore**: Build → Firestore Database → Create database (production mode, region e.g. `asia-south1`).
5. **Publish security rules**: Firestore → Rules → paste the contents of [`firestore.rules`](firestore.rules) → Publish.
   (Or with the Firebase CLI: `firebase deploy --only firestore:rules --project <project-id>`.)
6. **Environment variables**
   - Local: copy `.env.example` to `.env.local` and fill in the `VITE_FIREBASE_*` values, then restart `npm run dev`.
   - Vercel: Project → Settings → Environment Variables → add the same `VITE_FIREBASE_*` keys → **Redeploy**.

All six `VITE_FIREBASE_*` variables are required. If any are missing, the homepage still works,
the login pages list exactly which variables are missing, and the browser console logs the same.
(`measurementId` is only needed for Google Analytics, which NCBite doesn't use.)
Vite bakes these values in at build time, so **redeploy after changing them on Vercel**.

### Login troubleshooting

Every login/signup error shows a friendly message plus the Firebase error code.

| You see | Fix |
|---|---|
| "Firebase is not configured" + list of variables | Add the listed `VITE_FIREBASE_*` variables in Vercel (exact names, no quotes needed) and **Redeploy** |
| `auth/configuration-not-found` | Firebase Console → Authentication → **Get started**, then enable Email/Password |
| `auth/operation-not-allowed` | Authentication → Sign-in method → enable **Email/Password** |
| `auth/api-key-not-valid…` / `auth/invalid-api-key` | `VITE_FIREBASE_API_KEY` is wrong — copy it again from Project settings → Your apps |
| `permission-denied` | Publish the current `firestore.rules` (Firestore → Rules → Publish) |
| `not-found` / `failed-precondition` | Create the Firestore database (Firestore Database → Create database) |
| "Account not set up" after login | The account has no `users/{uid}` document (e.g. created in the Console). Sign up via the website instead |

### Roles

| Role | How it is created | Dashboard |
|---|---|---|
| Student | Public signup at `/signup` (always `student`) | `/student` |
| Cafe Owner | Admin changes an existing user's role to `owner` and sets `cafeId` | `/owner` |
| Admin | Set manually in the Firebase Console (never via the app) | `/admin` |

Profiles live in `users/{uid}`: `{ name, email, role, createdAt, cafeId? }`.
The Firestore rules guarantee that signup can only create a `student`, users can only edit their own
`name`, and only an admin can change `role` or `cafeId`.

**Create the first admin**
1. Sign up normally on the site.
2. Firebase Console → Firestore → `users` → your document → change `role` from `student` to `admin`.
3. Log out and back in — you'll land on `/admin`.

**Make a cafe owner (until the Phase 3 admin screen)**
The owner signs up as a student, then in Firestore set their `role` to `owner` and add a string
field `cafeId` (e.g. `dosa-junction`).

## Project structure

```
api/                  Vercel serverless functions (Razorpay, Phase 6)
public/               Static assets (favicon)
src/
  components/
    layout/           Navbar, Footer
    home/             Landing page sections
    ui/               Reusable UI: Button, Icon, Logo, SmartImage, SectionHeading
    auth/             AuthLayout, ProtectedRoute
    dashboard/        DashboardShell
  context/            AuthContext (user, profile, role, login/signup/logout)
  data/               Demo data (replaced by Firestore later)
  firebase/           Firebase initialisation from env variables
  pages/              Route pages: Home, auth/, student/, owner/, admin/
  utils/              Roles, auth error messages
  services/           Firestore helpers — Phase 3+
  App.jsx             Routes
  index.css           Tailwind + theme tokens (colors, fonts)
firestore.rules       Firestore security rules (role enforcement)
firebase.json         Firebase CLI config (rules deploy)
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
