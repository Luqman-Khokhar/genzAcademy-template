# GenZ Academy — website

Public website, diploma verification portal and admin panel for GenZ Academy, Your City.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · MongoDB (Mongoose) · Redux Toolkit · Zod · jose (JWT sessions) · ExcelJS · pdf-lib

## Live demo

- Website: https://genzacademy-template.vercel.app
- Admin panel: https://genzacademy-template.vercel.app/admin/login (sign-in is pre-filled, just press **Sign in**)

## Screenshots

![Home](docs/screenshots/home.webp)

| Courses | Course detail |
| --- | --- |
| ![Courses](docs/screenshots/courses.webp) | ![Course detail](docs/screenshots/course-detail.webp) |
| **Diploma portal** | **Admin sign in (demo mode)** |
| ![Diploma portal](docs/screenshots/diploma.webp) | ![Admin sign in](docs/screenshots/admin-login.webp) |
| **Admin courses** | **Admin diploma import** |
| ![Admin courses](docs/screenshots/admin-courses.webp) | ![Diploma import](docs/screenshots/admin-diplomas.webp) |

<img src="docs/screenshots/mobile-home.webp" alt="Mobile home" width="240">

## Features

- **Home** — hero, highlights, filterable course preview, about, auto-advancing facilities tour, live diploma lookup, location and contact.
- **Courses** — search, category filter with counts, pagination; one page per course (outline, audience, FAQ, fee card, related courses).
- **Diploma portal** (`/diploma?id=…`) — look up by registration number, preview the real diploma artwork with QR code, copy verify link, print, download PDF.
- **Admin** (`/admin`) — sign in, Excel bulk import with row-level validation and preview, single PDF upload, course CRUD with live/hidden toggle, password change.

## Getting started

Requirements: Node.js 22+, MongoDB running locally (or a connection string).

```bash
npm install
npm run seed     # courses, two sample diplomas, first admin account
npm run dev      # http://localhost:3000
```

`npm run seed` prints a generated admin password when `ADMIN_PASSWORD` is not set. Change it in **Admin → Settings**.

### Environment

Copy `env.example` to `.env.local` (git-ignored):

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `MONGODB_URI` | prod | `mongodb://127.0.0.1:27017/genz_academy` | Database |
| `SESSION_SECRET` | prod | temporary per-process secret in dev | Signs admin session cookies (32+ chars) |
| `NEXT_PUBLIC_SITE_URL` | prod | `http://localhost:3000` | Base URL in diploma QR codes and verify links |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET` | for PDF uploads | — | Cloudflare R2 bucket for diploma PDFs |
| `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | seed only | `Administrator`, `admin@example.com`, generated | First admin account |

Generate a secret: `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`

## Demo mode

For a public test site, set `DEMO_MODE=true` with `ADMIN_EMAIL` and `ADMIN_PASSWORD`, then run `npm run seed`. The sign-in form is pre-filled and the password cannot be changed. Anyone can read that password, so use a throwaway one and a separate database.

Visitors can edit demo data. Restore it with `npm run seed -- --reset`.

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no emit |
| `npm run seed` | Idempotent seed (skips records that exist) |

## Project structure

```
src/
  app/
    (site)/            public pages: home, courses, courses/[slug], diploma
    admin/login/       sign-in page
    admin/(panel)/     authenticated admin: diplomas, courses, settings
    api/               diploma lookup, diploma PDF, Excel template
    globals.css        design tokens (@theme), components, motion
  components/
    layout/            header, footer, brand
    home/              home page sections
    courses/           course card, catalogue, filters
    course-detail/     hero, outline, FAQ, enroll card…
    diploma/           certificate artwork, portal, result
    admin/             sidebar, import, PDF upload, courses manager, modal…
    ui/                icon set, toaster, pagination, breadcrumb, copy button
  hooks/               useDiplomaLookup
  lib/
    actions/           server actions (auth, courses, diplomas)
    auth/              JWT session helpers
    data/              cached queries ('use cache' + cacheTag) and DTO mappers
    diplomas/          certificate layout, Excel parsing, PDF rendering, R2 storage
    models/            Mongoose models (soft delete via deletedAt)
    validation/        Zod schemas
  store/               Redux Toolkit UI store (toasts, sidebar)
  proxy.ts             optimistic admin route guard
scripts/seed.ts
```

### Cloudflare R2 setup

Diploma PDFs upload from the browser straight to a private R2 bucket via a 5-minute signed URL, then the server verifies size and PDF signature before saving the record. Downloads stream through `/api/diplomas/[regNo]/pdf`; the bucket is never public.

1. R2 → Manage API tokens → create a token with **Object Read & Write** on the bucket. Copy the Access Key ID and Secret.
2. Bucket → Settings → CORS policy:

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://your-domain.com"],
    "AllowedMethods": ["PUT"],
    "AllowedHeaders": ["Content-Type"],
    "MaxAgeSeconds": 3600
  }
]
```

## Notes

- Public course data is cached with `'use cache'` and the `courses` tag; admin mutations call `updateTag` so changes show immediately.
- Every server action re-checks the session; `proxy.ts` only gates on cookie presence.
- Records are soft-deleted (`deletedAt`); every query excludes them.
- The diploma artwork (`public/diploma/template.jpg`) and its text positions (`src/lib/diplomas/certificate.ts`) are shared by the on-screen SVG and the generated PDF, so both match.
- Values in `[BRACKETS]` (batch dates, stats, timings, some fees and durations) are placeholders from the design — update them in `src/lib/site.ts` or via the admin panel.
