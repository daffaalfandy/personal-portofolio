---
stepsCompleted:
  - step-01-init
  - step-02-discovery
  - step-03-core-experience
  - step-04-emotional-response
  - step-05-inspiration
  - step-06-design-system
  - step-07-defining-experience
  - step-08-visual-foundation
  - step-09-design-directions
  - step-10-user-journeys
  - step-11-component-strategy
  - step-12-ux-patterns
  - step-13-responsive-accessibility
  - step-14-complete
inputDocuments:
  - docs/planning-artifacts/prd.md
---

# UX Design Specification personal-portofolio

**Author:** Daffaalfandy
**Date:** 2026-01-13

---

## Executive Summary

### Project Vision
A high-performance, aesthetically premium personal portfolio that builds immediate trust. It serves as a "closer" in negotiations, proving technical capability and design sense purely through its own execution. It combines "wow-factor" visuals with uncompromising engineering standards (95+ Lighthouse).

### Target Users
*   **The Screener (Recruiter/Client):** Time-poor professional (e.g., Sarah) who makes decisions in seconds. Needs instant validation of skills through a fast, fluid, and premium experience.
*   **The Author (Daffa):** detailed-oriented developer who values effortless maintenance. Wants a "Gitops" workflow (edit JSON → push → deploy) to focus on work, not website management.

### Key Design Challenges
*   **Performance vs. Aesthetics:** The critical challenge is balancing "rich aesthetics" (glassmorphism, vibrant colors, animation) with the strict requirement of < 1.5s FCP and 95+ Lighthouse scores.
*   **Unified but Distinct:** Creating a single "Project Detail" modal structure that is flexible enough to showcase diverse projects (some visual, some technical) without feeling repetitive or generic.
*   **Mode Switching Complexity:** Implementing the "Code vs. Canvas" toggle requires a robust CSS/Theming architecture to swap entire design systems instantly without causing layout shifts or performance drops.

### Design Opportunities
*   **Implicit Skill Demonstration:** Use the medium itself—micro-interactions, smooth state transitions, and instant load times—as the primary proof of technical competence.
*   **"Live Performance" Stats:** A subtle, real-time metrics display (Render time, FPS) to visibly demonstrate the >95 Lighthouse performance goal and engineering precision.
*   **"Code vs. Canvas" Toggle:** A "Human/Compiler" mode switch that instantly transforms the UI from premium glassmorphism to a raw ASCII/Terminal or Wireframe aesthetic, demonstrating deep control over CSS architecture and state management.

## Core User Experience

### Defining Experience
The core experience centers on **Validation through Interaction**. Users are not just reading about Daffa's skills; they are continuously verifying them through the interface's behavior. The primary loop is: **Scan Grid → Expand Project (Instant) → Verify Details → Contact**.

### Platform Strategy
*   **Primary:** Desktop Web (Recruiters at work). Needs rich hover states (glassmorphism tilt effects) and precise cursor interactions.
*   **Secondary:** Mobile Web. Needs seamless touch gestures (swipeable galleries) and simplified layouts (single col) while maintaining the "premium" feel.
*   **Performance:** Strict budget on assets to ensure 4G functionality.

### Effortless Interactions
*   **Pre-emptive Loading:** Project details/images pre-load on hover so the "Expand" action is zero-latency.
*   **Frictionless Contact:** Email copy/action available at all times, never buried in a footer or separate page.
*   **Navigation:** No traditional "Page Routes". The user stays on the "Home" context, with details layering on top.

### Critical Success Moments
*   **The "First Paint":** Must occur < 1.0s. It sets the tone of competence.
*   **The "Toggle" Moment:** Switching to "Code Mode" must be instant and jarringly different (Brand New UI), proving architectural mastery.
*   **The "X-Ray" Reveal:** Clicking technical details on a project must immediately provide deep insight, validating the "Senior" label.

### Experience Principles
*   **Show, Don't Just Tell:** Use the medium (performance, interactions) to prove the message (competence).
*   **Zero-Latency:** Speed is a feature. If it waits, it fails.
*   **Context Preservation:** Never force the user to navigate "Back".

## Desired Emotional Response

### Primary Emotional Goals
*   **Trust (Competence):** The user feels they are reviewing a high-caliber professional.
*   **Awe (Creativity):** The user is surprised and delighted by the "Mode Switch" and performance.

### Emotional Journey Mapping
*   **Discovery:** Relief/Impressions ("It's fast, it's clean").
*   **Interaction:** Delight/Surprise ("Wait, I can switch to Terminal mode? That's cool.").
*   **Conclusion:** Confidence ("I need to contact this person.").

### Micro-Emotions
*   **Skepticism -> Validation:** The "Performance HUD" actively combats the skepticism usually felt towards "glitzy" portfolios.
*   **Curiosity:** The "X-Ray/Architecture" view rewards the user for digging deeper.

### Design Implications
*   **Trust:** Requires pixel-perfect layout and < 100ms response times.
*   **Awe:** Requires a "Showpiece" interaction (The Toggle) that is technically difficult to execute well.

