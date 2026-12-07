# Piyush Wani --- Professional Portfolio

## Product Requirements Document (PRD)

**Status:** Initial build complete / verified résumé and LinkedIn baseline integrated\
**Product:** Personal professional portfolio website\
**Primary subject:** Piyush Rajendrakumar Wani\
**Version:** 1.1

------------------------------------------------------------------------

## 1. Product overview

Build a polished, responsive personal portfolio that presents Piyush as
an emerging professional in pharmaceutical sciences, with a broad
profile spanning academic learning, pharmaceutical industry exposure,
research, healthcare innovation, and community participation.

The website must be more than an online résumé. It should provide
context around selected experiences and create a maintainable platform
that can grow as Piyush completes his degree, develops research work,
gains industry experience, and clarifies his career direction.

## 2. Product vision

Create a credible digital professional identity that helps visitors
quickly understand:

1.  Who Piyush is and what he is studying.
2.  Which areas of pharmaceutical science and research interest him.
3.  What relevant experiences and initiatives he has participated in.
4.  What work, publications, and professional milestones he can
    substantiate.
5.  How to contact him for relevant professional conversations.

## 3. Positioning

**Working descriptor:** Pharmaceutical Sciences \| Research \|
Healthcare Innovation

**Supporting statement:** An aspiring pharmaceutical professional
exploring the intersection of pharmaceutical science, research, and
sustainable healthcare.

Use language that reflects a B.Pharm student and emerging professional.
Do not describe Piyush as a physician, clinician, licensed pharmacist,
or established researcher unless the relevant qualification or status is
independently confirmed.

## 4. Goals

### Primary goals

-   Establish a coherent, professional online identity.
-   Present education and relevant experience clearly.
-   Give research and publication activity appropriate prominence.
-   Explain industry exposure rather than merely listing an employer.
-   Showcase conferences, certifications, volunteering, and leadership
    in context.
-   Make contact and professional profile links easy to find.
-   Allow future content to be added without rebuilding the site.

### Secondary goals

-   Support applications for internships, entry-level opportunities,
    research collaborations, and higher studies.
-   Provide a canonical destination for links shared from LinkedIn, a
    résumé, or email.
-   Improve discoverability through accurate page metadata and
    structured content.

## 5. Target audiences

  -----------------------------------------------------------------------
  Audience                            What they need to understand
  ----------------------------------- -----------------------------------
  Pharmaceutical employers and        Education, industry exposure,
  recruiters                          skills, communication and
                                      reliability

  Academic staff and researchers      Research interests, publication
                                      status, learning and conference
                                      participation

  Higher-study evaluators             Academic background, research
                                      direction and documented
                                      achievements

  Potential collaborators             Shared interests, relevant work and
                                      a clear contact route

  Professional network                A concise, credible overview of
                                      Piyush's journey
  -----------------------------------------------------------------------

## 6. Scope

### In scope

-   Responsive portfolio homepage.
-   About and education content.
-   Research and publications section, with detail pages where useful.
-   Internship and industry experience.
-   Conferences, certifications, volunteering and leadership.
-   Skills and areas of interest.
-   Contact and external professional links.
-   SEO metadata, accessibility, performance and basic analytics
    readiness.
-   Content model that supports future additions.

### Out of scope for initial release

-   Patient-facing medical advice or diagnosis.
-   Online consultation or appointment booking.
-   E-commerce, pharmacy ordering, or prescription workflows.
-   User accounts, dashboards, or a custom backend.
-   Claims of clinical practice or professional licensure.
-   A blog/CMS unless content volume later justifies it.

## 7. Initial content baseline

The following details are verified from the supplied résumé PDF and
Piyush's LinkedIn activity:

-   B.Pharm, University Department of Pharmaceutical Sciences (UDPS), MGM
    University, Chhatrapati Sambhajinagar; period 2023–2027; CGPA 8.0.
    Earlier education: HSC (S. D. V. College, 2023, 79.33%) and SSC
    (Saraswati Bhuvan High School, 2021, 85.60%).
-   Internship at Adora Products Pvt. Ltd. (MIDC, Ranjangaon
    [Shenpunji], Waluj, Maharashtra) in June 2026; Quality Management
    System (QMS), Quality Assurance (QA), and documentation.
-   Article titled "CRISPR-Cas9: Origin & Applications of a Gene Editing
    Tool" listed as at peer-review stage with Bentham Science
    Publishers.
