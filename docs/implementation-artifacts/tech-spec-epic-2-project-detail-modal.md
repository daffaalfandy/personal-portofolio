---
title: 'Epic 2 - Zero-Latency Project Detail Experience'
slug: 'epic-2-project-detail-modal'
created: '2026-01-14'
status: 'ready-for-dev'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Next.js 14 App Router', 'TypeScript Strict', 'Zustand 5.0.x', 'Framer Motion 12.x', 'Tailwind CSS + CSS Variables', 'CVA']
files_to_modify: ['src/app/page.tsx', 'src/components/layout/ProjectGrid.tsx']
code_patterns: ['CVA variants', 'MutationObserver theme detection', 'Named exports', 'Framer Motion AnimatePresence', 'CSS Variable theming']
test_patterns: ['TypeScript compilation', 'Build verification', 'Manual testing', 'ESLint validation']
---

# Tech-Spec: Epic 2 - Zero-Latency Project Detail Experience

**Created:** 2026-01-14

## Overview

### Problem Statement

Users currently see project cards in the grid but have no way to view detailed information (full description, multiple images, links) without losing their scroll position. We need a smooth, performant overlay system that displays project details instantly without page reloads.

### Solution

Implement a complete "Zero-Latency" interaction layer using:
1. Zustand store for global modal state management
2. Framer Motion for smooth modal animations with `layoutId`
3. Image carousel/gallery component for multiple project images
4. URL synchronization for shareable direct links to project modals

All four stories from Epic 2 will be implemented together to create a cohesive, performant experience.

### Scope

**In Scope:**
- Global UI store (`useUIStore`) with modal state management
- Project Modal container with backdrop blur and escape/click-outside closing
- Image Gallery component with next/prev navigation and swipe support
- URL synchronization (`?project=id` format) with route handling
- Integration with existing `ProjectGrid` component
- Responsive design (mobile, tablet, desktop)
- Theme-aware styling (Rich/Terminal modes)

**Out of Scope:**
- Project content editing (remains static in `constants/projects.ts`)
- Authentication or user-specific views
- Comments or interactions on projects
- Server-side rendering of modal content (client-side only)
- Video galleries (images only for MVP)
- Analytics tracking (can be added later)

## Context for Development

### Codebase Patterns

**Component Patterns (from investigation):**
- **CVA for Variants:** `ProjectCard.tsx` uses `class-variance-authority` for default/terminal/size variants
- **Theme Detection:** MutationObserver pattern used in `Hero.tsx` and `ProjectCard.tsx` to detect `data-theme` attribute changes
- **Named Exports:** All components use `export const ComponentName` (no default exports)
- **Framer Motion Usage:** `motion.div`, `whileHover`, `whileInView` patterns established
- **Utility Pattern:** `cn()` function from `src/lib/utils.ts` for className merging

**State Management (Zustand):**
- Store folder exists (`src/store/`) but is currently empty (only `.gitkeep`)
- Architecture mandates specific selectors: `const value = useStore((s) => s.value)` not `const { value } = useStore()`
- Actions defined inside store, not as separate functions

**Theming System:**
- Complete CSS Variable system in `src/app/globals.css` with Rich/Terminal modes
- Theme utilities in `src/lib/theme.ts` (getStoredTheme, setTheme, toggleTheme)
- Tailwind config maps utilities to CSS variables (e.g., `bg-background` → `var(--bg-primary)`)
- Z-index layers defined: `z-modal: 1200`, `z-sticky: 1100`

**Existing Integration Points:**
- `ProjectGrid.tsx` accepts `onProjectClick?: (projectId: string) => void` callback
- `page.tsx` has TODO comment for Epic 2: `// Future (Epic 2): Open modal with project details`
- Project data includes `images: string[]` array for gallery support

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `src/types/domain.ts` | Project interface (id, title, images[], fullDescription) |
| `src/constants/projects.ts` | Project data array + helper functions (getProjectById) |
| `src/components/features/ProjectCard.tsx` | Reference for CVA variant pattern + theme detection |
| `src/components/layout/ProjectGrid.tsx` | Integration point with onProjectClick callback |
| `src/components/layout/Hero.tsx` | Reference for MutationObserver theme detection |
| `src/app/page.tsx` | Main page to wire up modal state |
| `src/app/globals.css` | CSS variables + z-index layers (z-modal: 1200) |
| `src/lib/theme.ts` | Theme utility functions (getStoredTheme) |
| `src/lib/utils.ts` | cn() utility for className merging |
| `tailwind.config.ts` | Theme configuration with CSS variable mappings |
| `docs/planning-artifacts/architecture.md` | Architecture patterns and boundaries |
| `docs/planning-artifacts/epics.md` | Full Epic 2 requirements (Stories 2.1-2.4) |

