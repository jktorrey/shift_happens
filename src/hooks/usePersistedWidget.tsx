import { useState, useEffect } from 'react';

type WidgetType = 'legend' | 'calendar';

export function usePersistedWidget(defaultWidget: WidgetType = 'legend') {
  const [activeWidget, setActiveWidget] = useState<WidgetType>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('activeWidget');
      return (saved as WidgetType) || defaultWidget;
    }
    return defaultWidget;
  });

  useEffect(() => {
    localStorage.setItem('activeWidget', activeWidget);
  }, [activeWidget]);

  return { activeWidget, setActiveWidget };
}
