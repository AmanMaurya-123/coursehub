# CourseHub

A complete course directory website: browse curated learning tracks, watch the lessons
(the videos are embedded from YouTube), and track your progress. Guests can learn without an
account; a free account syncs progress across devices and powers the “Continue learning”
shortcuts. All content is managed through a password-protected admin panel with a real
database — no code changes needed to add a course.

Built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS**, **Prisma** and **SQLite**.

---

## Features

**Public site**

- Home page with featured courses, categories, stats and a “how it works” section
- 102 curated courses spanning development, business, marketing, finance, communication,
  creative work, languages, health and everyday skills
- Course library with keyword search, category / level filters and sorting
- Course pages with an embedded YouTube player, lesson playlist, next/previous controls
- Free learner accounts: sign in / register pages, session across visits
- Per-course progress tracking (mark lessons complete)
  - Signed out: saved in the browser (`localStorage`)
  - Signed in: saved to the account and synced across devices
- “Continue learning” cards on the home page and a `/account` dashboard with progress stats
- Dark / light theme toggle
- Responsive, accessible layout; SEO metadata, JSON-LD, `sitemap.xml` and `robots.txt`

**Admin panel** (`/admin`)

- Admins sign in through the same `/login` page as learners and land on the dashboard
- Secure email + password login (HMAC-signed, `httpOnly` session cookie with a role claim;
  bcrypt password hashing)
- Dashboard with library stats and recent activity
- Create / edit / delete courses; publish or unpublish, feature on the home page
- Add lessons by pasting any YouTube link — the video ID is extracted and validated
- Reorder lessons, edit lesson details, delete lessons
- Create / rename / delete categories
- Change your name, email and password

---

## Quick start

> Requires **Node.js 18.18+** (tested on Node 24) and npm.

```bash
# 1. install dependencies
npm install

# 2. create the SQLite database and seed 102 courses / 189 lessons
npm run setup

# 3. start the dev server
npm run dev
```

Open:

- Website → <http://localhost:3000>
- Sign in → <http://localhost:3000/login>
- Create an account → <http://localhost:3000/register>
- Admin → <http://localhost:3000/admin> (opens the shared login page first)

### Signing in

Learners register at `/register` with a name, email and password (at least 8 characters).
Admins use the same `/login` form with their admin credentials — successful admin logins are
redirected to `/admin`, learner logins to the site or `/account`.

The first admin account is created by the seed script from your `.env` file:

```
Email:    admin@coursehub.dev
Password: admin123
```

**Change the password immediately** from `Admin → Settings` (or edit `.env` before running
`npm run setup`). After the account exists, changing `ADMIN_PASSWORD` in `.env` does not change
the stored password — use the Settings page for that.

### Useful scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Generate the Prisma client and build for production |
| `npm start` | Run the production build |
| `npm run setup` | Push the schema to SQLite and seed demo content |
| `npm run db:push` | Sync the Prisma schema with the database |
| `npm run db:seed` | Re-run the seed (safe to run again; it upserts) |

---

## Project structure

```
prisma/
  schema.prisma          Database models: AdminUser, User, Category, Course, Lesson, LessonProgress
  seed.ts                Demo categories + 102 courses with real YouTube lessons
src/
  app/
    (site)/              Public website (header + footer layout)
      page.tsx           Home (includes “Continue learning” when signed in)
      courses/page.tsx   Course library (search, filters, sort)
      courses/[slug]/    Course detail + video player
      categories/        All categories
      account/           Learner dashboard: stats, in-progress and completed courses
    (auth)/              Full-screen auth layout
      login/             Shared sign-in page (learners + admins)
      register/          Account registration
    admin/
      login/             Redirects to the shared `/login?next=/admin`
      (panel)/           Protected admin pages (dashboard, courses, categories, settings)
      actions.ts         Server actions (login/register/logout, admin CRUD, validation)
    progress-actions.ts  Server actions that persist lesson progress for signed-in learners
    layout.tsx           Root layout, fonts, theme bootstrap
    sitemap.ts, robots.ts
  components/            Header, footer, cards, player, auth + admin UI
  lib/                   Prisma client, auth/session helpers, progress queries, YouTube utils
```

---

## Learner accounts & progress

- Guests can watch and tick lessons; progress is stored in that browser only.
- Creating an account at `/register` saves progress in the database (`LessonProgress`) instead.
- When a guest later signs in, progress already saved in that browser for the course is imported
  once into the account (existing database progress wins).
- The course player shows whether progress is “saved in this browser” or “synced to your account”.
- `/account` lists in-progress and completed courses with completion percentages; the home page
  shows up to four “Continue learning” cards and links straight to the last lesson viewed.
