import { useState, useEffect } from 'react';

export function usePersistedTeam(defaultTeam: number | null = null) {
  const [selectedTeam, setSelectedTeam] = useState<number | null>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('selectedTeam');
      return saved ? parseInt(saved, 10) : defaultTeam;
    }
    return defaultTeam;
  });

  useEffect(() => {
    if (selectedTeam !== null) {
      localStorage.setItem('selectedTeam', selectedTeam.toString());
    } else {
      localStorage.removeItem('selectedTeam');
    }
  }, [selectedTeam]);

  return { selectedTeam, setSelectedTeam };
}
