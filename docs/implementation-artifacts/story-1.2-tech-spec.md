# Technical Specification: Story 1.2 - Static Content Data Layer

**Story Reference:** Epic 1, Story 1.2  
**Epic:** Core Foundation & Portfolio Grid  
**Created:** 2026-01-13  
**Status:** Ready for Implementation

---

## Story Context

### User Story

**As a** Developer,  
**I want to** define the strict TypeScript interfaces and populate the initial content constants,  
**So that** the application has a type-safe "Single Source of Truth" for all data.

### Acceptance Criteria

1. **Given** The project is initialized  
   **When** I create `src/types/domain.ts` with interfaces for `Project`, `Social`, `Skill`, and `Experience`  
   **Then** The TypeScript compiler should validate the data without errors

2. **And** I populate `src/constants/projects.ts` with dummy or real project data conforming to the `Project` interface

3. **And** The data should be exportable for use in components

---

## Technical Analysis

### Current State Assessment

**Prerequisites:**
- ✅ Story 1.1 completed (Project initialized with TypeScript)
- ✅ `src/types/` directory exists
- ✅ `src/constants/` directory exists
- ✅ TypeScript strict mode enabled

**Architecture Requirements:**

From `docs/planning-artifacts/architecture.md`:
- **Data Schema:** TypeScript Interfaces (compile-time validation)
- **CMS Approach:** Git-based ("GitOps")
- **Anti-Pattern:** Avoid runtime validation (Zod) for trusted static data

From `docs/planning-artifacts/prd.md`:
- Projects must support: Title, Description, Tech Stack, Live Link, Repo Link, Image Gallery
- Social links: GitHub, LinkedIn
- Skills/Tech Stack: Categorized by type

---

## Implementation Plan

### Phase 1: Core Type Definitions

**Objective:** Create comprehensive TypeScript interfaces for all domain entities.

#### File: `src/types/domain.ts`

