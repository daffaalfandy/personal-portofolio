"use client";

import { socialLinks } from "@/constants/social";
import { useUIStore } from "@/store/useUIStore";
import { motion } from "framer-motion";
import { Github, Linkedin, ExternalLink } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Social Link Button Variants
 */
const socialLinkVariants = cva(
    "w-12 h-12 rounded-lg flex items-center justify-center transition-all",
    {
        variants: {
            variant: {
                default: "glass hover:shadow-glow",
                terminal: "border border-accent text-accent hover:bg-accent hover:text-background",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

export interface SocialLinksProps extends VariantProps<typeof socialLinkVariants> {
    className?: string;
}

/**
 * SocialLinks Component
 * 
 * Displays GitHub and LinkedIn links with theme-aware styling.
 * Features:
 * - Icon-based buttons with hover effects
 * - External link handling with security attributes
 * - Theme-aware styling (Rich vs Terminal)
 * - Accessibility with ARIA labels
 */
export const SocialLinks = ({ variant, className }: SocialLinksProps) => {
    const isTerminal = useUIStore((s) => s.isTerminal);

    // Filter to only show GitHub and LinkedIn
    const displayLinks = socialLinks.filter(
        (link) => link.platform === "github" || link.platform === "linkedin"
    );

    const getIcon = (platform: string) => {
        switch (platform) {
            case "github":
                return Github;
            case "linkedin":
                return Linkedin;
            default:
                return ExternalLink;
        }
    };

    return (
        <div className={cn("flex gap-4", className)}>
            {displayLinks.map((link) => {
                const Icon = getIcon(link.platform);
                return (
                    <motion.a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={link.label}
                        className={cn(
                            socialLinkVariants({ variant: isTerminal ? "terminal" : variant })
                        )}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <Icon className="w-6 h-6" />
                    </motion.a>
                );
            })}
        </div>
    );
};
