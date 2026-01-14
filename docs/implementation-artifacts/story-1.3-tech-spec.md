# Technical Specification: Story 1.3 - Design System Foundation

**Story Reference:** Epic 1, Story 1.3  
**Epic:** Core Foundation & Portfolio Grid  
**Created:** 2026-01-13  
**Status:** Ready for Implementation

---

## Story Context

### User Story

**As a** Designer/Developer,  
**I want to** set up the global CSS variables and Tailwind configuration,  
**So that** I can eventually support both "Rich" and "Terminal" modes using the same utility classes.

### Acceptance Criteria

1. **Given** The project structure exists  
   **When** I define the root CSS variables in `src/app/globals.css` for both light (Rich) and dark (Terminal) themes (initially placeholders or basic mappings)  
   **Then** I should be able to use a class like `bg-background` and see it apply the correct variable color

2. **And** I update `tailwind.config.ts` to map colors and spacing to these CSS variables

3. **And** The fonts (Inter and potentially a Monospace font) are configured in `layout.tsx`

---

## Technical Analysis

### Current State Assessment

**Prerequisites:**
- ✅ Story 1.1 completed (Tailwind CSS installed)
- ✅ Story 1.2 completed (Types defined)
- ✅ `src/app/globals.css` exists (from Next.js init)
- ✅ `tailwind.config.ts` exists

**Architecture Requirements:**

From `docs/planning-artifacts/architecture.md`:
- **Theming:** CSS Variable-based engine for dual-mode support
- **Design Integrity:** Design Token system must fully abstract values
- **Anti-Pattern:** Avoid hardcoded colors in components

