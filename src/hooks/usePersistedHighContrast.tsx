import { useState, useEffect } from 'react';

export const usePersistedHighContrast = (defaultValue: boolean = false) => {
  const [isHighContrast, setIsHighContrast] = useState(defaultValue);

  useEffect(() => {
    const storedValue = localStorage.getItem('isHighContrast');
    if (storedValue !== null) {
      setIsHighContrast(JSON.parse(storedValue));
    }
  }, []);

  const toggleHighContrast = () => {
    const newValue = !isHighContrast;
    localStorage.setItem('isHighContrast', JSON.stringify(newValue));
    setIsHighContrast(newValue);
  };

  return { isHighContrast, toggleHighContrast };
};
