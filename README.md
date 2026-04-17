# CEO Interactive To-Do

Interactive weekly to-do list with:
- Day-by-day task templates
- Add/remove custom tasks during the day
- Check-off progress tracking
- Local persistence in browser storage

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Push to GitHub

1. Create a new repository on GitHub.
2. Initialize and push:

```bash
git init
git add .
git commit -m "Create interactive CEO to-do app"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Host for Notion (recommended)

Notion embeds web URLs, so host this app and paste the hosted link in Notion `/embed`.

### Option A: Vercel (fastest)
- Import the GitHub repo in Vercel.
- Build command: `npm run build`
- Output directory: `dist`
- Deploy and copy the live URL into Notion.

### Option B: GitHub Pages
- Add a Pages deploy workflow or use a static hosting action.
- Deploy the `dist` output.
- Paste your GitHub Pages URL in Notion `/embed`.

## Cross-device sync (Supabase)

This app now supports cloud sync + login via magic link email.

### 1) Create Supabase project
- Create a project in [Supabase](https://supabase.com/).
- In project settings, copy:
  - `Project URL`
  - `anon public key`

### 2) Configure environment

Copy `.env.example` to `.env` and set:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

### 3) Create database table and RLS policies

Run the SQL in `supabase/setup.sql` inside Supabase SQL Editor.

### 4) Enable realtime on table
- Go to `Database` -> `Replication`
- Enable realtime for `public.planner_states`

### 5) Use app
- Run app and use `Cloud Sync` section to send a magic link.
- Sign in on each device using the same email.
- State syncs across devices and embedded Notion views.

## GitHub Pages deploy (Notion-ready URL)

This repo includes `.github/workflows/deploy-pages.yml`.

1. In GitHub repo settings, enable **Pages** with source: **GitHub Actions**.
2. Add repository secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Push to `main`; workflow deploys automatically.
4. Embed URL in Notion:
   - `https://kissmeh02.github.io/a-day-in-the-life-of-a-ceo/`

## Notes

- Local persistence still works as fallback.
- Cloud sync requires configured Supabase env variables.
