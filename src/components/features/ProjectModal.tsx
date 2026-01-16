"use client";

import { useUIStore } from "@/store/useUIStore";
import { getProjectById } from "@/constants/projects";
import { useKeyPress } from "@/hooks/useKeyPress";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { ImageGallery } from "./ImageGallery";
import ReactMarkdown from "react-markdown";

/**
 * Project Modal Component
 * 
 * Displays detailed project information in a modal overlay.
 * Features:
 * - Backdrop blur effect (Rich mode) / solid backdrop (Terminal mode)
 * - ESC key and click-outside to close
 * - Focus trap for accessibility
 * - Framer Motion animations
 * - Image gallery integration
 * - Theme-aware styling
 */
export const ProjectModal = () => {
    const isModalOpen = useUIStore((s) => s.isModalOpen);
    const activeProjectId = useUIStore((s) => s.activeProjectId);
    const closeProject = useUIStore((s) => s.closeProject);
    const isTerminal = useUIStore((s) => s.isTerminal);

    const modalRef = useRef<HTMLDivElement>(null);
    const previousFocusRef = useRef<HTMLElement | null>(null);

    // Focus management and body scroll lock
    useEffect(() => {
        if (isModalOpen) {
            // Store the currently focused element
            previousFocusRef.current = document.activeElement as HTMLElement;

            // Lock body scroll
            document.body.style.overflow = 'hidden';

            // Focus the modal after animation
            setTimeout(() => {
                modalRef.current?.focus();
            }, 100);
        } else {
            // Unlock body scroll
            document.body.style.overflow = '';

            // Return focus to the element that opened the modal
            if (previousFocusRef.current) {
                previousFocusRef.current.focus();
            }
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isModalOpen]);

    // Focus trap
    useEffect(() => {
        if (!isModalOpen || !modalRef.current) return;

        const handleTabKey = (e: KeyboardEvent) => {
            if (e.key !== 'Tab') return;

            const focusableElements = modalRef.current?.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (!focusableElements || focusableElements.length === 0) return;

            const firstElement = focusableElements[0] as HTMLElement;
            const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

            if (e.shiftKey) {
                // Shift + Tab
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                // Tab
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        };

        document.addEventListener('keydown', handleTabKey);
        return () => document.removeEventListener('keydown', handleTabKey);
    }, [isModalOpen]);

    // ESC key handler
    useKeyPress("Escape", closeProject);

    // Get project data
    const project = activeProjectId ? getProjectById(activeProjectId) : null;

    // Handle backdrop click
    const handleBackdropClick = (e: React.MouseEvent) => {
        // Only close if clicking the backdrop itself, not the modal content
        if (e.target === e.currentTarget) {
            closeProject();
        }
    };

    return (
        <AnimatePresence mode="wait">
            {(isModalOpen && project) && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`fixed inset-0 z-modal flex items-center justify-center p-4 ${isTerminal ? "bg-black/90" : "bg-black/50 backdrop-blur-lg"
                        }`}
                    onClick={handleBackdropClick}
                >
                    {/* Modal Content */}
                    <motion.div
                        ref={modalRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="modal-title"
                        tabIndex={-1}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className={`relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-lg ${isTerminal
                            ? "bg-background border-2 border-accent"
                            : "bg-background/95 backdrop-blur-xl shadow-2xl"
                            }`}
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeProject}
                            aria-label="Close modal"
                            className={`absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-lg transition-all ${isTerminal
                                ? "border border-accent text-accent hover:bg-accent hover:text-background"
                                : "bg-background/80 hover:bg-accent text-foreground hover:text-background"
                                }`}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>

                        {/* Modal Body */}
                        <div className="p-6 md:p-8">
                            {/* Image Gallery */}
                            {project.images && project.images.length > 0 && (
                                <div className="mb-6">
                                    <ImageGallery images={project.images} />
                                </div>
                            )}

                            {/* Project Title */}
                            <h2
                                id="modal-title"
                                className={`text-3xl md:text-4xl font-bold mb-4 ${isTerminal ? "text-accent font-mono" : "text-gradient"
                                    }`}
                            >
                                {isTerminal ? `> ${project.title}` : project.title}
                            </h2>

                            {/* Tech Stack Tags */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className={`px-3 py-1 text-sm rounded-full transition-all duration-300 ${isTerminal
                                            ? "border border-accent text-accent font-mono hover:bg-accent hover:text-background"
                                            : "bg-white/5 border border-white/10 text-foreground-secondary hover:text-accent hover:border-accent/50 hover:bg-accent/5 hover:shadow-glow backdrop-blur-md"
                                            }`}
                                    >
                                        {isTerminal ? `[${tech}]` : tech}
                                    </span>
                                ))}
                            </div>

                            {/* Full Description */}
                            <div className="mb-8">
                                <ReactMarkdown
                                    components={{
                                        // Hide H1 as it replicates the modal title
                                        h1: () => null,
                                        // Stylish H2 headers
                                        h2: ({ children }) => (
                                            <h2 className={`text-2xl font-bold mt-8 mb-4 pb-2 border-b border-white/10 ${isTerminal ? "text-accent font-mono" : "text-foreground"}`}>
                                                {children}
                                            </h2>
                                        ),
                                        // Accentuated bold text
                                        strong: ({ children }) => (
                                            <strong className={isTerminal ? "text-accent" : "text-accent font-semibold drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"}>
                                                {children}
                                            </strong>
                                        ),
                                        // Standard paragraphs
                                        p: ({ children }) => (
                                            <p className="text-foreground-secondary leading-relaxed mb-4">
                                                {children}
                                            </p>
                                        ),
                                        // Custom list styling
                                        ul: ({ children }) => (
                                            <ul className="space-y-3 mb-6">
                                                {children}
                                            </ul>
                                        ),
                                        // List items with custom icons
                                        li: ({ children }) => (
                                            <li className="flex items-start gap-3 text-foreground-secondary">
                                                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${isTerminal ? "bg-accent" : "bg-accent shadow-[0_0_8px_currentColor]"}`} />
                                                <span>{children}</span>
                                            </li>
                                        ),
                                    }}
                                >
                                    {project.fullDescription}
                                </ReactMarkdown>
                            </div>

                            {/* Links */}
                            <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                                {project.liveUrl && (
                                    <a
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${isTerminal
                                            ? "border border-accent-secondary text-accent-secondary hover:bg-accent-secondary hover:text-background"
                                            : "bg-white/5 border border-white/10 text-foreground hover:bg-white/10"
                                            }`}
                                    >
                                        {isTerminal ? "[View Live]" : "View Live →"}
                                    </a>
                                )}
                                {project.repoUrl && (
                                    <a
                                        href={project.repoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${isTerminal
                                            ? "border border-accent text-accent hover:bg-accent hover:text-background"
                                            : "bg-white/5 border border-white/10 text-foreground hover:bg-white/10"
                                            }`}
                                    >
                                        {isTerminal ? "[View Code]" : "View Code →"}
                                    </a>
                                )}
                            </div>

                            {/* Date (if available) */}
                            {project.date && (
                                <div className="mt-6 text-sm text-foreground-tertiary">
                                    {isTerminal ? `$ date: ${project.date}` : `Created: ${project.date}`}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
