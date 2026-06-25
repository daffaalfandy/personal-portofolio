import { PersonalInfo } from "@/types/domain";

/**
 * Personal Information
 * 
 * This data is used in the Hero section and meta tags.
 */
export const personalInfo: PersonalInfo = {
  name: "Daffa Alfandy",
  title: "Full-Stack Developer & Software Engineer",
  introduction: `
  Software Engineer with 5+ years of experience building scalable backend systems and full-stack applications in PHP, Golang, Python, and TypeScript. Proven track record delivering efficient REST APIs, optimizing system performance (reduced Run Payroll processing time by up to 50%), and leading engineering process improvements. Skilled in Clean Architecture, TDD, CI/CD, feature flags, and leveraging LLM APIs to ship features faster.
  `.trim(),
  email: "me@daffaalfandy.dev",
  avatarUrl: "/images/profile-picture.png",
  typingTitles: [
    "Daffa Alfandy",
    "A Software Engineer",
    "A Full-Stack Developer",
    "A Problem Solver"
  ],
  location: "Yogyakarta, Indonesia",
};
