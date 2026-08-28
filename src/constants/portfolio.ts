/* ============================================================================
   PORTFOLIO CONTENT: static data driving the single-page site.
   Sourced from the design handoff (design_handoff_portfolio/Portfolio.dc.html).
============================================================================ */

export const EMAIL = "me@daffaalfandy.dev";
export const RESUME_URL = "/Daffa_Alfandy_Software_Engineer_Resume.pdf";

export const SOCIAL = {
    github: "https://github.com/daffaalfandy",
    linkedin: "https://linkedin.com/in/daffaalfandy",
    email: `mailto:${EMAIL}`,
};

export interface Metric {
    value: string;
    label: string;
}

export const METRICS: Metric[] = [
    { value: "5+", label: "Years building backends" },
    { value: "80%+", label: "Core-service test coverage" },
];

export interface Experience {
    current?: boolean;
    period: string;
    role: string;
    team: string;
    company: string;
    loc: string;
    points: string[];
}

export const EXPERIENCES: Experience[] = [
    {
        current: true,
        period: "Apr 2026 - Present",
        role: "Full-stack Software Developer",
        team: "Uninote",
        company: "PT. Hama Smart Solution",
        loc: "Jakarta, ID",
        points: [
            "Building Uninote, an automated meeting-recorder bot for Google Meet and Zoom that captures, transcribes and processes recordings.",
            "Introduced feature flags and gradual rollout for safer continuous delivery and controlled production releases.",
            "Designed and led a structured Gitflow workflow across three repos, cutting active branches by ~90% and removing recurring merge conflicts.",
            "Leading the Salesforce CRM integration as primary owner.",
        ],
    },
    {
        period: "Oct 2025 - Mar 2026",
        role: "Full-stack Software Developer",
        team: "Japan Project",
        company: "PT. Hama Smart Solution",
        loc: "Remote / Japan",
        points: [
            "Built an AI-powered motorcycle touring companion (Honda AI Navi POC) with React/TypeScript, Django REST Framework and AWS (DynamoDB, Lambda, Cognito).",
            "Applied Clean Architecture with domain-driven design and 80%+ test coverage.",
            "Collaborated with a cross-border Japanese team, hitting every sprint milestone on schedule.",
        ],
    },
    {
        period: "Jul 2025 - Oct 2025",
        role: "Software Engineer 2 (Backend)",
        team: "Mekari",
        company: "PT. Mid Solusi Nusantara",
        loc: "Jakarta, ID",
        points: [
            "Led a high-impact cross-team initiative on Talenta (Mekari's HR & payroll platform) as primary owner, coordinating four teams across tribes.",
            "Mentored junior engineers, ran code reviews and guided technical design decisions.",
        ],
    },
    {
        period: "May 2022 - Jul 2025",
        role: "Software Engineer 1 (Backend)",
        team: "Mekari",
        company: "PT. Mid Solusi Nusantara",
        loc: "Jakarta, ID",
        points: [
            "Reduced Talenta's Run Payroll process duration by up to 50% through targeted optimizations.",
            "Drove research to migrate the Payroll domain from PHP to Golang for better performance and maintainability.",
            "Owned initiatives end-to-end, from research and RFC through production release.",
        ],
    },
    {
        period: "Sep 2021 - Mar 2022",
        role: "Software Engineer Intern (Backend)",
        team: "Mekari",
        company: "PT. Mid Solusi Nusantara",
        loc: "Jakarta, ID",
        points: [
            "Developed unit tests for the Payroll Service, reaching 80% coverage.",
            "Contributed to revamping Run Payroll, one of Talenta's core processes.",
        ],
    },
    {
        period: "Nov 2021 - May 2022",
        role: "Backend Engineer",
        team: "Freelance",
        company: "Notary Office Project",
        loc: "Yogyakarta, ID",
        points: [
            "Designed an information management system for a notary office using PHP, Golang, Docker and SQL.",
            "Built REST APIs supporting 100+ monthly transactions.",
        ],
    },
];

export interface Education {
    period: string;
    school: string;
    detail: string;
}