### Technical Decisions

**State Management:**
- Use Zustand store pattern from Architecture document
- Store will manage: `activeProjectId`, `isModalOpen`
- Actions: `openProject(id)`, `closeProject()`
- Persist modal state in URL for shareability

**Animation Strategy:**
- Use Framer Motion's `AnimatePresence` for mount/unmount
- Use `layoutId` for shared element transitions
- Backdrop blur effect on modal background
- Respect `prefers-reduced-motion` accessibility setting

**URL Handling:**
- Use Next.js `useSearchParams` and `useRouter` hooks
- Format: `/?project=project-id`
- On modal open: push state with project ID
- On modal close: remove query parameter
- On page load with query: auto-open modal

**Image Optimization:**
- Use Next.js `next/image` for automatic optimization
- Implement lazy loading for gallery images
- Preload first image, load others on demand
- Handle loading states and errors gracefully

## Implementation Plan

### Phase 1: Global State Management (Story 2.1)

**Objective:** Create Zustand store for managing modal state globally across the application.

**Tasks:**

- [ ] **Task 1.1:** Create Zustand UI Store
  - File: `src/store/useUIStore.ts`
  - Action: Create Zustand store with state: `activeProjectId: string | null`, `isModalOpen: boolean`
  - Action: Add actions: `openProject(id: string)`, `closeProject()`
  - Action: Ensure actions update both states atomically
  - Pattern: Use specific selectors pattern from Architecture (`const value = useStore((s) => s.value)`)
  - Notes: Follow existing Zustand patterns from Architecture document

**Implementation Details for Task 1.1:**

```typescript
// src/store/useUIStore.ts
import { create } from 'zustand';

interface UIState {
  // Modal state
  activeProjectId: string | null;
  isModalOpen: boolean;
  
  // Actions
  openProject: (projectId: string) => void;
  closeProject: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  // Initial state
  activeProjectId: null,
  isModalOpen: false,
  
  // Actions (atomic updates)
  openProject: (projectId) => set({ 
    activeProjectId: projectId, 
    isModalOpen: true 
  }),
  
  closeProject: () => set({ 
    activeProjectId: null, 
    isModalOpen: false 
  }),
}));
```

---

### Phase 2: Modal Container Component (Story 2.2)

**Objective:** Build the modal container with backdrop, animations, and keyboard/click-outside handlers.

**Tasks:**

- [ ] **Task 2.1:** Create ESC key handler hook
  - File: `src/hooks/useKeyPress.ts`
  - Action: Create custom hook that listens for ESC keypress
  - Action: Accept callback function to execute on key press
  - Action: Clean up event listener on unmount
  - Notes: Reusable hook for keyboard interactions

- [ ] **Task 2.2:** Create ProjectModal component structure
  - File: `src/components/features/ProjectModal.tsx`
  - Action: Create modal container with Framer Motion `AnimatePresence`
  - Action: Consume `useUIStore` to get `activeProjectId` and `isModalOpen`
  - Action: Fetch project data using `getProjectById(activeProjectId)` from constants
  - Action: Handle null project case (show error or do nothing)
  - Pattern: Use named export `export const ProjectModal`
  - Pattern: Use CVA for variant-based styling (if needed)

- [ ] **Task 2.3:** Implement modal backdrop with blur
  - File: `src/components/features/ProjectModal.tsx` (continued)
  - Action: Add backdrop overlay with `backdrop-blur-lg` and `bg-black/50`
  - Action: Set z-index to `z-modal` (1200 from tailwind config)
  - Action: Add click handler to close modal when clicking backdrop
  - Action: Prevent click propagation on modal content (use `e.stopPropagation()`)
  - Notes: Theme-aware - Terminal mode may disable blur

