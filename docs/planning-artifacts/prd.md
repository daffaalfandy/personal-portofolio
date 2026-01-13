---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-03-success
  - step-04-journeys
  - step-07-project-type
  - step-08-scoping
  - step-09-functional
  - step-10-nonfunctional
  - step-11-polish
inputDocuments: []
workflowType: prd
documentCounts:
  briefCount: 0
  researchCount: 0
  brainstormingCount: 0
  projectDocsCount: 0
classification:
  projectType: web_app
  domain: personal_branding
  complexity: low
  projectContext: greenfield
---

# Product Requirements Document - Personal Portfolio

**Author:** Daffaalfandy
**Date:** 2026-01-13

## Executive Summary

**Product Vision:** A high-performance, aesthetically premium personal portfolio that builds immediate trust with potential clients and recruiters. The product serves as a "closer" in negotiations, proving technical capability and design sense purely through its own execution.

**User Value:**
*   **For Recruiters/Clients:** Instant validation of skills through a fast, fluid, and "wow-inducing" browsing experience.
*   **For the Author:** Effortless maintenance via code (Gitops), allowing focus on work rather than website management.

**Differentiation:** Unlike generic template-based portfolios, this custom-built solution demonstrates engineering prowess (95+ Lighthouse scores) and design sophistication (bespoke interaction & typography) directly in the medium of delivery.

## Success Criteria

### User Success (Visitors/Clients)
*   **Trust Establishment:** Visitors perceive the author as a high-tier professional within seconds of landing.
*   **Validation:** Clients can qualify the author's skills by viewing project details (with 2-3 high-quality images) with zero friction.
*   **Engagement:** Visitors navigate to the contact section after viewing projects.

### User Success (Author)
*   **Effortless Deployment:** Deployment is automated via Git push to Vercel.
*   **Maintenance Efficiency:** Adding a new project takes < 10 minutes via a simple configuration update (`constants.ts`), with no UI code changes needed.

### Technical Success
*   **Performance:** Consistently scores 95+ on Lighthouse Performance.
*   **Core Web Vitals:** LCP < 2.5s, CLS < 0.1, FCP < 1.5s on 4G.
*   **Reliability:** 99.9% Uptime via Vercel Edge Network.

## Product Scope

### MVP (Phase 1)
**Focus:** "Experience First" - Polished frontend, static data, manual code updates.

*   **Core Pages/Sections:** Hero, Project Grid, About/Skills, Contact.
*   **Interaction:** Project Detail Modal with Image Carousel (2-3 images).
*   **Data Source:** Static `constants.ts` file.
*   **Tech Stack:** Next.js (SSG), Vanilla CSS/Tailwind, Vercel.

### Future Phases
*   **Phase 2 (Growth):** Blog/Articles section, Dark/Light mode toggle, WebGL interactions.
*   **Phase 3 (Expansion):** Headless CMS integration (if needed), Case Study pages.

### Risk Mitigation
*   **Over-engineering:** Strictly adhere to static data first. No databases.
*   **Design Time Sink:** Use a defined design system (tokens) before building components.

## User Journeys

### Journey 1: The "Wow" Factor (Recruiter)
**Persona:** Sarah, Hiring Manager.
**Scenario:** Has 5 minutes to screen a candidate.
**Flow:**
1.  Clicks link -> Site loads instantly (FCP < 1.5s).
2.  Sees premium typography and hero section -> Interest piqued.
3.  Scrolls to grid -> Clicks project.
4.  **Interaction:** Modal expands instantly (no page load).
5.  Swipes through 3 high-res project images -> Validates quality.
6.  Clicks "Contact" -> Drafts email.

### Journey 2: The "Ten Minute Update" (Author)
**Persona:** Daffa, Developer.
**Scenario:** Wants to add a new project on Sunday afternoon.
**Flow:**
1.  Opens code editor.
2.  Adds entry to `src/constants/projects.ts` (Title, Desc, Tech Stack, Image Paths).
3.  Adds images to `/public/assets`.
4.  Commits & Pushes.
5.  **Result:** Vercel deploys automatically. Site is live in minutes.

## Functional Requirements

### Portfolio Data & Management
*   **FR-01:** The System shall render all project content from a static configuration file.
*   **FR-02:** The System shall support project metadata: Title, Description, Tech Stack (tags), Live Link, Repo Link, and Image Gallery (multiple URLs).
*   **FR-03:** The System shall allow reordering/filtering projects via the configuration file.

### User Interface & Experience
*   **FR-04:** The System shall display a "Hero" section with branding and intro.
*   **FR-05:** The System shall render a responsive grid for project cards (1 col Mobile, 2 col Tablet, 3 col Desktop).
*   **FR-06:** The System shall open project details in a modal/overlay layer to preserve context.
*   **FR-07:** The System shall provide an image carousel/gallery in the detail view for multiple project images.
*   **FR-08:** The System shall use client-side routing for seamless transitions between logical sections.

### Contact & Social
*   **FR-09:** The System shall display social links (GitHub, LinkedIn) with visual feedback (hover states).
*   **FR-10:** The System shall provide a direct contact action (Mailto or Copy Email).

### Innovation Features
*   **FR-11:** The System shall display real-time performance metrics (FPS, Latency) to validate engineering claims.
*   **FR-12:** The System shall support a "Mode Switch" (Code vs. Canvas) to instantly toggle between Rich UI and Terminal/Wireframe aesthetics.

## Non-Functional Requirements

### Performance
*   **NFR-01:** First Contentful Paint (FCP) < 1.5s on 4G networks.
*   **NFR-02:** Largest Contentful Paint (LCP) < 2.5s.
*   **NFR-03:** Cumulative Layout Shift (CLS) < 0.1.
*   **NFR-04:** Lighthouse Performance Score > 95.

### Maintainability
*   **NFR-05:** Zero reliance on external databases or CMS services.
*   **NFR-06:** Content updates must not require component code changes.

### Design Integrity
*   **NFR-07:** All styles must use a centralized Design Token system (CSS Variables) for consistency.
