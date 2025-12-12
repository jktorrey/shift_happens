import { useState, useEffect } from 'react';

export const usePersistedTheme = (defaultTheme: boolean) => {
  const [isDarkMode, setIsDarkMode] = useState(defaultTheme);

  useEffect(() => {
    const storedTheme = localStorage.getItem('isDarkMode');
    if (storedTheme !== null) {
      setIsDarkMode(JSON.parse(storedTheme));
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDarkMode;
    localStorage.setItem('isDarkMode', JSON.stringify(newTheme));
    setIsDarkMode(newTheme);
  };

  return { isDarkMode, toggleTheme };
};
