"use client";

import { notFound } from "next/navigation";
import { getProjectById } from "@/constants/projects";
import { useUIStore } from "@/store/useUIStore";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { motion } from "framer-motion";

// Note: Footer needs to be created or we use ContactSection as footer replacement
import { ContactSection } from "@/components/layout/ContactSection";

export default function ProjectCaseStudy({ params }: { params: { slug: string } }) {
    const project = getProjectById(params.slug);
    const isTerminal = useUIStore((s) => s.isTerminal);

    if (!project) {
        notFound();
    }

    return (
        <main className={`min-h-screen bg-background ${isTerminal ? "scanlines" : ""}`}>
            <ThemeToggle />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 w-full z-40 p-6 pointer-events-none">
                <div className="max-w-7xl mx-auto flex justify-between pointer-events-auto">
                    <Link
                        href="/"
                        className={`flex items-center gap-2 text-sm font-medium transition-colors ${isTerminal
                            ? "text-accent hover:text-accent-secondary font-mono"
                            : "text-foreground-secondary hover:text-foreground"
                            }`}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {isTerminal ? "../home" : "Back to Home"}
                    </Link>
                </div>
            </nav>

            <article className="max-w-4xl mx-auto px-4 pt-24 pb-16">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6 mb-12"
                >
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech) => (
                            <span
                                key={tech}
                                className={`px-3 py-1 text-xs rounded-full ${isTerminal
                                    ? "border border-accent text-accent font-mono"
                                    : "bg-background-secondary text-foreground-secondary"
                                    }`}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <h1 className={`text-4xl md:text-5xl font-bold ${isTerminal ? "text-accent font-mono" : "text-foreground"}`}>
                        {isTerminal ? `> ${project.title}` : project.title}
                    </h1>

                    <p className="text-xl text-foreground-secondary leading-relaxed">
                        {project.shortDescription}
                    </p>

                    <div className="flex gap-4 pt-4">
                        {project.repoUrl && (
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isTerminal
                                    ? "border border-accent text-accent hover:bg-accent hover:text-background"
                                    : "bg-foreground text-background hover:bg-foreground/90"
                                    }`}
                            >
                                <Github className="w-4 h-4" />
                                <span>Source Code</span>
                            </a>
                        )}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isTerminal
                                    ? "border border-accent-secondary text-accent-secondary hover:bg-accent-secondary hover:text-background"
                                    : "bg-background-secondary text-foreground hover:bg-background-tertiary"
                                    }`}
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span>Live Demo</span>
                            </a>
                        )}
                    </div>
                </motion.div>

                {/* Cover Image */}
                {project.images && project.images.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mb-16 rounded-xl overflow-hidden border border-border shadow-2xl"
                    >
                        <img
                            src={project.images[0]}
                            alt={project.title}
                            className="w-full h-auto object-cover"
                        />
                    </motion.div>
                )}

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className={`prose max-w-none ${isTerminal ? "prose-invert font-mono" : "prose-neutral dark:prose-invert"
                        } prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-p:leading-relaxed prose-img:rounded-xl`}
                >
                    <ReactMarkdown>{project.fullDescription || ""}</ReactMarkdown>
                </motion.div>
            </article>

            <ContactSection />
        </main>
    );
}
