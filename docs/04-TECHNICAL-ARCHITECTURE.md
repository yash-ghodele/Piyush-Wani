# Piyush Wani --- Technical Architecture

**Proposed stack:** Next.js + TypeScript + Tailwind CSS\
**Deployment target:** Vercel\
**Architecture style:** Static-first, content-driven portfolio

------------------------------------------------------------------------

## 1. Technical goals

-   Deliver a fast, accessible, SEO-friendly portfolio.
-   Avoid unnecessary backend infrastructure.
-   Keep content easy to update.
-   Support additional research, projects, and experience entries.
-   Keep dependencies and maintenance overhead low.

## 2. Proposed stack

  -----------------------------------------------------------------------
  Layer                   Choice                  Reason
  ----------------------- ----------------------- -----------------------
  Framework               Next.js 16 (App Router) Routing, metadata and
                                                  static rendering

  Language                TypeScript              Safer content and
                                                  component contracts

  Styling                 Tailwind CSS v4 +       Consistent responsive
                          shadcn/ui (Radix UI)    styling & accessible
                                                  primitives

  Motion                  Framer Motion           Flowing contours, soft
                                                  ambient glow &
                                                  transitions

  Icons                   Lucide                  Consistent interface
                                                  icons

  Content                 Typed TypeScript data   Simple content
                                                  management

  Hosting                 Vercel                  Straightforward Next.js
                                                  deployment

  Images                  Next.js Image           Responsive image
                                                  optimization
  -----------------------------------------------------------------------

Use current stable versions at implementation time and commit the
lockfile.

## 3. Rendering strategy

Prefer static rendering for the portfolio: - Homepage content is built
at build time. - Detail pages are generated statically from local
content. - No database or server-side API is needed for the first
release. - Use client components only where interaction requires them.

Potential future additions: - Headless CMS if Piyush begins publishing
frequently. - Contact form provider or server action with spam
protection. - Analytics after selecting a privacy-appropriate provider.

## 4. Suggested project structure

``` text
piyush-portfolio/
├── public/
│   └── documents/
│       └── piyush-wani-resume.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── icon.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── research/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   └── experience/
│   │       └── [slug]/
│   │           └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── cards/
│   │   └── ui/
│   ├── content/
│   │   ├── profile.ts
│   │   ├── interests.ts
│   │   ├── education.ts
│   │   ├── research.ts
│   │   ├── experience.ts
│   │   ├── milestones.ts
│   │   └── skills.ts
│   ├── lib/
│   │   ├── metadata.ts
│   │   └── utils.ts
│   └── types/
│       └── portfolio.ts
├── components.json
├── next.config.ts
├── package.json
└── README.md
```

This is a proposed structure, not a requirement to create every file if
the final implementation is smaller.

## 5. Content model

Use typed data structures so content and presentation remain separate.

### Profile

``` ts
type Profile = {
  name: string;
  fullName: string;
  displayName: string;
  monogram: string;
  descriptor: string;
  eyebrow: string;
  headline: string;
  heroSummary: string;
  introHeading: string;
  introTheme: string;
  introBody: string;
  shortBio: string;
  contactHeading: string;
  contactBody: string;
  portrait?: string;
  portraitAlt?: string;
  email?: string;
  phone?: string;
  linkedinUrl?: string;
  resumeUrl?: string;
  orcidUrl?: string;
  location?: string;
};
```

### Education

``` ts
type Education = {
  institution: string;
  qualification: string;
  startYear?: number;
  endYear?: number;
  result?: string;
  location?: string;
};
```

### Research

``` ts
type ResearchItem = {
  title: string;
  slug: string;
  publisher?: string;
  status: "draft" | "submitted" | "under-review" | "accepted" | "published";
  statusLastVerified?: string;
  summary?: string;
  authors?: string[];
  publicationDate?: string;
  externalUrl?: string;
};
```

Only set status from a client-confirmed source. The résumé currently
describes the CRISPR-Cas9 article as being at peer-review stage; confirm
its current status before selecting the final enum value.

### Experience

``` ts
type Experience = {
  organization: string;
  role?: string;
  category: "internship" | "employment" | "volunteering" | "other";
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
  responsibilities?: string[];
  evidenceUrls?: string[];
};
```

### Milestone

``` ts
type Milestone = {
  title: string;
  organization?: string;
  date?: string;
  category: "conference" | "certification" | "volunteering" | "summit" | "other";
  participationType?: string;
  description?: string;
  evidenceUrl?: string;
};
```

## 6. Component architecture

### Layout

-   `SiteHeader`
-   `MobileNavigation`
-   `SiteFooter`
-   `SectionContainer`

### Homepage sections

-   `HeroSection`
-   `ProfileIntro`
-   `InterestGrid`
-   `ResearchSpotlight`
-   `ExperienceSection`
-   `MilestoneTimeline`
-   `EducationSection`
-   `SkillsSection`
-   `ContactSection`

### Reusable content components

-   `SectionHeading`
-   `ResearchCard`
-   `ExperienceCard`
-   `MilestoneItem`
-   `SkillGroup`
-   `ExternalLink`
-   `PortraitImage`

Keep components focused. Do not create abstractions for one-off elements
unless they improve readability.

## 7. SEO and metadata

-   Unique page title and description.
-   Canonical URL once the domain is finalized.
-   Open Graph and social preview image.
-   Descriptive image alt text.
-   Sitemap and robots configuration.
-   Semantic headings and internal links.
-   Person structured data only for accurate, public facts.
-   Do not add credentials or professional titles that are not verified.

## 8. Security and privacy

-   No secrets in client-side code.
-   No database credentials because no database is required initially.
-   Use HTTPS.
-   Do not publish private phone numbers, home address, certificates
    containing sensitive identifiers, or personal documents without
    explicit approval.
-   If a contact form is added, include validation, rate limiting/spam
    protection, and safe handling of submissions.
-   Obtain permission for third-party logos, event photos, and
    identifiable people in images.

## 9. Performance

-   Prefer optimized WebP/AVIF images.
-   Set image dimensions to reduce layout shift.
-   Lazy-load below-the-fold imagery.
-   Keep animation dependencies limited.
-   Avoid heavy video backgrounds and unnecessary third-party scripts.
-   Test production build and Core Web Vitals.

## 10. Deployment

1.  Create Git repository.
2.  Configure environment only if a future integration needs it.
3.  Connect repository to Vercel.
4.  Configure domain and DNS.
5.  Verify HTTPS and canonical domain.
6.  Test production build, redirects, metadata and social preview.
7.  Set up a simple update process.

## 11. Future evolution

  -----------------------------------------------------------------------
  Trigger                             Possible evolution
  ----------------------------------- -----------------------------------
  Frequent articles                   MDX workflow or headless CMS

  Multiple detailed projects          Dedicated project collection

  Contact volume increases            Secure form integration

  Research profiles become available  Verified ORCID/Google Scholar links

  More downloadable resources         Structured resource library
  -----------------------------------------------------------------------

Do not implement future infrastructure before the need exists.
