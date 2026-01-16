import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

/* ============================================================================
   FONT CONFIGURATION
============================================================================ */

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-primary",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
    subsets: ["latin"],
    variable: "--font-mono",
    display: "swap",
    weight: ["400", "500", "600", "700"],
});

/* ============================================================================
   METADATA
============================================================================ */

export const metadata: Metadata = {
    title: "Daffa Alfandy - Senior Full-Stack Engineer",
    description: "High-performance portfolio showcasing engineering excellence and modern web development.",
    keywords: ["portfolio", "web development", "Next.js", "TypeScript", "full-stack"],
    authors: [{ name: "Daffa Alfandy" }],
    creator: "Daffa Alfandy",
    openGraph: {
        type: "website",
        locale: "en_US",
        url: "https://daffaalfandy.dev",
        title: "Daffa Alfandy - Senior Full-Stack Engineer",
        description: "High-performance portfolio showcasing engineering excellence.",
        siteName: "Daffa Alfandy Portfolio",
    },
    twitter: {
        card: "summary_large_image",
        title: "Daffa Alfandy - Senior Full-Stack Engineer",
        description: "High-performance portfolio showcasing engineering excellence.",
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
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            (function() {
                                try {
                                    const stored = localStorage.getItem('portfolio-theme');
                                    const theme = stored ? JSON.parse(stored).state.isTerminal : false;
                                    document.documentElement.setAttribute('data-theme', theme ? 'terminal' : 'rich');
                                } catch (e) {
                                    document.documentElement.setAttribute('data-theme', 'rich');
                                }
                            })();
                        `,
                    }}
                />
            </head>
            <body
                className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
            >
                {children}
            </body>
        </html>
    );
}

