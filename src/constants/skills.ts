import { Skill } from "@/types/domain";

/**
 * Technical Skills
 * 
 * Organized by category for display in Skills section.
 * Based on Resume.
 */
export const skills: Skill[] = [
    // AI & ML
    {
        name: "LLM API Integration",
        category: "ai-ml",
        level: 5,
        icon: "cpu",
        order: 1,
    },
    {
        name: "Prompt Engineering",
        category: "ai-ml",
        level: 4,
        icon: "message-square",
        order: 2,
    },
    {
        name: "AI-assisted Development",
        category: "ai-ml",
        level: 5,
        icon: "zap",
        order: 3,
    },

    // Frontend
    {
        name: "React",
        category: "frontend",
        level: 5,
        icon: "react",
        order: 1,
    },
    {
        name: "TypeScript",
        category: "frontend",
        level: 5,
        icon: "typescript",
        order: 2,
    },
    {
        name: "JavaScript",
        category: "frontend",
        level: 5,
        icon: "javascript",
        order: 3,
    },
    {
        name: "Vue.js",
        category: "frontend",
        level: 4,
        icon: "vuejs",
        order: 4,
    },
    {
        name: "Tailwind CSS",
        category: "frontend",
        level: 5,
        icon: "tailwind",
        order: 5,
    },
    {
        name: "Livewire",
        category: "frontend",
        level: 5,
        icon: "livewire",
        order: 6,
    },

    // Backend
    {
        name: "Golang",
        category: "backend",
        level: 5,
        icon: "go",
        order: 1,
    },
    {
        name: "Python",
        category: "backend",
        level: 5,
        icon: "python",
        order: 2,
    },
    {
        name: "PHP",
        category: "backend",
        level: 5,
        icon: "php",
        order: 3,
    },
    {
        name: "Node.js",
        category: "backend",
        level: 4,
        icon: "nodejs",
        order: 4,
    },
    {
        name: "Django / DRF",
        category: "backend",
        level: 5,
        icon: "django",
        order: 6,
    },
    {
        name: "Laravel",
        category: "backend",
        level: 5,
        icon: "laravel",
        order: 7,
    },
    {
        name: "FastAPI / Flask",
        category: "backend",
        level: 4,
        icon: "python",
        order: 8,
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
        name: "MySQL / MariaDB",
        category: "database",
        level: 5,
        icon: "mysql",
        order: 2,
    },
    {
        name: "DynamoDB",
        category: "database",
        level: 4,
        icon: "aws-dynamodb",
        order: 3,
    },
    {
        name: "MongoDB",
        category: "database",
        level: 3,
        icon: "mongodb",
        order: 4,
    },

    // Cloud & DevOps
    {
        name: "Docker",
        category: "devops",
        level: 5,
        icon: "docker",
        order: 2,
    },
    {
        name: "CI/CD",
        category: "devops",
        level: 4,
        icon: "infinity",
        order: 3,
    },
    {
        name: "Git",
        category: "devops",
        level: 5,
        icon: "git",
        order: 4,
    },
    {
        name: "Clean Architecture",
        category: "other",
        level: 5,
        icon: "architecture",
        order: 1,
    },
    {
        name: "TDD",
        category: "other",
        level: 5,
        icon: "test-tube",
        order: 2,
    },
    {
        name: "Agile/Scrum",
        category: "other",
        level: 5,
        icon: "users",
        order: 3,
    },
    {
        name: "Domain-Driven Design",
        category: "other",
        level: 4,
        icon: "layers",
        order: 4,
    },
    {
        name: "Feature Flags",
        category: "other",
        level: 4,
        icon: "flag",
        order: 5,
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
    // Custom sort order for better presentation
    const order = ["ai-ml", "backend", "frontend", "database", "devops", "other"];
    const categories = Array.from(new Set(skills.map((skill) => skill.category)));

    return categories.sort((a, b) => {
        const indexA = order.indexOf(a);
        const indexB = order.indexOf(b);
        return (indexA === -1 ? 999 : indexA) - (indexB === -1 ? 999 : indexB);
    });
}
