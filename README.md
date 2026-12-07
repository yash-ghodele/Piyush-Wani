# Piyush Wani — Professional Portfolio

Personal academic and professional portfolio for **Piyush Rajendrakumar Wani** (`B.Pharm`, University Department of Pharmaceutical Sciences, MGM University), designed around **The Scientific Editorial** aesthetic.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui** (Radix UI primitives), **Framer Motion**, and **Lucide React**.

## Features & Architecture

- **Editorial Design System:** Warm Ivory (`#F5F3EE`), Deep Navy (`#142B3A`), Charcoal (`#252A2D`), Muted Teal (`#5C8580` / accessible `#365B57`), and Stone (`#D8D2C7`) tokens paired with `Playfair Display`, `Inter`, and `IBM Plex Mono`.
- **Single-Page Flow + Static Detail Routes:**
  - `/` — Hero with flowing contour wave backdrop & `Academic Dossier` card, Profile Snapshot, Areas of Exploration, Research Spotlight, Industry Experience, Interactive Milestone Timeline (with category tabs), About & Education, Skills & Capabilities, and Contact Panel.
  - `/research/[slug]` — Statically prerendered research overview (`/research/crispr-cas9`).
  - `/experience/[slug]` — Statically prerendered internship context (`/experience/adora-products`).
  - `/icon`, `/opengraph-image`, `/robots.txt`, `/sitemap.xml` — App icon (`PW` monogram), dynamic OG image, and SEO routes.
- **Accessible Motion & UI:** `MotionConfig reducedMotion="user"`, `requestAnimationFrame` scrollspy active-nav indicator, focus-trapped mobile `Sheet` drawer, keyboard-accessible `Tabs`, `Tooltip` copy feedback, and one-click résumé PDF download.

## Project Structure

```text
├── docs/                              # Product, brand, UI/UX, architecture, content & roadmap docs
├── public/
│   └── documents/
│       └── piyush-wani-resume.pdf     # Downloadable résumé PDF
└── src/
    ├── app/
    │   ├── layout.tsx                 # Fonts, metadata, Person JSON-LD, header & footer shell
    │   ├── page.tsx                   # Main portfolio page
    │   ├── globals.css                # Editorial & shadcn/ui color tokens
    │   ├── icon.tsx                   # PW monogram icon
    │   ├── opengraph-image.tsx        # Dynamic Open Graph card
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   ├── research/[slug]/page.tsx
    │   └── experience/[slug]/page.tsx
    ├── components/
    │   ├── layout/                    # SiteHeader, HeaderNav, MobileNavigation, SiteFooter, SectionContainer
    │   ├── sections/                  # Homepage sections + InteractiveMilestoneTimeline & ContactActions
    │   ├── cards/                     # ResearchCard, ExperienceCard, MilestoneItem, SkillGroup
    │   └── ui/                        # shadcn primitives + AmbientGlow, PortraitFrame, ScientificReticle, SpotlightCard, Reveal
    ├── content/                       # Typed portfolio data modules
    ├── lib/                           # metadata.ts, utils.ts
    └── types/                         # portfolio.ts
```

## Content Management

All portfolio content lives in typed TypeScript files under `src/content/`:

- `src/content/profile.ts` — Name, headline, biography, email, phone, LinkedIn URL, résumé path, and optional portrait/ORCID fields
- `src/content/interests.ts` — Four areas of exploration
- `src/content/research.ts` — Research entries powering `/` and `/research/[slug]`
- `src/content/experience.ts` — Industry internship entries powering `/` and `/experience/[slug]`
- `src/content/milestones.ts` — Conferences, summits, training, and volunteering
- `src/content/education.ts` — B.Pharm, HSC, and SSC education entries
- `src/content/skills.ts` — Grouped research, analytical/digital, and presentation capabilities

### Updating Assets

- **Résumé PDF:** Replace `public/documents/piyush-wani-resume.pdf` or update `resumeUrl` in `src/content/profile.ts`.
- **Portrait Photo:** Place an approved photo in `public/images/` and set `portrait` in `src/content/profile.ts` (for example `"/images/portrait.webp"`).

## Local Development & Verification

```bash
npm install
npm run dev
```

Run checks before committing or deploying:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

Deploy directly to **Vercel** from the `main` branch (`https://github.com/yash-ghodele/Piyush-Wani.git`) and set `NEXT_PUBLIC_SITE_URL` once a custom domain is finalized.

## Documentation

- [01-PROJECT-PRD.md](./docs/01-PROJECT-PRD.md)
- [02-BRAND-IDENTITY.md](./docs/02-BRAND-IDENTITY.md)
- [03-UI-UX-DESIGN-SPEC.md](./docs/03-UI-UX-DESIGN-SPEC.md)
- [04-TECHNICAL-ARCHITECTURE.md](./docs/04-TECHNICAL-ARCHITECTURE.md)
- [05-CONTENT-STRATEGY.md](./docs/05-CONTENT-STRATEGY.md)
- [06-IMPLEMENTATION-ROADMAP.md](./docs/06-IMPLEMENTATION-ROADMAP.md)
