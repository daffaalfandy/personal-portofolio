---
title: 'Epic 4: Engagement & Conversion - Social Links, Email Copy, Contact Section'
slug: 'epic-4-engagement-conversion'
created: '2026-01-14'
status: 'Completed'
stepsCompleted: [1, 2, 3, 4]

## Review Notes
- Adversarial review completed
- Findings: 6 total, 4 fixed (via auto-fix), 2 skipped (false positives/duplicates)
- Resolution approach: auto-fix
tech_stack:
  - Next.js 14 (App Router)
  - React 18
  - TypeScript (Strict Mode)
  - Tailwind CSS (CSS Variables)
  - Framer Motion 12
  - Zustand 5 (with persist middleware)
  - lucide-react (to be installed)
files_to_modify:
  - src/app/page.tsx
  - package.json
files_to_create:
  - src/components/features/SocialLinks.tsx
  - src/components/features/CopyEmailButton.tsx
  - src/components/ui/Toast.tsx
  - src/components/layout/ContactSection.tsx
code_patterns:
  - Named exports only (no default exports except Next.js pages)
  - Theme detection via Zustand selector - const isTerminal = useUIStore((s) => s.isTerminal)
  - Conditional styling - className={isTerminal ? "terminal" : "rich"}
  - CVA for component variants with theme-aware overrides
  - Framer Motion for all animations (motion.div, whileHover, whileTap)
  - cn() utility for conditional classes
  - Client components marked with "use client"
  - Accessibility - ARIA labels, screen reader announcements, keyboard navigation
test_patterns:
  - Manual testing (no test framework configured)
  - Build validation with npm run build
  - Visual testing across themes (Rich/Terminal)
  - Responsive testing (mobile, tablet, desktop)
  - Accessibility testing (keyboard, screen readers)
---

# Tech-Spec: Epic 4: Engagement & Conversion

**Created:** 2026-01-14

## Overview

### Problem Statement

Visitors can view the portfolio and explore projects, but have no clear, frictionless way to connect professionally or initiate contact. The portfolio lacks visible social proof (GitHub, LinkedIn) and a quick contact method, reducing conversion opportunities from interested recruiters or collaborators.

### Solution

Implement a complete engagement layer consisting of three integrated components:
1. **Social Links Component**: Display GitHub and LinkedIn with theme-aware icons and hover effects
2. **Copy Email Action**: One-click clipboard copy with toast notification feedback
3. **Contact Section**: Dedicated section between Projects and footer, combining social links and email copy action

All components will be fully theme-aware (Rich vs Terminal modes) and follow existing architectural patterns (Zustand for state, Framer Motion for animations, CSS variables for theming).

### Scope

**In Scope:**
- Install `lucide-react` for icon library (GitHub, LinkedIn, Mail, ExternalLink icons)
- Create `SocialLinks` component with theme-aware styling and hover effects
- Create `CopyEmailButton` component with clipboard API integration
- Create custom `Toast` component for "Email Copied" notifications
- Create `ContactSection` component integrating social links and email action
- Add Contact section to main page between Projects and footer
- Implement accessibility features (keyboard navigation, screen reader announcements, ARIA labels)
- Theme-aware styling for both Rich mode (glassmorphism, glow effects) and Terminal mode (green borders, monospace)
- Smooth animations using Framer Motion (fade-in, hover effects)

**Out of Scope:**
- Contact form with backend API (not in Epic 4 requirements)
- Additional social platforms beyond GitHub and LinkedIn
- Email validation or mailto link handling
- Analytics tracking for social link clicks (can be added later)
- Share functionality or social media embeds

## Context for Development

### Codebase Patterns

**Component Architecture:**
- Components use named exports (no default exports except Next.js pages)
  - Example: `export const SocialLinks = () => { ... }`
- Theme detection via Zustand selector: `const isTerminal = useUIStore((s) => s.isTerminal)`
- Conditional styling pattern: `className={isTerminal ? "terminal-styles" : "rich-styles"}`
- Framer Motion animations for all interactive elements
- Co-location: Component-specific helpers in same file or folder
- Client components MUST have `"use client"` directive at top
- Hydration safety: Use `useState` + `useEffect` for client-only features (see ThemeToggle pattern)

