# Technical Specification: Story 1.4 - Hero Section Component

**Story Reference:** Epic 1, Story 1.4  
**Epic:** Core Foundation & Portfolio Grid  
**Created:** 2026-01-13  
**Status:** Ready for Implementation

---

## Story Context

### User Story

**As a** Visitor,  
**I want to** see a clear Hero section with the author's name and introduction,  
**So that** I immediately know whose portfolio I am viewing.

### Acceptance Criteria

1. **Given** The Design System is in place  
   **When** I navigate to the home page  
   **Then** I see the `Hero` component rendered at the top

2. **And** It displays the Name, Title, and Introduction text fetched from `src/constants`

3. **And** It is fully responsive (stacks vertically on mobile, horizontally on desktop)

---

## Technical Analysis

### Current State Assessment

**Prerequisites:**
- ✅ Story 1.1 completed (Project initialized)
- ✅ Story 1.2 completed (Personal info constants defined)
- ✅ Story 1.3 completed (Design system ready)
- ✅ `personalInfo` constant available in `src/constants/personal.ts`

**Architecture Requirements:**

From `docs/planning-artifacts/architecture.md`:
- **Component Location:** `src/components/layout/Hero.tsx`
- **Pattern:** Named exports, no default exports
- **Styling:** Use Tailwind utilities mapped to CSS variables
- **Data:** Import from `src/constants`

From `docs/planning-artifacts/ux-design-specification.md`:
- **Layout:** Name + Title on left, Introduction on right (desktop)
- **Typography:** Large, bold name; gradient accent on title
- **Spacing:** Generous padding, clear visual hierarchy
- **Animation:** Subtle fade-in on load

---

## Implementation Plan

### Phase 1: Hero Component Structure

**Objective:** Create the main Hero component with responsive layout.

#### File: `src/components/layout/Hero.tsx`

```typescript
"use client";

import { personalInfo } from "@/constants";
import { motion } from "framer-motion";

/**
 * Hero Section Component
 * 
 * Displays the personal introduction at the top of the homepage.
 * Features:
 * - Responsive layout (stacked on mobile, side-by-side on desktop)
 * - Gradient text effect on title
 * - Fade-in animation on mount
 * - Fully theme-aware (Rich/Terminal modes)
 */
export const Hero = () => {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center px-4 py-16 md:py-24">
      {/* Background Effects (Rich Mode Only) */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl" />
      </div>

      {/* Content Container */}
      <div className="max-w-7xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          {/* Left Column: Name & Title */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gradient"
            >
              {personalInfo.title}
            </motion.h2>

            {/* Optional: CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a
                href="#projects"
                className="px-6 py-3 bg-accent text-background rounded-lg font-medium hover:shadow-glow transition-all duration-300"
              >
                View Projects
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="px-6 py-3 border border-border-accent text-accent rounded-lg font-medium hover:bg-accent/10 transition-all duration-300"
              >
                Download Resume
              </a>
            </motion.div>
          </div>

          {/* Right Column: Introduction */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <div className="prose prose-invert max-w-none">
              <p className="text-lg md:text-xl text-foreground-secondary leading-relaxed whitespace-pre-line">
                {personalInfo.introduction}
              </p>
            </div>

            {/* Optional: Avatar Image */}
            {personalInfo.avatarUrl && (
              <div className="mt-6">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="w-32 h-32 rounded-full border-2 border-accent shadow-glow"
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#projects"
          className="flex flex-col items-center gap-2 text-foreground-tertiary hover:text-accent transition-colors"
        >
          <span className="text-sm font-medium">Scroll to explore</span>
          <svg
            className="w-6 h-6 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </motion.div>
    </section>
  );
};
```

---

### Phase 2: Terminal Mode Variant

**Objective:** Add Terminal-specific styling adjustments.

#### Update: `src/components/layout/Hero.tsx`

Add Terminal mode detection and conditional rendering:

```typescript
"use client";

import { personalInfo } from "@/constants";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const Hero = () => {
  const [isTerminal, setIsTerminal] = useState(false);

  useEffect(() => {
    // Detect theme on mount
    const theme = document.documentElement.getAttribute("data-theme");
    setIsTerminal(theme === "terminal");

    // Listen for theme changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "data-theme") {
          const newTheme = document.documentElement.getAttribute("data-theme");
          setIsTerminal(newTheme === "terminal");
        }
      });
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`relative min-h-[80vh] flex items-center justify-center px-4 py-16 md:py-24 ${
        isTerminal ? "scanlines" : ""
      }`}
    >
      {/* Background Effects (Rich Mode Only) */}
      {!isTerminal && (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl" />
        </div>
      )}

      {/* Terminal Mode ASCII Art (Optional) */}
      {isTerminal && (
        <div className="absolute top-4 right-4 text-accent font-mono text-xs opacity-50">
          <pre>{`
 ____   ___  ____ _____ _____ ___  _     ___ ___  
