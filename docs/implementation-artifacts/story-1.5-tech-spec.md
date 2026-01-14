# Technical Specification: Story 1.5 - Responsive Project Grid & Card

**Story Reference:** Epic 1, Story 1.5  
**Epic:** Core Foundation & Portfolio Grid  
**Created:** 2026-01-13  
**Status:** Ready for Implementation

---

## Story Context

### User Story

**As a** Visitor,  
**I want to** view a grid of project cards,  
**So that** I can scan the author's work effectively on any device.

### Acceptance Criteria

1. **Given** The `projects.ts` constant is populated  
   **When** I view the main page below the Hero section  
   **Then** I see a grid of `ProjectCard` components

2. **And** The grid shows 1 column on Mobile, 2 on Tablet, and 3 on Desktop

3. **And** Each card displays the Project Title, Short Description, and Tech Stack tags

---

## Technical Analysis

### Current State Assessment

**Prerequisites:**
- ✅ Story 1.1 completed (Project initialized)
- ✅ Story 1.2 completed (`projects` constant defined)
- ✅ Story 1.3 completed (Design system ready)
- ✅ Story 1.4 completed (Hero section in place)

**Architecture Requirements:**

From `docs/planning-artifacts/architecture.md`:
- **Component Locations:**
  - Grid: `src/components/layout/ProjectGrid.tsx`
  - Card: `src/components/features/ProjectCard.tsx`
- **Pattern:** Named exports, CVA for variants
- **Data:** Import `projects` from `src/constants`

From `docs/planning-artifacts/ux-design-specification.md`:
- **Grid:** Responsive (1/2/3 columns)
- **Card:** Image thumbnail, title, description, tech tags
- **Interaction:** Hover effects, click to open modal (future)
- **Spacing:** Consistent gaps between cards

---

## Implementation Plan

### Phase 1: ProjectCard Component

**Objective:** Create a reusable card component with variants.

#### File: `src/components/features/ProjectCard.tsx`

```typescript
"use client";

import { Project } from "@/types/domain";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * ProjectCard Variants
 * 
 * Defines different visual styles for the card.
 */
const cardVariants = cva(
  // Base styles (always applied)
  "group relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer",
  {
    variants: {
      variant: {
        default: "glass hover:shadow-glow",
        terminal: "border border-accent hover:bg-accent/5",
      },
      size: {
        default: "p-6",
        compact: "p-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ProjectCardProps extends VariantProps<typeof cardVariants> {
  project: Project;
  onClick?: () => void;
}

/**
 * ProjectCard Component
 * 
 * Displays a single project with thumbnail, title, description, and tech stack.
 * Features:
 * - Responsive image with aspect ratio
 * - Hover effects (scale, glow)
 * - Tech stack tags
 * - Theme-aware styling
 */
export const ProjectCard = ({ project, variant, size, onClick }: ProjectCardProps) => {
  const [isTerminal, setIsTerminal] = useState(false);

  useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setIsTerminal(theme === "terminal");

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

  const thumbnail = project.thumbnail || project.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={cn(
        cardVariants({ variant: isTerminal ? "terminal" : variant, size })
      )}
    >
      {/* Thumbnail Image */}
      <div className="relative w-full aspect-video mb-4 overflow-hidden rounded-lg bg-background-secondary">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-foreground-tertiary">
            <svg
              className="w-16 h-16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-2 right-2 px-3 py-1 bg-accent text-background text-xs font-semibold rounded-full">
            {isTerminal ? "[FEATURED]" : "Featured"}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-3">
        {/* Title */}
        <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors line-clamp-2">
          {isTerminal ? `> ${project.title}` : project.title}
        </h3>

        {/* Short Description */}
        <p className="text-sm text-foreground-secondary line-clamp-3">
          {project.shortDescription}
        </p>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.slice(0, 4).map((tech, index) => (
            <span
              key={index}
              className={cn(
                "px-2 py-1 text-xs font-medium rounded transition-colors",
                isTerminal
                  ? "border border-accent/50 text-accent"
                  : "bg-background-tertiary text-foreground-secondary hover:bg-accent/20 hover:text-accent"
              )}
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="px-2 py-1 text-xs font-medium text-foreground-tertiary">
              +{project.techStack.length - 4} more
            </span>
          )}
        </div>

        {/* Links (Optional - for cards without modal) */}
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-sm text-accent hover:underline flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
                Live Demo
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-sm text-accent hover:underline flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                Code
              </a>
            )}
          </div>
        )}
      </div>

      {/* Hover Indicator */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-accent transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
    </motion.article>
  );
};
```

---

### Phase 2: ProjectGrid Component

**Objective:** Create a responsive grid layout for project cards.

#### File: `src/components/layout/ProjectGrid.tsx`