From `docs/planning-artifacts/ux-design-specification.md`:
- **Rich Mode:** Deep Graphite (#0A0A0A), Glassmorphism, Electric Blue/Purple
- **Terminal Mode:** Pure Black (#000000), Green (#00FF00), Monospace
- **Typography:** Inter (Rich), Monospace (Terminal)

---

## Implementation Plan

### Phase 1: CSS Variables Definition

**Objective:** Create a comprehensive CSS Variable system supporting both themes.

#### File: `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* ============================================================================
   DESIGN TOKENS - CSS VARIABLES
   ============================================================================
   
   This system supports dual-mode theming:
   - Default (data-theme="rich"): Glassmorphism, vibrant colors
   - Terminal (data-theme="terminal"): Monospace, green accents
   
   All components MUST use these variables via Tailwind utilities.
   Never hardcode colors directly.
============================================================================ */

@layer base {
  :root {
    /* Default theme is "Rich Mode" */
    --theme-mode: "rich";
    
    /* ========================================================================
       TYPOGRAPHY
    ======================================================================== */
    
    --font-primary: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    --font-mono: "JetBrains Mono", "Fira Code", "Courier New", monospace;
    
    /* Font Sizes (Fluid Typography) */
    --text-xs: 0.75rem;      /* 12px */
    --text-sm: 0.875rem;     /* 14px */
    --text-base: 1rem;       /* 16px */
    --text-lg: 1.125rem;     /* 18px */
    --text-xl: 1.25rem;      /* 20px */
    --text-2xl: 1.5rem;      /* 24px */
    --text-3xl: 1.875rem;    /* 30px */
    --text-4xl: 2.25rem;     /* 36px */
    --text-5xl: 3rem;        /* 48px */
    
    /* ========================================================================
       COLORS - RICH MODE (Default)
    ======================================================================== */
    
    /* Background Colors */
    --bg-primary: #0A0A0A;           /* Deep Graphite */
    --bg-secondary: #1A1A1A;         /* Slightly lighter */
    --bg-tertiary: #2A2A2A;          /* Card backgrounds */
    --bg-glass: rgba(255, 255, 255, 0.05); /* Glassmorphism overlay */
    
    /* Text Colors */
    --text-primary: #FFFFFF;         /* Primary text */
    --text-secondary: #B0B0B0;       /* Secondary text */
    --text-tertiary: #808080;        /* Muted text */
    --text-inverse: #0A0A0A;         /* Text on light backgrounds */
    
    /* Accent Colors */
    --accent-primary: #3B82F6;       /* Electric Blue */
    --accent-secondary: #8B5CF6;     /* Purple */
    --accent-gradient: linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%);
    
    /* Border Colors */
    --border-primary: rgba(255, 255, 255, 0.1);
    --border-secondary: rgba(255, 255, 255, 0.05);
    --border-accent: #3B82F6;
    
    /* State Colors */
    --color-success: #10B981;        /* Green */
    --color-warning: #F59E0B;        /* Amber */
    --color-error: #EF4444;          /* Red */
    --color-info: #3B82F6;           /* Blue */
    
    /* ========================================================================
       SPACING & LAYOUT
    ======================================================================== */
    
    --spacing-xs: 0.25rem;   /* 4px */
    --spacing-sm: 0.5rem;    /* 8px */
    --spacing-md: 1rem;      /* 16px */
    --spacing-lg: 1.5rem;    /* 24px */
    --spacing-xl: 2rem;      /* 32px */
    --spacing-2xl: 3rem;     /* 48px */
    --spacing-3xl: 4rem;     /* 64px */
    
    /* Container Widths */
    --container-sm: 640px;
    --container-md: 768px;
    --container-lg: 1024px;
    --container-xl: 1280px;
    --container-2xl: 1536px;
    
    /* ========================================================================
       EFFECTS
    ======================================================================== */
    
    /* Shadows */
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    --shadow-glow: 0 0 20px rgba(59, 130, 246, 0.3);
    
    /* Blur Effects (Glassmorphism) */
    --blur-sm: 4px;
    --blur-md: 8px;
    --blur-lg: 16px;
    --blur-xl: 24px;
    
    /* Border Radius */
    --radius-sm: 0.25rem;    /* 4px */
    --radius-md: 0.5rem;     /* 8px */
    --radius-lg: 0.75rem;    /* 12px */
    --radius-xl: 1rem;       /* 16px */
    --radius-2xl: 1.5rem;    /* 24px */
    --radius-full: 9999px;
    
    /* Transitions */
    --transition-fast: 150ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-base: 300ms cubic-bezier(0.4, 0, 0.2, 1);
    --transition-slow: 500ms cubic-bezier(0.4, 0, 0.2, 1);
    
    /* Z-Index Layers */
    --z-base: 0;
    --z-dropdown: 1000;
    --z-sticky: 1100;
    --z-modal: 1200;
    --z-popover: 1300;
    --z-tooltip: 1400;
  }
  
  /* ========================================================================
     TERMINAL MODE THEME
  ======================================================================== */
  
  [data-theme="terminal"] {
    --theme-mode: "terminal";
    
    /* Typography */
    --font-primary: var(--font-mono);
    
    /* Background Colors */
    --bg-primary: #000000;           /* Pure Black */
    --bg-secondary: #0A0A0A;         /* Slightly lighter */
    --bg-tertiary: #1A1A1A;          /* Card backgrounds */
    --bg-glass: rgba(0, 255, 0, 0.02); /* Subtle green tint */
    
    /* Text Colors */
    --text-primary: #00FF00;         /* Matrix Green */
    --text-secondary: #00CC00;       /* Dimmer green */
    --text-tertiary: #009900;        /* Muted green */
    --text-inverse: #000000;         /* Black text */
    
    /* Accent Colors */
    --accent-primary: #00FF00;       /* Green */
    --accent-secondary: #00FFFF;     /* Cyan */
    --accent-gradient: linear-gradient(135deg, #00FF00 0%, #00FFFF 100%);
    
    /* Border Colors */
    --border-primary: #00FF00;
    --border-secondary: rgba(0, 255, 0, 0.3);
    --border-accent: #00FF00;
    
    /* State Colors */
    --color-success: #00FF00;
    --color-warning: #FFFF00;        /* Yellow */
    --color-error: #FF0000;          /* Red */
    --color-info: #00FFFF;           /* Cyan */
    
    /* Effects */
    --shadow-sm: none;
    --shadow-md: none;
    --shadow-lg: none;
    --shadow-xl: none;
    --shadow-glow: 0 0 10px rgba(0, 255, 0, 0.5);
    
    /* Disable blur in Terminal mode */
    --blur-sm: 0px;
    --blur-md: 0px;
    --blur-lg: 0px;
    --blur-xl: 0px;
  }
  
  /* ========================================================================
     BASE STYLES
  ======================================================================== */
  
  * {
    @apply border-border;
  }
  
  html {
    @apply scroll-smooth;
  }
  
  body {
    @apply bg-background text-foreground;
    font-family: var(--font-primary);
    font-feature-settings: "rlig" 1, "calt" 1;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
  
  /* ========================================================================
     CUSTOM UTILITY CLASSES
  ======================================================================== */
  
  /* Glassmorphism Effect (Rich Mode Only) */
  .glass {
    background: var(--bg-glass);
    backdrop-filter: blur(var(--blur-md));
    -webkit-backdrop-filter: blur(var(--blur-md));
    border: 1px solid var(--border-primary);
  }
  
  /* Gradient Text */
  .text-gradient {
    background: var(--accent-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  /* Glow Effect */
  .glow {
    box-shadow: var(--shadow-glow);
  }
  
  /* Terminal Cursor Animation */
  .terminal-cursor::after {
    content: "▋";
    animation: blink 1s step-end infinite;
    color: var(--accent-primary);
  }
  
  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
  
  /* Scanline Effect (Terminal Mode) */
  [data-theme="terminal"] .scanlines {
    position: relative;
    overflow: hidden;
  }
  
  [data-theme="terminal"] .scanlines::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      to bottom,
      transparent 50%,
      rgba(0, 255, 0, 0.05) 50%
    );
    background-size: 100% 4px;
    pointer-events: none;
    z-index: var(--z-base);
  }
}
```

---

### Phase 2: Tailwind Configuration Update

**Objective:** Map Tailwind utilities to CSS variables.

#### File: `tailwind.config.ts`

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
      /* ====================================================================
         COLORS - Mapped to CSS Variables
      ==================================================================== */
      colors: {
        // Background colors
        background: "var(--bg-primary)",
        "background-secondary": "var(--bg-secondary)",
        "background-tertiary": "var(--bg-tertiary)",
        glass: "var(--bg-glass)",
        
        // Text colors
        foreground: "var(--text-primary)",
        "foreground-secondary": "var(--text-secondary)",
        "foreground-tertiary": "var(--text-tertiary)",
        "foreground-inverse": "var(--text-inverse)",
        
        // Accent colors
        accent: "var(--accent-primary)",
        "accent-secondary": "var(--accent-secondary)",
        
        // Border colors
        border: "var(--border-primary)",
        "border-secondary": "var(--border-secondary)",
        "border-accent": "var(--border-accent)",
        
        // State colors
        success: "var(--color-success)",
        warning: "var(--color-warning)",
        error: "var(--color-error)",
        info: "var(--color-info)",
      },
      
      /* ====================================================================
         TYPOGRAPHY
      ==================================================================== */
      fontFamily: {
        sans: ["var(--font-primary)"],
        mono: ["var(--font-mono)"],
      },
      
      fontSize: {
        xs: "var(--text-xs)",
        sm: "var(--text-sm)",
        base: "var(--text-base)",
        lg: "var(--text-lg)",
        xl: "var(--text-xl)",
        "2xl": "var(--text-2xl)",
        "3xl": "var(--text-3xl)",
        "4xl": "var(--text-4xl)",
        "5xl": "var(--text-5xl)",
      },
      
      /* ====================================================================
         SPACING
      ==================================================================== */
      spacing: {
        xs: "var(--spacing-xs)",
        sm: "var(--spacing-sm)",
        md: "var(--spacing-md)",
        lg: "var(--spacing-lg)",
        xl: "var(--spacing-xl)",
        "2xl": "var(--spacing-2xl)",
        "3xl": "var(--spacing-3xl)",
      },
      
      /* ====================================================================
         EFFECTS
      ==================================================================== */
      boxShadow: {
        sm: "var(--shadow-sm)",
        DEFAULT: "var(--shadow-md)",
        md: "var(--shadow-md)",
        lg: "var(--shadow-lg)",
        xl: "var(--shadow-xl)",
        glow: "var(--shadow-glow)",
      },
      
      backdropBlur: {
        sm: "var(--blur-sm)",
        DEFAULT: "var(--blur-md)",
        md: "var(--blur-md)",
        lg: "var(--blur-lg)",
        xl: "var(--blur-xl)",
      },
      
      borderRadius: {
        sm: "var(--radius-sm)",
        DEFAULT: "var(--radius-md)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
        xl: "var(--radius-xl)",
        "2xl": "var(--radius-2xl)",
        full: "var(--radius-full)",
      },
      
      /* ====================================================================
         TRANSITIONS
      ==================================================================== */
      transitionDuration: {
        fast: "150ms",
        DEFAULT: "300ms",
        slow: "500ms",
      },
      
      transitionTimingFunction: {
        DEFAULT: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
      
      /* ====================================================================
         Z-INDEX
      ==================================================================== */
      zIndex: {
        base: "0",
        dropdown: "1000",
        sticky: "1100",
        modal: "1200",
        popover: "1300",
        tooltip: "1400",
      },
      
      /* ====================================================================
         ANIMATIONS
      ==================================================================== */
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-out": {
          "0%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
        "slide-up": {
          "0%": { transform: "translateY(10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-10px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        blink: {
          "0%, 50%": { opacity: "1" },
          "51%, 100%": { opacity: "0" },
        },
      },
      
      animation: {
        "fade-in": "fade-in var(--transition-base) ease-out",
        "fade-out": "fade-out var(--transition-base) ease-out",
        "slide-up": "slide-up var(--transition-base) ease-out",
        "slide-down": "slide-down var(--transition-base) ease-out",
        blink: "blink 1s step-end infinite",
      },
    },
  },
  plugins: [],
};

export default config;
```

---

### Phase 3: Font Configuration

**Objective:** Load and configure Inter and JetBrains Mono fonts.

#### File: `src/app/layout.tsx`

```typescript
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* ============================================================================
   FONT CONFIGURATION
============================================================================ */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-primary",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

/* ============================================================================
   METADATA
============================================================================ */

export const metadata: Metadata = {
  title: "Daffaalfandy - Senior Full-Stack Engineer",
  description: "High-performance portfolio showcasing engineering excellence and modern web development.",
  keywords: ["portfolio", "web development", "Next.js", "TypeScript", "full-stack"],
  authors: [{ name: "Daffaalfandy" }],
  creator: "Daffaalfandy",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://daffaalfandy.com",
    title: "Daffaalfandy - Senior Full-Stack Engineer",
    description: "High-performance portfolio showcasing engineering excellence.",
    siteName: "Daffaalfandy Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daffaalfandy - Senior Full-Stack Engineer",
    description: "High-performance portfolio showcasing engineering excellence.",
  },
};

/* ============================================================================
   ROOT LAYOUT
============================================================================ */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
```

---

### Phase 4: Theme Utility Helper

**Objective:** Create a utility to programmatically toggle themes.

#### File: `src/lib/theme.ts`

```typescript
/**
 * Theme Utility Functions
 * 
 * Helpers for managing the dual-mode theme system.
 */

export type Theme = "rich" | "terminal";

const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * Get the current theme from localStorage or default to "rich"
 */
export function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "rich";
  
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return (stored === "terminal" ? "terminal" : "rich") as Theme;
}

/**
 * Set the theme and persist to localStorage
 */
export function setTheme(theme: Theme): void {
  if (typeof window === "undefined") return;
  
  // Update DOM
  document.documentElement.setAttribute("data-theme", theme);
  
  // Persist to localStorage
  localStorage.setItem(THEME_STORAGE_KEY, theme);
}

/**
 * Toggle between rich and terminal themes
 */
export function toggleTheme(): Theme {
  const current = getStoredTheme();
  const next: Theme = current === "rich" ? "terminal" : "rich";
  setTheme(next);
  return next;
}

/**
 * Initialize theme on page load (prevents flash of wrong theme)
 * Call this in a <script> tag in the <head> for instant application
 */
export function initTheme(): void {
  const theme = getStoredTheme();
  setTheme(theme);
}

/**
 * Get theme-specific value
 * Useful for conditional rendering based on theme
 */
export function getThemeValue<T>(richValue: T, terminalValue: T): T {
  const theme = getStoredTheme();
  return theme === "terminal" ? terminalValue : richValue;
}
```

---

## Validation Criteria

### Visual Validation

**1. Test CSS Variables in Browser:**

Open the dev server and run in browser console:

```javascript
// Get computed styles
const root = document.documentElement;
const styles = getComputedStyle(root);

// Check Rich Mode variables
console.log("Background:", styles.getPropertyValue("--bg-primary"));
console.log("Text:", styles.getPropertyValue("--text-primary"));
console.log("Accent:", styles.getPropertyValue("--accent-primary"));

// Switch to Terminal mode
root.setAttribute("data-theme", "terminal");

// Check Terminal Mode variables
console.log("Terminal Background:", styles.getPropertyValue("--bg-primary"));
console.log("Terminal Text:", styles.getPropertyValue("--text-primary"));
```

**Expected:**
- Rich mode shows `#0A0A0A` for background
- Terminal mode shows `#000000` for background

**2. Test Tailwind Utilities:**

Create a test component in `src/app/page.tsx`:

```tsx
export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <h1 className="text-4xl font-bold text-gradient mb-4">
        Design System Test
      </h1>
      
      <div className="glass p-6 rounded-lg mb-4">
        <p className="text-lg">Glassmorphism Card (Rich Mode)</p>
      </div>
      
      <div className="bg-background-secondary border border-border p-6 rounded-lg">
        <p className="text-foreground-secondary">Secondary Background</p>
      </div>
      
      <button className="mt-4 px-4 py-2 bg-accent text-background rounded-md hover:shadow-glow transition">
        Accent Button
      </button>
    </div>
  );
}
```

**3. Test Font Loading:**

Check in DevTools Network tab:
- `Inter` font files should load
- `JetBrains Mono` font files should load

### Automated Checks

**1. Build Test:**
```bash
npm run build
```
**Expected:** No CSS errors, build succeeds.

**2. Tailwind IntelliSense:**
In VS Code, type `className="bg-` and verify autocomplete shows:
- `bg-background`
- `bg-background-secondary`
- `bg-accent`

### Manual Checklist

- [ ] CSS variables defined for both themes
- [ ] Tailwind config maps to CSS variables
- [ ] Fonts load correctly (Inter and JetBrains Mono)
- [ ] `bg-background` class applies correct color
- [ ] `text-foreground` class applies correct color
- [ ] Switching `data-theme` attribute changes colors
- [ ] Custom utility classes work (`.glass`, `.text-gradient`)
- [ ] No console errors on page load

---

## Implementation Notes

### Color Palette Rationale

**Rich Mode:**
- **#0A0A0A**: Deep graphite creates premium feel
- **#3B82F6**: Electric blue for tech/modern vibe
- **#8B5CF6**: Purple for creativity/innovation

**Terminal Mode:**
- **#000000**: Pure black for authentic terminal look
- **#00FF00**: Classic Matrix green for developer aesthetic
- **#00FFFF**: Cyan for secondary accents

### Performance Considerations

**CSS Variables vs. Tailwind Classes:**
- CSS variables enable instant theme switching without re-rendering
- No JavaScript required for theme application (except toggle)
- Smaller bundle size than duplicate class definitions

**Font Loading Strategy:**
- `display: swap` prevents invisible text during load
- Subset to `latin` reduces file size
- Variable fonts not used (better browser support)

### Accessibility Notes

**Color Contrast:**
- Rich Mode: White text (#FFFFFF) on dark background (#0A0A0A) = 19.5:1 (AAA)
- Terminal Mode: Green text (#00FF00) on black (#000000) = 15.3:1 (AAA)

**Reduced Motion:**
Add to `globals.css`:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## File Manifest

### Files Modified

1. `src/app/globals.css` - Complete CSS variable system
2. `tailwind.config.ts` - Tailwind utility mappings
3. `src/app/layout.tsx` - Font configuration

### Files Created

1. `src/lib/theme.ts` - Theme utility functions

### Total Lines Added

- `globals.css`: ~350 lines
- `tailwind.config.ts`: ~150 lines
- `layout.tsx`: ~60 lines
- `theme.ts`: ~70 lines
- **Total: ~630 lines**

---

## Next Steps

**After Story 1.3 Completion:**

1. **Story 1.4**: Use design tokens in Hero component
2. **Story 1.5**: Use design tokens in Grid/Card components
3. **Epic 3**: Implement theme toggle component using `src/lib/theme.ts`

**Immediate Usage:**
- All future components should use Tailwind utilities (e.g., `bg-background`)
- Never hardcode colors (e.g., `bg-[#0A0A0A]`)
- Use custom classes (`.glass`, `.text-gradient`) for special effects

---

## Acceptance Criteria Mapping

| Acceptance Criteria | Implementation | Validation |
|---------------------|----------------|------------|
| Define CSS variables for both themes | Phase 1 | Browser console test |
| Update Tailwind config | Phase 2 | IntelliSense test |
| Configure fonts | Phase 3 | Network tab check |

---

## Complexity Assessment

**Story Complexity:** 6/10

**Rationale:**
- Requires understanding of CSS variables and Tailwind
- Need to design comprehensive token system
- Font configuration with Next.js specifics
- Medium complexity but well-documented

**Estimated Time:** 2-3 hours

**Risk Level:** Low-Medium
- CSS is forgiving (won't break build)
- Can iterate easily
- Visual feedback immediate

---

## Success Criteria

**Story 1.3 is considered COMPLETE when:**

1. ✅ `globals.css` has complete CSS variable system
2. ✅ Both `rich` and `terminal` themes defined
3. ✅ `tailwind.config.ts` maps utilities to variables
4. ✅ Inter and JetBrains Mono fonts load correctly
5. ✅ `bg-background` class works in components
6. ✅ `text-foreground` class works in components
7. ✅ Switching `data-theme` attribute changes appearance
8. ✅ Custom utility classes (`.glass`, `.text-gradient`) work
9. ✅ Build succeeds without CSS errors
10. ✅ Changes are committed to Git

---

**Document Status:** Ready for Implementation ✅  
**Last Updated:** 2026-01-13  
**Dependencies:** Story 1.1 (Tailwind installed)
