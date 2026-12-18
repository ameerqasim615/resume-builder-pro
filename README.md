# ResumeBuilder Pro

Free professional ATS-friendly resume builder. Live: https://resume-builder-pro-a7l.pages.dev

## Features
- 8-step easy form: Personal, Summary, Experience, Education, Skills, Projects, Certifications/Languages, Design
- Live preview, 4 templates (ATS Classic, Modern Navy, Creative Bold, Minimal), accent colors + custom color, 5 fonts
- Separate prominent ATS score card (15 checks) with big score circle, checklist and tips
- Section reorder (up/down), add/remove jobs, education, projects
- Generic demo data fill (no personal information), empty form by default, auto-write summary, skill suggestion chips
- PDF download (print-quality, selectable ATS text), Word .docx download
- Draft auto-save in browser (localStorage), backup export/import JSON
- Mobile-first responsive: tested 360/390/768/1280px, zero horizontal overflow; Edit/Preview tabs on mobile

## Tech
React + TypeScript + Vite + Tailwind CSS + Lucide + docx. Hosted free on Cloudflare Pages.
No backend/account: user data never leaves the browser.

## Run locally
cd frontend && npm install && npm run dev

## Tests
- Build: tsc + vite build pass
- ATS unit test: sample resume score 93, empty resume 0 (15 checks)
- Responsive: Puppeteer overflow check 0px at 360/390/768/1280 (home, builder, preview)
- PDF: print PDF generated, selectable text verified with pdftotext