```typescript
/**
 * Domain Type Definitions
 * 
 * This file contains all core interfaces for the portfolio application.
 * These types enforce the "GitOps" content structure and provide
 * compile-time safety for all static data.
 */

// ============================================================================
// Project Types
// ============================================================================

/**
 * Represents a single project in the portfolio
 */
export interface Project {
  /** Unique identifier (kebab-case, used in URLs) */
  id: string;
  
  /** Display title of the project */
  title: string;
  
  /** Short description for card view (max ~100 chars recommended) */
  shortDescription: string;
  
  /** Full description for modal view (supports markdown) */
  fullDescription: string;
  
  /** Array of technology tags (e.g., ["Next.js", "TypeScript"]) */
  techStack: string[];
  
  /** URL to live deployment (optional) */
  liveUrl?: string;
  
  /** URL to source code repository (optional) */
  repoUrl?: string;
  
  /** Array of image URLs for gallery (at least 1 required) */
  images: string[];
  
  /** Thumbnail image URL (first image if not specified) */
  thumbnail?: string;
  
  /** Project completion/publish date */
  date: string; // ISO 8601 format: "2024-01-15"
  
  /** Whether to feature this project (for filtering/sorting) */
  featured?: boolean;
  
  /** Project category for filtering */
  category?: ProjectCategory;
  
  /** Display order (lower numbers appear first) */
  order?: number;
}

/**
 * Project categories for filtering
 */
export type ProjectCategory = 
  | "web-app"
  | "mobile-app"
  | "library"
  | "tool"
  | "design"
  | "other";

// ============================================================================
// Social Link Types
// ============================================================================

/**
 * Represents a social media or professional link
 */
export interface SocialLink {
  /** Platform identifier */
  platform: SocialPlatform;
  
  /** Display label */
  label: string;
  
  /** Full URL to profile */
  url: string;
  
  /** Icon name (for icon library) or custom SVG path */
  icon?: string;
  
  /** Display order */
  order?: number;
}

/**
 * Supported social platforms
 */
export type SocialPlatform = 
  | "github"
  | "linkedin"
  | "twitter"
  | "email"
  | "website"
  | "other";

// ============================================================================
// Skill Types
// ============================================================================

/**
 * Represents a technical skill or technology
 */
export interface Skill {
  /** Skill name */
  name: string;
  
  /** Skill category */
  category: SkillCategory;
  
  /** Proficiency level (1-5, optional) */
  level?: 1 | 2 | 3 | 4 | 5;
  
  /** Icon name or URL (optional) */
  icon?: string;
  
  /** Display order within category */
  order?: number;
}

/**
 * Skill categories for grouping
 */
export type SkillCategory = 
  | "frontend"
  | "backend"
  | "database"
  | "devops"
  | "design"
  | "other";

// ============================================================================
// Experience Types
// ============================================================================

/**
 * Represents work experience or education
 */
export interface Experience {
  /** Unique identifier */
  id: string;
  
  /** Company or institution name */
  organization: string;
  
  /** Job title or degree */
  title: string;
  
  /** Start date */
  startDate: string; // ISO 8601: "2024-01"
  
  /** End date (null for current position) */
  endDate: string | null;
  
  /** Description or achievements (supports markdown) */
  description: string;
  
  /** Location (optional) */
  location?: string;
  
  /** Type of experience */
  type: ExperienceType;
  
  /** Display order */
  order?: number;
}

/**
 * Experience types
 */
export type ExperienceType = "work" | "education" | "volunteer";

// ============================================================================
// Personal Info Types
// ============================================================================

/**
 * Personal information for Hero section
 */
export interface PersonalInfo {
  /** Full name */
  name: string;
  
  /** Professional title/tagline */
  title: string;
  
  /** Introduction paragraph (supports markdown) */
  introduction: string;
  
  /** Email address */
  email: string;
  
  /** Profile image URL */
  avatarUrl?: string;
  
  /** Resume/CV download URL */
  resumeUrl?: string;
}

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Generic metadata for content items
 */
export interface ContentMetadata {
  createdAt: string;
  updatedAt: string;
  author?: string;
}

/**
 * Image data with metadata
 */
export interface ImageData {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}
```

---

### Phase 2: Project Data Constants

**Objective:** Create the projects data file with sample/real data.

#### File: `src/constants/projects.ts`

```typescript
import { Project } from "@/types/domain";

/**
 * Portfolio Projects
 * 
 * This is the single source of truth for all project data.
 * To add a new project, append to this array.
 * To reorder projects, change the 'order' property or rearrange the array.
 */
export const projects: Project[] = [
  {
    id: "personal-portfolio",
    title: "Personal Portfolio Website",
    shortDescription: "A high-performance, dual-mode portfolio showcasing engineering excellence.",
    fullDescription: `
# Personal Portfolio

A modern portfolio website featuring:

- **Dual Mode Display**: Toggle between "Rich" (Glassmorphism) and "Terminal" (Developer) aesthetics
- **Zero-Latency Navigation**: Instant project details via modals
- **Real-time Performance Metrics**: Live FPS monitoring
- **GitOps Content Management**: All content managed via static files

Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.
    `,
    techStack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Zustand",
    ],
    liveUrl: "https://daffaalfandy.vercel.app",
    repoUrl: "https://github.com/daffaalfandy/personal-portfolio",
    images: [
      "/projects/portfolio/hero.png",
      "/projects/portfolio/grid.png",
      "/projects/portfolio/modal.png",
      "/projects/portfolio/terminal-mode.png",
    ],
    date: "2026-01-13",
    featured: true,
    category: "web-app",
    order: 1,
  },
  {
    id: "voting-app",
    title: "E-Voting System",
    shortDescription: "Real-time election platform with Firebase and Next.js.",
    fullDescription: `
# E-Voting System

A secure, real-time voting platform for local elections featuring:

