# Personal Developer Portfolio

React + Vite + Tailwind CSS single page application, deployed on GitHub Pages.

## Features
- Responsive navbar with mobile menu toggle
- Persistent dark / light mode (useState + useEffect + localStorage)
- Project category filter + live search (useState, useMemo) and details modal
- Controlled contact form with validation
- Multi-page routing with react-router-dom (HashRouter, GitHub Pages safe)
- Live GitHub repositories (fetch, async/await, try/catch, loading and error states)

## Edit your info
Everything personal is in `src/data/profile.js`: name, bio, skills, projects, links, and `github` username.

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Push to `main` on a public repo. In the repo go to **Settings → Pages → Source: GitHub Actions**.
The workflow in `.github/workflows/deploy.yml` builds and publishes the site at
`https://<username>.github.io/<repo-name>/`.
