"use client";

import { useState, useEffect } from "react";
import { toggleTheme, getStoredTheme, type Theme } from "@/lib/theme";

export default function Home() {
    const [currentTheme, setCurrentTheme] = useState<Theme>("rich");

    useEffect(() => {
        setCurrentTheme(getStoredTheme());
    }, []);

    const handleToggleTheme = () => {
        const newTheme = toggleTheme();
        setCurrentTheme(newTheme);
    };

    return (
        <div className="min-h-screen bg-background text-foreground p-8">
            {/* Header with Theme Toggle */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-5xl font-bold text-gradient">
                    Design System Foundation
                </h1>
                <button
                    onClick={handleToggleTheme}
                    className="px-6 py-3 bg-accent text-background rounded-lg hover:shadow-glow transition-all duration-300 font-mono"
                >
                    {currentTheme === "rich" ? "→ TERMINAL MODE" : "→ RICH MODE"}
                </button>
            </div>

            {/* Typography Showcase */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Typography</h2>
                <div className="space-y-2">
                    <p className="text-5xl">Heading 5XL - 48px</p>
                    <p className="text-4xl">Heading 4XL - 36px</p>
                    <p className="text-3xl">Heading 3XL - 30px</p>
                    <p className="text-2xl">Heading 2XL - 24px</p>
                    <p className="text-xl">Heading XL - 20px</p>
                    <p className="text-lg">Large Text - 18px</p>
                    <p className="text-base">Base Text - 16px</p>
                    <p className="text-sm">Small Text - 14px</p>
                    <p className="text-xs">Extra Small - 12px</p>
                    <p className="font-mono text-lg mt-4">Monospace Font (JetBrains Mono)</p>
                </div>
            </section>

            {/* Color Showcase */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Colors</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-background p-6 rounded-lg border border-border">
                        <p className="text-sm">Background</p>
                    </div>
                    <div className="bg-background-secondary p-6 rounded-lg border border-border">
                        <p className="text-sm">Background Secondary</p>
                    </div>
                    <div className="bg-background-tertiary p-6 rounded-lg border border-border">
                        <p className="text-sm">Background Tertiary</p>
                    </div>
                    <div className="bg-accent p-6 rounded-lg">
                        <p className="text-sm text-background">Accent Primary</p>
                    </div>
                    <div className="bg-accent-secondary p-6 rounded-lg">
                        <p className="text-sm text-background">Accent Secondary</p>
                    </div>
                    <div className="bg-success p-6 rounded-lg">
                        <p className="text-sm text-background">Success</p>
                    </div>
                    <div className="bg-warning p-6 rounded-lg">
                        <p className="text-sm text-background">Warning</p>
                    </div>
                    <div className="bg-error p-6 rounded-lg">
                        <p className="text-sm text-background">Error</p>
                    </div>
                </div>
            </section>

            {/* Glassmorphism & Effects */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Effects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="glass p-6 rounded-lg">
                        <h3 className="text-xl font-bold mb-2">Glassmorphism Card</h3>
                        <p className="text-foreground-secondary">
                            Backdrop blur with semi-transparent background
                        </p>
                    </div>
                    <div className="bg-background-secondary p-6 rounded-lg glow">
                        <h3 className="text-xl font-bold mb-2">Glow Effect</h3>
                        <p className="text-foreground-secondary">
                            Subtle shadow glow around the card
                        </p>
                    </div>
                </div>
            </section>

            {/* Gradient Text */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Gradient Text</h2>
                <p className="text-6xl font-bold text-gradient">
                    Stunning Gradient Effect
                </p>
            </section>

            {/* Spacing Showcase */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Spacing</h2>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-xs h-12 bg-accent"></div>
                        <span>XS - 4px</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-sm h-12 bg-accent"></div>
                        <span>SM - 8px</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-md h-12 bg-accent"></div>
                        <span>MD - 16px</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-lg h-12 bg-accent"></div>
                        <span>LG - 24px</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-xl h-12 bg-accent"></div>
                        <span>XL - 32px</span>
                    </div>
                </div>
            </section>

            {/* Border Radius */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Border Radius</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-accent p-6 rounded-sm">
                        <p className="text-background text-sm">SM - 4px</p>
                    </div>
                    <div className="bg-accent p-6 rounded-md">
                        <p className="text-background text-sm">MD - 8px</p>
                    </div>
                    <div className="bg-accent p-6 rounded-lg">
                        <p className="text-background text-sm">LG - 12px</p>
                    </div>
                    <div className="bg-accent p-6 rounded-xl">
                        <p className="text-background text-sm">XL - 16px</p>
                    </div>
                </div>
            </section>

            {/* Animations */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Animations</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-background-secondary p-6 rounded-lg animate-fade-in">
                        <p>Fade In</p>
                    </div>
                    <div className="bg-background-secondary p-6 rounded-lg animate-slide-up">
                        <p>Slide Up</p>
                    </div>
                    <div className="bg-background-secondary p-6 rounded-lg">
                        <p className="terminal-cursor">Terminal Cursor</p>
                    </div>
                </div>
            </section>

            {/* Interactive Elements */}
            <section className="mb-12">
                <h2 className="text-3xl font-bold mb-4 text-accent">Interactive Elements</h2>
                <div className="flex flex-wrap gap-4">
                    <button className="px-6 py-3 bg-accent text-background rounded-lg hover:shadow-glow transition-all">
                        Primary Button
                    </button>
                    <button className="px-6 py-3 bg-background-secondary border border-border text-foreground rounded-lg hover:border-accent transition-all">
                        Secondary Button
                    </button>
                    <button className="px-6 py-3 bg-success text-background rounded-lg hover:opacity-80 transition-all">
                        Success Button
                    </button>
                    <button className="px-6 py-3 bg-error text-background rounded-lg hover:opacity-80 transition-all">
                        Error Button
                    </button>
                </div>
            </section>

            {/* Terminal Mode Specific */}
            {currentTheme === "terminal" && (
                <section className="mb-12">
                    <h2 className="text-3xl font-bold mb-4 text-accent">Terminal Mode Features</h2>
                    <div className="scanlines p-8 bg-background-secondary rounded-lg border border-accent">
                        <p className="font-mono text-lg mb-2">$ whoami</p>
                        <p className="font-mono text-accent-secondary">daffaalfandy</p>
                        <p className="font-mono text-lg mt-4 mb-2">$ ls -la</p>
                        <p className="font-mono text-foreground-secondary">
                            drwxr-xr-x  portfolio-site
                        </p>
                        <p className="font-mono text-lg mt-4 terminal-cursor">$ _</p>
                    </div>
                </section>
            )}

            {/* Footer */}
            <footer className="mt-16 pt-8 border-t border-border">
                <p className="text-center text-foreground-secondary">
                    Design System Foundation - Story 1.3 ✅
                </p>
                <p className="text-center text-foreground-tertiary text-sm mt-2">
                    Current Theme: <span className="text-accent font-mono">{currentTheme.toUpperCase()}</span>
                </p>
            </footer>
        </div>
    );
}

