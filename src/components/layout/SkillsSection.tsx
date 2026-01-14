"use client";

import { skills, getSkillCategories } from "@/constants/skills";
import { Skill } from "@/types/domain";
import { useUIStore } from "@/store/useUIStore";
import { motion } from "framer-motion";

/**
 * Skills Section Component
 * 
 * Displays technical skills grouped by category.
 * Supports Rich (Visual Cards) and Terminal (Tree View/JSON) modes.
 */
export const SkillsSection = () => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const categories = getSkillCategories();

    return (
        <section id="skills" className="max-w-7xl mx-auto px-4 py-8 md:py-16">
            <div className="mb-12">
                <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${isTerminal ? "text-accent font-mono" : "text-foreground"
                    }`}>
                    {isTerminal ? "> cat skills.json" : "Technical Skills"}
                </h2>
                <p className="text-foreground-secondary text-lg max-w-2xl">
                    A collection of technologies and tools I work with.
                </p>
            </div>

            <div className="grid gap-12">
                {categories.map((category, catIndex) => {
                    const categorySkills = skills.filter(s => s.category === category)
                        .sort((a, b) => (a.order || 0) - (b.order || 0));

                    if (categorySkills.length === 0) return null;

                    return (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: catIndex * 0.1 }}
                        >
                            <h3 className={`text-xl font-semibold mb-6 capitalize ${isTerminal ? "text-accent-secondary font-mono border-b border-dashed border-accent-secondary/30 pb-2" : "text-foreground"
                                }`}>
                                {isTerminal ? `// ${category}` : category}
                            </h3>

                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {categorySkills.map((skill) => (
                                    <SkillCard key={skill.name} skill={skill} isTerminal={isTerminal} />
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
};

const SkillCard = ({ skill, isTerminal }: { skill: Skill; isTerminal: boolean }) => {
    return (
        <div className={`
            group relative p-4 rounded-xl transition-all duration-300
            ${isTerminal
                ? "bg-transparent border border-white/10 hover:border-accent"
                : "bg-background-secondary/50 hover:bg-background-secondary border border-transparent hover:border-accent/20"
            }
        `}>
            {/* Terminal Mode decoration */}
            {isTerminal && (
                <div className="absolute top-1 right-2 text-xs text-white/20 font-mono">
                    [{skill.level || "?"}/5]
                </div>
            )}

            <div className="flex items-center gap-3">
                {/* Icon Placeholder (In a real app, use an icon library) */}
                <div className={`w-8 h-8 rounded flex items-center justify-center text-lg font-bold
                    ${isTerminal ? "text-accent font-mono" : "text-foreground bg-white/5"}
                `}>
                    {skill.name.charAt(0)}
                </div>

                <span className={`text-sm font-medium ${isTerminal ? "font-mono" : ""}`}>
                    {skill.name}
                </span>
            </div>
        </div>
    );
};
