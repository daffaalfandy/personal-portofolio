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
        id: "rhizome-core",
        title: "Rhizome Core",
        shortDescription: "Comprehensive agricultural management system for large-scale farming and plantations.",
        fullDescription: `
# Rhizome Core

**Comprehensive Agricultural Management System**

Rhizome Core is designed to streamline operations for large-scale farming and plantation businesses. It provides a robust set of tools for managing harvest data, worker compensation, inventory tracking, and financial reporting.

## 🌟 Key Features

### 🚜 Harvest & Operations
- **Season Management**: Organize operations into seasons with locking support to finalize financial data.
- **Harvest History**: Detailed tracking of harvest trips, tonnage, locations, and worker allocations.
- **Reconciliation**: Automated wizard-based process to verify tickets and harvest data.

### 💰 Finance & Billing
- **Real-time P&L Dashboard**: Live summary of revenue, wages, HPP (Operational Costs + Inventory Usage), and net profit.
- **Invoice Management**: Generate invoices based on tonnage and rates per block/site.
- **Worker Earnings**: Automated wage calculation based on roles and project rates with detailed payslips.

### 📦 Inventory & Assets
- **Stock Tracking**: Real-time monitoring with batch-based tracking.
- **Transaction Logs**: Detailed history for purchases (stock-in) and usage (stock-out).
- **Asset Management**: Track machinery, vehicles, and tools used in daily operations.

### 📋 Document Generation
- **Professional PDFs**: High-quality PDFs for Invoices, Surat Jalan (Delivery Notes), and Payslips.
- **Dot-Matrix Friendly**: Optimized layouts specifically designed for efficient printing on dot-matrix printers.

## 🛠 Technology Stack

- **Backend**: [Laravel 12.x](https://laravel.com)
- **Frontend**: [Livewire 4.x](https://livewire.laravel.com), [Flux UI](https://fluxui.dev)
- **Styling**: [Tailwind CSS 4.x](https://tailwindcss.com)
- **PDF Core**: [Dompdf](https://github.com/barryvdh/laravel-dompdf)
- **Build Tool**: [Vite](https://vitejs.dev)
        `,
        techStack: [
            "Laravel",
            "Livewire",
            "Flux UI",
            "Tailwind CSS",
            "Dompdf",
            "Vite",
            "PHP",
            "MySQL",
        ],
        images: [
            "/images/rhizome-core/1.png",
            "/images/rhizome-core/2.png",
            "/images/rhizome-core/3.png",
            "/images/rhizome-core/4.png",
            "/images/rhizome-core/5.png",
        ],
        date: "2026-01-24",
        featured: true,
        category: "web-app",
        order: 1,
    },
    {
        id: "dcr-be",
        title: "DCR (Data Change Request) Backend",
        shortDescription: "Centralized Data Change Request Backend for all departments.",
        fullDescription: `
# DCR (Data Change Request) Backend

**Reduced Payroll Processing Time by 50% via Architecture Optimization**

A centralized Data Change Request Backend built to replace legacy spreadsheet workflows for 5 departments.

## 🚨 The Challenge

The company's payroll adjustment process was critically inefficient:
- **Time Consuming**: "Run Payroll" took **8+ hours** to complete.
- **Error Prone**: Manual data entry into 12 different spreadsheets led to frequent human errors.
- **Business Impact**: Delayed month-end closing and incurred significant overtime costs ($15k/year).
- **Technical Debt**: Legacy system could not handle concurrent approvals.

## 🛠️ The Solution

I architected and led the development of a centralized backend system to automate and validate these requests.

### Key Technical Decisions

1.  **Optimized SQL Queries**: Analyzed execution plans and added compound indexes, reducing query time from 2.3s to **400ms**.
2.  **Async Processing**: Moved heavy validation logic to background queues (Redis + Horizon), preventing server timeouts during bulk uploads.
3.  **Dynamic Database Connections**: Implemented a factory pattern to switch connections (MySQL, PostgreSQL, Oracle) on-demand based on department config.
4.  **Multi-Level Caching**: Implemented simple caching for static reference data, reducing DB load by 30%.

## 📈 The Outcome

Deploying this system transformed the department's workflow:
- **50% Faster**: Payroll run time dropped from 8 hours to **4 hours**.
- **Zero Errors**: Automated validation caught 100% of data formatting issues before submission.
- **Scalable**: Successfully handled **10,000+ concurrent requests** during peak windows.
- **Cost Savings**: Eliminated ~20 hours/week of manual verification work.

## Technology Stack

- **Backend**: Laravel 12, PHP 8.2 (Clean Architecture)
- **Database**: MySQL, PostgreSQL, Oracle (Polymorphic Relationships)
- **Performance**: Redis, Horizon Queue
- **Testing**: PHPUnit (TDD)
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
        order: 2,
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
        order: 3,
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
        order: 4,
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
