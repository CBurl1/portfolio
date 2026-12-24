# Collin Burleigh's software engineering portfolio

Source for [collinburleigh.com](https://www.collinburleigh.com), a portfolio focused on Python backend and full-stack software. The site includes selected projects, experience, and a [one-page résumé](https://www.collinburleigh.com/resume).

## Featured work

| Project | What I built | Stack |
| --- | --- | --- |
| [Sentinel Insulation](https://sentinelinsulation.com/) | A custom quote tool that grew into a mobile-friendly field operations app for scheduling, installer work tickets, materials, supplier comparison, and job financials. I also rebuilt the WordPress site and manage its SEO. | Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Vercel, WordPress |
| [M2 InstaCount](https://m2instacount.com/) | Barcode counts, receiving, discrepancy review, and scanner-based Veeqo picking for a Magento business. A roughly 4,500-SKU year-end count took 22 hours, down from 42, in [one operation](https://m2instacount.com/magento-inventory-case-study/). I continue to maintain and extend the app. | Python, Flask, React, PostgreSQL, Magento 2 API, Veeqo API |
| [AutoSortPro](https://autosortpro.com/#impact) | File organization with searchable metadata, OCR, AI features, and exports. During its operation, 132 active users organized 12.5K+ files. The service has since shut down. | Python, FastAPI, Electron, React, PostgreSQL, Auth0, Stripe, OpenAI, AWS |
| [OpenHome](https://www.loom.com/share/a29cbce183324c6fa0dc31b8ea0389e8) | Small therapist-style voice app for an evolving OS. It used the OpenAI API and summarized stored JSON conversations for longer-term context. | Python, OpenAI API |

The production applications and client sites are maintained separately. This repository contains the portfolio frontend and résumé PDF.

## Portfolio stack

React 18, React Router 7, React Bootstrap, CSS, React Icons, react-pdf, and Vite. The site is hosted on Vercel.

## Run locally

Use Node.js 22.13 or newer in the Node 22 LTS line and npm. With nvm, run `nvm use` first.

```bash
npm ci
npm start
```

Run the Vitest suite with `npm test` and check dependencies with `npm audit`. Create a production build in `build/` with `npm run build` and serve it locally with `npm run preview`.

The HTML résumé and PDF share skills and work history in `src/components/Resume/experience.json`. After editing that file, regenerate the one-page PDF with `python3 scripts/build-resume.py` (requires ReportLab). Both formats use email as the contact method. The social sharing image is generated from `public/og-image.svg` with `npm run build:og`.

## Local browser checks

After building, run `npm run preview -- --host 127.0.0.1 --port 4191 --strictPort` and in another terminal run `python3 scripts/check-portfolio.py` with Python Playwright and Chromium installed. Set `AXE_JS` to a local axe-core script to include accessibility scans. The preview uses the response headers and legacy PDF route from `vercel.json`. Hosting and CDN settings must be verified separately on release.

## Contact

- [Website](https://www.collinburleigh.com)
- [LinkedIn](https://www.linkedin.com/in/burleighcollin/)
- [Email](mailto:me@collinburleigh.com)
