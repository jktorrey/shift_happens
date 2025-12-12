// src/App.js
import React, { useState, useEffect, useMemo } from 'react';
import { usePersistedTheme } from './hooks/usePersistedTheme';
import { usePersistedHighContrast } from './hooks/usePersistedHighContrast';
import { usePersistedFontSize } from './hooks/usePersistedFontSize';
import { useHapticFeedback } from './hooks/useHapticFeedback';
import { useColorBlindMode } from './hooks/useColorBlindMode';
import { useResponsiveSize } from './hooks/useResponsiveSize';
import { usePersistedWidget } from './hooks/usePersistedWidget';
import { usePersistedTeam } from './hooks/usePersistedTeam';
import { usePersistedShiftChangeNotification } from './hooks/usePersistedShiftChangeNotification';
import { AppConfigProvider, useAppConfig } from './contexts/AppConfigContext';
import TeamSelector from './components/TeamSelector';
import ShiftDisplay from './components/ShiftDisplay';
import WidgetContainer from './components/WidgetContainer';
import DateWheelPicker from './components/DateWheelPicker';
import Settings from './components/Settings';
import { EnhancedCalendar } from './components/EnhancedCalendar';
import { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
import { CalendarIcon, Settings as SettingsIcon } from 'lucide-react';

// Get shift for a team and date
export function getShiftForTeamAndDate(team, date, teamStartDates, rotationSchedule, weeksInRotation) {
  const teamStartDate = teamStartDates[team];
  if (!teamStartDate) return null;
  
  const daysDiff = Math.floor((date.getTime() - teamStartDate.getTime()) / (1000 * 60 * 60 * 24));
  const rotationLength = weeksInRotation * 7;
  const dayInRotation = ((daysDiff % rotationLength) + rotationLength) % rotationLength;
  
  return rotationSchedule[dayInRotation];
}

function AppContent() {
  const { config } = useAppConfig();
  const { selectedTeam, setSelectedTeam } = usePersistedTeam(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  // Use the custom hooks
  const { isDarkMode, toggleTheme } = usePersistedTheme(true);
  const { isHighContrast, toggleHighContrast } = usePersistedHighContrast(false);
  const { fontSize, updateFontSize, fontSizeMultiplier } = usePersistedFontSize('medium');
  const { isEnabled: hapticEnabled, toggleHaptic, triggerHaptic } = useHapticFeedback();
  const { colorBlindMode, updateColorBlindMode, availableColors } = useColorBlindMode('none');
  const { activeWidget, setActiveWidget } = usePersistedWidget('legend');
  const { notificationDays, updateNotificationDays, MIN_DAYS, MAX_DAYS } = usePersistedShiftChangeNotification();
  const sizes = useResponsiveSize();

  // Apply font size to CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty('--font-size', `${fontSizeMultiplier * 16}px`);
  }, [fontSizeMultiplier]);

  // Validate selected team against available teams
  useEffect(() => {
    if (selectedTeam && !config.teams.includes(selectedTeam)) {
      setSelectedTeam(null);
    }
  }, [selectedTeam, config.teams, setSelectedTeam]);

  const shift = useMemo(
    () => selectedTeam ? getShiftForTeamAndDate(selectedTeam, selectedDate, config.teamStartDates, config.rotationSchedule, config.weeksInRotation) : null,
    [selectedTeam, selectedDate, config.teamStartDates, config.rotationSchedule, config.weeksInRotation]
  );
  
  const fetchShift = () => {
    // Simulating fetching data
    setTimeout(() => {
      // Data already fetched via useMemo
    }, 1000);
  };

  useEffect(() => {
    if (selectedTeam) {
      fetchShift();
    }
  }, [selectedTeam, selectedDate]);

  const previousDayShift = useMemo(() => {
    if (!selectedTeam) return null;
    const prevDate = new Date(selectedDate);
    prevDate.setDate(prevDate.getDate() - 1);
    return getShiftForTeamAndDate(selectedTeam, prevDate, config.teamStartDates, config.rotationSchedule, config.weeksInRotation);
  }, [selectedTeam, selectedDate, config.teamStartDates, config.rotationSchedule, config.weeksInRotation]);

  const nextDayShift = useMemo(() => {
    if (!selectedTeam) return null;
    const nextDate = new Date(selectedDate);
    nextDate.setDate(nextDate.getDate() + 1);
    return getShiftForTeamAndDate(selectedTeam, nextDate, config.teamStartDates, config.rotationSchedule, config.weeksInRotation);
  }, [selectedTeam, selectedDate, config.teamStartDates, config.rotationSchedule, config.weeksInRotation]);

  if (showSettings) {
    return (
      <div className={`min-h-screen ${isDarkMode ? 'bg-black' : 'bg-gray-100'} flex items-center justify-center p-4`}>
        <div className={`relative ${sizes.containerWidth} ${sizes.containerHeight} ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-black border-gray-800' : 'bg-gradient-to-br from-gray-200 to-white border-gray-300'} ${sizes.borderRadius} ${sizes.borderWidth} shadow-2xl overflow-hidden`}>
          <div className={`w-full h-full ${isDarkMode ? 'bg-black' : 'bg-white'} ${sizes.padding} flex flex-col`}>
            <Settings 
              onBack={() => {
                triggerHaptic('light');
                setShowSettings(false);
              }}
              isDarkMode={isDarkMode} 
              toggleTheme={toggleTheme} 
              isHighContrast={isHighContrast}
              toggleHighContrast={toggleHighContrast}
              fontSize={fontSize}
              updateFontSize={updateFontSize}
              hapticEnabled={hapticEnabled}
              toggleHaptic={toggleHaptic}
              triggerHaptic={triggerHaptic}
              colorBlindMode={colorBlindMode}
              updateColorBlindMode={updateColorBlindMode}
              availableColors={availableColors}
              sizes={sizes}
              notificationDays={notificationDays}
              updateNotificationDays={updateNotificationDays}
              minNotificationDays={MIN_DAYS}
              maxNotificationDays={MAX_DAYS}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-black' : 'bg-gray-100'} flex items-center justify-center p-4`}>
      {/* Main Container */}
      <div 
        className={`relative ${sizes.containerWidth} ${sizes.containerHeight} ${isDarkMode ? 'bg-gradient-to-br from-gray-900 to-black border-gray-800' : 'bg-gradient-to-br from-gray-200 to-white border-gray-300'} ${sizes.borderRadius} ${sizes.borderWidth} shadow-2xl overflow-hidden`}
        role="main"
        aria-label="Shift schedule application"
      >
        {/* Screen */}
        <div className={`w-full h-full ${isDarkMode ? 'bg-black' : 'bg-white'} ${sizes.padding} flex flex-col`}>
          {/* Header */}
          <div className={`text-center ${sizes.headerMargin} relative`}>
            <h1 className={`${sizes.title} ${isHighContrast ? (isDarkMode ? 'text-white' : 'text-black') : (isDarkMode ? 'text-white' : 'text-gray-900')} mb-1`}>
              Shift Happens
            </h1>
            <p className={`${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} ${sizes.subtitle}`}>Select team & date</p>
            <button
              onClick={() => {
                triggerHaptic('light');
                setShowSettings(true);
              }}
              className={`absolute right-0 top-0 ${sizes.buttonHeight} ${sizes.buttonHeight} flex items-center justify-center rounded-full ${isDarkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-200'} transition-colors`}
              aria-label="Open settings"
            >
              <SettingsIcon size={sizes.iconSize} className={isDarkMode ? 'text-white' : 'text-gray-900'} />
            </button>
          </div>

          {/* Team Selection */}
          <TeamSelector 
            selectedTeam={selectedTeam} 
            setSelectedTeam={(team) => {
              triggerHaptic('medium');
              setSelectedTeam(team);
            }}
            isDarkMode={isDarkMode}
            isHighContrast={isHighContrast}
            sizes={sizes}
            teams={config.teams}
          />

          {/* Date Selection */}
          <div className={sizes.sectionMargin}>
            <p className={`${isHighContrast ? (isDarkMode ? 'text-gray-200' : 'text-gray-900') : (isDarkMode ? 'text-gray-400' : 'text-gray-600')} ${sizes.label} mb-2 text-center`} id="date-label">Date</p>
            
            {sizes.deviceType === 'watch' ? (
              /* Watch: Wheel Picker */
              <>
                <button 
                  onClick={() => {
                    triggerHaptic('light');
                    setShowDatePicker(true);
                  }}
                  className={`w-full ${sizes.buttonHeight} ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'} rounded-2xl flex items-center justify-center gap-2 transition-colors`}
                  aria-label={`Select date, currently ${selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`}
                  aria-labelledby="date-label"
                >
                  <span className={sizes.subtitle}>{selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </button>
                
                {/* Quick Navigation Buttons */}
                <div className="grid grid-cols-3 gap-1 mt-2">
                  <button
                    onClick={() => {
                      triggerHaptic('light');
                      const newDate = new Date(selectedDate);
                      newDate.setDate(newDate.getDate() - 1);
                      setSelectedDate(newDate);
                    }}
                    className={`px-2 py-1 rounded-lg text-xs ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'} transition-colors`}
                    aria-label="Go to previous day"
                  >
                    -1 Day
                  </button>
                  <button
                    onClick={() => {
                      triggerHaptic('light');
                      setSelectedDate(new Date());
                    }}
                    className={`px-2 py-1 rounded-lg text-xs ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'} transition-colors`}
                    aria-label="Go to today"
                  >
                    Today
                  </button>
                  <button
                    onClick={() => {
                      triggerHaptic('light');
                      const newDate = new Date(selectedDate);
                      newDate.setDate(newDate.getDate() + 1);
                      setSelectedDate(newDate);
                    }}
                    className={`px-2 py-1 rounded-lg text-xs ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'} transition-colors`}
                    aria-label="Go to next day"
                  >
                    +1 Day
                  </button>
                </div>
                
                {showDatePicker && (
                  <DateWheelPicker
                    selectedDate={selectedDate}
                    onDateChange={setSelectedDate}
                    onClose={() => setShowDatePicker(false)}
                    isDarkMode={isDarkMode}
                  />
                )}
              </>
            ) : (
              /* Phone: Calendar Popover */
              <Popover open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
                <PopoverTrigger asChild>
                  <button 
                    className={`w-full ${sizes.buttonHeight} ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-900'} rounded-2xl flex items-center justify-center gap-2 transition-colors`}
                    onClick={() => triggerHaptic('light')}
                    aria-label={`Select date, currently ${selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`}
                    aria-labelledby="date-label"
                  >
                    <CalendarIcon size={20} aria-hidden="true" />
                    <span className={sizes.subtitle}>{selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </button>
                </PopoverTrigger>
                <PopoverContent className={`w-auto p-0 ${isDarkMode ? 'dark bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
                  <EnhancedCalendar
                    selected={selectedDate}
                    onSelect={(date: Date | undefined) => {
                      if (date) {
                        triggerHaptic('selection');
                        setSelectedDate(date);
                        setIsPopoverOpen(false);
                      }
                    }}
                    initialFocus
                    isDarkMode={isDarkMode}
                  />
                </PopoverContent>
              </Popover>
            )}
          </div>

          {/* Screen reader announcement for shift changes */}
          <div 
            role="status" 
            aria-live="polite" 
            aria-atomic="true" 
            className="sr-only"
          >
            {selectedTeam && shift ? `Team ${selectedTeam}, ${shift} shift on ${selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}` : ''}
          </div>

          {/* Shift Display */}
          <ShiftDisplay 
            shift={shift} 
            previousDayShift={previousDayShift} 
            nextDayShift={nextDayShift} 
            selectedDate={selectedDate} 
            isDarkMode={isDarkMode}
            isHighContrast={isHighContrast}
            sizes={sizes}
            shifts={config.shifts}
            selectedTeam={selectedTeam}
            notificationDays={notificationDays}
            getShiftForDate={(date: Date) => getShiftForTeamAndDate(selectedTeam, date, config.teamStartDates, config.rotationSchedule, config.weeksInRotation)}
          />

          {/* Widget Container - Only when there's enough space */}
          {sizes.showLegend && (
            <WidgetContainer
              activeWidget={activeWidget}
              setActiveWidget={setActiveWidget}
              selectedTeam={selectedTeam}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              isDarkMode={isDarkMode}
              isHighContrast={isHighContrast}
              sizes={sizes}
              shifts={config.shifts}
              teamStartDates={config.teamStartDates}
              rotationSchedule={config.rotationSchedule}
              weeksInRotation={config.weeksInRotation}
              triggerHaptic={triggerHaptic}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppConfigProvider>
      <AppContent />
    </AppConfigProvider>
  );
}
