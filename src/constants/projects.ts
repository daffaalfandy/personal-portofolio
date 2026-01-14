import { Project } from "@/types/domain";

/**
 * Portfolio Projects
 * 
 * This is the single source of truth for all project data.
 * To add a new project, append to this array.
 * To reorder projects, change the 'order' property or rearrange the array.
 */
export const projects: Project[] = [
    {
        id: "personal-portfolio",
        title: "Personal Portfolio Website",
        shortDescription: "A high-performance, dual-mode portfolio showcasing engineering excellence.",
        fullDescription: `
# Personal Portfolio

A modern portfolio website featuring:

- **Dual Mode Display**: Toggle between "Rich" (Glassmorphism) and "Terminal" (Developer) aesthetics
- **Zero-Latency Navigation**: Instant project details via modals
- **Real-time Performance Metrics**: Live FPS monitoring
- **GitOps Content Management**: All content managed via static files

Built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.
    `,
        techStack: [
            "Next.js 14",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Zustand",
        ],
        liveUrl: "https://daffaalfandy.vercel.app",
        repoUrl: "https://github.com/daffaalfandy/personal-portfolio",
        images: [
            "https://placehold.co/1200x800/0A0A0A/3B82F6?text=Portfolio+Hero&font=montserrat",
            "https://placehold.co/1200x800/0A0A0A/8B5CF6?text=Project+Grid&font=montserrat",
            "https://placehold.co/1200x800/0A0A0A/EC4899?text=Modal+View&font=montserrat",
            "https://placehold.co/1200x800/0A0A0A/10B981?text=Terminal+Mode&font=montserrat",
        ],
        date: "2026-01-13",
        featured: true,
        category: "web-app",
        order: 1,
    },
    {
        id: "voting-app",
        title: "E-Voting System",
        shortDescription: "Real-time election platform with Firebase and Next.js.",
        fullDescription: `
# E-Voting System

A secure, real-time voting platform for local elections featuring:

- **Kiosk Mode**: Touch-optimized voting interface
- **Admin Dashboard**: Remote election control
- **Real-time Results**: Live vote aggregation
- **Firebase Integration**: Serverless backend

Perfect for small-scale elections and community voting.
    `,
        techStack: [
            "Next.js",
            "Firebase",
            "TypeScript",
            "Tailwind CSS",
            "Radix UI",
        ],
        liveUrl: "https://voting-app-demo.vercel.app",
        repoUrl: "https://github.com/daffaalfandy/voting-app",
        images: [
            "https://placehold.co/1200x800/0A0A0A/F59E0B?text=Kiosk+Mode&font=montserrat",
            "https://placehold.co/1200x800/0A0A0A/EF4444?text=Admin+Dashboard&font=montserrat",
            "https://placehold.co/1200x800/0A0A0A/06B6D4?text=Live+Results&font=montserrat",
        ],
        date: "2026-01-11",
        featured: true,
        category: "web-app",
        order: 2,
    },
    // Add more projects here as needed
];

/**
 * Get a project by ID
 */
export function getProjectById(id: string): Project | undefined {
    return projects.find((project) => project.id === id);
}

/**
 * Get featured projects
 */
export function getFeaturedProjects(): Project[] {
    return projects
        .filter((project) => project.featured)
        .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string): Project[] {
    return projects.filter((project) => project.category === category);
}

/**
 * Get all unique tech stack items
 */
export function getAllTechStack(): string[] {
    const techSet = new Set<string>();
    projects.forEach((project) => {
        project.techStack.forEach((tech) => techSet.add(tech));
    });
    return Array.from(techSet).sort();
}
