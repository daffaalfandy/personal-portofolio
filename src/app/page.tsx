"use client";

import { useState, useEffect, Suspense } from "react";
import { toggleTheme, getStoredTheme, type Theme } from "@/lib/theme";
import { Hero } from "@/components/layout/Hero";
import { ProjectGrid } from "@/components/layout/ProjectGrid";
import { ProjectModal } from "@/components/features/ProjectModal";
import { useProjectModal } from "@/hooks/useProjectModal";
import { useUIStore } from "@/store/useUIStore";

// Wrapper component for URL sync (requires Suspense)
function ProjectModalSync() {
    useProjectModal();
    return null;
}

export default function Home() {
    const [currentTheme, setCurrentTheme] = useState<Theme>("rich");
    const openProject = useUIStore((s) => s.openProject);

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
                    onProjectClick={openProject}
                />
            </section>

            {/* Project Modal (Epic 2) */}
            <ProjectModal />

            {/* URL Sync (wrapped in Suspense) */}
            <Suspense fallback={null}>
                <ProjectModalSync />
            </Suspense>
        </main>
    );
}
