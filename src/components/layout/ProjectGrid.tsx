"use client";

import { projects, getFeaturedProjects } from "@/constants";
import { ProjectCard } from "@/components/features/ProjectCard";
import { motion } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";

export interface ProjectGridProps {
    /**
     * Whether to show only featured projects
     */
    featuredOnly?: boolean;

    /**
     * Maximum number of projects to display
     */
    limit?: number;

    /**
     * Callback when a project card is clicked
     */
    onProjectClick?: (projectId: string) => void;
}

/**
 * ProjectGrid Component
 * 
 * Displays a responsive grid of project cards.
 * Features:
 * - Responsive columns (1/2/3)
 * - Optional filtering (featured only)
 * - Staggered animation on scroll
 * - Empty state handling
 */
export const ProjectGrid = ({
    featuredOnly = false,
    limit,
    onProjectClick,
}: ProjectGridProps) => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const displayProjects = featuredOnly
        ? getFeaturedProjects()
        : projects;

    const limitedProjects = limit
        ? displayProjects.slice(0, limit)
        : displayProjects;

    if (limitedProjects.length === 0) {
        return (
            <div className="text-center py-16">
                <p className="text-foreground-secondary text-lg">
                    No projects to display yet.
                </p>
            </div>
        );
    }

    return (
        <section className="w-full">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-12 text-center"
            >
                <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isTerminal ? "text-accent font-mono" : "text-foreground"
                    }`}>
                    {isTerminal ? "> " : ""}{featuredOnly ? "Featured Projects" : "All Projects"}
                </h2>
                <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
                    {featuredOnly
                        ? "A selection of my best work showcasing engineering excellence."
                        : "Explore my complete portfolio of projects and experiments."}
                </p>
            </motion.div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {limitedProjects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        onClick={() => onProjectClick?.(project.id)}
                    />
                ))}
            </div>

            {/* Show More Button (if limited) */}
            {limit && displayProjects.length > limit && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-12 text-center"
                >
                    <button
                        onClick={() => {
                            // Future: Implement "load more" or navigate to full portfolio page
                            console.log("Show more projects");
                        }}
                        className="px-8 py-3 bg-accent text-background rounded-lg font-medium hover:shadow-glow transition-all duration-300"
                    >
                        View All Projects ({displayProjects.length})
                    </button>
                </motion.div>
            )}
        </section>
    );
};