-   Participation in World Bank Group Youth Summit 2026 (WBGYS26) on
    11–12 June 2026 as a virtual delegate representing India ("FutureWorks:
    Designing Jobs for the Digital Age").
-   Participation in Two Days International Conference on "Dissolution
    Testing & Bioavailability in Drug Development" at Srinath College of
    Pharmacy (in association with DBATU Lonere & IPA Aurangabad Branch;
    listed as March 2026 on résumé / 8–9 June 2026 on LinkedIn post).
-   Participation in Academy on Ecology by India Peace Centre (IPC),
    Nagpur at Bhubaneswar, Odisha (25–29 March 2026), representing MGM
    SDG Action Lab, MGM Trust.
-   Pharmaceutical Waste (Blister Packs) Management Initiative (Sept–Oct
    2025) with UDPS & MGM SDG Action Lab.
-   United Nations Volunteer (UNV) and volunteering at MAHA APTICON
    2025 (APTI, in the presence of the President of PCI).
-   Skills listed include literature research/article writing, SEO, data
    analysis, business pitch deck designing & graphic design,
    problem-solving & project management, and Government-certified
    English typing (40 wpm).
-   Public contact links integrated: email, phone, LinkedIn profile, and
    downloadable résumé PDF.

Do not infer additional responsibilities, outcomes, awards, authorship
position, publication acceptance, or technical competencies from these
entries.

## 8. Functional requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-01                   Homepage clearly        Must
                          identifies Piyush and   
                          his professional        
                          direction               

  FR-02                   About section explains  Must
                          background and          
                          interests               

  FR-03                   Education details       Must
                          include institution,    
                          degree, dates and       
                          verified academic       
                          result                  

  FR-04                   Research entry displays Must
                          accurate title and      
                          publication status      

  FR-05                   Experience entry        Must
                          describes verified      
                          internship activities   

  FR-06                   Achievements and        Must
                          participation entries   
                          distinguish attendance, 
                          participation,          
                          volunteering and awards 

  FR-07                   Contact links work on   Must
                          desktop and mobile      

  FR-08                   Site is responsive and  Must
                          keyboard accessible     

  FR-09                   Metadata, page titles   Must
                          and social sharing      
                          previews are configured 

  FR-10                   Content is stored in    Should
                          reusable structured     
                          data                    

  FR-11                   Research and experience Should
                          can have dedicated      
                          detail pages            

  FR-12                   Analytics can be added  Could
                          with an appropriate     
                          privacy notice          
  -----------------------------------------------------------------------

## 9. Non-functional requirements

-   Mobile-first responsive layout.
-   Good Core Web Vitals and optimized images.
-   Semantic HTML and accessible contrast.
-   Keyboard navigation and visible focus states.
-   No essential information conveyed by color alone.
-   Secure deployment over HTTPS.
-   No exposed secrets or unnecessary personal data.
-   Search-engine-friendly headings, metadata and crawlable content.
-   Consistent visual system and predictable navigation.

## 10. Success measures

-   Visitors can identify Piyush's field and current academic status
    within the first screen.
-   Research, education and experience are reachable in one or two
    interactions.
-   All claims and dates are verified before launch.
-   Contact and professional links work.
-   No critical accessibility, mobile layout, or broken-link issues
    remain at launch.
-   New milestones can be added through content updates rather than
    structural rewrites.

## 11. Risks and mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Résumé information is incomplete or Obtain a client-approved content
  outdated                            questionnaire and evidence

  Peer-review status changes          Display a dated status and update
                                      only with confirmation

  Participation is mistaken for a     Use precise labels and descriptions
  credential or award                 

  Medical imagery implies clinical    Use research, laboratory, molecular
  practice                            and editorial visuals

  Personal information is overexposed Publish only approved contact
                                      details and assets

  Portfolio becomes stale             Make content updates part of a
                                      periodic maintenance routine
  -----------------------------------------------------------------------

## 12. Acceptance criteria

The initial release is accepted when: - All approved sections are
implemented and responsive. - Piyush has reviewed and approved all
biographical and achievement claims. - Publication status and
institutional names are accurate. - Contact links, social links,
navigation and detail-page links work. - Images have suitable rights,
alt text and optimized formats. - Metadata and social preview are
configured. - The site passes a final mobile, desktop, keyboard and link
check.

## 13. Open questions

1.  Should the Dissolution Testing conference display `March 2026` (per
    résumé) or `8–9 June 2026` (per LinkedIn post)?
2.  Is the CRISPR-Cas9 manuscript still under peer review, and what
    bibliographic details (authors, DOI) may be disclosed on acceptance?
3.  Can Piyush provide a standalone portrait photo file (`public/images/`)
    and any approved Adora Products internship tasks or certificates?
4.  What custom domain name does he prefer for Vercel deployment?
