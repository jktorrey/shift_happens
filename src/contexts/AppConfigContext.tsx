import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface ShiftConfig {
  name: string;
  description: string;
  color: string;
}

export interface AppConfig {
  teams: number[];
  teamStartDates: Record<number, Date>;
  shifts: ShiftConfig[];
  weeksInRotation: number;
  rotationSchedule: string[];
}

interface AppConfigContextType {
  config: AppConfig;
  updateTeams: (teams: number[]) => void;
  updateTeamStartDate: (team: number, date: Date) => void;
  updateShifts: (shifts: ShiftConfig[]) => void;
  updateWeeksInRotation: (weeks: number) => void;
  updateRotationSchedule: (schedule: string[]) => void;
  resetToDefaults: () => void;
}

const defaultShifts: ShiftConfig[] = [
  { name: 'Straight', description: 'Straight shift', color: 'bg-purple-600' },
  { name: 'Mid', description: 'Mid shift', color: 'bg-indigo-600' },
  { name: 'Day', description: 'Day shift', color: 'bg-amber-600' },
  { name: 'Break', description: 'Break day', color: 'bg-green-600' },
];

const defaultRotationSchedule = [
  // Week 1
  'Straight', 'Straight', 'Straight', 'Straight', 'Straight', 'Straight', 'Straight',
  // Week 2
  'Mid', 'Mid', 'Mid', 'Mid', 'Break', 'Break', 'Break',
  // Week 3
  'Mid', 'Mid', 'Mid', 'Break', 'Break', 'Break', 'Break',
  // Week 4
  'Day', 'Day', 'Day', 'Break', 'Break', 'Break', 'Break',
  // Week 5
  'Day', 'Day', 'Day', 'Day', 'Break', 'Break', 'Break',
  // Week 6
  'Break', 'Break', 'Break', 'Day', 'Day', 'Day', 'Day',
  // Week 7
  'Break', 'Break', 'Break', 'Break', 'Day', 'Day', 'Day',
  // Week 8
  'Break', 'Break', 'Break', 'Break', 'Mid', 'Mid', 'Mid',
  // Week 9
  'Break', 'Break', 'Break', 'Mid', 'Mid', 'Mid', 'Mid',
  // Week 10
  'Straight', 'Straight', 'Straight', 'Straight', 'Straight', 'Straight', 'Straight'
];

const defaultConfig: AppConfig = {
  teams: [1, 2, 3, 4],
  teamStartDates: {
    1: new Date('2025-02-02'),
    2: new Date('2025-02-16'),
    3: new Date('2025-03-02'),
    4: new Date('2025-01-05'),
  },
  shifts: defaultShifts,
  weeksInRotation: 10,
  rotationSchedule: defaultRotationSchedule,
};

const AppConfigContext = createContext<AppConfigContextType | undefined>(undefined);

export function AppConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<AppConfig>(() => {
    // Load from localStorage if available
    const stored = localStorage.getItem('appConfig');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // Convert date strings back to Date objects
        const teamStartDates: Record<number, Date> = {};
        for (const [team, dateStr] of Object.entries(parsed.teamStartDates)) {
          teamStartDates[Number(team)] = new Date(dateStr as string);
        }
        return { ...parsed, teamStartDates };
      } catch (e) {
        console.error('Failed to parse stored config:', e);
      }
    }
    return defaultConfig;
  });

  // Save to localStorage whenever config changes
  useEffect(() => {
    const configToStore = {
      ...config,
      teamStartDates: Object.fromEntries(
        Object.entries(config.teamStartDates).map(([team, date]) => [team, date.toISOString()])
      ),
    };
    localStorage.setItem('appConfig', JSON.stringify(configToStore));
  }, [config]);

  const updateTeams = (teams: number[]) => {
    setConfig(prev => {
      const newTeamStartDates = { ...prev.teamStartDates };
      // Add default start dates for new teams
      teams.forEach(team => {
        if (!newTeamStartDates[team]) {
          newTeamStartDates[team] = new Date();
        }
      });
      // Remove start dates for removed teams
      Object.keys(newTeamStartDates).forEach(team => {
        if (!teams.includes(Number(team))) {
          delete newTeamStartDates[Number(team)];
        }
      });
      return { ...prev, teams, teamStartDates: newTeamStartDates };
    });
  };

  const updateTeamStartDate = (team: number, date: Date) => {
    setConfig(prev => ({
      ...prev,
      teamStartDates: { ...prev.teamStartDates, [team]: date },
    }));
  };

  const updateShifts = (shifts: ShiftConfig[]) => {
    setConfig(prev => ({ ...prev, shifts }));
  };

  const updateWeeksInRotation = (weeks: number) => {
    setConfig(prev => {
      const newSchedule = Array(weeks * 7).fill('Break');
      // Copy existing schedule up to the new length
      for (let i = 0; i < Math.min(prev.rotationSchedule.length, newSchedule.length); i++) {
        newSchedule[i] = prev.rotationSchedule[i];
      }
      return { ...prev, weeksInRotation: weeks, rotationSchedule: newSchedule };
    });
  };

  const updateRotationSchedule = (schedule: string[]) => {
    setConfig(prev => ({ ...prev, rotationSchedule: schedule }));
  };

  const resetToDefaults = () => {
    setConfig(defaultConfig);
  };

  return (
    <AppConfigContext.Provider
      value={{
        config,
        updateTeams,
        updateTeamStartDate,
        updateShifts,
        updateWeeksInRotation,
        updateRotationSchedule,
        resetToDefaults,
      }}
    >
      {children}
    </AppConfigContext.Provider>
  );
}

export function useAppConfig() {
  const context = useContext(AppConfigContext);
  if (!context) {
    throw new Error('useAppConfig must be used within AppConfigProvider');
  }
  return context;
}
