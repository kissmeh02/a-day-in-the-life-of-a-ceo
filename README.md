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

## Notes

- Data is stored in `localStorage` per browser.
- If you want cross-device sync, add a backend (Supabase/Firebase/Notion API) next.