|  _ \\ / _ \\|  _ \\_   _|  ___/ _ \\| |   |_ _/ _ \\ 
| |_) | | | | |_) || | | |_ | | | | |    | | | | |
|  __/| |_| |  _ < | | |  _|| |_| | |___ | | |_| |
|_|    \\___/|_| \\_\\|_| |_|   \\___/|_____|___\\___/ 
          `}</pre>
        </div>
      )}

      {/* Rest of component... */}
      <div className="max-w-7xl w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          {/* Left Column */}
          <div className="space-y-4">
            {isTerminal && (
              <span className="text-accent font-mono text-sm">$ whoami</span>
            )}
            
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-5xl md:text-6xl lg:text-7xl font-bold text-foreground ${
                isTerminal ? "terminal-cursor" : ""
              }`}
            >
              {personalInfo.name}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gradient"
            >
              {isTerminal ? `> ${personalInfo.title}` : personalInfo.title}
            </motion.h2>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-4 pt-4"
            >
              <a
                href="#projects"
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  isTerminal
                    ? "border border-accent text-accent hover:bg-accent hover:text-background"
                    : "bg-accent text-background hover:shadow-glow"
                }`}
              >
                {isTerminal ? "[View Projects]" : "View Projects"}
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="px-6 py-3 border border-border-accent text-accent rounded-lg font-medium hover:bg-accent/10 transition-all duration-300"
              >
                {isTerminal ? "[Download Resume]" : "Download Resume"}
              </a>
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            {isTerminal && (
              <span className="text-accent font-mono text-sm">$ cat intro.txt</span>
            )}
            
            <div className="prose prose-invert max-w-none">
              <p className="text-lg md:text-xl text-foreground-secondary leading-relaxed whitespace-pre-line">
                {personalInfo.introduction}
              </p>
            </div>

            {personalInfo.avatarUrl && !isTerminal && (
              <div className="mt-6">
                <img
                  src={personalInfo.avatarUrl}
                  alt={personalInfo.name}
                  className="w-32 h-32 rounded-full border-2 border-accent shadow-glow"
                />
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#projects"
          className="flex flex-col items-center gap-2 text-foreground-tertiary hover:text-accent transition-colors"
        >
          <span className="text-sm font-medium">
            {isTerminal ? "↓ scroll ↓" : "Scroll to explore"}
          </span>
          {!isTerminal && (
            <svg
              className="w-6 h-6 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          )}
        </a>
      </motion.div>
    </section>
  );
};
```

---

### Phase 3: Integration with Home Page

**Objective:** Add Hero component to the main page.

#### File: `src/app/page.tsx`

```typescript
import { Hero } from "@/components/layout/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      
      {/* Projects section will be added in Story 1.5 */}
      <section id="projects" className="min-h-screen">
        {/* Placeholder for project grid */}
      </section>
    </main>
  );
}
```

---

### Phase 4: Responsive Testing

**Objective:** Ensure Hero works on all screen sizes.

**Breakpoints to Test:**
- Mobile: 375px (iPhone SE)
- Tablet: 768px (iPad)
- Desktop: 1280px (Standard laptop)
- Large: 1920px (Desktop monitor)

**Responsive Behavior:**

| Screen Size | Layout | Font Size | Spacing |
|-------------|--------|-----------|---------|
| < 768px | Stacked (1 column) | text-5xl | gap-8 |
| 768px - 1024px | Stacked (1 column) | text-6xl | gap-12 |
| > 1024px | Side-by-side (2 columns) | text-7xl | gap-16 |

---

## Validation Criteria

### Visual Validation

**1. Desktop View (>1024px):**
- [ ] Name and title on left, introduction on right
- [ ] Name is large and bold (text-7xl)
- [ ] Title has gradient effect
- [ ] CTA buttons are visible and clickable
- [ ] Background blur effects visible (Rich mode)
- [ ] Scroll indicator at bottom center

**2. Mobile View (<768px):**
- [ ] Content stacks vertically
- [ ] Font sizes scale down appropriately
- [ ] Buttons stack or wrap
- [ ] Padding is sufficient on small screens
- [ ] Text remains readable

**3. Terminal Mode:**
- [ ] Background effects disappear
- [ ] ASCII art appears (optional)
- [ ] Terminal prompts (`$ whoami`, `$ cat intro.txt`) visible
- [ ] Buttons have border style instead of filled
- [ ] Scanlines effect visible

