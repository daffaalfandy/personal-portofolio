---
title: 'Epic 3: Dual-Mode Theming Engine & Performance Telemetry'
slug: 'epic-3-engineering-mastery'
created: '2026-01-14'
status: 'implemented'
stepsCompleted: [1, 2, 3, 4, 5]
tech_stack: ['Next.js 14', 'TypeScript 5.3', 'Zustand 5.0', 'Framer Motion 12', 'Tailwind CSS 3.4', 'class-variance-authority 0.7']
files_to_modify: ['src/store/useUIStore.ts', 'src/components/layout/Hero.tsx', 'src/components/features/ProjectCard.tsx', 'src/components/features/ProjectModal.tsx', 'src/components/features/ImageGallery.tsx', 'src/components/layout/ProjectGrid.tsx', 'src/app/layout.tsx']
code_patterns: ['Zustand selectors', 'CVA variants', 'MutationObserver for theme detection', 'Framer Motion animations', 'Named exports']
test_patterns: ['Manual testing', 'Visual regression testing', 'Accessibility testing']
---

# Tech-Spec: Epic 3: Dual-Mode Theming Engine & Performance Telemetry

**Created:** 2026-01-14

## Overview

### Problem Statement

The portfolio currently lacks the "Engineering Mastery" differentiator outlined in the PRD. Without a visible mode switch and performance metrics, visitors cannot experience the technical depth that sets this portfolio apart from template-based alternatives. The CSS variables are defined but not dynamically switchable, and there's no real-time proof of the performance claims.

### Solution

Implement a complete dual-mode theming system by:
1. Extending the Zustand store with theme state and localStorage persistence
2. Creating a fixed toggle component that switches the `data-theme` attribute on the document root
3. Updating all 5 existing components (Hero, ProjectCard, ProjectModal, ImageGallery, ProjectGrid) to respond to Terminal mode with authentic developer aesthetics (monospace fonts, green borders, no glassmorphism)
4. Building a lightweight Performance HUD that displays real-time FPS using `requestAnimationFrame`

### Scope

**In Scope:**
- Theme state management (extend `useUIStore` with `isTerminal`, `toggleTheme`, persist middleware)
- Mode toggle component (fixed top-right, icon-based, accessible)
- Terminal mode styling for all 5 existing components (Hero, ProjectCard, ProjectModal, ImageGallery, ProjectGrid)
- Performance HUD component (FPS + Frame Time)
- Accessibility (screen reader announcements for mode changes, respect `prefers-reduced-motion`)
- Theme preference persistence across sessions
- Smooth transitions between modes using Framer Motion

**Out of Scope:**
- Backend API for "ping" metrics (no backend exists)
- Additional theme variants beyond Rich/Terminal
- User-customizable theme colors
- Future components not yet built (Footer, Contact - those follow the established pattern)
- Advanced performance metrics (memory usage, network waterfall)

## Context for Development

### Technical Preferences & Constraints

- **Zustand Persistence:** Must use Zustand's `persist` middleware for localStorage integration
- **Component Variants:** Must follow existing CVA (class-variance-authority) pattern for component variants
- **Type Safety:** Must maintain strict TypeScript typing throughout
- **Performance Budget:** HUD component must have <1% CPU overhead, cannot impact the metrics it's measuring
- **Animation Integration:** Must work seamlessly with existing Framer Motion animations
- **Architecture Compliance:** Must follow established naming conventions (PascalCase components, camelCase handlers)
- **Accessibility:** Must support screen readers and respect `prefers-reduced-motion` media query

### Codebase Patterns

**Current Theme Detection Pattern (ANTI-PATTERN - To be replaced):**
All 5 existing components use a **duplicated MutationObserver pattern** to detect theme changes:
```typescript
const [isTerminal, setIsTerminal] = useState(false);

useEffect(() => {
    const theme = document.documentElement.getAttribute("data-theme");
    setIsTerminal(theme === "terminal");
    
    const observer = new MutationObserver((mutations) => {
        // ... detect theme changes
    });
    // ...
}, []);
```

