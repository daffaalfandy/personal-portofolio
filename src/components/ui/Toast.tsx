"use client";

import { useUIStore } from "@/store/useUIStore";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect } from "react";

interface ToastProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
    duration?: number;
}

export const Toast = ({ message, isVisible, onClose, duration = 3000 }: ToastProps) => {
    const isTerminal = useUIStore((s) => s.isTerminal);

    useEffect(() => {
        if (isVisible) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [isVisible, duration, onClose]);

    return (
        <>
            <AnimatePresence>
                {isVisible && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className={`fixed bottom-4 right-4 z-popover flex items-center gap-3 px-4 py-3 rounded-lg ${isTerminal
                                ? "border border-accent bg-background text-accent"
                                : "glass text-foreground shadow-glow"
                            }`}
                    >
                        <Check className="w-5 h-5 text-success" />
                        <span className="text-sm font-medium">{message}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Screen reader announcement */}
            {isVisible && (
                <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
                    {message}
                </div>
            )}
        </>
    );
};
