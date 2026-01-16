"use client";

import { useUIStore } from "@/store/useUIStore";
import { ThemeToggle } from "@/components/features/ThemeToggle";
import { ContactSection } from "@/components/layout/ContactSection";
import { careerTimeline } from "@/constants/career";
import { personalInfo } from "@/constants/personal";
import { ArrowLeft, Briefcase, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutPage() {
    const isTerminal = useUIStore((s) => s.isTerminal);

    return (
        <main className={`min-h-screen bg-background ${isTerminal ? "scanlines" : ""}`}>
            <ThemeToggle />

            {/* Navigation */}
            <nav className="fixed top-0 left-0 w-full z-40 p-6 pointer-events-none">
                <div className="max-w-7xl mx-auto flex justify-between pointer-events-auto">
                    <Link
                        href="/"
                        className={`flex items-center gap-2 text-sm font-medium transition-colors ${isTerminal
                            ? "text-accent hover:text-accent-secondary font-mono"
                            : "text-foreground-secondary hover:text-foreground"
                            }`}
                    >
                        <ArrowLeft className="w-4 h-4" />
                        {isTerminal ? "../home" : "Back to Home"}
                    </Link>
                </div>
            </nav>

            <article className="max-w-4xl mx-auto px-4 pt-24 pb-16">

                {/* Intro Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="space-y-8 mb-24"
                >
                    <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8">
                        <div>
                            <h1 className={`text-4xl md:text-6xl font-bold ${isTerminal ? "text-accent font-mono" : "text-foreground"}`}>
                                {isTerminal ? "> whoami" : "About Me"}
                            </h1>
                            <div className="flex gap-4 text-sm font-medium text-foreground-tertiary mt-4">
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    <span>{personalInfo.location}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Briefcase className="w-4 h-4" />
                                    <span>{personalInfo.title}</span>
                                </div>
                            </div>
                        </div>
                        {personalInfo.avatarUrl && (
                            <img
                                src={personalInfo.avatarUrl}
                                alt={personalInfo.name}
                                className={`w-32 h-32 md:w-48 md:h-48 rounded-full object-cover object-top ${isTerminal
                                    ? "border-2 border-accent grayscale "
                                    : "border-2 border-border shadow-2xl"
                                    }`}
                            />
                        )}
                    </div>

                    <div className={`prose max-w-none text-xl leading-relaxed ${isTerminal ? "prose-invert font-mono text-accent-secondary" : "text-foreground-secondary"}`}>
                        <p>{personalInfo.introduction}</p>
                        <p className="mt-4">
                            Beyond coding, I have a passion for Judo and building systems that solve real-world problems.
                            My approach to engineering is grounded in efficiency and reliability—whether I&apos;m optimizing a
                            payroll system or managing tournament rosters offline.
                        </p>
                    </div>
                </motion.div>

                {/* Timeline Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className={`text-2xl font-bold mb-12 ${isTerminal ? "text-accent font-mono" : "text-foreground"}`}>
                        {isTerminal ? "> career_history.log" : "Experience"}
                    </h2>

                    <div className="space-y-12 relative border-l-2 border-border ml-3 md:ml-6 pl-8 md:pl-12">
                        {careerTimeline.map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative"
                            >
                                {/* Timeline Dot */}
                                <div className={`absolute -left-[41px] md:-left-[59px] top-0 w-5 h-5 rounded-full border-4 border-background ${isTerminal ? "bg-accent" : "bg-foreground"
                                    }`} />

                                <div className="space-y-2">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                                        <h3 className={`text-xl font-bold ${isTerminal ? "font-mono text-accent" : "text-foreground"}`}>
                                            {job.role}
                                        </h3>
                                        <div className={`flex items-center gap-2 text-sm font-medium ${isTerminal ? "text-accent-secondary" : "text-foreground-tertiary"
                                            }`}>
                                            <Calendar className="w-4 h-4" />
                                            <span>{job.date}</span>
                                        </div>
                                    </div>

                                    <h4 className="text-lg font-medium text-foreground-secondary">
                                        {job.company}
                                    </h4>

                                    <p className={`leading-relaxed ${isTerminal ? "font-mono text-sm opacity-80" : "text-foreground-secondary"}`}>
                                        {job.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {job.skills.map((skill) => (
                                            <span
                                                key={skill}
                                                className={`px-3 py-1 text-xs rounded-full ${isTerminal
                                                    ? "border border-accent/50 text-accent font-mono"
                                                    : "bg-background-secondary text-foreground-secondary"
                                                    }`}
                                            >
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

            </article>

            <ContactSection />
        </main>
    );
}
