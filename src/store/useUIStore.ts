import { create } from 'zustand';

interface UIState {
    // Modal state
    activeProjectId: string | null;
    isModalOpen: boolean;

    // Actions
    openProject: (projectId: string) => void;
    closeProject: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    // Initial state
    activeProjectId: null,
    isModalOpen: false,

    // Actions (atomic updates)
    openProject: (projectId) => set({
        activeProjectId: projectId,
        isModalOpen: true
    }),

    closeProject: () => set({
        activeProjectId: null,
        isModalOpen: false
    }),
}));