**Styling Patterns:**
- All colors use CSS variables from `globals.css` (e.g., `bg-background`, `text-accent`)
- Reusable atoms use `class-variance-authority` (CVA) for variants
  - Pattern: Define variants object with `variant` and `size` keys
  - Override variant based on theme: `variant: isTerminal ? "terminal" : variant`
- Conditional classes use `cn()` utility from `@/lib/utils`
  - Example: `cn("base-class", isTerminal && "terminal-class", !isTerminal && "rich-class")`
- Terminal mode: Remove glassmorphism, use solid borders, monospace font
  - Border pattern: `border border-accent text-accent hover:bg-accent hover:text-background`
- Rich mode: Glassmorphism (`backdrop-blur`), glow effects (`shadow-glow`), smooth gradients
  - Glass pattern: `glass` class (defined in globals.css)
  - Glow pattern: `hover:shadow-glow`

**State Management:**
- Zustand store (`useUIStore`) for global UI state
- Always use specific selectors to prevent re-renders: `useUIStore((s) => s.field)`
  - ✅ Good: `const isTerminal = useUIStore((s) => s.isTerminal)`
  - ❌ Bad: `const { isTerminal } = useUIStore()`
- Local component state (`useState`) for ephemeral UI (hover states, toast visibility)
- No prop drilling - use Zustand for cross-component state

**Animation Patterns (Framer Motion):**
- Fade-in on mount: `initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}`
- Hover effects: `whileHover={{ scale: 1.05 }}` or `whileHover={{ scale: 1.02 }}`
- Tap feedback: `whileTap={{ scale: 0.95 }}`
- Stagger children: Use `viewport={{ once: true, margin: "-100px" }}` for scroll animations
- Exit animations: Wrap with `<AnimatePresence>` for unmount animations

**Data Layer:**
- Static content from `src/constants/` (already have `social.ts` with `socialLinks` array and `getEmailAddress()` helper)
- TypeScript interfaces from `src/types/domain.ts` (already have `SocialLink` interface)
- Helper functions co-located with data (e.g., `getEmailAddress()` in `social.ts`)

