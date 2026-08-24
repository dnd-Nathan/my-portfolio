# my-portfolio

React Router portfolio site for CCS112 Lab Activity 3.

## Run locally

```
npm install
npm run dev
```

## What to personalize

- `src/pages/About.jsx` — your real bio/skills/education
- `src/pages/Contact.jsx` — your real email/GitHub link
- `src/data/projects.js` — swap in your own project links (currently 6 of your
  real coursework projects: grocery checkout, lexical analyzer, student
  directory, loan management CRUD, and your two game concepts)

## Deploy to Vercel

1. `git init && git add . && git commit -m "initial commit"`
2. Create a repo on GitHub and push: `git remote add origin <your-repo-url>`
   then `git push -u origin main`
3. Go to vercel.com -> sign in with GitHub -> Add New Project -> import the repo
4. Vercel auto-detects Vite (Build: `npm run build`, Output: `dist`) -> Deploy
5. Open the live URL, click every navbar link, then type a nested URL
   directly (e.g. your-site.vercel.app/projects) and refresh
6. vercel.json is already included, so the refresh/direct-visit rewrite
   should work on the first deploy -- no extra step needed
