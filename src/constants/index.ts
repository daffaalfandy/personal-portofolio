/**
 * Constants Barrel Export
 * 
 * Central export point for all static content.
 * Import from here instead of individual files.
 */

export * from "./projects";
export * from "./social";
export * from "./personal";
export * from "./skills";

// Re-export types for convenience
export type {
    Project,
    SocialLink,
    PersonalInfo,
    Skill,
    Experience,
} from "@/types/domain";
