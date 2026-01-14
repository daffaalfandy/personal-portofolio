"use client";

import { useState, useEffect } from "react";
import { toggleTheme, getStoredTheme, type Theme } from "@/lib/theme";
import { Hero } from "@/components/layout/Hero";

export default function Home() {
    const [currentTheme, setCurrentTheme] = useState<Theme>("rich");

    useEffect(() => {
        setCurrentTheme(getStoredTheme());
    }, []);

    const handleToggleTheme = () => {
        const newTheme = toggleTheme();
        setCurrentTheme(newTheme);
    };

    return (
        <main className="min-h-screen bg-background">
            {/* Fixed Theme Toggle Button */}
            <button
                onClick={handleToggleTheme}
                className="fixed top-6 right-6 z-50 px-6 py-3 bg-accent text-background rounded-lg hover:shadow-glow transition-all duration-300 font-mono text-sm"
            >
                {currentTheme === "rich" ? "→ TERMINAL" : "→ RICH"}
            </button>

            {/* Hero Section */}
            <Hero />

            {/* Projects Section - Placeholder for Story 1.5 */}
            <section id="projects" className="min-h-screen px-4 py-16">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-bold text-center mb-8 text-gradient">
                        Featured Projects
                    </h2>
                    <p className="text-center text-foreground-secondary text-lg">
                        Project grid will be implemented in Story 1.5
                    </p>
                </div>
            </section>
        </main>
    );
}