**Problem:** This pattern is repeated in Hero, ProjectCard, ProjectModal, ImageGallery - creating unnecessary observers and local state.

**Solution:** Replace with centralized Zustand store that components can subscribe to via selectors.

**Existing Zustand Pattern:**
```typescript
// Current store structure (src/store/useUIStore.ts)
export const useUIStore = create<UIState>((set) => ({
    activeProjectId: null,
    isModalOpen: false,
    openProject: (projectId) => set({ activeProjectId: projectId, isModalOpen: true }),
    closeProject: () => set({ activeProjectId: null, isModalOpen: false }),
}));

// Usage in components (with specific selectors)
const isModalOpen = useUIStore((s) => s.isModalOpen);
const closeProject = useUIStore((s) => s.closeProject);
```

**CVA Pattern (ProjectCard example):**
```typescript
const cardVariants = cva(
    "group relative overflow-hidden rounded-xl transition-all duration-300 cursor-pointer",
    {
        variants: {
            variant: {
                default: "glass hover:shadow-glow",
                terminal: "border border-accent hover:bg-accent/5",
            },
            size: { default: "p-6", compact: "p-4" },
        },
        defaultVariants: { variant: "default", size: "default" },
    }
);
```

**Theme-Aware Styling Pattern:**
Components conditionally apply classes based on `isTerminal`:
```typescript
className={cn(
    cardVariants({ variant: isTerminal ? "terminal" : variant, size })
)}
```

**Framer Motion Pattern:**
All components use consistent animation props:
```typescript
<motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
>
```

### Files to Reference

| File | Purpose | Current State | Modification Needed |
| ---- | ------- | ------------- | ------------------- |
| `src/app/globals.css` | CSS Variables for both themes | ✅ Complete (lines 1-327) | None - already perfect |
| `src/store/useUIStore.ts` | Zustand store (modal state) | Partial - only modal state | **Extend with theme state + persist** |
| `src/components/layout/Hero.tsx` | Hero section | Has MutationObserver pattern | **Replace observer with Zustand selector** |
| `src/components/features/ProjectCard.tsx` | Project card component | Has MutationObserver + CVA | **Replace observer, keep CVA pattern** |
| `src/components/features/ProjectModal.tsx` | Modal overlay | Has MutationObserver | **Replace observer with Zustand selector** |
| `src/components/features/ImageGallery.tsx` | Image carousel | Has MutationObserver | **Replace observer with Zustand selector** |
| `src/components/layout/ProjectGrid.tsx` | Grid container | No theme awareness yet | **Add Terminal mode styling for header** |
| `src/app/layout.tsx` | Root layout | Fonts configured, no theme init | **Add theme initialization script** |
| `tailwind.config.ts` | Tailwind configuration | ✅ Complete - maps to CSS vars | None |
| `src/hooks/useKeyPress.ts` | Keyboard event hook | ✅ Exists | Can be reused for HUD toggle |

### Technical Decisions

**Decision 1: Zustand Store Extension Strategy**
- **Approach:** Extend existing `useUIStore` rather than creating separate `useThemeStore`
- **Rationale:** Small app, single store is simpler and avoids multiple provider contexts
- **Implementation:** Add `isTerminal`, `toggleTheme`, `setTheme` to existing store

**Decision 2: Theme Persistence**
- **Approach:** Use Zustand's `persist` middleware with localStorage
- **Rationale:** Automatic sync, handles edge cases (SSR, hydration), cleaner than manual localStorage
- **Key:** `'portfolio-theme'` in localStorage
- **Migration:** Detect system preference on first visit

**Decision 3: Theme Initialization**
- **Approach:** Client-side script in `layout.tsx` to prevent FOUC (Flash of Unstyled Content)
- **Rationale:** Must set `data-theme` attribute before React hydration to avoid flash
- **Implementation:** Inline `<script>` in `<head>` that reads localStorage and sets attribute