- [ ] **Task 2.4:** Implement modal content layout
  - File: `src/components/features/ProjectModal.tsx` (continued)
  - Action: Create centered modal card with max-width (e.g., `max-w-5xl`)
  - Action: Display project title, fullDescription (with markdown support if needed), tech stack
  - Action: Add close button (X icon in top-right corner)
  - Action: Render ImageGallery component (placeholder for now, will be implemented in Phase 3)
  - Action: Display live/repo links if available
  - Action: Apply theme-aware styling (glass effect in Rich mode, border in Terminal mode)

- [ ] **Task 2.5:** Add Framer Motion animations
  - File: `src/components/features/ProjectModal.tsx` (continued)
  - Action: Wrap modal in `AnimatePresence` with `mode="wait"`
  - Action: Animate modal entry: opacity 0→1, scale 0.95→1
  - Action: Animate modal exit: opacity 1→0, scale 1→0.95
  - Action: Use `layoutId` for shared element transition from card (optional enhancement)
  - Action: Set `transition` duration to `var(--transition-base)` (300ms)
  - Notes: Respect `prefers-reduced-motion`

- [ ] **Task 2.6:** Integrate ESC and click-outside handlers
  - File: `src/components/features/ProjectModal.tsx` (continued)
  - Action: Use `useKeyPress('Escape', closeProject)` hook
  - Action: Add click handler to backdrop div to call `closeProject()`
  - Action: Ensure modal content stops propagation to prevent accidental closes

---

### Phase 3: Image Gallery Component (Story 2.3)

**Objective:** Create image carousel with navigation for viewing multiple project images.

**Tasks:**

- [ ] **Task 3.1:** Create ImageGallery component structure
  - File: `src/components/features/ImageGallery.tsx`
  - Action: Create component accepting `images: string[]` prop
  - Action: Add local state for `currentIndex` (starting at 0)
  - Action: Display current image using Next.js `Image` component (if available) or `<img>`
  - Pattern: Use named export

- [ ] **Task 3.2:** Implement image navigation controls
  - File: `src/components/features/ImageGallery.tsx` (continued)
  - Action: Add "Previous" and "Next" buttons
  - Action: Increment/decrement `currentIndex` on button click
  - Action: Disable "Previous" when at index 0
  - Action: Disable "Next" when at last image
  - Action: Add visual indicator showing current image (e.g., "2 / 5")
  - Notes: Buttons should be accessible (aria-labels)

- [ ] **Task 3.3:** Add mobile swipe support
  - File: `src/components/features/ImageGallery.tsx` (continued)
  - Action: Install `react-swipeable` or similar library if not already available
  - Action: Wrap image in swipe handler
  - Action: On swipe left: go to next image
  - Action: On swipe right: go to previous image
  - Notes: Check if library is needed or if can use native touch events

- [ ] **Task 3.4:** Implement image optimization and loading states
  - File: `src/components/features/ImageGallery.tsx` (continued)
  - Action: Use `next/image` component with `fill` or specific dimensions
  - Action: Add loading skeleton or spinner while image loads
  - Action: Handle image error state (broken image fallback)
  - Action: Preload first image, lazy load subsequent images
  - Action: Use `priority` prop for first image
  - Notes: Prevent layout shift (use aspect-ratio or fixed height)

- [ ] **Task 3.5:** Add theme-aware styling to gallery
  - File: `src/components/features/ImageGallery.tsx` (continued)
  - Action: Detect theme using MutationObserver pattern (from Hero/ProjectCard)
  - Action: In Rich mode: use smooth transitions, shadows
  - Action: In Terminal mode: use simple borders, no shadows
  - Action: Style navigation buttons to match current theme

- [ ] **Task 3.6:** Integrate ImageGallery into ProjectModal
  - File: `src/components/features/ProjectModal.tsx`
  - Action: Import and render `<ImageGallery images={project.images} />`
  - Action: Place gallery above or beside project description
  - Action: Ensure responsive layout (gallery stacks on mobile)

---

### Phase 4: URL Synchronization & Routing (Story 2.4)

**Objective:** Sync modal state with URL for shareable project links and browser history support.

**Tasks:**

