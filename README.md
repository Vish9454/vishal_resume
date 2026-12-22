# Vishal Singh — Portfolio & Resume

Modern React + Vite + TypeScript portfolio and resume consolidating `Vish9454/resume` and the latest PDF resume into a single clean, responsive site with local company logos and a print-ready 2-page ATS PDF view.

## Sections (Ordered by Priority)

1. **Hero Banner** — Full-bleed backdrop (`hero-area.jpg`), script greeting, LinkedIn / GitHub / Email links
2. **About / Hello All!** — Full-height portrait (`vishal.jpg`), summary bio, and contact profile table
3. **Experience** — Interactive tabbed company slider with prev/next arrows and local official logos (Citi Bank, Publicis Sapient, Bank of America, ConnectWise, Algoworks, Ameyo)
4. **Technical Skills** — Symmetric 3×2 categorized grid covering all backend, big data, cloud, database, and observability tools
5. **Certifications** — Priority-ordered 2×3 grid linking directly to verified credentials (IBM ML, Deep Learning, Pandas, Skillsoft Python, HackerRank Python & Problem Solving)
6. **Education & Interests** — Balanced two-column row with Education timeline (B.Tech & merged Class X/XII) beside Areas of Focus & Cocurricular Activities

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── index.html                     # Entry HTML with SEO & OpenGraph metadata
├── public/assets/
│   ├── hero-area.jpg              # Hero background banner
│   ├── vishal.jpg                 # Profile portrait
│   ├── logos/                     # Local official company logos (zero external URLs)
│   └── aistudio/                  # Reference PDF resume
├── src/
│   ├── App.tsx                    # Main responsive portfolio layout
│   ├── index.css                  # Tailwind v4 theme + 2-page @media print rules
│   ├── main.tsx                   # React entry point
│   ├── components/
│   │   ├── CompanyLogo.tsx        # Local logo renderer for all 6 companies
│   │   └── PrintableResume.tsx    # Clean 2-page ATS-friendly print layout
│   └── data/
│       └── resumeData.ts          # Single source of truth for all resume content
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
npm install --legacy-peer-deps
npm run dev      # Dev server on port 3000
npm run lint     # TypeScript type-check
npm run build    # Production build into dist/
```

## Deployment

Pushes to `main` automatically build with `--base=/vishal_resume/` and deploy to GitHub Pages via `.github/workflows/deploy.yml` when **Settings → Pages → Source** is set to **GitHub Actions**.