```typescript
"use client";

import { projects, getFeaturedProjects } from "@/constants";
import { ProjectCard } from "@/components/features/ProjectCard";
import { useState } from "react";
import { motion } from "framer-motion";

export interface ProjectGridProps {
  /**
   * Whether to show only featured projects
   */
  featuredOnly?: boolean;
  
  /**
   * Maximum number of projects to display
   */
  limit?: number;
  
  /**
   * Callback when a project card is clicked
   */
  onProjectClick?: (projectId: string) => void;
}

/**
 * ProjectGrid Component
 * 
 * Displays a responsive grid of project cards.
 * Features:
 * - Responsive columns (1/2/3)
 * - Optional filtering (featured only)
 * - Staggered animation on scroll
 * - Empty state handling
 */
export const ProjectGrid = ({
  featuredOnly = false,
  limit,
  onProjectClick,
}: ProjectGridProps) => {
  const displayProjects = featuredOnly
    ? getFeaturedProjects()
    : projects;

  const limitedProjects = limit
    ? displayProjects.slice(0, limit)
    : displayProjects;

  if (limitedProjects.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-foreground-secondary text-lg">
          No projects to display yet.
        </p>
      </div>
    );
  }

  return (
    <section className="w-full">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-12 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          {featuredOnly ? "Featured Projects" : "All Projects"}
        </h2>
        <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
          {featuredOnly
            ? "A selection of my best work showcasing engineering excellence."
            : "Explore my complete portfolio of projects and experiments."}
        </p>
      </motion.div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {limitedProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            onClick={() => onProjectClick?.(project.id)}
          />
        ))}
      </div>

      {/* Show More Button (if limited) */}
      {limit && displayProjects.length > limit && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <button
            onClick={() => {
              // Future: Implement "load more" or navigate to full portfolio page
              console.log("Show more projects");
            }}
            className="px-8 py-3 bg-accent text-background rounded-lg font-medium hover:shadow-glow transition-all duration-300"
          >
            View All Projects ({displayProjects.length})
          </button>
        </motion.div>
      )}
    </section>
  );
};
```

---

### Phase 3: Integration with Home Page

**Objective:** Add ProjectGrid to the home page below Hero.

#### File: `src/app/page.tsx`

```typescript
import { Hero } from "@/components/layout/Hero";
import { ProjectGrid } from "@/components/layout/ProjectGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero />

      {/* Projects Section */}
      <section id="projects" className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <ProjectGrid
          featuredOnly={false}
          onProjectClick={(projectId) => {
            // Future (Epic 2): Open modal with project details
            console.log("Open project:", projectId);
          }}
        />
      </section>
    </main>
  );
}
```

---

### Phase 4: Responsive Grid Testing

**Objective:** Verify grid responsiveness across breakpoints.

**Grid Behavior:**

| Breakpoint | Columns | Gap | Container Padding |
|------------|---------|-----|-------------------|
| < 768px (Mobile) | 1 | 1.5rem (24px) | 1rem (16px) |
| 768px - 1024px (Tablet) | 2 | 2rem (32px) | 1rem (16px) |
| > 1024px (Desktop) | 3 | 2rem (32px) | 1rem (16px) |

**CSS Breakdown:**
```css
/* Mobile: grid-cols-1 */
grid-template-columns: repeat(1, minmax(0, 1fr));

/* Tablet: md:grid-cols-2 */
@media (min-width: 768px) {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

/* Desktop: lg:grid-cols-3 */
@media (min-width: 1024px) {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
```

---

## Validation Criteria

### Visual Validation

**1. Desktop View (>1024px):**
- [ ] Grid shows 3 columns
- [ ] Cards have equal width
- [ ] Gap between cards is consistent (32px)
- [ ] Hover effects work (scale, glow, bottom border)
- [ ] Images load and scale on hover

**2. Tablet View (768px - 1024px):**
- [ ] Grid shows 2 columns
- [ ] Cards maintain aspect ratio
- [ ] No horizontal scrolling

**3. Mobile View (<768px):**
- [ ] Grid shows 1 column
- [ ] Cards are full width (minus padding)
- [ ] Touch targets are large enough (min 44x44px)
- [ ] Text is readable without zooming

**4. Card Content:**
- [ ] Title is bold and prominent
- [ ] Description is truncated to 3 lines (`line-clamp-3`)
- [ ] Tech tags show max 4 items + "+X more"
- [ ] Featured badge appears on featured projects
- [ ] Links (Live Demo, Code) are clickable

**5. Terminal Mode:**
- [ ] Cards have border instead of glassmorphism
- [ ] Tech tags have border style
- [ ] Title has `>` prefix
- [ ] Featured badge shows `[FEATURED]`

### Functional Validation

**1. Click Handling:**
```javascript
// Test in browser console
// Click a card → should log project ID
// Click "Live Demo" → should open in new tab
// Click "Code" → should open GitHub in new tab
```

**2. Animation Test:**
- [ ] Cards fade in on scroll (viewport trigger)
- [ ] Cards scale on hover
- [ ] Animations respect `prefers-reduced-motion`

**3. Empty State:**
```typescript
// Temporarily empty the projects array
export const projects: Project[] = [];
```
- [ ] Shows "No projects to display yet" message

### Performance Checks

