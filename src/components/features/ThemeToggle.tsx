"use client";

import { useUIStore } from "@/store/useUIStore";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export const ThemeToggle = () => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const toggleTheme = useUIStore((s) => s.toggleTheme);
    const [mounted, setMounted] = useState(false);
    const [announcement, setAnnouncement] = useState("");

    // Prevent hydration mismatch
    useEffect(() => setMounted(true), []);
    if (!mounted) return null;

    const handleToggle = () => {
        toggleTheme();
        setAnnouncement(`Switched to ${!isTerminal ? 'Terminal' : 'Rich'} mode`);
        setTimeout(() => setAnnouncement(""), 1000);
    };

    return (
        <>
            <motion.button
                onClick={handleToggle}
                aria-label={`Switch to ${isTerminal ? 'Rich' : 'Terminal'} mode`}
                className={`fixed top-4 right-4 z-tooltip w-12 h-12 rounded-lg flex items-center justify-center transition-all ${isTerminal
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

            {/* Screen reader announcement */}
            <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
                {announcement}
            </div>
        </>
    );
};