- [ ] **Task 4.1:** Create custom hook for URL sync
  - File: `src/hooks/useProjectModal.ts`
  - Action: Use Next.js `useSearchParams()` and `useRouter()` hooks
  - Action: Read `?project=<id>` query parameter on mount
  - Action: If project ID exists in URL and is valid, call `openProject(id)`
  - Action: Listen to store changes and update URL when modal opens/closes
  - Notes: This hook orchestrates URL ↔ Store synchronization

- [ ] **Task 4.2:** Implement URL push on modal open
  - File: `src/hooks/useProjectModal.ts` (continued)
  - Action: When `isModalOpen` becomes true, push `?project=${activeProjectId}` to URL
  - Action: Use `router.push()` with `{ shallow: true }` to avoid page reload
  - Action: Maintain other query params if they exist (low priority)

- [ ] **Task 4.3:** Implement URL cleanup on modal close
  - File: `src/hooks/useProjectModal.ts` (continued)
  - Action: When `isModalOpen` becomes false, remove `?project=` from URL
  - Action: Use `router.push('/')` with `{ shallow: true }`
  - Action: Support browser back/forward buttons

- [ ] **Task 4.4:** Handle browser back/forward navigation
  - File: `src/hooks/useProjectModal.ts` (continued)
  - Action: Listen to `popstate` or use Next.js router events
  - Action: When user clicks back and URL changes, sync store state
  - Action: Close modal if query param is removed
  - Action: Open correct project if query param changes to different ID

- [ ] **Task 4.5:** Add URL sync hook to page component
  - File: `src/app/page.tsx`
  - Action: Import and call `useProjectModal()` at top of component
  - Action: This hook will auto-sync URL and store
  - Notes: Hook should handle all URL logic, no manual wiring needed

---

### Phase 5: Integration & Wiring (Connects all phases)

**Objective:** Connect all components together and integrate with existing ProjectGrid.

**Tasks:**

- [ ] **Task 5.1:** Add ProjectModal to page layout
  - File: `src/app/page.tsx`
  - Action: Import `ProjectModal` component
  - Action: Render `<ProjectModal />` outside main content (at root level)
  - Action: Modal will self-manage visibility based on store state
  - Notes: Modal is a singleton, always in DOM but conditionally visible

- [ ] **Task 5.2:** Wire ProjectGrid to open modal
  - File: `src/app/page.tsx`
  - Action: Import `useUIStore` and destructure `openProject` action
  - Action: Pass `openProject` to `<ProjectGrid onProjectClick={openProject} />`
  - Action: Remove console.log placeholder from existing onClick handler
  - Notes: This connects the grid click to the modal state

- [ ] **Task 5.3:** Verify theme detection in all new components
  - File: All new components
  - Action: Ensure `ProjectModal.tsx` and `ImageGallery.tsx` use theme-aware styling
  - Action: Test both Rich and Terminal modes
  - Action: Verify MutationObserver cleanup in useEffect return

---

### Phase 6: Validation & Polish

**Objective:** Test, validate, and ensure all acceptance criteria are met.

**Tasks:**

- [ ] **Task 6.1:** Manual testing - Modal functionality
  - Action: Click project card → Modal opens
  - Action: Press ESC → Modal closes
  - Action: Click backdrop → Modal closes
  - Action: Click inside modal content → Modal stays open
  - Action: Verify backdrop blur in Rich mode
  - Action: Verify no blur in Terminal mode

- [ ] **Task 6.2:** Manual testing - Image gallery
  - Action: Navigate images with next/prev buttons
  - Action: Swipe on mobile (if implemented)
  - Action: Verify images load without layout shift
  - Action: Verify first image loads with priority

- [ ] **Task 6.3:** Manual testing - URL sync
  - Action: Open modal → URL updates to `/?project=<id>`
  - Action: Close modal → URL reverts to `/`
  - Action: Refresh page with project URL → Modal auto-opens
  - Action: Use browser back button → Modal closes
  - Action: Use browser forward button → Modal reopens

- [ ] **Task 6.4:** Responsive testing
  - Action: Test modal on mobile (320px)
  - Action: Test modal on tablet (768px)
  - Action: Test modal on desktop (1280px+)
  - Action: Verify gallery stacks properly on mobile
  - Action: Ensure modal doesn't overflow viewport

- [ ] **Task 6.5:** Accessibility testing
  - Action: Tab through modal elements (focus trap should work)
  - Action: Test with screen reader (modal should announce)
  - Action: Verify ARIA labels on buttons
  - Action: Test with `prefers-reduced-motion` enabled
  - Action: Ensure keyboard navigation works (Tab, Esc)

