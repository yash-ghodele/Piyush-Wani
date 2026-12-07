# Piyush Wani --- UI/UX Design Specification

**Creative direction:** The Scientific Editorial\
**Experience model:** Single-page portfolio with expandable detail pages

------------------------------------------------------------------------

## 1. Design objectives

1.  Communicate professional identity immediately.
2.  Give research and pharmaceutical experience clear prominence.
3.  Present a broad profile without making the page feel like a
    certificate archive.
4.  Make the experience readable, calm, and credible.
5.  Work equally well on mobile and desktop.

## 2. Information architecture

### Primary navigation

-   Home
-   About
-   Research
-   Experience
-   Highlights
-   Contact

Use anchor navigation on the homepage. Dedicated detail routes may be
used for research entries and selected experience items.

### Recommended routes

-   `/` --- Homepage
-   `/research/crispr-cas9` --- Research feature, subject to content
    approval
-   `/experience/adora-products` --- Internship detail, subject to
    approved content

Do not create empty detail pages merely to increase page count.

## 3. Homepage structure

### A. Header

-   Typographic wordmark: Piyush Wani.
-   Navigation links.
-   Clear "Let's connect" CTA.
-   Mobile menu with accessible expanded/collapsed state.
-   Sticky behavior may be used if it does not obscure content.

### B. Hero

**Eyebrow:** PHARMACEUTICAL SCIENCES · RESEARCH · INNOVATION

**Headline:** Exploring pharmaceutical science. Building a future in
research and innovation.

**Supporting text:** Short first-person introduction, approved by
Piyush.

**Primary CTA:** Explore my work\
**Secondary CTA:** Get in touch

Visual: - Approved portrait, ideally with natural lighting and a neutral
background. - Optional abstract scientific linework or editorial
graphic. - Do not use a fabricated clinical portrait.

### C. Profile snapshot

A concise introduction and a small set of verified facts: - B.Pharm
student. - MGM University. - 2023--2027, subject to confirmation. - CGPA
8.0, subject to current verification.

Do not turn every fact into a large statistic card.

### D. Areas of interest

Use three or four editorial cards: - Pharmaceutical sciences. - Research
and scientific communication. - Healthcare innovation. - Sustainability
and wider impact.

Label these as interests or areas of exploration, not proven
specializations.

### E. Research spotlight

Feature the CRISPR-Cas9 manuscript: - Exact title. - Short approved
abstract/overview. - Current manuscript status and date checked. -
Publisher name only if approved and accurate. - CTA to read more, if a
fuller article is available.

### F. Industry experience

Adora Products Pvt. Ltd. internship: - Organization and date. - Quality
Management System. - Quality Assurance. - Documentation. - Add tasks,
tools, learnings, and images only after Piyush provides and approves
details.

### G. Milestones and participation

A timeline or compact grouped list: - World Bank Group Youth Summit 2026
--- virtual delegate, as described in résumé. - International conference
on Dissolution Testing & Bioavailability in Drug Development. - Academy
on Ecology --- India Peace Center. - MAHA APTICON 2025 volunteering.

Use precise labels: participant, delegate, volunteer, attendee, or award
recipient only as appropriate.

### H. About and education

-   Short personal story.
-   B.Pharm education.
-   Institution and dates.
-   Academic result, after confirmation.
-   Earlier education may be summarized or omitted if it does not
    support the intended story.

### I. Skills

Group into: - Research and communication. - Analytical and digital. -
Professional skills.

Only include skills Piyush can discuss confidently. "Technical skills"
in the résumé includes non-laboratory capabilities, so use a more
accurate heading such as "Skills and capabilities."

### J. Contact

-   Email CTA.
-   LinkedIn link.
-   Optional downloadable résumé.
-   Short invitation for professional enquiries.

## 4. Layout and grid

### Desktop

-   Content max-width: approximately 1120--1200 px.
-   12-column grid.
-   Generous vertical spacing.
-   Text measure for long-form content: approximately 60--75 characters
    per line.
-   Hero can use a two-column composition.
-   Use alternating editorial layouts rather than repeating identical
    cards.

### Tablet

-   Reduce grid complexity.
-   Keep hero image and text balanced.
-   Convert multi-column content to two columns where appropriate.

### Mobile

-   Single-column flow.
-   Compact navigation.
-   Full-width CTAs where useful.
-   Avoid horizontal scrolling.
-   Keep body text comfortably readable.
-   Ensure cards do not become excessively tall.

## 5. Visual system

### Colours

-   Background: `#F5F3EE`
-   Primary: `#142B3A`
-   Accent: `#5C8580`
-   Border: `#D8D2C7`
-   White surface: `#FFFFFF`
-   Main text: `#252A2D`

### Typography

-   Display: Playfair Display or DM Serif Display.
-   Body/UI: Inter or Manrope.
-   Metadata: IBM Plex Mono.

### Components

-   Header and mobile navigation.
-   Section heading with optional eyebrow.
-   Editorial text/image split.
-   Research feature.
-   Experience entry.
-   Timeline/milestone row.
-   Skill group.
-   Contact panel.
-   Footer.
-   Optional résumé download link.

## 6. Interaction and motion

Use restrained motion: - Short fade/translate reveals when sections
enter view. - Subtle hover treatment on links and cards. - Smooth anchor
scrolling, respecting reduced-motion settings. - Clear focus states. -
No motion required to access information.

Avoid: - Scroll hijacking. - Long intro animations. - Constantly moving
scientific particles. - Parallax that harms mobile performance. -
Animated counters without meaningful verified data.

## 7. Accessibility

-   Semantic landmarks and logical heading hierarchy.
-   Keyboard-accessible navigation and controls.
-   Visible focus indicators.
-   Sufficient text and UI contrast.
-   Descriptive alt text for meaningful images.
-   Empty alt text for purely decorative visuals.
-   Reduced-motion support.
-   No information conveyed only through colour.
-   Links must have meaningful accessible names.

## 8. Content and visual integrity

-   Do not use logos as decoration unless their use is permitted.
-   Do not imply endorsement by MGM University, Bentham Science, the
    World Bank Group, or other organizations.
-   Do not present a virtual delegate experience as an in-person visit.
-   Do not display a peer-reviewed manuscript as published.
-   Do not fabricate laboratory work, research results, or internship
    responsibilities.

## 9. Responsive and usability QA

Test: - Narrow mobile viewport. - Common mobile viewport. - Tablet
portrait and landscape. - Desktop and wide desktop. - Keyboard-only
navigation. - Reduced-motion preference. - Long headings and long
organization names. - Missing portrait and missing optional content. -
Broken external links and email links.

## 10. Design handoff checklist

-   [ ] Desktop homepage layout.
-   [ ] Mobile homepage layout.
-   [ ] Navigation and interaction states.
-   [ ] Typography and spacing tokens.
-   [ ] Colour and contrast checks.
-   [ ] Image crop and responsive behavior.
-   [ ] Research feature layout.
-   [ ] Experience and timeline patterns.
-   [ ] Contact and footer.
-   [ ] Empty/optional content behavior.