- **Kiosk Mode**: Touch-optimized voting interface
- **Admin Dashboard**: Remote election control
- **Real-time Results**: Live vote aggregation
- **Firebase Integration**: Serverless backend

Perfect for small-scale elections and community voting.
    `,
    techStack: [
      "Next.js",
      "Firebase",
      "TypeScript",
      "Tailwind CSS",
      "Radix UI",
    ],
    liveUrl: "https://voting-app-demo.vercel.app",
    repoUrl: "https://github.com/daffaalfandy/voting-app",
    images: [
      "/projects/voting/kiosk.png",
      "/projects/voting/admin.png",
      "/projects/voting/results.png",
    ],
    date: "2026-01-11",
    featured: true,
    category: "web-app",
    order: 2,
  },
  // Add more projects here as needed
];

/**
 * Get a project by ID
 */
export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

/**
 * Get featured projects
 */
export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string): Project[] {
  return projects.filter((project) => project.category === category);
}

/**
 * Get all unique tech stack items
 */
export function getAllTechStack(): string[] {
  const techSet = new Set<string>();
  projects.forEach((project) => {
    project.techStack.forEach((tech) => techSet.add(tech));
  });
  return Array.from(techSet).sort();
}
```

---

### Phase 3: Social Links Constants

**Objective:** Define social media and contact links.

#### File: `src/constants/social.ts`

```typescript
import { SocialLink } from "@/types/domain";

/**
 * Social Media & Professional Links
 * 
 * Update these links with your actual profiles.
 */
export const socialLinks: SocialLink[] = [
  {
    platform: "github",
    label: "GitHub",
    url: "https://github.com/daffaalfandy",
    icon: "github", // Icon name from icon library
    order: 1,
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://linkedin.com/in/daffaalfandy",
    icon: "linkedin",
    order: 2,
  },
  {
    platform: "email",
    label: "Email",
    url: "mailto:daffaalfandy@example.com",
    icon: "mail",
    order: 3,
  },
  {
    platform: "website",
    label: "Website",
    url: "https://daffaalfandy.com",
    icon: "globe",
    order: 4,
  },
];

/**
 * Get social link by platform
 */
export function getSocialLink(platform: string): SocialLink | undefined {
  return socialLinks.find((link) => link.platform === platform);
}

/**
 * Get email address (for copy-to-clipboard feature)
 */
export function getEmailAddress(): string {
  const emailLink = socialLinks.find((link) => link.platform === "email");
  return emailLink?.url.replace("mailto:", "") ?? "";
}
```

---

### Phase 4: Personal Info Constants

**Objective:** Define personal information for Hero section.

#### File: `src/constants/personal.ts`

```typescript
import { PersonalInfo } from "@/types/domain";

/**
 * Personal Information
 * 
 * This data is used in the Hero section and meta tags.
 */
export const personalInfo: PersonalInfo = {
  name: "Daffaalfandy",
  title: "Senior Full-Stack Engineer",
  introduction: `
I build high-performance web applications with a focus on **engineering excellence** and **user experience**.

Specializing in Next.js, TypeScript, and modern frontend architecture, I create solutions that are both beautiful and blazingly fast.
  `.trim(),
  email: "daffaalfandy@example.com",
  avatarUrl: "/images/avatar.jpg",
  resumeUrl: "/resume.pdf",
};
```

---

### Phase 5: Skills/Tech Stack Constants

**Objective:** Define technical skills for display.

#### File: `src/constants/skills.ts`