- Account emails are unique across both learners and admins, so an admin email cannot be
  registered as a learner (and vice versa).

---

## Adding content

Everything can be done in the browser at `/admin`:

1. **Courses → New course** — title, summary, description, category, level, tags, visibility.
2. Open the course and **add lessons** — paste a YouTube URL (watch, share, shorts or embed
   links all work) or a bare video ID.
3. Drag the order with the ↑ / ↓ buttons. The first lesson becomes the course thumbnail.
4. Tick **Published** to show it on the site, **Featured** to place it on the home page.

### Bulk import

For large imports, edit `prisma/seed.ts` and run `npm run db:seed` — it upserts by slug, so it
will not duplicate existing courses and will not touch existing lessons.

---

## Customising the design

- **Colours** — CSS variables in `src/app/globals.css` (`--bg`, `--brand`, `--accent`, …).
  They are mapped to Tailwind classes in `tailwind.config.ts`.
- **Fonts** — `src/app/layout.tsx` uses `Inter` for text and `Fraunces` for display headings.
- **Brand name** — search for `CourseHub` in `src/components/` and `src/app/`.
- **Home page copy** — `src/app/(site)/page.tsx`.

---

## Deploying

### Vercel + a hosted Postgres (recommended)

SQLite works great locally, but serverless hosts do not keep a persistent disk. Use a free
Postgres database (Neon, Supabase, Vercel Postgres):

1. Change the Prisma datasource in `prisma/schema.prisma`:

   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```

2. Set these environment variables in Vercel (Project → Settings → Environment Variables):

   ```
   DATABASE_URL=postgresql://...          # your hosted Postgres connection string
   AUTH_SECRET=<long random string>       # node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ADMIN_EMAIL=you@example.com
   ADMIN_PASSWORD=<a strong password>
   ADMIN_NAME=Your Name
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   ```

3. Add a `postinstall` step so Prisma generates on deploy, or run `npx prisma generate` in
   the build command. Then create the tables and admin account once:

   ```bash
   npx prisma db push
   npx prisma db seed
   ```

4. Deploy. Remove `ADMIN_PASSWORD` from the environment afterwards if you like.

> Vercel’s default build runs `npm run build`, which already includes `prisma generate`.

### Any Node host / VPS

Run `npm run build`, then `npm start` behind a reverse proxy. Keep `prisma/dev.db` on a
persistent volume and back it up regularly, or point `DATABASE_URL` at Postgres/MySQL.

---

## Security checklist before going live

- [ ] Change the seeded admin password
- [ ] Set a strong, unique `AUTH_SECRET` — production refuses to start with a placeholder/short secret
      (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)
- [ ] Use a production database with backups (not a local SQLite file)
- [ ] Serve over HTTPS (the session cookie is marked `secure` in production automatically and HSTS is sent)
- [ ] Keep `/admin`, `/account`, `/login` and `/register` out of search engines
      (`robots.ts` + `X-Robots-Tag` headers)
- [ ] Leave `ALLOWED_DEV_ORIGINS` unset in production; it only relaxes the dev server
- [ ] Back up the database — it now holds learner accounts and progress, not just course content

Built-in protections: bcrypt password hashing, HMAC-signed `httpOnly` / `SameSite=Strict` session
cookies with a signed role claim, per-email + per-IP login rate limiting, constant-time login
checks, registration and progress actions gated by the session role, safe same-site redirect
validation, server-side auth on every admin action, length limits on all form input, strict
Content-Security-Policy and security headers (`next.config.ts`), and explicit allowed origins
for server actions.

### Cross-origin dev warning

If you open the dev server from another device on your LAN, Next.js may warn:
`Cross origin request detected from <ip> to /_next/*`. Add that hostname to `.env`:

```env
ALLOWED_DEV_ORIGINS="localhost,127.0.0.1,192.168.1.20"
```

and restart `npm run dev`. This setting is development-only and has no effect on production.


---

## Troubleshooting

**`npm install` blocked install scripts / `@prisma/client` error**

Newer npm versions block package install scripts by default. Approve the ones this project
needs, then regenerate:

```bash
npm install-scripts approve @prisma/client @prisma/engines esbuild prisma
npm rebuild
npx prisma generate
```

**`Error: @prisma/client did not initialize yet`**

Run `npx prisma generate` (also runs automatically in `npm run build`).

**Database is empty / no courses on the site**

Run `npm run db:push` then `npm run db:seed`.

**YouTube embed shows “Video unavailable”**

The video may be region-locked, private, or removed. Replace the lesson in the admin panel.

---

All videos are hosted on YouTube and belong to their original creators. This project only
organises and links to them.
