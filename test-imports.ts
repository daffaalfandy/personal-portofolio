/**
 * Import Test Script
 * 
 * This temporary file verifies that all constants can be imported
 * and that the data structure is valid.
 */

import { projects, socialLinks, personalInfo, skills } from "@/constants";
import type { Project, SocialLink } from "@/types/domain";

// Type checks
const firstProject: Project = projects[0];
const firstSocial: SocialLink = socialLinks[0];

// Log results
console.log("✅ All imports successful");
console.log("Projects:", projects.length);
console.log("Social Links:", socialLinks.length);
console.log("Skills:", skills.length);
console.log("\nFirst Project:", firstProject.title);
console.log("Personal Info:", personalInfo.name);