```typescript
import { Skill } from "@/types/domain";

/**
 * Technical Skills
 * 
 * Organized by category for display in Skills section.
 */
export const skills: Skill[] = [
  // Frontend
  {
    name: "Next.js",
    category: "frontend",
    level: 5,
    icon: "nextjs",
    order: 1,
  },
  {
    name: "React",
    category: "frontend",
    level: 5,
    icon: "react",
    order: 2,
  },
  {
    name: "TypeScript",
    category: "frontend",
    level: 5,
    icon: "typescript",
    order: 3,
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    level: 5,
    icon: "tailwind",
    order: 4,
  },
  
  // Backend
  {
    name: "Node.js",
    category: "backend",
    level: 4,
    icon: "nodejs",
    order: 1,
  },
  {
    name: "Firebase",
    category: "backend",
    level: 4,
    icon: "firebase",
    order: 2,
  },
  
  // Database
  {
    name: "PostgreSQL",
    category: "database",
    level: 4,
    icon: "postgresql",
    order: 1,
  },
  {
    name: "MongoDB",
    category: "database",
    level: 3,
    icon: "mongodb",
    order: 2,
  },
  
  // DevOps
  {
    name: "Vercel",
    category: "devops",
    level: 5,
    icon: "vercel",
    order: 1,
  },
  {
    name: "Git",
    category: "devops",
    level: 5,
    icon: "git",
    order: 2,
  },
];

/**
 * Get skills by category
 */
export function getSkillsByCategory(category: string): Skill[] {
  return skills
    .filter((skill) => skill.category === category)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Get all skill categories
 */
export function getSkillCategories(): string[] {
  const categories = new Set(skills.map((skill) => skill.category));
  return Array.from(categories);
}
```

---

### Phase 6: Index Barrel Export

**Objective:** Create a central export point for all constants.

#### File: `src/constants/index.ts`

```typescript
/**
 * Constants Barrel Export
 * 
 * Central export point for all static content.
 * Import from here instead of individual files.
 */

export * from "./projects";
export * from "./social";
export * from "./personal";
export * from "./skills";

// Re-export types for convenience
export type {
  Project,
  SocialLink,
  PersonalInfo,
  Skill,
  Experience,
} from "@/types/domain";
```

---

## Validation Criteria

### Type Safety Checks

**1. TypeScript Compilation:**
```bash
npx tsc --noEmit
```
**Expected:** No errors. All interfaces should be valid.

**2. Import Test:**
Create a test file to verify imports work:

```typescript
// test-imports.ts (temporary file)
import { projects, socialLinks, personalInfo, skills } from "@/constants";
import type { Project, SocialLink } from "@/types/domain";

const firstProject: Project = projects[0];
const firstSocial: SocialLink = socialLinks[0];

console.log("✅ All imports successful");
console.log("Projects:", projects.length);
console.log("Social Links:", socialLinks.length);
```

Run: `npx tsx test-imports.ts` (after installing `tsx`)

### Data Validation Checks

**Manual Checklist:**

- [ ] All `Project` objects have required fields (`id`, `title`, `shortDescription`, etc.)
- [ ] All `id` fields use kebab-case
- [ ] All `date` fields use ISO 8601 format
- [ ] All `images` arrays have at least one image
- [ ] All URLs are valid (start with `http://` or `https://` or `/`)
- [ ] `techStack` arrays are not empty
- [ ] Social links have valid `platform` values
- [ ] Personal info email matches social links email

### Functional Validation

**Test Helper Functions:**

```typescript
// In browser console or test file
import { 
  getProjectById, 
  getFeaturedProjects,
  getAllTechStack 
} from "@/constants/projects";

// Test getProjectById
console.assert(getProjectById("personal-portfolio")?.title === "Personal Portfolio Website");

// Test getFeaturedProjects
console.assert(getFeaturedProjects().length > 0);

// Test getAllTechStack
console.assert(getAllTechStack().includes("Next.js 14"));
```

---

## Implementation Notes

### Content Guidelines

**Project Descriptions:**
- **Short Description**: 60-100 characters, one sentence
- **Full Description**: Use markdown, include bullet points, keep under 500 words
- **Tech Stack**: Use official names (e.g., "Next.js" not "nextjs")

