"use client";

import { useState } from "react";
import { useUIStore } from "@/store/useUIStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export const ResumeRequestModal = () => {
    const { isResumeModalOpen, closeResumeModal, isTerminal } = useUIStore();
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const company = formData.get("company") as string;

        const subject = `Resume Request from ${name}`;
        const body = `Hi Daffa,\n\nI'm interested in your professional background.\n\nName: ${name}\nCompany: ${company || "Not specified"}\n\nCould you please share your full resume with me at ${email}?\n\nBest regards,\n${name}`;

        window.location.href = `mailto:me@daffaalfandy.dev?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        setStatus("success");
    };

    return (
        <AnimatePresence>
            {isResumeModalOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={closeResumeModal}
                        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className={`w-full max-w-md max-h-[85vh] overflow-y-auto p-6 md:p-8 rounded-xl shadow-2xl pointer-events-auto ${isTerminal
                                    ? "bg-background border-2 border-accent"
                                    : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                                }`}
                        >
                            {/* Header */}
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h2 className={`text-2xl font-bold mb-2 ${isTerminal ? "font-mono text-accent" : "text-zinc-900 dark:text-white"}`}>
                                        {isTerminal ? "> REQUEST_ACCESS" : "Request via Email"}
                                    </h2>
                                    <p className={`text-sm leading-relaxed ${isTerminal ? "text-accent-secondary font-mono" : "text-zinc-600 dark:text-zinc-400"}`}>
                                        {isTerminal
                                            ? "// Initiating secure mail protocol..."
                                            : "This will open your email client to send a structured request directly to me."}
                                    </p>
                                </div>
                                <button
                                    onClick={closeResumeModal}
                                    className={`p-2 rounded-full transition-colors ${isTerminal
                                            ? "text-accent hover:bg-accent/10"
                                            : "text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                        }`}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Success State */}
                            {status === "success" ? (
                                <div className="text-center py-6 space-y-4">
                                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${isTerminal ? "bg-accent/10 text-accent border border-accent" : "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                                        }`}>
                                        <CheckCircle className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <h3 className={`text-lg font-bold ${isTerminal ? "text-accent font-mono" : "text-zinc-900 dark:text-white"}`}>
                                            Email Client Opened
                                        </h3>
                                        <p className={`text-sm mt-2 ${isTerminal ? "text-accent-secondary" : "text-zinc-600 dark:text-zinc-400"}`}>
                                            Please verify and send the email to complete your request.
                                        </p>
                                    </div>
                                    <button
                                        onClick={closeResumeModal}
                                        className={`w-full py-3 rounded-lg text-sm font-bold transition-colors ${isTerminal
                                                ? "bg-accent text-background hover:bg-accent/90"
                                                : "bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100"
                                            }`}
                                    >
                                        Close Window
                                    </button>
                                </div>
                            ) : (
                                /* Form */
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-4">
                                        <div className="space-y-1.5">
                                            <label className={`text-sm font-semibold ${isTerminal ? "font-mono text-accent" : "text-zinc-700 dark:text-zinc-300"}`}>
                                                Your Name
                                            </label>
                                            <input
                                                name="name"
                                                required
                                                className={`w-full px-4 py-3 rounded-lg outline-none transition-all ${isTerminal
                                                        ? "bg-black border border-accent/50 focus:border-accent text-accent font-mono placeholder-accent/30"
                                                        : "bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-zinc-900 dark:text-white"
                                                    }`}
                                                placeholder={isTerminal ? "John Doe" : "e.g. Sarah Connor"}
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className={`text-sm font-semibold ${isTerminal ? "font-mono text-accent" : "text-zinc-700 dark:text-zinc-300"}`}>
                                                Response Email
                                            </label>
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                                className={`w-full px-4 py-3 rounded-lg outline-none transition-all ${isTerminal
                                                        ? "bg-black border border-accent/50 focus:border-accent text-accent font-mono placeholder-accent/30"
                                                        : "bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-zinc-900 dark:text-white"
                                                    }`}
                                                placeholder={isTerminal ? "john@corp.com" : "you@company.com"}
                                            />
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className={`text-sm font-semibold ${isTerminal ? "font-mono text-accent" : "text-zinc-700 dark:text-zinc-300"}`}>
                                                Company <span className="text-xs font-normal opacity-50">(Optional)</span>
                                            </label>
                                            <input
                                                name="company"
                                                className={`w-full px-4 py-3 rounded-lg outline-none transition-all ${isTerminal
                                                        ? "bg-black border border-accent/50 focus:border-accent text-accent font-mono placeholder-accent/30"
                                                        : "bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 text-zinc-900 dark:text-white"
                                                    }`}
                                                placeholder={isTerminal ? "Acme Corp" : "e.g. Skynet Systems"}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className={`w-full py-3.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 ${isTerminal
                                                ? "bg-accent text-background hover:bg-accent/90"
                                                : "bg-blue-600 text-white hover:bg-blue-500"
                                            }`}
                                    >
                                        <FileText className="w-4 h-4" />
                                        Open Email Client
                                    </button>

                                    <p className={`text-xs text-center ${isTerminal ? "text-accent-secondary" : "text-zinc-400"}`}>
                                        {isTerminal ? "> PROTOCOL: MAILTO" : "No data is stored on this server."}
                                    </p>
                                </form>
                            )}
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
