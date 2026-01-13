import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Daffaalfandy | Portfolio",
    description: "A high-performance, dual-mode portfolio website showcasing projects and engineering excellence.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