export const EDUCATION: Education[] = [
    {
        period: "2018 - 2023",
        school: "UPN \"Veteran\" Yogyakarta",
        detail: "B.Sc. Computer Science · GPA 3.67 / 4.00",
    },
    {
        period: "2021 - 2022",
        school: "Bangkit Academy (led by Google)",
        detail: "Cloud Computing Path, Graduate",
    },
];

export interface Project {
    name: string;
    featured?: boolean;
    desc: string;
    img: string;
    tags: string[];
    code: string | null;
}

export const PROJECTS: Project[] = [
    {
        name: "Uninote",
        featured: true,
        desc: "Meeting-recorder bot for Google Meet and Zoom. Captures, transcribes and LLM-summarizes calls. Async FastAPI backend, React 19 front end, blue/green on AWS ECS.",
        img: "/images/uninote/1.png",
        tags: ["FastAPI", "Python", "React 19", "PostgreSQL", "LangChain", "AWS ECS"],
        code: null,
    },
    {
        name: "iBOSS",
        featured: true,
        desc: "Permit-licensing platform for BP Batam, integrated end-to-end with Indonesia's national OSS-RBA gateway: SSO, permit routing and license status writeback.",
        img: "/images/iboss/1.png",
        tags: ["Laravel", "PHP", "Oracle", "REST API", "SSO"],
        code: null,
    },
    {
        name: "Talenta Payroll",
        featured: true,
        desc: "Payroll domain of Mekari Talenta, Indonesia's leading HRIS. Cut Run Payroll duration by up to 50% and led the PHP-to-Golang migration research.",
        img: "https://placehold.co/1200x800/efe8dc/b9532f?text=Talenta",
        tags: ["PHP", "Golang", "MySQL", "Payroll Domain", "Performance"],
        code: null,
    },
    {
        name: "Rhizome Core",
        featured: true,
        desc: "Comprehensive agricultural management system for large-scale farming and plantations.",
        img: "/images/rhizome-core/1.png",
        tags: ["Laravel", "Livewire", "Flux UI", "Tailwind CSS", "PHP", "MySQL"],
        code: null,
    },
    {
        name: "DCR Backend",
        featured: true,
        desc: "Centralized Data Change Request backend serving every department.",
        img: "https://placehold.co/1200x800/efe8dc/b9532f?text=DCR",
        tags: ["Laravel", "PHP", "MySQL", "PostgreSQL", "REST API"],
        code: null,
    },
    {
        name: "Judo Command Center",
        featured: true,
        desc: "Offline-first desktop app for streamlined Judo competition management.",
        img: "/images/athlete-management-system/1.png",
        tags: ["Electron", "React", "TypeScript", "SQLite", "Vite"],
        code: "https://github.com/daffaalfandy/athletes-management-system",
    },
    {
        name: "e-Voting RT",
        featured: true,
        desc: "Real-time e-voting system for neighborhood (RT) elections with remote control.",
        img: "/images/e-voting-management/1.png",
        tags: ["Next.js 14", "Firebase", "TypeScript", "Tailwind CSS"],
        code: "https://github.com/daffaalfandy/e-voting-system",
    },
];

export interface SkillGroup {
    name: string;
    items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
    { name: "AI & LLM", items: ["LLM API Integration", "LangChain", "Prompt Engineering", "AI-assisted Development"] },
    { name: "Backend", items: ["Golang", "Python", "PHP", "Node.js", "Django / DRF", "Laravel", "FastAPI / Flask"] },
    { name: "Frontend", items: ["React", "TypeScript", "JavaScript", "Vue.js", "Tailwind CSS", "Livewire"] },
    { name: "Databases", items: ["PostgreSQL", "MySQL / MariaDB", "DynamoDB", "MongoDB", "Oracle"] },
    { name: "DevOps", items: ["AWS (ECS, Lambda, S3)", "Docker", "CI/CD", "Git", "Gitflow"] },
    { name: "Practices", items: ["Clean Architecture", "TDD", "Agile / Scrum", "Domain-Driven Design", "Feature Flags"] },
];
