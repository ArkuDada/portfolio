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

## Before launch — replace the placeholders

| Placeholder | Replace with |
|---|---|
| `public/images/profile.svg` | Real profile photo (square, ≥240px, WebP/JPG) — update path in `src/app/page.tsx` |
| `public/images/projects/skew-it-up.svg` | Real Skew It Up screenshot (16:9, ~1200×675). Other projects use 800×450 JPGs taken from the old Wix site; swap in sharper captures when you have them |
| `public/resume.pdf` | Real resume PDF |
| `youtubeId` fields in `src/data/projects.ts` | Unlisted YouTube video IDs (upload gameplay videos as **Unlisted**, not Private — private videos cannot be embedded) |
| GitHub URL in `src/components/SocialLinks.tsx` | Your actual GitHub profile URL |

## Content lives in one place

All project data (titles, descriptions, roles, highlights, links, video IDs) is in [`src/data/projects.ts`](src/data/projects.ts). Adding a sixth project = adding one object to that array; the grid, detail page, and static export pick it up automatically.

## Reference docs

- [`PORTFOLIO_AUDIT.md`](PORTFOLIO_AUDIT.md) — recruiter-perspective review of the original Wix site
- [`IMPLEMENTATION_GUIDE.md`](IMPLEMENTATION_GUIDE.md) — original technical blueprint
- [`QUICK_REFERENCE.md`](QUICK_REFERENCE.md) — content inventory and launch checklist
