# Technical Specification: Story 1.1 - Project Initialization & Structure

**Story Reference:** Epic 1, Story 1.1  
**Epic:** Core Foundation & Portfolio Grid  
**Created:** 2026-01-13  
**Status:** Ready for Implementation

---

## Story Context

### User Story

**As a** Developer,  
**I want to** initialize the project with the correct strict structure and tooling,  
**So that** I have a solid, maintainable foundation for the application.

### Acceptance Criteria

1. **Given** The development environment is set up (Node.js installed)  
   **When** I run the creation command `npx create-next-app@latest` with the specified flags (`--typescript`, `--tailwind`, `--eslint`)  
   **Then** A new Next.js 14+ application is created

2. **And** The directory structure matches the Architecture document exactly (creating `src/constants`, `src/components/ui`, `src/components/features`, `src/store` folders)

3. **And** `README.md` is updated with project documentation

---

## Technical Analysis

### Current State Assessment

**Existing Codebase:**
- Project directory exists at `/Users/daffaalfandy/works/personal-portofolio`
- Contains only documentation folders (`docs/`, `.agent/`, `_bmad/`)
- **No source code exists yet** - this is a greenfield initialization

**Dependencies:**
- Node.js (assumed installed)
- npm (package manager)
- Git (for version control)

### Architecture Requirements

From `docs/planning-artifacts/architecture.md`:

**Initialization Command:**
```bash
npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

**Required Directory Structure:**
```
.
├── public/                 # Static assets
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx      # Root Layout
│   │   ├── page.tsx        # Home Page
│   │   ├── globals.css     # Global CSS + Tailwind
│   │   └── api/            # API Routes (future)
│   ├── components/
│   │   ├── ui/             # Reusable Atoms (CVA based)
│   │   ├── layout/         # Structural Components
│   │   ├── features/       # Complex Logic Components
│   │   └── motion/         # Framer Motion Wrappers
│   ├── constants/          # DATA LAYER
│   ├── hooks/              # Custom Hooks
│   ├── lib/                # Utilities
│   ├── store/              # STATE LAYER (Zustand)
│   └── types/              # TypeScript Definitions
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

---

## Implementation Plan

### Phase 1: Next.js Project Initialization

**Objective:** Bootstrap the Next.js 14+ application with TypeScript, Tailwind CSS, and ESLint.

**Steps:**

1. **Navigate to project root:**
   ```bash
   cd /Users/daffaalfandy/works/personal-portofolio
   ```

2. **Run Next.js CLI with exact flags:**
   ```bash
   npx create-next-app@latest ./ --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
   ```

   **Flag Breakdown:**
   - `./` - Install in current directory
   - `--typescript` - Enable TypeScript
   - `--tailwind` - Include Tailwind CSS
   - `--eslint` - Include ESLint configuration
   - `--app` - Use App Router (Next.js 14+)
   - `--src-dir` - Create `src/` directory
   - `--import-alias "@/*"` - Set up path aliases
   - `--use-npm` - Use npm as package manager

3. **Verify installation:**
   - Check that `package.json` exists
   - Verify Next.js version is 14.x or higher
   - Confirm `src/app/` directory structure

**Expected Output:**
```
src/
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
```

### Phase 2: Custom Directory Structure Creation

**Objective:** Create the additional directories required by the Architecture document.

**Directories to Create:**

```bash
# Component directories
mkdir -p src/components/ui
mkdir -p src/components/layout
mkdir -p src/components/features
mkdir -p src/components/motion

# Data and state directories
mkdir -p src/constants
mkdir -p src/store
mkdir -p src/types

# Utility directories
mkdir -p src/hooks
mkdir -p src/lib

# API routes (placeholder for future)
mkdir -p src/app/api
```

**Verification:**
Run `tree src/` or `ls -R src/` to confirm all directories exist.

### Phase 3: Core Dependencies Installation

**Objective:** Install the critical libraries defined in the Architecture.

**Required Packages:**

```bash
npm install zustand@5.0.x framer-motion@12.x class-variance-authority clsx tailwind-merge
```

**Package Rationale:**
- `zustand@5.0.x` - Global state management (Mode Switch, Modal State)
- `framer-motion@12.x` - Layout animations and transitions
- `class-variance-authority` - CVA for component variants
- `clsx` - Conditional className utility
- `tailwind-merge` - Merge Tailwind classes without conflicts

**Optional (Radix UI - Install as needed in later stories):**
```bash
npm install @radix-ui/react-dialog @radix-ui/react-tooltip
```

### Phase 4: Configuration Files Setup

**Objective:** Configure TypeScript, Tailwind, and Next.js according to Architecture patterns.

#### 4.1 TypeScript Configuration (`tsconfig.json`)

**Verify/Update:**
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Key Points:**
- `strict: true` - Enforces strict type checking (Architecture requirement)
- `paths: { "@/*": ["./src/*"] }` - Enables clean imports

