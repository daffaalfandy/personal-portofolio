import { SocialLink } from "@/types/domain";

/**
 * Social Media & Professional Links
 * 
 * Update these links with your actual profiles.
 */
export const socialLinks: SocialLink[] = [
    {
        platform: "github",
        label: "GitHub",
        url: "https://github.com/daffaalfandy",
        icon: "github", // Icon name from icon library
        order: 1,
    },
    {
        platform: "linkedin",
        label: "LinkedIn",
        url: "https://linkedin.com/in/daffaalfandy",
        icon: "linkedin",
        order: 2,
    },
    {
        platform: "email",
        label: "Email",
        url: "mailto:daffaalfandy@example.com",
        icon: "mail",
        order: 3,
    },
    {
        platform: "website",
        label: "Website",
        url: "https://daffaalfandy.com",
        icon: "globe",
        order: 4,
    },
];

/**
 * Get social link by platform
 */
export function getSocialLink(platform: string): SocialLink | undefined {
    return socialLinks.find((link) => link.platform === platform);
}

/**
 * Get email address (for copy-to-clipboard feature)
 */
export function getEmailAddress(): string {
    const emailLink = socialLinks.find((link) => link.platform === "email");
    return emailLink?.url.replace("mailto:", "") ?? "";
}