**Image Paths:**
- Store images in `/public/projects/[project-id]/`
- Use descriptive names: `hero.png`, `dashboard.png`, etc.
- Recommended size: 1200x800px (3:2 aspect ratio)
- Format: WebP for best performance, PNG/JPG fallback

**Dates:**
- Use ISO 8601 format: `YYYY-MM-DD`
- For month-only dates (Experience): `YYYY-MM`
- For current positions: Use `null` for `endDate`

### TypeScript Best Practices

**Interface vs Type:**
- Use `interface` for object shapes (extensible)
- Use `type` for unions, primitives, and utility types

**Optional Fields:**
- Use `?` for truly optional fields
- Use `| null` for fields that can be explicitly null
- Avoid `| undefined` (use `?` instead)

**Naming Conventions:**
- Interfaces: `PascalCase` (e.g., `Project`)
- Types: `PascalCase` (e.g., `ProjectCategory`)
- Constants: `camelCase` (e.g., `projects`)
- Functions: `camelCase` with verb prefix (e.g., `getProjectById`)

### Future Extensibility

**Adding New Fields:**
1. Update the interface in `src/types/domain.ts`
2. Add the field to existing data in `src/constants/*.ts`
3. Run `npx tsc --noEmit` to verify
4. Update components that use the data

**Adding New Content Types:**
1. Define interface in `src/types/domain.ts`
2. Create constants file in `src/constants/[name].ts`
3. Export from `src/constants/index.ts`
4. Document in README

---

## File Manifest

### Files Created

1. `src/types/domain.ts` - All TypeScript interfaces
2. `src/constants/projects.ts` - Project data and helpers
3. `src/constants/social.ts` - Social links data
4. `src/constants/personal.ts` - Personal information
5. `src/constants/skills.ts` - Skills/tech stack data
6. `src/constants/index.ts` - Barrel export

### Total Lines of Code

- Types: ~200 lines
- Constants: ~250 lines
- **Total: ~450 lines**

---

## Next Steps

**After Story 1.2 Completion:**

1. **Story 1.3**: Use these types in the Design System (CSS Variables)
2. **Story 1.4**: Import `personalInfo` in Hero component
3. **Story 1.5**: Import `projects` in Grid component

**Immediate Dependencies:**
- Story 1.4 (Hero) depends on `personalInfo` constant
- Story 1.5 (Grid) depends on `projects` constant and `Project` type

---

## Acceptance Criteria Mapping

| Acceptance Criteria | Implementation | Validation |
|---------------------|----------------|------------|
| Create `domain.ts` with interfaces | Phase 1 | TypeScript compilation |
| Populate `projects.ts` with data | Phase 2 | Data validation checks |
| Data is exportable | Phase 6 | Import test |

---

## Complexity Assessment

**Story Complexity:** 4/10

**Rationale:**
- Requires understanding of TypeScript interfaces
- Need to design flexible, future-proof data structures
- Multiple files to create and coordinate
- Low risk but requires attention to detail

**Estimated Time:** 1-2 hours

**Risk Level:** Low
- Pure TypeScript (no runtime dependencies)
- Compile-time validation catches errors
- Easy to iterate and refine

---

## Success Criteria

**Story 1.2 is considered COMPLETE when:**

1. ✅ `src/types/domain.ts` exists with all required interfaces
2. ✅ `src/constants/projects.ts` has at least 2 sample projects
3. ✅ `src/constants/social.ts` has all social links
4. ✅ `src/constants/personal.ts` has personal info
5. ✅ `src/constants/skills.ts` has tech stack data
6. ✅ `src/constants/index.ts` exports all constants
7. ✅ TypeScript compilation succeeds (`npx tsc --noEmit`)
8. ✅ All helper functions work correctly
9. ✅ Data follows naming conventions (kebab-case IDs, ISO dates)
10. ✅ Changes are committed to Git

---

**Document Status:** Ready for Implementation ✅  
**Last Updated:** 2026-01-13  
**Dependencies:** Story 1.1 (Project Initialization)