- [ ] **Task 6.6:** Build and type checking
  - Action: Run `npx tsc --noEmit` → No errors
  - Action: Run `npm run lint` → No errors
  - Action: Run `npm run build` → Successful build
  - Action: Check bundle size (modal shouldn't significantly increase bundle)

### Acceptance Criteria

**Story 2.1: Global UI Store & Modal State**

- [ ] **AC 2.1.1:** Given the application is loaded, when I import `useUIStore`, then the store should export `activeProjectId`, `isModalOpen`, `openProject()`, and `closeProject()` functions
- [ ] **AC 2.1.2:** Given the store is in initial state, when I call `openProject("voting-app")`, then `activeProjectId` should be "voting-app" AND `isModalOpen` should be true (atomic update)
- [ ] **AC 2.1.3:** Given the modal is open with a project, when I call `closeProject()`, then `activeProjectId` should be null AND `isModalOpen` should be false
- [ ] **AC 2.1.4:** Given I use specific selector `useUIStore((s) => s.isModalOpen)`, when only `isModalOpen` changes, then only components using that selector should re-render

**Story 2.2: Project Modal Container**

- [ ] **AC 2.2.1:** Given I am on the project grid, when I click a project card, then a modal should expand with Framer Motion animation (opacity 0→1, scale 0.95→1)
- [ ] **AC 2.2.2:** Given the modal is open, when I look at the background, then I should see a blurred backdrop (in Rich mode) or solid backdrop (in Terminal mode) with z-index 1200
- [ ] **AC 2.2.3:** Given the modal is open, when I see the modal content, then it should display the project title, full description, tech stack tags, and links (Live/Repo)
- [ ] **AC 2.2.4:** Given the modal is open, when I press the "ESC" key, then the modal should close with exit animation
- [ ] **AC 2.2.5:** Given the modal is open, when I click the backdrop (outside modal content), then the modal should close
- [ ] **AC 2.2.6:** Given the modal is open, when I click inside the modal content area, then the modal should NOT close
- [ ] **AC 2.2.7:** Given the modal is open, when I click the X close button in the top-right corner, then the modal should close
- [ ] **AC 2.2.8:** Given I open a project with id "invalid-id", when the modal attempts to render, then it should handle the null project gracefully (show error or do nothing)

**Story 2.3: Image Gallery Component**

- [ ] **AC 2.3.1:** Given a project has multiple images (e.g., 4 images), when I view the project modal, then I should see the first image displayed prominently
- [ ] **AC 2.3.2:** Given I am viewing the first image, when I click the "Next" button, then I should see the second image
- [ ] **AC 2.3.3:** Given I am viewing the first image, when I try to click "Previous", then the button should be disabled
- [ ] **AC 2.3.4:** Given I am viewing the last image, when I try to click "Next", then the button should be disabled
- [ ] **AC 2.3.5:** Given I am on a mobile device viewing the gallery, when I swipe left on the image, then I should navigate to the next image
- [ ] **AC 2.3.6:** Given I am on a mobile device viewing the gallery, when I swipe right on the image, then I should navigate to the previous image
- [ ] **AC 2.3.7:** Given the gallery is loading images, when I observe the layout, then there should be NO layout shift (images should have defined dimensions or aspect-ratio)
- [ ] **AC 2.3.8:** Given an image fails to load, when the error occurs, then I should see a fallback image or error placeholder
- [ ] **AC 2.3.9:** Given the gallery uses `next/image`, when the first image loads, then it should use the `priority` prop for faster loading
- [ ] **AC 2.3.10:** Given I am viewing the gallery in Terminal mode, when I look at the styling, then navigation buttons should have green borders and no shadows

**Story 2.4: URL Sync & Routing Logic**

- [ ] **AC 2.4.1:** Given I click on the "voting-app" project card, when the modal opens, then the URL should update to `/?project=voting-app` without a page reload
- [ ] **AC 2.4.2:** Given the modal is open with `/?project=voting-app`, when I close the modal, then the URL should revert to `/` without a page reload
- [ ] **AC 2.4.3:** Given I navigate directly to `/?project=voting-app` in my browser, when the page loads, then the modal should automatically open with the "voting-app" project
- [ ] **AC 2.4.4:** Given the modal is open, when I click the browser back button, then the modal should close AND the URL should revert to `/`
- [ ] **AC 2.4.5:** Given the modal is closed after clicking back, when I click the browser forward button, then the modal should reopen with the correct project
- [ ] **AC 2.4.6:** Given I refresh the page while viewing `/?project=voting-app`, when the page reloads, then the modal should be open immediately
- [ ] **AC 2.4.7:** Given I navigate to `/?project=invalid-id`, when the page loads, then the modal should NOT open (or show error state)

**Cross-Story Integration Criteria**

- [ ] **AC INT.1:** Given I open a project modal via card click, when I look at the complete experience, then I should see: modal with backdrop blur + project details + image gallery + URL sync - all working together
- [ ] **AC INT.2:** Given I have `prefers-reduced-motion` enabled, when I open/close the modal, then animations should be minimal or instant
- [ ] **AC INT.3:** Given I test the modal on mobile (320px width), when I interact with it, then the modal should be fully scrollable and usable
- [ ] **AC INT.4:** Given I switch themes from Rich to Terminal while modal is open, when the theme changes, then the modal should update its styling without closing
- [ ] **AC INT.5:** Given I have TypeScript strict mode enabled, when I compile the code (`npx tsc --noEmit`), then there should be NO type errors in any new files

## Additional Context

### Dependencies

**Already Installed (package.json):**
- `zustand@^5.0.0` ✅
- `framer-motion@^12.0.0` ✅
- `next@^14.2.0` (with App Router) ✅
- `react@^18.3.1` ✅
- `tailwindcss@^3.4.0` ✅

**May Need to Install:**
- `react-swipeable@^7.0.0` or `@use-gesture/react` - For mobile swipe support in image gallery
- `react-markdown@^9.0.0` (OPTIONAL) - If fullDescription needs markdown rendering
- NO Radix UI Dialog needed - we're building custom modal with Framer Motion

**Installation Command (if needed):**
```bash
npm install react-swipeable
```

**Internal Dependencies:**
- Story 2.2 (Modal) depends on Story 2.1 (Store) - Must implement store first
- Story 2.3 (Gallery) depends on Story 2.2 (Modal) - Gallery renders inside modal
- Story 2.4 (URL Sync) can be implemented in parallel with Stories 2.2-2.3 but integrates with all
- Phase 5 (Integration) depends on ALL previous phases being complete

### Testing Strategy

**Automated Testing:**

1. **TypeScript Compilation:**
   ```bash
   npx tsc --noEmit
   ```
   - Should pass with NO errors
   - Validates all type definitions and interfaces

2. **ESLint Validation:**
   ```bash
   npm run lint
   ```
   - Should pass with NO warnings or errors
   - Ensures code quality standards

3. **Build Verification:**
   ```bash
   npm run build
   ```
   - Should complete successfully
   - Verifies production bundle is valid
   - Check bundle size doesn't increase dramatically

**Manual Testing Checklist:**

1. **Modal Functionality (Story 2.2):**
   - [ ] Click project card → Modal opens with animation
   - [ ] Press ESC → Modal closes
   - [ ] Click backdrop → Modal closes
   - [ ] Click inside modal → Modal stays open
   - [ ] Click X button → Modal closes
   - [ ] Test in Rich mode (backdrop blur visible)
   - [ ] Test in Terminal mode (no blur, green borders)

2. **Image Gallery (Story 2.3):**
   - [ ] First image displays on modal open
   - [ ] Next button navigates forward
   - [ ] Previous button navigates backward
   - [ ] Buttons disable at boundaries (first/last image)
   - [ ] Mobile swipe left/right works
   - [ ] Images load without layout shift
   - [ ] Loading states show correctly
   - [ ] Error states handled gracefully

3. **URL Sync (Story 2.4):**
   - [ ] Opening modal updates URL
   - [ ] Closing modal clears URL
   - [ ] Direct URL navigation opens modal
   - [ ] Browser back button closes modal
   - [ ] Browser forward button reopens modal
   - [ ] Page refresh maintains modal state
   - [ ] Invalid project ID handled gracefully

4. **Responsive Design:**
   - [ ] Test on mobile (320px - 768px)
   - [ ] Test on tablet (768px - 1024px)
   - [ ] Test on desktop (1024px+)
   - [ ] Modal scales appropriately
   - [ ] Gallery images responsive
   - [ ] Touch targets adequate on mobile

5. **Accessibility:**
   - [ ] Keyboard navigation (Tab, Shift+Tab, ESC)
   - [ ] Focus trap when modal open
   - [ ] ARIA labels on buttons
   - [ ] Screen reader announcements
   - [ ] `prefers-reduced-motion` respect
   - [ ] Sufficient color contrast
   - [ ] Semantic HTML structure

6. **Performance:**
   - [ ] Modal opens quickly (<100ms perceived)
   - [ ] Animations smooth (60fps)
   - [ ] Images load progressively
   - [ ] No jank during scroll
   - [ ] Bundle size reasonable

**Testing Tools:**
- Chrome DevTools (Responsive mode, Accessibility tab)
- Lighthouse (Performance, Accessibility scores)
- Browser testing (Chrome, Firefox, Safari)
- Mobile device testing (iOS Safari, Android Chrome)

###Notes

**Performance Considerations:**

1. **Conditional Rendering:**
   - Modal content should ONLY render when `isModalOpen === true`
   - Don't render hidden modal content in DOM unnecessarily
   - Use `{isModalOpen && <ModalContent />}` pattern with AnimatePresence

2. **Image Optimization:**
   - Use `next/image` with automatic optimization
   - Lazy load images beyond the first
   - Consider image dimensions to prevent layout shift
   - Use placeholder images or blur-up effect

3. **Re-render Prevention:**
   - Use specific Zustand selectors: `useUIStore((s) => s.isModalOpen)` not `useUIStore()`
   - Prevents unnecessary re-renders in components not using modal state
   - Critical for performance when grid has many cards

**Accessibility Considerations:**

1. **Focus Management:**
   - When modal opens, focus should move to modal content
   - When modal closes, focus should return to trigger button (project card)
   - Tab key should cycle only within modal when open (focus trap)
   - Consider using `useEffect` to manage focus programmatically

2. **ARIA Attributes:**
   - Modal should have `role="dialog"` and `aria-modal="true"`
   - Close buttons need `aria-label="Close modal"`
   - Gallery buttons need descriptive labels: `aria-label="Previous image"`, `aria-label="Next image"`
   - Image counter could use `aria-live="polite"` for screen reader announcements

3. **Keyboard Support:**
   - ESC to close (implemented via useKeyPress hook)
   - Arrow keys to navigate gallery (optional enhancement)
   - Enter/Space to activate buttons
   - Tab to navigate between interactive elements

**Known Limitations / Future Enhancements:**

1. **Markdown Support:**
   - Current spec displays `fullDescription` as plain text
   - Future: Add `react-markdown` to support rich formatting
   - Low priority for MVP

2. **Shared Element Transition:**
   - Framer Motion's `layoutId` could enable card→modal morph animation
   - Requires careful coordination between ProjectCard and ProjectModal
   - Optional enhancement, not required for AC pass

3. **Gallery Enhancements:**
   - Current spec: basic prev/next navigation
   - Future: thumbnail strip below main image
   - Future: keyboard arrow key support
   - Future: pinch-to-zoom on mobile
   - Future: fullscreen mode

4. **URL Sync Edge Cases:**
   - Current: Simple `?project=id` format
   - Future: Handle multiple modals (if needed)
   - Future: Preserve other query params from external sources
   - Current implementation uses shallow routing (no full page reload)

**High-Risk Items (Pre-Mortem):**

1. **Risk: URL Sync Race Conditions**
   - **Mitigation:** Use `useEffect` with proper dependency array
   - **Mitigation:** Ensure URL changes don't trigger duplicate store updates
   - **Testing:** Thoroughly test browser back/forward/refresh scenarios

2. **Risk: Theme Detection Memory Leaks**
   - **Mitigation:** Ensure MutationObserver cleanup in `useEffect` return
   - **Pattern:** Follow existing pattern from `Hero.tsx` and `ProjectCard.tsx`
   - **Testing:** Check for memory leaks during repeated open/close cycles

3. **Risk: Mobile Swipe Conflicts**
   - **Mitigation:** Swipe library should not interfere with page scroll
   - **Mitigation:** Only enable swipe within gallery container, not globally
   - **Testing:** Test on actual mobile devices, not just emulators

4. **Risk: Next.js Image Domain Configuration**
   - **Issue:** External images (placehold.co) may need domain allowlist
   - **Mitigation:** Update `next.config.mjs` with `images.remotePatterns` if needed
   - **Testing:** Verify images load in production build

5. **Risk: Z-Index Conflicts**
   - **Mitigation:** Use defined z-index layers from `tailwind.config.ts` (z-modal: 1200)
   - **Testing:** Ensure modal appears above all other content (theme toggle button is z-50, modal should be above)

**Implementation Order Rationale:**

The phase order is critical:
1. **Store first** - Foundation for all state management
2. **Modal container** - Core UI without gallery complexity
3. **Gallery** - Self-contained, integrates into modal
4. **URL sync** - Orchestration layer, depends on store being stable
5. **Integration** - Connects everything together
6. **Validation** - Ensures quality before marking complete

This order minimizes dependencies and allows incremental testing at each phase.

---

## File Manifest

**Files to CREATE:**

- `src/store/useUIStore.ts` - Zustand store for modal state (Story 2.1)
- `src/hooks/useKeyPress.ts` - ESC key handler hook (Story 2.2)
- `src/components/features/ProjectModal.tsx` - Modal container component (Story 2.2)
- `src/components/features/ImageGallery.tsx` - Image carousel component (Story 2.3)
- `src/hooks/useProjectModal.ts` - URL sync orchestration hook (Story 2.4)

**Files to MODIFY:**

- `src/app/page.tsx` - Add ProjectModal component, wire up openProject callback, add useProjectModal hook (Stories 2.2, 2.4, 2.5)

**Files to REFERENCE (no changes):**

- `src/types/domain.ts` - Project interface definition
- `src/constants/projects.ts` - getProjectById() helper
- `src/components/features/ProjectCard.tsx` - CVA pattern reference
- `src/lib/utils.ts` - cn() utility
- `src/lib/theme.ts` - Theme utilities
- `src/app/globals.css` - CSS variables, z-index

---

## Next Steps

**After Epic 2 Completion:**

1. **Epic 3:** Engineering Mastery (Dual Mode & Metrics)
   - Implement Performance HUD component
   - Finalize Terminal Mode styling refinements
   - Add Mode Toggle component to header

2. **Epic 4:** Engagement & Conversion
   - Social Links component
   - Copy Email action with toast notification
   - Contact section integration

**Immediate Next Action:**

Begin implementation starting with **Phase 1: Global State Management (Story 2.1)** by creating `src/store/useUIStore.ts`.

---

## Complexity Assessment

**Overall Complexity:** 6/10

**Rationale:**
- **State Management:** Zustand is straightforward (2/10)
- **Modal Component:** Standard pattern with Framer Motion (4/10)
- **Image Gallery:** Local state management, navigation logic (5/10)
- **URL Synchronization:** Tricky bi-directional sync logic (8/10)
- **Integration:** Multiple moving parts, requires careful orchestration (7/10)

**Estimated Time:** 6-8 hours for experienced developer

**Risk Level:** Medium
- URL sync has edge cases (browser navigation)
- Theme detection must avoid memory leaks
- Mobile swipe requires library integration
- Image optimization needs careful configuration

---

## Success Criteria

**Epic 2 is considered COMPLETE when:**

1. ✅ All 5 new files created and working
2. ✅ All 45 Acceptance Criteria pass (including integration criteria)
3. ✅ Modal opens/closes smoothly on all viewports
4. ✅ Image gallery navigates correctly with prev/next/swipe
5. ✅ URL syncs perfectly with modal state (including back/forward/refresh)
6. ✅ TypeScript compilation succeeds (`npx tsc --noEmit`)
7. ✅ Build completes without errors (`npm run build`)
8. ✅ ESLint passes (`npm run lint`)
9. ✅ Accessibility testing checklist complete
10. ✅ Theme switching works in modal (Rich ↔ Terminal)
11. ✅ Project data displays correctly (title, description, tech stack, images, links)
12. ✅ All changes committed to Git with proper message

---

**Document Status:** READY FOR REVIEW ✅  
**Last Updated:** 2026-01-14  
**Next Step:** User review and approval before marking ready-for-dev