#### 4.2 Tailwind Configuration (`tailwind.config.ts`)

**Update to support CSS Variables (for future Theme Engine):**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--bg-primary)",
        foreground: "var(--text-primary)",
        accent: "var(--accent-color)",
        border: "var(--border-color)",
      },
      fontFamily: {
        sans: ["var(--font-primary)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
```

**Rationale:**
- Maps Tailwind utilities to CSS Variables
- Enables future "Dual Mode" theming without config changes
- Follows Architecture Decision: "Tailwind CSS (Critical for utility-based theming)"

#### 4.3 Next.js Configuration (`next.config.mjs`)

**Verify default configuration is sufficient:**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Future: Add image domains for external images
  // images: {
  //   domains: [],
  // },
};

export default nextConfig;
```

**Note:** No changes needed for Story 1.1. Future stories may add image optimization settings.

### Phase 5: Utility Files Creation

**Objective:** Create foundational utility files referenced in Architecture.

#### 5.1 Create `src/lib/utils.ts`

**Purpose:** Centralized utility for className merging (used throughout the app).

```typescript
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merges Tailwind CSS classes without conflicts
 * @param inputs - Class values to merge
 * @returns Merged className string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Usage Example:**
```tsx
<div className={cn("base-class", isActive && "active-class")} />
```

### Phase 6: README Documentation

**Objective:** Update `README.md` with project-specific documentation.

**Required Sections:**

```markdown
# Personal Portfolio - Daffaalfandy

A high-performance, dual-mode portfolio website showcasing projects and engineering excellence.

## 🎯 Project Overview

This portfolio features:
- **Dual Mode Display**: Toggle between "Rich" (Glassmorphism) and "Terminal" (Developer) aesthetics
- **Zero-Latency Navigation**: Instant project details via modals
- **Real-time Performance Metrics**: Live FPS and performance monitoring
- **GitOps Content Management**: All content managed via static configuration files

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + CSS Variables
- **State**: Zustand 5.0.x
- **Animation**: Framer Motion 12.x
- **Deployment**: Vercel

## 📁 Project Structure

```
src/
├── app/                # Next.js App Router (Pages)
├── components/
│   ├── ui/             # Reusable UI Atoms (Button, Card)
│   ├── layout/         # Layout Components (Hero, Grid)
│   ├── features/       # Feature Components (Modal, Toggle)
│   └── motion/         # Framer Motion Wrappers
├── constants/          # Static Content (Projects, Social Links)
├── hooks/              # Custom React Hooks
├── lib/                # Utility Functions
├── store/              # Zustand State Management
└── types/              # TypeScript Type Definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm 9.x or higher

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📋 Development Guidelines

### Code Standards

- **Components**: Use named exports (`export const Button = ...`)
- **Styling**: Use CVA for variant-based components
- **State**: Use specific Zustand selectors to prevent re-renders
- **Naming**: PascalCase for components, camelCase for utilities

### Architecture Principles

1. **GitOps Content**: All content lives in `src/constants/`
2. **Type Safety**: Strict TypeScript with no `any` types
3. **Performance First**: Target <1.5s FCP, >95 Lighthouse score
4. **Accessibility**: WCAG 2.1 AA compliance

## 📚 Documentation

- [Architecture Decision Document](./docs/planning-artifacts/architecture.md)
- [Product Requirements](./docs/planning-artifacts/prd.md)
- [UX Design Specification](./docs/planning-artifacts/ux-design-specification.md)
- [Epic Breakdown](./docs/planning-artifacts/epics.md)

## 🎨 Design Modes

### Rich Mode
- Deep Graphite background (#0A0A0A)
- Glassmorphism effects
- Electric Blue/Purple accents
- Inter font family

### Terminal Mode
- Pure Black background (#000000)
- Green borders and text (#00FF00)
- Monospace font
- ASCII-inspired aesthetics

## 📊 Performance Targets

- First Contentful Paint (FCP): <1.5s
- Largest Contentful Paint (LCP): <2.5s
- Cumulative Layout Shift (CLS): <0.1
- Lighthouse Performance Score: >95

## 📝 License

Private Project - All Rights Reserved

## 👤 Author

**Daffaalfandy**
- GitHub: [Your GitHub Profile]
- LinkedIn: [Your LinkedIn Profile]
```

---

## Validation Criteria

### Automated Checks

**1. Build Verification:**
```bash
npm run build
```
**Expected:** Build completes without errors.

**2. Type Check:**
```bash
npx tsc --noEmit
```
**Expected:** No TypeScript errors.

**3. Lint Check:**
```bash
npm run lint
```
**Expected:** No ESLint errors.

**4. Development Server:**
```bash
npm run dev
```
**Expected:** Server starts on `http://localhost:3000` and displays default Next.js page.

### Manual Verification Checklist

- [ ] All required directories exist in `src/`
- [ ] `package.json` contains all required dependencies
- [ ] `tsconfig.json` has strict mode enabled
- [ ] `tailwind.config.ts` maps to CSS variables
- [ ] `src/lib/utils.ts` exports `cn()` function
- [ ] `README.md` is updated with project documentation
- [ ] `.gitignore` includes `node_modules/`, `.next/`, `.env.local`
- [ ] Development server runs without errors
- [ ] TypeScript compilation succeeds
- [ ] ESLint passes with no warnings

---

## Implementation Notes

### Potential Issues & Solutions

**Issue 1: Directory Already Exists**
- **Problem:** `create-next-app` may fail if directory is not empty
- **Solution:** The current directory only contains `docs/`, `.agent/`, and `_bmad/` folders. These should not conflict. If prompted, confirm to proceed.

**Issue 2: Package Version Conflicts**
- **Problem:** Specific versions (e.g., `zustand@5.0.x`) might not be latest
- **Solution:** Use exact versions from Architecture:
  ```bash
  npm install zustand@^5.0.0 framer-motion@^12.0.0
  ```

**Issue 3: TypeScript Strict Mode Errors**
- **Problem:** Strict mode may flag default Next.js template code
- **Solution:** This is expected. Subsequent stories will add proper types.

### Dependencies Installation Order

1. **First:** Run `create-next-app` (installs Next.js, React, TypeScript, Tailwind)
2. **Second:** Install state/animation libraries (Zustand, Framer Motion)
3. **Third:** Install utility libraries (CVA, clsx, tailwind-merge)
4. **Later Stories:** Install Radix UI components as needed

### Git Workflow

**After successful initialization:**

```bash
# Stage all new files
git add .

# Commit with descriptive message
git commit -m "feat: initialize Next.js project with TypeScript and Tailwind

- Set up Next.js 14+ with App Router
- Configure TypeScript strict mode
- Install Zustand and Framer Motion
- Create custom directory structure per Architecture
- Update README with project documentation

Implements Story 1.1: Project Initialization & Structure"

# Push to remote (if applicable)
git push origin main
```

---

## File Manifest

### Files Created by `create-next-app`

- `package.json` - Project dependencies
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind configuration
- `next.config.mjs` - Next.js configuration
- `postcss.config.mjs` - PostCSS configuration
- `.eslintrc.json` - ESLint configuration
- `.gitignore` - Git ignore rules
- `src/app/layout.tsx` - Root layout
- `src/app/page.tsx` - Home page
- `src/app/globals.css` - Global styles

### Files Created Manually

- `src/lib/utils.ts` - Utility functions
- `README.md` - Updated project documentation

### Directories Created Manually

- `src/components/ui/`
- `src/components/layout/`
- `src/components/features/`
- `src/components/motion/`
- `src/constants/`
- `src/hooks/`
- `src/store/`
- `src/types/`
- `src/app/api/`

---

## Next Steps

**After Story 1.1 Completion:**

1. **Story 1.2**: Define TypeScript interfaces in `src/types/domain.ts`
2. **Story 1.3**: Set up CSS Variables and Theme Engine in `globals.css`
3. **Story 1.4**: Create Hero Section component
4. **Story 1.5**: Build Responsive Project Grid

**Immediate Dependencies:**
- Story 1.2 depends on the `src/types/` directory created in this story
- Story 1.3 depends on the Tailwind configuration updated in this story

---

## Acceptance Criteria Mapping

| Acceptance Criteria | Implementation Step | Validation Method |
|---------------------|---------------------|-------------------|
| Next.js 14+ created with flags | Phase 1: Run `create-next-app` | Check `package.json` version |
| Directory structure matches Architecture | Phase 2: Create custom directories | Run `tree src/` command |
| README.md updated | Phase 6: Update documentation | Review README content |

---

## Complexity Assessment

**Story Complexity:** 3/10

**Rationale:**
- Straightforward CLI execution
- Well-documented directory structure
- No custom logic required
- Standard configuration files

**Estimated Time:** 30-45 minutes

**Risk Level:** Low
- Using official Next.js CLI (stable)
- Clear Architecture requirements
- No external API dependencies

---

## Success Criteria

**Story 1.1 is considered COMPLETE when:**

1. ✅ Next.js 14+ application is initialized in the project directory
2. ✅ All custom directories from Architecture document exist
3. ✅ Core dependencies (Zustand, Framer Motion, CVA) are installed
4. ✅ Configuration files are properly set up
5. ✅ `src/lib/utils.ts` utility file is created
6. ✅ README.md is updated with comprehensive documentation
7. ✅ Development server runs without errors (`npm run dev`)
8. ✅ TypeScript compilation succeeds (`npx tsc --noEmit`)
9. ✅ ESLint passes (`npm run lint`)
10. ✅ All changes are committed to Git with proper message

---

**Document Status:** Ready for Implementation ✅  
**Last Updated:** 2026-01-13  
**Reviewed By:** Architecture Document Compliance Check
