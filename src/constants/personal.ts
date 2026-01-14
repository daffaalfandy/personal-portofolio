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
  Dedicated Software Engineer with expertise in PHP, Golang, Python, and JavaScript. Proven ability to deliver optimized and scalable solutions, including efficient REST APIs, AI-powered applications, and system performance enhancements. Reduced the Run Payroll process duration by up to 50%. Experienced in cross-functional collaboration, TDD, Clean Architecture, and AWS services. Recent experience building AI-powered applications using AWS Bedrock and RAG.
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
