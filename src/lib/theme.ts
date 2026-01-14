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
