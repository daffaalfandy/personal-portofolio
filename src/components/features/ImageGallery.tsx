"use client";

import { useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import Image from "next/image";

interface ImageGalleryProps {
    images: string[];
}

/**
 * Image Gallery Component
 * 
 * Displays a carousel of project images with navigation.
 * Features:
 * - Next/Previous button navigation
 * - Mobile swipe support
 * - Image optimization with Next.js Image
 * - Loading states and error handling
 * - Theme-aware styling
 */
export const ImageGallery = ({ images }: ImageGalleryProps) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isTerminal, setIsTerminal] = useState(false);
    const [imageError, setImageError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Theme detection
    useEffect(() => {
        const theme = document.documentElement.getAttribute("data-theme");
        setIsTerminal(theme === "terminal");

        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === "data-theme") {
                    const newTheme = document.documentElement.getAttribute("data-theme");
                    setIsTerminal(newTheme === "terminal");
                }
            });
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["data-theme"],
        });

        return () => observer.disconnect();
    }, []);

    // Reset loading state when image changes
    useEffect(() => {
        setIsLoading(true);
        setImageError(false);
    }, [currentIndex]);

    // Navigation handlers
    const goToNext = () => {
        if (currentIndex < images.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        }
    };

    const goToPrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex((prev) => prev - 1);
        }
    };

    // Swipe handlers
    const swipeHandlers = useSwipeable({
        onSwipedLeft: goToNext,
        onSwipedRight: goToPrevious,
        trackMouse: false,
        trackTouch: true,
    });

    // Handle image load
    const handleImageLoad = () => {
        setIsLoading(false);
    };

    // Handle image error
    const handleImageError = () => {
        setIsLoading(false);
        setImageError(true);
    };

    if (!images || images.length === 0) {
        return null;
    }

    const isFirstImage = currentIndex === 0;
    const isLastImage = currentIndex === images.length - 1;

    return (
        <div className="relative w-full">
            {/* Image Container */}
            <div
                {...swipeHandlers}
                className={`relative w-full aspect-video rounded-lg overflow-hidden ${isTerminal ? "border-2 border-accent" : "shadow-xl"
                    }`}
            >
                {/* Loading Skeleton */}
                {isLoading && (
                    <div className="absolute inset-0 bg-background-secondary animate-pulse flex items-center justify-center">
                        <div className="text-foreground-tertiary">
                            {isTerminal ? "[ LOADING... ]" : "Loading..."}
                        </div>
                    </div>
                )}

                {/* Error State */}
                {imageError && (
                    <div className="absolute inset-0 bg-background-secondary flex items-center justify-center">
                        <div className="text-center text-foreground-tertiary">
                            <svg
                                className="w-16 h-16 mx-auto mb-2 opacity-50"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                            <p>{isTerminal ? "[ IMAGE ERROR ]" : "Failed to load image"}</p>
                        </div>
                    </div>
                )}

                {/* Image */}
                <img
                    src={images[currentIndex]}
                    alt={`Project image ${currentIndex + 1}`}
                    onLoad={handleImageLoad}
                    onError={handleImageError}
                    className="w-full h-full object-cover"
                    style={{ display: imageError ? "none" : "block" }}
                />
            </div>

            {/* Navigation Controls */}
            {images.length > 1 && (
                <div className="flex items-center justify-between mt-4">
                    {/* Previous Button */}
                    <button
                        onClick={goToPrevious}
                        disabled={isFirstImage}
                        aria-label="Previous image"
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${isTerminal
                                ? "border border-accent text-accent disabled:border-foreground-tertiary disabled:text-foreground-tertiary disabled:cursor-not-allowed hover:bg-accent hover:text-background disabled:hover:bg-transparent disabled:hover:text-foreground-tertiary"
                                : "bg-accent/20 text-accent disabled:bg-background-secondary disabled:text-foreground-tertiary disabled:cursor-not-allowed hover:bg-accent hover:text-background"
                            }`}
                    >
                        {isTerminal ? "[ ← PREV ]" : "← Previous"}
                    </button>

                    {/* Image Counter */}
                    <div
                        className={`text-sm ${isTerminal ? "font-mono text-accent" : "text-foreground-secondary"
                            }`}
                        aria-live="polite"
                    >
                        {isTerminal
                            ? `[ ${currentIndex + 1} / ${images.length} ]`
                            : `${currentIndex + 1} / ${images.length}`}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={goToNext}
                        disabled={isLastImage}
                        aria-label="Next image"
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${isTerminal
                                ? "border border-accent text-accent disabled:border-foreground-tertiary disabled:text-foreground-tertiary disabled:cursor-not-allowed hover:bg-accent hover:text-background disabled:hover:bg-transparent disabled:hover:text-foreground-tertiary"
                                : "bg-accent/20 text-accent disabled:bg-background-secondary disabled:text-foreground-tertiary disabled:cursor-not-allowed hover:bg-accent hover:text-background"
                            }`}
                    >
                        {isTerminal ? "[ NEXT → ]" : "Next →"}
                    </button>
                </div>
            )}
        </div>
    );
};
