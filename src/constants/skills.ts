import { Skill } from "@/types/domain";

/**
 * Technical Skills
 * 
 * Organized by category for display in Skills section.
 */
export const skills: Skill[] = [
    // Frontend
    {
        name: "Next.js",
        category: "frontend",
        level: 5,
        icon: "nextjs",
        order: 1,
    },
    {
        name: "React",
        category: "frontend",
        level: 5,
        icon: "react",
        order: 2,
    },
    {
        name: "TypeScript",
        category: "frontend",
        level: 5,
        icon: "typescript",
        order: 3,
    },
    {
        name: "Tailwind CSS",
        category: "frontend",
        level: 5,
        icon: "tailwind",
        order: 4,
    },

    // Backend
    {
        name: "Node.js",
        category: "backend",
        level: 4,
        icon: "nodejs",
        order: 1,
    },
    {
        name: "Firebase",
        category: "backend",
        level: 4,
        icon: "firebase",
        order: 2,
    },

    // Database
    {
        name: "PostgreSQL",
        category: "database",
        level: 4,
        icon: "postgresql",
        order: 1,
    },
    {
        name: "MongoDB",
        category: "database",
        level: 3,
        icon: "mongodb",
        order: 2,
    },

    // DevOps
    {
        name: "Vercel",
        category: "devops",
        level: 5,
        icon: "vercel",
        order: 1,
    },
    {
        name: "Git",
        category: "devops",
        level: 5,
        icon: "git",
        order: 2,
    },
];

/**
 * Get skills by category
 */
export function getSkillsByCategory(category: string): Skill[] {
    return skills
        .filter((skill) => skill.category === category)
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Get all skill categories
 */
export function getSkillCategories(): string[] {
    const categories = new Set(skills.map((skill) => skill.category));
    return Array.from(categories);
}
