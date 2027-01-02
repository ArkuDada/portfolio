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

The workflow reads the site's address from **Settings → Pages**, so it works both at `https://<user>.github.io/<repo-name>` and on a custom domain. After changing the domain there, run the workflow again.

## Content lives in one place

All project text, links, colours and pictures are in [`src/data/projects.ts`](src/data/projects.ts). Adding a game = adding one object to that array; the home page, project page and static export pick it up.

Devlog pages are in [`src/data/devlog.tsx`](src/data/devlog.tsx). Adding one object there makes the page and links it from its game's page.

Short links such as `/itch` and `/itch/bumpboon` forward to itch.io. They are listed in [`src/data/itch.ts`](src/data/itch.ts); add a game's name there to give it one.

The résumé on the About page is `public/resume.pdf`; replace that file to update it.

Pictures go in `public/images/projects`, videos in `public/videos`. The home page also plays a short silent loop per game from `public/videos/clips/<slug>.mp4`.

Each game has its own scroll entrance in `src/app/motion.css`, picked by its slug. A new game needs one there too, or it just appears.
