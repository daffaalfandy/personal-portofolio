---
stepsCompleted:
  - step-01-requirements
  - step-02-epics
inputDocuments:
  - docs/planning-artifacts/prd.md
  - docs/planning-artifacts/architecture.md
  - docs/planning-artifacts/ux-design-specification.md
---

# personal-portofolio - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for personal-portofolio, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR-01: The System shall render all project content from a static configuration file.
FR-02: The System shall support project metadata: Title, Description, Tech Stack (tags), Live Link, Repo Link, and Image Gallery (multiple URLs).
FR-03: The System shall allow reordering/filtering projects via the configuration file.
FR-04: The System shall display a "Hero" section with branding and intro.
FR-05: The System shall render a responsive grid for project cards (1 col Mobile, 2 col Tablet, 3 col Desktop).
FR-06: The System shall open project details in a modal/overlay layer to preserve context.
FR-07: The System shall provide an image carousel/gallery in the detail view for multiple project images.
FR-08: The System shall use client-side routing for seamless transitions between logical sections.
FR-09: The System shall display social links (GitHub, LinkedIn) with visual feedback (hover states).
FR-10: The System shall provide a direct contact action (Mailto or Copy Email).
FR-11: The System shall display real-time performance metrics (FPS, Latency) to validate engineering claims.
FR-12: The System shall support a "Mode Switch" (Code vs. Canvas) to instantly toggle between Rich UI and Terminal/Wireframe aesthetics.

### NonFunctional Requirements

NFR-01: First Contentful Paint (FCP) < 1.5s on 4G networks.
NFR-02: Largest Contentful Paint (LCP) < 2.5s.
NFR-03: Cumulative Layout Shift (CLS) < 0.1.
NFR-04: Lighthouse Performance Score > 95.
NFR-05: Zero reliance on external databases or CMS services.
NFR-06: Content updates must not require component code changes.
NFR-07: All styles must use a centralized Design Token system (CSS Variables) for consistency.

### Additional Requirements

**Architecture:**
- Starter Template: Use `create-next-app` with `--typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`.
- State Management: Use Zustand v5.0.x for global state (e.g. Mode Switch).
- Motion Engine: Use Framer Motion v12.x for layout transitions.
- Theming: Implement a CSS Variable-based Theming Engine for switching between Rich and Terminal modes.
- Structure: Adhere strictly to the defined project directory structure (e.g. `src/constants` for data layer, `src/components/ui` for atoms).
- Hosting: Vercel Managed (Serverless/Edge).

