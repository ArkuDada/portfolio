# Pada Cherdchoothai — Portfolio

Portfolio site for a Gameplay Programmer & Technical Designer. Recreation of [padaccth.com](https://www.padaccth.com/) as a self-hosted Next.js static site for GitHub Pages.

**Stack:** Next.js 15 (App Router, static export) · TypeScript · CSS Modules · zero runtime dependencies beyond React.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to ./out
```

## Deploying to GitHub Pages

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repo: **Settings → Pages → Source → GitHub Actions**.
3. Push — the included workflow (`.github/workflows/deploy.yml`) builds and deploys automatically.

The workflow sets `BASE_PATH=/<repo-name>` so the site works at `https://<user>.github.io/<repo-name>`. If you use a **custom domain** or a `<user>.github.io` root repo, delete the `BASE_PATH` env block from the workflow.

## Before launch

- `public/resume.pdf` is still a placeholder, so no page links to it. Replace it, then link it from `src/app/about/page.tsx`.

## Content lives in one place

All project text, links, colours and pictures are in [`src/data/projects.ts`](src/data/projects.ts). Adding a game = adding one object to that array; the home page, project page and static export pick it up.

Pictures go in `public/images/projects`, videos in `public/videos`. The home page also plays a short silent loop per game from `public/videos/clips/<slug>.mp4`.

Each game has its own scroll entrance in `src/app/motion.css`, picked by its slug. A new game needs one there too, or it just appears.

## Keeping it from looking generated

- Colour comes from each game's own art. The rest of the page is plain black on white.
- Real screenshots, tools and photos only. If there is no picture, leave it out; no placeholders or "coming soon".
- Write what you did in plain sentences. No tag pills, icon buttons or bold-title-plus-blurb lists.
- Motion comes from the games: real gameplay clips, the Anonymized rat, and entrances that copy how each game plays. No generic fade-ups.

## Reference docs

- [`PORTFOLIO_AUDIT.md`](PORTFOLIO_AUDIT.md) — recruiter-perspective review of the original Wix site
- [`IMPLEMENTATION_GUIDE.md`](IMPLEMENTATION_GUIDE.md) — original technical blueprint
- [`QUICK_REFERENCE.md`](QUICK_REFERENCE.md) — content inventory and launch checklist
