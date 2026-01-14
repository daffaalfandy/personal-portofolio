"use client";

import { useEffect, useRef, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useUIStore } from "@/store/useUIStore";
import { getProjectById } from "@/constants/projects";

/**
 * Project Modal URL Sync Hook
 * 
 * Orchestrates bidirectional synchronization between modal state and URL.
 * Features:
 * - Auto-opens modal from URL on page load
 * - Updates URL when modal opens/closes
 * - Handles browser back/forward navigation
 * - Validates project IDs before opening
 * - Prevents race conditions with debouncing
 */
export const useProjectModal = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const isModalOpen = useUIStore((s) => s.isModalOpen);
    const activeProjectId = useUIStore((s) => s.activeProjectId);
    const openProject = useUIStore((s) => s.openProject);
    const closeProject = useUIStore((s) => s.closeProject);

    // Track sync state to prevent loops
    const isSyncingRef = useRef(false);
    const lastUrlProjectIdRef = useRef<string | null>(null);
    const lastStoreProjectIdRef = useRef<string | null>(null);

    // Get current project ID from URL
    const projectIdFromUrl = searchParams.get("project");

    // Sync URL changes to store (browser navigation)
    useEffect(() => {
        // Skip if URL hasn't changed
        if (projectIdFromUrl === lastUrlProjectIdRef.current) {
            return;
        }

        const prevUrlProjectId = lastUrlProjectIdRef.current;
        lastUrlProjectIdRef.current = projectIdFromUrl;

        // Skip if we're currently syncing from store to URL
        // We still updated lastUrlProjectIdRef above to stay in sync
        if (isSyncingRef.current) {
            return;
        }

        if (projectIdFromUrl) {
            // Validate project exists
            const project = getProjectById(projectIdFromUrl);
            if (project && (!isModalOpen || activeProjectId !== projectIdFromUrl)) {
                openProject(projectIdFromUrl);
            } else if (!project) {
                // Invalid project ID, clean up URL
                router.push("/", { scroll: false });
            }
        } else if (isModalOpen) {
            // URL cleared but modal is open, close it
            closeProject();
        }
    }, [projectIdFromUrl, isModalOpen, activeProjectId, openProject, closeProject, router]);

    // Sync store changes to URL (modal open/close)
    useEffect(() => {
        // Skip if store state hasn't changed
        if (activeProjectId === lastStoreProjectIdRef.current) {
            return;
        }

        lastStoreProjectIdRef.current = activeProjectId;

        // Debounce URL updates to prevent rapid changes
        const timeoutId = setTimeout(() => {
            isSyncingRef.current = true;

            if (isModalOpen && activeProjectId && projectIdFromUrl !== activeProjectId) {
                router.push(`/?project=${activeProjectId}`, { scroll: false });
            } else if (!isModalOpen && projectIdFromUrl) {
                router.push("/", { scroll: false });
            }

            // Reset sync flag after a brief delay
            setTimeout(() => {
                isSyncingRef.current = false;
            }, 100);
        }, 50); // 50ms debounce

        return () => clearTimeout(timeoutId);
    }, [isModalOpen, activeProjectId, projectIdFromUrl, router]);
};
