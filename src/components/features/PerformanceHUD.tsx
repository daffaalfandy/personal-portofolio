"use client";

import { useEffect, useState } from "react";
import { useUIStore } from "@/store/useUIStore";

export const PerformanceHUD = () => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const [fps, setFps] = useState(0);
    const [frameTime, setFrameTime] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    // Toggle visibility with Ctrl/Cmd + Shift + P
    useEffect(() => {
        const handleKeyPress = (event: KeyboardEvent) => {
            if (event.key === "P" && (event.ctrlKey || event.metaKey) && event.shiftKey) {
                setIsVisible((prev) => !prev);
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, []);


    useEffect(() => {
        let frameCount = 0;
        let lastTime = performance.now();
        let lastFpsUpdate = performance.now();

        const measurePerformance = (currentTime: number) => {
            frameCount++;
            const delta = currentTime - lastTime;
            setFrameTime(Math.round(delta * 10) / 10);

            // Update FPS every second
            if (currentTime - lastFpsUpdate >= 1000) {
                setFps(frameCount);
                frameCount = 0;
                lastFpsUpdate = currentTime;
            }

            lastTime = currentTime;
            requestAnimationFrame(measurePerformance);
        };

        const rafId = requestAnimationFrame(measurePerformance);
        return () => cancelAnimationFrame(rafId);
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className={`fixed bottom-4 right-4 z-tooltip px-3 py-2 rounded-lg text-xs font-mono ${isTerminal
                ? "border border-accent/50 bg-background/90 text-accent"
                : "bg-background/80 backdrop-blur-sm text-foreground-secondary border border-border"
                }`}
        >
            <div className="flex gap-4">
                <span>FPS: {fps}</span>
                <span>Frame: {frameTime}ms</span>
            </div>
        </div>
    );
};
