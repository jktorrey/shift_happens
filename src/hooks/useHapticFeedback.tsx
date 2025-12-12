import { useState, useEffect, useCallback } from 'react';

export type HapticPattern = 'light' | 'medium' | 'heavy' | 'selection';

export const useHapticFeedback = () => {
  const [isEnabled, setIsEnabled] = useState(true);

  useEffect(() => {
    const storedValue = localStorage.getItem('hapticEnabled');
    if (storedValue !== null) {
      setIsEnabled(JSON.parse(storedValue));
    }
  }, []);

  const toggleHaptic = () => {
    const newValue = !isEnabled;
    localStorage.setItem('hapticEnabled', JSON.stringify(newValue));
    setIsEnabled(newValue);
  };

  const triggerHaptic = useCallback((pattern: HapticPattern = 'light') => {
    if (!isEnabled) return;

    // Check if the Vibration API is available
    if ('vibrate' in navigator) {
      switch (pattern) {
        case 'light':
          navigator.vibrate(10);
          break;
        case 'medium':
          navigator.vibrate(20);
          break;
        case 'heavy':
          navigator.vibrate(30);
          break;
        case 'selection':
          navigator.vibrate([5, 10, 5]);
          break;
        default:
          navigator.vibrate(10);
      }
    }
  }, [isEnabled]);

  return { isEnabled, toggleHaptic, triggerHaptic };
};
