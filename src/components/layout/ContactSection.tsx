"use client";

import { SocialLinks } from "@/components/features/SocialLinks";
import { CopyEmailButton } from "@/components/features/CopyEmailButton";
import { useUIStore } from "@/store/useUIStore";
import { motion } from "framer-motion";

/**
 * ContactSection Component
 * 
 * Dedicated contact section combining social links and email copy action.
 * Features:
 * - Responsive layout (stacked on mobile, horizontal on desktop)
 * - Scroll-triggered fade-in animation
 * - Theme-aware heading and styling
 * - Semantic HTML with section ID for navigation
 */
export const ContactSection = () => {
    const isTerminal = useUIStore((s) => s.isTerminal);

    return (
        <section
            id="contact"
            className="relative px-4 py-16 md:py-24 border-t border-border-primary"
        >
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8"
                >
                    {/* Heading */}
                    <div className="text-center space-y-4">
                        <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                            {isTerminal ? "> CONTACT" : "Let's Connect"}
                        </h2>
                        <p className="text-lg text-foreground-secondary max-w-2xl mx-auto">
                            {isTerminal
                                ? "// Reach out via social or copy my email"
                                : "Interested in working together? Feel free to reach out through social media or copy my email."}
                        </p>
                    </div>

                    {/* Contact Actions */}
                    <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
                        <SocialLinks />
                        <div className="hidden md:block w-px h-12 bg-border-primary" />
                        <CopyEmailButton />
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
