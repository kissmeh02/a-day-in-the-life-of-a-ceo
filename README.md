# CEO Interactive To-Do

A premium weekly CEO planner with:
- full daily templates (training + recovery weeks)
- add/remove custom tasks during the day
- progress tracking, water tracking, top-3 priorities
- local backup export/import
- optional cloud sync across devices via Supabase

---

## Live URL

GitHub Pages URL:
- [https://kissmeh02.github.io/a-day-in-the-life-of-a-ceo/](https://kissmeh02.github.io/a-day-in-the-life-of-a-ceo/)

Use this URL directly on phone or embed in Notion.

---

## Local Development

### Requirements
- Node.js 20+
- npm

### Run locally

```bash
npm install
npm run dev
```

### Build locally

```bash
npm run lint
npm run build
npm run preview
```

---

## Environment Setup

Copy `.env.example` to `.env`:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Notes:
- `.env` is intentionally git-ignored.
- `.env.example` stays in git as a template.
- App still works without Supabase (local-only mode).

---

## Supabase Sync Setup (Cross-Device)

Use this to sync state across phone, desktop, and Notion embed.

### 1) Create Supabase project
- Create a project at [supabase.com](https://supabase.com/).
- Copy `Project URL` and `anon public key`.

### 2) Create table + policies
- Open Supabase SQL Editor.
- Run `supabase/setup.sql`.

This creates:
- `public.planner_states`
- RLS policies so users only access their own row
- realtime publication for this table

### 3) Enable app auth flow
- In app Cloud Sync section, enter email and request magic link.
- Open link on each device and sign in with the same email.

### 4) Confirm sync works
- Check a task on device A.
- Open app on device B (same email).
- State should sync automatically.

---

## GitHub Pages Deployment

This repo has a ready workflow:
- `.github/workflows/deploy-pages.yml`

### One-time GitHub setup
1. Repo Settings -> Pages -> Source: **GitHub Actions**
2. Repo Settings -> Secrets and variables -> Actions -> add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Push to `main` (or run workflow manually)

Workflow will:
- install deps
- build with Pages base path
- deploy to GitHub Pages

---

## Notion Embed Setup

In Notion:
1. Type `/embed`
2. Paste:
   - `https://kissmeh02.github.io/a-day-in-the-life-of-a-ceo/`
3. Resize block as needed

Tips:
- Works even if your computer is off (hosted on GitHub Pages).
- For synced state, sign in inside the embedded app with same email.

---

## Backup and Restore

In Cloud Sync card:
- `Export Backup` downloads JSON snapshot
- `Import Backup` restores from JSON

Use backup before major changes or if you switch accounts/devices.

---

## Troubleshooting

### App shows Local only
- Missing Supabase env vars in deployed environment.
- Add the two secrets in GitHub and redeploy.

### Sync error in app
- Check Supabase URL/key values.
- Ensure `supabase/setup.sql` has been run.
- Confirm RLS policies exist.

### Notion embed loads but no sync
- Sign in from inside the embed.
- Confirm same email account across devices.

### Deployment fails
- Verify GitHub Action secrets are present.
- Check latest workflow run logs in Actions tab.

---

## Security Notes

- Never commit `.env`.
- `anon` key is safe for frontend usage, but still keep it in environment variables.
- RLS policies protect user data by `auth.uid() = user_id`.

---

## Project Structure

- `src/App.jsx` - main planner UI + sync logic
- `src/lib/supabase.js` - Supabase client setup
- `supabase/setup.sql` - DB and RLS setup
- `.github/workflows/deploy-pages.yml` - auto deploy workflow
- `.env.example` - env template
