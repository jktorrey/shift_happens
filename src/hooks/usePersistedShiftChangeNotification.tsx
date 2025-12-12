import { useState, useEffect } from 'react';

const STORAGE_KEY = 'shift-change-notification-days';
const DEFAULT_DAYS = 4;
const MIN_DAYS = 2;
const MAX_DAYS = 14;

export function usePersistedShiftChangeNotification(defaultValue = DEFAULT_DAYS) {
  const [notificationDays, setNotificationDays] = useState<number>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      if (item) {
        const parsed = parseInt(item, 10);
        // Validate the stored value is within bounds
        if (parsed >= MIN_DAYS && parsed <= MAX_DAYS) {
          return parsed;
        }
      }
      return defaultValue;
    } catch (error) {
      console.warn('Error reading shift change notification preference from localStorage:', error);
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, notificationDays.toString());
    } catch (error) {
      console.warn('Error saving shift change notification preference to localStorage:', error);
    }
  }, [notificationDays]);

  const updateNotificationDays = (days: number) => {
    const clampedDays = Math.max(MIN_DAYS, Math.min(MAX_DAYS, days));
    setNotificationDays(clampedDays);
  };

  return {
    notificationDays,
    updateNotificationDays,
    MIN_DAYS,
    MAX_DAYS,
    DEFAULT_DAYS
  };
}