**Decision 4: Component Refactoring Strategy**
- **Approach:** Remove all MutationObserver patterns, replace with `const isTerminal = useUIStore((s) => s.isTerminal)`
- **Rationale:** Eliminates 5 duplicate observers, centralizes theme state, improves performance
- **Benefit:** Components automatically re-render when theme changes via Zustand subscription

**Decision 5: Performance HUD Implementation**
- **Approach:** Standalone component using `requestAnimationFrame` for FPS calculation
- **Metrics:** FPS + Frame Time (ms) only (no backend ping available)
- **Toggle:** Keyboard shortcut (Ctrl/Cmd + Shift + P) to show/hide
- **Position:** Fixed bottom-right corner, semi-transparent, non-intrusive

**Decision 6: Mode Toggle Component**
- **Approach:** Fixed position (top-right), icon-based toggle (Sun/Moon or Code/Canvas icons)
- **Animation:** Smooth transition using Framer Motion
- **Accessibility:** ARIA label, keyboard accessible, announces mode change to screen readers

## Implementation Plan

### Tasks

#### Phase 1: Core Theme Infrastructure

- [ ] **Task 1: Extend Zustand Store with Theme State**
  - File: `src/store/useUIStore.ts`
  - Action: Add theme state (`isTerminal: boolean`), actions (`toggleTheme`, `setTheme`), and wrap store with `persist` middleware
  - Implementation:
    ```typescript
    import { create } from 'zustand';
    import { persist } from 'zustand/middleware';
    
    interface UIState {
        // Existing modal state
        activeProjectId: string | null;
        isModalOpen: boolean;
        
        // NEW: Theme state
        isTerminal: boolean;
        
        // Actions
        openProject: (projectId: string) => void;
        closeProject: () => void;
        toggleTheme: () => void;
        setTheme: (isTerminal: boolean) => void;
    }
    
    export const useUIStore = create<UIState>()(
        persist(
            (set) => ({
                // Existing state
                activeProjectId: null,
                isModalOpen: false,
                
                // NEW: Theme state (default to Rich mode)
                isTerminal: false,
                
                // Existing actions
                openProject: (projectId) => set({ activeProjectId: projectId, isModalOpen: true }),
                closeProject: () => set({ activeProjectId: null, isModalOpen: false }),
                
                // NEW: Theme actions
                toggleTheme: () => set((state) => {
                    const newIsTerminal = !state.isTerminal;
                    // Update DOM attribute
                    document.documentElement.setAttribute('data-theme', newIsTerminal ? 'terminal' : 'rich');
                    return { isTerminal: newIsTerminal };
                }),
                setTheme: (isTerminal) => set(() => {
                    // Update DOM attribute
                    document.documentElement.setAttribute('data-theme', isTerminal ? 'terminal' : 'rich');
                    return { isTerminal };
                }),
            }),
            {
                name: 'portfolio-theme',
                partializestate: (state) => ({ isTerminal: state.isTerminal }), // Only persist theme
            }
        )
    );
    ```
  - Notes: The `persist` middleware automatically syncs with localStorage. The `partialize` option ensures only theme state is persisted, not modal state.

- [ ] **Task 2: Add Theme Initialization Script to Layout**
  - File: `src/app/layout.tsx`
  - Action: Add inline `<script>` in `<head>` to prevent FOUC by setting `data-theme` before React hydration
  - Implementation:
    ```tsx
    export default function RootLayout({ children }: { children: React.ReactNode }) {
        return (
            <html lang="en" suppressHydrationWarning>
                <head>
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `
                                (function() {
                                    try {
                                        const stored = localStorage.getItem('portfolio-theme');
                                        const theme = stored ? JSON.parse(stored).state.isTerminal : false;
                                        document.documentElement.setAttribute('data-theme', theme ? 'terminal' : 'rich');
                                    } catch (e) {
                                        document.documentElement.setAttribute('data-theme', 'rich');
                                    }
                                })();
                            `,
                        }}
                    />
                </head>
                <body className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}>
                    {children}
                </body>
            </html>
        );
    }
    ```
  - Notes: This script runs synchronously before React hydration, preventing theme flash.