**1. Image Loading:**
- [ ] Images use lazy loading (native or Next.js Image)
- [ ] No layout shift when images load (aspect-ratio)
- [ ] Placeholder shown while loading

**2. Animation Performance:**
```javascript
// In DevTools Performance tab
// Record while scrolling
// Check for 60fps (16ms per frame)
```

**3. Bundle Size:**
```bash
npm run build
# Check .next/static/chunks for component size
# ProjectCard + ProjectGrid should be < 10kb
```

---

## Implementation Notes

### Card Interaction Patterns

**Current (Story 1.5):**
- Cards are clickable but don't open modal yet
- External links (Live Demo, Code) work immediately

**Future (Epic 2):**
- Click card → Open modal with full project details
- Modal will use Framer Motion `layoutId` for smooth transition

### Image Strategy

**Placeholder Images:**
For development, use placeholder services:
```typescript
// In projects.ts
images: [
  "https://placehold.co/1200x800/0A0A0A/3B82F6?text=Project+1",
  "https://placehold.co/1200x800/0A0A0A/8B5CF6?text=Project+1+Detail",
],
```

**Production Images:**
- Store in `/public/projects/[project-id]/`
- Use WebP format with JPG fallback
- Recommended size: 1200x800px (3:2 aspect ratio)
- Optimize with tools like Squoosh or ImageOptim

**Future Enhancement (Next.js Image):**
```tsx
import Image from "next/image";

<Image
  src={thumbnail}
  alt={project.title}
  width={600}
  height={400}
  className="w-full h-full object-cover"
  placeholder="blur"
  blurDataURL="data:image/..."
/>
```

### Accessibility Considerations

**Keyboard Navigation:**
- Cards are `<article>` elements (semantic)
- Click handler on card (not just button)
- Links inside cards stop propagation

**Screen Readers:**
- Card title is `<h3>` (proper heading hierarchy)
- Images have descriptive `alt` text
- Tech tags are readable text (not just visual)

**Focus Indicators:**
Add to `globals.css`:
```css
.group:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 4px;
}
```

---

## File Manifest

### Files Created

1. `src/components/features/ProjectCard.tsx` - Card component
2. `src/components/layout/ProjectGrid.tsx` - Grid layout

### Files Modified

1. `src/app/page.tsx` - Add ProjectGrid

### Total Lines Added

- `ProjectCard.tsx`: ~220 lines
- `ProjectGrid.tsx`: ~120 lines
- `page.tsx`: ~10 lines
- **Total: ~350 lines**

---

## Next Steps

**After Story 1.5 Completion:**

1. **Epic 2**: Implement project modal (click card → open detail view)
2. **Epic 3**: Add theme toggle button
3. **Epic 4**: Add social links and contact section

**Potential Enhancements:**
- Add filtering by tech stack
- Add search functionality
- Add sorting options (date, featured, alphabetical)
- Add pagination or infinite scroll

---

## Acceptance Criteria Mapping

| Acceptance Criteria | Implementation | Validation |
|---------------------|----------------|------------|
| Grid of ProjectCard components | Phase 2, 3 | Visual check |
| 1/2/3 columns (Mobile/Tablet/Desktop) | Phase 2 | Responsive testing |
| Display title, description, tech stack | Phase 1 | Content verification |

---

## Complexity Assessment

**Story Complexity:** 6/10

**Rationale:**
- Two components to create (Card + Grid)
- Responsive grid requires testing
- CVA variants add some complexity
- Theme detection logic
- Animation coordination

**Estimated Time:** 3-4 hours

**Risk Level:** Low-Medium
- Well-defined requirements
- No external API dependencies
- Can iterate visually
- Responsive CSS can be tricky

---

## Success Criteria

**Story 1.5 is considered COMPLETE when:**

1. ✅ `ProjectCard.tsx` component created with CVA variants
2. ✅ `ProjectGrid.tsx` component created with responsive grid
3. ✅ Grid shows 1 column on mobile (<768px)
4. ✅ Grid shows 2 columns on tablet (768px-1024px)
5. ✅ Grid shows 3 columns on desktop (>1024px)
6. ✅ Cards display title, description, and tech stack
7. ✅ Hover effects work (scale, glow, border)
8. ✅ Terminal mode styling applies correctly
9. ✅ No accessibility violations (Lighthouse check)
10. ✅ Build succeeds without errors
11. ✅ Changes are committed to Git

---

**Document Status:** Ready for Implementation ✅  
**Last Updated:** 2026-01-13  
**Dependencies:** Story 1.2 (projects), Story 1.3 (Design System), Story 1.4 (Hero)

---

## Epic 1 Completion

With Story 1.5 complete, **Epic 1: Core Foundation & Portfolio Grid** is DONE! ✅

**Epic 1 Achievements:**
- ✅ Project initialized with Next.js 14, TypeScript, Tailwind
- ✅ Type-safe data layer with static constants
- ✅ Comprehensive design system with dual-mode theming
- ✅ Hero section with responsive layout and animations
- ✅ Project grid with responsive cards

**Next Epic:** Epic 2 - The "Zero-Latency" Experience (Project Details)
