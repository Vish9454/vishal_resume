# Vishal Singh — Resume & Portfolio

Clean, modern React + Vite + TypeScript portfolio and resume application consolidating everything from:
- **`Vish9454/resume`** (`vish9454.github.io/resume/`) — hero banner, portrait, company tabs, certifications, athletics & tools
- **Latest PDF resume** (`public/assets/aistudio/Vishal_Singh_latest_6536cb28.pdf`) — Citi Bank GLRS, Publicis Sapient (RBC), Bank of America UMR, ConnectWise, Algoworks, and Ameyo experience

## Highlights

- Full-bleed hero with your original `hero-area.jpg`, script greeting, and clean **LinkedIn / GitHub / Email** links (fixed `mailto:` without test text)
- Compact circular portrait (`vishal.jpg`) aligned beside your **Hello All!** bio and contact details (no DOB, sex, or street address exposed)
- Interactive tabbed **Experience** slider with prev/next arrows and crisp inline SVG logos for all 6 companies (Citi Bank, Publicis Sapient, Bank of America, ConnectWise, Algoworks, Ameyo)
- Complete categorized **Technical Skills** matrix (6 groups closing the ATS keyword gap)
- Merged **Education** (B.Tech & combined Class X & XII, no percentages) and verified **Certifications** (all 6 credentials from PDF + GitHub)
- Built-in **Sync & Export** drawer:
  - Copy or download a standalone, zero-dependency **`index.html`** for `Vish9454/resume` (reusing its existing `assets/img/` paths)
  - Print a clean **2-page ATS-friendly PDF**
  - Review the full **Sync Changelog**

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── index.html                     # Entry HTML with SEO & OpenGraph metadata
├── public/assets/                 # Local portrait, hero banner & reference PDF
├── src/
│   ├── App.tsx                    # Main responsive portfolio layout
│   ├── index.css                  # Tailwind v4 theme + 2-page @media print rules
│   ├── main.tsx                   # React entry point
│   ├── components/
│   │   ├── CompanyLogo.tsx        # Inline SVG brand logos for all 6 companies
│   │   ├── PrintableResume.tsx    # ATS-friendly 2-page print layout
│   │   └── SyncExportModal.tsx    # GitHub index.html export, PDF print & changelog
│   ├── data/
│   │   └── resumeData.ts          # Single source of truth for all resume content
│   └── utils/
│       └── generateGitHubHtml.ts  # Standalone single-file HTML generator
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev      # Starts dev server on port 3000
npm run lint     # TypeScript type-check
npm run build    # Production build into dist/
```

## Deploying to GitHub Pages

- **This repo (`Vish9454/vishal_resume`):** Enable **Settings → Pages → Source: GitHub Actions**. The included `.github/workflows/deploy.yml` builds with `--base=/vishal_resume/` and deploys automatically on every push to `main`.
- **Legacy static repo (`Vish9454/resume`):** Open **Sync & Export → GitHub index.html**, copy the generated HTML, and replace `index.html` on `master`.