**UX Design:**
- Aesthetics (Rich Mode): Deep Graphite (#0A0A0A) background, Glassmorphism, Electric Blue/Purple accents.
- Aesthetics (Terminal Mode): Pure Black (#000000) background, Green (#00FF00) borders/text, Monospace font.
- Interaction: "Zero-Latency" navigator using modals and prefetching.
- Accessibility: Ensure screen reader support for mode changes and respect `prefers-reduced-motion`.
- Component Strategy: Use logic-less UI atoms (Radix) + Styled Wrapper (Tailwind).

### FR Coverage Map

FR-01: Epic 1 - Static Content Rendering
FR-02: Epic 1 - Project Metadata Support
FR-03: Epic 1 - Filtering/Reordering
FR-04: Epic 1 - Hero Section
FR-05: Epic 1 - Responsive Grid
FR-06: Epic 2 - Project Modal Overlay
FR-07: Epic 2 - Image Gallery
FR-08: Epic 2 - Client-side Routing
FR-09: Epic 4 - Social Links
FR-10: Epic 4 - Contact Action
FR-11: Epic 3 - Performance Metrics
FR-12: Epic 3 - Mode Switch (Rich/Terminal)

## Epic List

### Epic 1: Core Foundation & Portfolio Grid
**Goal:** Establish the "GitOps" content architecture and deploy the primary visual interface (Hero + Grid), allowing visitors to immediately identify the author and view their body of work.
**FRs covered:** FR-01, FR-02, FR-03, FR-04, FR-05
**Key NFRs:** NFR-05, NFR-06

### Epic 2: The "Zero-Latency" Experience (Project Details)
**Goal:** Implement the high-performance interaction layer, allowing users to explore project details via instant modals and galleries without losing their place on the grid.
**FRs covered:** FR-06, FR-07, FR-08
**Key NFRs:** NFR-01, NFR-02

### Epic 3: Engineering Mastery (Dual Mode & Metrics)
**Goal:** Differentiate the portfolio by implementing the "Mode Switch" (Rich vs. Terminal) and Real-time Vital Signs, strictly proving the "Senior Engineer" brand.
**FRs covered:** FR-11, FR-12
**Key NFRs:** NFR-04, NFR-07

### Epic 4: Engagement & Conversion
**Goal:** Convert visitor interest into action by providing frictionless, context-aware contact methods.
**FRs covered:** FR-09, FR-10

## Epic 1: Core Foundation & Portfolio Grid

**Goal:** Establish the "GitOps" content architecture and deploy the primary visual interface (Hero + Grid), allowing visitors to immediately identify the author and view their body of work.

### Story 1.1: Project Initialization & Structure

As a Developer,
I want to initialize the project with the correct strict structure and tooling,
So that I have a solid, maintainable foundation for the application.

**Acceptance Criteria:**

**Given** The development environment is set up (Node.js installed)
**When** I run the creation command `npx create-next-app@latest` with the specified flags (`--typescript`, `--tailwind`, `--eslint`)
**Then** A new Next.js 14+ application is created
**And** The directory structure matches the Architecture document exactly (creating `src/constants`, `src/components/ui`, `src/components/features`, `src/store` folders)
**And** `README.md` is updated with project documentation

### Story 1.2: Static Content Data Layer

As a Developer,
I want to define the strict TypeScript interfaces and populate the initial content constants,
So that the application has a type-safe "Single Source of Truth" for all data.

**Acceptance Criteria:**

**Given** The project is initialized
**When** I create `src/types/domain.ts` with interfaces for `Project`, `Social`, `Skill`, and `Experience`
**And** I populate `src/constants/projects.ts` with dummy or real project data conforming to the `Project` interface
**Then** The TypeScript compiler should validate the data without errors
**And** The data should be exportable for use in components

### Story 1.3: Design System Foundation

As a Designer/Developer,
I want to set up the global CSS variables and Tailwind configuration,
So that I can eventually support both "Rich" and "Terminal" modes using the same utility classes.

**Acceptance Criteria:**

**Given** The project structure exists
**When** I define the root CSS variables in `src/app/globals.css` for both light (Rich) and dark (Terminal) themes (initially placeholders or basic mappings)
**And** I update `tailwind.config.ts` to map colors and spacing to these CSS variables
**Then** I should be able to use a class like `bg-background` and see it apply the correct variable color
**And** The fonts (Inter and potentially a Monospace font) are configured in `layout.tsx`

### Story 1.4: Hero Section Component

As a Visitor,
I want to see a clear Hero section with the author's name and introduction,
So that I immediately know whose portfolio I am viewing.

**Acceptance Criteria:**

**Given** The Design System is in place
**When** I navigate to the home page
**Then** I see the `Hero` component rendered at the top
**And** It displays the Name, Title, and Introduction text fetched from `src/constants`
**And** It is fully responsive (stacks vertically on mobile, horizontally on desktop)

### Story 1.5: Responsive Project Grid & Card

As a Visitor,
I want to view a grid of project cards,
So that I can scan the author's work effectively on any device.

**Acceptance Criteria:**

**Given** The `projects.ts` constant is populated
**When** I view the main page below the Hero section
**Then** I see a grid of `ProjectCard` components
**And** The grid shows 1 column on Mobile, 2 on Tablet, and 3 on Desktop
**And** Each card displays the Project Title, Short Description, and Tech Stack tags

## Epic 2: The "Zero-Latency" Experience (Project Details)

**Goal:** Implement the high-performance interaction layer, allowing users to explore project details via instant modals and galleries without losing their place on the grid.

### Story 2.1: Global UI Store & Modal State

As a Developer,
I want to implement a global state manager using Zustand,
So that I can track which project is active and control the modal visibility from anywhere in the app.

**Acceptance Criteria:**

**Given** The project is set up with Zustand installed
**When** I create `src/store/useUIStore.ts`
**Then** It should export a hook `useUIStore`
**And** It should manage `activeProjectId` (string | null) and `isModalOpen` (boolean)
**And** It should provide actions like `openProject(id)` and `closeProject()` that update both states atomically

### Story 2.2: Project Modal Container

As a User,
I want clicking a project card to open a detailed view in an overlay,
So that I can see more information without losing my scroll position on the main grid.

**Acceptance Criteria:**

**Given** I am on the project grid
**When** I click a project card
**Then** A modal should expand from the card's position (using Framer Motion `layoutId`)
**And** The background should dim (backdrop blur)
**And** The modal should display the full project description, tech stack, and links
**And** Pressing "Esc" or clicking outside should close the modal

### Story 2.3: Image Gallery Component

As a User,
I want to swipe through multiple high-quality images of the project,
So that I can verify the visual quality of the work.

**Acceptance Criteria:**

**Given** A project has multiple images defined in `projects.ts`
**When** I view the project modal
**Then** I should see the first image displayed prominently
**And** I should be able to navigate to the next/previous images (via buttons or swipe on mobile)
**And** The images should load efficiently (using `next/image`) to prevent layout shifts inside the modal

### Story 2.4: URL Sync & Routing Logic

As a User,
I want the URL to update when I open a project,
So that I can share a direct link to a specific project modal.

**Acceptance Criteria:**

**Given** I open the project "voting-app"
**When** The modal appears
**Then** The URL should update to something like `/?project=voting-app` (or `/project/voting-app` using parallel routes if preferred) without a page reload
**And** If I refresh the page with that URL, the modal should be open immediately
**And** Closing the modal should revert the URL to the root `/`

## Epic 3: Engineering Mastery (Dual Mode & Metrics)

**Goal:** Differentiate the portfolio by implementing the "Mode Switch" (Rich vs. Terminal) and Real-time Vital Signs, strictly proving the "Senior Engineer" brand.

### Story 3.1: Theming Engine Implementation

As a Developer,
I want to finalize the CSS Variable engine in globals.css,
So that I can switch the entire look and feel of the app by changing a data attribute on the body.

**Acceptance Criteria:**

**Given** The basic setup from Epic 1
**When** I complete the `globals.css` variable definitions for `data-theme="terminal"`
**Then** I should have distinct variables for `--font-primary` (Sans vs Mono), `--bg-primary` (Graphite vs Black), and `--accent-color` (Blue vs Green)
**And** Manually toggling the attribute in DevTools should instantly change the app's appearance

### Story 3.2: Mode Toggle Component

As a User,
I want to click a specialized toggle button,
So that I can switch between "Designed" and "Developer" (Terminal) modes instantly.

**Acceptance Criteria:**

**Given** I am on any screen of the app
**When** I click the "Mode Toggle" (visible in Hero or Header)
**Then** The UI should transition to the other mode
**And** The state `isTerminal` in Zustand should update
**And** The preference should be persisted in `localStorage` so it remains on reload

### Story 3.3: Terminal Mode Styling

As a Developer,
I want to apply specific "Terminal" aesthetics to key components,
So that the "Developer Mode" looks authentic (Monospace, green borders, no blurs).

**Acceptance Criteria:**

**Given** `isTerminal` is true
**When** I view the `ProjectCard` or `Hero`
**Then** All glassmorphism effects (backdrop-filter) should be removed
**And** Borders should become 1px solid green (or configured accent)
**And** All typography should switch to a Monospace font stack

### Story 3.4: Real-Time Performance HUD

As a Visitor,
I want to see real-time performance metrics on the screen,
So that I have visible proof of the application's engineering quality.

**Acceptance Criteria:**

**Given** I am browsing the site
**When** I look at the corner of the screen (or footer)
**Then** I should see a small, non-intrusive HUD displaying "FPS" (Frames Per Second) and "Ping" (or similar latency metric)
**And** The FPS should update in real-time using `requestAnimationFrame`
**And** The component must be extremely lightweight to not affect the performance it is measuring

## Epic 4: Engagement & Conversion

**Goal:** Convert visitor interest into action by providing frictionless, context-aware contact methods.

### Story 4.1: Social Links Component

As a Visitor,
I want to easily find links to GitHub and LinkedIn,
So that I can verify the author's professional presence.

**Acceptance Criteria:**

**Given** The `social.ts` constant is populated
**When** I view the Hero or Footer
**Then** I should see icons for GitHub and LinkedIn
**And** Hovering them in "Rich Mode" should show a tooltip or glow effect
**And** In "Terminal Mode", they should be simple text links `[GitHub] [LinkedIn]`

### Story 4.2: Copy Email Action

As a Recruiter,
I want to quickly copy the author's email address,
So that I can paste it into my email client without manually typing.

**Acceptance Criteria:**

**Given** I see the contact/email button
**When** I click it
**Then** The email address should be copied to my clipboard
**And** A small, non-intrusive "Toast" notification should appear saying "Email Copied"
**And** The toast should disappear automatically after a few seconds

### Story 4.3: Contact Section Integration

As a Visitor,
I want a clear call-to-action to get in touch,
So that I don't have to hunt for contact information.

**Acceptance Criteria:**

**Given** I have scrolled to the bottom of the page or grid
**When** I look for a way to contact
**Then** I should see a dedicated "Contact" section or footer
**And** It should include both the Copy Email action and the Social Links
**And** It should maintain the current theme (Rich vs Terminal) aesthetics