### Emotional Design Principles
*   **Competence is Beautiful:** Use technical metrics (FPS, Latency) as aesthetic elements.
*   **Respect the User's Intelligence:** Don't dumb it down. Show the architecture/code (via X-Ray) because the target audience (recruiters/CTOs) appreciates it.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis
*   **Linear:** Masterclass in "speed as an aesthetic". We will borrow their dark mode palette and zero-latency transition philosophy.
*   **Vercel:** Defines the "Modern Engineering" look. We will adopt their precise typography (Geist/Inter) and minimalist grid layouts.
*   **MacOS (Control Center):** Inspiration for the Glassmorphism effects. We want that deep blur and "frosted glass" look for modals.

### Transferable UX Patterns
*   **Command Menu (Cmd+K):** A hidden power-user feature to jump between projects or toggle modes.
*   **Toast Notifications:** Subtle, non-intrusive alerts for actions like "Email Copied".
*   **Hover Cards:** Information density increases on mouse-over, keeping the default view clean.

### Anti-Patterns to Avoid
*   **Scroll-Jacking:** Never hijack the native scroll. It feels cheap and frustrating.
*   **Splash Screens:** No "Loading..." intro. The site must just *be there*.
*   **Hidden Navigation:** Don't bury the "Contact" button fast in a hamburger menu on Desktop.

## Design System Foundation

### Design System Choice
**Tailwind CSS + Radix UI Primitives**.

### Rationale for Selection
*   **Tailwind:** Essential for the "Mode Switch" (FR-12). It allows us to define `data-theme="terminal"` and `data-theme="rich"` and swap utility classes globally with zero runtime cost.
*   **Radix UI:** Provides the headless, accessible logic for Modals and Toggles without enforcing a style, allowing us to build the custom "Glassmorphic" look on top of solid a11y foundations.

### Implementation Approach
*   **Typography:** [Inter](https://rsms.me/inter/) for UI, [Geist Mono](https://vercel.com/font) for Code/Terminal mode.
*   **Icons:** [Lucide React](https://lucide.dev/) for clean, consistent SVG icons.
*   **Motion:** `framer-motion` for the complex "Mode Switch" transitions and layout animations.

## Visual Foundation

### Aesthetics (Rich Mode)
*   **Background:** Deep Graphite (#0A0A0A) with subtle radial gradients (Mesh Gradients).
*   **Surface:** Glassmorphism (Backdrop blur 12px, White/10 opacity).
*   **Accent:** Electric Blue (#3B82F6) and Purple (#8B5CF6).

### Aesthetics (Terminal Mode)
*   **Background:** Pure Black (#000000).
*   **Surface:** 1px Solid Borders (Green #00FF00). No blur.
*   **Accent:** Matrix Green (#00FF00).
*   **Font:** Monospace ONLY.

## Design Directions: "The Digital Workbench"

### Concept
The interface represents a high-tech workbench. The "Projects" are tools hanging on the wall. The "Stats" are the workbench gauges.
*   **Hero:** Not a massive photo, but a "Statement of Intent" (Name + Title + Tech Stack).
*   **The Grid:** Highly structured, rigid alignment (Grid).
*   **The Detail:** Overlays the workbench, focusing attention completely on the work.

## User Journeys

### The "5-Minute Recruiter"
1.  **Lands on Home:** Sees "Senior Frontend Engineer" + "Lighthouse Score: 100".
2.  **Scans Projects:** Sees "E-Voting System", "Finance App".
3.  **Hovers "E-Voting":** Card lifts, video preview plays (muted).
4.  **Clicks:** Modal expands (Magic Motion).
5.  **Checks Stack:** "Next.js, Firebase".
6.  **Clicks "X-Ray":** See the "Real-time State Machine" diagram.
7.  **Clicks "Copy Email":** Toast confirms "Copied".
8.  **Leaves.** (Time elapsed: 45s. Impression: "Qualified").

## Component Strategy

### Atoms
*   **`TechBadge`:** Small pill with tech icon. (Variant: `solid` vs `outline`).
*   **`StatusIndicator`:** The pulsing green dot.
*   **`Typography`:** H1, H2, Body, Mono (Context-aware).

### Molecules
*   **`ProjectCard`:** Image + Title + Description + Stack. Handles hover lift.
*   **`ModeToggle`:** The physical switch component.

### Organisms
*   **`ProjectModal`:** The container for details. Handles trapping focus and "X" close.
*   **`HeroSection`:** Name, Intro, and Toggle.

## UX Patterns
*   **Backdrop Blur:** Use extensively in Rich Mode to separate layers.
*   **Skeleton Loading:** If images take >100ms, show a shimmering skeleton shape, not a spinner.

## Responsive & Accessibility
*   **Touch:** All hover states must have a "Tap" equivalent on mobile.
*   **Reduced Motion:** Respect `prefers-reduced-motion` by disabling the "Mode Switch" transition and using a simple fade instead.
*   **Screen Readers:** The "Mode Switch" must announce itself as "View Mode: Terminal" or "View Mode: Rich".
