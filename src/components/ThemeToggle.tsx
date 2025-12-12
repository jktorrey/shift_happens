import { Sun, Moon } from 'lucide-react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  iconSize: number;
}

export default function ThemeToggle({ isDarkMode, toggleTheme, iconSize }: ThemeToggleProps) {
  const padding = iconSize <= 16 ? 'p-1' : 'p-2';
  
  return (
    <button
      onClick={toggleTheme}
      className={`absolute top-0 right-0 ${padding} rounded-full ${
        isDarkMode 
          ? 'bg-gray-800 hover:bg-gray-700 text-yellow-400' 
          : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
      } transition-colors`}
    >
      {isDarkMode ? <Sun size={iconSize} /> : <Moon size={iconSize} />}
    </button>
  );
}
