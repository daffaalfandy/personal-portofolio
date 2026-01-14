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
    plugins: [require("@tailwindcss/typography")],
};

export default config;

