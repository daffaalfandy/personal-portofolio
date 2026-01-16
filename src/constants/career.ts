export interface CareerEvent {
    id: string;
    role: string;
    company: string;
    date: string;
    description: string;
    skills: string[];
}

export const careerTimeline: CareerEvent[] = [
    {
        id: "job-1",
        role: "Full-stack Software Developer (Japan Project)",
        company: "PT. Hama Smart Solution",
        date: "Oct 2025 - Present",
        description: "Developed an AI-powered motorcycle touring companion using React, Django, and AWS Bedrock. Built conversational AI route creation and implemented real-time GPS tracking features.",
        skills: ["React", "Django", "AWS Bedrock", "Clean Architecture"]
    },
    {
        id: "job-2",
        role: "Software Engineer 2 (Backend)",
        company: "PT. Mid Solusi Nusantara (Mekari)",
        date: "July 2025 - Oct 2025",
        description: "Served as PIC for high-impact cross-team initiatives. Mentored junior engineers and guided technical design decisions for the backend team.",
        skills: ["Backend Engineering", "System Design", "Mentoring"]
    },
    {
        id: "job-3",
        role: "Software Engineer 1 (Backend)",
        company: "PT. Mid Solusi Nusantara (Mekari)",
        date: "May 2022 - July 2025",
        description: "Reduced Payroll run time by 50% through optimization strategies. Led migration research from PHP to Golang and collaborated across 3 cross-functional teams.",
        skills: ["PHP", "Golang", "Optimization", "System Migration"]
    },
    {
        id: "job-4",
        role: "Software Engineer Intern (Backend)",
        company: "PT. Mid Solusi Nusantara (Mekari)",
        date: "Sep 2021 - Mar 2022",
        description: "Developed unit tests achieving 80% coverage and contributed to revamping the core Run Payroll feature.",
        skills: ["Unit Testing", "Backend Development"]
    },
    {
        id: "job-5",
        role: "Backend Engineer",
        company: "Freelance Project",
        date: "Nov 2021 - May 2022",
        description: "Designed a notary information management system using PHP, Golang, and Docker, supporting 100+ monthly transactions.",
        skills: ["PHP", "Golang", "Docker", "REST API"]
    },
    // Add more history as needed
];
