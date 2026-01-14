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
        id: "dcr-be",
        title: "DCR (Data Change Request) Backend",
        shortDescription: "Centralized Data Change Request Backend for all departments.",
        fullDescription: `
# DCR (Data Change Request) Backend

A centralized Data Change Request Backend for all departments in the Company.

## Key Features

- **Multiple Database Connection**: Support multiple database connections for different departments, including MySQL, PostgreSQL, and Oracle.
- **Multiple Approval Layer**: Support multiple approval layers for different departments.
- **Dynamic Database Connection**: Support dynamic database connection based on the database configuration.
- **Rich Historical Data**: Rich historical data with detailed change history.  

## Technology Stack

- **Backend**: Laravel 12, PHP 8.2
- **Database**: MySQL, PostgreSQL, Oracle
    `,
        techStack: [
            "Laravel",
            "PHP",
            "MySQL",
            "PostgreSQL",
            "Oracle",
        ],
        images: [
            "https://placehold.co/1200x800/0A0A0A/3B82F6?text=DCR&font=montserrat",
        ],
        date: "2026-01-09",
        featured: true,
        category: "tool",
        order: 1,
    },
    {
        id: "judo-command-center",
        title: "Judo Command Center",
        shortDescription: "Offline-first desktop app for streamlined Judo competition management.",
        fullDescription: `
# Judo Command Center

**Athletes Management System for Judo Competitions**

A powerful, offline-first desktop application designed to streamline athlete registration, roster management, and tournament preparation for Judo coaches and administrators. Built with Electron, React, and SQLite for maximum performance and reliability.

## Key Features

- **Lightning Fast**: Sub-100ms response time for roster filtering operations.
- **100% Offline**: No internet connection required for core functionality.
- **Crash Resilient**: SQLite WAL mode ensures data integrity even during power loss.
- **Professional Output**: Generate tournament-ready PDFs and roster exports.
- **Advanced Analytics**: Automated tournament history and medal tracking.

## Technology Stack

- **Core**: Electron, Electron Forge, Vite
- **Frontend**: React 19, TypeScript, Tailwind CSS
- **Backend**: SQLite (better-sqlite3), Zod
- **State**: Zustand
    `,
        techStack: [
            "Electron",
            "React",
            "TypeScript",
            "SQLite",
            "Tailwind CSS",
            "Zustand",
        ],
        images: [
            "/images/athlete-management-system/1.png",
            "/images/athlete-management-system/2.png",
            "/images/athlete-management-system/3.png",
            "/images/athlete-management-system/4.png",
        ],
        date: "2026-01-09",
        featured: true,
        category: "tool",
        order: 2,
        repoUrl: "https://github.com/daffaalfandy/athletes-management-system",
    },
    {
        id: "voting-app",
        title: "e-Voting RT",
        shortDescription: "A real-time e-voting system for RT elections with remote control capabilities.",
        fullDescription: `
# e-Voting RT

**Sistem Pemilihan Digital RT**

A real-time e-voting system for RT Chairman elections with remote control capabilities, designed for simplicity and accessibility.

## ✨ Key Features

- **Dual Interface Architecture**: Specialized views for Kiosk (Voter) and Admin (Committee).
- **Real-Time Synchronization**: Sub-2-second state updates via Firebase Realtime Database.
- **Secure Authentication**: Event PIN protection and session management.
- **Live State Machine**: Managed states from LOCKED → READY → VOTING → COMPLETED.
- **Accessible Design**: High-contrast UI with large touch targets for elderly accessibility.

## 🚀 Technical Highlights

- **Next.js 14**: Leveraging App Router for seamless navigation.
- **Firebase RTDB**: Instantaneous state synchronization across devices.
- **Client-Side Aggregation**: Zero-latency vote counting and results display.
- **Tailwind CSS**: Custom design system with "Coblos Green" and "Deep Slate Blue".
    `,
        techStack: [
            "Next.js 14",
            "Firebase",
            "TypeScript",
            "Tailwind CSS",
            "Radix UI",
            "Lucide React",
        ],
        repoUrl: "https://github.com/daffaalfandy/e-voting-system",
        images: [
            "/images/e-voting-management/1.png",
            "/images/e-voting-management/2.png",
            "/images/e-voting-management/3.png",
            "/images/e-voting-management/4.png",
        ],
        date: "2026-01-11",
        featured: true,
        category: "web-app",
        order: 3,
    }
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
