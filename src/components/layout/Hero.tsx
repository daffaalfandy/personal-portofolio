"use client";

import { personalInfo } from "@/constants";
import { motion } from "framer-motion";
import { useUIStore } from "@/store/useUIStore";
import { useTypewriter } from "@/hooks/useTypewriter";
import { SocialLinks } from "@/components/features/SocialLinks";
import { MapPin } from "lucide-react";

/**
 * Hero Section Component
 * 
 * Displays the personal introduction at the top of the homepage.
 * Features:
 * - Responsive layout (stacked on mobile, side-by-side on desktop)
 * - Gradient text effect on title
 * - Fade-in animation on mount
 * - Fully theme-aware (Rich/Terminal modes)
 */
export const Hero = () => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const displayText = useTypewriter({
        words: personalInfo.typingTitles || [personalInfo.name],
        typingSpeed: 100,
        deletingSpeed: 50,
        pauseDuration: 2000,
    });

    return (
        <section
            className={`relative min-h-[80vh] flex items-center justify-center px-4 py-16 md:py-24 ${isTerminal ? "scanlines" : ""
                }`}
        >
            {/* Background Effects (Rich Mode Only) */}
            {!isTerminal && (
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-secondary/10 rounded-full blur-3xl" />
                </div>
            )}

            {/* Terminal Mode ASCII Art (Optional) */}
            {isTerminal && (
                <div className="absolute top-4 right-4 text-accent font-mono text-xs opacity-50 hidden lg:block">
                    <pre>{`
 ____   ___  ____ _____ _____ ___  _     ___ ___  
|  _ \\ / _ \\|  _ \\_   _|  ___/ _ \\| |   |_ _/ _ \\ 
| |_) | | | | |_) || | | |_ | | | | |    | | | | |
|  __/| |_| |  _ < | | |  _|| |_| | |___ | | |_| |
|_|    \\___/|_| \\_\\|_| |_|   \\___/|_____|___\\___/ 
          `}</pre>
                </div>
            )}

            {/* Content Container */}
            <div className="max-w-7xl w-full mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
                >
                    {/* Left Column: Name & Title */}
                    <div className="space-y-4">
                        {isTerminal && (
                            <span className="text-accent font-mono text-sm">$ whoami</span>
                        )}

                        <motion.h1
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground typewriter-cursor"
                        >
                            {displayText}
                        </motion.h1>

                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-2xl md:text-3xl lg:text-4xl font-semibold text-gradient"
                        >
                            {isTerminal ? `> ${personalInfo.title}` : personalInfo.title}
                        </motion.h2>

                        {/* Location / Domicile */}
                        {personalInfo.location && (
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.35 }}
                                className={`flex items-center gap-2 text-lg ${isTerminal ? "text-accent-secondary font-mono" : "text-foreground-secondary"}`}
                            >
                                {isTerminal ? (
                                    <span>@ {personalInfo.location}</span>
                                ) : (
                                    <>
                                        <MapPin className="w-5 h-5 text-accent" />
                                        <span>{personalInfo.location}</span>
                                    </>
                                )}
                            </motion.div>
                        )}

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="flex flex-wrap gap-4 pt-4"
                        >
                            <a
                                href="#projects"
                                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${isTerminal
                                    ? "border border-accent text-accent hover:bg-accent hover:text-background"
                                    : "bg-accent text-background hover:shadow-glow"
                                    }`}
                            >
                                {isTerminal ? "[View Projects]" : "View Projects"}
                            </a>
                            <a
                                href="/about"
                                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${isTerminal
                                    ? "border border-accent-secondary text-accent-secondary hover:bg-accent-secondary hover:text-background"
                                    : "bg-background/50 backdrop-blur-sm border border-border hover:bg-background/80"
                                    }`}
                            >
                                {isTerminal ? "[About Me]" : "About Me"}
                            </a>
                            <button
                                onClick={() => useUIStore.getState().openResumeModal()}
                                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${isTerminal
                                    ? "border border-accent-secondary text-accent-secondary hover:bg-accent-secondary hover:text-background"
                                    : "bg-background/50 backdrop-blur-sm border border-border hover:bg-background/80"
                                    }`}
                            >
                                {isTerminal ? "[Request Resume]" : "Request Resume"}
                            </button>
                            <SocialLinks />
                        </motion.div>
                    </div>

                    {/* Right Column: Introduction */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-4"
                    >
                        {isTerminal && (
                            <span className="text-accent font-mono text-sm">$ cat intro.txt</span>
                        )}

                        <div className="prose prose-invert max-w-none">
                            <p className="text-lg md:text-xl text-foreground-secondary leading-relaxed whitespace-pre-line">
                                {personalInfo.introduction}
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator - Hidden on mobile to prevent overlap */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:block"
            >
                <a
                    href="#projects"
                    className="flex flex-col items-center gap-2 text-foreground-tertiary hover:text-accent transition-colors"
                >
                    <span className="text-sm font-medium">
                        {isTerminal ? "↓ scroll ↓" : "Scroll to explore"}
                    </span>
                    {!isTerminal && (
                        <svg
                            className="w-6 h-6 animate-bounce"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 14l-7 7m0 0l-7-7m7 7V3"
                            />
                        </svg>
                    )}
                </a>
            </motion.div>
        </section>
    );
};
