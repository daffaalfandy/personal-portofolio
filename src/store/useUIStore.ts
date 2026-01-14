import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
    // Modal state
    activeProjectId: string | null;
    isModalOpen: boolean;

    // Theme state
    isTerminal: boolean;

    // Actions
    openProject: (projectId: string) => void;
    closeProject: () => void;
    toggleTheme: () => void;
    setTheme: (isTerminal: boolean) => void;
}

export const useUIStore = create<UIState>()(
    persist(
        (set) => ({
            // Initial state
            activeProjectId: null,
            isModalOpen: false,
            isTerminal: false, // Default to Rich mode

            // Modal actions (atomic updates)
            openProject: (projectId) => set({
                activeProjectId: projectId,
                isModalOpen: true
            }),

            closeProject: () => set({
                activeProjectId: null,
                isModalOpen: false
            }),

            // Theme actions
            toggleTheme: () => set((state) => {
                const newIsTerminal = !state.isTerminal;
                // Update DOM attribute for CSS variables
                if (typeof document !== 'undefined') {
                    document.documentElement.setAttribute('data-theme', newIsTerminal ? 'terminal' : 'rich');
                }
                return { isTerminal: newIsTerminal };
            }),

            setTheme: (isTerminal) => set(() => {
                // Update DOM attribute for CSS variables
                if (typeof document !== 'undefined') {
                    document.documentElement.setAttribute('data-theme', isTerminal ? 'terminal' : 'rich');
                }
                return { isTerminal };
            }),
        }),
        {
            name: 'portfolio-theme',
            partialize: (state) => ({ isTerminal: state.isTerminal }), // Only persist theme
        }
    )
);
