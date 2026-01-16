"use client";

import { Suspense } from "react";
import { Hero } from "@/components/layout/Hero";
import { ProjectGrid } from "@/components/layout/ProjectGrid";
import { ContactSection } from "@/components/layout/ContactSection";
import { SkillsSection } from "@/components/layout/SkillsSection";
import { ProjectModal } from "@/components/features/ProjectModal";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { PerformanceHUD } from "@/components/features/PerformanceHUD";
import { ResumeRequestModal } from "@/components/features/ResumeRequestModal";
import { useProjectModal } from "@/hooks/useProjectModal";
import { useUIStore } from "@/store/useUIStore";

// Wrapper component for URL sync (requires Suspense)
function ProjectModalSync() {
    useProjectModal();
    return null;
}

export default function Home() {
    const openProject = useUIStore((s) => s.openProject);

    return (
        <main className="min-h-screen bg-background">
            {/* Fixed Theme Toggle Button */}
            <ThemeToggle />

            {/* Performance HUD */}
            <PerformanceHUD />

            {/* Hero Section */}
            <Hero />

            {/* Projects Section */}
            <section id="projects" className="max-w-7xl mx-auto px-4 py-16 md:py-24">
                <ProjectGrid
                    featuredOnly={false}
                    onProjectClick={openProject}
                />
            </section>

            {/* Skills Section */}
            <SkillsSection />

            {/* Contact Section */}
            <ContactSection />

            {/* Project Modal (Epic 2) */}
            <ProjectModal />

            {/* Resume Request Modal (Epic 6) */}
            <ResumeRequestModal />

            {/* URL Sync (wrapped in Suspense) */}
            <Suspense fallback={null}>
                <ProjectModalSync />
            </Suspense>
        </main>
    );
}
