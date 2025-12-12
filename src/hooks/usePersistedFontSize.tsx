import { useState, useEffect } from 'react';

export type FontSize = 'small' | 'medium' | 'large' | 'extra-large';

export const usePersistedFontSize = (defaultValue: FontSize = 'medium') => {
  const [fontSize, setFontSize] = useState<FontSize>(defaultValue);

  useEffect(() => {
    const storedValue = localStorage.getItem('fontSize');
    if (storedValue && ['small', 'medium', 'large', 'extra-large'].includes(storedValue)) {
      setFontSize(storedValue as FontSize);
    }
  }, []);

  const updateFontSize = (newSize: FontSize) => {
    localStorage.setItem('fontSize', newSize);
    setFontSize(newSize);
  };

  // Get font size multiplier
  const getFontSizeMultiplier = () => {
    switch (fontSize) {
      case 'small':
        return 0.875;
      case 'medium':
        return 1;
      case 'large':
        return 1.125;
      case 'extra-large':
        return 1.25;
      default:
        return 1;
    }
  };

  return { fontSize, updateFontSize, fontSizeMultiplier: getFontSizeMultiplier() };
};
