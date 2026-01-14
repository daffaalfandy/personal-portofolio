"use client";

import { getEmailAddress } from "@/constants/social";
import { useUIStore } from "@/store/useUIStore";
import { motion } from "framer-motion";
import { Mail, Copy, Check } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Toast } from "@/components/ui/Toast";

/**
 * Email Button Variants
 */
const emailButtonVariants = cva(
    "flex items-center gap-2 px-4 py-3 rounded-lg transition-all font-medium",
    {
        variants: {
            variant: {
                default: "glass hover:shadow-glow text-foreground",
                terminal: "border border-accent text-accent hover:bg-accent hover:text-background",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    }
);

export interface CopyEmailButtonProps extends VariantProps<typeof emailButtonVariants> {
    className?: string;
}

/**
 * CopyEmailButton Component
 * 
 * One-click email copy to clipboard with visual feedback.
 * Features:
 * - Clipboard API with fallback
 * - Icon toggle (Copy → Check → Copy)
 * - Toast notification on success
 * - Responsive text (icon-only on mobile, text on desktop)
 * - Theme-aware styling
 */
export const CopyEmailButton = ({ variant, className }: CopyEmailButtonProps) => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const [isCopied, setIsCopied] = useState(false);
    const [toastState, setToastState] = useState<{ show: boolean; message: string; isError?: boolean }>({
        show: false,
        message: "",
        isError: false
    });

    const email = getEmailAddress();

    // Cleanup timer on unmount
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (isCopied) {
            timer = setTimeout(() => {
                setIsCopied(false);
            }, 2000);
        }
        return () => {
            if (timer) clearTimeout(timer);
        };
    }, [isCopied]);

    const handleCopy = async () => {
        try {
            // Try modern Clipboard API first
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
                handleCopySuccess();
            } else {
                // Fallback to execCommand for older browsers
                const textArea = document.createElement("textarea");
                textArea.value = email;
                textArea.style.position = "fixed";
                textArea.style.left = "-999999px";
                document.body.appendChild(textArea);
                textArea.select();
                try {
                    const successful = document.execCommand("copy");
                    if (successful) {
                        handleCopySuccess();
                    } else {
                        throw new Error("Copy failed");
                    }
                } finally {
                    document.body.removeChild(textArea);
                }
            }
        } catch (error) {
            console.error("Failed to copy email:", error);
            setToastState({
                show: true,
                message: "Failed to copy email",
                isError: true
            });
        }
    };

    const handleCopySuccess = () => {
        setIsCopied(true);
        setToastState({
            show: true,
            message: "Email Copied!",
            isError: false
        });
    };

    return (
        <>
            <motion.button
                onClick={handleCopy}
                aria-label={isCopied ? "Email copied" : "Copy email address"}
                className={cn(
                    emailButtonVariants({ variant: isTerminal ? "terminal" : variant }),
                    className
                )}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
            >
                <Mail className="w-5 h-5" />
                <span className="hidden md:inline">{email}</span>
                {isCopied ? (
                    <Check className="w-5 h-5 text-success" />
                ) : (
                    <Copy className="w-5 h-5" />
                )}
            </motion.button>

            <Toast
                message={toastState.message}
                isVisible={toastState.show}
                onClose={() => setToastState(prev => ({ ...prev, show: false }))}
            />
        </>
    );
};
