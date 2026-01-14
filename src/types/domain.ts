/**
 * Domain Type Definitions
 * 
 * This file contains all core interfaces for the portfolio application.
 * These types enforce the "GitOps" content structure and provide
 * compile-time safety for all static data.
 */

// ============================================================================
// Project Types
// ============================================================================

/**
 * Represents a single project in the portfolio
 */
export interface Project {
    /** Unique identifier (kebab-case, used in URLs) */
    id: string;

    /** Display title of the project */
    title: string;

    /** Short description for card view (max ~100 chars recommended) */
    shortDescription: string;

    /** Full description for modal view (supports markdown) */
    fullDescription: string;

    /** Array of technology tags (e.g., ["Next.js", "TypeScript"]) */
    techStack: string[];

    /** URL to live deployment (optional) */
    liveUrl?: string;

    /** URL to source code repository (optional) */
    repoUrl?: string;

    /** Array of image URLs for gallery (at least 1 required) */
    images: string[];

    /** Thumbnail image URL (first image if not specified) */
    thumbnail?: string;

    /** Project completion/publish date */
    date: string; // ISO 8601 format: "2024-01-15"

    /** Whether to feature this project (for filtering/sorting) */
    featured?: boolean;

    /** Project category for filtering */
    category?: ProjectCategory;

    /** Display order (lower numbers appear first) */
    order?: number;
}

/**
 * Project categories for filtering
 */
export type ProjectCategory =
    | "web-app"
    | "mobile-app"
    | "library"
    | "tool"
    | "design"
    | "other";

// ============================================================================
// Social Link Types
// ============================================================================

/**
 * Represents a social media or professional link
 */
export interface SocialLink {
    /** Platform identifier */
    platform: SocialPlatform;

    /** Display label */
    label: string;

    /** Full URL to profile */
    url: string;

    /** Icon name (for icon library) or custom SVG path */
    icon?: string;

    /** Display order */
    order?: number;
}

/**
 * Supported social platforms
 */
export type SocialPlatform =
    | "github"
    | "linkedin"
    | "twitter"
    | "email"
    | "website"
    | "other";

// ============================================================================
// Skill Types
// ============================================================================

/**
 * Represents a technical skill or technology
 */
export interface Skill {
    /** Skill name */
    name: string;

    /** Skill category */
    category: SkillCategory;

    /** Proficiency level (1-5, optional) */
    level?: 1 | 2 | 3 | 4 | 5;

    /** Icon name or URL (optional) */
    icon?: string;

    /** Display order within category */
    order?: number;
}

/**
 * Skill categories for grouping
 */
export type SkillCategory =
    | "frontend"
    | "backend"
    | "database"
    | "devops"
    | "ai-ml"
    | "design"
    | "other";

// ============================================================================
// Experience Types
// ============================================================================

/**
 * Represents work experience or education
 */
export interface Experience {
    /** Unique identifier */
    id: string;

    /** Company or institution name */
    organization: string;

    /** Job title or degree */
    title: string;

    /** Start date */
    startDate: string; // ISO 8601: "2024-01"

    /** End date (null for current position) */
    endDate: string | null;

    /** Description or achievements (supports markdown) */
    description: string;

    /** Location (optional) */
    location?: string;

    /** Type of experience */
    type: ExperienceType;

    /** Display order */
    order?: number;
}

/**
 * Experience types
 */
export type ExperienceType = "work" | "education" | "volunteer";

// ============================================================================
// Personal Info Types
// ============================================================================

/**
 * Personal information for Hero section
 */
export interface PersonalInfo {
    /** Full name */
    name: string;

    /** Professional title/tagline */
    title: string;

    /** Introduction paragraph (supports markdown) */
    introduction: string;

    /** Email address */
    email: string;

    /** Profile image URL */
    avatarUrl?: string;

    /** Alternate titles for typewriter effect */
    typingTitles?: string[];

    /** Current location/domicile */
    location?: string;
}

// ============================================================================
// Utility Types
// ============================================================================

/**
 * Generic metadata for content items
 */
export interface ContentMetadata {
    createdAt: string;
    updatedAt: string;
    author?: string;
}

/**
 * Image data with metadata
 */
export interface ImageData {
    url: string;
    alt: string;
    width?: number;
    height?: number;
    caption?: string;
}
