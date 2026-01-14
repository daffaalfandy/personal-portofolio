"use client";

import { useState, useEffect } from "react";

interface UseTypewriterProps {
    words: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
}

/**
 * Custom hook for a typewriter effect.
 * Cycles through an array of words, typing and deleting them.
 * 
 * @param words - Array of strings to cycle through
 * @param typingSpeed - Speed of typing in ms (default: 150)
 * @param deletingSpeed - Speed of deleting in ms (default: 100)
 * @param pauseDuration - Pause before deleting in ms (default: 2000)
 * @returns The current text string
 */
export const useTypewriter = ({
    words,
    typingSpeed = 150,
    deletingSpeed = 100,
    pauseDuration = 2000,
}: UseTypewriterProps) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [blink, setBlink] = useState(true);

    // Blinking cursor effect
    useEffect(() => {
        const blinkInterval = setInterval(() => {
            setBlink((prev) => !prev);
        }, 500);
        return () => clearInterval(blinkInterval);
    }, []);

    // Typing logic
    useEffect(() => {
        if (words.length === 0) return;

        const currentWord = words[index % words.length];

        if (isDeleting) {
            if (subIndex > 0) {
                const timeout = setTimeout(() => {
                    setSubIndex((prev) => prev - 1);
                }, deletingSpeed);
                return () => clearTimeout(timeout);
            } else {
                setIsDeleting(false);
                setIndex((prev) => (prev + 1) % words.length);
                return;
            }
        } else {
            if (subIndex < currentWord.length) {
                const timeout = setTimeout(() => {
                    setSubIndex((prev) => prev + 1);
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                const timeout = setTimeout(() => {
                    setIsDeleting(true);
                }, pauseDuration);
                return () => clearTimeout(timeout);
            }
        }
    }, [subIndex, isDeleting, index, words, typingSpeed, deletingSpeed, pauseDuration]);

    return words[index % words.length].substring(0, subIndex);
};
