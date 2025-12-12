import { useState, useEffect } from 'react';

export type ColorBlindMode = 'none' | 'deuteranopia' | 'protanopia' | 'tritanopia';

// Color palettes optimized for different types of color blindness
export const COLOR_PALETTES = {
  none: {
    name: 'Default',
    colors: [
      { name: 'Purple', value: 'bg-purple-600' },
      { name: 'Indigo', value: 'bg-indigo-600' },
      { name: 'Blue', value: 'bg-blue-600' },
      { name: 'Cyan', value: 'bg-cyan-600' },
      { name: 'Teal', value: 'bg-teal-600' },
      { name: 'Green', value: 'bg-green-600' },
      { name: 'Lime', value: 'bg-lime-600' },
      { name: 'Amber', value: 'bg-amber-600' },
      { name: 'Orange', value: 'bg-orange-600' },
      { name: 'Red', value: 'bg-red-600' },
      { name: 'Pink', value: 'bg-pink-600' },
      { name: 'Rose', value: 'bg-rose-600' },
    ]
  },
  deuteranopia: {
    name: 'Deuteranopia (Red-Green)',
    description: 'Optimized for red-green color blindness',
    colors: [
      { name: 'Blue', value: 'bg-blue-600' },
      { name: 'Sky Blue', value: 'bg-sky-600' },
      { name: 'Cyan', value: 'bg-cyan-600' },
      { name: 'Purple', value: 'bg-purple-600' },
      { name: 'Violet', value: 'bg-violet-600' },
      { name: 'Amber', value: 'bg-amber-600' },
      { name: 'Orange', value: 'bg-orange-600' },
      { name: 'Yellow', value: 'bg-yellow-500' },
      { name: 'Slate', value: 'bg-slate-600' },
      { name: 'Stone', value: 'bg-stone-600' },
      { name: 'Pink', value: 'bg-pink-600' },
      { name: 'Rose', value: 'bg-rose-600' },
    ]
  },
  protanopia: {
    name: 'Protanopia (Red-Green)',
    description: 'Optimized for red-green color blindness',
    colors: [
      { name: 'Blue', value: 'bg-blue-600' },
      { name: 'Indigo', value: 'bg-indigo-600' },
      { name: 'Cyan', value: 'bg-cyan-600' },
      { name: 'Teal', value: 'bg-teal-600' },
      { name: 'Purple', value: 'bg-purple-600' },
      { name: 'Amber', value: 'bg-amber-600' },
      { name: 'Yellow', value: 'bg-yellow-500' },
      { name: 'Orange', value: 'bg-orange-600' },
      { name: 'Slate', value: 'bg-slate-600' },
      { name: 'Gray', value: 'bg-gray-600' },
      { name: 'Fuchsia', value: 'bg-fuchsia-600' },
      { name: 'Pink', value: 'bg-pink-600' },
    ]
  },
  tritanopia: {
    name: 'Tritanopia (Blue-Yellow)',
    description: 'Optimized for blue-yellow color blindness',
    colors: [
      { name: 'Red', value: 'bg-red-600' },
      { name: 'Rose', value: 'bg-rose-600' },
      { name: 'Pink', value: 'bg-pink-600' },
      { name: 'Fuchsia', value: 'bg-fuchsia-600' },
      { name: 'Purple', value: 'bg-purple-600' },
      { name: 'Indigo', value: 'bg-indigo-600' },
      { name: 'Emerald', value: 'bg-emerald-600' },
      { name: 'Teal', value: 'bg-teal-600' },
      { name: 'Cyan', value: 'bg-cyan-600' },
      { name: 'Slate', value: 'bg-slate-600' },
      { name: 'Stone', value: 'bg-stone-600' },
      { name: 'Zinc', value: 'bg-zinc-600' },
    ]
  }
};

export const useColorBlindMode = (defaultMode: ColorBlindMode = 'none') => {
  const [colorBlindMode, setColorBlindMode] = useState<ColorBlindMode>(defaultMode);

  useEffect(() => {
    const storedValue = localStorage.getItem('colorBlindMode');
    if (storedValue && ['none', 'deuteranopia', 'protanopia', 'tritanopia'].includes(storedValue)) {
      setColorBlindMode(storedValue as ColorBlindMode);
    }
  }, []);

  const updateColorBlindMode = (mode: ColorBlindMode) => {
    localStorage.setItem('colorBlindMode', mode);
    setColorBlindMode(mode);
  };

  const getAvailableColors = () => {
    return COLOR_PALETTES[colorBlindMode].colors;
  };

  return { 
    colorBlindMode, 
    updateColorBlindMode, 
    availableColors: getAvailableColors(),
    paletteName: COLOR_PALETTES[colorBlindMode].name 
  };
};