#### Phase 2: Theme Toggle UI

- [ ] **Task 3: Create ThemeToggle Component**
  - File: `src/components/features/ThemeToggle.tsx` (NEW FILE)
  - Action: Create fixed-position toggle button with icon, animation, and accessibility
  - Implementation:
    ```tsx
    "use client";
    
    import { useUIStore } from "@/store/useUIStore";
    import { motion } from "framer-motion";
    import { useEffect, useState } from "react";
    
    export const ThemeToggle = () => {
        const isTerminal = useUIStore((s) => s.isTerminal);
        const toggleTheme = useUIStore((s) => s.toggleTheme);
        const [mounted, setMounted] = useState(false);
    
        // Prevent hydration mismatch
        useEffect(() => setMounted(true), []);
        if (!mounted) return null;
    
        return (
            <motion.button
                onClick={toggleTheme}
                aria-label={`Switch to ${isTerminal ? 'Rich' : 'Terminal'} mode`}
                className={`fixed top-4 right-4 z-tooltip w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                    isTerminal
                        ? "border border-accent text-accent hover:bg-accent hover:text-background"
                        : "bg-accent/20 text-accent hover:bg-accent hover:text-background"
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
            >
                {isTerminal ? (
                    // Terminal mode icon (Code brackets)
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                    </svg>
                ) : (
                    // Rich mode icon (Sparkles)
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                )}
            </motion.button>
        );
    };
    ```
  - Notes: Uses `mounted` state to prevent SSR/hydration mismatch. Icons change based on current mode.

- [ ] **Task 4: Add ThemeToggle to Main Page**
  - File: `src/app/page.tsx`
  - Action: Import and render `<ThemeToggle />` component
  - Notes: Should be added at the root level so it's visible on all pages

#### Phase 3: Component Refactoring (Remove MutationObserver Pattern)

- [ ] **Task 5: Refactor Hero Component**
  - File: `src/components/layout/Hero.tsx`
  - Action: Remove `useState` + `useEffect` + `MutationObserver`, replace with `const isTerminal = useUIStore((s) => s.isTerminal)`
  - Lines to modify: Remove lines 18-41, replace with single line: `const isTerminal = useUIStore((s) => s.isTerminal);`
  - Notes: Keep all existing theme-aware styling logic (lines 45-190), only change how `isTerminal` is sourced

- [ ] **Task 6: Refactor ProjectCard Component**
  - File: `src/components/features/ProjectCard.tsx`
  - Action: Remove `useState` + `useEffect` + `MutationObserver`, replace with Zustand selector
  - Lines to modify: Remove lines 51-72, replace with: `const isTerminal = useUIStore((s) => s.isTerminal);`
  - Notes: Keep CVA variants and all theme-aware styling (lines 76-199)

- [ ] **Task 7: Refactor ProjectModal Component**
  - File: `src/components/features/ProjectModal.tsx`
  - Action: Remove `useState` + `useEffect` + `MutationObserver`, replace with Zustand selector
  - Lines to modify: Remove lines 27-51, replace with: `const isTerminal = useUIStore((s) => s.isTerminal);`
  - Notes: Keep all existing theme-aware modal styling

- [ ] **Task 8: Refactor ImageGallery Component**
  - File: `src/components/features/ImageGallery.tsx`
  - Action: Remove `useState` + `useEffect` + `MutationObserver`, replace with Zustand selector
  - Lines to modify: Remove lines 24-48, replace with: `const isTerminal = useUIStore((s) => s.isTerminal);`
  - Notes: Keep all theme-aware button and counter styling

- [ ] **Task 9: Add Terminal Mode Styling to ProjectGrid**
  - File: `src/components/layout/ProjectGrid.tsx`
  - Action: Add `isTerminal` selector and apply Terminal mode styling to section header
  - Implementation:
    ```tsx
    import { useUIStore } from "@/store/useUIStore";
    
    export const ProjectGrid = ({ featuredOnly, limit, onProjectClick }: ProjectGridProps) => {
        const isTerminal = useUIStore((s) => s.isTerminal);
        // ... existing logic
        
        return (
            <section className="w-full">
                <motion.div className="mb-12 text-center">
                    <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${
                        isTerminal ? "text-accent font-mono" : "text-foreground"
                    }`}>
                        {isTerminal ? "> " : ""}{featuredOnly ? "Featured Projects" : "All Projects"}
                    </h2>
                    {/* ... rest of component */}
                </motion.div>
            </section>
        );
    };
    ```
  - Notes: Minimal changes - just add Terminal mode prefix and font styling to header

#### Phase 4: Performance HUD

- [ ] **Task 10: Create PerformanceHUD Component**
  - File: `src/components/features/PerformanceHUD.tsx` (NEW FILE)
  - Action: Create real-time FPS/Frame Time display using `requestAnimationFrame`
  - Implementation:
    ```tsx
    "use client";
    
    import { useEffect, useState } from "react";
    import { useKeyPress } from "@/hooks/useKeyPress";
    import { useUIStore } from "@/store/useUIStore";
    
    export const PerformanceHUD = () => {
        const isTerminal = useUIStore((s) => s.isTerminal);
        const [fps, setFps] = useState(0);
        const [frameTime, setFrameTime] = useState(0);
        const [isVisible, setIsVisible] = useState(true);
    
        // Toggle visibility with Ctrl/Cmd + Shift + P
        useKeyPress("P", () => {
            if (event.ctrlKey || event.metaKey) {
                if (event.shiftKey) {
                    setIsVisible((prev) => !prev);
                }
            }
        });
    
        useEffect(() => {
            let frameCount = 0;
            let lastTime = performance.now();
            let lastFpsUpdate = performance.now();
    
            const measurePerformance = (currentTime: number) => {
                frameCount++;
                const delta = currentTime - lastTime;
                setFrameTime(Math.round(delta * 10) / 10);
    
                // Update FPS every second
                if (currentTime - lastFpsUpdate >= 1000) {
                    setFps(frameCount);
                    frameCount = 0;
                    lastFpsUpdate = currentTime;
                }
    
                lastTime = currentTime;
                requestAnimationFrame(measurePerformance);
            };
    
            const rafId = requestAnimationFrame(measurePerformance);
            return () => cancelAnimationFrame(rafId);
        }, []);
    
        if (!isVisible) return null;
    
        return (
            <div
                className={`fixed bottom-4 right-4 z-tooltip px-3 py-2 rounded-lg text-xs font-mono ${
                    isTerminal
                        ? "border border-accent/50 bg-background/90 text-accent"
                        : "bg-background/80 backdrop-blur-sm text-foreground-secondary border border-border"
                }`}
            >
                <div className="flex gap-4">
                    <span>FPS: {fps}</span>
                    <span>Frame: {frameTime}ms</span>
                </div>
            </div>
        );
    };
    ```
  - Notes: Lightweight implementation, <1% CPU overhead. Uses `requestAnimationFrame` for accurate FPS measurement.

- [ ] **Task 11: Add PerformanceHUD to Main Page**
  - File: `src/app/page.tsx`
  - Action: Import and render `<PerformanceHUD />` component
  - Notes: Should be rendered alongside `<ThemeToggle />`

#### Phase 5: Accessibility & Polish

- [ ] **Task 12: Add Screen Reader Announcements for Theme Changes**
  - File: `src/components/features/ThemeToggle.tsx`
  - Action: Add ARIA live region to announce mode changes
  - Implementation:
    ```tsx
    export const ThemeToggle = () => {
        const isTerminal = useUIStore((s) => s.isTerminal);
        const toggleTheme = useUIStore((s) => s.toggleTheme);
        const [announcement, setAnnouncement] = useState("");
    
        const handleToggle = () => {
            toggleTheme();
            setAnnouncement(`Switched to ${!isTerminal ? 'Terminal' : 'Rich'} mode`);
            setTimeout(() => setAnnouncement(""), 1000);
        };
    
        return (
            <>
                <motion.button onClick={handleToggle} {/* ... */}>
                    {/* ... icon */}
                </motion.button>
                
                {/* Screen reader announcement */}
                <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
                    {announcement}
                </div>
            </>
        );
    };
    ```
  - Notes: Ensures accessibility for screen reader users

### Acceptance Criteria

**Story 3.1: Theming Engine Implementation**
- [ ] AC 3.1.1: Given the app is loaded, when I open DevTools and manually change `data-theme` attribute to "terminal", then all CSS variables update instantly (background becomes black, text becomes green, borders become solid)
- [ ] AC 3.1.2: Given the app is in Rich mode, when I toggle to Terminal mode, then `--font-primary` changes from Inter to JetBrains Mono across all text
- [ ] AC 3.1.3: Given the app is in Terminal mode, when I toggle to Rich mode, then glassmorphism effects (backdrop-blur) are restored

**Story 3.2: Mode Toggle Component**
- [ ] AC 3.2.1: Given I am on any page, when I look at the top-right corner, then I see a fixed-position toggle button with an icon
- [ ] AC 3.2.2: Given I am in Rich mode, when I click the toggle button, then the UI transitions to Terminal mode and `isTerminal` in Zustand updates to `true`
- [ ] AC 3.2.3: Given I toggle to Terminal mode, when I refresh the page, then Terminal mode persists (loaded from localStorage)
- [ ] AC 3.2.4: Given I am using a keyboard, when I tab to the toggle button and press Enter/Space, then the theme toggles
- [ ] AC 3.2.5: Given I toggle the theme, when using a screen reader, then I hear an announcement like "Switched to Terminal mode"

**Story 3.3: Terminal Mode Styling**
- [ ] AC 3.3.1: Given I am in Terminal mode, when I view the Hero section, then I see monospace font, green text, no glassmorphism, and ASCII art in the corner
- [ ] AC 3.3.2: Given I am in Terminal mode, when I view a ProjectCard, then I see solid green borders (no shadow/glow), monospace tech tags with brackets `[React]`, and no backdrop blur
- [ ] AC 3.3.3: Given I am in Terminal mode, when I open a ProjectModal, then I see a solid black background (no blur), green borders, and monospace title with `>` prefix
- [ ] AC 3.3.4: Given I am in Terminal mode, when I view the ImageGallery, then navigation buttons have green borders and text like `[ ← PREV ]` and `[ NEXT → ]`
- [ ] AC 3.3.5: Given I am in Terminal mode, when I view the ProjectGrid header, then the title uses monospace font with `>` prefix

**Story 3.4: Real-Time Performance HUD**
- [ ] AC 3.4.1: Given I am browsing the site, when I look at the bottom-right corner, then I see a small HUD displaying "FPS: 60" and "Frame: 16.7ms"
- [ ] AC 3.4.2: Given the HUD is visible, when I scroll or interact with animations, then the FPS and Frame Time values update in real-time
- [ ] AC 3.4.3: Given the HUD is visible, when I press Ctrl+Shift+P (or Cmd+Shift+P on Mac), then the HUD disappears
- [ ] AC 3.4.4: Given the HUD is hidden, when I press Ctrl+Shift+P again, then the HUD reappears
- [ ] AC 3.4.5: Given I am in Terminal mode, when I view the HUD, then it has green text and green borders matching the Terminal aesthetic

**Cross-Story Integration**
- [ ] AC INT.1: Given I toggle between modes multiple times, when I check browser DevTools Performance tab, then the theme toggle operation completes in <100ms with no layout thrashing
- [ ] AC INT.2: Given I have `prefers-reduced-motion` enabled in my OS, when I toggle themes, then transitions are instant (no animation delays)
- [ ] AC INT.3: Given I am on a slow 3G connection, when the page loads, then there is no FOUC (Flash of Unstyled Content) - the correct theme is applied before first paint

## Additional Context

### Dependencies

**External Libraries:**
- `zustand` v5.0.0 - Already installed ✅
- `zustand/middleware` - Part of zustand package ✅
- `framer-motion` v12.0.0 - Already installed ✅
- `class-variance-authority` v0.7.0 - Already installed ✅

**Internal Dependencies:**
- Task 3 (ThemeToggle) depends on Task 1 (Store extension)
- Tasks 5-9 (Component refactoring) depend on Task 1 (Store extension)
- Task 10 (PerformanceHUD) can be developed in parallel
- Task 12 (Accessibility) depends on Task 3 (ThemeToggle)

**Data Dependencies:**
- None - all state is client-side

### Testing Strategy

**Manual Testing:**
1. **Theme Toggle Flow:**
   - Load app → Verify Rich mode by default
   - Click toggle → Verify instant switch to Terminal mode
   - Refresh page → Verify Terminal mode persists
   - Click toggle → Verify switch back to Rich mode
   - Clear localStorage → Verify defaults to Rich mode

2. **Visual Regression:**
   - Take screenshots of Hero, ProjectCard, ProjectModal in both modes
   - Verify Terminal mode: monospace font, green text/borders, no blur
   - Verify Rich mode: Inter font, blue/purple accents, glassmorphism

3. **Performance Validation:**
   - Open DevTools Performance tab
   - Record theme toggle action
   - Verify <100ms completion time
   - Verify no forced reflows/layout thrashing

4. **Accessibility Testing:**
   - Use keyboard only: Tab to toggle, press Enter
   - Use screen reader (VoiceOver/NVDA): Verify announcements
   - Enable `prefers-reduced-motion`: Verify instant transitions

**Automated Testing (Future):**
- Unit tests for Zustand store actions (`toggleTheme`, `setTheme`)
- Component tests for ThemeToggle (click behavior, icon changes)
- E2E tests for theme persistence across page reloads

### Notes

**High-Risk Items:**
1. **FOUC (Flash of Unstyled Content):**
   - **Risk:** Theme might flash on page load if localStorage read happens after React hydration
   - **Mitigation:** Inline `<script>` in `<head>` (Task 2) runs synchronously before hydration
   - **Validation:** Test on slow 3G connection, verify no flash

2. **Performance HUD Overhead:**
   - **Risk:** `requestAnimationFrame` loop could impact the FPS it's measuring
   - **Mitigation:** Minimal calculations, update FPS only once per second
   - **Validation:** Compare FPS with HUD visible vs hidden (should be <1 FPS difference)

3. **Zustand Persist Hydration:**
   - **Risk:** Mismatch between server-rendered HTML and client-side hydrated state
   - **Mitigation:** Use `mounted` state pattern in ThemeToggle (Task 3)
   - **Validation:** Check console for hydration warnings

**Known Limitations:**
- Performance HUD only shows FPS and Frame Time (no memory, network metrics)
- Theme toggle is global (no per-page theme preferences)
- No system theme detection (`prefers-color-scheme`) - always defaults to Rich mode

**Future Considerations (Out of Scope):**
- Add third theme variant (e.g., "Cyberpunk" mode)
- Sync theme with system preference (`prefers-color-scheme`)
- Add theme transition animations (smooth color morphing)
- Add more performance metrics (memory usage, network latency)
- Make HUD position customizable (drag-and-drop)