**Accessibility Patterns:**
- ARIA labels on all interactive elements: `aria-label="descriptive text"`
- Screen reader announcements: `<div role="status" aria-live="polite" aria-atomic="true" className="sr-only">{message}</div>`
- Keyboard navigation: All clickable elements must be `<button>` or `<a>` with proper focus states
- Focus indicators: Ensure visible focus rings (don't use `outline-none` without replacement)
- External links: Always include `target="_blank"` and `rel="noopener noreferrer"`

### Files to Reference

| File | Purpose | Key Patterns to Reference |
| ---- | ------- | ------------------------- |
| `src/constants/social.ts` | Social links data (GitHub, LinkedIn, Email) and helper functions | `socialLinks` array structure, `getEmailAddress()` helper, `getSocialLink()` helper |
| `src/types/domain.ts` | `SocialLink` interface definition | TypeScript interface for social links with platform, label, url, icon, order fields |
| `src/store/useUIStore.ts` | Global UI state (theme detection) | Zustand store pattern, `isTerminal` state, specific selectors |
| `src/app/globals.css` | CSS variables for theming (Rich/Terminal modes) | CSS variable naming, `[data-theme="terminal"]` overrides, `.glass` class, `.text-gradient` class |
| `src/components/features/ThemeToggle.tsx` | Reference for theme-aware component pattern | Hydration safety (`useState` + `useEffect`), screen reader announcements, theme-based conditional rendering |
| `src/components/layout/Hero.tsx` | Reference for Framer Motion animations and theme-aware styling | `motion.div` usage, `initial/animate` props, conditional Terminal mode elements, responsive layout |
| `src/components/features/ProjectCard.tsx` | Reference for hover effects and CVA usage | CVA variant definition, theme-based variant override, `whileHover` effects, external link pattern |
| `src/app/page.tsx` | Main page where Contact section will be added | Page structure, section layout, Suspense usage |
| `src/lib/utils.ts` | `cn()` utility for conditional classes | Merging Tailwind classes without conflicts |
| `tailwind.config.ts` | Tailwind configuration | CSS variable mappings, z-index layers, animation keyframes |

### Technical Decisions

**Icon Library: lucide-react**
- Rationale: Lightweight (~1kb per icon), tree-shakeable, matches performance budget
- Icons needed: `Github`, `Linkedin`, `Mail`, `ExternalLink`, `Check`, `Copy`
- Installation: `npm install lucide-react`

**Toast Implementation: Custom Component**
- Rationale: Zero external dependencies, full control over styling and animations
- Pattern: Fixed-position div with Framer Motion fade/slide animations
- State: Local `useState` for visibility, auto-dismiss after 3 seconds
- Accessibility: ARIA live region for screen reader announcements

**Contact Section Placement: Between Projects and Footer**
- Rationale: Semantic HTML (`<section id="contact">`), clear call-to-action after viewing work
- Layout: Centered content, max-width container, responsive padding
- Visual separation: Subtle border or spacing to distinguish from projects

**Social Links Placement: Only in Contact Section**
- Rationale: Keeps Hero focused on introduction and CTA buttons, avoids duplication
- Future: Can easily add to Hero later if needed (component is reusable)

**Terminal Mode Styling: Green Bordered Buttons**
- Rationale: Consistent with existing Terminal mode patterns (ThemeToggle, Hero buttons)
- Pattern: `border border-accent text-accent hover:bg-accent hover:text-background`
- No glassmorphism, no shadows, monospace font

## Implementation Plan

### Tasks

#### Phase 1: Setup & Dependencies

- [ ] **Task 1: Install lucide-react icon library**
  - **File**: `package.json`
  - **Action**: Run `npm install lucide-react` to add icon library
  - **Verification**: Confirm `lucide-react` appears in dependencies
  - **Notes**: This is a prerequisite for all icon-based components

#### Phase 2: Core Components (Bottom-Up)

- [ ] **Task 2: Create Toast notification component**
  - **File**: `src/components/ui/Toast.tsx` (NEW)
  - **Action**: Create reusable toast component with:
    - Props: `message` (string), `isVisible` (boolean), `onClose` (function), `duration` (number, default 3000ms)
    - Framer Motion fade + slide-up animation
    - Auto-dismiss with `setTimeout`
    - Fixed positioning (bottom-right to avoid PerformanceHUD/ThemeToggle)
    - ARIA live region for screen reader announcements
    - Theme-aware styling (Rich: glassmorphism + glow, Terminal: green border)
  - **Pattern Reference**: ThemeToggle.tsx for screen reader announcements, ProjectCard.tsx for motion patterns
  - **Notes**: 
    - Use `z-popover` (1300) for z-index
    - Position: `fixed bottom-4 right-4`
    - Include success icon (Check from lucide-react)

- [ ] **Task 3: Create SocialLinks component**
  - **File**: `src/components/features/SocialLinks.tsx` (NEW)
  - **Action**: Create social links component with:
    - Import `Github`, `Linkedin`, `ExternalLink` from `lucide-react`
    - Import `socialLinks` from `@/constants/social`
    - Filter to only show GitHub and LinkedIn (exclude email, website)
    - Map over filtered links to render icon buttons
    - Theme-aware styling with CVA variants
    - Framer Motion hover effects (`whileHover={{ scale: 1.05 }}`)
    - External link attributes (`target="_blank" rel="noopener noreferrer"`)
    - ARIA labels for each link
  - **Pattern Reference**: ProjectCard.tsx for CVA usage and external links, ThemeToggle.tsx for button styling
  - **CVA Variants**:
    - `variant: "default"` → Rich mode: `glass hover:shadow-glow`
    - `variant: "terminal"` → Terminal mode: `border border-accent text-accent hover:bg-accent hover:text-background`
  - **Notes**:
    - Use `flex gap-4` for horizontal layout
    - Icon size: `w-6 h-6`
    - Button size: `w-12 h-12 rounded-lg`

- [ ] **Task 4: Create CopyEmailButton component**
  - **File**: `src/components/features/CopyEmailButton.tsx` (NEW)
  - **Action**: Create email copy button with:
    - Import `Mail`, `Copy`, `Check` from `lucide-react`
    - Import `getEmailAddress` from `@/constants/social`
    - Import `Toast` component
    - Local state: `isCopied` (boolean), `showToast` (boolean)
    - Clipboard API: `navigator.clipboard.writeText()`
    - Icon toggle: Show `Check` for 2s after copy, then revert to `Copy`
    - Toast trigger: Show "Email Copied!" toast on successful copy
    - Theme-aware styling with CVA variants (same as SocialLinks)
    - Framer Motion hover/tap effects
    - ARIA label: "Copy email address"
  - **Pattern Reference**: ThemeToggle.tsx for button pattern, ProjectCard.tsx for CVA
  - **Error Handling**: Fallback to `document.execCommand('copy')` if Clipboard API unavailable
  - **Notes**:
    - Button should show email text on desktop, icon-only on mobile
    - Use `hidden md:inline` for email text

#### Phase 3: Integration Components

- [ ] **Task 5: Create ContactSection component**
  - **File**: `src/components/layout/ContactSection.tsx` (NEW)
  - **Action**: Create contact section container with:
    - Import `SocialLinks` and `CopyEmailButton`
    - Semantic HTML: `<section id="contact">`
    - Framer Motion fade-in on scroll (`whileInView`)
    - Responsive layout:
      - Mobile: Stacked vertically (`flex-col`)
      - Desktop: Horizontal (`flex-row items-center justify-between`)
    - Max-width container: `max-w-7xl mx-auto`
    - Padding: `px-4 py-16 md:py-24`
    - Visual separation: Top border or subtle background
    - Heading: "Let's Connect" (Rich) or "> CONTACT" (Terminal)
    - Subheading: Brief CTA text
  - **Pattern Reference**: Hero.tsx for section structure and motion patterns
  - **Layout Structure**:
    ```
    [Heading + Subheading]
    [SocialLinks] [CopyEmailButton]
    ```
  - **Notes**:
    - Use `space-y-8` for vertical spacing
    - Theme-aware heading styles

#### Phase 4: Page Integration

- [ ] **Task 6: Add ContactSection to main page**
  - **File**: `src/app/page.tsx`
  - **Action**: 
    - Import `ContactSection` from `@/components/layout/ContactSection`
    - Add `<ContactSection />` after the Projects section (line ~38, after `</section>`)
    - Ensure proper spacing between sections
  - **Placement**: Between Projects section and ProjectModal
  - **Notes**:
    - No additional wrapper needed
    - ContactSection handles its own container/padding

#### Phase 5: Validation & Polish

- [ ] **Task 7: Visual validation across themes**
  - **Action**: 
    - Start dev server (`npm run dev`)
    - Test Rich mode:
      - Verify glassmorphism effects on buttons
      - Check glow effects on hover
      - Confirm smooth animations
    - Test Terminal mode:
      - Verify green borders and text
      - Check monospace font application
      - Confirm no glassmorphism/blur effects
    - Test responsive breakpoints (320px, 768px, 1280px)
  - **Notes**: Use browser DevTools for responsive testing

- [ ] **Task 8: Accessibility & build validation**
  - **Action**:
    - **Keyboard Navigation**: Tab through all interactive elements, verify focus indicators
    - **Screen Reader**: Test with VoiceOver (Mac) or NVDA (Windows)
      - Verify ARIA labels are announced
      - Verify toast announcements work
    - **Clipboard**: Test email copy in Chrome, Firefox, Safari
    - **Build**: Run `npm run build` to ensure no TypeScript errors
    - **Performance**: Check bundle size impact (should be minimal)
  - **Success Criteria**:
    - All elements keyboard accessible
    - No console errors or warnings
    - Build completes successfully
    - Bundle size increase < 10kb

### Acceptance Criteria

#### Story 4.1: Social Links Component

- [ ] **AC 4.1.1**: Given I am viewing the Contact section, when the page loads, then I should see GitHub and LinkedIn icons displayed horizontally
- [ ] **AC 4.1.2**: Given I am in Rich Mode, when I hover over a social link, then it should display a glow effect and scale slightly (1.05x)
- [ ] **AC 4.1.3**: Given I am in Terminal Mode, when I view social links, then they should have green borders and monospace text with no glassmorphism
- [ ] **AC 4.1.4**: Given I click a social link, when the link opens, then it should open in a new tab with proper security attributes (`rel="noopener noreferrer"`)
- [ ] **AC 4.1.5**: Given I use keyboard navigation, when I tab to a social link, then it should show a visible focus indicator
- [ ] **AC 4.1.6**: Given I use a screen reader, when I focus on a social link, then it should announce the platform name (e.g., "GitHub" or "LinkedIn")

#### Story 4.2: Copy Email Action

- [ ] **AC 4.2.1**: Given I see the email copy button, when I click it, then the email address should be copied to my clipboard
- [ ] **AC 4.2.2**: Given I successfully copy the email, when the copy completes, then a toast notification saying "Email Copied!" should appear in the bottom-right corner
- [ ] **AC 4.2.3**: Given the toast is visible, when 3 seconds pass, then the toast should automatically fade out and disappear
- [ ] **AC 4.2.4**: Given I click the copy button, when the copy succeeds, then the button icon should change from Copy to Check for 2 seconds, then revert
- [ ] **AC 4.2.5**: Given I am in Rich Mode, when I hover over the email button, then it should show glassmorphism and glow effects
- [ ] **AC 4.2.6**: Given I am in Terminal Mode, when I view the email button, then it should have a green border with monospace font
- [ ] **AC 4.2.7**: Given I am on mobile (< 768px), when I view the email button, then it should show only the icon without text
- [ ] **AC 4.2.8**: Given I am on desktop (>= 768px), when I view the email button, then it should show both the icon and email text
- [ ] **AC 4.2.9**: Given the Clipboard API is unavailable, when I click the copy button, then it should fallback to `document.execCommand('copy')` gracefully
- [ ] **AC 4.2.10**: Given I use a screen reader, when the toast appears, then it should announce "Email Copied!" via ARIA live region

#### Story 4.3: Contact Section Integration

- [ ] **AC 4.3.1**: Given I scroll to the bottom of the Projects section, when I continue scrolling, then I should see a dedicated "Contact" section
- [ ] **AC 4.3.2**: Given I view the Contact section, when it appears, then it should include both the Social Links and Copy Email button
- [ ] **AC 4.3.3**: Given I am in Rich Mode, when I view the Contact section, then it should display "Let's Connect" as the heading with gradient text
- [ ] **AC 4.3.4**: Given I am in Terminal Mode, when I view the Contact section, then it should display "> CONTACT" as the heading in green monospace
- [ ] **AC 4.3.5**: Given I am on mobile (< 768px), when I view the Contact section, then the social links and email button should stack vertically
- [ ] **AC 4.3.6**: Given I am on desktop (>= 768px), when I view the Contact section, then the content should be laid out horizontally with proper spacing
- [ ] **AC 4.3.7**: Given I scroll the Contact section into view, when it enters the viewport, then it should fade in with a smooth animation
- [ ] **AC 4.3.8**: Given I switch themes (Rich ↔ Terminal), when the theme changes, then the Contact section should instantly update its styling without page reload

#### Cross-Story Integration

- [ ] **AC 4.4.1**: Given I navigate through the entire page, when I reach the Contact section, then it should be positioned between the Projects section and the footer/modal
- [ ] **AC 4.4.2**: Given I test the page build, when I run `npm run build`, then there should be no TypeScript errors or warnings
- [ ] **AC 4.4.3**: Given I check the bundle size, when lucide-react is added, then the total bundle size increase should be less than 10kb (tree-shaking should work)
- [ ] **AC 4.4.4**: Given I test accessibility, when I navigate with keyboard only, then I should be able to access all social links and the email button using Tab and Enter keys

## Additional Context

### Dependencies

**New Dependencies:**
- `lucide-react` (^0.400.0 or latest) - Icon library

**Existing Dependencies:**
- `framer-motion` - Animations
- `zustand` - State management
- `tailwindcss` - Styling
- `class-variance-authority` - Component variants
- `clsx` / `tailwind-merge` - Conditional classes

### Testing Strategy

**Component-Level Testing:**

1. **Toast Component**:
   - Verify auto-dismiss timer works correctly (3 seconds)
   - Test manual close functionality
   - Verify ARIA live region announces message
   - Test theme-aware styling (Rich vs Terminal)
   - Verify z-index doesn't conflict with other fixed elements

2. **SocialLinks Component**:
   - Verify only GitHub and LinkedIn are displayed
   - Test external link attributes (`target="_blank" rel="noopener noreferrer"`)
   - Verify hover animations (scale 1.05x)
   - Test keyboard navigation (Tab, Enter)
   - Verify ARIA labels are present and descriptive

3. **CopyEmailButton Component**:
   - Test clipboard copy functionality
   - Verify icon toggle (Copy → Check → Copy)
   - Test toast trigger on successful copy
   - Verify fallback for browsers without Clipboard API
   - Test responsive text visibility (hidden on mobile, visible on desktop)

4. **ContactSection Component**:
   - Verify responsive layout (vertical on mobile, horizontal on desktop)
   - Test scroll-triggered fade-in animation
   - Verify theme-aware heading text
   - Test integration of child components (SocialLinks, CopyEmailButton)

**Integration Testing:**

1. **Page Integration**:
   - Verify Contact section appears after Projects section
   - Test section doesn't interfere with modal functionality
   - Verify proper spacing and visual hierarchy

2. **Theme Switching**:
   - Test all components update instantly when theme changes
   - Verify no layout shifts or flashing during theme transition
   - Test localStorage persistence of theme preference

**Cross-Browser Testing:**
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

**Responsive Testing Breakpoints:**
- Mobile: 320px, 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1920px

**Accessibility Testing:**
- Keyboard navigation (Tab, Shift+Tab, Enter, Space)
- Screen reader testing (VoiceOver on Mac, NVDA on Windows)
- Focus indicators visible and clear
- Color contrast meets WCAG AA standards
- ARIA labels and live regions function correctly

**Performance Testing:**
- Bundle size analysis (before/after lucide-react)
- Lighthouse performance score (should remain > 95)
- First Contentful Paint (should remain < 1.5s)
- No layout shifts (CLS should remain < 0.1)

**Build Validation:**
- Run `npm run build` - must complete without errors
- Check for TypeScript type errors
- Verify no console warnings in production build
- Test production build locally with `npm run start`

### Notes

**Implementation Tips:**

1. **Component Order**: Build components bottom-up (Toast → SocialLinks → CopyEmailButton → ContactSection) to avoid dependency issues
2. **Icon Imports**: Import icons individually from lucide-react for optimal tree-shaking: `import { Github, Linkedin } from 'lucide-react'`
3. **Email Data**: The `getEmailAddress()` helper in `social.ts` already strips the `mailto:` prefix, perfect for clipboard copy
4. **Theme Detection**: Always use the Zustand selector pattern to avoid unnecessary re-renders
5. **Hydration**: For client-only features (clipboard, toast), use the `useState` + `useEffect` pattern from ThemeToggle.tsx

**Potential Risks & Mitigation:**

1. **Risk**: Clipboard API not supported in older browsers
   - **Mitigation**: Implement fallback to `document.execCommand('copy')` with proper error handling
   
2. **Risk**: Toast overlaps with PerformanceHUD or ThemeToggle
   - **Mitigation**: Position toast at `bottom-4 right-4`, other elements are at `top-4 right-4`

3. **Risk**: lucide-react increases bundle size significantly
   - **Mitigation**: Import icons individually (not `import * from 'lucide-react'`), verify tree-shaking works

4. **Risk**: FOUC (Flash of Unstyled Content) when theme loads
   - **Mitigation**: Theme is already initialized in layout.tsx via inline script, no additional work needed

5. **Risk**: Accessibility issues with toast announcements
   - **Mitigation**: Use ARIA live region with `role="status" aria-live="polite" aria-atomic="true"`

**Future Considerations (Out of Scope):**

1. **Contact Form**: Could add a full contact form with backend API (Vercel Serverless Function or third-party service like Formspree)
2. **Social Sharing**: Add share buttons for Twitter, Facebook, etc.
3. **Analytics**: Track social link clicks and email copy events with Vercel Analytics
4. **More Platforms**: Add Twitter, Instagram, or other social platforms
5. **Email Validation**: Add visual feedback if email format is invalid (though unlikely since it's from constants)
6. **Copy Confirmation**: Add haptic feedback on mobile devices when email is copied
7. **Toast Queue**: If multiple toasts are triggered, queue them instead of overlapping
8. **Dark Mode Toggle**: Currently theme toggle is Rich/Terminal, could add separate dark/light mode

**Design Decisions:**

- **Toast Position**: Bottom-right chosen to avoid conflict with top-right UI elements (ThemeToggle, PerformanceHUD)
- **Social Links Only**: Limited to GitHub and LinkedIn per user preference, keeps focus on professional networking
- **No Footer**: Contact section serves as the footer, no separate footer component needed
- **Responsive Strategy**: Mobile-first approach with stacked layout, expanding to horizontal on desktop
- **Icon Size**: 24px (w-6 h-6) chosen for balance between visibility and aesthetics
