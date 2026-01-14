"use client";

import { useState, useEffect } from "react";
import { toggleTheme, getStoredTheme, type Theme } from "@/lib/theme";
import { Hero } from "@/components/layout/Hero";
import { ProjectGrid } from "@/components/layout/ProjectGrid";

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
