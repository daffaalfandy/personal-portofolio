"use client";

import { useEffect, useState } from "react";
import { useUIStore } from "@/store/useUIStore";

export const PerformanceHUD = () => {
    const isTerminal = useUIStore((s) => s.isTerminal);
    const [fps, setFps] = useState(0);
    const [frameTime, setFrameTime] = useState(0);
    const [isVisible, setIsVisible] = useState(true);
    const [isCalibrating, setIsCalibrating] = useState(true);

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
        let animationFrameId: number;

        const measurePerformance = (currentTime: number) => {
            frameCount++;
            const delta = currentTime - lastTime;

            // Only update frame time if it's a reasonable value (not the first frame)
            if (delta > 0) {
                setFrameTime(Math.round(delta * 10) / 10);
            }

            // Update FPS every second
            if (currentTime - lastFpsUpdate >= 1000) {
                setFps(frameCount);
                frameCount = 0;
                lastFpsUpdate = currentTime;
                setIsCalibrating(false); // First valid reading obtained
            }

            lastTime = currentTime;
            animationFrameId = requestAnimationFrame(measurePerformance);
        };

        animationFrameId = requestAnimationFrame(measurePerformance);
        return () => cancelAnimationFrame(animationFrameId);
    }, []);

    if (!isVisible) return null;

    return (
        <div
            className={`fixed bottom-4 right-4 z-tooltip px-3 py-2 rounded-lg text-xs font-mono transition-opacity duration-300 ${isTerminal
                ? "border border-accent/50 bg-background/90 text-accent"
                : "bg-background/80 backdrop-blur-sm text-foreground-secondary border border-border"
                } ${isCalibrating ? "opacity-0" : "opacity-100"}`}
        >
            <div className="flex gap-4">
                <span>FPS: {fps}</span>
                <span>Frame: {frameTime}ms</span>
            </div>
        </div>
    );
};