### Functional Validation

**1. Animation Test:**
```javascript
// In browser console
// Reload page and observe:
// - Fade-in animation on mount
// - Staggered animation (name → title → buttons → intro)
// - Smooth transitions (no jank)
```

**2. Link Test:**
- [ ] "View Projects" scrolls to #projects section
- [ ] "Download Resume" triggers download
- [ ] Scroll indicator scrolls to #projects

**3. Theme Toggle Test:**
- [ ] Switch to Terminal mode → Hero updates styling
- [ ] Switch back to Rich mode → Hero restores glassmorphism
- [ ] No layout shift during theme change

### Accessibility Checks

**1. Semantic HTML:**
```bash
# Check with axe DevTools or Lighthouse
# Expected: No accessibility violations
```

**2. Keyboard Navigation:**
- [ ] Tab to "View Projects" button
- [ ] Tab to "Download Resume" button
- [ ] Tab to scroll indicator
- [ ] Enter key activates links

**3. Screen Reader:**
- [ ] Name is announced as heading level 1
- [ ] Title is announced as heading level 2
- [ ] Introduction text is readable
- [ ] Buttons have descriptive labels

---

## Implementation Notes

### Animation Performance

**Framer Motion Best Practices:**
- Use `transform` properties (x, y, scale) for GPU acceleration
- Avoid animating `width`, `height`, `top`, `left`
- Use `will-change` sparingly (Framer Motion handles this)

**Reduce Motion:**
Already handled by `globals.css` media query.

### Content Guidelines

**Name:**
- Keep to 1-2 words for best visual impact
- Use full name or professional alias

**Title:**
- 3-6 words recommended
- Focus on role + specialty (e.g., "Senior Full-Stack Engineer")

**Introduction:**
- 2-3 paragraphs maximum
- Use markdown formatting (bold, italic) for emphasis
- Keep under 200 words for scannability

### Image Optimization

**Avatar Image:**
- Size: 256x256px (displayed at 128x128)
- Format: WebP (fallback to JPG)
- Location: `/public/images/avatar.webp`

**Future Enhancement:**
Use `next/image` for automatic optimization:

```tsx
import Image from "next/image";

<Image
  src={personalInfo.avatarUrl}
  alt={personalInfo.name}
  width={128}
  height={128}
  className="rounded-full border-2 border-accent shadow-glow"
/>
```

---

## File Manifest

### Files Created

1. `src/components/layout/Hero.tsx` - Hero component

### Files Modified

1. `src/app/page.tsx` - Add Hero to home page

### Total Lines Added

- `Hero.tsx`: ~200 lines
- `page.tsx`: ~15 lines
- **Total: ~215 lines**

---

## Next Steps

**After Story 1.4 Completion:**

1. **Story 1.5**: Create Project Grid below Hero
2. **Epic 4**: Add Social Links to Hero or Footer
3. **Epic 3**: Add Theme Toggle button to Hero

**Potential Enhancements:**
- Add typing animation for title
- Add particle effects background (Rich mode)
- Add terminal boot sequence (Terminal mode)

---

## Acceptance Criteria Mapping

| Acceptance Criteria | Implementation | Validation |
|---------------------|----------------|------------|
| Hero component rendered at top | Phase 3 | Visual check |
| Displays name, title, intro from constants | Phase 1 | Content verification |
| Fully responsive | Phase 1 | Responsive testing |

---

## Complexity Assessment

**Story Complexity:** 5/10

**Rationale:**
- Straightforward component structure
- Framer Motion adds some complexity
- Responsive design requires testing
- Theme detection logic is moderate

**Estimated Time:** 2-3 hours

**Risk Level:** Low
- Well-defined requirements
- No external API dependencies
- Easy to iterate visually

---

## Success Criteria

**Story 1.4 is considered COMPLETE when:**

1. ✅ `Hero.tsx` component created in `src/components/layout/`
2. ✅ Component displays name, title, and introduction from `personalInfo`
3. ✅ Responsive layout works on mobile, tablet, and desktop
4. ✅ Fade-in animation plays on page load
5. ✅ CTA buttons are functional
6. ✅ Terminal mode styling applies correctly
7. ✅ No accessibility violations (Lighthouse check)
8. ✅ Hero is integrated into home page
9. ✅ Build succeeds without errors
10. ✅ Changes are committed to Git

---

**Document Status:** Ready for Implementation ✅  
**Last Updated:** 2026-01-13  
**Dependencies:** Story 1.2 (personalInfo), Story 1.3 (Design System)
