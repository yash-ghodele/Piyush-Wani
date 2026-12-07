# Piyush Wani --- Implementation Roadmap

**Delivery approach:** Content-first, design-led, static-first\
**Release target:** Initial professional portfolio

------------------------------------------------------------------------

## 1. Delivery phases

### Phase 0 --- Client discovery and content verification

**Deliverables** - Approved positioning and professional descriptor. -
Completed client questionnaire. - Verified education, internship and
milestone details. - Current research/publication status. - Approved
portrait, links and supporting assets.

**Exit criteria** - No unresolved factual claims in launch copy. -
Client has approved the public information to be displayed.

### Phase 1 --- Brand and visual system

**Tasks** - Confirm name treatment and descriptor. - Approve palette and
typography. - Define spacing, grid, responsive breakpoints and image
style. - Create desktop and mobile homepage direction. - Define
component states and interaction principles.

**Deliverables** - Approved visual direction. - Design tokens. -
Homepage wireframe or high-fidelity design. - Responsive behavior notes.

### Phase 2 --- Project setup and foundation

**Tasks** - Initialize Next.js App Router project with TypeScript. -
Configure Tailwind CSS and linting. - Establish folder structure and
content types. - Build global layout, typography, navigation and
footer. - Configure image handling and metadata foundations.

**Deliverables** - Working project scaffold. - Reusable layout
components. - Content data model.

### Phase 3 --- Homepage implementation

**Tasks** - Implement hero and profile introduction. - Add interest
areas. - Build research spotlight. - Add industry experience. - Add
milestone timeline. - Add education, skills and contact. - Implement
responsive navigation and restrained motion.

**Deliverables** - Complete responsive homepage. - Content integrated
from approved data.

### Phase 4 --- Detail pages and SEO

**Tasks** - Build research detail page if sufficient approved material
exists. - Build experience detail page if sufficient approved material
exists. - Add page metadata and social preview. - Add sitemap, robots
configuration and canonical URL. - Add structured data only for verified
facts.

**Deliverables** - Detail routes where justified. - SEO and sharing
configuration.

### Phase 5 --- QA and content sign-off

**Tasks** - Verify names, dates, titles, statuses and links. - Check
mobile, tablet and desktop layouts. - Test keyboard navigation and focus
states. - Check contrast and reduced-motion behavior. - Optimize images
and inspect loading behavior. - Test production build and broken
links. - Obtain final client approval.

**Deliverables** - QA checklist. - Client-approved release candidate.

### Phase 6 --- Deployment and handover

**Tasks** - Push approved code to the Git repository. - Connect
repository to Vercel. - Configure domain and DNS. - Verify HTTPS,
redirects and metadata. - Provide basic content update instructions. -
Agree on ownership and maintenance responsibilities.

**Deliverables** - Live website. - Repository handover. - Deployment and
update notes.

## 2. Suggested priority

  -----------------------------------------------------------------------
  Priority                            Work
  ----------------------------------- -----------------------------------
  P0                                  Accurate profile, education,
                                      research status, internship,
                                      contact

  P1                                  Responsive design, accessibility,
                                      SEO, performance

  P2                                  Research and experience detail
                                      pages, résumé download

  P3                                  Blog/CMS, analytics, additional
                                      integrations
  -----------------------------------------------------------------------

Do not delay launch for optional features if the core profile is
complete and approved.

## 3. Launch checklist

### Content

-   [x] Display name approved.
-   [x] Biography integrated from résumé.
-   [x] Education and CGPA integrated (B.Pharm, HSC, SSC).
-   [x] Internship dates, Waluj MIDC location, and focus areas integrated.
-   [x] Manuscript status conservatively labeled (`Under peer review`).
-   [x] Conference, summit, ecology training, and volunteering wording verified.
-   [x] Skills reviewed and languages block removed per preference.
-   [x] Public contact details (`email`, `phone`, `LinkedIn`, `résumé PDF`) wired.
-   [ ] Confirm Dissolution Testing conference date (`March 2026` vs `8–9 June 2026`).

### Design and accessibility

-   [x] Desktop, tablet, and mobile responsive layout built and refined.
-   [ ] Live Chrome/mobile device visual QA check.
-   [x] Keyboard navigation & Radix `Sheet`/`Tabs`/`Tooltip` semantics implemented.
-   [x] Focus indicators visible on light and dark surfaces.
-   [x] Contrast checked across Editorial and shadcn/ui tokens.
-   [x] Reduced-motion preference respected (`MotionConfig reducedMotion="user"`).
-   [x] No horizontal overflow (`overflow-x: clip`).

### Technical

-   [x] Production build (`next build`), TypeScript (`tsc --noEmit`), and `eslint` pass.
-   [x] All static routes, `/icon`, `/opengraph-image`, `/robots.txt`, and `/sitemap.xml` configured.
-   [x] Résumé PDF bundled in `public/documents/piyush-wani-resume.pdf`.
-   [x] Git repository pushed to `https://github.com/yash-ghodele/Piyush-Wani.git`.
-   [ ] Deploy to Vercel, enable HTTPS, and configure `NEXT_PUBLIC_SITE_URL`.
-   [ ] No secrets committed to the repository (verified).

### Client sign-off

-   [ ] Piyush has reviewed all public claims.
-   [ ] Piyush has approved photographs and documents.
-   [ ] Final design approved.
-   [ ] Contact method tested.
-   [ ] Handover completed.

## 4. Risks and dependencies

  -----------------------------------------------------------------------
  Dependency / risk                   Response
  ----------------------------------- -----------------------------------
  Delayed client content              Build layout with clearly marked
                                      draft content; do not publish
                                      placeholders

  Unclear research status             Keep research section unpublished
                                      or label status pending
                                      verification

  Missing photography                 Use restrained typographic layout
                                      rather than unrelated stock
                                      portrait

  Unapproved logos or event images    Use text-based entries until
                                      permission is confirmed

  Domain not selected                 Deploy to preview URL until domain
                                      decision

  Scope expansion                     Keep CMS, blog and custom backend
                                      outside initial release
  -----------------------------------------------------------------------

## 5. Definition of done

The project is complete when the live site: - Represents Piyush's
approved professional identity. - Contains only verified and approved
claims. - Works across common screen sizes. - Meets the agreed
accessibility and performance baseline. - Has working navigation,
contact and external links. - Is deployed on the approved domain with
HTTPS. - Can be maintained through documented content updates.

## 6. Post-launch maintenance

Recommended review: - Update education and academic status each
semester. - Review manuscript status whenever a formal update is
received. - Add new research, internships and achievements after
verification. - Check external links and domain renewal periodically. -
Review contact details and résumé download when they change.
