# Piyush Wani — Professional Portfolio

Personal academic and professional portfolio built with Next.js (App Router), TypeScript, and Tailwind CSS following the specifications in [`docs/`](./docs).

## Content Management

All public portfolio data is stored in typed TypeScript modules under `src/content/`:

- `src/content/profile.ts` — Name, headline, biography, portrait path, email, LinkedIn, and résumé URL
- `src/content/interests.ts` — Areas of exploration
- `src/content/research.ts` — Research and manuscript entries (including `/research/[slug]` detail routes)
- `src/content/experience.ts` — Internship and industry exposure entries (including `/experience/[slug]` detail routes)
- `src/content/milestones.ts` — Conferences, summits, training, and volunteering
- `src/content/education.ts` — Academic qualifications
- `src/content/skills.ts` — Grouped skills and languages

### Adding Approved Assets & Contact Links

1. Place approved portrait images in `public/images/` and set `portrait` in `src/content/profile.ts` (e.g. `"/images/portrait.webp"`).
2. Place an approved résumé PDF in `public/documents/` and set `resumeUrl` in `src/content/profile.ts` (e.g. `"/documents/piyush-wani-resume.pdf"`).
3. Add verified `email` and `linkedinUrl` in `src/content/profile.ts`.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment

Deploy directly to Vercel and configure `NEXT_PUBLIC_SITE_URL` once the canonical domain is finalized.
