import { useEffect } from 'react';

/**
 * Custom hook to listen for specific key presses
 * @param targetKey - The key to listen for (e.g., 'Escape', 'Enter')
 * @param callback - Function to execute when key is pressed
 */
export const useKeyPress = (targetKey: string, callback: () => void) => {
    useEffect(() => {
        const handleKeyPress = (event: KeyboardEvent) => {
            if (event.key === targetKey) {
                callback();
            }
        };

        window.addEventListener('keydown', handleKeyPress);

        // Cleanup listener on unmount
        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [targetKey, callback]);
};
