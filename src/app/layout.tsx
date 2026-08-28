import type { Metadata } from "next";
import "./globals.css";

/* ============================================================================
   METADATA
============================================================================ */
export const metadata: Metadata = {
    metadataBase: new URL("https://daffaalfandy.dev"),
    title: "Daffa Alfandy | Software Engineer",
    description:
        "Muhammad Daffa Alfandy is a full-stack engineer with 5+ years building scalable backends and full-stack apps in Go, PHP, Python & TypeScript.",
    keywords: [
        "portfolio",
        "software engineer",
        "backend",
        "full-stack",
        "Go",
        "Next.js",
        "TypeScript",
    ],
    authors: [{ name: "Muhammad Daffa Alfandy Prasetyo" }],
    creator: "Muhammad Daffa Alfandy Prasetyo",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://daffaalfandy.dev",
        title: "Daffa Alfandy | Software Engineer",
        description:
            "Full-stack engineer building scalable backends and full-stack apps in Go, PHP, Python & TypeScript.",
        siteName: "Daffa Alfandy",
    },
    twitter: {
        card: "summary_large_image",
        title: "Daffa Alfandy | Software Engineer",
        description:
            "Full-stack engineer building scalable backends and full-stack apps.",
    },
};

/* ============================================================================
   ROOT LAYOUT
============================================================================ */
export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
                <link
                    href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&f[]=satoshi@400,500,700&display=swap"
                    rel="stylesheet"
                />
                {/* Apply saved theme before paint to avoid a flash. Default is light. */}
                <script
                    dangerouslySetInnerHTML={{
                        __html: `(function(){try{var t=localStorage.getItem('daffa-theme')||'light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`,
                    }}
                />
            </head>
            <body>{children}</body>
        </html>
    );
}
